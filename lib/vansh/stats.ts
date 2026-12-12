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
