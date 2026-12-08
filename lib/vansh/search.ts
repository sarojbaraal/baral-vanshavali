// Finding people by what is typed: every word must match the name, or another detail the viewer can already see.
import { baseTerm } from "./kinship";
import { match, np, yr } from "./text";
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

export interface SearchRow { p: VPerson; sub: string }
export interface SearchSection { title: string; rows: SearchRow[] }

/** The suggestion list for a typed text: nothing typed → everybody grouped by relation; a relation word → all who are
 *  that to the viewer; otherwise people by name, then by other details. `q` must already be trimmed and lower-cased. */
export function buildSections(people: VPerson[], rel: Record<string, string>, q: string): SearchSection[] {
  const out: SearchSection[] = [];
  const byId = new Map(people.map((x) => [x.id, x] as const));
  /** "(नाम थाहा छैन) बराल" rows look alike in a list, so say whose child / spouse they are */
  const who = (p: VPerson): string => {
    if (!p.name.startsWith("(नाम थाहा छैन")) return "";
    const f = p.father_id ? byId.get(p.father_id) : undefined;
    const m = p.mother_id ? byId.get(p.mother_id) : undefined;
    if (f || m) return `${(f || m)!.name} ${p.gender === "F" ? "की छोरी" : "को छोरा"}`;
    const sp = p.spouse_id ? byId.get(p.spouse_id) : undefined;
    if (sp) return `${sp.name} ${p.gender === "F" ? "की श्रीमती" : "का श्रीमान"}`;
    const kid = people.find((x) => x.father_id === p.id || x.mother_id === p.id);
    return kid ? `${kid.name} ${p.gender === "F" ? "की आमा" : "का बुबा"}` : "";
  };
  const sub = (p: VPerson) => [who(p), rel[p.id], np(yr(p.birth_bs))].filter(Boolean).join(" · ");
  if (!q) {
    const by = new Map<string, SearchRow[]>();
    people.forEach((p) => {
      const b = rel[p.id] ? baseTerm(rel[p.id]) : "";
      if (b) (by.get(b) || by.set(b, []).get(b)!).push({ p, sub: sub(p) });
    });
    [...by.entries()].sort((a, b) => b[1].length - a[1].length).forEach(([t, rows]) => out.push({ title: `${t} (${np(rows.length)})`, rows }));
    return out;
  }
  const byRel = new Map<string, SearchRow[]>();
  people.forEach((p) => {
    const t = rel[p.id];
    if (t && baseTerm(t).toLowerCase().includes(q)) (byRel.get(baseTerm(t)) || byRel.set(baseTerm(t), []).get(baseTerm(t))!).push({ p, sub: sub(p) });
  });
  byRel.forEach((rows, t) => out.push({ title: `${t} (${np(rows.length)})`, rows }));
  const shown = new Set(out.flatMap((s) => s.rows.map((r) => r.p.id)));
  const toks = words(q);
  const hits = people
    .filter((p) => !shown.has(p.id))
    .map((p) => ({ p, ...rank(p, toks) }))
    .filter((x) => x.r >= 0);
  const names = hits.filter((x) => x.r < 2).sort((a, b) => a.r - b.r).map((x) => ({ p: x.p, sub: sub(x.p) }));
  const other = hits.filter((x) => x.r === 2).map((x) => ({ p: x.p, sub: [x.why, sub(x.p)].filter(Boolean).join(" · ") }));
  if (names.length) out.push({ title: `नाम (${np(names.length)})`, rows: names });
  if (other.length) out.push({ title: `अन्य विवरणमा (${np(other.length)})`, rows: other });
  return out;
}
