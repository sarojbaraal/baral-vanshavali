// Fills the local demo database with the invented family, the demo accounts (password: demo) and their roles.
import { randomUUID } from "node:crypto";
import { buildDb } from "./lib.mjs";
import { makeFamily, makeSecondFamily } from "./seed.mjs";

const SURN_ = "बराल";
const NOT_NULL_DEFAULTS = { is_living: true, more_spouse_ids: [], documents: [], privacy: {}, marital_status: "unknown", hidden: false };
async function insertPeople(db, rows, treeId) {
  for (const r of rows) {
    const row = { ...NOT_NULL_DEFAULTS, ...r, spouse_id: null, tree_id: treeId };
    for (const k of Object.keys(row)) if (row[k] === undefined || row[k] === null) delete row[k];
    const cols = Object.keys(row);
    await db.query(
      `insert into public.people (${cols.map((c) => `"${c}"`).join(",")}) select ${cols.map((c) => `"${c}"`).join(",")} from jsonb_populate_record(null::public.people, $1::jsonb)`,
      [JSON.stringify(row)]
    );
  }
  for (const r of rows) if (r.spouse_id) await db.query("update public.people set spouse_id = $2 where id = $1", [r.id, r.spouse_id]);
}

export async function applySeed(db) {
  await db.exec("create extension if not exists pgcrypto with schema extensions");
  const fam = makeFamily();
  const fam2 = makeSecondFamily();
  const home = (await db.query("select id from public.trees where is_home")).rows[0].id;
  await insertPeople(db, fam.people, home);
  await db.query("update public.trees set root_person_id = $2, name = $3 where id = $1", [home, fam.root.id, "बराल"]);
  const t2 = randomUUID();
  await db.query("insert into public.trees (id, name, is_home) values ($1, 'दुवे', false)", [t2]);
  await insertPeople(db, fam2.people, t2);
  await db.query("update public.trees set root_person_id = $2 where id = $1", [t2, fam2.root.id]);

  const kids = (p) => fam.people.filter((x) => x.father_id === p.id).length;
  const living = (g, f = () => true) => (fam.gens[g] || []).filter((p) => p.is_living && p.spouse_id && f(p));
  const used = new Set();
  const take = (list, label) => { const p = list.find((x) => !used.has(x.id)); if (!p) throw new Error("no person for " + label); used.add(p.id); return p; };
  const youth = fam.people.find((p) => p.is_living && p.father_id && p.name.endsWith(SURN_) && Number(p.birth_bs.slice(0, 4)) >= 2064 && !used.has(p.id));
  const eldest = fam.people.filter((p) => p.is_living && p.gender === "M" && p.father_id).sort((a, b) => a.birth_bs.localeCompare(b.birth_bs)).find((p) => kids(p) > 0);
  used.add(youth.id); used.add(eldest.id);
  const A = [
    { key: "admin", label: "सुपर एडमिन", name: "डेमो एडमिन", email: "admin@demo.invalid", roles: ["admin"], person: take(living(5, (p) => kids(p) >= 2), "admin"), tree: home },
    { key: "moderator", label: "मोडरेटर", name: "डेमो मोडरेटर", email: "moderator@demo.invalid", roles: ["moderator", "general"], person: take(living(4), "mod"), tree: home },
    { key: "premium", label: "प्रिमियम सदस्य", name: "डेमो प्रिमियम", email: "premium@demo.invalid", roles: ["premium", "general"], person: take(living(5), "premium"), tree: home },
    { key: "general", label: "साधारण सदस्य", name: "डेमो साधारण", email: "general@demo.invalid", roles: ["general"], person: take(living(6), "general"), tree: home },
    { key: "elder", label: "ज्येष्ठ सदस्य", name: "डेमो ज्येष्ठ", email: "elder@demo.invalid", roles: ["general"], person: eldest, tree: home },
    { key: "youth", label: "युवा सदस्य", name: "डेमो युवा", email: "youth@demo.invalid", roles: ["general"], person: youth, tree: home },
    { key: "branchadmin", label: "शाखा एडमिन (दुवे)", name: "डेमो शाखा एडमिन", email: "branchadmin@demo.invalid", roles: ["general"], person: fam2.branchPerson, tree: t2, staff: "admin" },
    { key: "treemod", label: "शाखा मोडरेटर (दुवे)", name: "डेमो शाखा मोडरेटर", email: "treemod@demo.invalid", roles: ["general"], person: fam2.people.find((p) => p.name === "विमला दुवे"), tree: t2, staff: "moderator" },
    { key: "newuser", label: "नयाँ दर्ता (स्थान छानेको छैन)", name: "डेमो नयाँ", email: "newuser@demo.invalid", roles: [], person: null, tree: null },
    { key: "pending", label: "स्वीकृति पर्खँदै", name: "डेमो पर्खँदै", email: "pending@demo.invalid", roles: [], person: null, tree: null, claim: { claim_father: "गोपाल बराल", claim_grand: "हरि बराल" } },
    { key: "suspended", label: "निलम्बित", name: "डेमो निलम्बित", email: "suspended@demo.invalid", roles: ["general"], person: null, tree: home, suspended: true },
    { key: "resetpw", label: "पासवर्ड बदल्नुपर्ने", name: "डेमो पासवर्ड", email: "resetpw@demo.invalid", roles: ["general"], person: null, tree: home, mustChange: true },
  ];
  for (const a of A) {
    a.id = randomUUID();
    await db.query(
      "insert into auth.users (id, email, encrypted_password, raw_user_meta_data) values ($1, $2, extensions.crypt('demo', extensions.gen_salt('bf')), $3::jsonb)",
      [a.id, a.email, JSON.stringify({ full_name: a.name, ...(a.claim || {}), ...(a.mustChange ? { must_change_password: true } : {}) })]
    );
    await db.query(
      "update public.profiles set role = $2, roles = $3::text[], position_person_id = $4, suspended_at = $5 where id = $1",
      [a.id, a.roles.includes("admin") ? "admin" : a.roles.length ? "member" : "pending", a.roles, a.person?.id || null, a.suspended ? new Date().toISOString() : null]
    );
    if (a.tree) await db.query("insert into public.tree_members (user_id, tree_id, person_id) values ($1, $2, $3) on conflict do nothing", [a.id, a.tree, a.person?.id || null]);
    if (a.staff) await db.query("insert into public.tree_admins (user_id, tree_id, kind) values ($1, $2, $3) on conflict do nothing", [a.id, a.tree, a.staff]);
  }
  return { A: A.map((a) => ({ key: a.key, label: a.label, id: a.id, email: a.email, name: a.name, person: a.person?.name || null, roles: a.roles, staff: a.staff || null })), trees: { home, t2 }, people: fam.people.length + fam2.people.length };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { db } = await buildDb();
  const have = (await db.query("select count(*)::int n from public.people")).rows[0].n;
  if (have) console.log("already seeded:", have);
  else { const r = await applySeed(db); console.log(JSON.stringify(r, null, 1)); }
  await db.close();
}
