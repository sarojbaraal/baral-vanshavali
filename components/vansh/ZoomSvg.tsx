"use client";
// An SVG map frame you can zoom and move: ＋ / － / ⤢ buttons, drag and pinch once zoomed in, double-tap to zoom. Taps on the things drawn
// inside (bubbles, names) still work — a drag only starts after the finger has moved. Nothing is loaded from anywhere.
import React, { useRef, useState } from "react";

export type VB = { x: number; y: number; w: number; h: number };

export function ZoomSvg({ init, bounds, className, label, children }: { init: VB; bounds: VB; className?: string; label: string; children: React.ReactNode }) {
  const [vb, setVb] = useState<VB>(init);
  const svg = useRef<SVGSVGElement>(null);
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const drag = useRef<{ moved: boolean; x: number; y: number; vb: VB; dist?: number } | null>(null);
  const ratio = init.h / init.w;
  const maxW = Math.max(bounds.w, init.w);
  const zoomed = vb.w < init.w * 0.98;

  const clamp = (v: VB): VB => {
    const w = Math.min(maxW, Math.max(bounds.w / 24, v.w)), h = w * ratio;
    return { w, h, x: Math.min(bounds.x + bounds.w - w, Math.max(bounds.x, v.x)), y: Math.min(bounds.y + bounds.h - h, Math.max(bounds.y, v.y)) };
  };
  const at = (cx: number, cy: number, v: VB) => {
    const r = svg.current!.getBoundingClientRect();
    return { x: v.x + ((cx - r.left) / r.width) * v.w, y: v.y + ((cy - r.top) / r.height) * v.h };
  };
  const zoomAt = (cx: number | null, cy: number | null, f: number) =>
    setVb((v) => {
      const p = cx == null || cy == null || !svg.current ? { x: v.x + v.w / 2, y: v.y + v.h / 2 } : at(cx, cy, v);
      const w = v.w / f, h = w * ratio;
      return clamp({ w, h, x: p.x - ((p.x - v.x) / v.w) * w, y: p.y - ((p.y - v.y) / v.h) * h });
    });

  const down = (e: React.PointerEvent) => {
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    drag.current = { moved: false, x: e.clientX, y: e.clientY, vb };
  };
  const move = (e: React.PointerEvent) => {
    if (!pts.current.has(e.pointerId) || !drag.current) return;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.current.size >= 2) {
      const [a, b] = [...pts.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (drag.current.dist) zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, d / drag.current.dist);
      drag.current.dist = d;
      drag.current.moved = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      return;
    }
    if (!zoomed) return;
    const dx = e.clientX - drag.current.x, dy = e.clientY - drag.current.y;
    if (!drag.current.moved && Math.hypot(dx, dy) < 6) return;
    if (!drag.current.moved) (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    drag.current.moved = true;
    const r = svg.current!.getBoundingClientRect();
    const s = drag.current.vb;
    setVb(clamp({ ...s, x: s.x - (dx / r.width) * s.w, y: s.y - (dy / r.height) * s.h }));
  };
  const up = (e: React.PointerEvent) => {
    pts.current.delete(e.pointerId);
    if (pts.current.size < 2 && drag.current) drag.current.dist = undefined;
    if (!pts.current.size) drag.current = null;
  };

  return (
    <div className="zsvg">
      <svg
        ref={svg}
        viewBox={`${vb.x.toFixed(2)} ${vb.y.toFixed(2)} ${vb.w.toFixed(2)} ${vb.h.toFixed(2)}`}
        className={className}
        style={{ overflow: "hidden", touchAction: zoomed ? "none" : "pan-y", cursor: zoomed ? "grab" : undefined }}
        role="img"
        aria-label={label}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onDoubleClick={(e) => zoomAt(e.clientX, e.clientY, 2)}
      >
        {children}
      </svg>
      <div className="zsvg-b" role="group" aria-label="नक्सा जुम">
        <button type="button" onClick={() => zoomAt(null, null, 1.6)} aria-label="ठूलो">＋</button>
        <button type="button" onClick={() => zoomAt(null, null, 1 / 1.6)} aria-label="सानो">－</button>
        <button type="button" onClick={() => setVb(init)} aria-label="सुरुको दृश्य" disabled={!zoomed && vb.w >= init.w * 0.98}>⤢</button>
      </div>
    </div>
  );
}
