// Semantic zoom of the family chart: what a card shows depends on the zoom (the % in the toolbar).
//   0–10 %   far     – a plain coloured tile per person (colour = generation): the shape of the whole family
//   10–40 %  name    – the name only
//   40–50 %  nophoto – everything on the card except the photo
//   50 %+    near    – the full card
export type Lod = "far" | "name" | "nophoto" | "near";

export const LOD_FAR = 0.1;
export const LOD_NAME = 0.4;
export const LOD_NOPHOTO = 0.5;

export const lodOf = (k: number): Lod => (k < LOD_FAR ? "far" : k < LOD_NAME ? "name" : k < LOD_NOPHOTO ? "nophoto" : "near");
