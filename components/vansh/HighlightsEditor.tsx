"use client";
// "जीवन-विवरण" editor: one section per kind (hobby, art & music, publications, social roles, honours, contribution, other).
// A kind already filled is not offered again: the next section only lists what is still empty. Each has a short title and
// an explanation (what it is, why it matters) — used by the life summary and the biography.
import React from "react";
import { HL_KINDS, type Highlight } from "@/lib/vansh/highlights";

export function HighlightsEditor({ value, onChange }: { value: Highlight[]; onChange: (v: Highlight[]) => void }) {
  const set = (i: number, patch: Partial<Highlight>) => onChange(value.map((h, j) => (j === i ? { ...h, ...patch } : h)));
  const used = new Set(value.map((h) => h.k));
  const left = HL_KINDS.filter((x) => !used.has(x.k));
  const meta = (k: string) => HL_KINDS.find((x) => x.k === k);
  return (
    <div className="hle">
      <p className="mut hle-note">
        रुचि, कला/संगीत, प्रकाशन, सामाजिक भूमिका, सम्मान, योगदान जस्ता कुरा यहाँ लेख्नुहोस्। यी जीवन-सार र जीवनीमा प्रयोग हुन्छन्।
        <b> यहाँ सबै सदस्यले पढ्न सक्ने कुरा मात्र लेख्नुहोस्</b> (रोग, आर्थिक स्थिति जस्ता निजी कुरा होइन)। चाहे गोपनीयता सेटिङबाट लुकाउन सकिन्छ।
      </p>
      {value.map((h, i) => {
        const mk = meta(h.k);
        // this row may switch to any kind that is still empty (or keep its own)
        const choices = HL_KINDS.filter((x) => x.k === h.k || !used.has(x.k));
        return (
          <div className="hle-row" key={h.k + i}>
            <div className="hle-top">
              <select aria-label="प्रकार" value={h.k} onChange={(e) => set(i, { k: e.target.value })}>
                {choices.map((x) => (
                  <option key={x.k} value={x.k}>{x.l}</option>
                ))}
              </select>
              <button type="button" className="ghost bad hle-x" aria-label="यो खण्ड हटाउने" onClick={() => onChange(value.filter((_, j) => j !== i))}>✕</button>
            </div>
            <input aria-label="शीर्षक" value={h.t} maxLength={200} placeholder={mk?.ph || ""} onChange={(e) => set(i, { t: e.target.value })} />
            <textarea aria-label="व्याख्या" rows={2} value={h.d || ""} maxLength={600} placeholder="व्याख्या (वैकल्पिक): यो के हो, कहिले/कसरी, किन महत्त्वपूर्ण…" onChange={(e) => set(i, { d: e.target.value })} />
            {h.k === "pub" && (
              <input aria-label="लिङ्क" className="hle-u" value={h.u || ""} maxLength={300} placeholder="लिङ्क (https://…) — वैकल्पिक" onChange={(e) => set(i, { u: e.target.value })} />
            )}
          </div>
        );
      })}
      {left.length > 0 ? (
        <button type="button" className="ghost" onClick={() => onChange([...value, { k: left[0].k, t: "" }])}>+ विवरण थप्ने ({left.map((x) => x.l).join(", ")})</button>
      ) : (
        <p className="mut hle-note">सबै खण्ड भरिसकियो।</p>
      )}
    </div>
  );
}
