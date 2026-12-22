import { buildDb } from "./lib.mjs";
const { db } = await buildDb();
const r = await db.query(`select table_name, string_agg(column_name||':'||data_type, ', ' order by ordinal_position) cols from information_schema.columns where table_schema='public' group by table_name order by table_name`);
for (const x of r.rows) console.log(`## ${x.table_name}\n${x.cols}\n`);
