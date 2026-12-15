"use client";
// 👁 "who can see this" picker shown right next to the fields while the owner edits their own profile.
// It writes the same owner privacy levels as गोपनीयता सेटिङ (the changes are saved together with the form).
import React from "react";
import { DEFAULT, type FieldKey, type Level } from "@/lib/vansh/privacy";

const LEVELS: [Level, string][] = [
  ["all", "सबै सदस्य"],
  ["near", "शाखा र परिवार"],
  ["family", "परिवार मात्र"],
  ["me", "म र एडमिन मात्र"],
];

export type PvChanges = Partial<Record<FieldKey, Level>>;

export function AudPick({ keys, label, base, pv, setPv }: { keys: FieldKey[]; label: string; base: Record<string, string> | undefined; pv: PvChanges; setPv: (f: (o: PvChanges) => PvChanges) => void }) {
  const eff = (k: FieldKey): Level => pv[k] || (base?.[k] as Level | undefined) || DEFAULT[k] || "all";
  const first = eff(keys[0]);
  const same = keys.every((k) => eff(k) === first);
  return (
    <label className="aud">
      <span>👁 {label} कसले देख्न सक्ने</span>
      <select
        value={same ? first : "mixed"}
        onChange={(e) => {
          const l = e.target.value as Level;
          setPv((o) => ({ ...o, ...Object.fromEntries(keys.map((k) => [k, l])) }));
        }}
      >
        {!same && <option value="mixed" disabled>अलग-अलग राखिएको</option>}
        {LEVELS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
      </select>
    </label>
  );
}
