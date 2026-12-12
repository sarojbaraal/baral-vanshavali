import { describe, expect, it } from "vitest";
import { person } from "./fixtures";
import { birthPlaces, livingPlaces, moves, placeOf } from "../places";
import { educationLevels, levelOf, livingByDecade, marriageAge, notables, topOccupations } from "../stats";
import type { VPerson } from "../types";

const P = (id: string, o: Partial<VPerson> = {}) => person({ id, name: id, gender: "M", is_living: true, ...o });

describe("places", () => {
  it("matches names, spellings and English, and abroad", () => {
    expect((placeOf("साँफेबगर, अछाम") as { name: string }).name).toBe("अछाम");
    expect((placeOf("Itahari-5, Sunsari") as { name: string }).name).toBe("इटहरी");
    expect(placeOf("Sydney, Australia")).toBe("abroad");
    expect(placeOf("कुनै गाउँ")).toBeNull();
    expect(placeOf("")).toBeNull();
  });
  it("counts and moves", () => {
    const pool = [P("a", { birth_place: "अछाम", address: "काठमाडौं" }), P("b", { birth_place: "अछाम", address: "अछाम" }), P("c", { address: "xx" }), P("d", { is_living: false, address: "काठमाडौं" })];
    const b = birthPlaces(pool);
    expect(b.at[0].place.name).toBe("अछाम");
    expect(b.at[0].ids).toEqual(["a", "b"]);
    expect(b.empty).toEqual(["c", "d"]);
    expect(livingPlaces(pool).unknown).toEqual(["c"]);
    expect(moves(pool)).toEqual([{ from: "अछाम", to: "काठमाडौं", ids: ["a"] }]);
  });
});

describe("work, learning, marriage", () => {
  it("education levels", () => {
    expect(levelOf("एसएलसी")).toBe("माध्यमिक (SLC/SEE)");
    expect(levelOf("MBA")).toBe("स्नातकोत्तर");
    expect(levelOf("B.E. Electronics")).toBe("स्नातक");
    expect(levelOf("")).toBeNull();
    const r = educationLevels([P("a", { education: "SLC" }), P("b", { education: "कुनै तालिम" }), P("c")]);
    expect(r.other).toEqual(["b"]);
    expect(r.empty).toEqual(["c"]);
  });
  it("occupations are split and ranked", () => {
    const t = topOccupations([P("a", { occupation: "शिक्षक" }), P("b", { occupation: "शिक्षक, कृषक" }), P("c", { occupation: "कृषक" }), P("d", { occupation: "शिक्षक" })]);
    expect(t[0]).toMatchObject({ label: "शिक्षक" });
    expect(t[0].ids).toHaveLength(3);
  });
  it("marriage age needs both years", () => {
    const m = marriageAge([P("a", { birth_bs: "2000-01-01", marriage_bs: "2024-01-01" }), P("b", { gender: "F", birth_bs: "2004-01-01", marriage_bs: "2024-01-01" }), P("c", { marriage_bs: "2030-01-01" })]);
    expect(m.male).toEqual({ avg: 24, n: 1 });
    expect(m.female).toEqual({ avg: 20, n: 1 });
    expect(m.byDecade.map((x) => [x.decade, x.ids.length])).toEqual([[2020, 2], [2030, 1]]);
  });
  it("living curve and notables", () => {
    const pool = [P("a", { birth_bs: "2000-01-01", is_living: false, death_bs: "2035-01-01" }), P("b", { birth_bs: "2020-01-01" })];
    const l = livingByDecade(pool);
    expect(l.map((x) => x.ids.length)).toEqual([1, 1, 2, 1]);
    expect(notables(pool, 2083).find((n) => n.label.startsWith("सबैभन्दा ठूला"))?.id).toBe("b");
  });
});
