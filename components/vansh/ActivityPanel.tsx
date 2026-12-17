"use client";
// Admin: which member opened the app / which profiles, and when. Data comes from member_activity via admin_activity().
import { neStamp } from "@/lib/vansh/bs";
import React, { useEffect, useState } from "react";
import "./activity.css";
import { np } from "@/lib/vansh/text";
import { useVansh } from "./VanshContext";

interface Row { user_id: string; name: string; email: string | null; role: string | null; last_login: string | null; last_seen: string | null; visits: number; profiles: number }
interface Ev { at: string; kind: "visit" | "profile"; user_id: string; user_name: string; person_id: string | null; person_name: string | null }

const when = (s: string | null) => (s ? neStamp(s, true) : "—");

export function ActivityPanel() {
  const { db } = useVansh();
  const [days, setDays] = useState(30);
  const [who, setWho] = useState("");
  const [page, setPage] = useState(0);
  const [per, setPer] = useState(5);
  const [d, setD] = useState<{ users: Row[]; recent: Ev[] } | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    let off = false;
    db.rpc("admin_activity", { p_days: days }).then(({ data, error }) => {
      if (off) return;
      if (error) setErr(error.message);
      else setD(data as { users: Row[]; recent: Ev[] });
    });
    return () => { off = true; };
  }, [db, days]);
  if (err) return <div className="card">⚠ {err}</div>;
  if (!d) return <div className="card">लोड हुँदैछ…</div>;
  const ev = d.recent.filter((e) => !who || e.user_id === who);
  const pages = Math.max(1, Math.ceil(ev.length / per));
  const pg = Math.min(page, pages - 1);
  const shown = ev.slice(pg * per, pg * per + per);
  return (
    <>
      <p className="mut">
        सदस्यले एप खोलेको र कसैको प्रोफाइल हेरेको मात्र रेकर्ड हुन्छ (खोज शब्द वा अरू गतिविधि होइन)। ९० दिनपछि आफैँ मेटिन्छ। यो एडमिनले मात्र देख्न सक्छ।
      </p>
      <div className="rchips">
        {[7, 30, 90].map((n) => (
          <button key={n} className={`ghost ${days === n ? "on" : ""}`} onClick={() => { setDays(n); setPage(0); }}>पछिल्लो {np(n)} दिन</button>
        ))}
      </div>
      <ul className="act-users">
        {d.users.map((u) => (
          <li key={u.user_id} className={who === u.user_id ? "on" : ""}>
            <button className="ghost act-name" aria-pressed={who === u.user_id} onClick={() => { setWho(who === u.user_id ? "" : u.user_id); setPage(0); }}>{u.name}</button>
            <dl>
              <div><dt>पछिल्लो लगइन</dt><dd>{when(u.last_login)}</dd></div>
              <div><dt>पछिल्लो सक्रियता</dt><dd>{when(u.last_seen)}</dd></div>
              <div><dt>एप खोलेको</dt><dd>{np(u.visits)}</dd></div>
              <div><dt>हेरेका प्रोफाइल</dt><dd>{np(u.profiles)}</dd></div>
            </dl>
          </li>
        ))}
      </ul>
      <h3>{who ? "यो सदस्यका पछिल्ला गतिविधि" : "पछिल्ला गतिविधि"}</h3>
      {ev.length ? (
        <>
          <ul className="plain act-ev">
            {shown.map((e, i) => (
              <li key={pg * per + i}>
                <small className="mut">{when(e.at)}</small>
                <span>{e.user_name} {e.kind === "visit" ? "ले एप खोल्यो" : `ले ${e.person_name || "एक व्यक्ति"} को प्रोफाइल हेर्‍यो`}</span>
              </li>
            ))}
          </ul>
          <div className="act-pg">
            <button className="ghost" disabled={pg === 0} onClick={() => setPage(pg - 1)}>← अघिल्लो</button>
            <span className="mut">{np(pg + 1)} / {np(pages)}</span>
            <button className="ghost" disabled={pg >= pages - 1} onClick={() => setPage(pg + 1)}>अर्को →</button>
            <select aria-label="एक पेजमा कति" value={per} onChange={(e) => { setPer(Number(e.target.value)); setPage(0); }}>
              {[5, 10, 20].map((n) => <option key={n} value={n}>{np(n)} वटा</option>)}
            </select>
          </div>
        </>
      ) : <div className="card">रेकर्ड छैन। सदस्यहरूले एप खोल्दै जाँदा यहाँ देखिन थाल्छ।</div>}
    </>
  );
}
