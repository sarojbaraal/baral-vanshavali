"use client";
// "वाइल्ड कार्ड": one missing fact at a time about someone the member can see — own family first, then the own branch,
// then everyone. A member who does not know simply skips to the next one. An answer is never applied directly:
// it goes to the reviewers as an ordinary change request (submit_wildcard).
import React, { useMemo, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { createGraph } from "@/lib/vansh/graph";
import { kinshipBetween } from "@/lib/vansh/kinship";
import { WLABEL, circles, groupCompleteness, wildcardQueue, type Circle } from "@/lib/vansh/completeness";
import { na, np } from "@/lib/vansh/text";
import { DateField } from "@/components/vansh/ui";
import type { VPerson } from "@/lib/vansh/types";

const WHO: Record<Circle, string> = { family: "तपाईंको परिवार", branch: "तपाईंको शाखा", other: "वंशका अन्य सदस्य" };
const SKIP_KEY = "vv_wc_skip:";
const readSkipped = (uid: string): string[] => {
  try { return JSON.parse(localStorage.getItem(SKIP_KEY + uid) || "[]"); } catch { return []; }
};

export default function Wildcard({ people, meId, uid, staff = false }: { people: VPerson[]; meId: string | null; uid: string; staff?: boolean }) {
  const g = useMemo(() => createGraph(people), [people]);
  const [skipped, setSkipped] = useState<string[]>(() => readSkipped(uid));
  const [done, setDone] = useState<string[]>([]);
  const [val, setVal] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(0);

  const hidden = useMemo(() => new Set([...skipped, ...done]), [skipped, done]);
  const queue = useMemo(() => wildcardQueue(g, meId, hidden), [g, meId, hidden]);
  const stat = useMemo(() => {
    const c = circles(g, meId);
    return { branch: groupCompleteness(people, c.branch.size ? c.branch : undefined), all: groupCompleteness(people) };
  }, [g, meId, people]);
  const cur = queue[0];
  const key = cur ? `${cur.personId}:${cur.field}` : "";
  const p = cur ? g.byId[cur.personId] : undefined;
  const kin = p && meId && p.id !== meId ? kinshipBetween(g, meId, p.id) : null;
  const isDate = cur?.field === "birth_bs" || cur?.field === "death_bs";

  const next = (arr: "skip" | "done") => {
    setVal("");
    if (arr === "done") return setDone((d) => [...d, key]);
    const n = [...skipped, key].slice(-500);
    setSkipped(n);
    try { localStorage.setItem(SKIP_KEY + uid, JSON.stringify(n)); } catch {}
  };

  const send = async () => {
    if (!cur || busy) return;
    const v = na(val).trim();
    if (!v) return;
    setBusy(true);
    setMsg("");
    const { data, error } = await createClient().rpc("submit_wildcard", { p_person: cur.personId, p_field: cur.field, p_value: v });
    setBusy(false);
    if (error) {
      // already filled / already waiting for review / out of reach: nothing to do for this one, move on
      if (/पहिले नै|पहुँचभन्दा बाहिर/.test(error.message)) { setMsg("यो जानकारी अरू कसैले पहिल्यै दिइसकेछन् — अर्को हेरौं।"); return next("done"); }
      return setMsg("⚠ " + error.message);
    }
    setSent((n) => n + 1);
    setMsg((data as { applied?: boolean } | null)?.applied ? "धन्यवाद! वंशावलीमा जोडियो।" : "धन्यवाद! समीक्षापछि वंशावलीमा जोडिनेछ।");
    next("done");
  };

  return (
    <section className="wc" aria-labelledby="wc-h">
      <div className="wc-top">
        <h2 id="wc-h">वाइल्ड कार्ड <small>थाहा भएको एउटा कुरा थप्नुहोस्</small></h2>
        <span className="wc-pct" title="भरिएका जानकारी / सोधिने जानकारी">
          {meId ? <>तपाईंको शाखा <b>{np(stat.branch.pct)}%</b> पूरा</> : <>वंशावली <b>{np(stat.all.pct)}%</b> पूरा</>}
        </span>
      </div>
      <div className="wc-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={meId ? stat.branch.pct : stat.all.pct} aria-label="पूर्णता">
        <i style={{ width: `${meId ? stat.branch.pct : stat.all.pct}%` }} />
      </div>
      {cur && p ? (
        <div className="wc-q" key={key}>
          <p className="wc-who">{WHO[cur.circle]}</p>
          <p className="wc-ask">
            <b>{p.is_living === false ? "स्व. " : ""}{p.name}</b>{kin ? ` (तपाईंको ${kin})` : p.id === meId ? " (तपाईं)" : ""} को <b>{WLABEL[cur.field]}</b> थाहा छ?
          </p>
          {isDate ? (
            <DateField value={val} onChange={setVal} />
          ) : (
            <input value={val} maxLength={120} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} aria-label={WLABEL[cur.field]} />
          )}
          <div className="wc-act">
            <button type="button" className="wc-go" disabled={busy || !na(val).trim()} onClick={send}>{busy ? "पठाउँदै…" : "पठाउने"}</button>
            <button type="button" className="wc-skip" onClick={() => next("skip")}>थाहा छैन — अर्को</button>
          </div>
          <small className="wc-n">अझै {np(queue.length)} प्रश्न बाँकी · {staff ? "तपाईंले दिएको जानकारी तुरुन्तै जोडिन्छ।" : "सामान्यतया एडमिनले हेरेपछि जोडिन्छ।"}</small>
        </div>
      ) : (
        <p className="wc-end">अहिलेका लागि हेर्न मिल्ने सबै सदस्यको जानकारी भरिएको छ वा तपाईंले छोडेको छ। 🙏</p>
      )}
      {(msg || sent > 0) && <p className="wc-msg" role="status">{msg}{sent > 0 && !msg.startsWith("⚠") ? ` (अहिलेसम्म ${np(sent)} वटा पठाउनुभयो)` : ""}</p>}
    </section>
  );
}
