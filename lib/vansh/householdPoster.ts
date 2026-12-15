// "एकाघर वंशवृक्ष" — a printable one-page poster of one household: grandparents, parents, the person with brothers and sisters,
// and their children. Round portraits in a colour per generation, name and kinship under each, thin grey connectors.
// Structure only is inspired by common family-tree posters; the drawing (shapes, colours, leaves) is our own.
import type { Graph } from "./graph";
import type { VPerson } from "./types";
import type { Stamp } from "./notice";
import { computeLayout, type Dims } from "./layout";

const DIMS: Dims = { cw: 132, ch: 150, gap: 22, hg: 26, vg: 64 };
const RING = ["#d4a63a", "#9bb56a", "#c08a5a", "#c58fc0", "#5d9fc9", "#8fb7a5", "#a57fc0", "#d38a6e"];
const PW = 1240;
const MIN_H = 1754; // A4 portrait at 150 dpi
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
const cut = (s: string, n: number) => (Array.from(s).length > n ? Array.from(s).slice(0, n - 1).join("") + "…" : s);
const F = 'font-family="Noto Sans Devanagari, sans-serif"';

/** one watercolour-like leaf spray, drawn from simple curves */
function leaves(x: number, y: number, rot: number, s: number, col: string): string {
  const leaf = (a: number, l: number) => `<path d="M0 0 C ${l * 0.3} ${-l * 0.32}, ${l * 0.75} ${-l * 0.3}, ${l} 0 C ${l * 0.75} ${l * 0.3}, ${l * 0.3} ${l * 0.32}, 0 0Z" transform="rotate(${a}) translate(28 0)" />`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="${col}" fill-opacity=".55"><path d="M0 0 C 90 -20 170 -10 250 30" stroke="${col}" stroke-opacity=".7" stroke-width="3" fill="none"/>${[
    [-35, 70], [30, 80], [-20, 90], [45, 70], [-50, 60], [20, 100],
  ].map(([a, l], i) => `<g transform="translate(${i * 38} ${i * 5})">${leaf(a, l)}</g>`).join("")}</g>`;
}

/** Who is on the poster: grandparents (father's parents), parents, the person with their spouse, brothers and sisters (with spouses),
 *  the person's children and the brothers' and sisters' children. Uncles, aunts, cousins and older ancestors are not drawn. */
export function posterFolk(g: Graph, id: string): Set<string> {
  const S = new Set<string>();
  const me = g.byId[id];
  if (!me) return S;
  const add = (p?: VPerson | null, sp = true) => {
    if (!p) return;
    S.add(p.id);
    if (sp) g.spousesOf(p).forEach((x) => S.add(x));
  };
  const at = (i?: string | null) => (i ? g.byId[i] : undefined);
  const father = at(me.father_id), mother = at(me.mother_id);
  add(me);
  add(father);
  add(mother);
  const gp = father ?? mother;
  if (gp) {
    add(at(gp.father_id));
    add(at(gp.mother_id));
  }
  const sibs = g.sibsOf(me);
  sibs.forEach((x) => add(x));
  [me, ...sibs].forEach((x) => g.kidsOf(x).forEach((k) => add(k, false)));
  return S;
}

const fitTitle = (t: string) => Math.max(40, Math.min(84, Math.floor(1000 / Math.max(1, Array.from(t).length * 0.62))));

/** short kinship words for each person on the poster, as seen from the person the poster is about */
export function posterRel(g: Graph, id: string, selfLabel = "म"): Record<string, string> {
  const me = g.byId[id];
  const R: Record<string, string> = {};
  if (!me) return R;
  const F = (p: VPerson) => p.gender === "F";
  R[me.id] = selfLabel;
  const at = (i?: string | null) => (i ? g.byId[i] : undefined);
  const father = at(me.father_id), mother = at(me.mother_id);
  if (father) R[father.id] = "बुबा";
  if (mother) R[mother.id] = "आमा";
  const gp = father ?? mother;
  [at(gp?.father_id), at(gp?.mother_id)].forEach((x) => x && (R[x.id] = F(x) ? "हजुरआमा" : "हजुरबुबा"));
  g.spousesOf(me).forEach((s) => g.byId[s] && (R[s] = F(g.byId[s]) ? "श्रीमती" : "श्रीमान"));
  const sibs = g.sibsOf(me);
  sibs.forEach((x) => {
    const older = me.birth_bs && x.birth_bs ? x.birth_bs < me.birth_bs : null;
    R[x.id] = F(x) ? (older === null ? "दिदीबहिनी" : older ? "दिदी" : "बहिनी") : older === null ? "दाजुभाइ" : older ? "दाजु" : "भाइ";
    g.spousesOf(x).forEach((s) => g.byId[s] && !R[s] && (R[s] = "जीवनसाथी"));
    g.kidsOf(x).forEach((k) => (R[k.id] = F(x) ? (F(k) ? "भान्जी" : "भान्जा") : F(k) ? "भतिजी" : "भतिजो"));
  });
  g.kidsOf(me).forEach((k) => (R[k.id] = F(k) ? "छोरी" : "छोरा"));
  return R;
}

export interface HouseholdPoster { svg: string; w: number; h: number; width: number; height: number; count: number; ids: string[] }

export function householdPosterSvg(
  g: Graph,
  meId: string,
  o: { nm: (p: VPerson) => string; photos?: Record<string, string>; rel?: Record<string, string>; stamp?: Stamp; title?: string }
): HouseholdPoster {
  const photos = o.photos || {};
  const L = computeLayout(g, new Set(), DIMS, posterFolk(g, meId));
  const top = 330;
  const avail = PW - 160;
  const sc = Math.min(1.25, avail / Math.max(L.W, 1));
  const bodyH = L.H * sc;
  const H = Math.max(MIN_H, Math.round(top + bodyH + 150));
  const ox = (PW - L.W * sc) / 2;
  const oy = top + Math.max(0, (H - top - 150 - bodyH) / 2.2);
  const card = (c: (typeof L.cards)[number], i: number) => {
    const p = c.p;
    const cx = c.x + DIMS.cw / 2, cy = c.y + 48, r = 44;
    const col = RING[c.d % RING.length];
    const ph = photos[p.id];
    const face = ph
      ? `<clipPath id="pc${i}"><circle cx="${cx}" cy="${cy}" r="${r - 3}"/></clipPath><image href="${ph}" x="${cx - r + 3}" y="${cy - r + 3}" width="${(r - 3) * 2}" height="${(r - 3) * 2}" preserveAspectRatio="xMidYMid slice" clip-path="url(#pc${i})"/>`
      : `<circle cx="${cx}" cy="${cy}" r="${r - 3}" fill="${col}" fill-opacity=".14"/><circle cx="${cx}" cy="${cy - 9}" r="13" fill="${col}" fill-opacity=".55"/><path d="M${cx - 24} ${cy + 33} Q${cx} ${cy + 4} ${cx + 24} ${cy + 33}Z" fill="${col}" fill-opacity=".55"/>`;
    const rl = rel[p.id];
    return `${face}<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="4"/>` +
      `<text x="${cx}" y="${c.y + 116}" text-anchor="middle" ${F} font-size="16" font-weight="700" fill="#4a4f55">${esc(cut(o.nm(p), 15))}</text>` +
      (rl ? `<text x="${cx}" y="${c.y + 137}" text-anchor="middle" ${F} font-size="12.5" fill="#7b8189">${esc(cut(rl, 18))}</text>` : "");
  };
  const lines = L.lines.map((l) => `<path d="${l.d}" fill="none" stroke="#8d9299" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
  const title = o.title || "वंशवृक्ष";
  const rel = o.rel ?? posterRel(g, meId);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${PW}" height="${H}" viewBox="0 0 ${PW} ${H}">
<defs><radialGradient id="hb1" cx="0" cy="0" r="1"><stop offset="0" stop-color="#bfe6e6"/><stop offset="1" stop-color="#bfe6e6" stop-opacity="0"/></radialGradient>
<linearGradient id="hbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1fafa"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>
<rect width="${PW}" height="${H}" fill="url(#hbg)"/>
<circle cx="0" cy="0" r="380" fill="url(#hb1)"/><circle cx="${PW}" cy="${H}" r="400" fill="url(#hb1)"/>
${leaves(-10, 40, 22, 1, "#5fb3b3")}${leaves(40, 150, 55, 0.8, "#7cc4c0")}${leaves(PW + 10, H - 40, 200, 1, "#5fb3b3")}${leaves(PW - 40, H - 170, 232, 0.8, "#7cc4c0")}
<text x="${PW / 2}" y="190" text-anchor="middle" ${F} font-size="${fitTitle(title)}" font-weight="800" fill="#5fb3b3">${esc(title)}</text>
<line x1="${PW / 2 - 90}" x2="${PW / 2 + 90}" y1="225" y2="225" stroke="#5fb3b3" stroke-width="4" stroke-linecap="round"/>
<g transform="translate(${ox.toFixed(1)} ${oy.toFixed(1)}) scale(${sc.toFixed(4)})">${lines}${L.cards.map(card).join("")}</g>
${o.stamp ? `<text x="${PW / 2}" y="${H - 46}" text-anchor="middle" ${F} font-size="14" fill="#8d9299">${esc(o.stamp.line)}</text>` : ""}
</svg>`;
  return { svg, w: PW, h: H, width: PW, height: H, count: L.cards.length, ids: L.cards.flatMap((c) => [c.p.id]) };
}
