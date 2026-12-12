import { describe, expect, it } from "vitest";
import { person } from "./fixtures";
import { createGraph } from "../graph";
import { byGeneration, dataHealth, decadeSeries, generationGap, householdSizes, summary } from "../stats";
import type { VPerson } from "../types";

const P = (id: string, o: Partial<VPerson> = {}) => person({ id, name: id, gender: "M", is_living: true, ...o });
const pool = (): VPerson[] => [
  P("a", { birth_bs: "2000-01-01", spouse_id: "b", is_living: false, death_bs: "2060-01-01" }),
  P("b", { gender: "F", birth_bs: "2005-01-01", spouse_id: "a" }),
  P("c", { father_id: "a", mother_id: "b", birth_bs: "2030-05-05", photo_url: "x" }),
  P("d", { father_id: "a", mother_id: "b", birth_bs: "2034-05-05" }),
  P("e", { father_id: "c", birth_bs: "2058-05-05" }),
];

describe("family statistics", () => {
  const ps = pool();
  const g = createGraph(ps);
  it("summary", () => {
    const s = summary(g, ps);
    expect(s).toMatchObject({ total: 5, living: 4, generations: 3, couples: 1, withBirth: 5 });
    expect(s.oldestBirth).toEqual({ year: 2000, id: "a" });
    expect(s.newestBirth?.id).toBe("e");
    expect(s.avgKids).toBeCloseTo((2 + 2 + 1) / 3, 5); // a:2, b:2, c:1
  });
  it("generations", () => {
    const r = byGeneration(g, ps);
    expect(r.map((x) => x.ids.length)).toEqual([2, 2, 1]);
    expect(r[1].avgBirth).toBe(2032);
  });
  it("father-to-child gap uses only known pairs", () => {
    expect(generationGap(g, ps)).toEqual({ years: 30.7, pairs: 3 });
  });
  it("decades", () => {
    const d = decadeSeries(ps);
    expect(d.find((x) => x.decade === 2000)?.births).toEqual(["a", "b"]);
    expect(d.find((x) => x.decade === 2060)?.deaths).toEqual(["a"]);
  });
  it("household sizes", () => {
    const h = householdSizes(g, ps);
    expect(Object.fromEntries(h.sizes.map(([k, v]) => [k, v.length]))).toMatchObject({ "१": 1, "२": 2 });
    expect(h.largest[0].n).toBe(2);
  });
  it("data health lists who is missing, never claims completeness", () => {
    const h = Object.fromEntries(dataHealth(ps).map((x) => [x.label, x]));
    expect(h["फोटो"].missing).toHaveLength(4);
    expect(h["दिवङ्गतको मृत्यु वर्ष"]).toMatchObject({ missing: [], total: 1 });
  });
});
