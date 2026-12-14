import { describe, expect, it } from "vitest";
import { createGraph } from "../graph";
import { applicable, completeness, familyOf, gapsOf, wildcardQueue } from "../completeness";
import type { VPerson } from "../types";

const P = (id: string, o: Partial<VPerson> = {}): VPerson => ({ id, name: id, gender: null, father_id: null, mother_id: null, spouse_id: null, is_living: true, ...o } as VPerson);

describe("completeness", () => {
  it("asks adults about work and school, children only birth facts, the deceased about death", () => {
    expect(applicable(P("a", { birth_bs: "2040" }), 2083)).toEqual(["birth_bs", "birth_place", "address", "occupation", "education"]);
    expect(applicable(P("k", { birth_bs: "2075" }), 2083)).toEqual(["birth_bs", "birth_place", "address"]);
    expect(applicable(P("d", { is_living: false }), 2083)).toEqual(["birth_bs", "birth_place", "death_bs", "occupation", "education"]);
    expect(applicable(P("u"), 2083)).toEqual(["birth_bs", "birth_place", "address"]);
  });
  it("percentage counts filled applicable fields", () => {
    expect(completeness(P("a", { birth_bs: "2040", birth_place: "काशी" }), 2083)).toEqual({ pct: 40, done: 2, total: 5 });
  });
  it("hidden and locked people or fields are not 'missing'", () => {
    expect(gapsOf(P("a", { name_only: true }), 2083)).toEqual([]);
    expect(gapsOf(P("a", { hidden: true }), 2083)).toEqual([]);
    expect(gapsOf(P("a", { birth_bs: "2040", locked_fields: ["occupation"] }), 2083)).toEqual(["birth_place", "address", "education"]);
    expect(completeness(P("a", { is_locked: true }), 2083)).toBeNull();
  });
  it("queue: own family first, then branch, then others; skipped ones are left out", () => {
    const g = createGraph([
      P("gf"), P("f", { father_id: "gf" }), P("me", { father_id: "f" }),
      P("cousin", { father_id: "gf" }), P("stranger"),
    ]);
    const q = wildcardQueue(g, "me", new Set(["me:birth_bs"]), 2083);
    expect(q[0].circle).toBe("family");
    expect(q.some((x) => x.personId === "me" && x.field === "birth_bs")).toBe(false);
    const order = q.map((x) => x.circle);
    expect(order.indexOf("branch")).toBeGreaterThan(order.lastIndexOf("family"));
    expect(order.indexOf("other")).toBeGreaterThan(order.lastIndexOf("branch"));
    expect(q.find((x) => x.personId === "stranger")!.circle).toBe("other");
  });
  it("profile mode asks only about the person and their immediate family, the person first", () => {
    const g = createGraph([
      P("gf"), P("f", { father_id: "gf" }), P("me", { father_id: "f" }), P("bro", { father_id: "f" }),
      P("kid", { father_id: "me" }), P("cousin", { father_id: "gf" }), P("stranger"),
    ]);
    expect([...familyOf(g, "me")].sort()).toEqual(["bro", "f", "kid", "me"]);
    const q = wildcardQueue(g, "stranger", new Set(), 2083, "me");
    expect(new Set(q.map((x) => x.personId))).toEqual(new Set(["me", "f", "bro", "kid"]));
    expect(q[0].personId).toBe("me");
  });
});
