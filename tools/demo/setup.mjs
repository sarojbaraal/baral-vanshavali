// node setup.mjs  — rebuilds the local demo database from scratch: real migrations + invented family + demo accounts + fixtures.
import fs from "node:fs";
import { buildDb, DATA_DIR } from "./lib.mjs";
import { applySeed } from "./apply-seed.mjs";
import { applyFixtures } from "./fixtures.mjs";
fs.rmSync(DATA_DIR, { recursive: true, force: true });
const { db, failures } = await buildDb();
console.log("migrations replayed; statements that did not apply here:", failures.length);
const s = await applySeed(db);
console.log("seeded", s.people, "people,", s.A.length, "accounts");
console.log((await applyFixtures(db)).join("\n"));
await db.close();
