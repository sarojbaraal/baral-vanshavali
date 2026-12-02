import { describe, expect, it } from "vitest";
import { createGraph } from "../graph";
import { profileFacts } from "../profileFacts";
import type { VPerson } from "../types";

describe("profile facts proof mark", () => {
  const p = { id: "a", name: "क", gender: "M", is_living: true, birth_bs: "2045-05-12", birth_exact: true } as unknown as VPerson;
  it("marks a proven birth date and the age drawn from it", () => {
    const v = profileFacts(createGraph([p]), p).find((f) => f.k.startsWith("जन्म मिति"))!.v;
    expect(v.match(/✔/g)?.length).toBe(2);
  });
  it("no mark for an estimate", () => {
    const q = { ...p, birth_exact: false } as VPerson;
    expect(profileFacts(createGraph([q]), q).find((f) => f.k.startsWith("जन्म मिति"))!.v).not.toContain("✔");
  });
});
