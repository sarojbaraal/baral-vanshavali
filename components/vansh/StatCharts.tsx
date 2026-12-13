"use client";
// Two small hand-drawn SVG charts for the family statistics: a line chart over time and a bubble map of Nepal.
// Everything is tappable (it hands back the people behind the dot), and no chart library is loaded.
import React from "react";
import { NEPAL_OUTLINE, type Place } from "@/lib/vansh/places";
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

export function NepalMap({ title, spots, onPick, note }: { title: string; spots: { place: Place; ids: string[] }[]; onPick: (t: string, l: string, ids: string[], total: number) => void; note?: string }) {
  const W = Math.round(px(88.3)), H = Math.round(py(26.3));
  const total = spots.reduce((a, s) => a + s.ids.length, 0) || 1;
  const max = Math.max(1, ...spots.map((s) => s.ids.length));
  const r = (n: number) => 6 + Math.sqrt(n / max) * 20;
  const outline = NEPAL_OUTLINE.map(([lo, la], i) => `${i ? "L" : "M"}${px(lo).toFixed(1)} ${py(la).toFixed(1)}`).join(" ") + " Z";
  const label = new Set(spots.slice(0, 6).map((s) => s.place.name));
  return (
    <div className="card ovc">
      <h3>{title}</h3>
      <svg viewBox={`0 0 ${W} ${H}`} className="nmap" role="img" aria-label={title}>
        <path d={outline} fill="color-mix(in srgb, var(--cy, #313d24) 9%, transparent)" stroke="var(--cy, #313d24)" strokeWidth="1.6" strokeLinejoin="round" />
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
      </svg>
      {note && <p className="mut">{note}</p>}
    </div>
  );
}

/** Bubble map of the world for people living abroad (Natural Earth outline); a bubble is a country. Tap → the people. */
export function WorldMap({ title, spots, onPick, note }: { title: string; spots: { place: Place; ids: string[] }[]; onPick: (t: string, l: string, ids: string[], total: number) => void; note?: string }) {
  const total = spots.reduce((a, s) => a + s.ids.length, 0) || 1;
  const max = Math.max(1, ...spots.map((s) => s.ids.length));
  const r = (n: number) => 2 + Math.sqrt(n / max) * 6;
  const [nx, ny] = worldXY(28.4, 84.1);
  const label = new Set(spots.slice(0, 6).map((s) => s.place.name));
  return (
    <div className="card ovc">
      <h3>{title}</h3>
      <svg viewBox={`0 0 ${WORLD_W} ${WORLD_H}`} className="wmap" style={{ overflow: "hidden" }} role="img" aria-label={title}>
        <path d={WORLD_PATH} fill="color-mix(in srgb, var(--cy, #313d24) 9%, transparent)" stroke="var(--cy, #313d24)" strokeWidth=".5" strokeLinejoin="round" />
        <circle cx={nx} cy={ny} r="1.8" fill="var(--cy, #313d24)"><title>नेपाल</title></circle>
        {[...spots].reverse().map((s) => {
          const [x, y] = worldXY(s.place.lat, s.place.lon);
          return (
            <g key={s.place.key} className="ovx" onClick={() => onPick(title, s.place.name, s.ids, total)}>
              <circle cx={x} cy={y} r={r(s.ids.length)} fill="var(--mg, #c2762b)" opacity=".62" stroke="var(--mg, #c2762b)" strokeWidth=".6"><title>{`${s.place.name}: ${np(s.ids.length)} जना`}</title></circle>
              {label.has(s.place.name) && <text x={x} y={y - r(s.ids.length) - 1.5} textAnchor="middle" fontSize="6" fontWeight="700" fill="currentColor" stroke="var(--solid, #fff)" strokeWidth="1.6" paintOrder="stroke">{s.place.name}</text>}
            </g>
          );
        })}
      </svg>
      {note && <p className="mut">{note}</p>}
    </div>
  );
}
