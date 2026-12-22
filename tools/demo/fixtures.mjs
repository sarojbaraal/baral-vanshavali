// Realistic content for the admin / member screens, created through the app's real RPCs as the matching demo users.
import { createEngine } from "./engine.mjs";

export async function applyFixtures(db) {
  const e = createEngine(db);
  const acc = {};
  for (const r of (await db.query("select u.id, split_part(u.email,'@',1) k, pr.position_person_id pid from auth.users u join public.profiles pr on pr.id = u.id")).rows) acc[r.k] = r;
  const who = (k) => ({ uid: acc[k].id });
  const log = [];
  const call = async (k, fn, args) => { const r = await e.rpc(who(k), fn, args); log.push(`${k}.${fn}: ${r.error ? "ERR " + r.error.message.slice(0, 90) : "ok"}`); return r.data; };
  const P = async (id) => (await db.query("select * from public.people where id = $1", [id])).rows[0];
  const kidsOf = async (id) => (await db.query("select * from public.people where father_id = $1 or mother_id = $1 order by birth_bs", [id])).rows;
  const me = (k) => acc[k].pid;

  // ---- change requests from members ----
  const gen = await P(me("general")), you = await P(me("youth")), prem = await P(me("premium"));
  const far = (await db.query("select id, name from public.people where tree_id = (select id from public.trees where is_home) and is_living and id not in ($1,$2,$3) and father_id is not null order by birth_bs desc limit 8", [gen.id, you.id, prem.id])).rows;
  const gFather = gen.father_id, gKids = await kidsOf(gen.id), yFather = you.father_id;
  await call("general", "submit_request", { p_rows: [{ action: "update", person_id: gFather, payload: { phone: "9800000777", occupation: "शिक्षक" }, note: "बुबाको फोन नम्बर र पेशा अद्यावधिक" }] });
  if (gKids[0]) await call("general", "submit_request", { p_rows: [{ action: "update", person_id: gKids[0].id, payload: { birth_bs: "2068-03-14", birth_exact: true }, note: "जन्ममिति जन्मदर्ताबाट" }] });
  await call("youth", "submit_request", { p_rows: [{ action: "add", person_id: null, payload: { name: "आरोही बराल", gender: "F", father_id: yFather, birth_bs: "2081-06-12", is_living: true }, note: "भाइ/बहिनी जन्मिइन्" }] });
  const sib = (await kidsOf(yFather)).find((x) => x.id !== you.id);
  if (sib) await call("youth", "submit_request", { p_rows: [{ action: "delete", person_id: sib.id, payload: {}, note: "दोहोरो प्रविष्टि जस्तो देखियो" }] });
  await call("premium", "submit_request", { p_rows: [{ action: "update", person_id: far[4].id, payload: { address: "पोखरा, कास्की, वडा नं. ८", education: "स्नातक" }, note: "ठेगाना बदलियो" }] });

  // ---- access requests ----
  const stranger = (await db.query("select id from public.people where tree_id = (select id from public.trees where is_home) and is_living and father_id is not null order by birth_bs limit 1 offset 20")).rows[0];
  await call("youth", "request_view", { p_person: stranger.id, p_reason: "बाजेको भाइको परिवार बुझ्न" });
  await call("general", "request_download", { p_reason: "परिवारको भेलामा देखाउन वंशावली प्रिन्ट गर्न" });
  await call("premium", "request_field_access", { p_person: far[5].id, p_fields: ["phone", "address"], p_note: "विवाहको निम्तो पठाउन" });
  await call("youth", "request_anchor", { p_target: far[6].id, p_rel: "father" });

  // ---- messages ----
  await e.rpc({ role: "anon" }, "submit_message", { p_kind: "contact", p_name: "डेमो आगन्तुक", p_email: "visitor@example.invalid", p_subject: "वंशावली जोड्न सकिन्छ?", p_body: "नमस्ते, हाम्रो परिवार पनि यही थरको हो। कसरी जोडिन सकिन्छ?", p_page: "/contact", p_hp: "", p_elapsed: 12000 });
  await call("general", "submit_message", { p_kind: "problem", p_name: "डेमो साधारण", p_email: null, p_subject: "नक्सा ढिलो खुल्छ", p_body: "मोबाइलमा वंशवृक्ष खोल्दा केही सेकेन्ड ढिलो हुन्छ।", p_page: "/app", p_hp: "", p_elapsed: 9000 });
  await call("youth", "submit_message", { p_kind: "problem", p_name: "डेमो युवा", p_email: null, p_subject: "पासवर्ड", p_body: "पासवर्ड रिसेट इमेल आएन, एक पटक जाँच गरिदिनुहोस्।", p_page: "/app", p_hp: "", p_elapsed: 9000 });
  await call("general", "mail_send", { p_thread: (await db.query("select gen_random_uuid() u")).rows[0].u, p_to: acc.admin.id, p_subject: "परिवारको फोटो", p_body: "हजुरबुबाको पुरानो फोटो मसँग छ, कहाँ पठाउने?", p_attachments: [] });

  // ---- wildcard answers, privacy, places ----
  const blank = (await db.query("select id from public.people where is_living and occupation is null and tree_id = (select id from public.trees where is_home) and father_id is not null limit 1")).rows[0];
  await call("general", "submit_wildcard", { p_person: blank.id, p_field: "occupation", p_value: "किसान", p_exact: null });
  await call("general", "set_my_privacy", { p_privacy: { phone: "near" } });
  await call("admin", "set_person_place", { p_person: me("admin"), p_kind: "birth", p_key: null, p_label: "गोरखा", p_hidden: false });
  await call("admin", "set_person_place", { p_person: me("admin"), p_kind: "residence", p_key: null, p_label: "काठमाडौं", p_hidden: false });

  // ---- admin side ----
  await call("admin", "admin_scope_set", { p_user: acc.youth.id, p_root: me("elder"), p_mode: "down", p_expires: null, p_note: "वंश अध्ययनका लागि" });
  await call("admin", "create_invite", { p_person: far[7].id, p_roles: ["general"], p_days: 14 });
  for (const [i, [n, lat, lon, era, note]] of [["गोरखा बजार", 28.0, 84.63, "१९औं शताब्दी", "पूर्खाको मूल थलो"], ["लमजुङ", 28.28, 84.37, "१९औं शताब्दी", "बसाइँ सरेको पहिलो ठाउँ"], ["पोखरा", 28.21, 83.99, "२०औं शताब्दी", "व्यापारका लागि"], ["काठमाडौं", 27.7, 85.32, "२०औं शताब्दी", "अहिलेको मुख्य बसोबास"]].entries())
    await call("admin", "admin_save_heritage_place", { p_id: null, p_seq: i + 1, p_name: n, p_key: null, p_lat: lat, p_lon: lon, p_era: era, p_note: note });

  // ---- member activity spread over the last 3 weeks (the real app logs it on page open) ----
  const users = Object.entries(acc).filter(([k]) => !["newuser", "pending", "suspended", "resetpw"].includes(k));
  let n = 0;
  for (const [k, a] of users) for (let d = 0; d < 21; d++) if ((d * 7 + k.length * 3) % 5 < 2) { await db.query("insert into public.member_activity (user_id, kind, person_id, created_at) values ($1,'visit',null, now() - ($2 || ' days')::interval - (($3 % 20) || ' hours')::interval)", [a.id, String(d), n++]); if (d % 3 === 0) await db.query("insert into public.member_activity (user_id, kind, person_id, created_at) values ($1,'profile',$2, now() - ($3 || ' days')::interval)", [a.id, far[d % far.length].id, String(d)]); }
  await db.query("update auth.users set last_sign_in_at = now() - ((random()*10)::int || ' days')::interval where email like '%@demo.invalid'");
  return log;
}
