import { describe, expect, it } from "vitest";
import { createGraph } from "../graph";
import { bsWords, factsSummary } from "../factsSummary";
import { family, person } from "./fixtures";

describe("bsWords", () => {
  it("writes exact dates in Nepali and marks estimates", () => {
    expect(bsWords("2045-05-12", true)).toBe("वि.सं. २०४५ भदौ १२ गते");
    expect(bsWords("2045-05", true)).toBe("वि.सं. २०४५ भदौ महिना");
    expect(bsWords("1975", false)).toBe("करिब वि.सं. १९७५ तिर");
    expect(bsWords("abc", true)).toBe("");
  });
});

describe("factsSummary", () => {
  it("is empty when nothing is recorded", () => {
    const g = createGraph([person({ id: "x", name: "कोही" })]);
    expect(factsSummary(g, g.byId.x)).toEqual([]);
  });
  it("uses recorded facts only, in Nepali", () => {
    const people = family().map((p) => (p.id === "hari" ? { ...p, birth_bs: "2000-02-03", birth_exact: true, birth_place: "काठमाडौं", occupation: "शिक्षक", address: "पोखरा" } : p));
    const g = createGraph(people);
    const t = factsSummary(g, g.byId.hari).join(" ");
    expect(t).toContain("बुबा गोपाल बराल र आमा लक्ष्मी बराल");
    expect(t).toContain("वि.सं. २००० जेठ ३ गते");
    expect(t).toContain("काठमाडौंमा");
    expect(t).toContain("गीता बराल सँग");
    expect(t).toContain("३ सन्तान");
    expect(t).toContain("हाल पोखरामा बस्नुहुन्छ");
    expect(t).not.toMatch(/उमेर/);
  });
  it("never names a hidden person", () => {
    const people = family().map((p) => (p.id === "shyam" ? { ...p, hidden: true } : p));
    const g = createGraph(people);
    const t = factsSummary(g, g.byId.hari).join(" ");
    expect(t).not.toContain("श्याम");
    expect(t).toContain("२ सन्तान");
  });
  it("describes a person who has passed away", () => {
    const g = createGraph([person({ id: "a", name: "अ", is_living: false, death_bs: "2070-01-01", death_exact: false, address: "गाउँ" })]);
    const t = factsSummary(g, g.byId.a).join(" ");
    expect(t).toContain("निधन");
    expect(t).not.toContain("बस्नुहुन्छ");
  });
});
