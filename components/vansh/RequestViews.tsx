"use client";
// "अनुरोध" (my requests) and "एडमिन" (admin) tabs — ported from the original app.js mineView / adminView.
import React, { useCallback, useEffect, useMemo, useState } from "react";
import type { ChangeRequest, VPerson, VProfile } from "@/lib/vansh/types";
import { ORDER, ROLE_L } from "@/lib/vansh/graph";
import { ACT, STATUS, describeRequest, groupBatches } from "@/lib/vansh/requests";
import { np } from "@/lib/vansh/text";
import { useVansh } from "./VanshContext";
import { Sx, personOptions, useSx } from "./ui";
import { AcctDialog, AvatarsDialog } from "./AdminDialogs";
import { AnchorDialog, HideDialog } from "./PersonDialogs";
import ReviewPanel, { reviewCount } from "./ReviewPanel";
import { AnchorRequestsPanel, PreviewAsPanel, ViewRequestsPanel } from "./ViewAccess";
import { reviewIssues } from "@/lib/vansh/review";

function Req({ r, byId }: { r: ChangeRequest; byId: Record<string, VPerson> }) {
  const d = describeRequest(r, byId);
  return (
    <>
      <b>{d.action}</b>
      {d.who ? ` — ${d.who}` : ""}
      {d.lines.map((l, i) => (
        <React.Fragment key={i}>
          <br />
          {l}
        </React.Fragment>
      ))}
      {d.note && (
        <>
          <br />
          <span className="mut">सन्देश: {d.note}</span>
        </>
      )}
    </>
  );
}

export function MineView() {
  const { db, me, g } = useVansh();
  const [rows, setRows] = useState<ChangeRequest[] | null>(null);
  useEffect(() => {
    if (!me) return;
    db.from("change_requests")
      .select("*")
      .eq("requested_by", me.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => setRows((data as ChangeRequest[]) || []));
  }, [db, me]);
  const by: Record<string, ChangeRequest[]> = {};
  (rows || []).forEach((r) => (by[r.status] ||= []).push(r));
  const keys = ["pending", "approved", "rejected"].filter((s) => by[s]);
  if (rows === null) return null;
  if (!keys.length) return <div className="card">अझै कुनै अनुरोध छैन।</div>;
  return (
    <>
      {keys.map((s) => (
        <details className="hcat" key={s} open={s === "pending"}>
          <summary>
            <span>{STATUS[s]}</span>
            <span className="cnt">{np(by[s].length)}</span>
          </summary>
          <div className="reqgrid hscroll">
            {by[s].map((r) => (
              <div className="card" key={r.id}>
                <Req r={r} byId={g.byId} />
                {r.reject_reason && <p className="mut">कारण: {r.reject_reason}</p>}
              </div>
            ))}
          </div>
        </details>
      ))}
    </>
  );
}

// ---------------- admin ----------------
type Sec = "req" | "new" | "mem" | "hist" | "rev" | "view" | "as" | "msg" | "mail" | "hid";
interface SiteMsg { id: string; kind: "contact" | "problem"; name: string | null; email: string | null; subject: string | null; body: string; page: string | null; sender: string | null; status: "new" | "read" | "done"; created_at: string; replies?: { id: string; body: string; status: string; at: string; by: string }[] }

/** One reply box under a message: written here, e-mailed to the sender by the reply-message function. */
function ReplyBox({ m, onSent }: { m: { id: string; email: string | null; inbound?: boolean }; onSent: () => void }) {
  const { db, toast } = useVansh();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const send = async () => {
    if (!text.trim()) return setErr("जवाफ लेख्नुहोस्");
    setBusy(true);
    setErr("");
    const { data, error } = await db.functions.invoke("reply-message", { body: { ...(m.inbound ? { inbound_id: m.id } : { message_id: m.id }), body: text } });
    setBusy(false);
    let msg = (data as { error?: string } | null)?.error || "";
    if (!msg && error) {
      try { msg = ((await (error as { context?: Response }).context?.json?.()) as { error?: string })?.error || ""; } catch { /* keep generic */ }
      msg = msg || "जवाफ पठाउन सकिएन";
    }
    if (msg) return setErr(msg);
    toast("✅ जवाफ इमेलबाट पठाइयो");
    setText("");
    setOpen(false);
    onSent();
  };
  if (!m.email) return <p className="mut">यो सन्देशमा इमेल ठेगाना छैन, त्यसैले इमेलबाट जवाफ दिन मिल्दैन।</p>;
  if (!open) return <button onClick={() => setOpen(true)}>↩ जवाफ लेख्ने</button>;
  return (
    <div className="ml-compose ml">
      <label>
        {m.email} लाई जवाफ
        <textarea value={text} rows={5} maxLength={5000} onChange={(e) => setText(e.target.value)} autoFocus />
      </label>
      <p className="mut ml-hint">यो इमेलबाट जान्छ; पठाउनेले जवाफ दिए परिवारको इमेल बक्समा पुग्छ।</p>
      <div className="msg">{err}</div>
      <div className="row">
        <button disabled={busy} onClick={send}>{busy ? "पठाउँदै…" : "इमेल पठाउने"}</button>
        <button className="ghost" disabled={busy} onClick={() => setOpen(false)}>रद्द</button>
      </div>
    </div>
  );
}

/** Messages from the contact form and "समस्या रिपोर्ट" (admin and moderator): read, answer by e-mail, mark done. */
function InboxPanel({ rows, onSet, onSent }: { rows: SiteMsg[]; onSet: (id: string, st: SiteMsg["status"]) => void; onSent: () => void }) {
  if (!rows.length) return <div className="card">अहिलेसम्म कुनै सन्देश आएको छैन।</div>;
  return (
    <>
      {rows.map((m) => (
        <div className={`card msgc ${m.status}`} key={m.id}>
          <p className="mut">
            {m.kind === "problem" ? "⚠ समस्या" : "✉ सम्पर्क"} · {new Date(m.created_at).toLocaleString("ne-NP")}
            {m.status === "new" ? " · नयाँ" : m.status === "done" ? " · सकियो" : ""}
          </p>
          <h4>{m.subject || (m.kind === "problem" ? "समस्या रिपोर्ट" : "सन्देश")}</h4>
          <p style={{ whiteSpace: "pre-wrap" }}>{m.body}</p>
          <p className="mut">
            {[m.name || m.sender, m.email].filter(Boolean).join(" · ")}
            {m.page ? ` · पृष्ठ: ${m.page}` : ""}
          </p>
          {(m.replies || []).map((r) => (
            <div key={r.id} className={"ml-msg mine" + (r.status === "failed" ? " failed" : "")}>
              <div className="ml-meta">{r.by} · {new Date(r.at).toLocaleString("ne-NP")}{r.status === "failed" ? " · ⚠ पठाउन सकिएन" : " · इमेलबाट पठाइयो"}</div>
              <p>{r.body}</p>
            </div>
          ))}
          <div className="row">
            <ReplyBox m={m} onSent={onSent} />
            {m.status !== "done" ? <button className="ghost" onClick={() => onSet(m.id, "done")}>सकियो</button> : <button className="ghost" onClick={() => onSet(m.id, "new")}>फेरि खोल्ने</button>}
            {m.status === "new" && <button className="ghost" onClick={() => onSet(m.id, "read")}>पढियो</button>}
          </div>
        </div>
      ))}
    </>
  );
}
interface InMail { id: string; from_name: string | null; from_email: string; subject: string | null; body: string; attach: { name: string; size: number }[]; at: string; status: "new" | "read" | "done"; replies: { id: string; body: string; status: string; at: string; by: string }[] }
interface InboxData { synced_at: string | null; error: string | null; rows: InMail[] }

/** E-mails that reached the family mailbox (read by the inbound-sync function): read, answer, mark done. Staff only. */
function MailInboxPanel({ data, reload }: { data: InboxData | null; reload: () => void }) {
  const { db, toast } = useVansh();
  const [busy, setBusy] = useState(false);
  const sync = async () => {
    setBusy(true);
    const { data: d, error } = await db.functions.invoke("inbound-sync", { body: {} });
    setBusy(false);
    if (error || (d as { ok?: boolean } | null)?.ok === false) toast("⚠ मेलबक्स पढ्न सकिएन");
    else toast(`✅ जाँचियो (नयाँ ${np((d as { imported?: number } | null)?.imported || 0)})`);
    reload();
  };
  const set = async (id: string, st: string) => {
    const { error } = await db.rpc("inbound_set_status", { p_id: id, p_status: st });
    if (error) return toast("⚠ " + error.message);
    reload();
  };
  if (!data) return null;
  return (
    <>
      <div className="row" style={{ margin: "0 0 1rem", alignItems: "center" }}>
        <button disabled={busy} onClick={sync}>{busy ? "जाँच्दै…" : "🔄 अहिले जाँच्ने"}</button>
        <span className="mut">{data.synced_at ? "पछिल्लो जाँच: " + new Date(data.synced_at).toLocaleString("ne-NP") : "अझै जाँचिएको छैन"} · हरेक ५ मिनेटमा आफैं जाँचिन्छ</span>
      </div>
      {data.error && <p className="msg">⚠ मेलबक्स पढ्न सकिएन: {data.error}</p>}
      {!data.rows.length && <div className="card">अहिलेसम्म कुनै इमेल आएको छैन।</div>}
      {data.rows.map((m) => (
        <div className={`card msgc ${m.status}`} key={m.id}>
          <p className="mut">
            ✉ {new Date(m.at).toLocaleString("ne-NP")}
            {m.status === "new" ? " · नयाँ" : m.status === "done" ? " · सकियो" : ""}
          </p>
          <h4>{m.subject || "(विषय छैन)"}</h4>
          <p style={{ whiteSpace: "pre-wrap" }}>{m.body}</p>
          <p className="mut">{[m.from_name, m.from_email].filter(Boolean).join(" · ")}</p>
          {m.attach?.length > 0 && <p className="mut">📎 संलग्न (यहाँ देखिँदैन, Zoho मेलमा हेर्नुहोस्): {m.attach.map((a) => a.name).join(", ")}</p>}
          {(m.replies || []).map((r) => (
            <div key={r.id} className={"ml-msg mine" + (r.status === "failed" ? " failed" : "")}>
              <div className="ml-meta">{r.by} · {new Date(r.at).toLocaleString("ne-NP")}{r.status === "failed" ? " · ⚠ पठाउन सकिएन" : " · इमेलबाट पठाइयो"}</div>
              <p>{r.body}</p>
            </div>
          ))}
          <div className="row">
            <ReplyBox m={{ id: m.id, email: m.from_email, inbound: true }} onSent={reload} />
            {m.status !== "done" ? <button className="ghost" onClick={() => set(m.id, "done")}>सकियो</button> : <button className="ghost" onClick={() => set(m.id, "new")}>फेरि खोल्ने</button>}
            {m.status === "new" && <button className="ghost" onClick={() => set(m.id, "read")}>पढियो</button>}
          </div>
        </div>
      ))}
    </>
  );
}
const REQ_SEL = "*, profiles!change_requests_requested_by_fkey(full_name,email)";

function RoleBoxes({ roles, onChange }: { roles: string[]; onChange: (r: string[]) => void }) {
  return (
    <div className="roles">
      {ORDER.slice().reverse().map((r) => (
        <label className="rcb" key={r}>
          <input
            type="checkbox"
            checked={roles.includes(r)}
            onChange={(e) => onChange(e.target.checked ? [...roles, r] : roles.filter((x) => x !== r))}
          />{" "}
          {ROLE_L[r]}
        </label>
      ))}
    </div>
  );
}

const initialRoles = (u: VProfile): string[] => {
  const base = u.roles || (u.role === "admin" ? [...ORDER] : u.role === "member" ? ["general"] : []);
  return !u.roles?.length && u.role === "pending" ? ["general"] : base;
};

function UserCard({ u, isNew, onSave, onAnchor, onSuspend, onDelete }: { u: VProfile; isNew: boolean; onSave: (u: VProfile, roles: string[], pos: string) => Promise<void>; onAnchor: () => void; onSuspend: (u: VProfile) => void; onDelete: (u: VProfile) => void }) {
  const { g, perms, me } = useVansh();
  const self = me?.id === u.id;
  const [roles, setRoles] = useState<string[]>(() => initialRoles(u));
  const sx = useSx({ value: u.position_person_id, label: u.position_person_id ? g.byId[u.position_person_id]?.name || "" : "" });
  const opts = useMemo(
    () =>
      personOptions(g, perms, (p) => {
        const f = p.father_id ? g.byId[p.father_id] : null;
        return (f ? " (बुबा: " + f.name + ")" : "") + (p.birth_bs ? " · " + String(p.birth_bs).slice(0, 4) : "");
      }),
    [g, perms]
  );
  const c = u.position_person_id ? g.byId[u.position_person_id] : null;
  const q = u.position_parent_id ? g.byId[u.position_parent_id] : null;
  const gr = u.position_grand_id ? g.byId[u.position_grand_id] : null;
  return (
    <div className="card">
      <b>{u.full_name || "—"}</b> · <span className={isNew ? "" : "mut"}>{u.email}</span>
      {u.suspended_at && <span className="badge" style={{ marginLeft: ".5rem", color: "var(--bad, #e5484d)" }}>⏸ निलम्बित</span>}
      {isNew && (
        <p className="mut">
          {c ? <>स्थान: {c.name}<br /></> : q ? <>स्थान: {q.name} को सन्तान<br /></> : gr ? <>स्थान: {gr.name} को वंश<br /></> : null}
          दिएको परिचय — बुबा: <b>{u.claim_father || "—"}</b> · हजुरबुबा: <b>{u.claim_grand || "—"}</b>
          {(u.birth_bs || u.phone || u.location) && (
            <>
              <br />
              जन्म मिति: <b>{u.birth_bs || "—"}</b> · फोन: <b>{u.phone || "—"}</b> · ठेगाना: <b>{u.location || "—"}</b>
              {sx.value && g.byId[sx.value] && (() => {
                const t = g.byId[sx.value];
                const d: string[] = [];
                if (u.birth_bs && t.birth_bs && t.birth_bs !== u.birth_bs) d.push(`जन्म मिति (अहिले: ${t.birth_bs})`);
                if (u.phone && t.phone && t.phone !== u.phone) d.push(`फोन (अहिले: ${t.phone})`);
                if (u.location && t.address && t.address !== u.location) d.push(`ठेगाना (अहिले: ${t.address})`);
                return (
                  <>
                    <br />
                    <span className="mut">स्वीकृत गर्दा {t.name} का खाली फिल्डमा मात्र भरिन्छ।{d.length ? " फरक परेका (नबदलिने): " + d.join(", ") : ""}</span>
                  </>
                );
              })()}
            </>
          )}
        </p>
      )}
      <RoleBoxes roles={roles} onChange={setRoles} />
      <Sx st={sx} options={opts} />
      <div className="row">
        <button
          className={isNew ? "" : "ghost"}
          onClick={async () => {
            if (!roles.length) return alert("कम्तिमा एउटा भूमिका छान्नुहोस्।");
            if (isNew && !sx.value) return alert("पहिले वंशावलीमा यिनको स्थान छान्नुहोस् (नाम टाइप गरेर खोज्नुहोस्)।");
            await onSave(u, roles, sx.value);
          }}
        >
          {isNew ? "स्वीकृत गर्ने" : "सुरक्षित गर्ने"}
        </button>
        <button className="ghost" onClick={onAnchor}>🧭 नाता सन्दर्भ{u.custom_anchor ? " ✓" : ""}</button>
        {!self && (
          <>
            <button className="ghost" onClick={() => onSuspend(u)}>{u.suspended_at ? "▶ पुनः सक्रिय" : "⏸ निलम्बन"}</button>
            <button className="bad" onClick={() => onDelete(u)}>🗑 मेट्ने</button>
          </>
        )}
      </div>
    </div>
  );
}

export function AdminView() {
  const { db, g, perms, toast, reload, openDialog } = useVansh();
  const adm = perms.isAdm;
  const staff = perms.isStaff;
  const [sec, setSec] = useState<Sec>("req");
  const [reqCat, setReqCat] = useState("all");
  const [histOpen, setHistOpen] = useState<string[]>([]);
  const [viewN0, setViewN] = useState(0);
  const [ancN, setAncN] = useState(0);
  const viewN = viewN0 + ancN;
  const [msgs, setMsgs] = useState<SiteMsg[]>([]);
  const [inbox, setInbox] = useState<InboxData | null>(null);
  const [data, setData] = useState<{ reqs: ChangeRequest[]; users: VProfile[]; hist: ChangeRequest[] } | null>(null);

  const fetchAll = useCallback(async () => {
    const [{ data: reqs }, { data: users }, { data: hist }] = await Promise.all([
      db.from("change_requests").select(REQ_SEL).eq("status", "pending").order("created_at"),
      adm ? db.from("profiles").select("*").order("full_name") : Promise.resolve({ data: [] }),
      adm
        ? db.from("change_requests").select(REQ_SEL).neq("status", "pending").order("created_at", { ascending: false }).limit(200)
        : Promise.resolve({ data: [] }),
    ]);
    if (staff) {
      const { data: ms } = await db.rpc("list_messages");
      setMsgs((ms as SiteMsg[]) || []);
      const { data: ib } = await db.rpc("inbound_list");
      setInbox((ib as InboxData) || null);
    }
    if (adm) {
      const { data: vr } = await db.rpc("admin_view_requests");
      setViewN(((vr as { status: string }[]) || []).filter((r) => r.status === "pending").length);
      const { data: ar } = await db.rpc("admin_anchor_requests");
      setAncN(((ar as unknown[]) || []).length);
    }
    setData({ reqs: (reqs as ChangeRequest[]) || [], users: (users as VProfile[]) || [], hist: (hist as ChangeRequest[]) || [] });
  }, [db, adm, staff]);
  useEffect(() => {
    fetchAll();
  }, [fetchAll]);
  const anchorFor = (u: VProfile) => openDialog(<AnchorDialog userId={u.id} current={u.custom_anchor} onDone={fetchAll} />);

  const refresh = async () => {
    toast("✅ सुरक्षित भयो");
    await reload();
    await fetchAll();
  };

  if (!data) return null;
  const { reqs, users, hist } = data;
  const pend = users.filter((u) => !u.roles?.length && u.role === "pending");
  const mem = users.filter((u) => !pend.includes(u));
  const groups = groupBatches(reqs);
  const okIds = hist.filter((r) => r.status === "approved").map((r) => r.id);
  const cn = (c: string) => (c === "all" ? groups.length : groups.filter((x) => x.items[0].action === c).length);
  const keys: Sec[] = adm ? ["req", "msg", "mail", "view", "new", "mem", "rev", "hid", "as", "hist"] : staff ? ["req", "msg", "mail"] : ["req"];
  const cur: Sec = keys.includes(sec) ? sec : keys[0];

  const approve = async (ids: string[]) => {
    let err;
    for (const id of ids) {
      const rq = reqs.find((x) => x.id === id);
      ({ error: err } = await db.rpc("review_request", { req: id, approve: true }));
      if (!err && rq?.person_id && (rq.payload as Record<string, unknown> | null)?.facebook !== undefined)
        ({ error: err } = await db.rpc("set_facebook", { pid: rq.person_id, url: (rq.payload as Record<string, unknown>).facebook }));
      if (err) break;
    }
    if (err) return alert(err.message);
    await refresh();
  };
  const reject = async (ids: string[]) => {
    const reason = prompt("अस्वीकार गर्ने कारण?");
    if (reason === null) return;
    let err;
    for (const id of ids) {
      ({ error: err } = await db.rpc("review_request", { req: id, approve: false, reason }));
      if (err) break;
    }
    if (err) return alert(err.message);
    await refresh();
  };
  const remove = async (ids: string[]) => {
    if (!confirm(`${ids.length} अनुरोध स्थायी रूपमा मेट्ने?`)) return;
    const { data: d, error } = await db.from("change_requests").delete().in("id", ids).select("id");
    if (error) return alert(error.message);
    if (!d?.length) return alert("मेटिएन — Supabase मा एडमिनलाई change_requests delete गर्ने अनुमति चाहिन्छ (migration.sql हेर्नुहोस्)।");
    await refresh();
  };
  const saveUser = async (u: VProfile, roles: string[], pos: string) => {
    let { error: err } = await db.rpc("set_roles", { target: u.id, new_roles: roles });
    if (!err) ({ error: err } = await db.rpc("set_position", { target: u.id, p_person: pos || null }));
    if (err) return alert(err.message);
    await refresh();
  };

  const suspend = async (u: VProfile) => {
    const on = !u.suspended_at;
    const nm = u.full_name || u.email;
    if (!confirm(on ? `${nm} को खाता निलम्बन गर्ने? उनी लगइन गर्न सक्ने छैनन्।` : `${nm} को खाता फेरि सक्रिय गर्ने?`)) return;
    const { error } = await db.rpc("admin_suspend_user", { p_user: u.id, p_suspend: on });
    if (error) return alert(error.message);
    await refresh();
  };
  const delUser = async (u: VProfile) => {
    const nm = u.full_name || u.email;
    if (!confirm(`${nm} को खाता स्थायी रूपमा मेट्ने? यो फिर्ता हुँदैन। (वंशावलीमा उनको व्यक्ति-विवरण रहिरहन्छ।)`)) return;
    if (prompt("पुष्टि गर्न 'मेट्ने' टाइप गर्नुहोस्") !== "मेट्ने") return;
    const { error } = await db.rpc("admin_delete_user", { p_user: u.id });
    if (error) return alert(error.message);
    await refresh();
  };

  const hiddenN = adm ? g.people.filter((p) => p.hidden).length : 0;
  const revN = adm ? reviewCount(reviewIssues(g.people)) : 0;
  const sections: Record<Sec, [string, number]> = {
    new: ["🙋‍♂️ नयाँ सदस्य", pend.length],
    mem: ["🛡 सदस्य भूमिका", mem.length],
    req: ["📝 परिवर्तन अनुरोध", groups.length],
    rev: ["🧭 सम्बन्ध समीक्षा", revN],
    hist: ["🕘 अनुरोध इतिहास", hist.length],
    view: ["👁 हेर्ने अनुमति", viewN],
    hid: ["🙈 लुकाइएका सदस्य", hiddenN],
    as: ["🔎 पूर्वावलोकन", 0],
    msg: ["📩 सन्देश", msgs.filter((m) => m.status === "new").length],
    mail: ["📥 इनबक्स", (inbox?.rows || []).filter((m) => m.status === "new").length],
  };
  const setMsg = async (id: string, st: SiteMsg["status"]) => {
    const { error } = await db.rpc("set_message_status", { p_id: id, p_status: st });
    if (error) return toast("⚠ " + error.message);
    setMsgs((x) => x.map((m) => (m.id === id ? { ...m, status: st } : m)));
  };

  const CATS: [string, string][] = [["all", "सबै"], ["add", "➕ थप्ने"], ["update", "✏ सच्याउने"], ["delete", "🗑 हटाउने"]];

  let body: React.ReactNode;
  if (cur === "req") {
    body = (
      <>
        <div className="rchips">
          {CATS.map(([k, l]) => (
            <button key={k} className={`ghost ${reqCat === k ? "on" : ""}`} onClick={() => setReqCat(k)}>
              {l} ({np(cn(k))})
            </button>
          ))}
        </div>
        <div className="reqgrid">
          {groups
            .filter((x) => reqCat === "all" || x.items[0].action === reqCat)
            .map((x) => {
              const ids = x.items.map((r) => r.id);
              const r0 = x.items[0];
              return (
                <div className="card req-card" key={ids.join(",")}>
                  <div className="req-content">
                    {x.items.length > 1 && (
                      <>
                        <b>{x.items.length} सन्तान एकैसाथ</b>
                        <hr />
                      </>
                    )}
                    {x.items.map((r, i) => (
                      <React.Fragment key={r.id}>
                        {i > 0 && <hr />}
                        <Req r={r} byId={g.byId} />
                      </React.Fragment>
                    ))}
                    <p className="mut">अनुरोधकर्ता: {r0.profiles?.full_name || r0.profiles?.email}</p>
                  </div>
                  <div className="row">
                    <button onClick={() => approve(ids)}>{x.items.length > 1 ? "सबै स्वीकृत" : "स्वीकृत"}</button>
                    <button className="bad" onClick={() => reject(ids)}>{x.items.length > 1 ? "सबै अस्वीकार" : "अस्वीकार"}</button>
                  </div>
                </div>
              );
            })}
        </div>
      </>
    );
  } else if (cur === "rev") {
    body = <ReviewPanel />;
  } else if (cur === "view") {
    body = (
      <>
        <AnchorRequestsPanel onCount={setAncN} />
        <ViewRequestsPanel onCount={setViewN} />
      </>
    );
  } else if (cur === "hid") {
    body = <HiddenPanel />;
  } else if (cur === "as") {
    body = <PreviewAsPanel />;
  } else if (cur === "msg") {
    body = <InboxPanel rows={msgs} onSet={setMsg} onSent={fetchAll} />;
  } else if (cur === "mail") {
    body = <MailInboxPanel data={inbox} reload={fetchAll} />;
  } else if (cur === "new") {
    body = <>{pend.map((u) => <UserCard key={u.id} u={u} isNew onSave={saveUser} onAnchor={() => anchorFor(u)} onSuspend={suspend} onDelete={delUser} />)}</>;
  } else if (cur === "mem") {
    body = <>{mem.map((u) => <UserCard key={u.id} u={u} isNew={false} onSave={saveUser} onAnchor={() => anchorFor(u)} onSuspend={suspend} onDelete={delUser} />)}</>;
  } else {
    const hg: Record<string, ChangeRequest[]> = {};
    hist.forEach((r) => (hg[r.status + ":" + r.action] ||= []).push(r));
    const cats = ["approved", "rejected"].flatMap((s) => ["add", "update", "delete"].map((x) => [s + ":" + x, s, x] as const)).filter(([k]) => hg[k]);
    body = (
      <>
        {okIds.length > 0 && (
          <div className="row" style={{ marginBottom: ".8rem" }}>
            <button className="bad" onClick={() => remove(okIds)}>सबै स्वीकृत इतिहास मेट्ने ({okIds.length})</button>
          </div>
        )}
        {cats.map(([k, s, x]) => {
          const L = hg[k];
          return (
            <details
              className="hcat"
              key={k}
              open={histOpen.includes(k)}
              onToggle={(e) => {
                const o = (e.currentTarget as HTMLDetailsElement).open;
                setHistOpen((h) => (o ? (h.includes(k) ? h : [...h, k]) : h.filter((y) => y !== k)));
              }}
            >
              <summary>
                <span>
                  {s === "approved" ? "✅" : "❌"} {STATUS[s]} · {ACT[x]}
                </span>
                <span className="cnt">{np(L.length)}</span>
              </summary>
              <div className="row" style={{ margin: ".2rem 0 .7rem" }}>
                <button className="bad" onClick={() => remove(L.map((r) => r.id))}>यो वर्गका सबै मेट्ने ({np(L.length)})</button>
              </div>
              <div className="reqgrid hscroll">
                {L.map((r) => (
                  <div className="card" key={r.id}>
                    <Req r={r} byId={g.byId} />
                    <p className="mut">
                      {r.profiles?.full_name || r.profiles?.email}
                      {r.reject_reason ? ` · कारण: ${r.reject_reason}` : ""}
                    </p>
                    <div className="row" style={{ marginTop: ".4rem" }}>
                      <button className="bad" onClick={() => remove([r.id])}>मेट्ने</button>
                    </div>
                  </div>
                ))}
              </div>
            </details>
          );
        })}
      </>
    );
  }

  const [ttl, cnt] = sections[cur];
  const empty = cnt === 0 && cur !== "hist" && cur !== "rev" && cur !== "view" && cur !== "as" && cur !== "msg" && cur !== "mail" && cur !== "hid";
  return (
    <div className="adm">
      <div className="adm-main">
        <h2>
          {ttl} ({np(cnt)})
        </h2>
        {adm && (
          <div className="row" style={{ margin: "0 0 1rem" }}>
            <button onClick={() => openDialog(<AcctDialog onDone={fetchAll} />)}>➕ खाता बनाउने</button>
            <button className="ghost" onClick={() => openDialog(<AvatarsDialog />)}>🏞️ डिफल्ट अवतार</button>
          </div>
        )}
        {empty || (cur === "hist" && !hist.length) ? <div className="card">यहाँ अहिले केही छैन।</div> : body}
      </div>
      <aside className="adm-side" aria-label="एडमिन सेक्सन">
        <h4>सेक्सन</h4>
        {keys.map((k) => (
          <button key={k} className={k === cur ? "on" : ""} onClick={() => setSec(k)}>
            <span>{sections[k][0]}</span>
            <span className="cnt">{np(sections[k][1])}</span>
          </button>
        ))}
      </aside>
    </div>
  );
}

/** Admin: every hidden member in one list, so nobody stays hidden by forgetting; show again one by one or all at once. */
function HiddenPanel() {
  const { db, g, openDialog, reload, toast } = useVansh();
  const [q, setQ] = useState("");
  const all = g.people.filter((p) => p.hidden).sort((a, b) => a.name.localeCompare(b.name, "ne"));
  const rows = q.trim() ? all.filter((p) => p.name.includes(q.trim())) : all;
  const showAll = async () => {
    if (!confirm(`लुकाइएका सबै ${np(all.length)} सदस्य फेरि देखाउने?`)) return;
    for (const p of all) {
      const { error } = await db.rpc("admin_set_hidden", { p_id: p.id, p_hidden: false });
      if (error) return alert(error.message);
    }
    await reload();
    toast("👁 सबै फेरि देखिने भए");
  };
  if (!all.length) return <div className="card">कोही पनि लुकाइएको छैन।</div>;
  return (
    <>
      <p className="mut">यी सदस्य एडमिनबाहेक कसैले देख्दैनन्, र छाप्दा/डाउनलोडमा पनि आउँदैनन्।</p>
      <div className="row" style={{ marginBottom: ".8rem" }}>
        <input placeholder="नामले खोज्ने" value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="ghost" onClick={showAll}>सबै फेरि देखाउने ({np(all.length)})</button>
      </div>
      {rows.map((p) => {
        const f = p.father_id ? g.byId[p.father_id]?.name : "";
        return (
          <div className="card" key={p.id}>
            🙈 <b>{p.name}</b>
            <span className="mut">{f ? ` · बुबा: ${f}` : ""}{p.birth_bs ? ` · जन्म ${p.birth_bs}` : ""}{p.is_living === false ? " · दिवङ्गत" : ""}</span>
            <div className="row">
              <button onClick={() => openDialog(<HideDialog p={p} />)}>👁 फेरि देखाउने</button>
            </div>
          </div>
        );
      })}
    </>
  );
}
