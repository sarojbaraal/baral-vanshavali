"use client";
// Optional 4-step tour for first-time visitors on the home page. A small card in the corner — no overlay, nothing is
// blocked, "छोड्नुहोस्" ends it for good on this device, and the footer link "साइटको परिचय" brings it back.
import React, { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "vv_tour_off";
const EVT = "vv-tour";

const STEPS: { h: string; p: string; go?: { l: string; href: string } }[] = [
  { h: "यो साइट के हो?", p: "बराल र बरालसँग जोडिएका परिवारको वंशावली — को कसको छोरा/छोरी, को कुन पुस्ता, कसको कुन नाता।" },
  { h: "के सबैले हेर्न मिल्छ?", p: "इतिहास सबैका लागि खुला छ। परिवारको व्यक्तिगत विवरण भने स्वीकृत सदस्यले मात्र देख्छन्।", go: { l: "इतिहास पढ्ने", href: "/history" } },
  { h: "सदस्य कसरी बन्ने?", p: "नयाँ खाता बनाउनुहोस्, इमेल पुष्टि गर्नुहोस्, अनि एडमिनले वंशवृक्षमा मिलाएर स्वीकृत गर्छन्।", go: { l: "नयाँ खाता", href: "/app?mode=signup" } },
  { h: "स्वीकृत भएपछि", p: "आफ्नो स्थान तोक्ने, फोटो राख्ने, सच्याउन अनुरोध पठाउने र आफ्नो शाखाको चार्ट डाउनलोड गर्ने मिल्छ।" },
];

export function TourLink({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(EVT))}>
      साइटको परिचय
    </button>
  );
}

export default function SiteTour() {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);

  useEffect(() => {
    let off = false;
    try { off = localStorage.getItem(KEY) === "1"; } catch {}
    // signed-in members have their own checklist; the tour is for visitors, and pops up by itself only on the home page and only on wide screens (on a phone it would cover the hero button) (the footer link opens it anywhere)
    const t = !off && location.pathname === "/" && window.innerWidth > 900 && document.documentElement.dataset.auth !== "1" ? setTimeout(() => setOpen(true), 1200) : undefined;
    const again = () => { setI(0); setOpen(true); };
    window.addEventListener(EVT, again);
    return () => {
      clearTimeout(t);
      window.removeEventListener(EVT, again);
    };
  }, []);

  if (!open) return null;
  const s = STEPS[i];
  const last = i === STEPS.length - 1;
  const stop = () => {
    setOpen(false);
    try { localStorage.setItem(KEY, "1"); } catch {}
  };
  return (
    <aside className="tour" role="region" aria-label="साइटको परिचय">
      <div className="tour-top">
        <span>{i + 1} / {STEPS.length}</span>
        <button type="button" className="tour-x" onClick={stop} aria-label="परिचय बन्द गर्नुहोस्">×</button>
      </div>
      <h2>{s.h}</h2>
      <p>{s.p}</p>
      <div className="tour-row">
        {s.go && <Link className="tour-go" href={s.go.href} onClick={stop}>{s.go.l}</Link>}
        <span className="tour-sp" />
        <button type="button" className="tour-skip" onClick={stop}>छोड्नुहोस्</button>
        {i > 0 && <button type="button" className="tour-skip" onClick={() => setI(i - 1)}>पछाडि</button>}
        <button type="button" className="tour-next" onClick={() => (last ? stop() : setI(i + 1))}>{last ? "सकियो" : "अर्को"}</button>
      </div>
    </aside>
  );
}
