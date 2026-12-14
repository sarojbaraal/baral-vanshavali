"use client";
// Zoomable map of Nepal for picking a place: drag to move, pinch / wheel / + − to zoom, tap to drop a pin. Zoomed in, every local level
// (नगर / गाउँपालिका) shows as a dot with its name — tap one to choose it. Works offline; no map tiles, nothing is sent anywhere.
import React, { useMemo, useRef, useState } from "react";
import { DISTRICT_PATH, NEPAL_PATH } from "@/lib/vansh/nepalGeo";
import { NEPAL_H, NEPAL_W, projX, projY, unprojX, unprojY } from "@/lib/vansh/geo";
import { PLACES, type Place } from "@/lib/vansh/places";

type VB = { x: number; y: number; w: number; h: number };
const FULL: VB = { x: 0, y: 0, w: NEPAL_W, h: NEPAL_H };

export function PlaceMapPicker({ pin, onPick, onLocal, start }: { pin?: { lat: number; lon: number } | null; onPick: (lat: number, lon: number) => void; onLocal?: (p: Place) => void; /** opening view (lat/lon centre and zoom) */ start?: { lat: number; lon: number; zoom: number } }) {
  const [vb, setVb] = useState<VB>(() => {
    if (!start) return FULL;
    const w = NEPAL_W / start.zoom, h = (w / NEPAL_W) * NEPAL_H;
    return { w, h, x: Math.max(0, Math.min(NEPAL_W - w, projX(start.lon) - w / 2)), y: Math.max(0, Math.min(NEPAL_H - h, projY(start.lat) - h / 2)) };
  });
  const svg = useRef<SVGSVGElement>(null);
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const drag = useRef<{ moved: boolean; start: { x: number; y: number }; vb: VB; dist?: number } | null>(null);
  const zoom = NEPAL_W / vb.w;
  const locals = useMemo(() => PLACES.filter((p) => p.level === "city" && p.pt), []);

  const toSvg = (cx: number, cy: number, v = vb) => {
    const r = svg.current!.getBoundingClientRect();
    return { x: v.x + ((cx - r.left) / r.width) * v.w, y: v.y + ((cy - r.top) / r.height) * v.h };
  };
  const clamp = (v: VB): VB => {
    const w = Math.min(NEPAL_W, Math.max(NEPAL_W / 14, v.w)), h = (w / NEPAL_W) * NEPAL_H;
    return { w, h, x: Math.min(NEPAL_W - w, Math.max(0, v.x)), y: Math.min(NEPAL_H - h, Math.max(0, v.y)) };
  };
  const zoomAt = (cx: number, cy: number, f: number) => {
    setVb((v) => {
      const p = svg.current ? toSvg(cx, cy, v) : { x: v.x + v.w / 2, y: v.y + v.h / 2 };
      const w = v.w / f, h = v.h / f;
      return clamp({ w, h, x: p.x - ((p.x - v.x) / v.w) * w, y: p.y - ((p.y - v.y) / v.h) * h });
    });
  };
  const centre = () => { const r = svg.current!.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  const down = (e: React.PointerEvent) => {
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    drag.current = { moved: false, start: { x: e.clientX, y: e.clientY }, vb };
  };
  const move = (e: React.PointerEvent) => {
    if (!pts.current.has(e.pointerId) || !drag.current) return;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const r = svg.current!.getBoundingClientRect();
    if (pts.current.size >= 2) {
      const [a, b] = [...pts.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (drag.current.dist) zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, d / drag.current.dist);
      drag.current.dist = d;
      drag.current.moved = true;
      return;
    }
    const dx = e.clientX - drag.current.start.x, dy = e.clientY - drag.current.start.y;
    if (!drag.current.moved && Math.hypot(dx, dy) < 6) return;
    drag.current.moved = true;
    const v0 = drag.current.vb;
    setVb(clamp({ ...v0, x: v0.x - (dx / r.width) * v0.w, y: v0.y - (dy / r.height) * v0.h }));
  };
  const up = (e: React.PointerEvent) => {
    const d = drag.current;
    pts.current.delete(e.pointerId);
    if (pts.current.size === 0) {
      if (d && !d.moved) {
        const p = toSvg(e.clientX, e.clientY);
        onPick(unprojY(p.y), unprojX(p.x));
      }
      drag.current = null;
    } else if (drag.current) drag.current.dist = undefined;
  };
  const onWheel = (e: React.WheelEvent) => zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 1.25 : 0.8);

  const showDots = zoom >= 3;
  const showNames = zoom >= 6;
  const k = 1 / zoom; // keep marks the same size on screen
  return (
    <div className="pmap">
      <svg ref={svg} viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} className="nmap pmap-svg" role="application" aria-label="नक्सा — थिचेर ठाउँ छान्नुहोस्, तान्दा सर्छ, दुई औँलाले जुम हुन्छ"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onWheel={onWheel} style={{ touchAction: "none" }}>
        <path d={NEPAL_PATH} fill="color-mix(in srgb, var(--cy, #313d24) 7%, transparent)" />
        {Object.entries(DISTRICT_PATH).map(([d, path]) => <path key={d} d={path} fill="none" stroke="var(--cy, #313d24)" strokeOpacity=".35" strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
        <path d={NEPAL_PATH} fill="none" stroke="var(--cy, #313d24)" strokeWidth="1.8" vectorEffect="non-scaling-stroke" strokeLinejoin="round" pointerEvents="none" />
        {showDots && locals.filter((p) => {
          const x = projX(p.pt!.lon), y = projY(p.pt!.lat);
          return x > vb.x - 10 && x < vb.x + vb.w + 10 && y > vb.y - 10 && y < vb.y + vb.h + 10;
        }).map((p) => (
          <g key={p.key} onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => { e.stopPropagation(); onLocal?.(p); }} style={{ cursor: "pointer" }}>
            <circle cx={projX(p.pt!.lon)} cy={projY(p.pt!.lat)} r={7 * k} fill="var(--mg, #c2762b)" fillOpacity=".75" stroke="#fff" strokeWidth={1.2 * k} />
            {showNames && <text x={projX(p.pt!.lon)} y={projY(p.pt!.lat) - 9 * k} textAnchor="middle" fontSize={12 * k} fontWeight="700" fill="currentColor" stroke="var(--solid, #fff)" strokeWidth={3 * k} paintOrder="stroke" pointerEvents="none">{p.name}</text>}
          </g>
        ))}
        {pin && <circle cx={projX(pin.lon)} cy={projY(pin.lat)} r={9 * k} fill="#d33" stroke="#fff" strokeWidth={2 * k} pointerEvents="none" />}
      </svg>
      <div className="pmap-btn">
        <button type="button" className="ghost" aria-label="जुम इन" onClick={() => { const [x, y] = centre(); zoomAt(x, y, 1.6); }}>＋</button>
        <button type="button" className="ghost" aria-label="जुम आउट" onClick={() => { const [x, y] = centre(); zoomAt(x, y, 0.625); }}>－</button>
        <button type="button" className="ghost" aria-label="पूरै नेपाल" onClick={() => setVb(FULL)}>⤢</button>
      </div>
      <small className="mut">{showDots ? "थोप्लो थिचेर नगर/गाउँपालिका छान्नुहोस्, वा नक्सामा कतै थिचेर बिन्दु राख्नुहोस्।" : "जुम गर्नुहोस् (＋ वा दुई औँला) — नगर/गाउँपालिकाका नाम देखिन्छन्।"}</small>
    </div>
  );
}
