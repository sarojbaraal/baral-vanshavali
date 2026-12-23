// Runs the app's real SQL functions against the local PGlite copy, as a given demo user (or anon), the way PostgREST would.
const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
const lit = (s) => "'" + String(s).replace(/'/g, "''") + "'";

export function createEngine(db) {
  let meta = null;
  async function loadMeta() {
    const r = await db.query(`
      select p.proname, p.proretset, format_type(p.prorettype, null) as rettype, p.pronargdefaults as ndef,
        (select coalesce(array_agg(n order by o), '{}') from unnest(coalesce(p.proargnames, array[]::text[])) with ordinality u(n,o) where coalesce((p.proargmodes)[o], 'i') in ('i','b','v')) as names,
        (select coalesce(array_agg(format_type(t, null) order by o), '{}') from unnest(p.proargtypes::oid[]) with ordinality u(t,o)) as types
      from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.prokind = 'f'`);
    meta = new Map();
    for (const f of r.rows) { if (!meta.has(f.proname)) meta.set(f.proname, []); meta.get(f.proname).push(f); }
  }
  const castArg = (name, type) => {
    const j = `(($1::jsonb)->${lit(name)})`;
    if (type.endsWith("[]")) return `(case when jsonb_typeof(${j}) = 'array' then ARRAY(select jsonb_array_elements_text(${j}))::${type} else null end)`;
    if (type === "jsonb" || type === "json") return `(case when jsonb_typeof(${j}) = 'null' then null else ${j} end)::${type}`;
    return `(($1::jsonb)->>${lit(name)})::${type}`;
  };

  /** Run fn inside a transaction acting as `who` = { uid, role } (role: anon | authenticated | service_role | postgres). */
  async function as(who, fn) {
    return db.transaction(async (tx) => {
      const role = who?.role || (who?.uid ? "authenticated" : "anon");
      if (role !== "postgres") {
        await tx.exec(`set local role ${role}`);
        const claims = { role, ...(who?.uid ? { sub: who.uid, email: who.email || null } : {}) };
        await tx.query(`select set_config('request.jwt.claims', $1, true), set_config('request.jwt.claim.sub', $2, true), set_config('request.jwt.claim.role', $3, true)`, [JSON.stringify(claims), who?.uid || "", role]);
      }
      return fn(tx);
    });
  }

  async function rpc(who, name, args = {}) {
    if (!meta) await loadMeta();
    const cands = meta.get(name);
    if (!cands) return { data: null, error: { message: `Could not find the function public.${name} in the schema cache`, code: "PGRST202", details: null, hint: null } };
    const given = Object.keys(args || {});
    const fits = cands.filter((f) => given.every((k) => f.names.includes(k)) && f.names.slice(0, f.names.length - f.ndef).every((k) => given.includes(k)));
    const f = (fits.length ? fits : cands).sort((a, b) => b.names.length - a.names.length)[0];
    const parts = given.filter((k) => f.names.includes(k)).map((k) => `${q(k)} => ${castArg(k, f.types[f.names.indexOf(k)])}`);
    const call = `public.${q(name)}(${parts.join(", ")})`;
    const sql = f.rettype === "void" ? `select ${call}::text as v` : f.proretset ? `select coalesce(jsonb_agg(to_jsonb(t)), '[]'::jsonb) as v from ${call} t` : `select to_jsonb(${call}) as v`;
    try {
      const r = await as(who, (tx) => tx.query(sql, parts.length ? [JSON.stringify(args || {})] : []));
      return { data: f.rettype === "void" ? null : r.rows[0]?.v ?? null, error: null };
    } catch (e) {
      return { data: null, error: { message: e.message, code: e.code || "P0001", details: e.detail || null, hint: e.hint || null } };
    }
  }

  // ---- a small PostgREST-like table API for the few direct table reads/writes the app makes ----
  const fkCache = new Map();
  async function fk(name) {
    if (!fkCache.has(name)) {
      const r = await db.query(`select conrelid::regclass::text as tbl, (select attname from pg_attribute where attrelid = conrelid and attnum = conkey[1]) as col, confrelid::regclass::text as ref, (select attname from pg_attribute where attrelid = confrelid and attnum = confkey[1]) as refcol from pg_constraint where conname = $1 and contype = 'f' limit 1`, [name]);
      fkCache.set(name, r.rows[0] || null);
    }
    return fkCache.get(name);
  }
  async function selectList(table, cols) {
    const items = []; let depth = 0, cur = "";
    for (const ch of cols || "*") { if (ch === "(") depth++; if (ch === ")") depth--; if (ch === "," && !depth) { items.push(cur.trim()); cur = ""; } else cur += ch; }
    if (cur.trim()) items.push(cur.trim());
    const out = [];
    for (const it of items) {
      const m = /^(?:(\w+):)?(\w+)(?:!(\w+))?\((.*)\)$/.exec(it);
      if (!m) { out.push(it === "*" ? `t.*` : `t.${q(it)}`); continue; }
      const [, alias, rel, hint, inner] = m;
      let f = hint ? await fk(hint) : null;
      if (!f) { const r = await db.query(`select conname from pg_constraint where conrelid = $1::regclass and confrelid = $2::regclass and contype = 'f' limit 1`, [`public.${table}`, `public.${rel}`]); f = r.rows[0] ? await fk(r.rows[0].conname) : null; }
      if (!f) continue;
      const innerCols = inner.split(",").map((c) => c.trim()).filter(Boolean);
      const proj = innerCols.map((c) => `${q(c)}`).join(", ") || "*";
      out.push(`(select to_jsonb(x) from (select ${proj} from ${f.ref} r where r.${q(f.refcol)} = t.${q(f.col)}) x) as ${q(alias || rel)}`);
    }
    return out.join(", ") || "t.*";
  }
  const opSql = { eq: "=", neq: "<>", gt: ">", gte: ">=", lt: "<", lte: "<=", like: "like", ilike: "ilike" };
  function where(filters, params) {
    const w = filters.map((f) => {
      if (f.op === "is") return `t.${q(f.col)} is ${f.val === null ? "null" : f.val ? "true" : "false"}`;
      if (f.op === "in") { params.push(JSON.stringify(f.val)); return `t.${q(f.col)}::text = any(select jsonb_array_elements_text($${params.length}::jsonb))`; }
      params.push(f.val);
      return `t.${q(f.col)} ${opSql[f.op] || "="} $${params.length}`;
    });
    return w.length ? " where " + w.join(" and ") : "";
  }
  async function table(who, spec) {
    const { table: tbl, op, filters = [], order = [], limit = null, single = null, columns = "*", values = null, onConflict = null, returning = false } = spec;
    const params = [];
    try {
      // metadata lookups use db.query, so they must happen BEFORE the transaction (nested db.query inside db.transaction deadlocks PGlite)
      const sel = op === "select" ? await selectList(tbl, columns) : null;
      const res = await as(who, async (tx) => {
        if (op === "select") {
          let sql = `select ${sel} from public.${q(tbl)} t${where(filters, params)}`;
          if (order.length) sql += " order by " + order.map((o) => `t.${q(o.col)} ${o.asc === false ? "desc" : "asc"}`).join(", ");
          if (limit != null) sql += ` limit ${Number(limit) | 0}`;
          return (await tx.query(`select coalesce(jsonb_agg(to_jsonb(r)), '[]'::jsonb) as v from (${sql}) r`, params)).rows[0].v;
        }
        if (op === "delete") {
          const sql = `delete from public.${q(tbl)} t${where(filters, params)} returning to_jsonb(t) as j`;
          return (await tx.query(sql, params)).rows.map((r) => r.j);
        }
        const rows = Array.isArray(values) ? values : [values];
        params.push(JSON.stringify(rows));
        if (op === "update") {
          const cols = Object.keys(rows[0] || {});
          const set = cols.map((c) => `${q(c)} = (jsonb_populate_record(null::public.${q(tbl)}, $1::jsonb->0)).${q(c)}`).join(", ");
          const sql = `update public.${q(tbl)} t set ${set}${where(filters, params)} returning to_jsonb(t) as j`;
          return (await tx.query(sql, params)).rows.map((r) => r.j);
        }
        const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
        let sql = `insert into public.${q(tbl)} t (${cols.map(q).join(", ")}) select ${cols.map(q).join(", ")} from jsonb_populate_recordset(null::public.${q(tbl)}, $1::jsonb)`;
        if (op === "upsert") sql += ` on conflict (${(onConflict || "id").split(",").map((c) => q(c.trim())).join(", ")}) do update set ${cols.map((c) => `${q(c)} = excluded.${q(c)}`).join(", ")}`;
        sql += " returning to_jsonb(t) as j";
        return (await tx.query(sql, params)).rows.map((r) => r.j);
      });
      if (single) {
        if (res.length === 1) return { data: res[0], error: null };
        if (!res.length && single === "maybe") return { data: null, error: null };
        return { data: null, error: { message: "JSON object requested, multiple (or no) rows returned", code: "PGRST116", details: `The result contains ${res.length} rows`, hint: null } };
      }
      return { data: op === "select" || returning || op === "delete" ? res : null, error: null };
    } catch (e) {
      return { data: null, error: { message: e.message, code: e.code || "42501", details: e.detail || null, hint: e.hint || null } };
    }
  }
  return { rpc, table, as, reloadMeta: loadMeta };
}
