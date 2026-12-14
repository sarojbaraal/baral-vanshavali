// Profile completeness and the "वाइल्ड कार्ड" queue: which facts are still missing, and whom to ask about first.
// Pure (no React / no network). Only fields a member may suggest through submit_wildcard are counted.
import type { Graph } from "./graph";
import { descendantsRoot } from "./descendants";
import type { VPerson } from "./types";

export type WField = "birth_bs" | "death_bs" | "birth_place" | "education" | "occupation" | "address";
export const WLABEL: Record<WField, string> = {
  birth_bs: "जन्म मिति (वर्ष मात्र भए पनि)",
  death_bs: "मृत्यु मिति (वर्ष मात्र भए पनि)",
  birth_place: "जन्मस्थान",
  education: "शिक्षा",
  occupation: "पेशा",
  address: "हालको ठेगाना (टोल/नगर, जिल्ला)",
};
const ORDER: WField[] = ["birth_bs", "death_bs", "birth_place", "address", "occupation", "education"];

/** current BS year, close enough for "under 18" (the new year starts around 14 April) */
export function bsYearNow(now = new Date()): number {
  const y = now.getFullYear();
  return y + (now >= new Date(y, 3, 14) ? 57 : 56);
}

const filled = (p: VPerson, f: WField) => String((p as unknown as Record<string, unknown>)[f] ?? "").trim() !== "";
const birthYear = (p: VPerson) => (/^\d{4}/.test(p.birth_bs || "") ? Number((p.birth_bs as string).slice(0, 4)) : 0);
const isMinor = (p: VPerson, nowBs: number) => p.is_living !== false && birthYear(p) > 0 && birthYear(p) >= nowBs - 18;

/** The facts that apply to this person (children are not asked about school or work; living people about death). */
export function applicable(p: VPerson, nowBs = bsYearNow()): WField[] {
  const out: WField[] = ["birth_bs", "birth_place"];
  if (p.is_living !== false) out.push("address");
  if (p.is_living === false) out.push("death_bs");
  if (p.is_living === false || (birthYear(p) > 0 && !isMinor(p, nowBs))) out.push("occupation", "education");
  return out;
}

const askable = (p: VPerson) => !p.hidden && !p.is_locked && !p.name_only;

/** Missing facts of one person. A field the owner hides from this viewer is not "missing". */
export function gapsOf(p: VPerson, nowBs = bsYearNow()): WField[] {
  if (!askable(p)) return [];
  const locked = p.locked_fields || [];
  return applicable(p, nowBs).filter((f) => !filled(p, f) && !locked.includes(f));
}

/** 0–100 for one person; null when the person cannot be judged (locked / name only). */
export function completeness(p: VPerson, nowBs = bsYearNow()): { pct: number; done: number; total: number } | null {
  if (!askable(p)) return null;
  const locked = p.locked_fields || [];
  const fs = applicable(p, nowBs).filter((f) => !locked.includes(f));
  if (!fs.length) return null;
  const done = fs.filter((f) => filled(p, f)).length;
  return { pct: Math.round((done / fs.length) * 100), done, total: fs.length };
}

/** Same, summed over a set of people (the own branch, or everyone visible). */
export function groupCompleteness(people: VPerson[], ids?: Set<string>, nowBs = bsYearNow()): { pct: number; done: number; total: number } {
  let done = 0, total = 0;
  for (const p of people) {
    if (ids && !ids.has(p.id)) continue;
    const c = completeness(p, nowBs);
    if (c) { done += c.done; total += c.total; }
  }
  return { pct: total ? Math.round((done / total) * 100) : 100, done, total };
}

export type Circle = "family" | "branch" | "other";
export interface Gap { personId: string; field: WField; circle: Circle }

/** The people whose facts matter most to this member: own family, then the own branch, then everyone else. */
export function circles(g: Graph, meId: string | null): { family: Set<string>; branch: Set<string> } {
  const family = new Set<string>(), branch = new Set<string>();
  const me = meId ? g.byId[meId] : undefined;
  if (!me) return { family, branch };
  family.add(me.id);
  [me.father_id, me.mother_id].forEach((x) => x && family.add(x));
  g.spousesOf(me).forEach((x) => family.add(x));
  g.kidsOf(me).forEach((x) => family.add(x.id));
  g.sibsOf(me).forEach((x) => family.add(x.id));
  g.branchOf([descendantsRoot(g, me).id]).forEach((x) => branch.add(x));
  return { family, branch };
}

/** One person and their immediate family: parents, spouses, children, brothers and sisters. */
export function familyOf(g: Graph, id: string): Set<string> {
  const out = new Set<string>();
  const p = g.byId[id];
  if (!p) return out;
  out.add(id);
  [p.father_id, p.mother_id].forEach((x) => x && g.byId[x] && out.add(x));
  g.spousesOf(p).forEach((x) => out.add(x));
  g.kidsOf(p).forEach((x) => out.add(x.id));
  g.sibsOf(p).forEach((x) => out.add(x.id));
  return out;
}

/** Questions in the order they should be asked: family → branch → others, then by how useful the fact is. */
export function wildcardQueue(
  g: Graph,
  meId: string | null,
  skipped: Set<string> = new Set(),
  nowBs = bsYearNow(),
  /** profile mode: only this person (asked first) and their immediate family */
  focus?: string
): Gap[] {
  const only = focus ? familyOf(g, focus) : null;
  const { family, branch } = circles(g, meId);
  const rank = (c: Circle) => (c === "family" ? 0 : c === "branch" ? 1 : 2);
  const out: Gap[] = [];
  for (const p of Object.values(g.byId)) {
    if (only && !only.has(p.id)) continue;
    const circle: Circle = family.has(p.id) ? "family" : branch.has(p.id) ? "branch" : "other";
    for (const f of gapsOf(p, nowBs)) if (!skipped.has(`${p.id}:${f}`)) out.push({ personId: p.id, field: f, circle });
  }
  return out.sort((a, b) =>
    (focus ? Number(b.personId === focus) - Number(a.personId === focus) : 0) ||
    rank(a.circle) - rank(b.circle) ||
    ORDER.indexOf(a.field) - ORDER.indexOf(b.field) ||
    g.byId[a.personId].name.localeCompare(g.byId[b.personId].name, "ne"));
}
