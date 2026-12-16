import { describe, expect, it } from "vitest";
import { person } from "./fixtures";
import { birthPlaces, livingPlaces, moves, placeOf } from "../places";
import { educationLevels, levelOf, livingByDecade, marriageAge, notables, topOccupations } from "../stats";
import type { VPerson } from "../types";

const P = (id: string, o: Partial<VPerson> = {}) => person({ id, name: id, gender: "M", is_living: true, ...o });

describe("places", () => {
  it("matches names, spellings and English, and abroad", () => {
    expect((placeOf("साँफेबगर, अछाम") as { name: string }).name).toBe("साँफेबगर"); // the town; it counts in its district
    expect((placeOf("Itahari-5, Sunsari") as { name: string }).name).toBe("इटहरी");
    expect((placeOf("Sydney, Australia") as { name: string }).name).toBe("अस्ट्रेलिया");
    expect(placeOf("somewhere abroad")).toBe("abroad");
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

import { searchPlaces, personRoute, nearestDistricts, type PersonPlaces } from "../places";
describe("places v1", () => {
  it("search finds by Nepali and English alias", () => {
    expect(searchPlaces("kathmandu")[0].name).toBe("काठमाडौं");
    expect(searchPlaces("")).toEqual([]);
  });
  it("nearest district to Kathmandu point is Kathmandu", () => {
    expect(nearestDistricts(27.71, 85.32, 1)[0].name).toBe("काठमाडौं");
  });
  it("saved row wins over legacy text; hidden is counted not placed", () => {
    const mk = (id: string, address: string) => ({ id, is_living: true, address }) as never;
    const pool = [mk("a", "काठमाडौं"), mk("b", "काठमाडौं")];
    const pp: PersonPlaces = { a: { residence: { key: "ललितपुर", label: null, hidden: false } }, b: { residence: { key: null, label: null, hidden: true } } };
    const r = livingPlaces(pool, pp);
    expect(r.at.map((s) => s.place.name)).toEqual(["ललितपुर"]);
    expect(r.hidden).toEqual(["b"]);
  });
});

import { norm } from "../places";
describe("place spelling fold", () => {
  it("variants compare equal", () => {
    expect(norm("काठमान्डौ")).toBe(norm("काठमाडौं"));
    expect(norm("ईटहरी")).toBe(norm("इटहरी"));
    expect(norm("बीरगंज")).toBe(norm("वीरगञ्ज"));
  });
  it("full address resolves to the town", () => {
    expect((placeOf("ईटहरी -४, भेटघाट चौक, सुनसरी") as { name: string }).name).toBe("इटहरी");
    expect((placeOf("Biranagar, Hatkhola") as { name: string }).name).toBe("विराटनगर");
  });
});

import { setCustomPlaces, PLACE_BY_KEY, displayPlace } from "../places";
describe("custom local places", () => {
  it("a hand-added local place matches by name/alias and counts in its district", () => {
    setCustomPlaces([{ id: "1", name: "खोर्साने", parent: "मोरङ", alias: ["khorsane"] }]);
    const r = placeOf("Kerabari/Khorsane") as { name: string; key: string };
    expect(r.name).toBe("खोर्साने");
    expect(displayPlace(PLACE_BY_KEY[r.key]).name).toBe("मोरङ");
    expect(searchPlaces("khors")[0].name).toBe("खोर्साने");
    setCustomPlaces([]);
    expect(placeOf("Khorsane")).toBeNull();
  });
});

import { historyMoves, worldSpots, nepalSpots, type HistRow } from "../places";
describe("residence history", () => {
  const H = (id: string, key: string, from: number | null, to: number | null, cur = false): HistRow => ({ id: id + key + from, p: id, k: "residence", key, label: null, from, to, cur });
  const pool = [{ id: "a" }, { id: "b" }] as never[];
  it("dates a move by when the next stay began", () => {
    const m = historyMoves([H("a", "तेह्रथुम", 2030, 2050), H("a", "नगर:इटहरी", 2050, null, true), H("b", "काठमाडौं", null, null, true)], undefined, pool);
    expect(m).toEqual([{ id: "a", year: 2050, from: "तेह्रथुम", to: "सुनसरी" }]);
  });
  it("same district is not a move; undated stays give none", () => {
    expect(historyMoves([H("a", "सुनसरी", 2030, 2040), H("a", "नगर:धरान", 2040, null, true)], undefined, pool)).toEqual([]);
    expect(historyMoves([H("a", "झापा", null, null), H("a", "मोरङ", null, null, true)], undefined, pool)).toEqual([]);
  });
  it("countries go to the world map, the rest to Nepal's", () => {
    const pool2 = [{ id: "x", is_living: true, address: "Tokyo, Japan" }, { id: "y", is_living: true, address: "धरान" }] as never[];
    const st = livingPlaces(pool2);
    expect(worldSpots(st).map((s) => s.place.name)).toEqual(["जापान"]);
    expect(nepalSpots(st).map((s) => s.place.name)).toEqual(["सुनसरी"]);
  });
});

import { heritagePoint, inNepal } from "../places";
describe("heritage points", () => {
  it("a gazetteer key wins, else own coordinates; Nepal bounds", () => {
    const base = { id: "1", seq: 1, name: "x", era: null, note: null };
    expect(heritagePoint({ ...base, key: "अछाम", lat: null, lon: null })).toEqual({ lat: 29.05, lon: 81.25 });
    expect(heritagePoint({ ...base, key: null, lat: 27.06, lon: 79.92 })).toEqual({ lat: 27.06, lon: 79.92 });
    expect(heritagePoint({ ...base, key: null, lat: null, lon: null })).toBeNull();
    expect(inNepal({ lat: 29.05, lon: 81.25 })).toBe(true);
    expect(inNepal({ lat: 27.06, lon: 79.92 })).toBe(false);
  });
});

import { PLACES } from "../places";
describe("local levels in the gazetteer", () => {
  it("has ~750 towns/local levels, all reachable by key", () => {
    const c = PLACES.filter((p) => p.level === "city");
    expect(c.length).toBeGreaterThan(700);
    c.forEach((p) => expect(PLACE_BY_KEY[p.key]).toBe(p));
  });
  it("matches a local level by its short name; shared names need the district", () => {
    expect((placeOf("साँगुरीगढी, धनकुटा") as { parent: string }).parent).toBe("धनकुटा");
    expect((placeOf("मादी नगरपालिका") as { level: string } | null)?.level ?? "none").toBe("none"); // 4 districts share "मादी": ambiguous without a district
    expect((placeOf("मादी, सङ्खुवासभा") as { parent: string }).parent).toBe("सङ्खुवासभा");
  });
});

describe("personRoute", () => {
  const r = (k: string, key: string | null, label: string | null, from: number | null, to: number | null, cur = false) => ({ k, key, label, from, to, cur, lat: null, lon: null }) as never;
  it("orders birth → past stays → permanent → current and drops a repeated place", () => {
    const rows = [r("permanent", null, "काठमाडौं", 2060, null, true), r("birth", null, "भोजपुर", null, null), r("residence", null, "इटहरी", 2040, 2059), r("residence", null, "काठमाडौं", 2060, null, true)];
    expect(personRoute(rows).map((x) => x.name)).toEqual(["भोजपुर", "इटहरी", "काठमाडौं महानगर"]);
  });
});
