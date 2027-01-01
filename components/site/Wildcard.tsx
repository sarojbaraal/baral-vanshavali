"use client";
// "वाइल्ड कार्ड": one missing fact at a time about someone the member can see — own family first, then the own branch,
// then everyone (on a profile: only that person and their immediate family). Name → who the person is (parents, brothers,
// children ...) so two people with the same name can be told apart. "← पछाडि" brings the previous question back to correct it;
// "थाहा छैन — अर्को" skips. Admin / moderator answers apply at once; everyone else's go to the reviewers (submit_wildcard).
import React, { useEffect, useMemo, useRef, useState } from "react";
import "./wildcard.css";
import { createClient } from "@/utils/supabase/client";
import { createGraph } from "@/lib/vansh/graph";
import { kinshipBetween } from "@/lib/vansh/kinship";
import { WLABEL, circles, familyOf, groupCompleteness, wildcardQueue } from "@/lib/vansh/completeness";
import { na, np, yr } from "@/lib/vansh/text";
import { DateField, ProofBox } from "@/components/vansh/ui";
import { AddressInput } from "@/components/vansh/PlacePicker";
import type { VPerson } from "@/lib/vansh/types";

const SKIP_KEY = "vv_wc_skip:";
const readSkipped = (uid: string): string[] => {
  try { return JSON.parse(localStorage.getItem(SKIP_KEY + uid) || "[]"); } catch { return []; }
};
const SNOOZE_KEY = "vv_wc_snooze:";
const readSnooze = (uid: string): number => {
  try { return Number(localStorage.getItem(SNOOZE_KEY + uid) || 0); } catch { return 0; }
};
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
interface Step { key: string; kind: "sent" | "skip"; val: string; exact: boolean }

export default function Wildcard({ people, meId, uid, staff = false, focusId }: { people: VPerson[]; meId: string | null; uid: string; staff?: boolean; focusId?: string }) {
  const g = useMemo(() => createGraph(people), [people]);
  const [skipped, setSkipped] = useState<string[]>(() => readSkipped(uid));
  const [done, setDone] = useState<string[]>([]);
  const [trail, setTrail] = useState<Step[]>([]);
  const [pin, setPin] = useState("");
  const [val, setVal] = useState("");
  const [exact, setExact] = useState(false);
  const [rev, setRev] = useState(0);
  const [busy, setBusy] = useState(false);
  const [leave, setLeave] = useState<"" | "sent" | "skip">("");
  const [idOpen, setIdOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(0);
  // on the home page the card can be put away for today; it never disappears for good — a one-line bar stays to bring it back
  const [snoozedRaw, setSnoozed] = useState(() => readSnooze(uid) > Date.now());
  const snoozed = !focusId && snoozedRaw;
  const putAway = () => {
    const t = new Date(); t.setHours(24, 0, 0, 0);
    setSnoozed(true);
    try { localStorage.setItem(SNOOZE_KEY + uid, String(t.getTime())); } catch {}
  };
  const bringBack = () => {
    setSnoozed(false);
    try { localStorage.removeItem(SNOOZE_KEY + uid); } catch {}
  };
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);

  const hidden = useMemo(() => new Set([...skipped, ...done]), [skipped, done]);
  const all = useMemo(() => wildcardQueue(g, meId, new Set(), undefined, focusId), [g, meId, focusId]);
  // random order inside each circle (family, then branch, then everyone) so the same kind of question does not come again and again;
  // on a profile the order stays (that person first). Questions marked "थाहा छैन" come back only after every other one has been shown.
  const [seed] = useState(() => Math.floor(Math.random() * 1e9));
  const [lastField, setLastField] = useState("");
  const queue = useMemo(() => {
    const rank = (c: string) => (c === "family" ? 0 : c === "branch" ? 1 : 2);
    const h = (k: string) => { let x = seed; for (let i = 0; i < k.length; i++) x = (x * 31 + k.charCodeAt(i)) >>> 0; return x; };
    const k = (x: { personId: string; field: string }) => `${x.personId}:${x.field}`;
    const fresh = all.filter((x) => !hidden.has(k(x)));
    const base = fresh.length
      ? focusId ? fresh : [...fresh].sort((a, b) => rank(a.circle) - rank(b.circle) || h(k(a)) - h(k(b)))
      : all.filter((x) => skipped.includes(k(x)) && !done.includes(k(x))).sort((a, b) => skipped.indexOf(k(a)) - skipped.indexOf(k(b)));
    const i = base.findIndex((x) => x.field !== lastField);
    return i > 0 ? [base[i], ...base.slice(0, i), ...base.slice(i + 1)] : base;
  }, [all, hidden, skipped, done, seed, lastField, focusId]);
  const cur = (pin ? all.find((x) => `${x.personId}:${x.field}` === pin) : undefined) ?? queue[0];
  const key = cur ? `${cur.personId}:${cur.field}` : "";
  const p = cur ? g.byId[cur.personId] : undefined;
  const kin = p && meId && p.id !== meId ? kinshipBetween(g, meId, p.id) : null;
  const isDate = cur?.field === "birth_bs" || cur?.field === "death_bs";
  const stat = useMemo(() => {
    if (focusId) return { label: "यो परिवार", ...groupCompleteness(people, familyOf(g, focusId)) };
    const c = circles(g, meId);
    return meId ? { label: "तपाईंको शाखा", ...groupCompleteness(people, c.branch.size ? c.branch : undefined) } : { label: "वंशावली", ...groupCompleteness(people) };
  }, [g, meId, people, focusId]);

  // who this person is: the facts the member can already see, enough to tell two people of the same name apart
  const card = useMemo(() => {
    if (!p) return [];
    const nm = (x?: VPerson | null) => (x ? x.name + (yr(x.birth_bs) ? ` (${np(yr(x.birth_bs))})` : "") : "");
    const list = (xs: VPerson[]) => (xs.length > 6 ? xs.slice(0, 6).map(nm).join(", ") + ` र ${np(xs.length - 6)} जना` : xs.map(nm).join(", "));
    const rows: [string, string][] = [
      ["बुबा", nm(p.father_id ? g.byId[p.father_id] : null)],
      ["आमा", nm(p.mother_id ? g.byId[p.mother_id] : null)],
      ["पति/पत्नी", list(g.spousesOf(p).map((i) => g.byId[i]).filter(Boolean))],
      ["दाजुभाइ/दिदीबहिनी", list(g.sibsOf(p))],
      ["सन्तान", list(g.kidsOf(p))],
      ["जन्म", [yr(p.birth_bs) && `वि.सं. ${np(yr(p.birth_bs))}`, p.birth_place].filter(Boolean).join(", ")],
      ["पेशा", p.occupation || ""],
      ["ठेगाना", p.address || ""],
    ];
    return rows.filter(([, v]) => v);
  }, [g, p]);

  const reset = () => { setVal(""); setExact(false); setPin(""); setRev((n) => n + 1); };

  /** play the exit animation, then move on */
  const advance = async (kind: "sent" | "skip", step: Step) => {
    setLeave(kind);
    await sleep(kind === "sent" ? 480 : 230);
    if (!alive.current) return;
    setLeave("");
    setTrail((t) => [...t, step]);
    setLastField(step.key.split(":")[1] || "");
    if (kind === "sent") setDone((d) => [...d, step.key]);
    else {
      const n = [...skipped.filter((x) => x !== step.key), step.key].slice(-500);
      setSkipped(n);
      try { localStorage.setItem(SKIP_KEY + uid, JSON.stringify(n)); } catch {}
    }
    setIdOpen(false);
    reset();
  };

  const back = () => {
    const last = trail[trail.length - 1];
    if (!last || busy || leave) return;
    setTrail((t) => t.slice(0, -1));
    if (last.kind === "sent") setDone((d) => d.filter((k) => k !== last.key));
    else {
      const n = skipped.filter((k) => k !== last.key);
      setSkipped(n);
      try { localStorage.setItem(SKIP_KEY + uid, JSON.stringify(n)); } catch {}
    }
    setPin(last.key);
    setVal(last.kind === "sent" ? last.val : "");
    setExact(last.exact);
    setRev((n) => n + 1);
    setMsg("");
    setIdOpen(false);
  };

  const send = async () => {
    if (!cur || busy || leave) return;
    const v = na(val).trim();
    if (!v) return;
    setBusy(true);
    setMsg("");
    const { data, error } = await createClient().rpc("submit_wildcard", { p_person: cur.personId, p_field: cur.field, p_value: v, p_exact: isDate ? exact : null });
    setBusy(false);
    if (error) {
      // already filled / out of reach: nothing to do for this one, move on
      if (/पहिले नै भरिएको|पहुँचभन्दा बाहिर/.test(error.message)) { setMsg("यो जानकारी अरू कसैले पहिल्यै दिइसकेछन् — अर्को हेरौं।"); return advance("skip", { key, kind: "skip", val: "", exact: false }); }
      if (/पर्खाइमा/.test(error.message)) { setMsg("यसको अनुरोध अर्को सदस्यले पठाइसकेका छन् — अर्को हेरौं।"); return advance("skip", { key, kind: "skip", val: "", exact: false }); }
      return setMsg("⚠ " + error.message);
    }
    const r = data as { applied?: boolean; corrected?: boolean } | null;
    setSent((n) => n + 1);
    setMsg(r?.corrected ? "सच्याइयो — नयाँ उत्तर पठाइयो।" : r?.applied ? "धन्यवाद! वंशावलीमा जोडियो।" : "धन्यवाद! समीक्षापछि वंशावलीमा जोडिनेछ।");
    await advance("sent", { key, kind: "sent", val: v, exact });
  };

  const pct = stat.pct;
  if (snoozed) {
    return (
      <button type="button" className="wc-strip" onClick={bringBack}>
        <span aria-hidden="true">✦</span> आजको एउटा प्रश्न खोल्नुहोस् <small>{stat.label} {np(pct)}% पूरा</small>
      </button>
    );
  }
  return (
    <section className={`wc${idOpen ? " id-on" : ""}`} aria-labelledby="wc-h">
      <div className="wc-top">
        <h2 id="wc-h">आजको एउटा प्रश्न <small>{focusId ? "यो व्यक्ति र परिवारको खाली जानकारी" : "थाहा भएको मात्र लेख्नुहोस्"}</small></h2>
        <span className="wc-pct">{stat.label} <b>{np(pct)}%</b> पूरा</span>
        {!focusId && <button type="button" className="wc-x" onClick={putAway} aria-label="आज नदेखाउनुहोस्" title="आज नदेखाउनुहोस् — पछि फेरि खोल्न सकिन्छ">✕</button>}
      </div>
      <div className="wc-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="पूर्णता"><i style={{ width: `${pct}%` }} /></div>
      {cur && p ? (
        <div className="wc-body">
          <div className={`wc-q${leave ? ` out-${leave}` : ""}`} key={`${key}:${rev}`}>
            {leave === "sent" && <span className="wc-check" aria-hidden="true">✓</span>}
            <p className="wc-ask">
              <button type="button" className="wc-name" aria-expanded={idOpen} onClick={() => setIdOpen((o) => !o)} title="यो को हुन् भनी हेर्न थिच्नुहोस्">
                {p.is_living === false ? "स्व. " : ""}{p.name}
              </button>
              {kin ? ` (तपाईंको ${kin})` : p.id === meId ? " (तपाईं)" : ""} को <b>{WLABEL[cur.field]}</b> थाहा छ?
            </p>
            <div className="wc-row">
              <div className="wc-field">
            {isDate ? (
              <DateField key={`d:${key}:${rev}`} value={val} onChange={setVal} after={<ProofBox checked={exact} onChange={setExact} disabled={!val} />} />
            ) : (
              cur.field === "address" || cur.field === "birth_place" ? (
                <AddressInput value={val} onChange={setVal} placeholder={cur.field === "address" ? "जस्तै: इटहरी-४, भेटघाट चौक, सुनसरी" : "जस्तै: भोजपुर"} />
              ) : (
                <input value={val} maxLength={120} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} aria-label={WLABEL[cur.field]} />
              )
            )}
              </div>
              <button type="button" className="wc-go" disabled={busy || !!leave || !na(val).trim()} onClick={send}>{busy ? "पठाउँदै…" : "पठाउने"}</button>
            </div>
            <div className="wc-links">
              <button type="button" className="wc-skip" disabled={busy || !!leave} onClick={() => advance("skip", { key, kind: "skip", val: "", exact: false })}>थाहा छैन — अर्को</button>
              <button type="button" className="wc-back" disabled={!trail.length || busy || !!leave} onClick={back}>← पछाडि</button>
              {queue.length <= 20 && <span className="wc-n">अझै {np(queue.length)} बाँकी</span>}
            </div>
          </div>
          {idOpen && (
            <aside className="wc-id" aria-label="व्यक्तिको परिचय">
              <h3>{p.name} — को हुन्?</h3>
              {card.length ? <dl>{card.map(([k, v]) => (<React.Fragment key={k}><dt>{k}</dt><dd>{v}</dd></React.Fragment>))}</dl> : <p className="wc-n">यो व्यक्तिको अरू विवरण वंशावलीमा छैन।</p>}
            </aside>
          )}
        </div>
      ) : (
        <div className="wc-q">
          <p className="wc-end">{focusId ? "यो परिवारको हेर्न मिल्ने सबै जानकारी भरिएको छ वा तपाईंले छोडेको छ। 🙏" : "अहिलेका लागि हेर्न मिल्ने सबै सदस्यको जानकारी भरिएको छ वा तपाईंले छोडेको छ। 🙏"}</p>
          {trail.length > 0 && <div className="wc-act"><button type="button" className="wc-back" onClick={back}>← पछाडि</button></div>}
        </div>
      )}
      {(msg || sent > 0) && <p className="wc-msg" role="status">{msg}{sent > 0 && !msg.startsWith("⚠") ? ` (अहिलेसम्म ${np(sent)} वटा पठाउनुभयो)` : ""}</p>}
    </section>
  );
}
