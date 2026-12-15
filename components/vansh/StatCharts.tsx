"use client";
// Two small hand-drawn SVG charts for the family statistics: a line chart over time and a bubble map of Nepal.
// Everything is tappable (it hands back the people behind the dot), and no chart library is loaded.
import React from "react";
import { ZoomSvg } from "./ZoomSvg";
import { heritageEdges, heritagePoint, inNepal, type Heritage, type Place } from "@/lib/vansh/places";
import { DISTRICT_PATH, NEPAL_PATH } from "@/lib/vansh/nepalGeo";
import { np } from "@/lib/vansh/text";
import { WORLD_H, WORLD_PATH, WORLD_W, worldXY } from "@/lib/vansh/worldMap";

export interface LinePoint { label: string; ids: string[] }
export interface LineSeries { name: string; color: string; points: LinePoint[] }

export function LineChart({ title, series, onPick, note }: { title: string; series: LineSeries[]; onPick: (t: string, l: string, ids: string[], total: number) => void; note?: string }) {
  const W = 640, H = 270, L = 40, R = 14, T = 16, B = 40;
  const n = Math.max(0, ...series.map((s) => s.points.length));
  const max = Math.max(1, ...series.flatMap((s) => s.points.map((p) => p.ids.length)));
  const top = max <= 4 ? 4 : Math.ceil(max / 5) * 5;
  const x = (i: number) => L + (n <= 1 ? (W - L - R) / 2 : (i * (W - L - R)) / (n - 1));
  const y = (v: number) => T + (1 - v / top) * (H - T - B);
  const every = Math.max(1, Math.ceil(n / 7));
  const labels = series[0]?.points ?? [];
  const total = (s: LineSeries) => s.points.reduce((a, p) => a + p.ids.length, 0);
  return (
    <div className="card ovc">
      <h3>{title}</h3>
      {series.length > 1 && (
        <ul className="ovl lg">{series.map((s) => <li key={s.name}><i style={{ background: s.color }} />{s.name}</li>)}</ul>
      )}
      <svg viewBox={`0 0 ${W} ${H}`} className="lchart" role="img" aria-label={title}>
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line x1={L} x2={W - R} y1={y(top * f)} y2={y(top * f)} stroke="var(--line)" />
            <text x={L - 6} y={y(top * f) + 4} textAnchor="end" fontSize="11" fill="var(--mut)">{np(Math.round(top * f))}</text>
          </g>
        ))}
        {labels.map((p, i) => i % every === 0 && (
          <text key={p.label} x={x(i)} y={H - B + 16} textAnchor="middle" fontSize="11" fill="var(--mut)">{p.label}</text>
        ))}
        {series.map((s) => {
          const d = s.points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.ids.length).toFixed(1)}`).join(" ");
          const area = s.points.length > 1 ? `${d} L${x(s.points.length - 1).toFixed(1)} ${y(0)} L${x(0).toFixed(1)} ${y(0)} Z` : "";
          return (
            <g key={s.name}>
              {series.length === 1 && area && <path d={area} fill={s.color} opacity=".12" />}
              <path d={d} fill="none" stroke={s.color} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
              {s.points.map((p, i) => (
                <g key={p.label} className="ovx" onClick={() => p.ids.length && onPick(title + " — " + s.name, p.label, p.ids, total(s) || 1)}>
                  <circle cx={x(i)} cy={y(p.ids.length)} r="15" fill="transparent" />
                  <circle cx={x(i)} cy={y(p.ids.length)} r="4.5" fill="var(--solid, #fff)" stroke={s.color} strokeWidth="2.4">
                    <title>{`${s.name} ${p.label}: ${np(p.ids.length)} जना`}</title>
                  </circle>
                </g>
              ))}
            </g>
          );
        })}
      </svg>
      {note && <p className="mut">{note}</p>}
    </div>
  );
}

const SC = 84, KX = 0.88, LON0 = 80, LAT1 = 30.5;
const px = (lon: number) => (lon - LON0) * KX * SC;
const py = (lat: number) => (LAT1 - lat) * SC;

/** a curved line from a to b, bowed upwards, as an SVG path */
const arcPath = (ax: number, ay: number, bx: number, by: number, bow = 0.22) => {
  const mx = (ax + bx) / 2, my = (ay + by) / 2, dx = bx - ax, dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (dy / len) * (dx >= 0 ? -1 : 1), ny = (-dx / len) * (dx >= 0 ? -1 : 1);
  return `M${ax.toFixed(1)} ${ay.toFixed(1)}Q${(mx + nx * len * bow).toFixed(1)} ${(my + ny * len * bow).toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
};
export interface MapArc { from: Place; to: Place; ids: string[] }

export function NepalMap({ title, spots, onPick, note, arcs }: { title: string; spots: { place: Place; ids: string[] }[]; onPick: (t: string, l: string, ids: string[], total: number) => void; note?: string; arcs?: MapArc[] }) {
  const W = Math.round(px(88.3)), H = Math.round(py(26.3));
  const total = spots.reduce((a, s) => a + s.ids.length, 0) || 1;
  const max = Math.max(1, ...spots.map((s) => s.ids.length));
  const r = (n: number) => 5 + Math.sqrt(n / max) * 16;
  const byDist = new Map(spots.map((s) => [s.place.name, s.ids.length]));
  const label = new Set(spots.slice(0, 6).map((s) => s.place.name));
  return (
    <div className="card ovc">
      <h3>{title}</h3>
      <ZoomSvg init={{ x: 0, y: 0, w: W, h: H }} bounds={{ x: 0, y: 0, w: W, h: H }} className="nmap" label={title}>
        <path d={NEPAL_PATH} fill="color-mix(in srgb, var(--cy, #313d24) 7%, transparent)" />
        {Object.entries(DISTRICT_PATH).map(([d, path]) => {
          const n = (byDist.get(d) || 0) / max;
          return <path key={d} d={path} fill={n ? `color-mix(in srgb, var(--mg, #c2762b) ${Math.round(14 + n * 46)}%, transparent)` : "none"} stroke="var(--cy, #313d24)" strokeOpacity=".28" strokeWidth=".6" strokeLinejoin="round" />;
        })}
        <path d={NEPAL_PATH} fill="none" stroke="var(--cy, #313d24)" strokeWidth="1.6" strokeLinejoin="round" />
        {arcs?.filter((a) => a.from.level !== "country" && a.to.level !== "country").map((a) => (
          <path key={a.from.key + a.to.key} d={arcPath(px(a.from.lon), py(a.from.lat), px(a.to.lon), py(a.to.lat))} fill="none" stroke="var(--mg, #c2762b)" strokeOpacity=".7" strokeWidth={1 + Math.min(4, a.ids.length / 2)} strokeLinecap="round" className="ovx" onClick={() => onPick("बसाइँसराइ", `${a.from.name} → ${a.to.name}`, a.ids, a.ids.length)}>
            <title>{`${a.from.name} → ${a.to.name}: ${np(a.ids.length)} जना`}</title>
          </path>
        ))}
        {[...spots].reverse().map((s) => (
          <g key={s.place.name} className="ovx" onClick={() => onPick(title, s.place.name, s.ids, total)}>
            <circle cx={px(s.place.lon)} cy={py(s.place.lat)} r={r(s.ids.length)} fill="var(--mg, #c2762b)" opacity=".62" stroke="var(--mg, #c2762b)" strokeWidth="1.4">
              <title>{`${s.place.name}: ${np(s.ids.length)} जना`}</title>
            </circle>
            {label.has(s.place.name) && (
              <text x={px(s.place.lon)} y={py(s.place.lat) - r(s.ids.length) - 4} textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor" stroke="var(--solid, #fff)" strokeWidth="3" paintOrder="stroke">{s.place.name}</text>
            )}
          </g>
        ))}
      </ZoomSvg>
      {note && <p className="mut">{note}</p>}
    </div>
  );
}

/** Bubble map of the world for people living abroad (Natural Earth outline); a bubble is a country. Tap → the people. */
export function WorldMap({ title, spots, onPick, note, arcs }: { title: string; spots: { place: Place; ids: string[] }[]; onPick: (t: string, l: string, ids: string[], total: number) => void; note?: string; arcs?: MapArc[] }) {
  const total = spots.reduce((a, s) => a + s.ids.length, 0) || 1;
  const max = Math.max(1, ...spots.map((s) => s.ids.length));
  const r = (n: number) => 2 + Math.sqrt(n / max) * 6;
  const [nx, ny] = worldXY(28.4, 84.1);
  const label = new Set(spots.slice(0, 6).map((s) => s.place.name));
  return (
    <div className="card ovc">
      <h3>{title}</h3>
      <ZoomSvg init={{ x: 0, y: 0, w: WORLD_W, h: WORLD_H }} bounds={{ x: 0, y: 0, w: WORLD_W, h: WORLD_H }} className="wmap" label={title}>
        <path d={WORLD_PATH} fill="color-mix(in srgb, var(--cy, #313d24) 9%, transparent)" stroke="var(--cy, #313d24)" strokeWidth=".5" strokeLinejoin="round" />
        <circle cx={nx} cy={ny} r="1.8" fill="var(--cy, #313d24)"><title>नेपाल</title></circle>
        {arcs?.filter((a) => a.to.level === "country").map((a) => {
          const [ax, ay] = worldXY(a.from.lat, a.from.lon), [bx, by] = worldXY(a.to.lat, a.to.lon);
          return (
            <path key={a.from.key + a.to.key} d={arcPath(ax, ay, bx, by, 0.3)} fill="none" stroke="var(--mg, #c2762b)" strokeOpacity=".65" strokeWidth={.6 + Math.min(2.5, a.ids.length / 3)} strokeLinecap="round" className="ovx" onClick={() => onPick("बसाइँसराइ", `${a.from.name} → ${a.to.name}`, a.ids, a.ids.length)}>
              <title>{`${a.from.name} → ${a.to.name}: ${np(a.ids.length)} जना`}</title>
            </path>
          );
        })}
        {[...spots].reverse().map((s) => {
          const [x, y] = worldXY(s.place.lat, s.place.lon);
          return (
            <g key={s.place.key} className="ovx" onClick={() => onPick(title, s.place.name, s.ids, total)}>
              <circle cx={x} cy={y} r={r(s.ids.length)} fill="var(--mg, #c2762b)" opacity=".62" stroke="var(--mg, #c2762b)" strokeWidth=".6"><title>{`${s.place.name}: ${np(s.ids.length)} जना`}</title></circle>
              {label.has(s.place.name) && <text x={x} y={y - r(s.ids.length) - 1.5} textAnchor="middle" fontSize="6" fontWeight="700" fill="currentColor" stroke="var(--solid, #fff)" strokeWidth="1.6" paintOrder="stroke">{s.place.name}</text>}
            </g>
          );
        })}
      </ZoomSvg>
      {note && <p className="mut">{note}</p>}
    </div>
  );
}

/** मूलथलो: the family's ancestral places as a tree of routes — one place can send several branches (सिन्धुली → धनकुटा, तेह्रथुम, तराई),
 *  every place is named on the map and every route has an arrowhead. `scope` "nepal" shows the places inside Nepal on the district map, "world" all of them. */
export function RouteMap({ title, items, scope, note, onPick }: { title: string; items: Heritage[]; scope: "nepal" | "world"; note?: string; onPick?: (h: Heritage) => void }) {
  const nep = scope === "nepal";
  const pts = items.map((h, i) => ({ h, i, pt: heritagePoint(h) })).filter((x): x is { h: Heritage; i: number; pt: { lat: number; lon: number } } => !!x.pt);
  let use = nep ? pts.filter((x) => inNepal(x.pt)) : pts;
  const W = nep ? Math.round(px(88.3)) : WORLD_W, H = nep ? Math.round(py(26.3)) : WORLD_H;
  const xy = (pt: { lat: number; lon: number }): [number, number] => (nep ? [px(pt.lon), py(pt.lat)] : worldXY(pt.lat, pt.lon));
  let edges = heritageEdges(items).map((e) => [e.from.id, e.to.id] as [string, string]);
  if (!nep) {
    // on the world map every place inside Nepal is one point, "नेपाल" (the district detail is on the Nepal map)
    const NP = "__np";
    const inside = new Set(use.filter((x) => inNepal(x.pt)).map((x) => x.h.id));
    if (inside.size) {
      const first = use.find((x) => inside.has(x.h.id))!;
      use = [...use.filter((x) => !inside.has(x.h.id)), { h: { ...first.h, id: NP, name: "नेपाल", key: null, lat: 28.4, lon: 84.1, era: null, note: null }, i: first.i, pt: { lat: 28.4, lon: 84.1 } }];
      const m = (id: string) => (inside.has(id) ? NP : id);
      const seenE = new Set<string>();
      edges = edges.map(([a, b]) => [m(a), m(b)] as [string, string]).filter(([a, b]) => a !== b && !seenE.has(a + ">" + b) && !!seenE.add(a + ">" + b));
    }
  }
  if (!use.length) return null;
  const pos = new Map(use.map((x) => [x.h.id, xy(x.pt)]));
  // on the Nepal map, a route that leaves (or enters) Nepal is drawn as an arrow toward the edge, named after the place outside
  const outPt = new Map(pts.map((x) => [x.h.id, x.pt]));
  const nameOf = new Map(items.map((h) => [h.id, h.name]));
  const crossing0 = nep ? edges.filter(([a, b]) => pos.has(a) !== pos.has(b) && outPt.has(pos.has(a) ? b : a)) : [];
  // every crossing arrow has a fixed tip, so the zoomed view can be made to include it and the name written beside it
  const crossing = crossing0.map(([a, b]) => {
    const leaving = pos.has(a);
    const inside = pos.get(leaving ? a : b)!;
    const far = xy(outPt.get(leaving ? b : a)!);
    const dx = far[0] - inside[0], dy = far[1] - inside[1], L = Math.hypot(dx, dy) || 1;
    const len = Math.min(L, W * 0.1);
    return { leaving, inside, tip: [inside[0] + (dx / L) * len, inside[1] + (dy / L) * len] as [number, number], dy, name: nameOf.get(leaving ? b : a) || "" };
  });
  edges = edges.filter(([a, b]) => pos.has(a) && pos.has(b));
  // zoom to where the places are: a handful of eastern districts on the whole-Nepal map would be unreadable
  const allPts = [...pos.values(), ...crossing.flatMap((c) => [c.tip, [c.tip[0] + (c.tip[0] > c.inside[0] ? 1 : -1) * Math.min(c.name.length * 7 + 60, 150), c.tip[1]] as [number, number]])];
  const xs = allPts.map((p) => p[0]), ys = allPts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  let vw = Math.max((x1 - x0) * 1.25, W * (nep ? 0.32 : 0.4), ((y1 - y0) * 1.7 * W) / H);
  vw = Math.min(vw, nep ? W * 1.5 : W);
  const vh = (vw * H) / W;
  // room around the map: an arrow that leaves Nepal and the name of the place it goes to are drawn outside the border
  const B = nep ? { x: -W * 0.2, y: -H * 0.15, w: W * 1.5, h: H * 1.3 } : { x: 0, y: 0, w: W, h: H };
  const vx = Math.max(B.x, Math.min(B.x + B.w - vw, (x0 + x1) / 2 - vw / 2)), vy = Math.max(B.y, Math.min(B.y + B.h - vh, (y0 + y1) / 2 - vh / 2));
  const k = vw / W;
  const rad = (nep ? 6 : 2.2) * Math.max(k, 0.3) * (k < 1 ? 1.6 : 1);
  const fs = (nep ? 11 : 4.4) * Math.max(k, 0.3) * (k < 1 ? 1.5 : 1);
  // siblings of one parent bend to alternating sides, so a fan of routes spreads out instead of lying on one line
  const seen = new Map<string, number>();
  const mid = `rm${nep ? "n" : "w"}`;
  // labels: right of the dot (left near the right edge); a label that would land on another is moved down
  const boxes: { x0: number; x1: number; y: number }[] = [];
  const labels = use.map((x) => {
    const [cx, cy] = pos.get(x.h.id)!;
    const w = x.h.name.length * fs * 0.62;
    const left = cx + rad + 3 + w > vx + vw - 2;
    const x0 = left ? cx - rad - 3 - w : cx + rad + 3;
    let y = cy + fs * 0.35;
    for (let t = 0; t < 8; t++) {
      if (!boxes.some((b) => b.x0 < x0 + w && b.x1 > x0 && Math.abs(b.y - y) < fs * 1.05)) break;
      y += fs * 1.05;
    }
    boxes.push({ x0, x1: x0 + w, y });
    return { x, left, lx: left ? cx - rad - 3 : cx + rad + 3, ly: y };
  });
  return (
    <div className="card ovc">
      <h3>{title}</h3>
      <ZoomSvg key={`${vx.toFixed(0)}-${vy.toFixed(0)}-${vw.toFixed(0)}-${items.length}`} init={{ x: vx, y: vy, w: vw, h: vh }} bounds={B} className={nep ? "nmap" : "wmap"} label={title}>
        <defs>
          <marker id={mid} viewBox="0 0 10 10" refX="8" refY="5" markerWidth={nep ? 6 : 5} markerHeight={nep ? 6 : 5} orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--mg, #c2762b)" />
          </marker>
        </defs>
        {nep ? (
          <>
            <path d={NEPAL_PATH} fill="color-mix(in srgb, var(--cy, #313d24) 7%, transparent)" />
            {Object.values(DISTRICT_PATH).map((d, i) => <path key={i} d={d} fill="none" stroke="var(--cy, #313d24)" strokeOpacity=".28" strokeWidth=".6" />)}
            <path d={NEPAL_PATH} fill="none" stroke="var(--cy, #313d24)" strokeWidth="1.6" strokeLinejoin="round" />
          </>
        ) : (
          <path d={WORLD_PATH} fill="color-mix(in srgb, var(--cy, #313d24) 9%, transparent)" stroke="var(--cy, #313d24)" strokeWidth=".5" strokeLinejoin="round" />
        )}
        {edges.map(([fa, ta]) => {
          const a = pos.get(fa)!, b = pos.get(ta)!;
          const n = seen.get(fa) ?? 0;
          seen.set(fa, n + 1);
          const bow = (nep ? 0.16 : 0.22) * (n % 2 ? -1 : 1) * (1 + Math.floor(n / 2) * 0.55);
          const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
          const bx = b[0] - (dx / L) * (rad + 1), by = b[1] - (dy / L) * (rad + 1);
          return <path key={ta} d={arcPath(a[0], a[1], bx, by, bow)} fill="none" stroke="var(--mg, #c2762b)" strokeWidth={(nep ? 1.8 : 0.8) * Math.max(k, 0.4)} strokeLinecap="round" markerEnd={`url(#${mid})`} />;
        })}
        {crossing.map((c, i) => (
          <g key={"x" + i}>
            <path d={c.leaving ? arcPath(c.inside[0], c.inside[1], c.tip[0], c.tip[1], 0.1) : arcPath(c.tip[0], c.tip[1], c.inside[0], c.inside[1], 0.1)} fill="none" stroke="var(--mg, #c2762b)" strokeWidth={1.8 * Math.max(k, 0.4)} strokeDasharray={`${5 * Math.max(k, 0.4)} ${3 * Math.max(k, 0.4)}`} markerEnd={`url(#${mid})`} />
            <text x={c.tip[0] + (c.tip[0] > c.inside[0] ? 1 : -1) * fs * 0.5} y={c.tip[1] + fs * 0.35} textAnchor={c.tip[0] > c.inside[0] ? "start" : "end"} fontSize={fs} fontWeight="700" fill="var(--ink, #1d2417)" stroke="var(--solid, #fff)" strokeWidth={3 * Math.max(k, 0.4)} paintOrder="stroke">{`${c.leaving ? "➜ " : "← "}${c.name}`}</text>
          </g>
        ))}
        {use.map((x) => {
          const [cx, cy] = pos.get(x.h.id)!;
          return (
            <g key={x.h.id} className="ovx" onClick={() => onPick?.(x.h)}>
              <circle cx={cx} cy={cy} r={rad} fill="var(--mg, #c2762b)" stroke="#fff" strokeWidth={(nep ? 1.4 : .6) * Math.max(k, 0.4)}><title>{`${x.h.name}${x.h.era ? ` · ${x.h.era}` : ""}`}</title></circle>
            </g>
          );
        })}
        {labels.map(({ x, left, lx, ly }) => (
          <text key={x.h.id} x={lx} y={ly} textAnchor={left ? "end" : "start"} fontSize={fs} fontWeight="700" fill="var(--ink, #1d2417)" stroke="var(--solid, #fff)" strokeWidth={(nep ? 3 : 1.2) * Math.max(k, 0.4)} paintOrder="stroke" strokeLinejoin="round" pointerEvents="none">{x.h.name}</text>
        ))}
      </ZoomSvg>
      {note && <p className="mut">{note}</p>}
    </div>
  );
}
