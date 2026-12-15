import { describe, expect, it } from "vitest";
import { family } from "./fixtures";
import { createGraph } from "../graph";
import { householdPosterSvg } from "../householdPoster";

describe("household poster", () => {
  const g = createGraph(family());
  const P = householdPosterSvg(g, "ram", { nm: (p) => p.name, rel: { hari: "बुबा" } });
  it("draws the household only, on an A4-ratio page", () => {
    expect(P.svg).toContain("हरि बराल");
    expect(P.svg).toContain("बुबा");
    expect(P.svg).not.toContain("देव बराल");
    expect(P.svg).not.toContain("पूजा बराल");
    expect(P.h / P.w).toBeGreaterThanOrEqual(1.41);
  });
});
