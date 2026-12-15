"use client";
// A chart drawn as one picture that always fits the screen-sized box it sits in (nothing to scroll); a tap or click opens it
// full screen, where it can be zoomed (buttons or pinch) and moved. Esc, ✕ or the back gesture closes it.
import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ZoomPill } from "./ChartMenu";

const size = (svg: string): { w: number; h: number } => {
  const m = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  return { w: m ? +m[1] : 1000, h: m ? +m[2] : 700 };
};

const phoneQ = "(max-width: 700px)";
const onPhone = (cb: () => void) => {
  const m = window.matchMedia(phoneQ);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/** `pan`: on a phone the chart is drawn at a readable size and moved sideways with a finger; elsewhere it fits the box. */
export function FitBox({ svg, label, className = "", pan = false, openBtn = true, onSlot }: { svg: string; label: string; className?: string; pan?: boolean; openBtn?: boolean; onSlot?: (key: string) => void }) {
  const phone = useSyncExternalStore(onPhone, () => window.matchMedia(phoneQ).matches, () => false);
  const panning = pan && phone;
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // start in the middle: the grandparents (the chart's head) are centred
    const el = scroller.current;
    if (panning && el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
  }, [panning, svg]);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [vp, setVp] = useState({ w: 0, h: 0 });
  const full = useRef<HTMLDivElement>(null);
  const { w, h } = size(svg);

  const close = useCallback(() => {
    setOpen(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }, []);
  const show = () => {
    setZoom(1);
    setOpen(true);
  };
  // a tap on an empty "+ थप्नुहोस्" place of the chart is handed to the page; any other tap opens the chart full screen
  const tap = (e: React.MouseEvent, thenOpen: boolean) => {
    const slot = onSlot && (e.target as Element).closest?.("[data-slot]")?.getAttribute("data-slot");
    if (slot) {
      e.stopPropagation();
      close();
      onSlot!(slot);
    } else if (thenOpen) show();
  };

  useEffect(() => {
    if (!open) return;
    const measure = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    measure();
    window.addEventListener("resize", measure);
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", key);
    const fs = () => !document.fullscreenElement && setOpen(false);
    document.addEventListener("fullscreenchange", fs);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // real fullscreen where the browser allows it (not iOS Safari); the fixed overlay is the fallback
    // a wide chart is read landscape: where the browser lets a full-screen page lock the orientation (Android Chrome) turn the phone for them
    const so = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
    const wide = w / h > 1.25 && window.innerWidth < 900;
    const goFull = full.current?.requestFullscreen?.();
    if (goFull) goFull.then(() => (wide ? so.lock?.("landscape") : undefined)).catch(() => {});
    return () => {
      try { so.unlock?.(); } catch {}
      window.removeEventListener("resize", measure);
      document.removeEventListener("keydown", key);
      document.removeEventListener("fullscreenchange", fs);
      document.body.style.overflow = prev;
    };
  }, [open, close, w, h]);

  // the picture that exactly fits the screen below the 52px top bar
  const fit = vp.w ? Math.min(vp.w / w, (vp.h - 52) / h) : 1;

  return (
    <>
      {panning ? (
        <div className={`fitbox pan ${className}`} ref={scroller} role="img" aria-label={label}>
          <div className="fitbox-pan-in" style={{ width: Math.round(Math.max(980, Math.min(1500, window.innerWidth * 3.4))) }} dangerouslySetInnerHTML={{ __html: svg }} />
        </div>
      ) : (
      <div
        className={`fitbox ${className}`}
        style={{ aspectRatio: `${w} / ${h}` }}
        role="button"
        tabIndex={0}
        aria-label={`${label} — पूरा स्क्रिनमा हेर्न थिच्नुहोस्`}
        onClick={(e) => tap(e, true)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), show())}
      >
        <div className="fitbox-svg" dangerouslySetInnerHTML={{ __html: svg }} />
      </div>
      )}
      {panning && <p className="pan-hint" aria-hidden="true">← औँलाले दायाँ-बायाँ सार्नुहोस् →</p>}
      {openBtn && <button type="button" className="fitbox-open" onClick={show}>⛶ पूरै पर्दामा हेर्नुहोस् <small>(जुम गर्न मिल्छ)</small></button>}
      {open && (
        <div className="fs-view" ref={full} role="dialog" aria-modal="true" aria-label={label}>
          <div className="fs-bar">
            <b>{label}</b>
            {vp.h > vp.w && w / h > 1.25 && <span className="fs-turn">↻ फोन तेर्सो पारेर हेर्नुहोस्</span>}
            <ZoomPill zoom={zoom} set={setZoom} min={1} max={4} />
            <button type="button" className="fs-x" onClick={close} aria-label="बन्द गर्नुहोस्">✕</button>
          </div>
          <div className="fs-body">
            <div className="fs-svg" onClick={(e) => tap(e, false)} style={{ width: w * fit * zoom, height: h * fit * zoom }} dangerouslySetInnerHTML={{ __html: svg }} />
          </div>
        </div>
      )}
    </>
  );
}
