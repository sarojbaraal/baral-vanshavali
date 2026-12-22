// Builds (or re-opens) the persistent demo database: node build.mjs [--fresh]
import fs from "node:fs";
import { buildDb, DATA_DIR } from "./lib.mjs";
if (process.argv.includes("--fresh")) fs.rmSync(DATA_DIR, { recursive: true, force: true });
const t = Date.now();
const { db, failures } = await buildDb();
const n = await db.query("select (select count(*) from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public') fns, (select count(*) from pg_tables where schemaname='public') tbls");
console.log("ready in", ((Date.now() - t) / 1000).toFixed(0) + "s", n.rows[0], "failures:", failures.length);
for (const f of failures) console.log(" -", f.f, "|", f.msg.slice(0, 100));
await db.close();
