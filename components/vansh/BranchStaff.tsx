"use client";
// Branch (रुख) staff screens.
//  - BranchStaffAdmin: super admin — who is शाखा-एडमिन / शाखा-मोडरेटर of each tree, add / remove, and decide the requests branch admins send.
//  - BranchStaffDialog: a शाखा-एडमिन — see the helpers of their own branch and ask the super admin to add / remove one (only the super admin grants).
import React, { useCallback, useEffect, useState } from "react";
import type { VProfile } from "@/lib/vansh/types";
import { np } from "@/lib/vansh/text";
import { useVansh } from "./VanshContext";
import { neStamp } from "@/lib/vansh/bs";

type Kind = "admin" | "moderator";
const KIND_L: Record<Kind, string> = { admin: "शाखा-एडमिन", moderator: "शाखा-मोडरेटर" };
const KIND_HELP: Record<Kind, string> = {
  admin: "आफ्नो शाखामा सीधै सम्पादन गर्छ, अनुरोध स्वीकार गर्छ र सुपर एडमिनसँग सहयोगी थप्न/हटाउन अनुरोध गर्छ। मेट्न सक्दैन (मेट्ने अनुरोध सुपर एडमिनले मात्र स्वीकार गर्छ)।",
  moderator: "आफ्नो शाखाका अनुरोध स्वीकार र सम्पादन गर्छ। मेट्न सक्दैन।",
};
const ST_L: Record<string, string> = { pending: "पर्खाइमा", approved: "स्वीकृत", rejected: "अस्वीकृत" };

interface StaffRow { tree_id: string; tree_name: string; user_id: string; name: string; email: string; kind: Kind }
interface SReq { id: string; tree_id: string; tree_name: string; target_user: string; target_name: string; kind: Kind; action: "add" | "remove"; note: string | null; by_name: string }

/** super admin */
export function BranchStaffAdmin({ users }: { users: VProfile[] }) {
  const { db, trees, toast, perms, ask } = useVansh();
  const [rows, setRows] = useState<StaffRow[]>([]);
  const [reqs, setReqs] = useState<SReq[]>([]);
  const [tree, setTree] = useState("");
  const [user, setUser] = useState("");
  const [kind, setKind] = useState<Kind>("moderator");
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    const [a, b] = await Promise.all([db.rpc("admin_tree_staff_list"), db.rpc("admin_tree_staff_requests")]);
    setRows(Array.isArray(a.data) ? (a.data as StaffRow[]) : []);
    setReqs(Array.isArray(b.data) ? (b.data as SReq[]) : []);
  }, [db]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);
  if (!perms.isAdm) return null;
  const tid = tree || trees[0]?.id || "";
  const add = async () => {
    if (!tid || !user) return toast("⚠ रुख र सदस्य दुवै छान्नुहोस्");
    setBusy(true);
    const { error } = await db.rpc("admin_tree_staff_set", { p_tree: tid, p_user: user, p_kind: kind });
    setBusy(false);
    if (error) return toast("⚠ " + error.message);
    toast("✅ थपियो");
    setUser("");
    load();
  };
  const remove = async (r: StaffRow) => {
    if (!(await ask(`${r.name} लाई "${r.tree_name}" को ${KIND_L[r.kind]} बाट हटाउने?`, { danger: true }))) return;
    const { error } = await db.rpc("admin_tree_staff_remove", { p_tree: r.tree_id, p_user: r.user_id });
    if (error) return toast("⚠ " + error.message);
    load();
  };
  const decide = async (r: SReq, ok: boolean) => {
    const { error } = await db.rpc("admin_tree_staff_decide", { p_id: r.id, p_approve: ok });
    if (error) return toast("⚠ " + error.message);
    toast(ok ? "✅ स्वीकृत भयो" : "अस्वीकार गरियो");
    load();
  };
  return (
    <>
      {reqs.length > 0 && (
        <>
          <h4>शाखा-सहयोगीका अनुरोध ({np(reqs.length)})</h4>
          {reqs.map((r) => (
            <div className="card row scope-row" key={r.id}>
              <span style={{ flex: 1 }}>
                🌳 <b>{r.tree_name}</b> · {r.action === "add" ? "थप्ने" : "हटाउने"}: <b>{r.target_name}</b> ({KIND_L[r.kind]})
                <small className="mut"> · अनुरोधकर्ता: {r.by_name}{r.note ? ` · ${r.note}` : ""}</small>
              </span>
              <button onClick={() => decide(r, true)}>स्वीकृत</button>
              <button className="bad" onClick={() => decide(r, false)}>अस्वीकार</button>
            </div>
          ))}
        </>
      )}
      <h4>शाखा-एडमिन / मोडरेटर ({np(rows.length)})</h4>
      <div className="card">
        {!rows.length && <p className="mut">अहिलेसम्म कोही तोकिएको छैन।</p>}
        {rows.map((r) => (
          <div className="row scope-row" key={r.tree_id + r.user_id}>
            <span style={{ flex: 1 }}>🌳 <b>{r.tree_name}</b> · {r.name} <small className="mut">· {KIND_L[r.kind]}</small></span>
            <button className="bad" onClick={() => remove(r)}>हटाउने</button>
          </div>
        ))}
        <label>रुख</label>
        <select aria-label="रुख" value={tid} onChange={(e) => setTree(e.target.value)}>
          {trees.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <label>सदस्य</label>
        <select aria-label="सदस्य" value={user} onChange={(e) => setUser(e.target.value)}>
          <option value="">— छान्नुहोस् —</option>
          {users.filter((u) => u.role !== "pending").map((u) => <option key={u.id} value={u.id}>{u.full_name || u.email}</option>)}
        </select>
        <fieldset className="scope-modes">
          {(["admin", "moderator"] as const).map((k) => (
            <label key={k} className="chk"><input type="radio" name="bsk" checked={kind === k} onChange={() => setKind(k)} /> {KIND_L[k]}</label>
          ))}
        </fieldset>
        <p className="mut"><small>{KIND_HELP[kind]}</small></p>
        <div className="row"><button disabled={busy || !tid || !user} onClick={add}>थप्ने</button></div>
      </div>
    </>
  );
}

interface Mine { tree_id: string; tree_name: string; staff: { user_id: string; name: string; kind: Kind }[]; requests: { id: string; name: string; kind: Kind; action: "add" | "remove"; status: string; note: string | null; created_at: string }[]; candidates: { user_id: string; name: string }[] }

/** a शाखा-एडमिन: their own branch(es) */
export function BranchStaffDialog() {
  const { db, toast, me, ask } = useVansh();
  const [d, setD] = useState<Mine[] | null>(null);
  const [user, setUser] = useState("");
  const [kind, setKind] = useState<Kind>("moderator");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    const { data } = await db.rpc("my_branch_staff");
    setD(Array.isArray(data) ? (data as Mine[]) : []);
  }, [db]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);
  const send = async (tree: string, target: string, k: Kind, action: "add" | "remove") => {
    setBusy(true);
    const { error } = await db.rpc("tree_staff_request", { p_tree: tree, p_user: target, p_kind: k, p_action: action, p_note: note || null });
    setBusy(false);
    if (error) return toast("⚠ " + error.message);
    toast("✅ अनुरोध सुपर एडमिनलाई पठाइयो");
    setUser("");
    setNote("");
    load();
  };
  return (
    <div className="dlw">
      <h3>🌿 मेरो शाखा</h3>
      {!d && <p className="mut">लोड हुँदैछ…</p>}
      {d && !d.length && <p className="mut">तपाईं कुनै शाखाको एडमिन हुनुहुन्न।</p>}
      {d?.map((t) => (
        <div className="card" key={t.tree_id}>
          <b>🌳 {t.tree_name}</b>
          <p className="mut"><small>सहयोगी थप्ने वा हटाउने निर्णय सुपर एडमिनले मात्र गर्छ। तपाईं अनुरोध पठाउनुहुन्छ।</small></p>
          {t.staff.map((s) => (
            <div className="row scope-row" key={s.user_id}>
              <span style={{ flex: 1 }}>{s.name} <small className="mut">· {KIND_L[s.kind]}</small></span>
              {s.user_id !== me?.id && <button className="ghost" disabled={busy} onClick={async () => (await ask(`${s.name} लाई हटाउन सुपर एडमिनसँग अनुरोध गर्ने?`, { danger: true })) && send(t.tree_id, s.user_id, s.kind, "remove")}>हटाउन अनुरोध</button>}
            </div>
          ))}
          <label>सहयोगी थप्न अनुरोध (शाखाका सदस्य)</label>
          <select aria-label="सहयोगी थप्न अनुरोध (शाखाका सदस्य)" value={user} onChange={(e) => setUser(e.target.value)}>
            <option value="">— सदस्य छान्नुहोस् —</option>
            {t.candidates.map((c) => <option key={c.user_id} value={c.user_id}>{c.name}</option>)}
          </select>
          {!t.candidates.length && <p className="mut"><small>तपाईंको शाखामा अरू दर्ता भएका सदस्य अहिले छैनन्।</small></p>}
          <fieldset className="scope-modes">
            {(["moderator", "admin"] as const).map((k) => (
              <label key={k} className="chk"><input type="radio" name={"bk" + t.tree_id} checked={kind === k} onChange={() => setKind(k)} /> {KIND_L[k]}</label>
            ))}
          </fieldset>
          <p className="mut"><small>{KIND_HELP[kind]}</small></p>
          <input value={note} maxLength={300} placeholder="कारण (वैकल्पिक)" onChange={(e) => setNote(e.target.value)} />
          <div className="row"><button disabled={busy || !user} onClick={() => send(t.tree_id, user, kind, "add")}>सुपर एडमिनलाई अनुरोध पठाउने</button></div>
          {t.requests.length > 0 && (
            <details>
              <summary>मेरा अनुरोध ({np(t.requests.length)})</summary>
              {t.requests.map((r) => (
                <p className="mut" key={r.id}>{neStamp(r.created_at)} · {r.action === "add" ? "थप्ने" : "हटाउने"}: {r.name} ({KIND_L[r.kind]}) — <b>{ST_L[r.status] || r.status}</b></p>
              ))}
            </details>
          )}
        </div>
      ))}
    </div>
  );
}
