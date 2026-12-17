// "एकाघर वंशवृक्ष" — one household drawn as a real tree, royal style (cream paper, gold frames, ♥ seal on each couple).
// Rows: grandparents → parents → the person, brothers and sisters → their children and the brothers' children (nephews, nieces).
// Every branch leaves from the ♥ seal of the couple (never from one card) and joins its children with one bus line.
// Daughters of the house are drawn alone (no husband, no children); the person's own spouse and children always are.
import type { Graph } from "./graph";
import type { VPerson } from "./types";
import { np, yr } from "./text";
import type { Stamp } from "./notice";

const CW = 150; // slot of one person (frame 116 wide)
const FW = 116, FH = 136;
const CH = 190; // frame + name band + kinship word
const GAPC = 64; // between the two people of a couple (the seal sits here)
const SP = 56; // between units
const PITCH = 300;
const MAXK = 4; // children per line; the rest wrap onto the next line under a side spine
const GOLD = "#b8892f", GOLD2 = "#e6cf8f", INK = "#2f3b25", PAPER = "#fbf5e6", LINE = "#c9a24a", SELF = "#c4552f", BRONZE = "#8a6d3b";
const F = 'font-family="Noto Sans Devanagari, sans-serif"';
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
const cut = (s: string, n: number) => (Array.from(s).length > n ? Array.from(s).slice(0, n - 1).join("") + "…" : s);

/** an empty place on the chart: tapping it adds (or links) that relative. `off`: the branch above is missing, so it cannot be filled yet. */
export interface Slot { slot: string; label: string; off?: boolean }
type Item = VPerson | Slot;
const isSlot = (x: Item): x is Slot => "slot" in x;

interface Unit {
  people: Item[];
  /** index of the person who is the child of the row above (where the incoming line lands) */
  blood: number;
  kids: Item[];
  /** left edge and width, set while laying out */
  x: number;
  w: number;
}
const unitW = (n: number) => n * CW + (n - 1) * GAPC;
const cx = (u: Unit, i: number) => u.x + i * (CW + GAPC) + CW / 2;
const anchor = (u: Unit) => u.x + u.w / 2;

export interface HouseholdPoster { svg: string; w: number; h: number; width: number; height: number; count: number; ids: string[] }

/** short kinship words for each person, as seen from the person the poster is about */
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
  [at(father?.father_id), at(father?.mother_id)].forEach((x) => x && (R[x.id] = F(x) ? "हजुरआमा" : "हजुरबुबा"));
  [at(mother?.father_id), at(mother?.mother_id)].forEach((x) => x && (R[x.id] = F(x) ? "मावली हजुरआमा" : "मावली हजुरबुबा"));
  g.spousesOf(me).forEach((s) => g.byId[s] && (R[s] = F(g.byId[s]) ? "श्रीमती" : "श्रीमान"));
  g.sibsOf(me).forEach((x) => {
    const older = me.birth_bs && x.birth_bs ? x.birth_bs < me.birth_bs : null;
    R[x.id] = F(x) ? (older === null ? "दिदीबहिनी" : older ? "दिदी" : "बहिनी") : older === null ? "दाजुभाइ" : older ? "दाजु" : "भाइ";
    g.spousesOf(x).forEach((s) => g.byId[s] && !R[s] && (R[s] = "जीवनसाथी"));
    g.kidsOf(x).forEach((k) => (R[k.id] = F(k) ? "भतिजी" : "भतिजो"));
  });
  g.kidsOf(me).forEach((k) => (R[k.id] = F(k) ? "छोरी" : "छोरा"));
  return R;
}

const fitTitle = (t: string) => Math.max(34, Math.min(52, Math.floor(560 / Math.max(1, Array.from(t).length * 0.6))));

export function householdPosterSvg(
  g: Graph,
  meId: string,
  o: { nm: (p: VPerson) => string; photos?: Record<string, string>; rel?: Record<string, string>; stamp?: Stamp; title?: string; /** on-screen: no page, title or stamp */ screen?: boolean; /** draw "+ थप्नुहोस्" places for missing relatives */ slots?: boolean }
): HouseholdPoster {
  const me = g.byId[meId];
  const photos = o.photos || {};
  const rel = o.rel ?? posterRel(g, meId);
  const at = (i?: string | null) => (i ? g.byId[i] : undefined);
  const spousesOf = (p: VPerson) => g.spousesOf(p).map((i) => g.byId[i]).filter(Boolean) as VPerson[];
  const empty = (): HouseholdPoster => ({ svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" width="10" height="10"/>`, w: 10, h: 10, width: 10, height: 10, count: 0, ids: [] });
  if (!me) return empty();

  // ---- who goes in which row ----
  const sl = !!o.slots;
  const slot = (k: string, label: string, off = false): Slot => ({ slot: k, label, off });
  const father = at(me.father_id), mother = at(me.mother_id);
  const par = father ?? mother;
  // father's parents (left) and mother's parents (right, मावली); with nobody above, one pair of "broken branch" places
  const pair = (p: VPerson | undefined, kf: string, km: string, lf: string, lm: string): Item[] =>
    [at(p?.father_id) ?? (sl && p ? slot(kf, lf) : null), at(p?.mother_id) ?? (sl && p ? slot(km, lm) : null)].filter((x): x is Item => !!x);
  const gpP: Item[] = pair(father, "gf", "gm", "हजुरबुबा", "हजुरआमा");
  const gpM: Item[] = pair(mother, "mgf", "mgm", "मावली हजुरबुबा", "मावली हजुरआमा");
  const gpNone: Item[] = !par && sl ? [slot("gf", "हजुरबुबा", true), slot("gm", "हजुरआमा", true)] : [];
  const parU: Item[] = [father ?? (sl ? slot("father", "बुबा") : null), mother ?? (sl ? slot("mother", "आमा") : null)].filter((x): x is Item => !!x);
  const unitOf = (p: VPerson, sps: VPerson[], kids: Item[], extra: Item[] = []): Unit => {
    const left = p.gender === "F" && sps.length > 0;
    return { people: left ? [sps[0], p, ...sps.slice(1)] : [p, ...sps, ...extra], blood: left ? 1 : 0, kids, x: 0, w: 0 };
  };
  const sibs = g.sibsOf(me).slice().sort(g.byBirth);
  const kidsOf = (p: VPerson): Item[] => g.kidsOf(p).slice().sort(g.byBirth);
  const row3: Unit[] = [me, ...sibs]
    .sort(g.byBirth)
    .map((p) => {
      if (p.id === me.id) {
        const sps = spousesOf(p);
        const k = kidsOf(p);
        return unitOf(p, sps, k.length || !sl ? k : [slot("kid", "छोराछोरी")], !sps.length && sl && p.is_living !== false ? [slot("spouse", "पति/पत्नी")] : []);
      }
      return p.gender === "F" ? unitOf(p, [], []) : unitOf(p, spousesOf(p), kidsOf(p));
    });
  if (sl) row3.push({ people: [slot("sib", "दाजुभाइ-बहिनी", !par)], blood: 0, kids: [], x: 0, w: 0 });
  const bi = par ? parU.findIndex((x) => !isSlot(x) && x.id === par.id) : 0;
  const row2: Unit | null = parU.length ? { people: parU, blood: Math.max(0, bi), kids: [], x: 0, w: 0 } : null;
  // grandparent couples: [unit, index in row 2 of the parent it hangs over]
  const fIdx = father ? parU.findIndex((x) => !isSlot(x) && x.id === father.id) : -1;
  const mIdx = mother ? parU.findIndex((x) => !isSlot(x) && x.id === mother.id) : -1;
  const mkG = (people: Item[]): Unit => ({ people, blood: 0, kids: [], x: 0, w: unitW(people.length) });
  const gps: { u: Unit; to: number }[] = [
    ...(gpP.length ? [{ u: mkG(gpP), to: fIdx }] : []),
    ...(gpM.length ? [{ u: mkG(gpM), to: mIdx }] : []),
    ...(gpNone.length ? [{ u: mkG(gpNone), to: 0 }] : []),
  ];
  const row1 = gps.length > 0;
  if (row2) row2.w = unitW(row2.people.length);

  // ---- horizontal layout: row 3 centred on 0, children under their parent, pushed apart when they would touch ----
  let x0 = 0;
  row3.forEach((u) => {
    u.w = unitW(u.people.length);
    u.x = x0;
    x0 += u.w + SP;
  });
  const span3 = x0 - SP;
  row3.forEach((u) => (u.x -= span3 / 2));
  const kidGroups = row3.filter((u) => u.kids.length).map((u) => ({ u, x: 0, w: unitW(Math.min(u.kids.length, MAXK)) }));
  let edge = -Infinity;
  kidGroups.forEach((k) => {
    k.x = Math.max(anchor(k.u) - k.w / 2, edge === -Infinity ? -Infinity : edge + SP);
    edge = k.x + k.w;
  });
  // keep the bus above them centred on the parent: shift groups left together when the last one was pushed right
  const over = kidGroups.length ? kidGroups.reduce((a, k) => a + (k.x + k.w / 2 - anchor(k.u)), 0) / kidGroups.length : 0;
  kidGroups.forEach((k) => (k.x -= over));
  // the blood-line of row 3 lands under the parents; they sit above the middle of the row
  const mid3 = (Math.min(...row3.map((u) => cx(u, u.blood))) + Math.max(...row3.map((u) => cx(u, u.blood)))) / 2;
  if (row2) row2.x = mid3 - row2.w / 2;
  // one grandparent couple sits straight above its child; two (father's and mother's side) sit side by side, centred over the parents
  if (row2 && gps.length === 1) gps[0].u.x = (gps[0].to >= 0 ? cx(row2, gps[0].to) : mid3) - gps[0].u.w / 2;
  else if (row2 && gps.length === 2) {
    const tot = gps[0].u.w + SP + gps[1].u.w;
    gps[0].u.x = (cx(row2, 0) + cx(row2, 1)) / 2 - tot / 2;
    gps[1].u.x = gps[0].u.x + gps[0].u.w + SP;
  }
  const spine = (k: { u: Unit; x: number }) => (k.u.kids.length > MAXK ? 24 : 0);

  const lo = Math.min(...[row2, ...gps.map((g2) => g2.u), ...row3].filter((u): u is Unit => !!u).map((u) => u.x), ...kidGroups.map((k) => k.x - spine(k)));
  const hi = Math.max(...[row2, ...gps.map((g2) => g2.u), ...row3].filter((u): u is Unit => !!u).map((u) => u.x + u.w), ...kidGroups.map((k) => k.x + k.w));
  const W = hi - lo;

  // ---- rows ----
  const y1 = 0, y2 = row1 ? PITCH : 0, y3 = row2 ? y2 + PITCH : row1 ? PITCH : 0, y4 = y3 + PITCH;
  const kidRows = Math.max(1, ...kidGroups.map((k) => Math.ceil(k.u.kids.length / MAXK)));
  const ids: string[] = [];
  let body = "";
  const line = (d: string) => `<path d="${d}" fill="none" stroke="${LINE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const heart = (x: number, y: number) => `<g transform="translate(${x} ${y})"><circle r="17" fill="${PAPER}" stroke="${GOLD}" stroke-width="3"/><path d="M0 8 C-14 -2 -8 -13 0 -6 C8 -13 14 -2 0 8Z" fill="#b5483a"/></g>`;
  const slotCard = (sk: Slot, x: number, y: number) => {
    const fx = x + (CW - FW) / 2, mx = x + CW / 2;
    const c = sk.off ? "#b9b2a0" : GOLD;
    return `<g data-slot="${sk.off ? "x-" : ""}${sk.slot}" style="cursor:pointer"><rect x="${fx}" y="${y}" width="${FW}" height="${FH}" rx="10" fill="${sk.off ? "#f3efe3" : "#fffaf0"}" stroke="${c}" stroke-width="3.5" stroke-dasharray="9 7"/>` +
      `<circle cx="${mx}" cy="${y + 52}" r="23" fill="none" stroke="${c}" stroke-width="3"/><path d="M${mx - 11} ${y + 52}H${mx + 11}M${mx} ${y + 41}V${y + 63}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>` +
      `<text x="${mx}" y="${y + 102}" text-anchor="middle" ${F} font-size="15" font-weight="700" fill="${sk.off ? "#a79f8a" : "#7a5a1c"}">${sk.off ? "टुटेको हाँगा" : "थप्नुहोस्"}</text>` +
      `<text x="${mx}" y="${y + FH + 30}" text-anchor="middle" ${F} font-size="15" font-weight="700" fill="${sk.off ? "#a79f8a" : "#7a5a1c"}">${esc(cut(sk.label, 16))}</text></g>`;
  };
  const card = (it: Item, x: number, y: number) => {
    if (isSlot(it)) return slotCard(it, x, y);
    const p = it;
    ids.push(p.id);
    const self = p.id === me.id;
    const col = self ? SELF : p.is_living === false ? BRONZE : GOLD;
    const fx = x + (CW - FW) / 2, mx = x + CW / 2;
    const ph = photos[p.id];
    const face = ph
      ? `<clipPath id="c${ids.length}"><rect x="${fx}" y="${y}" width="${FW}" height="${FH}" rx="10"/></clipPath><image href="${ph}" x="${fx}" y="${y}" width="${FW}" height="${FH}" preserveAspectRatio="xMidYMid slice" clip-path="url(#c${ids.length})"/>`
      : `<circle cx="${mx}" cy="${y + 52}" r="22" fill="${col}" fill-opacity=".45"/><path d="M${mx - 44} ${y + FH - 4} Q${mx} ${y + 62} ${mx + 44} ${y + FH - 4}Z" fill="${col}" fill-opacity=".45"/>`;
    const name = o.nm(p);
    const by = yr(p.birth_bs), dy = yr(p.death_bs);
    const r = [rel[p.id], by ? `${np(by)}${p.is_living === false ? `–${dy ? np(dy) : "…"}` : ""}` : p.is_living === false ? "दिवंगत" : ""].filter(Boolean).join(" · ");
    return `<rect x="${fx - 6}" y="${y - 6}" width="${FW + 12}" height="${FH + 12}" rx="14" fill="none" stroke="${GOLD2}" stroke-width="2"/>` +
      `<rect x="${fx}" y="${y}" width="${FW}" height="${FH}" rx="10" fill="#f3ead2" filter="url(#sh)"/>${face}<rect x="${fx}" y="${y}" width="${FW}" height="${FH}" rx="10" fill="none" stroke="${col}" stroke-width="${self ? 6 : 5}"/>` +
      `<rect x="${fx - 4}" y="${y + FH - 10}" width="${FW + 8}" height="30" rx="7" fill="${INK}"/>` +
      `<text x="${mx}" y="${y + FH + 11}" text-anchor="middle" ${F} font-size="${Array.from(name).length > 11 ? 14.5 : 17}" font-weight="700" fill="#fbf1d2">${esc(cut(name, 15))}</text>` +
      (r ? `<text x="${mx}" y="${y + FH + 42}" text-anchor="middle" ${F} font-size="14" fill="#7a5a1c">${esc(cut(r, 20))}</text>` : "");
  };
  const drawUnit = (u: Unit, y: number) => {
    u.people.forEach((p, i) => (body += card(p, u.x + i * (CW + GAPC), y)));
    for (let i = 1; i < u.people.length; i++) {
      const hx = u.x + i * (CW + GAPC) - GAPC / 2;
      body += line(`M${hx - GAPC / 2 + 24} ${y + 68}H${hx + GAPC / 2 - 24}`) + heart(hx, y + 68);
    }
  };
  /** where a branch leaves the unit: from the ♥ seal for a couple, under the name for one person */
  const out = (u: Unit, y: number) => (u.people.length > 1 ? { x: u.x + CW + GAPC / 2, y: y + 68 + 17 } : { x: u.x + CW / 2, y: y + CH });
  /** one bus from a parent point down to children at `ty` */
  const bus = (from: { x: number; y: number }, xs: number[], ty: number, by: number) => {
    const lo2 = Math.min(from.x, ...xs), hi2 = Math.max(from.x, ...xs);
    let d = `M${from.x} ${from.y}V${by}`;
    if (hi2 > lo2) d += `M${lo2} ${by}H${hi2}`;
    xs.forEach((x) => (d += `M${x} ${by}V${ty}`));
    return line(d);
  };
  gps.forEach((g2) => drawUnit(g2.u, y1));
  if (row2) drawUnit(row2, y2);
  row3.forEach((u) => drawUnit(u, y3));
  // children: up to MAXK per line, each line centred under the parent; further lines hang from a spine on the left
  const kidLine = (k: (typeof kidGroups)[number], r: number) => {
    const chunk = k.u.kids.slice(r * MAXK, (r + 1) * MAXK);
    const x0c = k.x + (k.w - unitW(chunk.length)) / 2;
    return { chunk, xs: chunk.map((_, i) => x0c + i * (CW + GAPC) + CW / 2), x0c, y: y4 + r * PITCH };
  };
  kidGroups.forEach((k) => {
    for (let r = 0; r * MAXK < k.u.kids.length; r++) {
      const L = kidLine(k, r);
      L.chunk.forEach((p, i) => (body += card(p, L.x0c + i * (CW + GAPC), L.y)));
    }
  });
  const real = (u: Unit | null) => !!u && u.people.some((x) => !isSlot(x));
  gps.forEach((g2) => {
    if (!row2 || g2.to < 0 || !real(g2.u)) return;
    body += bus(out(g2.u, y1), [cx(row2, g2.to)], y2 - 8, y1 + CH + 55);
  });
  if (row2 && real(row2)) body += bus(out(row2, y2), row3.map((u) => cx(u, u.blood)), y3 - 8, y2 + CH + 55);
  kidGroups.forEach((k) => {
    if (!real(k.u)) return;
    const first = kidLine(k, 0);
    body += bus(out(k.u, y3), first.xs, y4 - 8, y3 + CH + 55);
    const rows = Math.ceil(k.u.kids.length / MAXK);
    if (rows > 1) {
      const sx = k.x - 24, by0 = y3 + CH + 55;
      let d = `M${sx} ${by0}H${Math.min(first.xs[0], out(k.u, y3).x)}`;
      for (let r = 1; r < rows; r++) {
        const L = kidLine(k, r), ty = L.y - 8, byr = ty - 47;
        d += `M${sx} ${by0}V${byr}H${L.xs[L.xs.length - 1]}`;
        L.xs.forEach((x) => (d += `M${x} ${byr}V${ty}`));
      }
      body += line(d);
    }
  });

  const hasKids = kidGroups.length > 0;
  const bodyH = (hasKids ? y4 + (kidRows - 1) * PITCH : y3) + CH + 20;

  // ---- the page ----
  if (o.screen) {
    const m = 30;
    const Wd = Math.round(W + m * 2), Hd = Math.round(bodyH + m * 2);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Wd} ${Hd}" width="${Wd}" height="${Hd}"><defs><filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#8a6d3b" flood-opacity=".28"/></filter></defs><rect width="${Wd}" height="${Hd}" rx="18" fill="${PAPER}"/><rect x="8" y="8" width="${Wd - 16}" height="${Hd - 16}" rx="14" fill="none" stroke="${GOLD2}" stroke-width="3"/><g transform="translate(${m - lo} ${m + 8})">${body}</g></svg>`;
    return { svg, w: Wd, h: Hd, width: Wd, height: Hd, count: ids.length, ids };
  }
  const PW = 1240;
  const top = 270;
  const sc = Math.min(1.1, (PW - 220) / Math.max(W, 1));
  const H = Math.max(1754, Math.round(top + bodyH * sc + 170));
  const oy = top + Math.max(0, (H - top - 170 - bodyH * sc) / 2.5);
  const ox = PW / 2 - ((lo + hi) / 2) * sc;
  const title = o.title || "वंशवृक्ष";
  const orn = [[60, 60, 1, 1], [PW - 60, 60, -1, 1], [60, H - 60, 1, -1], [PW - 60, H - 60, -1, -1]]
    .map(([x, y, a, b]) => `<path d="M${x} ${y + b * 70}Q${x} ${y} ${x + a * 70} ${y}" fill="none" stroke="${GOLD}" stroke-width="4"/><circle cx="${x + a * 14}" cy="${y + b * 14}" r="6" fill="${GOLD}"/>`)
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PW} ${H}" width="${PW}" height="${H}">
<defs><filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#8a6d3b" flood-opacity=".28"/></filter></defs>
<rect width="${PW}" height="${H}" fill="${PAPER}"/>
<rect x="22" y="22" width="${PW - 44}" height="${H - 44}" rx="22" fill="none" stroke="${GOLD}" stroke-width="5"/><rect x="40" y="40" width="${PW - 80}" height="${H - 80}" rx="14" fill="none" stroke="${GOLD2}" stroke-width="2"/>${orn}
<rect x="${PW / 2 - 330}" y="90" width="660" height="92" rx="16" fill="${INK}"/>
<text x="${PW / 2}" y="${90 + 46 + fitTitle(title) * 0.35}" text-anchor="middle" ${F} font-size="${fitTitle(title)}" font-weight="800" fill="#f6e2a4">${esc(title)}</text>
<text x="${PW / 2}" y="222" text-anchor="middle" ${F} font-size="20" fill="#7a5a1c">हजुरबुबा-हजुरआमादेखि भतिजा-भतिजीसम्म · एकाघर</text>
<g transform="translate(${ox.toFixed(1)} ${oy.toFixed(1)}) scale(${sc.toFixed(4)})">${body}</g>
${o.stamp ? `<text x="${PW / 2}" y="${H - 62}" text-anchor="middle" ${F} font-size="15" fill="#9a8a62">${esc(o.stamp.line)}</text>` : ""}
</svg>`;
  return { svg, w: PW, h: H, width: PW, height: H, count: ids.length, ids };
}
