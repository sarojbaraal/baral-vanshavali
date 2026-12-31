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
import { RulesPanel, ScopesPanel, TreesPanel } from "./AccessScopes";
import { BranchStaffAdmin } from "./BranchStaff";
import { ActivityPanel } from "./ActivityPanel";
import { GenerationPanel } from "./GenerationPanel";
import { KinRulesPanel } from "./KinRulesPanel";
import { PlaceCleanupPanel } from "./PlaceCleanup";
import { DownloadRequestsPanel } from "./DownloadRequests";
import { AnchorRequestsPanel, PreviewAsPanel, ViewRequestsPanel } from "./ViewAccess";
import { reviewIssues } from "@/lib/vansh/review";
import { neStamp } from "@/lib/vansh/bs";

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
/** sidebar groups: what needs a decision, who the members are, and the rest */
const GROUPS: [string, Sec[]][] = [
  ["काम बाँकी", ["req", "msg", "view", "dl", "new"]],
  ["सदस्य र पहुँच", ["mem", "scope", "hid", "act"]],
  ["डाटा र नियम", ["rev", "hist", "rules", "gen", "kin", "plc", "as"]],
];
const ATTN: Sec[] = ["req", "msg", "view", "dl", "new", "rev"]; // a count here means something is waiting
type Sec = "dl" | "kin" | "plc" | "gen" | "req" | "new" | "mem" | "hist" | "rev" | "view" | "as" | "msg" | "hid" | "scope" | "rules" | "act";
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

/** Messages from the contact form and "समस्या रिपोर्ट" (admin and moderator): a compact list, click a row to read, answer by e-mail, mark done. Admin can delete. */
function MsgRow({ m, onSet, onSent, onDelete }: { m: SiteMsg; onSet: (id: string, st: SiteMsg["status"]) => void; onSent: () => void; onDelete?: (ids: string[]) => void }) {
  const { ask } = useVansh();
  const [open, setOpen] = useState(false);
  const toggle = () => {
    if (!open && m.status === "new") onSet(m.id, "read");
    setOpen(!open);
  };
  const who = [m.name || m.sender, m.email].filter(Boolean).join(" · ");
  return (
    <div className={`card msgc ${m.status}${open ? " open" : ""}`}>
      <button type="button" className="msg-head" aria-expanded={open} onClick={toggle}>
        <span className="msg-ico" aria-hidden="true">{m.kind === "problem" ? "⚠" : "✉"}</span>
        <span className="msg-sub">
          <b>{m.subject || (m.kind === "problem" ? "समस्या रिपोर्ट" : "सन्देश")}</b>
          <small>{who || "—"} · {neStamp(m.created_at)}</small>
        </span>
        {m.status === "new" && <span className="msg-tag new">नयाँ</span>}
        {m.status === "done" && <span className="msg-tag">सकियो</span>}
        {!!m.replies?.length && <span className="msg-tag">↩ {np(m.replies.length)}</span>}
        <span className="msg-car" aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      {open && (
        <div className="msg-body">
          <p className="mut">{m.kind === "problem" ? "समस्या" : "सम्पर्क"} · {neStamp(m.created_at, true)}{m.page ? ` · पृष्ठ: ${m.page}` : ""}</p>
          <p style={{ whiteSpace: "pre-wrap" }}>{m.body}</p>
          {(m.replies || []).map((r) => (
            <div key={r.id} className={"ml-msg mine" + (r.status === "failed" ? " failed" : "")}>
              <div className="ml-meta">{r.by} · {neStamp(r.at, true)}{r.status === "failed" ? " · ⚠ पठाउन सकिएन" : " · इमेलबाट पठाइयो"}</div>
              <p>{r.body}</p>
            </div>
          ))}
          <div className="row">
            <ReplyBox m={m} onSent={onSent} />
            {m.status !== "done" ? <button className="ghost" onClick={() => onSet(m.id, "done")}>सकियो</button> : <button className="ghost" onClick={() => onSet(m.id, "new")}>फेरि खोल्ने</button>}
            {onDelete && <button className="bad" onClick={async () => (await ask("यो सन्देश र यसका जवाफ स्थायी रूपमा मेट्ने?", { danger: true })) && onDelete([m.id])}>🗑 मेट्ने</button>}
          </div>
        </div>
      )}
    </div>
  );
}

function InboxPanel({ rows, onSet, onSent, onDelete }: { rows: SiteMsg[]; onSet: (id: string, st: SiteMsg["status"]) => void; onSent: () => void; onDelete?: (ids: string[]) => void }) {
  const { ask } = useVansh();
  if (!rows.length) return <div className="card">अहिलेसम्म कुनै सन्देश आएको छैन।</div>;
  const done = rows.filter((m) => m.status === "done");
  return (
    <>
      {onDelete && done.length > 0 && (
        <div className="row" style={{ margin: "0 0 .8rem" }}>
          <button className="bad" onClick={async () => (await ask(`सकिएका ${np(done.length)} सन्देश स्थायी रूपमा मेट्ने?`, { danger: true })) && onDelete(done.map((m) => m.id))}>🗑 सकिएका सबै मेट्ने ({np(done.length)})</button>
        </div>
      )}
      {rows.map((m) => <MsgRow key={m.id} m={m} onSet={onSet} onSent={onSent} onDelete={onDelete} />)}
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
  // new sign-ups need a decision and the signed-in admin's own card are open; the rest are a one-line row until clicked
  const [open, setOpen] = useState(isNew || self);
  const head = (
    <button type="button" className="ucard-head" aria-expanded={open} onClick={() => setOpen(!open)}>
      <span className="ucard-name">
        <b>{u.full_name || "—"}{self ? " (तपाईं)" : ""}</b>
        <small className={isNew ? "" : "mut"}>{u.email}</small>
      </span>
      <span className="ucard-roles">
        {roles.slice().sort((a, b) => ORDER.indexOf(a as never) - ORDER.indexOf(b as never)).slice(0, 1).map((r) => <span key={r} className="msg-tag">{ROLE_L[r as keyof typeof ROLE_L] || r}</span>)}
        {u.suspended_at && <span className="msg-tag bad">⏸ निलम्बित</span>}
      </span>
      <span className="msg-car" aria-hidden="true">{open ? "▴" : "▾"}</span>
    </button>
  );
  if (!open) return <div className="card ucard">{head}</div>;
  return (
    <div className="card ucard open">
      {head}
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
  const { db, g, perms, toast, reload, openDialog, me, ask, askText } = useVansh();
  const adm = perms.isAdm;
  const staff = perms.isStaff;
  const [sec, setSec] = useState<Sec>("req");
  const [reqCat, setReqCat] = useState("all");
  const [histOpen, setHistOpen] = useState<string[]>([]);
  const [viewN0, setViewN] = useState(0);
  const [ancN, setAncN] = useState(0);
  const [dlN, setDlN] = useState(0);
  const viewN = viewN0 + ancN;
  const [msgs, setMsgs] = useState<SiteMsg[]>([]);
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
    }
    if (adm) {
      const { data: vr } = await db.rpc("admin_view_requests");
      setViewN(((vr as { status: string }[]) || []).filter((r) => r.status === "pending").length);
      const { data: ar } = await db.rpc("admin_anchor_requests");
      setAncN(((ar as unknown[]) || []).length);
      const { data: dr } = await db.rpc("admin_download_requests");
      setDlN(((dr as { status: string }[]) || []).filter((r) => r.status === "pending").length);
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
  // the signed-in admin's own account is always the first card
  const mem = users.filter((u) => !pend.includes(u)).sort((a, b) => (a.id === me?.id ? -1 : b.id === me?.id ? 1 : 0));
  const groups = groupBatches(reqs);
  const okIds = hist.filter((r) => r.status === "approved").map((r) => r.id);
  const cn = (c: string) => (c === "all" ? groups.length : groups.filter((x) => x.items[0].action === c).length);
  const keys: Sec[] = adm ? ["req", "msg", "view", "dl", "new", "mem", "scope", "rules", "gen", "kin", "plc", "rev", "hid", "as", "act", "hist"] : staff ? ["req", "msg"] : ["req"];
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
    const reason = await askText("अस्वीकार गर्ने कारण?");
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
    if (!(await ask(`${ids.length} अनुरोध स्थायी रूपमा मेट्ने?`, { danger: true }))) return;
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
    if (!(await ask(on ? `${nm} को खाता निलम्बन गर्ने? उनी लगइन गर्न सक्ने छैनन्।` : `${nm} को खाता फेरि सक्रिय गर्ने?`, { danger: on }))) return;
    const { error } = await db.rpc("admin_suspend_user", { p_user: u.id, p_suspend: on });
    if (error) return alert(error.message);
    await refresh();
  };
  const delUser = async (u: VProfile) => {
    const nm = u.full_name || u.email;
    if (!(await ask(`${nm} को खाता स्थायी रूपमा मेट्ने? यो फिर्ता हुँदैन। (वंशावलीमा उनको व्यक्ति-विवरण रहिरहन्छ।)`, { typed: "मेट्ने", ok: "स्थायी रूपमा मेट्ने" }))) return;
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
    dl: ["⬇ डाउनलोड अनुरोध", dlN],
    hid: ["🙈 लुकाइएका सदस्य", hiddenN],
    scope: ["🌿 पहुँच क्षेत्र", 0],
    rules: ["📖 नियम र परिभाषा", 0],
    gen: ["🧬 पुस्ता-आधार", 0],
    kin: ["🔗 साइनो नियम", 0],
    plc: ["📍 ठाउँ मिलान", 0],
    as: ["🔎 पूर्वावलोकन", 0],
    act: ["📊 सक्रियता", 0],
    msg: ["📩 सन्देश", msgs.filter((m) => m.status === "new").length],
  };
  const setMsg = async (id: string, st: SiteMsg["status"]) => {
    const { error } = await db.rpc("set_message_status", { p_id: id, p_status: st });
    if (error) return toast("⚠ " + error.message);
    setMsgs((x) => x.map((m) => (m.id === id ? { ...m, status: st } : m)));
  };

  const delMsgs = async (ids: string[]) => {
    const { error } = await db.rpc("delete_messages", { p_ids: ids });
    if (error) return toast("⚠ " + error.message);
    setMsgs((x) => x.filter((m) => !ids.includes(m.id)));
    toast("✅ मेटियो");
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
  } else if (cur === "scope") {
    body = (
      <>
        <ScopesPanel users={users.filter((u) => !u.suspended_at)} />
        <TreesPanel />
        <BranchStaffAdmin users={users.filter((u) => !u.suspended_at)} />
      </>
    );
  } else if (cur === "rules") {
    body = <RulesPanel />;
  } else if (cur === "hid") {
    body = <HiddenPanel />;
  } else if (cur === "gen") {
    body = <GenerationPanel />;
  } else if (cur === "dl") {
    body = <DownloadRequestsPanel onCount={setDlN} />;
  } else if (cur === "kin") {
    body = <KinRulesPanel />;
  } else if (cur === "plc") {
    body = <PlaceCleanupPanel />;
  } else if (cur === "act") {
    body = <ActivityPanel />;
  } else if (cur === "as") {
    body = <PreviewAsPanel />;
  } else if (cur === "msg") {
    body = <InboxPanel rows={msgs} onSet={setMsg} onSent={fetchAll} onDelete={adm ? delMsgs : undefined} />;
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
  const empty = cnt === 0 && cur !== "hist" && cur !== "rev" && cur !== "view" && cur !== "as" && cur !== "act" && cur !== "msg" && cur !== "hid" && cur !== "scope" && cur !== "rules" && cur !== "gen" && cur !== "kin" && cur !== "plc" && cur !== "dl";
  return (
    <div className="adm">
      <div className="adm-main">
        <h2>
          {ttl}
          {cnt > 0 && <span className="mut"> ({np(cnt)})</span>}
        </h2>
        {adm && cur === "mem" && (
          <div className="row" style={{ margin: "0 0 1rem" }}>
            <button onClick={() => openDialog(<AcctDialog onDone={fetchAll} />)}>➕ खाता बनाउने</button>
            <button className="ghost" onClick={() => openDialog(<AvatarsDialog />)}>🏞️ डिफल्ट अवतार</button>
          </div>
        )}
        {empty || (cur === "hist" && !hist.length) ? <div className="card">यहाँ अहिले केही छैन — नयाँ आएपछि देखिन्छ, र बायाँको सूचीमा सङ्ख्या देखिन्छ।</div> : body}
      </div>
      <aside className="adm-side" aria-label="एडमिन सेक्सन">
        {GROUPS.map(([gl, gk]) => {
          const ks = gk.filter((k) => keys.includes(k));
          if (!ks.length) return null;
          return (
            <div className="adm-grp" key={gl} role="group" aria-label={gl}>
              <h4>{gl}</h4>
              {ks.map((k) => (
                <button key={k} className={k === cur ? "on" : ""} aria-current={k === cur ? "page" : undefined} onClick={() => setSec(k)}>
                  <span>{sections[k][0]}</span>
                  {sections[k][1] > 0 && <span className={`cnt${ATTN.includes(k) ? " att" : ""}`}>{np(sections[k][1])}</span>}
                </button>
              ))}
            </div>
          );
        })}
      </aside>
    </div>
  );
}

/** Admin: every hidden member in one list, so nobody stays hidden by forgetting; show again one by one or all at once. */
function HiddenPanel() {
  const { db, g, openDialog, reload, toast, trees, ask } = useVansh();
  const [q, setQ] = useState("");
  const all = g.people.filter((p) => p.hidden).sort((a, b) => a.name.localeCompare(b.name, "ne"));
  const rows = q.trim() ? all.filter((p) => p.name.includes(q.trim())) : all;
  // group by tree, then by the oldest ancestor of the line (a married-in member goes with the spouse's line)
  const topOf = (id: string): string => {
    const seen = new Set<string>();
    let x = id;
    while (!seen.has(x)) {
      seen.add(x);
      const p = g.byId[x];
      const up = p?.father_id && g.byId[p.father_id] ? p.father_id : p?.mother_id && g.byId[p.mother_id] ? p.mother_id : null;
      if (up) { x = up; continue; }
      const sp = p?.spouse_id && g.byId[p.spouse_id];
      if (sp && !seen.has(sp.id) && (sp.father_id || sp.mother_id)) { x = sp.id; continue; }
      break;
    }
    return x;
  };
  const groups = (() => {
    const T = new Map<string, { name: string; lines: Map<string, VPerson[]> }>();
    for (const p of rows) {
      const tid = p.tree_id || "";
      const t = T.get(tid) ?? { name: trees.find((x) => x.id === tid)?.name || "अन्य", lines: new Map() };
      const top = topOf(p.id);
      t.lines.set(top, [...(t.lines.get(top) ?? []), p]);
      T.set(tid, t);
    }
    return [...T.values()].sort((a, b) => a.name.localeCompare(b.name, "ne"));
  })();
  const showAll = async () => {
    if (!(await ask(`लुकाइएका सबै ${np(all.length)} सदस्य फेरि देखाउने?`, { danger: true }))) return;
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
      {groups.map((t) => (
        <section key={t.name} className="hid-tree">
          <h3>🌳 {t.name} <small className="mut">· {np([...t.lines.values()].reduce((n, l) => n + l.length, 0))}</small></h3>
          {[...t.lines.entries()].sort((a, b) => b[1].length - a[1].length).map(([top, list]) => (
            <details key={top} open className="hid-line">
              <summary>{g.byId[top]?.name || "अन्य"} को वंश <small className="mut">· {np(list.length)}</small></summary>
              {list.map((p) => {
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
            </details>
          ))}
        </section>
      ))}
    </>
  );
}
