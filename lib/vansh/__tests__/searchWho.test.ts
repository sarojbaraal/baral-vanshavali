import { describe, expect, it } from "vitest";
import { buildSections } from "../search";
import type { VPerson } from "../types";

const P = (o: Partial<VPerson> & { id: string; name: string }): VPerson =>
  ({ gender: "M", father_id: null, mother_id: null, spouse_id: null, is_living: true, ...o }) as VPerson;

describe("search: unknown-name rows say whose child / spouse they are", () => {
  const people = [
    P({ id: "a", name: "अर्जुन बराल" }),
    P({ id: "b", name: "(नाम थाहा छैन) बराल", gender: "F", father_id: "a" }),
    P({ id: "c", name: "(नाम थाहा छैन) पौडेल", spouse_id: "d" }),
    P({ id: "d", name: "गीता बराल पौडेल", gender: "F", spouse_id: "c" }),
  ];
  const rows = buildSections(people, {}, "नाम थाहा").flatMap((s) => s.rows);
  it("child of a known father", () => expect(rows.find((r) => r.p.id === "b")?.sub).toContain("अर्जुन बराल की छोरी"));
  it("husband of a known wife", () => expect(rows.find((r) => r.p.id === "c")?.sub).toContain("गीता बराल पौडेल का श्रीमान"));
});
