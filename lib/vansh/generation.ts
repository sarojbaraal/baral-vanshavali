// Generation numbers. The super admin marks some people as "generation N" (anchors); everyone else follows from the links:
// a child is one generation after a parent, a spouse shares the partner's generation. People no anchor reaches get no number here
// (callers fall back to the old "depth from the chart root").
import type { VPerson } from "./types";
import { np } from "./text";

export interface GenAnchor { id: string; gen: number }

export function generationMap(people: VPerson[], anchors: GenAnchor[]): Record<string, number> {
  const out: Record<string, number> = {};
  if (!anchors.length) return out;
  const byId: Record<string, VPerson> = Object.fromEntries(people.map((p) => [p.id, p]));
  const kids: Record<string, string[]> = {};
  people.forEach((p) => [p.father_id, p.mother_id].forEach((a) => { if (a && byId[a]) (kids[a] ||= []).push(p.id); }));
  const q: string[] = [];
  [...anchors].sort((a, b) => a.gen - b.gen || a.id.localeCompare(b.id)).forEach((a) => {
    if (byId[a.id] && out[a.id] === undefined) { out[a.id] = a.gen; q.push(a.id); }
  });
  const put = (id: string | null | undefined, gen: number) => {
    if (id && byId[id] && out[id] === undefined) { out[id] = gen; q.push(id); }
  };
  for (let i = 0; i < q.length; i++) {
    const p = byId[q[i]];
    const g = out[p.id];
    put(p.father_id, g - 1);
    put(p.mother_id, g - 1);
    (kids[p.id] || []).forEach((c) => put(c, g + 1));
    [p.spouse_id, ...(p.more_spouse_ids || [])].forEach((s) => put(s, g));
  }
  return out;
}

/** "४" for 4, "पूर्व १" for 0, "पूर्व २" for -1 … (before the first counted generation) */
export const gnum = (n: number): string => (n >= 1 ? np(n) : "पूर्व " + np(1 - n));
