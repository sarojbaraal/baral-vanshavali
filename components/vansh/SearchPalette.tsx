"use client";
// Header search ("सदस्य खोज्ने"): Ctrl/⌘+K or "/" opens a modal <dialog>. A result opens that person's PROFILE;
// "वृक्षमा" (or Shift+Enter) shows them in the tree instead. Nothing found → "भेटिएन — थप्नुहोस्" to add them.
import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useVansh } from "./VanshContext";
import { Avatar } from "./ui";
import { PersonForm } from "./PersonDialogs";
import { relMap } from "@/lib/vansh/relations";
import { buildSections } from "@/lib/vansh/search";
import { chartGoto } from "@/lib/vansh/chartGoto";
import { dispName } from "@/lib/vansh/text";
import type { VPerson } from "@/lib/vansh/types";

const MAX = 60;

export default function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { g, me, perms, openProfile, setTab, openDialog } = useVansh();
  const ref = useRef<HTMLDialogElement>(null);
  const inp = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");
  const [active, setActive] = useState(0);
  const dq = useDeferredValue(text);
  const q = dq.trim().toLowerCase();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      setTimeout(() => inp.current?.focus(), 0);
    } else if (!open && d.open) d.close();
  }, [open]);

  const people = useMemo(() => g.people.filter((p) => perms.can(p.id)), [g.people, perms]);
  const R = useMemo(() => relMap(g, me).R, [g, me]);
  const sections = useMemo(() => buildSections(people, R, q), [people, R, q]);
  const flat = useMemo(() => {
    const rows: VPerson[] = [];
    sections.forEach((s) => s.rows.forEach((r) => rows.push(r.p)));
    return rows.slice(0, MAX);
  }, [sections]);
  useEffect(() => setActive(0), [q]);
  useEffect(() => {
    ref.current?.querySelector(`[data-ix="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const done = () => {
    setText("");
    onClose();
  };
  const toProfile = (p: VPerson) => {
    done();
    openProfile(p.id);
  };
  const toTree = (p: VPerson) => {
    done();
    chartGoto.id = p.id;
    setTab("tree");
  };
  const add = () => {
    const name = text.trim();
    done();
    openDialog(<PersonForm action="add" pre={name ? { name } : null} />, true);
  };
  const key = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(flat.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter") {
      const p = flat[active];
      if (!p) return;
      e.preventDefault();
      if (e.shiftKey) toTree(p);
      else toProfile(p);
    }
  };

  let ix = -1;
  return (
    <dialog
      ref={ref}
      className="sp"
      aria-label="सदस्य खोज्ने"
      onClose={() => onClose()}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="sp-box">
        <div className="sp-top">
          <input
            ref={inp}
            className="sp-in"
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="sp-list"
            aria-label="सदस्यको नाम वा साइनो"
            placeholder="नाम, साइनो वा ठेगाना खोज्नुहोस्…"
            autoComplete="off"
            enterKeyHint="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={key}
          />
          <button type="button" className="ghost sp-x" aria-label="बन्द" onClick={onClose}>×</button>
        </div>
        <div id="sp-list" className="sp-list" role="listbox">
          {sections.map((s) => (
            <React.Fragment key={s.title}>
              <div className="qh" role="presentation">{s.title}</div>
              {s.rows.map((r) => {
                ix++;
                if (ix >= MAX) return null;
                const i = ix;
                return (
                  <div key={s.title + r.p.id} data-ix={i} role="option" aria-selected={active === i} className={"sp-row" + (active === i ? " act" : "")} onMouseEnter={() => setActive(i)}>
                    <button type="button" className="sp-main" onClick={() => toProfile(r.p)}>
                      <span className="sp-av" data-tip={r.p.id}><Avatar g={r.p.gender} photo={r.p.photo_url} live={r.p.is_living} /></span>
                      <span className="sp-t"><b>{dispName(r.p)}</b><small>{r.sub}</small></span>
                    </button>
                    <button type="button" className="ghost sp-tree" onClick={() => toTree(r.p)} title="वृक्षमा हेर्ने" aria-label={`वृक्षमा हेर्ने — ${dispName(r.p)}`}>🌳<span> वृक्षमा</span></button>
                  </div>
                );
              })}
            </React.Fragment>
          ))}
          {!sections.length && (
            <div className="sp-none">
              <p>{q ? `“${text.trim()}” भेटिएन` : "सूचीमा कोही छैन"}</p>
              <button type="button" onClick={add}>➕ भेटिएन — थप्नुहोस्</button>
            </div>
          )}
        </div>
        <div className="sp-ft" aria-hidden="true"><span>↑↓ छान्ने</span><span>Enter प्रोफाइल</span><span>Shift+Enter वृक्ष</span><span>Esc बन्द</span></div>
      </div>
    </dialog>
  );
}
