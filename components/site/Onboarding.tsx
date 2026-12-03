"use client";
// First-run checklist on the member's home page: place in the tree → photo → birth date. Each step opens the right
// dialog in the app (/app?do=…). It disappears once all three are done, or when the member closes it on this device.
import React, { useState } from "react";
import Link from "next/link";
import { np } from "@/lib/vansh/text";
import type { VPerson } from "@/lib/vansh/types";

export interface OnbStep { k: string; label: string; hint: string; href: string; done: boolean }

export function onboardingSteps(me: VPerson | undefined): OnbStep[] {
  return [
    { k: "pos", label: "वंशवृक्षमा आफ्नो स्थान तोक्नुहोस्", hint: "आफू को हुनुहुन्छ छान्नुभएपछि तपाईंको परिवार देखिन्छ", href: "/app?do=kin", done: !!me },
    { k: "photo", label: "आफ्नो फोटो राख्नुहोस्", hint: "सदस्यहरूले तपाईंलाई चिन्न सजिलो हुन्छ", href: "/app?do=editme", done: !!me?.photo_url },
    { k: "birth", label: "जन्म मिति भर्नुहोस्", hint: "उमेर र जन्मदिनको सम्झना यसैबाट आउँछ — थाहा नभए वर्ष मात्र पनि हुन्छ", href: "/app?do=editme", done: !!me?.birth_bs },
  ];
}

const KEY = "vv_onb_off";

export default function Onboarding({ me, uid }: { me: VPerson | undefined; uid: string }) {
  // rendered only after the member's data has loaded in the browser, so reading the device setting here is safe
  const [off, setOff] = useState(() => {
    try { return localStorage.getItem(KEY + ":" + uid) === "1"; } catch { return false; }
  });
  const steps = onboardingSteps(me);
  const n = steps.filter((s) => s.done).length;
  if (off || n === steps.length) return null;
  const next = steps.find((s) => !s.done)!;
  const close = () => {
    setOff(true);
    try { localStorage.setItem(KEY + ":" + uid, "1"); } catch {}
  };
  return (
    <section className="onb" aria-labelledby="onb-h">
      <div className="onb-top">
        <h2 id="onb-h">सुरु गरौं <small>{np(n)} / {np(steps.length)} पूरा</small></h2>
        <button type="button" className="onb-x" onClick={close} aria-label="यो सूची बन्द गर्नुहोस्" title="बन्द गर्नुहोस्">×</button>
      </div>
      <div className="onb-bar" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={n} aria-label="प्रगति">
        <i style={{ width: `${(n / steps.length) * 100}%` }} />
      </div>
      <ol className="onb-list">
        {steps.map((s) => (
          <li key={s.k} className={s.done ? "done" : s.k === next.k ? "now" : ""}>
            <span className="onb-ck" aria-hidden="true">{s.done ? "✓" : ""}</span>
            <span className="onb-tx">
              <b>{s.label}</b>
              {!s.done && <small>{s.hint}</small>}
            </span>
            {s.k === next.k && <Link className="btn onb-go" href={s.href}>गर्नुहोस्</Link>}
            {s.done && <span className="sr-only">पूरा भयो</span>}
          </li>
        ))}
      </ol>
    </section>
  );
}
