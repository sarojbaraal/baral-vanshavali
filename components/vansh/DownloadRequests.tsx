"use client";
// Admin → ⬇ डाउनलोड अनुरोध: members ask to download the whole tree (JPG / SVG / PDF / Excel); the admin approves for N days.
import React, { useCallback, useEffect, useState } from "react";
import { useVansh } from "./VanshContext";
import { na, np } from "@/lib/vansh/text";
import { neStamp } from "@/lib/vansh/bs";

interface DReq { id: string; status: string; reason: string | null; created_at: string; expires_at: string | null; user_name: string }
const D = (s: string) => neStamp(s);

export function DownloadRequestsPanel({ onCount }: { onCount?: (n: number) => void }) {
  const { db, toast, ask } = useVansh();
  const [rows, setRows] = useState<DReq[] | null>(null);
  const [days, setDays] = useState<Record<string, string>>({});
  const [nowMs] = useState(() => Date.now());
  const load = useCallback(async () => {
    const { data, error } = await db.rpc("admin_download_requests");
    if (error) return alert(error.message);
    const list = (data as DReq[]) || [];
    setRows(list);
    onCount?.(list.filter((r) => r.status === "pending").length);
  }, [db, onCount]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);
  const review = async (id: string, ok: boolean) => {
    const { error } = await db.rpc("review_download_request", { p_id: id, p_approve: ok, p_days: Number(days[id]) || 7 });
    if (error) return alert(error.message);
    toast(ok ? "✅ डाउनलोड स्वीकृत भयो" : "अनुरोध अस्वीकार गरियो");
    load();
  };
  const revoke = async (id: string) => {
    const { error } = await db.rpc("admin_revoke_download", { p_id: id });
    if (error) return alert(error.message);
    toast("स्वीकृति फिर्ता गरियो");
    load();
  };
  if (!rows) return null;
  const now = nowMs;
  const pend = rows.filter((r) => r.status === "pending");
  const live = rows.filter((r) => r.status === "approved" && r.expires_at && new Date(r.expires_at).getTime() > now);
  const old = rows.filter((r) => !pend.includes(r) && !live.includes(r));
  return (
    <>
      {!rows.length && <div className="card">कुनै डाउनलोड अनुरोध छैन।</div>}
      {pend.map((r) => (
        <div className="card" key={r.id}>
          ⬇ <b>{r.user_name}</b> ले पूरा वंशावली डाउनलोड गर्न अनुरोध गरे ({D(r.created_at)})
          {r.reason && <p className="mut">कारण: {r.reason}</p>}
          <div className="row" style={{ alignItems: "center", flexWrap: "wrap", gap: ".5rem" }}>
            <label>अवधि (दिन): <input type="text" inputMode="numeric" aria-label="अवधि दिनमा" value={np(days[r.id] ?? "7")} onChange={(e) => setDays({ ...days, [r.id]: na(e.target.value).replace(/\D/g, "").slice(0, 3) })} style={{ width: "5rem" }} /></label>
            <button onClick={() => review(r.id, true)}>स्वीकृत गर्ने</button>
            <button className="bad" onClick={() => review(r.id, false)}>अस्वीकार</button>
          </div>
        </div>
      ))}
      {live.length > 0 && (
        <div className="card">
          <h3>अहिले अनुमति भएका ({np(live.length)})</h3>
          {live.map((r) => (
            <div className="row" key={r.id} style={{ justifyContent: "space-between", gap: ".6rem", padding: ".3rem 0" }}>
              <span><b>{r.user_name}</b> — {D(r.expires_at!)} सम्म</span>
              <button className="ghost" onClick={async () => (await ask("यो अनुमति अहिल्यै रोक्ने?", { danger: true })) && revoke(r.id)}>फिर्ता लिने</button>
            </div>
          ))}
        </div>
      )}
      {old.length > 0 && (
        <details className="card">
          <summary>पुराना ({np(old.length)})</summary>
          {old.map((r) => <p key={r.id} className="mut">{r.user_name} — {r.status === "approved" ? "अवधि सकियो" : "अस्वीकृत"} ({D(r.created_at)})</p>)}
        </details>
      )}
    </>
  );
}
