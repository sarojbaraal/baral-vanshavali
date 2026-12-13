"use client";
// Admin → ठाउँ मिलान: people who have old free-text birthplace / address but no saved place yet. The name-match is only a suggestion until accepted.
import React, { useMemo, useState } from "react";
import { useVansh } from "./VanshContext";
import { PLACE_BY_KEY, displayPlace, placeOf, searchPlaces, type PlaceKind } from "@/lib/vansh/places";
import { dispName } from "@/lib/vansh/text";

type Row = { id: string; kind: PlaceKind; text: string; sug: string | null; abroad: boolean };

export function PlaceCleanupPanel() {
  const { people, personPlaces, setPersonPlace, toast } = useVansh();
  const [show, setShow] = useState<"sug" | "none">("sug");
  const [busy, setBusy] = useState(false);
  const [skip, setSkip] = useState<Set<string>>(new Set());
  const [pickFor, setPickFor] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const byId = useMemo(() => Object.fromEntries(people.map((p) => [p.id, p])), [people]);

  const rows = useMemo(() => {
    const out: Row[] = [];
    people.forEach((p) => {
      ([["birth", p.birth_place], ["residence", p.is_living !== false ? p.address : null]] as const).forEach(([kind, t]) => {
        if (!t || !t.trim() || personPlaces[p.id]?.[kind]) return;
        const r = placeOf(t);
        out.push({ id: p.id, kind, text: t.trim(), sug: r && r !== "abroad" ? r.key : null, abroad: r === "abroad" });
      });
    });
    return out;
  }, [people, personPlaces]);
  const withSug = rows.filter((r) => r.sug && !skip.has(r.id + r.kind));
  const none = rows.filter((r) => !r.sug && !skip.has(r.id + r.kind));
  const list = show === "sug" ? withSug : none;

  const accept = async (r: Row, key: string | null) => {
    const e = await setPersonPlace(r.id, r.kind, { key, label: r.text });
    if (e) toast("⚠ " + e);
    return !e;
  };
  const all = async () => {
    if (!confirm(`${withSug.length} वटा सुझाव एकसाथ स्वीकार गर्ने? (मूल लेखिएको ठेगाना जस्ताको तस्तै रहन्छ)`)) return;
    setBusy(true);
    let ok = 0;
    for (const r of withSug) if (await accept(r, r.sug)) ok++;
    setBusy(false);
    toast(`✅ ${ok} ठाउँ मिलाइयो`);
  };

  return (
    <div className="card">
      <h3>📍 ठाउँ मिलान</h3>
      <p className="mut">पुराना लेखिएका जन्मस्थान/ठेगानालाई जिल्ला वा देशसँग जोड्ने। मिलाएपछि मात्र तथ्यांकको नक्सामा सही देखिन्छ। मूल पाठ नमेटिने।</p>
      <div className="ovseg" role="group">
        <button className={show === "sug" ? "on" : ""} onClick={() => setShow("sug")}>सुझाव भएका ({withSug.length})</button>
        <button className={show === "none" ? "on" : ""} onClick={() => setShow("none")}>नचिनिएका ({none.length})</button>
      </div>
      {show === "sug" && withSug.length > 0 && <div className="row"><button disabled={busy} onClick={all}>सबै सुझाव स्वीकार ({withSug.length})</button></div>}
      {list.length === 0 && <p className="mut">यहाँ केही बाँकी छैन।</p>}
      {list.slice(0, 60).map((r) => {
        const p = byId[r.id];
        const k = r.id + r.kind;
        return (
          <div className="plc-row" key={k}>
            <div>
              <b>{dispName(p)}</b> <small>{r.kind === "birth" ? "जन्मस्थान" : "ठेगाना"}</small>
              <div className="mut">“{r.text}”{r.sug ? <> → <b>{PLACE_BY_KEY[r.sug]?.level === "city" ? `${PLACE_BY_KEY[r.sug].name} (${displayPlace(PLACE_BY_KEY[r.sug]).name})` : PLACE_BY_KEY[r.sug]?.name}</b></> : r.abroad ? " → विदेश (देश छान्नुपर्ने)" : ""}</div>
            </div>
            <div className="row">
              {r.sug && <button disabled={busy} onClick={() => accept(r, r.sug)}>✔</button>}
              <button className="ghost" onClick={() => { setPickFor(pickFor === k ? null : k); setQ(""); }}>अर्को</button>
              <button className="ghost" onClick={() => setSkip((s) => new Set(s).add(k))}>छोड्ने</button>
            </div>
            {pickFor === k && (
              <div className="plc-list">
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="जिल्ला / देश खोज्नुहोस्" autoFocus />
                {searchPlaces(q, 6).map((x) => (
                  <button key={x.key} type="button" className="ghost plc-opt" onClick={async () => { if (await accept(r, x.key)) setPickFor(null); }}>{x.name}</button>
                ))}
              </div>
            )}
          </div>
        );
      })}
      {list.length > 60 && <p className="mut">अझै {list.length - 60} बाँकी — यी मिलाएपछि थप देखिन्छन्।</p>}
    </div>
  );
}
