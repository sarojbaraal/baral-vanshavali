"use client";
// Admin: "🌿 पहुँच क्षेत्र" (give a member sight of a branch without changing their role) and
// "ℹ नियम र परिभाषा" (what family / near / branch mean, with a live explorer for any person).
import React, { useCallback, useEffect, useMemo, useState } from "react";
import type { VProfile } from "@/lib/vansh/types";
import { np } from "@/lib/vansh/text";
import { useVansh } from "./VanshContext";
import { NumInput, Sx, personOptions, useSx } from "./ui";
import { neStamp } from "@/lib/vansh/bs";

interface Scope { id: string; user_id: string; user_name: string; root_id: string; root_name: string; mode: "down" | "couple"; note: string | null; expires_at: string | null; created_at: string; count: number; expired: boolean }
interface Preview { total: number; new: number; names: string[] }
interface GScope { id: string; group_name: string; root_name: string; mode: "down" | "couple"; note: string | null; expires_at: string | null; count: number; members: number; expired: boolean }
interface GPreview { members: number; member_names: string[]; total: number }
interface LogRow { kind: "grant" | "revoke"; user_name: string; root_name: string; mode: string; by: string; at: string }

const MODE_L = { down: "यो व्यक्ति र तलका सबै वंशज", couple: "यो व्यक्ति र जीवनसाथी मात्र" } as const;

export function ScopesPanel({ users }: { users: VProfile[] }) {
  const { db, g, perms, toast, ask } = useVansh();
  const [rows, setRows] = useState<Scope[]>([]);
  const [log, setLog] = useState<LogRow[]>([]);
  const [user, setUser] = useState("");
  const [mode, setMode] = useState<"down" | "couple">("down");
  const [days, setDays] = useState("");
  const [note, setNote] = useState("");
  const sx = useSx({});
  const [pvr, setPv] = useState<{ key: string; d: Preview } | null>(null);
  const pvKey = `${user}|${sx.value}|${mode}`;
  const pv = pvr && pvr.key === pvKey ? pvr.d : null;
  const [busy, setBusy] = useState(false);
  const [grp, setGrp] = useState(false); // give it to a whole branch instead of one member
  const [grows, setGrows] = useState<GScope[]>([]);
  const [gpvr, setGpv] = useState<{ key: string; d: GPreview } | null>(null);
  const gsx = useSx({});
  const gKey = `${gsx.value}|${sx.value}|${mode}`;
  const gpv = gpvr && gpvr.key === gKey ? gpvr.d : null;
  const opts = useMemo(() => personOptions(g, perms), [g, perms]);

  const load = useCallback(async () => {
    const [a, b, c] = await Promise.all([db.rpc("admin_scope_list"), db.rpc("admin_scope_log"), db.rpc("admin_group_scope_list")]);
    setRows((a.data as Scope[]) || []);
    setGrows((c.data as GScope[]) || []);
    setLog((b.data as LogRow[]) || []);
  }, [db]);
  useEffect(() => {
    load();
  }, [load]);

  // live count before saving
  useEffect(() => {
    if (!user || !sx.value) return;
    let off = false;
    db.rpc("admin_scope_preview", { p_user: user, p_root: sx.value, p_mode: mode }).then(({ data }) => {
      if (!off && data) setPv({ key: `${user}|${sx.value}|${mode}`, d: data as Preview });
    });
    return () => {
      off = true;
    };
  }, [db, user, sx.value, mode]);

  useEffect(() => {
    if (!grp || !gsx.value || !sx.value) return;
    let off = false;
    db.rpc("admin_group_scope_preview", { p_group: gsx.value, p_root: sx.value, p_mode: mode }).then(({ data }) => {
      if (!off && data) setGpv({ key: `${gsx.value}|${sx.value}|${mode}`, d: data as GPreview });
    });
    return () => {
      off = true;
    };
  }, [db, grp, gsx.value, sx.value, mode]);

  const addGroup = async () => {
    if (!gsx.value || !sx.value) return toast("⚠ शाखा र हाँगा दुवै छान्नुहोस्");
    const d = Number(days);
    setBusy(true);
    const { error } = await db.rpc("admin_group_scope_set", {
      p_group: gsx.value, p_root: sx.value, p_mode: mode, p_note: note || null,
      p_expires: d > 0 ? new Date(Date.now() + d * 864e5).toISOString() : null,
    });
    setBusy(false);
    if (error) return toast("⚠ " + error.message);
    toast("✅ शाखालाई पहुँच दिइयो");
    sx.setText("");
    gsx.setText("");
    setNote("");
    load();
  };
  const delGroup = async (s: GScope) => {
    if (!(await ask(`"${s.group_name}" को शाखाका सदस्यले "${s.root_name}" को हाँगा देख्न छाड्छन्। फिर्ता लिने?`, { danger: true }))) return;
    const { error } = await db.rpc("admin_group_scope_delete", { p_id: s.id });
    if (error) return toast("⚠ " + error.message);
    toast("फिर्ता लिइयो");
    load();
  };
  const add = async () => {
    if (!user || !sx.value) return toast("⚠ सदस्य र व्यक्ति दुवै छान्नुहोस्");
    const d = Number(days);
    setBusy(true);
    const { error } = await db.rpc("admin_scope_set", {
      p_user: user, p_root: sx.value, p_mode: mode, p_note: note || null,
      p_expires: d > 0 ? new Date(Date.now() + d * 864e5).toISOString() : null,
    });
    setBusy(false);
    if (error) return toast("⚠ " + error.message);
    toast("✅ पहुँच दिइयो");
    sx.setText("");
    setNote("");
    load();
  };
  const del = async (s: Scope) => {
    if (!(await ask(`${s.user_name} ले "${s.root_name}" को हाँगा देख्न छाड्छ। फिर्ता लिने?`, { danger: true }))) return;
    const { error } = await db.rpc("admin_scope_delete", { p_id: s.id });
    if (error) return toast("⚠ " + error.message);
    toast("फिर्ता लिइयो");
    load();
  };
  const byUser = rows.reduce<Record<string, Scope[]>>((m, s) => ((m[s.user_id] ||= []).push(s), m), {});

  return (
    <>
      <div className="card">
        <p>
          सदस्यको भूमिका नबदली उसले देख्ने हाँगा थप्नुहोस्। यो <b>नाम र सार्वजनिक तथ्य मात्र</b> खोल्छ — फोन, ठेगाना, जन्ममिति आदि मालिकको आफ्नै गोपनीयता सेटिङ अनुसार नै देखिन्छ। हेर्ने अनुमतिले सम्पादन अधिकार दिँदैन।
        </p>
        <fieldset className="scope-modes">
          <label className="chk"><input type="radio" name="scwho" checked={!grp} onChange={() => setGrp(false)} /> एउटा सदस्यलाई</label>
          <label className="chk"><input type="radio" name="scwho" checked={grp} onChange={() => setGrp(true)} /> कुनै शाखाका सबै सदस्यलाई (पछि थपिने सदस्यलाई पनि)</label>
        </fieldset>
        {!grp ? (
          <label>सदस्य
            <select value={user} onChange={(e) => setUser(e.target.value)}>
              <option value="">— सदस्य छान्नुहोस् —</option>
              {users.map((u) => <option key={u.id} value={u.id}>{u.full_name || u.email}</option>)}
            </select>
          </label>
        ) : (
          <>
            <label>शाखाको जरा — यो व्यक्ति र तलकाको स्थानमा रहेका सदस्य</label>
            <Sx st={gsx} options={opts} />
          </>
        )}
        <label>हाँगाको जरा (व्यक्ति)</label>
        <Sx st={sx} options={opts} />
        <fieldset className="scope-modes">
          {(["down", "couple"] as const).map((m) => (
            <label key={m} className="chk"><input type="radio" name="scmode" checked={mode === m} onChange={() => setMode(m)} /> {MODE_L[m]}</label>
          ))}
        </fieldset>
        <div className="row">
          <label style={{ flex: 1 }}>म्याद (दिन, खाली = सधैँ)
            <NumInput inputMode="numeric" digitsOnly value={days} onChange={(v) => setDays(v.slice(0, 4))} />
          </label>
          <label style={{ flex: 2 }}>टिपोट (कारण)
            <input value={note} maxLength={300} onChange={(e) => setNote(e.target.value)} />
          </label>
        </div>
        {grp && gpv && (
          <p className="msg">
            अहिले यो शाखामा <b>{np(gpv.members)}</b> सदस्य छन् {gpv.member_names.length > 0 && <small className="mut">({gpv.member_names.join(", ")}{gpv.members > gpv.member_names.length ? " …" : ""})</small>}। हाँगाले जम्मा {np(gpv.total)} जना समेट्छ।
          </p>
        )}
        {!grp && pv && (
          <p className="msg">
            यसले यो सदस्यलाई <b>{np(pv.new)}</b> नयाँ व्यक्ति देखाउँछ (जम्मा {np(pv.total)} मध्ये)।
            {pv.names.length > 0 && <small className="mut"> {pv.names.join(", ")}{pv.new > pv.names.length ? " …" : ""}</small>}
          </p>
        )}
        <div className="row">{grp ? <button disabled={busy || !gsx.value || !sx.value} onClick={addGroup}>शाखालाई पहुँच दिने</button> : <button disabled={busy || !user || !sx.value} onClick={add}>पहुँच दिने</button>}</div>
      </div>

      {grows.length > 0 && (
        <>
          <h4>शाखाले पाएका पहुँच ({np(grows.length)})</h4>
          {grows.map((s) => (
            <div className="card row scope-row" key={s.id}>
              <span style={{ flex: 1 }}>
                👥 <b>{s.group_name}</b> को शाखा ({np(s.members)} सदस्य) → 🌿 <b>{s.root_name}</b> · {s.mode === "down" ? `तलका सबै (${np(s.count)} जना)` : "जोडी मात्र"}
                {s.expires_at && <small className="mut"> · {s.expired ? "म्याद सकियो" : "म्याद: " + neStamp(s.expires_at)}</small>}
                {s.note && <small className="mut"> · {s.note}</small>}
              </span>
              <button className="bad" onClick={() => delGroup(s)}>फिर्ता</button>
            </div>
          ))}
        </>
      )}
      <h4>दिइएका पहुँच ({np(rows.length)})</h4>
      {!rows.length && <div className="card">अहिलेसम्म कुनै अतिरिक्त पहुँच दिइएको छैन।</div>}
      {Object.entries(byUser).map(([uid, list]) => (
        <div className="card" key={uid}>
          <b>{list[0].user_name}</b>
          {list.map((s) => (
            <div className="row scope-row" key={s.id}>
              <span style={{ flex: 1 }}>
                🌿 <b>{s.root_name}</b> · {s.mode === "down" ? `तलका सबै (${np(s.count)} जना)` : "जोडी मात्र"}
                {s.expires_at && <small className="mut"> · {s.expired ? "म्याद सकियो" : "म्याद: " + neStamp(s.expires_at)}</small>}
                {s.note && <small className="mut"> · {s.note}</small>}
              </span>
              <button className="bad" onClick={() => del(s)}>फिर्ता</button>
            </div>
          ))}
        </div>
      ))}

      {log.length > 0 && (
        <details className="card">
          <summary>हालैका परिवर्तन ({np(log.length)})</summary>
          {log.map((l, i) => (
            <p className="mut" key={i}>
              {neStamp(l.at, true)} · {l.by}: {l.user_name} — {l.root_name} ({l.mode === "down" ? "तलका सबै" : "जोडी"}) {l.kind === "grant" ? "दिइयो" : "फिर्ता लिइयो"}
            </p>
          ))}
        </details>
      )}
    </>
  );
}

/** Super admin: the trees (views opened from a root person). Making a tree moves or copies nobody. */
export function TreesPanel() {
  const { db, g, perms, trees, reloadTrees, toast, ask, askText } = useVansh();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const sx = useSx({});
  const opts = useMemo(() => personOptions(g, perms), [g, perms]);
  // the list is the super admin's; the server enforces it again
  const create = async () => {
    if (!name.trim() || !sx.value) return toast("⚠ रुखको नाम र मूल व्यक्ति दुवै छान्नुहोस्");
    setBusy(true);
    const { error } = await db.rpc("admin_create_tree", { p_name: name.trim(), p_root: sx.value });
    setBusy(false);
    if (error) return toast("⚠ " + error.message);
    toast("✅ रुख बनाइयो");
    setName("");
    sx.setText("");
    reloadTrees();
  };
  const rename = async (t: { id: string; name: string; root_person_id?: string | null }) => {
    const n = await askText("रुखको नयाँ नाम", t.name);
    if (!n || !n.trim() || n.trim() === t.name) return;
    const { error } = await db.rpc("admin_update_tree", { p_id: t.id, p_name: n.trim(), p_root: t.root_person_id ?? null });
    if (error) return toast("⚠ " + error.message);
    reloadTrees();
  };
  const del = async (t: { id: string; name: string }) => {
    if (!(await ask(`"${t.name}" रुख हटाउने? कुनै व्यक्ति मेटिँदैन, रुखको नाम मात्र जान्छ।`, { danger: true }))) return;
    const { error } = await db.rpc("admin_delete_tree", { p_id: t.id });
    if (error) return toast("⚠ " + error.message);
    reloadTrees();
  };
  if (!perms.isAdm) return null;
  return (
    <>
      <h4>रुखहरू ({np(trees.length)})</h4>
      <div className="card">
        <p className="mut"><small>रुख भनेको एक मूल व्यक्ति र तलका सन्तान/जीवनसाथीको दृश्य हो। रुख बनाउँदा कोही सारिँदैन वा नक्कल हुँदैन। सामान्य सदस्यले रुख छान्नु पर्दैन।</small></p>
        {trees.map((t) => (
          <div className="row scope-row" key={t.id}>
            <span style={{ flex: 1 }}>🌳 <b>{t.name}</b>{t.is_home && <small className="mut"> · मुख्य</small>}<small className="mut"> · {t.root_person_id ? g.byId[t.root_person_id]?.name ?? "मूल व्यक्ति" : "मूल व्यक्ति तोकिएको छैन"}</small></span>
            <button className="ghost" onClick={() => rename(t)}>नाम बदल्ने</button>
            {!t.is_home && <button className="bad" onClick={() => del(t)}>हटाउने</button>}
          </div>
        ))}
        <label>नयाँ रुखको नाम</label>
        <input value={name} maxLength={80} placeholder="जस्तै: पौडेल" onChange={(e) => setName(e.target.value)} />
        <label>मूल व्यक्ति</label>
        <Sx st={sx} options={opts} />
        <div className="row"><button disabled={busy || !name.trim() || !sx.value} onClick={create}>रुख बनाउने</button></div>
      </div>
    </>
  );
}

interface Explain { family: { id: string; name: string }[]; near_count: number; near: { id: string; name: string }[]; branch_root: string | null; branch_count: number; branch: { id: string; name: string }[] }

export function RulesPanel() {
  const { db, g, perms } = useVansh();
  const sx = useSx({});
  const opts = useMemo(() => personOptions(g, perms), [g, perms]);
  const [exr, setEx] = useState<{ key: string; d: Explain } | null>(null);
  const ex = exr && exr.key === sx.value ? exr.d : null;
  useEffect(() => {
    if (!sx.value) return;
    let off = false;
    db.rpc("admin_rule_explain", { p_person: sx.value }).then(({ data }) => {
      if (!off && data) setEx({ key: sx.value, d: data as Explain });
    });
    return () => {
      off = true;
    };
  }, [db, sx.value]);
  const list = (a: { id: string; name: string }[], total?: number) => (
    <p className="mut">{a.map((x) => x.name).join(", ")}{total && total > a.length ? ` … (+${np(total - a.length)})` : ""}</p>
  );
  return (
    <>
      <div className="card">
        <h4>👪 परिवार</h4>
        <p>आफू, जीवनसाथी (एकभन्दा बढी भए सबै), बुबा, आमा र छोराछोरी। दाजुभाइ-दिदीबहिनी, हजुरबुबा र नातिनातिना <b>पर्दैनन्</b>।</p>
        <h4>🏡 नजिक</h4>
        <p>परिवार + जसका हजुरबुबा (नभए बुबा) आफ्ना कुनै पनि पुर्खा हुन्, वा आमातर्फका हजुरबुबा आफ्ना पुर्खा हुन्, वा जीवनसाथीका हजुरबुबा आफ्ना पुर्खा हुन्। सहोदर, काका/ठुलोबाका परिवार र चचेरा भाइबहिनी यसमा पर्छन्।</p>
        <h4>🌿 शाखा</h4>
        <p>आफ्ना हजुरबुबा (नभए बुबा) देखि तलका सबै वंशज र तिनका जीवनसाथी। बंशजले यही शाखामा बिना-स्वीकृति सम्पादन गर्न र छाप्न पाउँछ।</p>
        <h4>👁 कसले कति नाम देख्छ</h4>
        <p>एडमिन: सबै। मोडरेटर: एडमिनले लुकाएका बाहेक सबै नाम। बंशज: आफ्नो हजुरबुबा र आमातर्फका हजुरबुबादेखि तलका सबै। सामान्य: आफ्नै थरका। विवरण (फोन, ठेगाना आदि) सबैका लागि मालिकको सेटिङ अनुसार हुन्छ।</p>
        <p className="mut">मालिकले फोन/ठेगाना/जन्ममिति आदि <b>परिवार</b> वा <b>नजिक</b> मा सीमित गर्न सक्छ। १८ वर्षमुनिको जन्ममिति र फोटो “नजिक” बाहिरकालाई लुकाइन्छ।</p>
      </div>
      <div className="card">
        <b>कुनै व्यक्ति छानेर हेर्नुहोस्</b>
        <Sx st={sx} options={opts} />
        {ex && (
          <>
            <h4>👪 परिवार ({np(ex.family.length)})</h4>
            {list(ex.family)}
            <h4>🏡 नजिक ({np(ex.near_count)})</h4>
            {list(ex.near, ex.near_count)}
            <h4>🌿 शाखा{ex.branch_root ? ` — जरा: ${ex.branch_root}` : ""} ({np(ex.branch_count)})</h4>
            {list(ex.branch, ex.branch_count)}
          </>
        )}
      </div>
    </>
  );
}
