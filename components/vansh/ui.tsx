"use client";
// Small shared UI pieces: avatar, password field, searchable person picker, BS date field, dialog host.
import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getSiteAvatars, subscribeSiteAvatars } from "@/lib/vansh/avatars";
import { composeDate, dispName, match, MONTHS_NE, na, np } from "@/lib/vansh/text";
import { reflowDate } from "@/lib/vansh/dateEdit";
import { AD_MAX_YEAR, AD_MIN_YEAR, adToBsPartial, ageLabel, bsToAdPartial, neDate } from "@/lib/vansh/bs";
import type { VPerson } from "@/lib/vansh/types";
import type { Graph, Perms } from "@/lib/vansh/graph";
import { useVansh } from "./VanshContext";

/** photo_url (when set) overrides the default avatar everywhere. */
/** Key for the small dot on a photo's corner. */
export function LiveLegend() {
  return (
    <p className="llg" aria-label="फोटोको कुनामा रहेको थोप्लोको अर्थ">
      <span><i className="fdot live" aria-hidden="true" /> जीवित</span>
      <span><i className="fdot gone" aria-hidden="true" /> दिवंगत</span>
    </p>
  );
}

export function Avatar({ g, photo, live }: { g?: string | null; photo?: string | null; live?: boolean | null }) {
  const site = useSyncExternalStore(subscribeSiteAvatars, getSiteAvatars, () => ({}) as ReturnType<typeof getSiteAvatars>);
  // any image that fails to load (a deleted photo, a missing default-avatar file) is skipped, never shown as the
  // browser's broken-image icon; the built-in silhouette is the last fallback
  const [bad, setBad] = useState<string[]>([]);
  const def = g === "F" ? site.F : site.M;
  const url = [photo, def].find((u): u is string => !!u && !bad.includes(u)) || null;
  const dot = live == null ? null : <i className={`fdot ${live ? "live" : "gone"}`} role="img" aria-label={live ? "जीवित" : "दिवंगत"} title={live ? "जीवित" : "दिवंगत"} />;
  return (
    <>
      {url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="avimg" src={url} alt="" draggable={false} onError={() => setBad((l) => (l.includes(url) ? l : [...l, url]))} />
      ) : (
        <svg aria-hidden="true">
          <use href={`#${g === "F" ? "avF" : "avM"}`} width="100%" height="100%" />
        </svg>
      )}
      {dot}
    </>
  );
}

/**
 * A person's children as coloured counts: ♂ 2 ♀ 1 (nothing when there are none). Tap it and a small list opens with each
 * child's name, age and state; tap a name to open that person.
 */
export function KidCount({ kids, onPick }: { kids: VPerson[]; onPick?: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", off);
    document.addEventListener("keydown", off);
    return () => {
      document.removeEventListener("pointerdown", off);
      document.removeEventListener("keydown", off);
    };
  }, [open]);
  if (!kids.length) return null;
  const sons = kids.filter((k) => k.gender !== "F").length;
  const dau = kids.length - sons;
  const sorted = [...kids].sort((a, b) => (a.birth_bs || "9999").localeCompare(b.birth_bs || "9999"));
  return (
    <span className="kc-w" ref={box} onClick={(e) => e.stopPropagation()}>
      <button type="button" className="kc" aria-expanded={open} title="छोराछोरी हेर्न थिच्नुहोस्" onClick={() => setOpen((o) => !o)}>
        {sons ? <em className="m">♂ {np(sons)}</em> : null}
        {dau ? <em className="f">♀ {np(dau)}</em> : null}
      </button>
      {open && (
        <ul className="kc-pop" role="list">
          {sorted.map((k) => {
            const age = ageLabel(k);
            return (
              <li key={k.id}>
                <button type="button" disabled={!onPick} onClick={() => onPick?.(k.id)}>
                  <i className={k.gender === "F" ? "f" : "m"}>{k.gender === "F" ? "♀" : "♂"}</i>
                  <b>{dispName(k)}</b>
                  <small>{[age, k.is_living === false ? "दिवंगत" : ""].filter(Boolean).join(" · ")}</small>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </span>
  );
}

const EYE = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const EYE_OFF = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
    <circle cx="12" cy="12" r="3" />
    <path d="M3 3l18 18" />
  </svg>
);

export function PasswordField({
  label, value, onChange, autoComplete, onEnter,
}: { label: string; value: string; onChange: (v: string) => void; autoComplete: string; onEnter?: () => void }) {
  const [show, setShow] = useState(false);
  return (
    <label>
      {label}
      <span className="pw">
        <input
          type={show ? "text" : "password"}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onEnter?.()}
        />
        <button
          type="button"
          className="eye"
          aria-label={show ? "पासवर्ड लुकाउनुहोस्" : "पासवर्ड देखाउनुहोस्"}
          onClick={() => setShow((s) => !s)}
        >
          {show ? EYE_OFF : EYE}
        </button>
      </span>
    </label>
  );
}

// ---------- searchable person picker ----------
export const SXMSG = "टाइप गरेको नाम सूचीबाट छान्नुहोस् वा '➕ नयाँ थप्नुहोस्' थिच्नुहोस्।";

export interface SxState {
  value: string;
  newName: string;
  text: string;
  setText: (t: string) => void;
  pickValue: (v: string, label: string) => void;
  pickNew: () => void;
  /** Typed text that is neither a chosen person nor a confirmed new name. */
  pending: boolean;
}

export function useSx(initial: { value?: string | null; name?: string; label?: string }): SxState {
  const [value, setValue] = useState(initial.value || "");
  const [newName, setNewName] = useState(initial.name || "");
  const [text, setTextRaw] = useState(initial.value ? initial.label || "" : initial.name ? initial.name : "");
  return {
    value,
    newName,
    text,
    setText: (t) => {
      setTextRaw(t);
      setValue("");
      setNewName("");
    },
    pickValue: (v, label) => {
      setValue(v);
      setNewName("");
      setTextRaw(label);
    },
    pickNew: () => {
      const n = text.trim();
      setValue("");
      setNewName(n);
      setTextRaw(n);
    },
    pending: !!text.trim() && !value && !newName,
  };
}

export function personOptions(g: Graph, perms: Perms, extra?: (p: VPerson) => string): { v: string; t: string }[] {
  return g.people.filter((p) => perms.can(p.id)).map((p) => ({ v: p.id, t: p.name + (extra ? extra(p) : "") }));
}

export function Sx({
  st, options, allowNew,
}: { st: SxState; options: { v: string; t: string }[]; allowNew?: boolean }) {
  const [open, setOpen] = useState(false);
  const raw = st.text.trim();
  const q = raw.toLowerCase();
  const shown = options.filter((i) => !q || match(i.t, q)).slice(0, 40);
  return (
    <div className="sx">
      <input
        type="search"
        placeholder="🔍 नाम टाइप गरेर खोज्नुहोस्…"
        autoComplete="off"
        value={st.text}
        onChange={(e) => {
          st.setText(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 200)}
      />
      {st.newName && st.text.trim() === st.newName && <small className="mut">➕ नयाँ व्यक्तिका रूपमा थपिनेछ</small>}
      <div className="sxl" hidden={!open}>
        {allowNew && raw && (
          <div
            className="addn"
            onMouseDown={(e) => {
              e.preventDefault();
              st.pickNew();
              setOpen(false);
            }}
          >
            ➕ &quot;{raw}&quot; नयाँ थप्नुहोस्
          </div>
        )}
        {shown.map((i) => (
          <div
            key={i.v}
            onMouseDown={(e) => {
              e.preventDefault();
              st.pickValue(i.v, i.t);
              setOpen(false);
            }}
          >
            {i.t}
          </div>
        ))}
        {!shown.length && !(allowNew && raw) && <div className="none">भेटिएन</div>}
      </div>
    </div>
  );
}

/** A number box that shows Nepali digits whatever is typed (English digits are turned into Nepali as they are typed); `onChange` gets
 *  plain English digits, which is what is stored and compared. `digitsOnly` drops everything that is not a digit. */
export function NumInput({ value, onChange, digitsOnly, ...rest }: Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange"> & { value: string; onChange: (v: string) => void; digitsOnly?: boolean }) {
  return (
    <input
      {...rest}
      value={np(value)}
      onChange={(e) => { const v = na(e.target.value); onChange(digitsOnly ? v.replace(/\D/g, "") : v); }}
    />
  );
}

// ---------- BS date field: one box, auto "YYYY-MM-DD" in Nepali digits ----------
export function DateField({ value, onChange, after }: { value: string; onChange: (v: string) => void; after?: React.ReactNode }) {
  const initial = String(value || "").replace(/(-00)+$/, "");
  const [text, setText] = useState(np(initial));
  // the date can be typed in BS (default) or AD; it is always stored and shown as BS in Nepali digits
  const [ad, setAd] = useState(false);
  const inp = useRef<HTMLInputElement>(null);
  const caret = useRef<number | null>(null);
  useEffect(() => {
    const el = inp.current;
    if (el && caret.current !== null && document.activeElement === el) el.setSelectionRange(caret.current, caret.current);
    caret.current = null;
  });
  const plain = na(text);
  const [y, m = "", d = ""] = plain.split("-");
  // AD: a complete date, or just the year ("1993" / "1993-00-00") or year and month ("1993-08-00") converts to BS
  const adOk = ad && y.length === 4 && (m.length === 0 || m.length === 2) && (d.length === 0 || d.length === 2);
  const conv = adOk ? adToBsPartial(plain) : null;
  const bad = ad
    ? y.length === 4 && (+y < AD_MIN_YEAR || +y > AD_MAX_YEAR)
      ? `ई.सं. ${np(AD_MIN_YEAR)} देखि ${np(AD_MAX_YEAR)} सम्मको मिति मात्र वि.सं. मा बदलिन्छ`
      : (m.length === 2 && +m > 12) ? "महिना ०० (थाहा छैन) वा ०१ देखि १२ सम्म हुनुपर्छ"
      : adOk && !conv ? "यो ई.सं. मिति मिलेन" : ""
    : (m.length === 2 && +m > 12 ? "महिना ०० (थाहा छैन) वा ०१ देखि १२ सम्म हुनुपर्छ" : "") ||
      (d.length === 2 && +d > 32 ? "गते ०० (थाहा छैन) वा ०१ देखि ३२ सम्म हुनुपर्छ" : "");
  const change = (raw: string, pos: number | null) => {
    const grow = raw.length > text.length;
    const f = reflowDate(na(raw), grow);
    setText(np(f));
    if (pos !== null && f.length === na(raw).replace(/[^\d-]/g, "").length) caret.current = pos;
    const [yy, mm, dd] = f.split("-");
    if (ad) {
      // year / year-month / full AD dates are converted as soon as they are complete; until then the stored BS value stays
      const okAd = yy?.length === 4 && (!mm || mm.length === 2) && (!dd || dd.length === 2);
      const bs = okAd ? adToBsPartial(f) : null;
      if (bs) onChange(bs);
      return;
    }
    onChange(composeDate(yy || "", mm && +mm >= 1 && +mm <= 12 ? mm : "", dd && +dd >= 1 && +dd <= 32 ? dd : ""));
    // "2050-00-00" is a valid "only the year is known" date — keep it as typed
  };
  const switchTo = (toAd: boolean) => {
    if (toAd === ad) return;
    setAd(toAd);
    // the date already entered is shown in the other calendar; a partial date keeps its unknown parts as 00
    if (toAd) setText(np(bsToAdPartial(String(value || ""))));
    else setText(np(String(value || "").replace(/(-00)+$/, "")));
  };
  const finish = () => {
    // leaving the box with a converted AD date: show it as the Nepali (BS) date it became
    if (ad && conv) {
      setAd(false);
      setText(np(conv.replace(/(-00)+$/, "")));
    }
  };
  const partialAd = ad && conv && (m.length !== 2 || +m === 0 || d.length !== 2 || +d === 0);
  return (
    <div className="dtr1">
      <div className="dtrow">
        <div className="dbox">
          <input
            ref={inp}
            className="dsingle"
            inputMode="numeric"
            autoComplete="off"
            maxLength={10}
            placeholder={ad ? "YYYY-MM-DD (ई.सं.) वा सालमात्र" : "जस्तै २०४४-०५-२२"}
            aria-label={ad ? "मिति (ई.सं.)" : "मिति (वि.सं.)"}
            aria-invalid={bad ? true : undefined}
            value={text}
            onChange={(e) => change(e.target.value, e.target.selectionStart)}
            onBlur={finish}
          />
          <div className="dmode">
            <button type="button" className="on" aria-label={ad ? "मिति ई.सं. (AD) मा छ — वि.सं. (BS) मा बदल्नुहोस्" : "मिति वि.सं. (BS) मा छ — ई.सं. (AD) मा बदल्नुहोस्"} title={ad ? "ई.सं. मा लेखिँदै — थिचे वि.सं." : "वि.सं. मा लेखिँदै — थिचे ई.सं."} onClick={() => switchTo(!ad)}>{ad ? "AD" : "BS"} ⇄</button>
          </div>
        </div>
        {after}
      </div>
      {ad && conv && !bad && <small className="mut">= {neDate(conv)} (वि.सं.){partialAd ? " — अनुमानित" : ""} · बाहिर थिचेपछि यही देखिन्छ</small>}
      {ad && !conv && !bad && <small className="mut">पूरा मिति (वर्ष-महिना-गते) वा वर्ष मात्र लेख्नुहोस् — थाहा नभएको महिना/गतेलाई ०० लेख्नुहोस्</small>}
      {!ad && y.length === 4 && m.length === 2 && +m === 0 && !bad && <small className="mut">{np(y)} साल (महिना/गते थाहा छैन)</small>}
      {!ad && m.length === 2 && +m >= 1 && +m <= 12 && !bad && <small className="mut">{MONTHS_NE[+m - 1]}{d.length === 2 ? ` ${np(+d)} गते` : ""}, {np(y)}</small>}
      {bad && <small className="dterr">{bad}</small>}
    </div>
  );
}

// ---------- dialog host (native <dialog>, same look as the original) ----------
// Every pop-up gets a title bar: the heading of its content (taken from the first h2/h3, which is then hidden so it is not
// shown twice), a drag handle, a "see behind" button and a close button. A pop-up that has a save button (marked
// data-save) and whose fields were changed asks before closing: save, discard (red) or keep editing.
const DLG_FIELDS = "input, select, textarea";
export function DialogHost() {
  const { dialog, closeDialog } = useVansh();
  const ref = useRef<HTMLDialogElement>(null);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const [peek, setPeek] = useState(false);
  const [title, setTitle] = useState("");
  const [confirm, setConfirm] = useState(false);
  const base = useRef<string | null>(null);
  const touched = useRef(false);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const ser = useCallback(() => {
    const d = ref.current;
    if (!d) return "";
    return Array.from(d.querySelectorAll<HTMLInputElement>(DLG_FIELDS))
      .filter((el) => !el.closest(".dlg-bar, .dlg-confirm") && !["button", "submit", "reset"].includes(el.type))
      .map((el) => (el.type === "checkbox" || el.type === "radio" ? (el.checked ? "1" : "0") : el.type === "file" ? Array.from(el.files || []).map((f) => f.name).join("|") : el.value))
      .join("\u0001");
  }, []);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (dialog && !d.open) d.showModal();
    if (!dialog && d.open) d.close();
    if (!dialog) { setOff({ x: 0, y: 0 }); setPeek(false); setConfirm(false); setTitle(""); }
  }, [dialog]);
  // title from the content, and the starting values of its fields (taken a moment after opening, so that values filled in
  // at once by the form are not counted as changes)
  useEffect(() => {
    touched.current = false;
    base.current = null;
    if (!dialog) return;
    const t = setTimeout(() => {
      const h = ref.current?.querySelector<HTMLElement>("h2, h3");
      if (h) { setTitle((h.textContent || "").trim()); h.setAttribute("data-dt", "1"); }
      base.current = ser();
    }, 250);
    return () => clearTimeout(t);
  }, [dialog, ser]);
  const guarded = () => !!ref.current?.querySelector("[data-save]");
  const requestClose = useCallback(() => {
    if (guarded() && touched.current && base.current !== null && ser() !== base.current) setConfirm(true);
    else closeDialog();
  }, [closeDialog, ser]);
  const saveAndClose = () => {
    const btn = ref.current?.querySelector<HTMLButtonElement>("[data-save]");
    setConfirm(false);
    if (btn && !btn.disabled) btn.click(); // the form validates, saves and closes itself; on a problem it stays open with the message
  };
  // Phones: the on-screen keyboard leaves the dialog at a stale size (dvh does not always recover when
  // it hides). Size the full-screen dialog from the visual viewport instead, and re-measure on every change.
  useEffect(() => {
    if (!dialog) return;
    const vv = window.visualViewport;
    const root = document.documentElement;
    const upd = () => {
      root.style.setProperty("--vvh", (vv?.height || innerHeight) + "px");
      root.style.setProperty("--vvt", (vv?.offsetTop || 0) + "px");
    };
    const later = () => { setTimeout(upd, 120); setTimeout(upd, 400); };
    upd();
    vv?.addEventListener("resize", upd);
    vv?.addEventListener("scroll", upd);
    addEventListener("resize", upd);
    document.addEventListener("focusout", later);
    document.addEventListener("focusin", later);
    return () => {
      vv?.removeEventListener("resize", upd);
      vv?.removeEventListener("scroll", upd);
      removeEventListener("resize", upd);
      document.removeEventListener("focusout", later);
      document.removeEventListener("focusin", later);
      root.style.removeProperty("--vvh");
      root.style.removeProperty("--vvt");
    };
  }, [dialog]);
  const moved = off.x !== 0 || off.y !== 0;
  const mark = () => { touched.current = true; };
  return (
    <dialog
      id="dlg"
      ref={ref}
      className={(dialog?.ed ? "ed" : "") + (moved ? " moved" : "") + (peek ? " peek" : "")}
      style={{ translate: `${off.x}px ${off.y}px` }}
      onClose={closeDialog}
      onCancel={(e) => { e.preventDefault(); if (confirm) setConfirm(false); else requestClose(); }}
      onInputCapture={mark}
      onChangeCapture={mark}
    >
      {dialog && (
        <div className="dlg-bar">
          <span
            className="dlg-drag"
            title="तानेर सार्नुहोस् (दुई पटक थिचे सुरुको ठाउँमा)"
            onPointerDown={(e) => {
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              drag.current = { x: e.clientX, y: e.clientY, ox: off.x, oy: off.y };
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (!d) return;
              const lim = (v: number, m: number) => Math.max(-m, Math.min(m, v));
              setOff({ x: lim(d.ox + e.clientX - d.x, innerWidth), y: lim(d.oy + e.clientY - d.y, innerHeight) });
            }}
            onPointerUp={() => { drag.current = null; }}
            onPointerCancel={() => { drag.current = null; }}
            onDoubleClick={() => setOff({ x: 0, y: 0 })}
          >
            <span className="dlg-grab" aria-hidden="true">⠿</span>
            <b className="dlg-title">{title}</b>
          </span>
          <button
            type="button"
            className="ghost dlg-peek"
            title="विन्डो पारदर्शी बनाउन थिचिराख्नुहोस्"
            aria-label="पछाडि हेर्ने"
            onPointerDown={(e) => { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); setPeek(true); }}
            onPointerUp={() => setPeek(false)}
            onPointerCancel={() => setPeek(false)}
          >👁️</button>
          <button type="button" className="ghost dlg-x" aria-label="बन्द गर्ने" title="बन्द गर्ने" onClick={requestClose}>✕</button>
        </div>
      )}
      {dialog?.node}
      {dialog && confirm && (
        <div className="dlg-confirm" role="alertdialog" aria-labelledby="dlg-cf-t">
          <div className="dlg-cf-box">
            <h4 id="dlg-cf-t">⚠ परिवर्तन सुरक्षित गरिएको छैन</h4>
            <p>यो विन्डो बन्द गरे तपाईंले गरेका परिवर्तन हराउँछन्। के गर्ने?</p>
            <div className="dlg-cf-act">
              <button type="button" onClick={saveAndClose}>सुरक्षित गरेर बन्द गर्ने</button>
              <button type="button" className="bad dlg-discard" onClick={() => { setConfirm(false); closeDialog(); }}>रद्द गरेर बन्द गर्ने</button>
              <button type="button" className="ghost" autoFocus onClick={() => setConfirm(false)}>सम्पादन जारी राख्ने</button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function Toast() {
  const { toastMsg } = useVansh();
  return (
    <div id="toast" className={toastMsg ? "show" : ""}>
      {toastMsg}
    </div>
  );
}

/** Verified seal (blue scalloped badge with a white check, as on Facebook / WhatsApp): the date is proven. */
export function VerifiedBadge({ size = 18, title = "प्रमाणित मिति" }: { size?: number; title?: string }) {
  return (
    <svg className="vbadge" width={size} height={size} viewBox="0 0 24 24" role="img" aria-label={title}>
      <title>{title}</title>
      <path
        fill="#1d9bf0"
        d="M12 1.6l2.4 1.7 2.9-.3 1.2 2.7 2.6 1.4-.2 2.9 1.6 2.4-1.6 2.4.2 2.9-2.6 1.4-1.2 2.7-2.9-.3L12 22.4l-2.4-1.7-2.9.3-1.2-2.7-2.6-1.4.2-2.9L1.5 12l1.6-2.4-.2-2.9 2.6-1.4 1.2-2.7 2.9.3z"
      />
      <path fill="none" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" d="M7.6 12.3l3 3 5.9-6.2" />
    </svg>
  );
}

/** Text where each "✔" proof mark (see dateProof) is drawn as the verified seal. */
export function FactValue({ v }: { v: string }) {
  const parts = v.split("✔");
  return (
    <>
      {parts.map((t, i) => (
        <React.Fragment key={i}>
          {t.replace(/ +$/, i < parts.length - 1 ? " " : "")}
          {i < parts.length - 1 && <VerifiedBadge size={16} />}
        </React.Fragment>
      ))}
    </>
  );
}

/** A stored date in words, then either the verified seal (proven) or "अनुमानित" (an estimate). */
export function ProofDate({ date, exact }: { date?: string | null; exact?: boolean | null }) {
  const t = neDate(date);
  if (!t) return null;
  return (
    <span className="pdate">
      {t}
      {exact ? <VerifiedBadge size={17} /> : <em className="pest">अनुमानित</em>}
    </span>
  );
}

/**
 * "प्रमाणित | अनुमानित" switch next to a date. Both choices are always visible and the chosen one is filled, so nothing has to be
 * clicked to find out the state: proven (documents / certain) = verified seal, estimate = amber. Off until a date is written.
 */
export function ProofBox({ checked, onChange, disabled }: { checked: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  const on = checked && !disabled;
  if (disabled) return null; // appears only once a date is typed
  return (
    <span className={"proof2" + (disabled ? " off" : "")} role="group" aria-label="मिति प्रमाणित कि अनुमानित" title={disabled ? "पहिले मिति लेख्नुहोस्" : "प्रमाणित = कागजात वा पक्का मिति · अनुमानित = अन्दाजी मिति"}>
      <button type="button" className={on ? "yes on" : "yes"} aria-pressed={on} disabled={disabled} onClick={() => onChange(true)}>
        <VerifiedBadge size={15} title="" />
        प्रमाणित
      </button>
      <button type="button" className={!on && !disabled ? "est on" : "est"} aria-pressed={!on && !disabled} disabled={disabled} onClick={() => onChange(false)}>
        अनुमानित
      </button>
    </span>
  );
}
