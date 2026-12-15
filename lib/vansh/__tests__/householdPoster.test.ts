import { describe, expect, it } from "vitest";
import { family } from "./fixtures";
import { createGraph } from "../graph";
import { householdPosterSvg } from "../householdPoster";

describe("household poster", () => {
  const g = createGraph(family());
  const P = householdPosterSvg(g, "ram", { nm: (p) => p.name });
  it("draws the household only, on an A4-ratio page", () => {
    expect(P.svg).toContain("हरि बराल");
    expect(P.svg).toContain("बुबा");
    expect(P.svg).not.toContain("देव बराल");
    expect(P.svg).not.toContain("पूजा बराल");
    expect(P.svg).toContain("किरण बराल"); // own child
    expect(P.svg).toContain("अनिल पौडेल"); // sister's child
    expect(P.svg).toContain("भान्जा");
    expect(P.svg).toContain("हजुरबुबा");
    expect(P.h / P.w).toBeGreaterThanOrEqual(1.41);
  });
});
