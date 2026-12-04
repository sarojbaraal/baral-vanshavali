"use client";
// Slide-over for a statistics group: desktop = panel from the right, phone = bottom sheet. The people in the group are
// listed; where a detail is missing (birth year…) each row has a shortcut to fix it. Pure UI — used by the home page
// (no app provider) and by the staff overview. Native <dialog>: Esc and the backdrop close it, focus goes to the heading.
import React, { useEffect, useRef } from "react";

export interface DrawerRow {
  id: string;
  name: string;
  sub?: string;
  gender?: string | null;
  /** what is missing for this person in this group (e.g. "जन्म वर्ष"); shows the fix button */
  missing?: string;
}

export default function StatDrawer({
  open, onClose, title, note, rows, onOpen, onFix, fixHint, limit = 200,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  /** denominator / explanation line under the title */
  note?: string;
  rows: DrawerRow[];
  /** click on a person */
  onOpen?: (id: string) => void;
  /** shortcut to fix the missing detail */
  onFix?: (id: string, missing: string) => void;
  /** one line shown above an "incomplete" list, e.g. who can fix what */
  fixHint?: string;
  limit?: number;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      head.current?.focus();
    } else if (!open && d.open) d.close();
  }, [open]);
  const incomplete = rows.some((r) => r.missing);
  return (
    <dialog ref={ref} className="sdr" aria-labelledby="sdr-h" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="sdr-box">
        <header className="sdr-top">
          <div>
            <h3 id="sdr-h" tabIndex={-1} ref={head}>{title}</h3>
            {note && <p className="sdr-note">{note}</p>}
          </div>
          <button type="button" className="sdr-x" aria-label="बन्द गर्नुहोस्" onClick={onClose}>×</button>
        </header>
        {incomplete && fixHint && <p className="sdr-hint">{fixHint}</p>}
        <ul className="sdr-list">
          {rows.slice(0, limit).map((r) => (
            <li key={r.id} className={r.gender === "F" ? "f" : r.gender === "M" ? "m" : ""}>
              <button type="button" className="sdr-p" onClick={() => onOpen?.(r.id)} disabled={!onOpen}>
                <span className="sdr-ini" aria-hidden="true">{(r.name || "?").trim().charAt(0)}</span>
                <span className="sdr-t"><b>{r.name}</b>{r.sub && <small>{r.sub}</small>}</span>
              </button>
              {r.missing && onFix && (
                <button type="button" className="sdr-fix" onClick={() => onFix(r.id, r.missing as string)} title={`${r.missing} सच्याउने`}>
                  ✏️ <span>{r.missing} भर्ने</span>
                </button>
              )}
            </li>
          ))}
          {!rows.length && <li className="sdr-empty">कोही छैन।</li>}
        </ul>
        {rows.length > limit && <p className="sdr-note">+{rows.length - limit} जना — सबै हेर्न सदस्य सूची खोल्नुहोस्।</p>}
      </div>
    </dialog>
  );
}
