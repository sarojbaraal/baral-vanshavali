"use client";
// Admin: which member opened the app / which profiles, and when. Data comes from member_activity via admin_activity().
import React, { useEffect, useState } from "react";
import { np } from "@/lib/vansh/text";
import { useVansh } from "./VanshContext";

interface Row { user_id: string; name: string; email: string | null; role: string | null; last_login: string | null; last_seen: string | null; visits: number; profiles: number }
interface Ev { at: string; kind: "visit" | "profile"; user_id: string; user_name: string; person_id: string | null; person_name: string | null }

const when = (s: string | null) => (s ? new Date(s).toLocaleString("ne-NP", { dateStyle: "medium", timeStyle: "short" }) : "—");

export function ActivityPanel() {
  const { db } = useVansh();
  const [days, setDays] = useState(30);
  const [who, setWho] = useState("");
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
  return (
    <>
      <p className="mut">
        सदस्यले एप खोलेको र कसैको प्रोफाइल हेरेको मात्र रेकर्ड हुन्छ (खोज शब्द वा अरू गतिविधि होइन)। ९० दिनपछि आफैँ मेटिन्छ। यो एडमिनले मात्र देख्न सक्छ।
      </p>
      <div className="rchips">
        {[7, 30, 90].map((n) => (
          <button key={n} className={`ghost ${days === n ? "on" : ""}`} onClick={() => setDays(n)}>पछिल्लो {np(n)} दिन</button>
        ))}
      </div>
      <div className="hscroll">
        <table className="tbl">
          <thead>
            <tr><th>सदस्य</th><th>पछिल्लो लगइन</th><th>पछिल्लो सक्रियता</th><th>एप खोलेको</th><th>हेरेका प्रोफाइल</th></tr>
          </thead>
          <tbody>
            {d.users.map((u) => (
              <tr key={u.user_id} className={who === u.user_id ? "on" : ""}>
                <td><button className="ghost" onClick={() => setWho(who === u.user_id ? "" : u.user_id)}>{u.name}</button></td>
                <td>{when(u.last_login)}</td>
                <td>{when(u.last_seen)}</td>
                <td>{np(u.visits)}</td>
                <td>{np(u.profiles)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3>{who ? "यो सदस्यका पछिल्ला गतिविधि" : "पछिल्ला गतिविधि"}</h3>
      {ev.length ? (
        <ul className="plain">
          {ev.map((e, i) => (
            <li key={i}>
              {when(e.at)} · {e.user_name} {e.kind === "visit" ? "ले एप खोल्यो" : `ले ${e.person_name || "एक व्यक्ति"} को प्रोफाइल हेर्‍यो`}
            </li>
          ))}
        </ul>
      ) : <div className="card">रेकर्ड छैन। सदस्यहरूले एप खोल्दै जाँदा यहाँ देखिन थाल्छ।</div>}
    </>
  );
}
