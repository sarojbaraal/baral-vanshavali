"use client";
// Admin → ठाउँ मिलान: people who have old free-text birthplace / address but no saved place yet. The name-match is only a suggestion until accepted.
import React, { useMemo, useState } from "react";
import { useVansh } from "./VanshContext";
import { PLACE_BY_KEY, displayPlace, norm, placeOf, searchPlaces, type PlaceKind } from "@/lib/vansh/places";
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
  // rows saved earlier at district level whose own text now names a town inside that district (e.g. "ईटहरी -४, सुनसरी" saved as सुनसरी)
  const upgrades = useMemo(() => {
    const out: { id: string; kind: PlaceKind; key: string; label: string }[] = [];
    Object.entries(personPlaces).forEach(([id, kinds]) => (["birth", "residence"] as const).forEach((kind) => {
      const row = kinds[kind];
      if (!row?.key || !row.label || PLACE_BY_KEY[row.key]?.level !== "district") return;
      const r = placeOf(row.label);
      if (r && r !== "abroad" && r.level === "city" && r.parent === row.key) out.push({ id, kind, key: r.key, label: row.label });
    }));
    return out;
  }, [personPlaces]);
  const upgradeAll = async () => {
    setBusy(true);
    let ok = 0;
    for (const u of upgrades) if (!(await setPersonPlace(u.id, u.kind, { key: u.key, label: u.label }))) ok++;
    setBusy(false);
    toast(`✅ ${ok} ठाउँ अझ नजिकको बनाइयो`);
  };
  const withSug = rows.filter((r) => r.sug && !skip.has(r.id + r.kind));
  const none = rows.filter((r) => !r.sug && !skip.has(r.id + r.kind));
  // the same text written by several people is one question: group them, answer once
  const groups = useMemo(() => {
    const m = new Map<string, { text: string; rows: Row[] }>();
    none.forEach((r) => (m.get(norm(r.text)) || m.set(norm(r.text), { text: r.text, rows: [] }).get(norm(r.text))!).rows.push(r));
    return [...m.values()].sort((a, b) => b.rows.length - a.rows.length);
  }, [none]);
  const list = show === "sug" ? withSug : none;
  const setGroup = async (rows: Row[], key: string, k: string) => {
    setBusy(true);
    let ok = 0;
    for (const r of rows) if (await accept(r, key)) ok++;
    setBusy(false);
    toast(`✅ ${ok} जनाको ठाउँ मिलाइयो`);
    setPickFor(null);
    void k;
  };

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
        <button className={show === "none" ? "on" : ""} onClick={() => setShow("none")}>नचिनिएका ({none.length} · {groups.length} फरक पाठ)</button>
      </div>
      {upgrades.length > 0 && <div className="row"><button disabled={busy} onClick={upgradeAll}>🏘 {upgrades.length} जनाको जिल्ला-मात्र ठाउँ सहर/टोलसम्म अपग्रेड गर्ने</button></div>}
      {show === "sug" && withSug.length > 0 && <div className="row"><button disabled={busy} onClick={all}>सबै सुझाव स्वीकार ({withSug.length})</button></div>}
      {list.length === 0 && <p className="mut">यहाँ केही बाँकी छैन।</p>}
      {show === "none" && groups.slice(0, 60).map((gr) => {
        const k = "g:" + norm(gr.text);
        const names = gr.rows.slice(0, 3).map((r) => dispName(byId[r.id])).join(", ");
        return (
          <div className="plc-row" key={k}>
            <div>
              <b>“{gr.text}”</b> <small>{gr.rows.length} जना</small>
              <div className="mut">{names}{gr.rows.length > 3 ? " …" : ""}</div>
              {gr.rows[0].abroad && <div className="mut">विदेश जस्तो देखिन्छ — देश छान्नुहोस्।</div>}
            </div>
            <div className="row">
              <button onClick={() => { setPickFor(pickFor === k ? null : k); setQ(""); }}>जिल्ला / देश छान्ने</button>
              <button className="ghost" onClick={() => setSkip((x) => { const n = new Set(x); gr.rows.forEach((r) => n.add(r.id + r.kind)); return n; })}>छोड्ने</button>
            </div>
            {pickFor === k && (
              <div className="plc-list">
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="जिल्ला / देश खोज्नुहोस्" autoFocus />
                {searchPlaces(q, 6).map((x) => (
                  <button key={x.key} type="button" className="ghost plc-opt" disabled={busy} onClick={() => setGroup(gr.rows, x.key, k)}>{x.name}</button>
                ))}
              </div>
            )}
          </div>
        );
      })}
      {show === "sug" && list.slice(0, 60).map((r) => {
        const p = byId[r.id];
        const k = r.id + r.kind;
        return (
          <div className="plc-row" key={k}>
            <div>
              <b>{dispName(p)}</b> <small>{r.kind === "birth" ? "जन्मस्थान" : "ठेगाना"}</small>
              <div className="mut">“{r.text}”{r.sug ? <> → <b>{PLACE_BY_KEY[r.sug]?.level === "city" ? `${PLACE_BY_KEY[r.sug].name} (${displayPlace(PLACE_BY_KEY[r.sug]).name})` : PLACE_BY_KEY[r.sug]?.name}</b></> : ""}</div>
            </div>
            <div className="row">
              {r.sug && <button disabled={busy} onClick={() => accept(r, r.sug)}>✔</button>}
              <button className="ghost" onClick={() => { setPickFor(pickFor === k ? null : k); setQ(""); }}>अर्को</button>
              <button className="ghost" onClick={() => setSkip((x) => new Set(x).add(k))}>छोड्ने</button>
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
      {(show === "none" ? groups.length : list.length) > 60 && <p className="mut">अझै {(show === "none" ? groups.length : list.length) - 60} बाँकी — यी मिलाएपछि थप देखिन्छन्।</p>}
    </div>
  );
}
