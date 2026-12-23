import { buildDb } from "./lib.mjs";
import { applyFixtures } from "./fixtures.mjs";
const { db } = await buildDb();
console.log((await applyFixtures(db)).join("\n"));
await db.close();
