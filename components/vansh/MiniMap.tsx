"use client";
// Small overview of the whole tree in the corner of the chart: every card as a dot, the part on screen as a frame.
// Tap or drag on it to move the chart there. It hides itself while the whole tree already fits on screen.
import React, { useEffect, useRef, useState } from "react";
import type { Layout } from "@/lib/vansh/layout";

interface View { x: number; y: number; k: number }
const MAXW = 168, MAXH = 96; // the box is always this size; the drawing is centred in it
const LW = 168, LH = 112, LZ = 3.2; // the magnifier shown beside the map while a finger is on it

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
  const ox = (MAXW - W * s) / 2, oy = (MAXH - H * s) / 2;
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
    const x = Math.min(W, Math.max(0, (e.clientX - r.left - ox) / s)), y = Math.min(H, Math.max(0, (e.clientY - r.top - oy) / s));
    setLens({ x, y });
    centerAt(x, y);
  };
  // the magnifier: a close-up of the spot being pointed at, drawn beside the map where the finger is not
  const lw = LW / (s * LZ), lh = LH / (s * LZ);
  const near = lens ? cards.filter((c) => c.x + dims.cw >= lens.x - lw / 2 && c.x <= lens.x + lw / 2 && c.y + cardH >= lens.y - lh / 2 && c.y <= lens.y + lh / 2) : [];
  return (
    <div
      ref={wrap}
      className="mm"
      role="img"
      aria-label="वृक्षको सानो नक्सा — थिचेर वा तानेर त्यहाँ जानुहोस्"
      title="सानो नक्सा: थिच्नुहोस् वा तान्नुहोस्"
      style={{ width: MAXW, height: MAXH }}
      onPointerDown={(e) => {
        e.stopPropagation();
        down.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        go(e);
      }}
      onPointerMove={(e) => { if (down.current) go(e); }}
      onPointerUp={() => { down.current = false; setLens(null); }}
      onPointerCancel={() => { down.current = false; setLens(null); }}
      onClick={(e) => e.stopPropagation()}
    >
      <svg ref={box} width={MAXW} height={MAXH} viewBox={`${-ox / s} ${-oy / s} ${MAXW / s} ${MAXH / s}`} aria-hidden="true">
        {cards.map((c) => (
          <rect key={c.p.id} x={c.x} y={c.y} width={dims.cw} height={cardH} className={c.p.gender === "F" ? "f" : c.p.gender === "M" ? "m" : "o"} />
        ))}
        <rect ref={frame} className="mm-view" />
      </svg>
      {lens && (
        <svg className="mm-lens" width={LW} height={LH} viewBox={`${lens.x - lw / 2} ${lens.y - lh / 2} ${lw} ${lh}`} aria-hidden="true">
          {near.map((c) => (
            <g key={c.p.id}>
              <rect x={c.x} y={c.y} width={dims.cw} height={cardH} rx={cardH * 0.12} className={c.p.gender === "F" ? "f" : c.p.gender === "M" ? "m" : "o"} />
              <text x={c.x + dims.cw / 2} y={c.y + cardH / 2 + cardH * 0.12} textAnchor="middle" fontSize={cardH * 0.34} fill="#fff">{Array.from(c.p.name || "").slice(0, 9).join("")}</text>
            </g>
          ))}
          <path d={`M${lens.x - lw * 0.06} ${lens.y} h${lw * 0.12} M${lens.x} ${lens.y - lh * 0.1} v${lh * 0.2}`} stroke="#d62d20" strokeWidth={lw * 0.012} />
        </svg>
      )}
    </div>
  );
}
