"use client";
// "जीवन-विवरण" editor: short facts (hobby, art & music, publications, social roles, honours...) used by the life summary.
import React from "react";
import { HL_KINDS, HL_MAX, type Highlight } from "@/lib/vansh/highlights";

export function HighlightsEditor({ value, onChange }: { value: Highlight[]; onChange: (v: Highlight[]) => void }) {
  const set = (i: number, patch: Partial<Highlight>) => onChange(value.map((h, j) => (j === i ? { ...h, ...patch } : h)));
  const ph = (k: string) => HL_KINDS.find((x) => x.k === k)?.ph || "";
  return (
    <div className="hle">
      <p className="mut hle-note">
        रुचि, कला/संगीत, प्रकाशन, सामाजिक भूमिका, सम्मान, योगदान जस्ता छोटा तथ्य यहाँ लेख्नुहोस्। यी जीवन-सार र जीवनीमा प्रयोग हुन्छन्।
        <b> यहाँ सबै सदस्यले पढ्न सक्ने कुरा मात्र लेख्नुहोस्</b> (रोग, आर्थिक स्थिति जस्ता निजी कुरा होइन)। चाहे गोपनीयता सेटिङबाट लुकाउन सकिन्छ।
      </p>
      {value.map((h, i) => (
        <div className="hle-row" key={i}>
          <select aria-label="प्रकार" value={h.k} onChange={(e) => set(i, { k: e.target.value })}>
            {HL_KINDS.map((x) => (
              <option key={x.k} value={x.k}>{x.l}</option>
            ))}
          </select>
          <input aria-label="विवरण" value={h.t} maxLength={200} placeholder={ph(h.k)} onChange={(e) => set(i, { t: e.target.value })} />
          <input aria-label="साल" className="hle-y" value={h.y || ""} maxLength={9} placeholder="साल" inputMode="numeric" onChange={(e) => set(i, { y: e.target.value })} />
          {h.k === "pub" && (
            <input aria-label="लिङ्क" className="hle-u" value={h.u || ""} maxLength={300} placeholder="लिङ्क (https://…) — वैकल्पिक" onChange={(e) => set(i, { u: e.target.value })} />
          )}
          <button type="button" className="ghost bad hle-x" aria-label="यो विवरण हटाउने" onClick={() => onChange(value.filter((_, j) => j !== i))}>✕</button>
        </div>
      ))}
      {value.length < HL_MAX && (
        <button type="button" className="ghost" onClick={() => onChange([...value, { k: "hobby", t: "" }])}>+ विवरण थप्ने</button>
      )}
    </div>
  );
}
