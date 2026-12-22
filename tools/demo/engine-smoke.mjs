import { buildDb } from "./lib.mjs";
import { createEngine } from "./engine.mjs";
const { db } = await buildDb();
const e = createEngine(db);
const acc = (await db.query("select id, email from auth.users order by email")).rows;
const uid = (k) => acc.find((a) => a.email.startsWith(k + "@")).id;
const short = (x) => JSON.stringify(x).slice(0, 300);
for (const k of ["admin", "moderator", "general", "youth", "branchadmin", "newuser", "suspended"]) {
  const t = Date.now();
  const r = await e.rpc({ uid: uid(k) }, "get_people", { p_role: null, p_as_person: null });
  console.log(k, "get_people ->", r.error ? "ERR " + r.error.message : r.data.length + " rows", Date.now() - t + "ms");
}
const g = await e.rpc({ uid: uid("general") }, "get_people", { p_role: null, p_as_person: null });
console.log("sample row keys (general):", Object.keys(g.data[0] || {}).join(","));
console.log("my_trees_info admin:", short(await e.rpc({ uid: uid("admin") }, "my_trees_info", {})));
console.log("is_admin admin:", short(await e.rpc({ uid: uid("admin") }, "is_admin", {})));
console.log("profiles select admin:", short(await e.table({ uid: uid("admin") }, { table: "profiles", op: "select", filters: [{ col: "id", op: "eq", val: uid("admin") }], columns: "*", single: true })));
console.log("profiles select as general (all):", (await e.table({ uid: uid("general") }, { table: "profiles", op: "select", filters: [], columns: "id,email" })).data?.length);
console.log("anon get_people:", short(await e.rpc({ role: "anon" }, "get_people", {})));
await db.close();
