"use client";
// In-app replacement for window.confirm / window.prompt (audit UX-10): a modal <dialog> that is styled like the app,
// reads aloud properly, traps focus and closes on Esc. `typed` makes the person type a word before a destructive step.
import { useEffect, useRef, useState } from "react";

export interface AskState {
  kind: "confirm" | "text";
  text: string;
  ok: string;
  danger: boolean;
  typed?: string;
  initial?: string;
  resolve: (v: boolean | string | null) => void;
}

export function AskDialog({ s, done }: { s: AskState | null; done: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [val, setVal] = useState("");
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (s && !d.open) {
      setVal(s.initial ?? "");
      d.showModal();
    }
    if (!s && d.open) d.close();
  }, [s]);
  const finish = (v: boolean | string | null) => {
    s?.resolve(v);
    done();
  };
  const need = s?.typed ?? "";
  const blocked = s?.kind === "confirm" && !!need && val.trim() !== need;
  return (
    <dialog
      ref={ref}
      className="askd"
      aria-labelledby="askd-t"
      onCancel={(e) => {
        e.preventDefault();
        finish(s?.kind === "text" ? null : false);
      }}
    >
      {s && (
        <form
          method="dialog"
          onSubmit={(e) => {
            e.preventDefault();
            if (blocked) return;
            finish(s.kind === "text" ? val : true);
          }}
        >
          <p id="askd-t" className="askd-t">{s.text}</p>
          {(s.kind === "text" || need) && (
            <label className="askd-f">
              {need ? `पुष्टि गर्न “${need}” टाइप गर्नुहोस्` : "\u00a0"}
              <input value={val} onChange={(e) => setVal(e.target.value)} autoFocus aria-label={need ? `“${need}” टाइप गर्नुहोस्` : s.text} />
            </label>
          )}
          <div className="row askd-b">
            <button type="button" className="ghost" autoFocus={s.kind === "confirm" && !need} onClick={() => finish(s.kind === "text" ? null : false)}>रद्द गर्ने</button>
            <button type="submit" className={s.danger ? "bad" : undefined} disabled={blocked}>{s.ok}</button>
          </div>
        </form>
      )}
    </dialog>
  );
}
