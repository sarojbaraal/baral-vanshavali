"use client";
// Small overview of the whole tree in the corner of the chart: every card as a dot, the part on screen as a frame.
// Tap or drag on it to move the chart there. It hides itself while the whole tree already fits on screen.
import React, { useEffect, useRef, useState } from "react";
import type { Layout } from "@/lib/vansh/layout";

interface View { x: number; y: number; k: number }
const MAXW = 200, MAXH = 112; // drawing space of the box (CSS sets the real size, smaller on phones); the drawing is centred in it
const STRETCH = 10; // a very wide tree is stretched up to this much along its short side, so the generations stay visible
const LENS_CARDS = 5.5, LENS_ASPECT = 1.05; // the magnifier is a real piece of the chart, about 5.5 cards across (≈30 % size on a desktop), centred exactly where the finger is: no snapping, so it glides

export default function MiniMap({ layout, cardH, view, size, centerAt, register }: {
  layout: Layout;
  cardH: number;
  view: () => View;
  size: () => { w: number; h: number };
  centerAt: (lx: number, ly: number) => void;
  register: (update: (() => void) | null) => void;
}) {
  const { W, H, cards, dims, cardPos } = layout;
  const s = Math.min(MAXW / W, MAXH / H);
  const sx = Math.min(MAXW / W, s * STRETCH), sy = Math.min(MAXH / H, s * STRETCH);
  const ox = (MAXW - W * sx) / 2, oy = (MAXH - H * sy) / 2;
  const vbx = -ox / sx, vby = -oy / sy, vbw = MAXW / sx, vbh = MAXH / sy;
  const box = useRef<SVGSVGElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const frame = useRef<SVGRectElement>(null);
  const down = useRef(false);
  const pend = useRef<{ x: number; y: number } | null>(null);
  const raf = useRef(0);
  const [lens, setLens] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const update = () => {
      const f = frame.current, el = wrap.current;
      if (!f || !el) return;
      const v = view(), c = size();
      const x = -v.x / v.k, y = -v.y / v.k, w = c.w / v.k, h = c.h / v.k;
      f.setAttribute("x", String(x));
      f.setAttribute("y", String(y));
      f.setAttribute("width", String(w));
      f.setAttribute("height", String(h));
      // everything already in view → nothing to navigate
      el.hidden = x <= 2 && y <= 2 && x + w >= W - 2 && y + h >= H - 2;
    };
    register(update);
    update();
    return () => register(null);
  }, [layout, view, size, register, W, H]);

  if (cards.length < 12 || !isFinite(s)) return null;
  const go = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = (box.current ?? e.currentTarget).getBoundingClientRect();
    const x = Math.min(W, Math.max(0, vbx + ((e.clientX - r.left) / (r.width || 1)) * vbw)), y = Math.min(H, Math.max(0, vby + ((e.clientY - r.top) / (r.height || 1)) * vbh));
    // one update per frame, however fast the finger moves
    pend.current = { x, y };
    if (!raf.current) raf.current = requestAnimationFrame(() => { raf.current = 0; const q = pend.current; if (q) { setLens(q); centerAt(q.x, q.y); } });
  };
  // a tree this wide cannot be pointed at exactly (one pixel of the map is hundreds of chart pixels), so the magnifier snaps to the closest person
  // and shows that person's surroundings (parents above, children below) at a readable size
  const rowH = cardH * 1.8;
  const nearest = (lx: number, ly: number) => {
    let best: (typeof cards)[number] | null = null, bd = Infinity;
    for (const c of cards) {
      const d = Math.hypot((c.x + dims.cw / 2 - lx) / dims.cw, (c.y + cardH / 2 - ly) / rowH);
      if (d < bd) { bd = d; best = c; }
    }
    return best ? { c: best, d: bd } : null;
  };
  const near = lens ? nearest(lens.x, lens.y) : null; // only outlined in the magnifier, never jumped to
  const release = () => {
    down.current = false;
    pend.current = null;
    setLens(null);
  };
  const lw = dims.cw * LENS_CARDS, lh = lw * LENS_ASPECT;
  const fx = lens?.x ?? 0, fy = lens?.y ?? 0;
  const inWin = lens ? cards.filter((c) => c.x + dims.cw >= fx - lw / 2 && c.x <= fx + lw / 2 && c.y + cardH >= fy - lh / 2 && c.y <= fy + lh / 2) : [];
  const nameLines = (n: string): string[] => {
    const t = (n || "").trim(), ch = Array.from(t);
    if (ch.length <= 10) return [t];
    const mid = ch.length / 2;
    const cut = [...t.matchAll(/ /g)].map((m) => m.index ?? 0).sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid))[0];
    return cut ? [t.slice(0, cut), t.slice(cut + 1)] : [ch.slice(0, 10).join("")];
  };
  return (
    <div
      ref={wrap}
      className="mm"
      role="img"
      aria-label="वृक्षको सानो नक्सा — थिचेर वा तानेर त्यहाँ जानुहोस्"
      title="सानो नक्सा: थिच्नुहोस् वा तान्नुहोस्"
      onPointerDown={(e) => {
        e.stopPropagation();
        down.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        go(e);
      }}
      onPointerMove={(e) => { if (down.current) go(e); }}
      onPointerUp={release}
      onPointerCancel={() => { down.current = false; setLens(null); }}
      onClick={(e) => e.stopPropagation()}
    >
      <svg ref={box} viewBox={`${vbx} ${vby} ${vbw} ${vbh}`} preserveAspectRatio="none" aria-hidden="true">
        {cards.map((c) => (
          <rect key={c.p.id} x={c.x} y={c.y} width={dims.cw} height={cardH} className={c.p.gender === "F" ? "f" : c.p.gender === "M" ? "m" : "o"} />
        ))}
        <rect ref={frame} className="mm-view" />
      </svg>
      {lens && near && (
        <svg className="mm-lens" viewBox={`${fx - lw / 2} ${fy - lh / 2} ${lw} ${lh}`} aria-hidden="true">
          {inWin.map((c) => {
            const par = cardPos[c.p.father_id ?? ""] ?? cardPos[c.p.mother_id ?? ""];
            if (!par) return null;
            const x1 = c.x + dims.cw / 2, y1 = c.y, x2 = par.x + dims.cw / 2, y2 = par.y + cardH, my = (y1 + y2) / 2;
            return <path key={"l" + c.p.id} d={`M${x1} ${y1} V${my} H${x2} V${y2}`} fill="none" stroke="#8a8f80" strokeWidth={6} />;
          })}
          {inWin.map((c) => {
            const t = nameLines(c.p.name), cls = c.p.gender === "F" ? "f" : c.p.gender === "M" ? "m" : "o", fs = cardH * 0.3;
            return (
              <g key={c.p.id} opacity={c.p.id === near.c.p.id ? 1 : 0.85}>
                <rect x={c.x} y={c.y} width={dims.cw} height={cardH} rx={cardH * 0.12} className={cls} stroke={c.p.id === near.c.p.id ? "#d9b36a" : "none"} strokeWidth={c.p.id === near.c.p.id ? 12 : 0} />
                {t.map((ln, i) => (
                  <text key={i} x={c.x + dims.cw / 2} y={c.y + cardH / 2 + fs * 0.35 + (i - (t.length - 1) / 2) * fs * 1.2} textAnchor="middle" fontSize={fs} fill="#fff">{ln}</text>
                ))}
              </g>
            );
          })}
          <path d={`M${fx - lw * 0.05} ${fy} h${lw * 0.1} M${fx} ${fy - lh * 0.05} v${lh * 0.1}`} stroke="#d62d20" strokeWidth={lw * 0.008} />
        </svg>
      )}
    </div>
  );
}
