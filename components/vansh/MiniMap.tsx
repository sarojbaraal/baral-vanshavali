"use client";
// Small overview of the whole tree in the corner of the chart: every card as a dot, the part on screen as a frame.
// Tap or drag on it to move the chart there. It hides itself while the whole tree already fits on screen.
import React, { useEffect, useRef, useState } from "react";
import { GEN, type Layout } from "@/lib/vansh/layout";
import { np, yr } from "@/lib/vansh/text";

interface View { x: number; y: number; k: number }
const MAXW = 200, MAXH = 112; // drawing space of the box (CSS sets the real size, smaller on phones); the drawing is centred in it
const STRETCH = 10; // a very wide tree is stretched up to this much along its short side, so the generations stay visible
const LENS_CARDS = 5.5, LENS_ASPECT = 0.525; // the magnifier is a real piece of the chart, about 5.5 cards across (≈30 % size on a desktop), centred exactly where the finger is: no snapping, so it glides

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
  const org = useRef<{ cx: number; cy: number; x: number; y: number } | null>(null);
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
  // the first touch lands where the finger is; after that the finger only moves the point by the distance it travels, so it can slide
  // off the map (below it, say, out of the way) and still steer both sideways and up/down while the map stays in sight
  const go = (e: React.PointerEvent<HTMLDivElement>, first = false) => {
    const r = (box.current ?? e.currentTarget).getBoundingClientRect();
    const ux = vbw / (r.width || 1), uy = vbh / (r.height || 1);
    // up/down: dragging the finger across a third of the chart height (not just the small map) sweeps the tree's full depth.
    // The point is moved by each small step the finger takes (not measured from where the touch began), so after the finger has gone past
    // an end and turns back, the point answers at once instead of first "paying back" the overshoot
    const ch = wrap.current?.parentElement?.getBoundingClientRect().height || window.innerHeight;
    const uyDrag = H / Math.max(120, ch * 0.3);
    if (first || !org.current) org.current = { cx: e.clientX, cy: e.clientY, x: vbx + (e.clientX - r.left) * ux, y: vby + (e.clientY - r.top) * uy };
    const o = org.current;
    const x = Math.min(W, Math.max(0, o.x + (e.clientX - o.cx) * ux)), y = Math.min(H, Math.max(0, o.y + (e.clientY - o.cy) * uyDrag));
    org.current = { cx: e.clientX, cy: e.clientY, x, y };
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
    org.current = null;
    setLens(null);
  };
  const lw = dims.cw * LENS_CARDS, lh = lw * LENS_ASPECT;
  const fx = lens?.x ?? 0, fy = lens?.y ?? 0;
  const pitch = cardH + dims.vg;
  const inWin = lens ? cards.filter((c) => c.x + dims.cw >= fx - lw / 2 && c.x <= fx + lw / 2 && c.y + cardH >= fy - lh / 2 && c.y <= fy + lh / 2) : [];
  const inSet = new Set(inWin.map((c) => c.p.id));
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
        go(e, true);
      }}
      onPointerMove={(e) => { if (down.current) go(e); }}
      onPointerUp={release}
      onPointerCancel={release}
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
          {/* the same look as the real chart: striped generation rows, curved lines, white cards with a coloured edge */}
          {Array.from({ length: Math.ceil(lh / pitch) + 2 }, (_, i) => Math.floor((fy - lh / 2) / pitch) + i).filter((d) => d >= 0 && d % 2 === 0).map((d) => (
            <rect key={"b" + d} x={fx - lw / 2} y={d * pitch - dims.vg / 2 + 6} width={lw} height={pitch} className="lb" />
          ))}
          {layout.lines.filter((l) => inSet.has(l.c)).map((l, i) => <path key={i} d={l.d} className="ll" />)}
          {inWin.map((c) => {
            const sel = c.p.id === near.c.p.id, fs = cardH * 0.324, t = nameLines(c.p.name);
            const yrs = (np(yr(c.p.birth_bs)) || "?") + (c.p.is_living ? "" : " – " + (np(yr(c.p.death_bs)) || "?"));
            return (
              <g key={c.p.id} className={c.p.is_living ? "lc" : "lc dead"}>
                <rect x={c.x} y={c.y} width={dims.cw} height={cardH} rx={cardH * 0.14} className="lcb" style={sel ? { stroke: "#b8892f", strokeWidth: 8 } : undefined} />
                <rect x={c.x} y={c.y + cardH * 0.12} width={9} height={cardH * 0.76} rx={4} fill={GEN[c.d % GEN.length]} />
                {t.map((ln, i) => (
                  <text key={i} x={c.x + dims.cw / 2 + 4} y={c.y + cardH * (t.length === 1 ? 0.46 : 0.27) + i * fs * 1.1} textAnchor="middle" fontSize={fs} className="lt">{ln}</text>
                ))}
                <text x={c.x + dims.cw / 2 + 4} y={c.y + cardH * (t.length === 1 ? 0.46 : 0.27) + t.length * fs * 1.05} textAnchor="middle" fontSize={fs * 0.8} className="ly">{yrs}</text>
              </g>
            );
          })}
          <path d={`M${fx - lw * 0.05} ${fy} h${lw * 0.1} M${fx} ${fy - lh * 0.05} v${lh * 0.1}`} stroke="#d62d20" strokeWidth={lw * 0.008} />
        </svg>
      )}
    </div>
  );
}
