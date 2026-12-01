// "जीवन-विवरण": short facts written for the life summary (hobby, art & music, publications, social roles, honours...).
// Stored as people.highlights; the server cleans it (clean_highlights) and the AI summary / biography reads it.
export interface Highlight {
  /** kind, see HL_KINDS */
  k: string;
  /** text, up to 200 characters */
  t: string;
  /** explanation (optional, up to 600 characters): what it is, why it matters */
  d?: string;
  /** https link (optional) */
  u?: string;
}

export const HL_KINDS: { k: string; l: string; ph: string }[] = [
  { k: "hobby", l: "रुचि / शौक", ph: "जस्तै: बगैँचा लगाउने, यात्रा" },
  { k: "art", l: "कला / संगीत", ph: "जस्तै: गायक, तबला वादक" },
  { k: "pub", l: "प्रकाशन / लेख", ph: "जस्तै: \"नेपाली लोकगीत\" शोधपत्र, पुस्तक" },
  { k: "social", l: "सामाजिक भूमिका", ph: "जस्तै: टोल विकास समितिका अध्यक्ष" },
  { k: "award", l: "सम्मान / पुरस्कार", ph: "जस्तै: उत्कृष्ट शिक्षक सम्मान" },
  { k: "contrib", l: "योगदान", ph: "जस्तै: गाउँमा पुस्तकालय स्थापना" },
  { k: "other", l: "अन्य", ph: "अरू उल्लेखनीय कुरा" },
];
export const HL_MAX = HL_KINDS.length; // each kind (section) is filled once
export const hlLabel = (k: string) => HL_KINDS.find((x) => x.k === k)?.l || "अन्य";

/** the list as the server will keep it: blank entries dropped, text trimmed, https links only */
export function cleanHighlights(l?: Highlight[] | null): Highlight[] {
  return (l || [])
    .map((h) => ({
      k: HL_KINDS.some((x) => x.k === h.k) ? h.k : "other",
      t: (h.t || "").trim().slice(0, 200),
      ...((h.d || "").trim() ? { d: (h.d || "").trim().slice(0, 600) } : {}),
      ...(/^https?:\/\//i.test((h.u || "").trim()) ? { u: (h.u || "").trim().slice(0, 300) } : {}),
    }))
    .filter((h) => h.t)
    .slice(0, HL_MAX);
}
export const hlKey = (l?: Highlight[] | null) => JSON.stringify(cleanHighlights(l));

/** one line per kind, for the AI prompt: "सम्मान / पुरस्कार: …; …" */
export function hlPrompt(l?: Highlight[] | null): string {
  const by: Record<string, string[]> = {};
  cleanHighlights(l).forEach((h) => (by[h.k] ||= []).push(h.d ? `${h.t} — ${h.d}` : h.t));
  return HL_KINDS.filter((x) => by[x.k]).map((x) => `${x.l}: ${by[x.k].join("; ")}`).join("\n");
}
