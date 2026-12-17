"use client";
// Small overview of the whole tree in the corner of the chart: every card as a dot, the part on screen as a frame.
// Tap or drag on it to move the chart there. It hides itself while the whole tree already fits on screen.
import React, { useEffect, useRef, useState } from "react";
import type { Layout } from "@/lib/vansh/layout";

interface View { x: number; y: number; k: number }
const MAXW = 200, MAXH = 112; // drawing space of the box (CSS sets the real size, smaller on phones); the drawing is centred in it
const STRETCH = 10; // a very wide tree is stretched up to this much along its short side, so the generations stay visible
const NEAR_N = 6, SNAP = 6; // the magnifier lists the NEAR_N cards closest to the finger; on release the chart lands on the closest one if it is within SNAP card widths

export default function MiniMap({ layout, cardH, view, size, centerAt, register }: {
  layout: Layout;
  cardH: number;
  view: () => View;
  size: () => { w: number; h: number };
  centerAt: (lx: number, ly: number) => void;
  register: (update: (() => void) | null) => void;
}) {
  const { W, H, cards, dims } = layout;
  const s = Math.min(MAXW / W, MAXH / H);
  const sx = Math.min(MAXW / W, s * STRETCH), sy = Math.min(MAXH / H, s * STRETCH);
  const ox = (MAXW - W * sx) / 2, oy = (MAXH - H * sy) / 2;
  const vbx = -ox / sx, vby = -oy / sy, vbw = MAXW / sx, vbh = MAXH / sy;
  const box = useRef<SVGSVGElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const frame = useRef<SVGRectElement>(null);
  const down = useRef(false);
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
    setLens({ x, y });
    centerAt(x, y);
  };
  // a tree this wide cannot be pointed at exactly (one pixel of the map is hundreds of chart pixels), so the finger gets a list of the closest people
  const rowH = cardH * 1.8;
  const nearest = (lx: number, ly: number) =>
    cards
      .map((c) => ({ c, d: Math.hypot((c.x + dims.cw / 2 - lx) / dims.cw, (c.y + cardH / 2 - ly) / rowH) }))
      .sort((p, q) => p.d - q.d)
      .slice(0, NEAR_N);
  const near = lens ? nearest(lens.x, lens.y) : [];
  const release = () => {
    down.current = false;
    if (lens && near[0] && near[0].d <= SNAP) centerAt(near[0].c.x + dims.cw / 2, near[0].c.y + cardH / 2);
    setLens(null);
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
      {lens && (
        <ul className="mm-lens" aria-hidden="true">
          {near.map(({ c }, i) => (
            <li key={c.p.id} className={i === 0 ? "first" : ""}>
              <i className={c.p.gender === "F" ? "f" : c.p.gender === "M" ? "m" : "o"} />
              <span>{c.p.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
