// Numbers for "पारिवारिक तथ्यांक". Pure functions of the people the viewer may see; every result keeps the ids behind it
// so a tap can open the member list, and says how many people it was worked out from (dates are often missing).
import type { Graph } from "./graph";
import { genNo } from "./relations";
import type { VPerson } from "./types";
import { yr } from "./text";

export type Data = [string, string[]][];
const year = (s?: string | null) => parseInt(yr(s)) || 0;

export interface Summary {
  total: number;
  living: number;
  generations: number;
  oldestBirth: { year: number; id: string } | null;
  newestBirth: { year: number; id: string } | null;
  couples: number;
  /** average children of people who have any */
  avgKids: number | null;
  withBirth: number;
}

export function summary(g: Graph, pool: VPerson[]): Summary {
  const ids = new Set(pool.map((p) => p.id));
  const born = pool.filter((p) => year(p.birth_bs)).sort((a, b) => year(a.birth_bs) - year(b.birth_bs));
  const gens = new Set(pool.map((p) => genNo(g, p.id)));
  const pairs = new Set<string>();
  pool.forEach((p) => g.spousesOf(p).forEach((s) => ids.has(s) && pairs.add([p.id, s].sort().join("|"))));
  const kids = pool.map((p) => g.kidsOf(p).filter((c) => ids.has(c.id)).length).filter((n) => n > 0);
  return {
    total: pool.length,
    living: pool.filter((p) => p.is_living).length,
    generations: gens.size,
    oldestBirth: born.length ? { year: year(born[0].birth_bs), id: born[0].id } : null,
    newestBirth: born.length ? { year: year(born[born.length - 1].birth_bs), id: born[born.length - 1].id } : null,
    couples: pairs.size,
    avgKids: kids.length ? kids.reduce((a, b) => a + b, 0) / kids.length : null,
    withBirth: born.length,
  };
}

export interface GenRow { gen: number; ids: string[]; avgBirth: number | null; withBirth: number }
/** people per generation number (anchors set by the admin win), with the average birth year of those who have one */
export function byGeneration(g: Graph, pool: VPerson[]): GenRow[] {
  const m = new Map<number, string[]>();
  pool.forEach((p) => {
    const n = genNo(g, p.id);
    (m.get(n) || m.set(n, []).get(n)!).push(p.id);
  });
  return [...m.entries()].sort((a, b) => a[0] - b[0]).map(([gen, ids]) => {
    const ys = ids.map((i) => year(g.byId[i]?.birth_bs)).filter(Boolean);
    return { gen, ids, avgBirth: ys.length ? Math.round(ys.reduce((a, b) => a + b, 0) / ys.length) : null, withBirth: ys.length };
  });
}

/** average years between a father's birth and his child's birth (only pairs where both years are known) */
export function generationGap(g: Graph, pool: VPerson[]): { years: number; pairs: number } | null {
  const ids = new Set(pool.map((p) => p.id));
  const gaps: number[] = [];
  pool.forEach((c) => {
    const f = c.father_id && ids.has(c.father_id) ? g.byId[c.father_id] : null;
    const a = year(f?.birth_bs);
    const b = year(c.birth_bs);
    if (a && b && b > a) gaps.push(b - a);
  });
  return gaps.length ? { years: Math.round((gaps.reduce((x, y) => x + y, 0) / gaps.length) * 10) / 10, pairs: gaps.length } : null;
}

/** births and deaths per BS decade (2040–2049 → "२०४०"), oldest first */
export function decadeSeries(pool: VPerson[]): { decade: number; births: string[]; deaths: string[] }[] {
  const m = new Map<number, { births: string[]; deaths: string[] }>();
  const row = (y: number) => {
    const d = Math.floor(y / 10) * 10;
    return m.get(d) || m.set(d, { births: [], deaths: [] }).get(d)!;
  };
  pool.forEach((p) => {
    const b = year(p.birth_bs);
    if (b) row(b).births.push(p.id);
    const d = year(p.death_bs);
    if (d) row(d).deaths.push(p.id);
  });
  return [...m.entries()].sort((a, b) => a[0] - b[0]).map(([decade, v]) => ({ decade, ...v }));
}

/** how many children each parent has: 0, 1, 2, 3, 4+ (people with a spouse or children)*/
export function householdSizes(g: Graph, pool: VPerson[]): { sizes: Data; largest: { id: string; n: number }[] } {
  const ids = new Set(pool.map((p) => p.id));
  const B: Record<string, string[]> = { "०": [], "१": [], "२": [], "३": [], "४ वा बढी": [] };
  const all: { id: string; n: number }[] = [];
  pool.forEach((p) => {
    if (!g.spousesOf(p).length && !g.kidsOf(p).length) return; // unmarried without children: not a household
    const n = g.kidsOf(p).filter((c) => ids.has(c.id)).length;
    B[n >= 4 ? "४ वा बढी" : ["०", "१", "२", "३"][n]].push(p.id);
    all.push({ id: p.id, n });
  });
  return { sizes: Object.entries(B), largest: all.sort((a, b) => b.n - a.n).slice(0, 5).filter((x) => x.n > 0) };
}

export interface Health { label: string; missing: string[]; total: number }
/** what is filled in and what is missing — the ids are the people still to be completed. Nobody is called "complete". */
export function dataHealth(pool: VPerson[]): Health[] {
  const t = pool.length;
  const miss = (fn: (p: VPerson) => boolean) => pool.filter((p) => !fn(p)).map((p) => p.id);
  return [
    { label: "जन्म वर्ष", missing: miss((p) => !!year(p.birth_bs)), total: t },
    { label: "जन्म मिति प्रमाणित", missing: miss((p) => !!p.birth_exact), total: t },
    { label: "फोटो", missing: miss((p) => !!p.photo_url), total: t },
    { label: "बुबा वा आमा जोडिएको", missing: miss((p) => !!(p.father_id || p.mother_id)), total: t },
    { label: "ठेगाना / जन्मस्थान", missing: miss((p) => !!(p.address || p.birth_place)), total: t },
    { label: "पेशा वा शिक्षा", missing: miss((p) => !!(p.occupation || p.education)), total: t },
    { label: "दिवङ्गतको मृत्यु वर्ष", missing: pool.filter((p) => !p.is_living && !year(p.death_bs)).map((p) => p.id), total: pool.filter((p) => !p.is_living).length },
  ];
}

// ---------------------------------------------------------------- time (line charts)

/** living people at the end of each BS decade (born by then, not yet died); a rough "population" curve */
export function livingByDecade(pool: VPerson[]): { decade: number; ids: string[] }[] {
  const ys = pool.map((p) => year(p.birth_bs)).filter(Boolean);
  if (!ys.length) return [];
  const lo = Math.floor(Math.min(...ys) / 10) * 10;
  const hi = Math.floor(Math.max(...ys, ...pool.map((p) => year(p.death_bs))) / 10) * 10;
  const out: { decade: number; ids: string[] }[] = [];
  for (let d = lo; d <= hi; d += 10) {
    const end = d + 9;
    out.push({ decade: d, ids: pool.filter((p) => { const b = year(p.birth_bs); const x = year(p.death_bs); return b && b <= end && (!x ? p.is_living !== false : x > end); }).map((p) => p.id) });
  }
  return out;
}

// ---------------------------------------------------------------- work and learning

const LEVELS: [string, RegExp][] = [
  ["विद्यावारिधि (PhD)", /(पि\.?\s?एच|ph\.?\s?d|विद्यावारिधि|डक्टरेट)/i],
  ["स्नातकोत्तर", /(स्नातकोत्तर|मास्टर|master|\bm\.?\s?(a|sc|ed|e|b\.?a|com|phil)\b|एम\.?\s?(ए|एस|एड|बी)|\bmba\b|emba)/i],
  ["स्नातक", /(स्नातक|बैचलर|bachelor|\bb\.?\s?(a|sc|ed|e|b\.?s|b\.?a|com|tech)\b|बी\.?\s?(ए|एस|एड|ई|बी)|इन्जिनियर|engineer|mbbs|एमबीबीएस|डाक्टर|डाक्टर)/i],
  ["उच्च माध्यमिक (+२)", /(\+\s?२|\+\s?2|प्लस\s?टु|११|१२|\b1[12]\b|उच्च माध्यमिक|intermediate|\ba\.?\s?level|प्रवीणता)/i],
  ["माध्यमिक (SLC/SEE)", /(एस\.?\s?एल\.?\s?सी|slc|\bsee\b|एस\.?\s?ई\.?\s?ई|कक्षा\s?(८|९|१०|8|9|10)|दशौं|माध्यमिक)/i],
  ["आधारभूत / प्राथमिक", /(कक्षा\s?[१-७1-7]|प्राथमिक|साक्षर|आधारभूत|primary)/i],
];
/** the highest level named in free text; null when none is recognised */
export function levelOf(text?: string | null): string | null {
  const t = (text || "").trim();
  if (!t) return null;
  return LEVELS.find(([, re]) => re.test(t))?.[0] ?? null;
}
export function educationLevels(pool: VPerson[]): { levels: Data; other: string[]; empty: string[] } {
  const m = new Map<string, string[]>(LEVELS.map(([l]) => [l, []]));
  const other: string[] = [];
  const empty: string[] = [];
  pool.forEach((p) => {
    if (!(p.education || "").trim()) return void empty.push(p.id);
    const l = levelOf(p.education);
    if (l) m.get(l)!.push(p.id);
    else other.push(p.id);
  });
  return { levels: [...m.entries()].reverse().filter(([, v]) => v.length), other, empty };
}

const clean = (s: string) => s.replace(/[.।]+$/g, "").replace(/\s+/g, " ").trim();
/** the most common occupations (as written, split on , / ; और र), top `n` */
export function topOccupations(pool: VPerson[], n = 8): { label: string; ids: string[] }[] {
  const m = new Map<string, { label: string; ids: string[] }>();
  pool.forEach((p) => {
    (p.occupation || "").split(/[,;/\n]| र | and /).map(clean).filter(Boolean).forEach((o) => {
      const k = o.toLowerCase();
      const e = m.get(k) || m.set(k, { label: o, ids: [] }).get(k)!;
      if (!e.ids.includes(p.id)) e.ids.push(p.id);
    });
  });
  return [...m.values()].sort((a, b) => b.ids.length - a.ids.length || a.label.localeCompare(b.label)).slice(0, n);
}

// ---------------------------------------------------------------- marriage

/** average age at marriage, only where both the birth year and the marriage year are known */
export function marriageAge(pool: VPerson[]): { male: { avg: number; n: number } | null; female: { avg: number; n: number } | null; byDecade: { decade: number; ids: string[] }[] } {
  const ages: Record<string, number[]> = { M: [], F: [] };
  const dec = new Map<number, string[]>();
  pool.forEach((p) => {
    const m = year(p.marriage_bs);
    if (!m) return;
    (dec.get(Math.floor(m / 10) * 10) || dec.set(Math.floor(m / 10) * 10, []).get(Math.floor(m / 10) * 10)!).push(p.id);
    const b = year(p.birth_bs);
    if (b && m > b + 10 && (p.gender === "M" || p.gender === "F")) ages[p.gender].push(m - b);
  });
  const avg = (a: number[]) => (a.length ? { avg: Math.round((a.reduce((x, y) => x + y, 0) / a.length) * 10) / 10, n: a.length } : null);
  return { male: avg(ages.M), female: avg(ages.F), byDecade: [...dec.entries()].sort((a, b) => a[0] - b[0]).map(([decade, ids]) => ({ decade, ids })) };
}

// ---------------------------------------------------------------- notable

export interface Notable { label: string; id: string; value: string }
export function notables(pool: VPerson[], nowBs: number): Notable[] {
  const out: Notable[] = [];
  const living = pool.filter((p) => p.is_living !== false && year(p.birth_bs));
  const oldest = [...living].sort((a, b) => year(a.birth_bs) - year(b.birth_bs))[0];
  if (oldest) out.push({ label: "सबैभन्दा ठूला जीवित सदस्य", id: oldest.id, value: `जन्म ${year(oldest.birth_bs)} · करिब ${nowBs - year(oldest.birth_bs)} वर्ष` });
  const youngest = [...living].sort((a, b) => year(b.birth_bs) - year(a.birth_bs))[0];
  if (youngest && youngest.id !== oldest?.id) out.push({ label: "सबैभन्दा कान्छा सदस्य", id: youngest.id, value: `जन्म ${year(youngest.birth_bs)}` });
  const span = pool
    .filter((p) => p.is_living === false && p.birth_exact && p.death_exact && year(p.birth_bs) && year(p.death_bs) > year(p.birth_bs))
    .sort((a, b) => year(b.death_bs) - year(b.birth_bs) - (year(a.death_bs) - year(a.birth_bs)))[0];
  if (span) out.push({ label: "सबैभन्दा लामो आयु (दुवै मिति प्रमाणित)", id: span.id, value: `${year(span.death_bs) - year(span.birth_bs)} वर्ष` });
  return out;
}
