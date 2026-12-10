import { describe, expect, it } from "vitest";
import { person } from "./fixtures";
import { createGraph } from "../graph";
import { computeLayout } from "../layout";
import { generationMap } from "../generation";

// The Paudel tree: Laxmi (born Paudel) m. Saroj Baral. Saroj's parents exist in the database but are NOT on this chart,
// so Laxmi hangs under her own parents (same row as her brothers) and Saroj stands beside her — not on the top row.
const view = () => [
  person({ id: "yag", name: "यज्ञराज पौडेल", gender: "M", spouse_id: "mat", birth_bs: "2000-01-01" }),
  person({ id: "mat", name: "मात्रिका पौडेल", gender: "F", spouse_id: "yag" }),
  person({ id: "anu", name: "अनुपम पौडेल", gender: "M", father_id: "yag", mother_id: "mat", birth_bs: "2030-01-01" }),
  person({ id: "lax", name: "लक्ष्मी पौडेल बराल", gender: "F", father_id: "yag", mother_id: "mat", spouse_id: "sar", birth_bs: "2040-01-01" }),
  person({ id: "sar", name: "सरोज बराल", gender: "M", father_id: "dev-outside", mother_id: "dur-outside", spouse_id: "lax", birth_bs: "2038-01-01" }),
  person({ id: "ata", name: "आतंका बराल", gender: "F", father_id: "sar", mother_id: "lax", birth_bs: "2070-01-01" }),
];

describe("daughter whose husband's parents are not on the chart", () => {
  it("is drawn one row below her parents, with her husband beside her", () => {
    const { cards } = computeLayout(createGraph(view()), new Set());
    const d = (id: string) => cards.find((c) => c.p.id === id)!.d;
    expect(d("yag")).toBe(0);
    expect(d("lax")).toBe(1);
    expect(d("anu")).toBe(1);
    expect(d("sar")).toBe(1);
    expect(d("ata")).toBe(2);
  });
});

describe("one generation number per person", () => {
  it("a view built from the whole-graph map agrees with the whole graph", () => {
    const all = [...view(), person({ id: "jay", name: "जयतु बराल", gender: "M" }), person({ id: "dev-outside", name: "देवी बराल", gender: "M", father_id: "jay" }), person({ id: "dur-outside", name: "दुर्गा बराल", gender: "F" })];
    const map = generationMap(all, [{ id: "jay", gen: 1 }]);
    const sub = createGraph(view(), map);
    const whole = createGraph(all, [{ id: "jay", gen: 1 }]);
    for (const id of ["yag", "lax", "sar", "ata"]) expect(sub.genOf(id)).toBe(whole.genOf(id));
    expect(sub.genOf("sar")).toBe(3);
    expect(sub.genOf("lax")).toBe(3); // a wife shares her husband's number
    expect(sub.genOf("yag")).toBe(2); // …so her father is one before
  });
});
