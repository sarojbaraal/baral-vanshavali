// Finding people by what is typed: every word must match the name, or another detail the viewer can already see.
import { match } from "./text";
import type { VPerson } from "./types";

/** Other fields a person can be found by (only what the viewer already sees is in `people`). */
const FIELDS: [keyof VPerson, string][] = [
  ["maiden_name", "माइती नाम"],
  ["married_name", "विवाहपछिको नाम"],
  ["address", "ठेगाना"],
  ["birth_place", "जन्मस्थान"],
  ["occupation", "पेशा"],
  ["organization", "कार्यस्थल"],
  ["education", "शिक्षा"],
];
export const words = (t: string) => t.toLowerCase().split(/\s+/).filter(Boolean);
/** 0 = a word of the name starts with every typed word, 1 = the name contains them all, 2 = found through other fields, -1 = no. */
export function rank(p: VPerson, toks: string[]): { r: number; why: string } {
  const nameWords = words(p.name || "");
  const inName = toks.map((t) => match(p.name, t));
  if (inName.every(Boolean)) {
    const starts = toks.every((t) => nameWords.some((w) => w.startsWith(t) || (/[a-z]/.test(t) && match(w, t))));
    return { r: starts ? 0 : 1, why: "" };
  }
  let why = "";
  for (const t of toks) {
    if (match(p.name, t)) continue;
    const f = FIELDS.find(([k]) => match(p[k], t));
    if (!f) return { r: -1, why: "" };
    if (!why) why = `${f[1]}: ${String(p[f[0]]).trim().slice(0, 28)}`;
  }
  return { r: 2, why };
}
