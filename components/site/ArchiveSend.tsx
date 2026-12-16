"use client";
// "📤 अभिलेख पठाउनुहोस्": a member sends scanned old papers (up to 3 photos / PDFs) to the admin. It goes through the same private
// message system as "✉ सन्देश", so the admin gets the usual unread-message notice and can open the files there.
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/client";
import { np } from "@/lib/vansh/text";
import { useMember } from "./useMember";

const MAX_FILES = 3, MAX_BYTES = 5 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

export default function ArchiveSend({ what, className = "btn ghost" }: { what?: string; className?: string }) {
  const { d } = useMember();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(what || "");
  const [note, setNote] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const pick = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  if (!d) {
    return <Link className={className} href="/app?next=/history">📤 अभिलेख पठाउन लगइन गर्नुहोस्</Link>;
  }

  const add = (list: FileList | null) => {
    if (!list) return;
    const next = [...files];
    for (const f of Array.from(list)) {
      if (!TYPES.includes(f.type)) return setErr(`"${f.name}" — फोटो (jpg/png/webp) वा PDF मात्र राख्न मिल्छ`);
      if (f.size > MAX_BYTES) return setErr(`"${f.name}" ५MB भन्दा ठूलो छ`);
      next.push(f);
    }
    if (next.length > MAX_FILES) return setErr(`बढीमा ${np(MAX_FILES)} फाइल राख्न मिल्छ`);
    setErr("");
    setFiles(next);
  };

  const send = async () => {
    if (!files.length) return setErr("कम्तीमा एउटा फोटो वा PDF राख्नुहोस्");
    setBusy(true);
    setErr("");
    const db = createClient();
    const { data: to } = await db.rpc("archive_recipient");
    if (!to) {
      setBusy(false);
      return setErr("अहिले प्राप्तकर्ता फेला परेन — पछि प्रयास गर्नुहोस्");
    }
    const thread = crypto.randomUUID();
    const atts: { path: string; name: string; size: number; type: string }[] = [];
    for (const f of files) {
      const ext = f.type === "application/pdf" ? "pdf" : f.type === "image/png" ? "png" : f.type === "image/webp" ? "webp" : "jpg";
      const path = `${thread}/${crypto.randomUUID()}.${ext}`;
      const { error } = await db.storage.from("mail").upload(path, f, { contentType: f.type });
      if (error) {
        setBusy(false);
        return setErr(`"${f.name}" अपलोड भएन: ${error.message}`);
      }
      atts.push({ path, name: f.name.slice(0, 120), size: f.size, type: f.type });
    }
    const { error } = await db.rpc("mail_send", {
      p_thread: thread,
      p_to: to,
      p_subject: `अभिलेख: ${title.trim() || "पुरानो कागज"}`.slice(0, 120),
      p_body: `इतिहास पेजबाट अभिलेख पठाइएको।\n${title.trim() ? `कागज: ${title.trim()}\n` : ""}${note.trim()}`,
      p_attachments: atts,
    });
    setBusy(false);
    if (error) return setErr(error.message);
    setDone(true);
  };
  const close = () => {
    setOpen(false);
    if (done) {
      setDone(false);
      setFiles([]);
      setNote("");
      setTitle(what || "");
    }
  };

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>📤 अभिलेख पठाउनुहोस्</button>
      <dialog ref={box} className="arch" onClose={() => setOpen(false)} onClick={(e) => e.target === box.current && close()}>
        <div className="arch-in">
          <h3>अभिलेख पठाउनुहोस्</h3>
          {done ? (
            <>
              <p>✅ धन्यवाद! कागज एडमिनलाई पुगेको छ। जाँचेपछि यहाँ राखिनेछ।</p>
              <div className="row"><button type="button" className="btn" onClick={close}>ठिक छ</button></div>
            </>
          ) : (
            <>
              <p className="mut">पुराना हस्तलिखित कागज, वंशावली, जन्मकुण्डली, दानपत्र आदिको स्पष्ट फोटो वा PDF (बढीमा ३ फाइल, प्रति फाइल ५MB)।</p>
              <label>कुन कागज हो? <input value={title} maxLength={80} onChange={(e) => setTitle(e.target.value)} placeholder="जस्तो: बुबाको जन्मपत्री" /></label>
              <label>थप जानकारी (वैकल्पिक) <textarea value={note} maxLength={800} rows={3} onChange={(e) => setNote(e.target.value)} placeholder="कसको, कुन साल, कहाँ भेटियो…" /></label>
              <input ref={pick} type="file" hidden multiple accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
              <ul className="arch-files">
                {files.map((f, i) => (
                  <li key={i}>{f.type === "application/pdf" ? "📄" : "🖼"} {f.name} <button type="button" aria-label="हटाउने" onClick={() => setFiles(files.filter((_, j) => j !== i))}>✕</button></li>
                ))}
              </ul>
              {files.length < MAX_FILES && <button type="button" className="btn ghost" onClick={() => pick.current?.click()}>＋ फोटो / PDF छान्नुहोस्</button>}
              {err && <p className="arch-err" role="alert">{err}</p>}
              <div className="row">
                <button type="button" className="btn" disabled={busy} onClick={send}>{busy ? "पठाउँदै…" : "पठाउनुहोस्"}</button>
                <button type="button" className="btn ghost" onClick={close}>रद्द</button>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
