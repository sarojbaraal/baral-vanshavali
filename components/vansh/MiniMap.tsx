"use client";
// Small overview of the whole tree in the corner of the chart: every card as a dot, the part on screen as a frame.
// Tap or drag on it to move the chart there. It hides itself while the whole tree already fits on screen.
import React, { useEffect, useRef } from "react";
import type { Layout } from "@/lib/vansh/layout";

interface View { x: number; y: number; k: number }
const MAXW = 132, MAXH = 92;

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
  const wrap = useRef<HTMLDivElement>(null);
  const frame = useRef<SVGRectElement>(null);
  const down = useRef(false);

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
    const r = e.currentTarget.getBoundingClientRect();
    centerAt((e.clientX - r.left) / s, (e.clientY - r.top) / s);
  };
  return (
    <div
      ref={wrap}
      className="mm"
      role="img"
      aria-label="वृक्षको सानो नक्सा — थिचेर वा तानेर त्यहाँ जानुहोस्"
      title="सानो नक्सा: थिच्नुहोस् वा तान्नुहोस्"
      style={{ width: W * s, height: H * s }}
      onPointerDown={(e) => {
        e.stopPropagation();
        down.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        go(e);
      }}
      onPointerMove={(e) => { if (down.current) go(e); }}
      onPointerUp={() => { down.current = false; }}
      onPointerCancel={() => { down.current = false; }}
      onClick={(e) => e.stopPropagation()}
    >
      <svg width={W * s} height={H * s} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        {cards.map((c) => (
          <rect key={c.p.id} x={c.x} y={c.y} width={dims.cw} height={cardH} className={c.p.gender === "F" ? "f" : c.p.gender === "M" ? "m" : "o"} />
        ))}
        <rect ref={frame} className="mm-view" />
      </svg>
    </div>
  );
}
