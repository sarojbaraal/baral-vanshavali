// Local demo API: the real database functions (replayed in PGlite) behind a tiny HTTP server. Binds to 127.0.0.1 only.
// It is NOT Supabase and NOT secure by design: whoever can reach it can act as any demo user. Never expose it.
import http from "node:http";
import { buildDb } from "./lib.mjs";
import { createEngine } from "./engine.mjs";
import { applySeed } from "./apply-seed.mjs";

const PORT = Number(process.env.DEMO_PORT || 54331);
const { db } = await buildDb();
if (!(await db.query("select 1 from public.people limit 1")).rows.length) {
  const r = await applySeed(db);
  console.log("seeded", r.people, "people and", r.A.length, "demo accounts");
}
const engine = createEngine(db);
const files = new Map(); // storage: "bucket/path" -> { buf, type, at }

const userOf = (r) => ({ id: r.id, aud: "authenticated", role: "authenticated", email: r.email, user_metadata: r.raw_user_meta_data || {}, app_metadata: { provider: "email" }, created_at: r.created_at });
const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "GET,POST,OPTIONS" };
const send = (res, code, body, type = "application/json") => { res.writeHead(code, { ...cors, "content-type": type, "cache-control": "no-store" }); res.end(type === "application/json" ? JSON.stringify(body) : body); };
const readBody = (req) => new Promise((ok) => { const c = []; req.on("data", (d) => c.push(d)); req.on("end", () => ok(Buffer.concat(c))); });
const err = (message, code = "400") => ({ message, code });

const DEMO_TEXT = "यो डेमो सारांश हो — असली AI ले लेखेको होइन। असली साइटमा दर्ता गरिएका तथ्यबाट मात्र लेखिन्छ।";

async function fn(name, body, uid) {
  if (name === "notify-message" || name === "reply-message") return { status: 200, body: { ok: true, success: true, demo: true } };
  if (name === "generate-ai-insights") {
    const a = body?.action;
    if (a === "summarize") return { status: 200, body: { summary: DEMO_TEXT, tags: ["डेमो"] } };
    if (a === "summarize_self") { await db.query("update public.people set ai_summary_self = $2, ai_summary_self_at = now() where id = $1", [body.person_id, DEMO_TEXT]); return { status: 200, body: { success: true } }; }
    if (a === "biography" || a === "auto_biography") {
      await db.query("update public.people set bio = coalesce(bio, $2), bio_ai = true, bio_at = now() where id = $1 and bio is null", [body.person_id, DEMO_TEXT]);
      return { status: 200, body: { success: true, generated: true, draft: false } };
    }
    return { status: 400, body: { error: "अज्ञात कार्य" } };
  }
  if (name === "create-user") {
    const { full_name, email, password, roles, position_person_id } = body || {};
    if (!email || !password) return { status: 400, body: { error: "इमेल र पासवर्ड चाहिन्छ" } };
    const dup = await db.query("select 1 from auth.users where lower(email) = lower($1)", [email]);
    if (dup.rows.length) return { status: 400, body: { error: "यो इमेल पहिले नै दर्ता छ" } };
    const id = (await db.query("select gen_random_uuid() id")).rows[0].id;
    await db.query("insert into auth.users (id, email, encrypted_password, raw_user_meta_data) values ($1,$2,extensions.crypt($3, extensions.gen_salt('bf')),$4::jsonb)", [id, email, password, JSON.stringify({ full_name, must_change_password: true })]);
    const rs = Array.isArray(roles) ? roles : [];
    await db.query("update public.profiles set roles = $2::text[], role = $3, position_person_id = $4 where id = $1", [id, rs, rs.includes("admin") ? "admin" : rs.length ? "member" : "pending", position_person_id || null]);
    if (position_person_id) await db.query("insert into public.tree_members (user_id, tree_id, person_id) select $1, tree_id, id from public.people where id = $2 on conflict do nothing", [id, position_person_id]);
    return { status: 200, body: { ok: true, id } };
  }
  return { status: 404, body: { error: "demo: function not available: " + name } };
}

const inflight = new Map();
let seq = 0;
setInterval(() => { for (const [k, v] of inflight) if (Date.now() - v.t > 8000) console.log("STUCK >8s:", v.what, JSON.stringify(v.args || "").slice(0, 120)); }, 4000).unref();
const server = http.createServer(async (req, res) => {
  const id = ++seq; const t0 = Date.now();
  res.on("finish", () => { inflight.delete(id); const ms = Date.now() - t0; if (process.env.DEMO_LOG || ms > 1500) console.log(ms + "ms", req.method, req.url.slice(0, 80)); });
  inflight.set(id, { t: t0, what: req.method + " " + req.url.slice(0, 80) });
  try {
    if (req.method === "OPTIONS") { res.writeHead(204, cors); return res.end(); }
    const url = new URL(req.url, "http://x");
    const p = url.pathname;
    const uid = req.headers["x-demo-uid"] || "";
    const who = uid ? { uid: String(uid) } : { role: "anon" };
    if (p === "/health") return send(res, 200, { ok: true });
    if (p === "/accounts") {
      const r = await db.query(`select u.id, u.email, u.raw_user_meta_data->>'full_name' as name, pr.roles, pr.position_person_id, (select name from public.people where id = pr.position_person_id) as person, (select string_agg(kind, ',') from public.tree_admins ta where ta.user_id = u.id) as staff, pr.suspended_at is not null as suspended from auth.users u join public.profiles pr on pr.id = u.id order by u.created_at, u.email`);
      return send(res, 200, r.rows.map((x) => ({ ...x, key: x.email.split("@")[0] })));
    }
    if (p.startsWith("/rpc/")) { const body = JSON.parse((await readBody(req)).toString() || "{}"); inflight.get(id).args = body; return send(res, 200, await engine.rpc(who, decodeURIComponent(p.slice(5)), body)); }
    if (p === "/q") { const body = JSON.parse((await readBody(req)).toString() || "{}"); return send(res, 200, await engine.table(who, body)); }
    if (p.startsWith("/fn/")) { const body = JSON.parse((await readBody(req)).toString() || "{}"); const r = await fn(p.slice(4), body, uid); return send(res, r.status, r.body); }
    if (p === "/auth/login") {
      const { email, password } = JSON.parse((await readBody(req)).toString() || "{}");
      const r = await db.query("select * from auth.users where lower(email) = lower($1) and encrypted_password = extensions.crypt($2, encrypted_password)", [String(email || ""), String(password || "")]);
      if (!r.rows.length) return send(res, 200, { data: null, error: err("Invalid login credentials") });
      return send(res, 200, { data: { user: userOf(r.rows[0]) }, error: null });
    }
    if (p === "/auth/impersonate") {
      const { key } = JSON.parse((await readBody(req)).toString() || "{}");
      const r = await db.query("select * from auth.users where email = $1", [`${key}@demo.invalid`]);
      return send(res, 200, r.rows.length ? { data: { user: userOf(r.rows[0]) }, error: null } : { data: null, error: err("no such demo account") });
    }
    if (p === "/auth/signup") {
      const { email, password, data } = JSON.parse((await readBody(req)).toString() || "{}");
      if (!email || String(password || "").length < 8) return send(res, 200, { data: null, error: err("Password should be at least 8 characters") });
      if ((await db.query("select 1 from auth.users where lower(email) = lower($1)", [email])).rows.length) return send(res, 200, { data: null, error: err("User already registered") });
      const r = await db.query("insert into auth.users (email, encrypted_password, raw_user_meta_data) values ($1, extensions.crypt($2, extensions.gen_salt('bf')), $3::jsonb) returning *", [email, password, JSON.stringify(data || {})]);
      return send(res, 200, { data: { user: userOf(r.rows[0]) }, error: null });
    }
    if (p === "/auth/update") {
      const { password, data } = JSON.parse((await readBody(req)).toString() || "{}");
      if (!uid) return send(res, 200, { data: null, error: err("not signed in") });
      if (password) await db.query("update auth.users set encrypted_password = extensions.crypt($2, extensions.gen_salt('bf')) where id = $1", [uid, password]);
      if (data) await db.query("update auth.users set raw_user_meta_data = raw_user_meta_data || $2::jsonb where id = $1", [uid, JSON.stringify(data)]);
      const r = await db.query("select * from auth.users where id = $1", [uid]);
      return send(res, 200, { data: { user: userOf(r.rows[0]) }, error: null });
    }
    if (p === "/auth/user") {
      const r = uid ? await db.query("select * from auth.users where id = $1", [uid]) : { rows: [] };
      return send(res, 200, { data: { user: r.rows[0] ? userOf(r.rows[0]) : null }, error: null });
    }
    if (p.startsWith("/storage/")) {
      const [, , op, bucket, ...rest] = p.split("/");
      const path = decodeURIComponent(rest.join("/"));
      if (op === "public") { const f = files.get(bucket + "/" + path); if (!f) return send(res, 404, "not found", "text/plain"); res.writeHead(200, { ...cors, "content-type": f.type, "cache-control": "no-store" }); return res.end(f.buf); }
      if (op === "upload") { files.set(bucket + "/" + path, { buf: await readBody(req), type: req.headers["content-type"] || "application/octet-stream", at: new Date().toISOString() }); return send(res, 200, { data: { path }, error: null }); }
      if (op === "list") { const pre = bucket + "/" + path; return send(res, 200, { data: [...files.entries()].filter(([k]) => k.startsWith(pre)).map(([k, v]) => ({ name: k.slice(pre.length).replace(/^\//, ""), updated_at: v.at, created_at: v.at })), error: null }); }
      if (op === "remove") { const names = JSON.parse((await readBody(req)).toString() || "[]"); for (const n of names) files.delete(bucket + "/" + n); return send(res, 200, { data: names.map((name) => ({ name })), error: null }); }
    }
    send(res, 404, err("not found: " + p, "404"));
  } catch (e) {
    send(res, 200, { data: null, error: err(String(e.message || e), "500") });
  }
});
server.listen(PORT, "127.0.0.1", () => console.log("demo api on http://127.0.0.1:" + PORT));
const stop = async () => { server.close(); await db.close().catch(() => {}); process.exit(0); };
process.on("SIGINT", stop); process.on("SIGTERM", stop);
