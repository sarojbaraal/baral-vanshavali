"use client";
// Locked cards: ask the admin for permission to see a person; admin approves or rejects; admin can also preview the site as a person.
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useVansh } from "./VanshContext";
import { NumInput, Sx, personOptions, useSx } from "./ui";
import { ORDER, ROLE_L } from "@/lib/vansh/graph";
import type { Role } from "@/lib/vansh/types";

export function ViewRequestDialog({ personId }: { personId: string }) {
  const { db, closeDialog, toast } = useVansh();
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const send = async () => {
    setBusy(true);
    const { error } = await db.rpc("request_view", { p_person: personId, p_reason: reason });
    setBusy(false);
    if (error) return alert(error.message);
    toast("✅ अनुरोध एडमिनलाई पठाइयो — स्वीकृत भएपछि यो व्यक्ति देखिनेछ");
    closeDialog();
  };
  return (
    <div className="dlw">
      <h3>🔒 यो जानकारी तपाईंको पहुँचमा छैन</h3>
      <p className="mut">एडमिनले स्वीकृत गरेमा यो व्यक्तिको (वा चाहेमा उनको पूरै हाँगाको) जानकारी तपाईंले हेर्न पाउनुहुन्छ। किन चाहिएको हो र तपाईं उनीसँग कसरी जोडिनुहुन्छ भन्ने छोटो कारण लेख्दा एडमिनलाई निर्णय गर्न सजिलो हुन्छ।</p>
      <textarea aria-label="हेर्न चाहिनुको कारण" value={reason} onChange={(e) => setReason(e.target.value)} rows={3} placeholder="जस्तै: यो मेरो मामा हुनुहुन्छ, उहाँको विवरण थप्न चाहन्छु" maxLength={300} style={{ width: "100%" }} />
      <div className="row" style={{ marginTop: ".6rem" }}>
        <button disabled={busy} onClick={send}>{busy ? "पठाउँदै…" : "अनुरोध पठाउने"}</button>
        <button className="ghost" onClick={closeDialog}>रद्द</button>
      </div>
    </div>
  );
}

interface AReq { id: string; relation_type: string; user_name: string; target_name: string; target_father: string | null }
const REL_T: Record<string, string> = { son: "छोरा", daughter: "छोरी", father: "बुबा", mother: "आमा", husband: "पति", wife: "पत्नी", brother: "दाजु / भाइ", sister: "दिदी / बहिनी" };

/** Admin: "म … को … हुँ" requests (नाता सन्दर्भ) waiting for approval. */
export function AnchorRequestsPanel({ onCount }: { onCount?: (n: number) => void }) {
  const { db, toast } = useVansh();
  const [rows, setRows] = useState<AReq[] | null>(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let live = true;
    db.rpc("admin_anchor_requests").then(({ data, error }) => {
      if (!live) return;
      if (error) return alert(error.message);
      const list = (data as AReq[]) || [];
      setRows(list);
      onCount?.(list.length);
    });
    return () => {
      live = false;
    };
  }, [db, onCount, tick]);
  const load = () => setTick((n) => n + 1);
  const review = async (id: string, ok: boolean) => {
    const { error } = await db.rpc("review_anchor_request", { p_id: id, p_approve: ok });
    if (error) return alert(error.message);
    toast(ok ? "✅ नाता सन्दर्भ स्वीकृत भयो" : "अनुरोध अस्वीकार गरियो");
    load();
  };
  if (!rows?.length) return null;
  return (
    <>
      {rows.map((r) => (
        <div className="card" key={r.id}>
          🧭 <b>{r.user_name}</b>: “म <b>{r.target_name}</b>{r.target_father ? ` (बुबा: ${r.target_father})` : ""} को <b>{REL_T[r.relation_type] || r.relation_type}</b> हुँ”
          <div className="row">
            <button onClick={() => review(r.id, true)}>स्वीकृत गर्ने</button>
            <button className="bad" onClick={() => review(r.id, false)}>अस्वीकार</button>
          </div>
        </div>
      ))}
    </>
  );
}

interface VReq {
  id: string; status: string; reason: string | null; created_at: string;
  user_id: string; user_name: string; person_id: string; person_name: string; by_scope?: boolean;
}

/** Admin section: view-permission requests (pending first, then granted ones that can be revoked). */
export function ViewRequestsPanel({ onCount }: { onCount?: (n: number) => void }) {
  const { db, toast, ask } = useVansh();
  const [rows, setRows] = useState<VReq[] | null>(null);
  const load = useCallback(async () => {
    const { data, error } = await db.rpc("admin_view_requests");
    if (error) return alert(error.message);
    const list = (data as VReq[]) || [];
    setRows(list);
    onCount?.(list.filter((r) => r.status === "pending").length);
  }, [db, onCount]);
  useEffect(() => {
    load();
  }, [load]);
  const [scope, setScope] = useState<Record<string, string>>({});
  const [days, setDays] = useState<Record<string, string>>({});
  const approve = async (id: string) => {
    const m = scope[id] || "one";
    if (m === "one") return review(id, true);
    const d = Number(days[id]);
    const { error } = await db.rpc("review_view_request_scope", { p_id: id, p_mode: m, p_days: d > 0 ? d : null });
    if (error) return alert(error.message);
    toast("✅ हाँगा-पहुँच दिइयो");
    load();
  };
  const review = async (id: string, ok: boolean) => {
    const { error } = await db.rpc("review_view_request", { p_id: id, p_approve: ok });
    if (error) return alert(error.message);
    toast(ok ? "✅ अनुमति दिइयो" : "अनुरोध अस्वीकार गरियो");
    load();
  };
  const revoke = async (r: VReq) => {
    if (!(await ask(`${r.user_name} ले ${r.person_name} हेर्ने अनुमति फिर्ता लिने?`, { danger: true }))) return;
    const { error } = await db.rpc("admin_revoke_view", { p_user: r.user_id, p_person: r.person_id });
    if (error) return alert(error.message);
    toast("अनुमति फिर्ता लिइयो");
    load();
  };
  if (!rows) return null;
  const pend = rows.filter((r) => r.status === "pending");
  const ok = rows.filter((r) => r.status === "approved");
  return (
    <>
      {!pend.length && <div className="card">पर्खाइमा कुनै अनुरोध छैन।</div>}
      {pend.map((r) => (
        <div className="card" key={r.id}>
          <b>{r.user_name}</b> ले <b>{r.person_name}</b> को जानकारी हेर्न माग्नुभएको छ
          {r.reason && <p className="mut">कारण: {r.reason}</p>}
          <div className="row scope-pick">
            <select aria-label="दायरा" value={scope[r.id] || "one"} onChange={(e) => setScope({ ...scope, [r.id]: e.target.value })}>
              <option value="one">यो व्यक्ति मात्र</option>
              <option value="couple">यो व्यक्ति र जीवनसाथी</option>
              <option value="down">यो व्यक्ति र तलका सबै वंशज</option>
            </select>
            {(scope[r.id] || "one") !== "one" && (
              <NumInput inputMode="numeric" digitsOnly placeholder="म्याद (दिन)" aria-label="म्याद (दिन)" value={days[r.id] || ""} onChange={(v) => setDays({ ...days, [r.id]: v.slice(0, 4) })} style={{ maxWidth: "9rem" }} />
            )}
          </div>
          <div className="row">
            <button onClick={() => approve(r.id)}>अनुमति दिने</button>
            <button className="bad" onClick={() => review(r.id, false)}>अस्वीकार</button>
          </div>
        </div>
      ))}
      {ok.length > 0 && (
        <details>
          <summary><b>दिइएका अनुमति ({ok.length})</b></summary>
          {ok.map((r) => (
            <div className="card" key={r.id}>
              {r.user_name} → {r.person_name}
              {r.by_scope ? <p className="mut">हाँगा-पहुँच — “🌿 पहुँच क्षेत्र” बाट फिर्ता लिन सकिन्छ।</p> : <div className="row"><button className="ghost" onClick={() => revoke(r)}>फिर्ता लिने</button></div>}
            </div>
          ))}
        </details>
      )}
    </>
  );
}

/** Admin section: see the site as a given person — exactly what they get (their position, role, tree), read only. It stays on (all tabs, reloads) until closed. */
export function PreviewAsPanel() {
  const { db, g, perms, previewAs, setPreviewAs, act, toast } = useVansh();
  const sx = useSx({ value: previewAs, label: previewAs ? g.byId[previewAs]?.name || "" : "" });
  const opts = useMemo(() => personOptions(g, perms), [g, perms]);
  const [accts, setAccts] = useState<{ position_person_id: string | null; role: string; roles: string[] | null; email: string | null }[]>([]);
  const [role, setRole] = useState<Role>("general");
  useEffect(() => {
    db.from("profiles").select("position_person_id,role,roles,email").then(({ data }) => setAccts((data as typeof accts) || []));
  }, [db]);
  const acct = accts.find((a) => a.position_person_id && a.position_person_id === sx.value);
  // the person's own account decides the role to simulate; no account → a plain member
  const detected: Role = (ORDER.find((r) => acct && (acct.roles || []).concat(acct.role).includes(r) && r !== "admin") ?? "general") as Role;
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRole(detected);
  }, [detected, sx.value]);
  return (
    <div className="card">
      <p>व्यक्ति र भूमिका छानेर “यो व्यक्तिको रूपमा हेर्ने” थिच्नुहोस्। त्यसपछि साइटले ठ्याक्कै त्यो व्यक्तिलाई जस्तो देखाउँछ — उसको स्थान, नाम, भूमिका, देख्न पाउने मानिस र बटन। नयाँ ट्याब खोले पनि “बन्द गर्ने” नथिचेसम्म चलिरहन्छ। केवल हेर्न मात्र हुन्छ: कुनै डेटा बदलिँदैन।</p>
      <Sx st={sx} options={opts} />
      {sx.value && (
        <p className="mut"><small>{acct ? `यो व्यक्तिको खाता: ${acct.email || ""} (${[...(acct.roles || []), acct.role].join(", ")})` : "यो व्यक्तिको खाता छैन — सामान्य सदस्यको रूपमा हेरिन्छ।"}</small></p>
      )}
      <label>भूमिका</label>
      <select aria-label="भूमिका" value={role} onChange={(e) => setRole(e.target.value as Role)}>
        {(["general", "premium", "moderator"] as Role[]).map((r) => <option key={r} value={r}>{ROLE_L[r]}</option>)}
      </select>
      <div className="row">
        <button onClick={() => (sx.value ? (setPreviewAs(sx.value, role), toast("पूर्वावलोकन सुरु भयो")) : alert("पहिले व्यक्ति छान्नुहोस्।"))}>यो व्यक्तिको रूपमा हेर्ने</button>
        {previewAs && <button className="ghost" onClick={() => setPreviewAs(null)}>पूर्वावलोकन बन्द</button>}
      </div>
      {previewAs && <p className="mut"><small>अहिले: <b>{g.byId[previewAs]?.name}</b> · भूमिका: {act}</small></p>}
    </div>
  );
}
