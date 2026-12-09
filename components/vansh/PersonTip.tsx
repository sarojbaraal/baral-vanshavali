"use client";
// One shared hover card for every person picture in the app (tree cards, family lists, charts). Nothing is attached to the
// pictures themselves except `data-tip="<person id>"`: this component listens once on the document, finds the nearest
// [data-tip] and draws a single card in a portal (so zoom transforms and overflow:hidden never clip it), flipping above/below
// and clamping inside the screen.
//   mouse: hover (350 ms)    keyboard: focus    touch: long-press (500 ms) — a normal tap/click still opens the side panel
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { genNo, relMap } from "@/lib/vansh/relations";
import { dispName, np, yr } from "@/lib/vansh/text";
import { gnum } from "@/lib/vansh/generation";
import { useVansh } from "./VanshContext";

const HOVER_MS = 350;
const PRESS_MS = 500;
const SLOP = 8;

interface Tip { id: string; rect: DOMRect }

export default function PersonTip() {
  const { g, me, perms } = useVansh();
  const [tip, setTip] = useState<Tip | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number; below: boolean } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const R = useMemo(() => relMap(g, me).R, [g, me]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let swallow = false; // the click that follows a long-press must not open the side panel
    let start: { x: number; y: number } | null = null;
    const find = (t: EventTarget | null) => (t instanceof Element ? (t.closest("[data-tip]") as HTMLElement | null) : null);
    const show = (el: HTMLElement) => {
      const id = el.dataset.tip;
      if (id) setTip({ id, rect: el.getBoundingClientRect() });
    };
    const hide = () => {
      clearTimeout(timer);
      setTip(null);
    };
    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = find(e.target);
      clearTimeout(timer);
      if (!el) return setTip((t) => (t ? null : t));
      if (e.buttons) return; // dragging the chart
      timer = setTimeout(() => show(el), HOVER_MS);
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return hide();
      swallow = false;
      const el = find(e.target);
      setTip(null);
      clearTimeout(timer);
      if (!el) return;
      start = { x: e.clientX, y: e.clientY };
      timer = setTimeout(() => {
        swallow = true;
        show(el);
      }, PRESS_MS);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        if (e.buttons) hide();
        return;
      }
      if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > SLOP) clearTimeout(timer);
    };
    const up = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") clearTimeout(timer);
    };
    const click = (e: MouseEvent) => {
      if (swallow) {
        swallow = false;
        e.stopPropagation();
        e.preventDefault();
      }
    };
    const focusIn = (e: FocusEvent) => {
      const el = find(e.target);
      if (el && (e.target as HTMLElement).matches?.(":focus-visible")) show(el);
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && hide();
    const ctx = (e: Event) => { if (find(e.target) && start) e.preventDefault(); }; // no browser menu on a long-press
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerdown", down, true);
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", up, true);
    document.addEventListener("pointercancel", hide, true);
    document.addEventListener("click", click, true);
    document.addEventListener("focusin", focusIn);
    document.addEventListener("focusout", hide);
    document.addEventListener("keydown", key);
    document.addEventListener("contextmenu", ctx);
    window.addEventListener("wheel", hide, { passive: true });
    window.addEventListener("scroll", hide, true);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerdown", down, true);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up, true);
      document.removeEventListener("pointercancel", hide, true);
      document.removeEventListener("click", click, true);
      document.removeEventListener("focusin", focusIn);
      document.removeEventListener("focusout", hide);
      document.removeEventListener("keydown", key);
      document.removeEventListener("contextmenu", ctx);
      window.removeEventListener("wheel", hide);
      window.removeEventListener("scroll", hide, true);
    };
  }, []);

  // measure the drawn card, then put it above the picture (below when there is no room), kept 8px inside the screen
  useLayoutEffect(() => {
    if (!tip || !box.current) return setPos(null);
    const b = box.current.getBoundingClientRect();
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    const gap = 10, m = 8;
    const below = tip.rect.top - b.height - gap < m && tip.rect.bottom + b.height + gap < vh - m;
    const y = below ? tip.rect.bottom + gap : Math.max(m, tip.rect.top - b.height - gap);
    const x = Math.min(vw - b.width - m, Math.max(m, tip.rect.left + tip.rect.width / 2 - b.width / 2));
    setPos({ x, y, below });
  }, [tip]);

  const p = tip ? g.byId[tip.id] : undefined;
  if (!tip || !p) return null;
  const open = perms.can(p.id);
  const name = open ? dispName(p) : perms.nm(p);
  const kin = R[p.id];
  const years = open
    ? (() => {
        const b = np(yr(p.birth_bs)), d = np(yr(p.death_bs));
        if (p.is_living === false) return b || d ? `${b || "?"} – ${d || "?"}` : "दिवङ्गत";
        return b ? `जन्म ${b}` : "";
      })()
    : "";
  return createPortal(
    <div
      ref={box}
      className="ptip"
      role="tooltip"
      style={pos ? { left: pos.x, top: pos.y } : { left: 0, top: 0, visibility: "hidden" }}
    >
      <b>{name}</b>
      <span>{[kin, `पुस्ता# ${gnum(genNo(g, p.id))}`].filter(Boolean).join(" · ")}</span>
      {years && <span>{years}{p.is_living === false ? "" : " · जीवित"}</span>}
      {!open && <span>🔒 सीमित विवरण</span>}
    </div>,
    document.body,
  );
}
