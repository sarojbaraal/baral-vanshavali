import { afterEach, describe, expect, it } from "vitest";
import { person } from "./fixtures";
import { kinFrom, kinImpact, pathBetween, setKinRules, withAnchor } from "../kinship";
import type { VPerson } from "../types";

const P = (id: string, g: "M" | "F", o: Partial<VPerson> = {}) => person({ id, name: id, gender: g, ...o });
// gf+gm → hari, phupu ; hari → ram ; phupu → ramBro? (two cousins share the path "fd" etc.)
const data = (): VPerson[] => [
  P("gf", "M", { spouse_id: "gm" }), P("gm", "F", { spouse_id: "gf" }),
  P("hari", "M", { father_id: "gf", mother_id: "gm", birth_bs: "2030-01-01" }),
  P("phupu", "F", { father_id: "gf", mother_id: "gm", birth_bs: "2032-01-01" }),
  P("ram", "M", { father_id: "hari", birth_bs: "2060-01-01" }),
];
afterEach(() => setKinRules([]));

describe("admin kinship rules", () => {
  it("engine alone", () => {
    expect(kinFrom(data(), "ram").R["phupu"]).toBe("सानीफुपू");
    expect(pathBetween(data(), "ram", "phupu")).toBe("ffd");
  });
  it("a path rule renames every pair with that path", () => {
    setKinRules([{ id: "1", path: "ffd", from: null, to: null, term: "बुआ" }]);
    expect(kinFrom(data(), "ram").R["phupu"]).toBe("बुआ");
    expect(kinFrom(data(), "ram").R["hari"]).toBe("बुबा");
  });
  it("a pair rule wins over a path rule and touches only that pair", () => {
    setKinRules([
      { id: "1", path: "ffd", from: null, to: null, term: "बुआ" },
      { id: "2", path: null, from: "ram", to: "phupu", term: "ठूली फुपू" },
    ]);
    expect(kinFrom(data(), "ram").R["phupu"]).toBe("ठूली फुपू");
    expect(kinFrom(data(), "hari").R["phupu"]).not.toBe("ठूली फुपू");
  });
  it("impact counts the pairs that would change", () => {
    const r = kinImpact(data(), "ffd", "बुआ");
    expect(r.pairs).toBe(1);
    expect(r.samples[0]).toMatchObject({ from: "ram", to: "phupu", old: "सानीफुपू" });
    expect(kinImpact(data(), "ffd", "सानीफुपू").pairs).toBe(0);
  });
});

describe("anchor", () => {
  it("a real position wins over a custom stand-in (so birth dates still decide elder/younger)", () => {
    const a = withAnchor(data(), { position_person_id: "ram", position_parent_id: null, custom_anchor: { target_id: "hari", relation_type: "son" } });
    expect(a.anchorId).toBe("ram");
    const b = withAnchor(data(), { position_person_id: null, position_parent_id: null, custom_anchor: { target_id: "hari", relation_type: "son" } });
    expect(b.anchorId).not.toBe("ram");
  });
});
