import { buildDb } from "./lib.mjs";
const { db } = await buildDb();
const r = await db.query(process.argv[2]);
console.log(r.rows.length ? JSON.stringify(r.rows, null, 0).replace(/\},\{/g, "},\n{") : "(0 rows)");
await db.close();
