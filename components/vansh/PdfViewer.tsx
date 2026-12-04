"use client";
// In-page viewer for a person's PDF (handwriting, written works). pdf.js is loaded only when a document is opened,
// pages are drawn as they scroll into view. If anything fails (old browser, blocked worker) the person is offered the
// plain "open in a new tab" instead — the signed link is short-lived and private, nothing is cached here.
import React, { useEffect, useRef, useState } from "react";
import { useVansh } from "./VanshContext";
import { DOC_BUCKET, openDoc } from "@/lib/vansh/docs";
import type { PersonDoc } from "@/lib/vansh/types";

type PDFDoc = { numPages: number; getPage: (n: number) => Promise<PDFPage>; destroy: () => Promise<void> };
type PDFPage = { getViewport: (o: { scale: number }) => { width: number; height: number }; render: (o: { canvasContext: CanvasRenderingContext2D; viewport: unknown; canvas: HTMLCanvasElement }) => { promise: Promise<void> } };

export default function PdfViewer({ doc, onClose }: { doc: PersonDoc | null; onClose: () => void }) {
  const { db, toast } = useVansh();
  const ref = useRef<HTMLDialogElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState(0);
  const [state, setState] = useState<"idle" | "load" | "ok" | "err">("idle");
  const [fit, setFit] = useState(1); // 1 = fit width; the + / − buttons change it

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (doc && !d.open) d.showModal();
    if (!doc && d.open) d.close();
  }, [doc]);

  useEffect(() => {
    if (!doc) return;
    let dead = false;
    let pdf: PDFDoc | null = null;
    let io: IntersectionObserver | null = null;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState("load");
    setPages(0);
    setFit(1);
    (async () => {
      try {
        const { data, error } = await db.storage.from(DOC_BUCKET).createSignedUrl(doc.path, 300);
        if (error || !data?.signedUrl) throw new Error(error?.message || "link");
        const lib = await import("pdfjs-dist");
        lib.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
        pdf = (await lib.getDocument({ url: data.signedUrl }).promise) as unknown as PDFDoc;
        if (dead) return void pdf.destroy();
        setPages(pdf.numPages);
        setState("ok");
        await new Promise((r) => requestAnimationFrame(r));
        const root = box.current;
        if (!root || dead) return;
        const drawn = new Set<number>();
        const draw = async (n: number, cv: HTMLCanvasElement) => {
          if (drawn.has(n) || !pdf) return;
          drawn.add(n);
          const page = await pdf.getPage(n);
          const w = Math.max(240, root.clientWidth - 2);
          const base = page.getViewport({ scale: 1 });
          const dpr = Math.min(2, window.devicePixelRatio || 1);
          const vp = page.getViewport({ scale: (w / base.width) * dpr });
          cv.width = vp.width;
          cv.height = vp.height;
          cv.style.aspectRatio = `${base.width} / ${base.height}`;
          const ctx = cv.getContext("2d");
          if (ctx) await page.render({ canvasContext: ctx, viewport: vp, canvas: cv }).promise;
        };
        io = new IntersectionObserver(
          (es) => es.forEach((e) => e.isIntersecting && void draw(Number((e.target as HTMLElement).dataset.n), e.target as HTMLCanvasElement).catch(() => {})),
          { root, rootMargin: "600px 0px" }
        );
        root.querySelectorAll<HTMLCanvasElement>("canvas[data-n]").forEach((c) => io!.observe(c));
      } catch {
        if (!dead) setState("err");
      }
    })();
    return () => {
      dead = true;
      io?.disconnect();
      void pdf?.destroy();
    };
  }, [doc, db]);

  const close = () => onClose();
  return (
    <dialog ref={ref} className="pdfv" aria-label={doc ? `${doc.name} — कागजात` : "कागजात"} onClose={close} onClick={(e) => e.target === ref.current && close()}>
      <div className="pdfv-box">
        <header className="pdfv-top">
          <b className="pdfv-name">{doc?.name}</b>
          <span className="pdfv-tools">
            <button type="button" className="ghost" aria-label="सानो" onClick={() => setFit((f) => Math.max(0.6, +(f - 0.2).toFixed(1)))}>−</button>
            <button type="button" className="ghost" aria-label="ठूलो" onClick={() => setFit((f) => Math.min(2.4, +(f + 0.2).toFixed(1)))}>+</button>
            <button type="button" className="ghost" onClick={async () => { if (doc) { const e = await openDoc(db, doc.path); if (e) toast(e); } }}>↗ नयाँ ट्याब</button>
            <button type="button" className="ghost pdfv-x" aria-label="बन्द" onClick={close}>×</button>
          </span>
        </header>
        <div className="pdfv-body" ref={box}>
          {state === "load" && <p className="pdfv-msg">कागजात खोल्दै…</p>}
          {state === "err" && (
            <p className="pdfv-msg">
              यहीँ देखाउन सकिएन। <button type="button" onClick={async () => { if (doc) { const e = await openDoc(db, doc.path); if (e) toast(e); } }}>नयाँ ट्याबमा खोल्नुहोस्</button>
            </p>
          )}
          <div className="pdfv-pages" style={{ width: `${fit * 100}%` }}>
            {Array.from({ length: pages }, (_, i) => (
              <canvas key={`${doc?.path}-${i}`} data-n={i + 1} aria-label={`पृष्ठ ${i + 1}`} />
            ))}
          </div>
        </div>
        {state === "ok" && pages > 1 && <footer className="pdfv-ft">{pages} पृष्ठ — तल सार्दै पढ्नुहोस्</footer>}
      </div>
    </dialog>
  );
}
