import { PGlite } from "@electric-sql/pglite";
import { uuid_ossp } from "@electric-sql/pglite/contrib/uuid_ossp";
import { pgcrypto } from "@electric-sql/pglite/contrib/pgcrypto";
import { pg_trgm } from "@electric-sql/pglite/contrib/pg_trgm";
import { unaccent } from "@electric-sql/pglite/contrib/unaccent";
import fs from "node:fs";
import path from "node:path";
import { splitSql } from "./sqlsplit.mjs";

const mig = path.resolve("../../supabase/migrations");
let files = fs.readdirSync(mig).filter((f) => f.endsWith(".sql")).sort();
// the first migration expects the legacy `people` table to exist already (it did in the live project)
const legacy = "20261019_vansh_legacy_schema.sql";
files = [legacy, ...files.filter((f) => f !== legacy)];
const db = new PGlite({ extensions: { uuid_ossp, pgcrypto, pg_trgm, unaccent } });
await db.exec(fs.readFileSync("bootstrap.sql", "utf8"));
const failures = [];
let ok = 0, total = 0;
for (const f of files) {
  const stmts = splitSql(fs.readFileSync(path.join(mig, f), "utf8"));
  for (const s of stmts) {
    total++;
    try { await db.exec(s); ok++; } catch (e) { failures.push({ f, msg: String(e.message).slice(0, 160), s: s.replace(/\s+/g, " ").slice(0, 110) }); }
  }
}
console.log(`files ${files.length}, statements ${total}, ok ${ok}, failed ${failures.length}`);
const byMsg = new Map();
for (const x of failures) { const k = x.f + " :: " + x.msg; byMsg.set(k, (byMsg.get(k) || 0) + 1); }
for (const [k, v] of [...byMsg].slice(0, 60)) console.log(v, k);
const r = await db.query("select count(*)::int n from pg_proc p join pg_namespace s on s.oid=p.pronamespace where s.nspname='public'");
const t = await db.query("select count(*)::int n from pg_tables where schemaname='public'");
console.log("public functions", r.rows[0].n, "tables", t.rows[0].n);
