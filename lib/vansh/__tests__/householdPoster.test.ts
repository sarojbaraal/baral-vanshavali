import { describe, expect, it } from "vitest";
import { family, person } from "./fixtures";
import { createGraph } from "../graph";
import { householdPosterSvg, posterRel } from "../householdPoster";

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

  it("slots: missing relatives become tappable places, and a missing branch above is marked broken", () => {
    const lone = createGraph([{ ...g.byId["ram"], id: "x", father_id: null, mother_id: null, spouse_id: null, name: "एक्लो" }] as never);
    const A = householdPosterSvg(lone, "x", { nm: (p) => p.name, screen: true, slots: true }).svg;
    ["father", "mother", "spouse", "kid", "x-sib", "x-gf", "x-gm"].forEach((k) => expect(A).toContain(`data-slot="${k}"`));
    expect(A).toContain("टुटेको हाँगा");
    const full = householdPosterSvg(g, "ram", { nm: (p) => p.name, screen: true, slots: true }).svg;
    expect(full).not.toContain('data-slot="father"');
    expect(full).toContain('data-slot="sib"');
    expect(householdPosterSvg(g, "ram", { nm: (p) => p.name, screen: true }).svg).not.toContain("data-slot");
  });
});

describe("poster: मावली side and many children", () => {
  const mk = (kids = 6) => {
    const ps = [
      person({ id: "gf", name: "गोपाल", gender: "M", spouse_id: "gm" }),
      person({ id: "gm", name: "लक्ष्मी", gender: "F", spouse_id: "gf" }),
      person({ id: "mgf", name: "रामप्रसाद", gender: "M", spouse_id: "mgm" }),
      person({ id: "mgm", name: "सावित्री", gender: "F", spouse_id: "mgf" }),
      person({ id: "f", name: "हरि", gender: "M", father_id: "gf", mother_id: "gm", spouse_id: "m" }),
      person({ id: "m", name: "गीता", gender: "F", father_id: "mgf", mother_id: "mgm", spouse_id: "f" }),
      person({ id: "me", name: "राम", gender: "M", father_id: "f", mother_id: "m", birth_bs: "2025-01-01" }),
      ...Array.from({ length: kids }, (_, i) => person({ id: "k" + i, name: "सन्तान" + i, father_id: "me", birth_bs: `${2050 + i}-01-01` })),
    ];
    return createGraph(ps);
  };
  it("shows both sets of grandparents, the mother's side called मावली", () => {
    const g = mk();
    const r = householdPosterSvg(g, "me", { nm: (p) => p.name });
    ["gf", "gm", "mgf", "mgm"].forEach((id) => expect(r.ids).toContain(id));
    expect(posterRel(g, "me").mgf).toBe("मावली हजुरबुबा");
    expect(posterRel(g, "me").gm).toBe("हजुरआमा");
  });
  it("wraps more than four children onto a second line (all still drawn, poster taller)", () => {
    const g = mk();
    const few = householdPosterSvg(mk(4), "me", { nm: (p) => p.name });
    const r = householdPosterSvg(g, "me", { nm: (p) => p.name });
    for (let i = 0; i < 6; i++) expect(r.ids).toContain("k" + i);
    expect(r.h).toBeGreaterThan(few.h);
  });
});
