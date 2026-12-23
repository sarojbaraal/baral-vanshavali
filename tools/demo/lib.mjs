import { PGlite } from "@electric-sql/pglite";
import { uuid_ossp } from "@electric-sql/pglite/contrib/uuid_ossp";
import { pgcrypto } from "@electric-sql/pglite/contrib/pgcrypto";
import { pg_trgm } from "@electric-sql/pglite/contrib/pg_trgm";
import { unaccent } from "@electric-sql/pglite/contrib/unaccent";
import fs from "node:fs";
import path from "node:path";
import { splitSql } from "./sqlsplit.mjs";
const here = path.dirname(new URL(import.meta.url).pathname);
export const DATA_DIR = path.join(here, ".demo-data");
export async function buildDb({ dataDir = DATA_DIR, quiet = true } = {}) {
  const mig = path.resolve(here, "../../supabase/migrations");
  let files = fs.readdirSync(mig).filter((f) => f.endsWith(".sql")).sort();
  const legacy = "20261019_vansh_legacy_schema.sql";
  files = [legacy, ...files.filter((f) => f !== legacy)];
  const db = new PGlite({ dataDir, extensions: { uuid_ossp, pgcrypto, pg_trgm, unaccent } });
  await db.waitReady;
  const have = await db.query("select to_regclass('public.people') r");
  if (have.rows[0].r) return { db, failures: [] };
  await db.exec(fs.readFileSync(path.join(here, "bootstrap.sql"), "utf8"));
  const failures = [];
  for (const f of files) for (const s of splitSql(fs.readFileSync(path.join(mig, f), "utf8"))) {
    try { await db.exec(s); } catch (e) { failures.push({ f, msg: String(e.message).slice(0, 200), s: s.replace(/\s+/g, " ").slice(0, 120) }); }
  }
  return { db, failures };
}
