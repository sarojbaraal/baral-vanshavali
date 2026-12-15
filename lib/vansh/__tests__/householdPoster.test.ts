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
    expect(P.svg).toContain("मिना बराल"); // sister, drawn alone
    expect(P.svg).not.toContain("विकास"); // her husband and
    expect(P.svg).not.toContain("अनिल पौडेल"); // her child stay out
    expect(P.svg).toContain("हजुरबुबा");
    expect(householdPosterSvg(g, "ram", { nm: (p) => p.name, screen: true }).ids).toEqual(P.ids);
    expect(P.h / P.w).toBeGreaterThanOrEqual(1.41);
  });
});
