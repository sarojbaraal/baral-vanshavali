import { describe, expect, it } from "vitest";
import { generationMap, gnum } from "../generation";
import type { VPerson } from "../types";

const P = (id: string, o: Partial<VPerson> = {}) => ({ id, name: id, gender: "M", father_id: null, mother_id: null, spouse_id: null, ...o }) as unknown as VPerson;

describe("generationMap", () => {
  const people = [P("anukram"), P("mid", { father_id: "anukram" }), P("jayatu", { father_id: "mid" }), P("wife", { gender: "F", spouse_id: "jayatu" }), P("son", { father_id: "jayatu", mother_id: "wife" }), P("other")];
  it("counts from an anchor in both directions, spouses share the partner's number", () => {
    const m = generationMap(people, [{ id: "jayatu", gen: 1 }]);
    expect(m).toMatchObject({ jayatu: 1, wife: 1, son: 2, mid: 0, anukram: -1 });
    expect(m.other).toBeUndefined();
  });
  it("no anchors → nothing (callers fall back to chart depth)", () => {
    expect(generationMap(people, [])).toEqual({});
  });
  it("labels", () => {
    expect(gnum(3)).toBe("३");
    expect(gnum(0)).toBe("पूर्व १");
    expect(gnum(-1)).toBe("पूर्व २");
  });
});
