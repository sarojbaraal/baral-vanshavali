"use client";
// One form for everything about where a person lives: स्थायी ठेगाना (the home they settled at), हालको (अस्थायी) ठेगाना — filled in automatically when it
// is the same — जन्मस्थान, and the places they lived before (बसाइँसराइ). Each place can be found by name, by GPS, or on a zoomable map; an exact
// point is optional and stays private (the person, their stewards and admins).
import React, { useState } from "react";
import { useVansh } from "./VanshContext";
import { PlaceMapPicker } from "./PlaceMapPicker";
import type { VPerson } from "@/lib/vansh/types";
import { PLACE_BY_KEY, placeOf, searchPlaces, type Place, type PlaceKind, type PRow } from "@/lib/vansh/places";
import { districtAt, nearestCountry, nearestLocals } from "@/lib/vansh/geo";
import { dispName } from "@/lib/vansh/text";

interface Val { key: string | null; text: string; lat: number | null; lon: number | null }
const EMPTY: Val = { key: null, text: "", lat: null, lon: null };
const fromRow = (r?: PRow | null, legacy?: string | null): Val =>
  r && !r.hidden ? { key: r.key, text: r.label || (r.key ? PLACE_BY_KEY[r.key]?.name || "" : ""), lat: r.lat ?? null, lon: r.lon ?? null }
  : r?.hidden ? { key: r.key, text: r.label || "", lat: r.lat ?? null, lon: r.lon ?? null }
  : legacy?.trim() ? { key: (() => { const g = placeOf(legacy); return g && g !== "abroad" ? g.key : null; })(), text: legacy.trim(), lat: null, lon: null } : EMPTY;
const sameVal = (a: Val, b: Val) => a.key === b.key && a.text.trim() === b.text.trim();
const kindLabel = (p: Place) => (p.level === "city" ? `${p.parent} · ${p.kind === "म" ? "महानगर" : p.kind === "उ" ? "उप-महानगर" : p.kind === "न" ? "नगर" : p.kind === "गा" ? "गाउँपालिका" : "ठाउँ"}` : p.level === "country" ? "विदेश" : `${p.province} प्रदेश · जिल्ला`);
/** the written address after a place is chosen: keep what is already written, add the place (and its district) when it is not in the text yet */
const withPlace = (text: string, p: Place) => {
  const add = p.level === "city" ? `${p.name}, ${p.parent}` : p.name;
  if (!text.trim()) return add;
  return text.includes(p.name) ? text : `${text.trim().replace(/,\s*$/, "")}, ${add}`;
};

function PlaceField({ v, onChange }: { v: Val; onChange: (v: Val) => void }) {
  const [q, setQ] = useState("");
  const [map, setMap] = useState(false);
  const [sug, setSug] = useState<Place[]>([]);
  const [gpsMsg, setGpsMsg] = useState("");
  const hits = q.trim().length >= 1 ? searchPlaces(q, 6) : [];
  const chosen = v.key ? PLACE_BY_KEY[v.key] : undefined;
  const choose = (p: Place) => { onChange({ ...v, key: p.key, text: withPlace(v.text, p) }); setQ(""); setSug([]); };
  const point = (lat: number, lon: number) => {
    const d = districtAt(lat, lon);
    if (d) {
      const near = nearestLocals(lat, lon, 3, d);
      setSug(near);
      const dp = PLACE_BY_KEY[d];
      onChange({ ...v, lat: +lat.toFixed(5), lon: +lon.toFixed(5), key: v.key && PLACE_BY_KEY[v.key]?.level === "city" && PLACE_BY_KEY[v.key].parent === d ? v.key : d, text: v.text.trim() ? (v.text.includes(d) ? v.text : withPlace(v.text, dp)) : dp.name });
    } else {
      const c = nearestCountry(lat, lon);
      setSug(c ? [c] : []);
      onChange({ ...v, lat: +lat.toFixed(5), lon: +lon.toFixed(5) });
    }
  };
  const gps = () => {
    if (!navigator.geolocation) return setGpsMsg("यो यन्त्रमा GPS छैन।");
    setGpsMsg("GPS खोज्दैछ…");
    navigator.geolocation.getCurrentPosition(
      (pos) => { setGpsMsg(`सही बिन्दु पाइयो (±${Math.round(pos.coords.accuracy)} मि.)`); point(pos.coords.latitude, pos.coords.longitude); },
      (e) => setGpsMsg(e.code === 1 ? "GPS को अनुमति दिइएन।" : "GPS बाट ठाउँ पाइएन।"),
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };
  return (
    <div className="adr-field">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="नगर / गाउँपालिका / जिल्ला / देश खोज्नुहोस्" aria-label="ठाउँ खोज्नुहोस्" />
      {hits.length > 0 && <div className="plc-list">{hits.map((x) => <button key={x.key} type="button" className="ghost plc-opt" onClick={() => choose(x)}><b>{x.name}</b> <small>{kindLabel(x)}</small></button>)}</div>}
      {chosen && <p className="adr-chip">✅ <b>{chosen.name}</b> <small>{kindLabel(chosen)}</small> <button type="button" className="ghost" onClick={() => onChange({ ...v, key: null })} aria-label="ठाउँ हटाउने">✕</button></p>}
      <input value={v.text} onChange={(e) => onChange({ ...v, text: e.target.value, key: (() => { const g = placeOf(e.target.value); return g && g !== "abroad" ? g.key : v.key && PLACE_BY_KEY[v.key] && e.target.value.includes(PLACE_BY_KEY[v.key].name) ? v.key : null; })() })} placeholder="पुरा ठेगाना: वडा, टोल, घर, नगर, जिल्ला" aria-label="पुरा ठेगाना" />
      <div className="row">
        <button type="button" className="ghost" onClick={gps}>📍 GPS बाट</button>
        <button type="button" className="ghost" onClick={() => setMap(!map)}>{map ? "नक्सा बन्द" : "🗺 नक्सामा छान्ने"}</button>
      </div>
      {gpsMsg && <small className="mut">{gpsMsg}</small>}
      {map && <PlaceMapPicker pin={v.lat != null && v.lon != null ? { lat: v.lat, lon: v.lon } : null} onPick={point} onLocal={(p) => { choose(p); onChange({ ...v, key: p.key, text: withPlace(v.text, p), lat: p.pt?.lat ?? v.lat, lon: p.pt?.lon ?? v.lon }); }} />}
      {sug.length > 0 && <div className="plc-list"><small className="mut">यही हो?</small>{sug.map((x) => <button key={x.key} type="button" className="ghost plc-opt" onClick={() => choose(x)}><b>{x.name}</b> <small>{kindLabel(x)}</small></button>)}</div>}
      {v.lat != null && v.lon != null && (
        <small className="mut">📌 सही बिन्दु: {v.lat}, {v.lon} — तपाईं, परिवारको स्टुअर्ड र एडमिनले मात्र देख्छन्; तथ्यांकमा जिल्ला मात्र देखिन्छ। <button type="button" className="ghost" onClick={() => onChange({ ...v, lat: null, lon: null })}>हटाउने</button></small>
      )}
    </div>
  );
}

const yr = (s: string) => { const t = s.trim().replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d))); return t ? Number(t) : null; };

export function AddressDialog({ p }: { p: VPerson }) {
  const { personPlaces, placeHistory, setPersonPlace, setPlaceSince, addPlaceHistory, deletePlaceHistory, closeDialog, toast } = useVansh();
  const mine = personPlaces[p.id] || {};
  const [perm, setPerm] = useState<Val>(() => fromRow(mine.permanent));
  const [cur, setCur] = useState<Val>(() => fromRow(mine.residence, p.address));
  const [birth, setBirth] = useState<Val>(() => fromRow(mine.birth, p.birth_place));
  const initPerm = fromRow(mine.permanent);
  const [sameCur, setSameCur] = useState(() => !mine.residence && !p.address?.trim() ? true : !!mine.permanent && sameVal(initPerm, fromRow(mine.residence, p.address)));
  const [sameBirth, setSameBirth] = useState(() => !!mine.permanent && !!mine.birth && sameVal(initPerm, fromRow(mine.birth)));
  const sinceRow = placeHistory.find((r) => r.p === p.id && r.k === "permanent" && r.cur);
  const [since, setSince] = useState(sinceRow?.from ? String(sinceRow.from) : "");
  const [hide, setHide] = useState(!!(mine.permanent?.hidden || mine.residence?.hidden || mine.birth?.hidden));
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const past = placeHistory.filter((r) => r.p === p.id && r.k === "residence" && !r.cur);
  const [hq, setHq] = useState("");
  const [hpick, setHpick] = useState<Place | null>(null);
  const [hfrom, setHfrom] = useState("");
  const [hto, setHto] = useState("");

  const eff = (v: Val, same: boolean): Val => (same ? perm : v);
  const put = async (kind: PlaceKind, v: Val) => {
    const empty = !v.key && !v.text.trim();
    return setPersonPlace(p.id, kind, empty ? {} : { key: v.key, label: v.text.trim() || null, hidden: hide, lat: v.lat, lon: v.lon });
  };
  const save = async () => {
    const s = yr(since);
    if (s !== null && !Number.isInteger(s)) return setErr("कहिलेदेखि बसेको वर्ष BS मा लेख्नुहोस् (जस्तै २०६०)");
    setBusy(true); setErr("");
    let e: string | null = await put("permanent", perm);
    if (!e) e = await put("residence", eff(cur, sameCur));
    if (!e) e = await put("birth", eff(birth, sameBirth));
    if (!e && perm.key || perm.text.trim()) { if (!e) e = await setPlaceSince(p.id, s, "permanent"); }
    setBusy(false);
    if (e) return setErr(e);
    toast("✅ ठेगाना सुरक्षित भयो");
    closeDialog();
  };
  const addPast = async () => {
    const t = yr(hto);
    if (t === null || !Number.isInteger(t)) return setErr("कुन वर्षसम्म (BS) लेख्नुहोस्");
    if (!hpick && !hq.trim()) return setErr("ठाउँ चाहिन्छ");
    const f = yr(hfrom);
    setBusy(true);
    const e = await addPlaceHistory(p.id, { key: hpick?.key ?? null, label: hpick ? null : hq.trim(), from: f, to: t });
    setBusy(false);
    if (e) return setErr(e);
    setErr(""); setHq(""); setHpick(null); setHfrom(""); setHto("");
  };
  const nm = (r: { key: string | null; label: string | null }) => (r.key && PLACE_BY_KEY[r.key] ? PLACE_BY_KEY[r.key].name : r.label || "—");

  return (
    <>
      <h3>ठेगाना र बसाइँसराइ — {dispName(p)}</h3>
      <fieldset className="plc-fs">
        <legend>🏠 स्थायी ठेगाना (घर / बसाइँ गरेर बसेको ठाउँ)</legend>
        <PlaceField v={perm} onChange={setPerm} />
        <label>यहाँ कहिलेदेखि बसेको (BS वर्ष, थाहा भए)<input className="yr" inputMode="numeric" value={since} onChange={(e) => setSince(e.target.value)} placeholder="२०६०" /></label>
      </fieldset>
      <fieldset className="plc-fs">
        <legend>📍 हालको (अस्थायी) ठेगाना</legend>
        <label className="chk"><input type="checkbox" checked={sameCur} onChange={(e) => setSameCur(e.target.checked)} /> स्थायी ठेगाना नै हो (आफैँ भरिन्छ)</label>
        {!sameCur && <PlaceField v={cur} onChange={setCur} />}
      </fieldset>
      <fieldset className="plc-fs">
        <legend>📌 जन्मस्थान</legend>
        <label className="chk"><input type="checkbox" checked={sameBirth} onChange={(e) => setSameBirth(e.target.checked)} /> स्थायी ठेगाना नै हो</label>
        {!sameBirth && <PlaceField v={birth} onChange={setBirth} />}
      </fieldset>
      <label className="chk"><input type="checkbox" checked={hide} onChange={(e) => setHide(e.target.checked)} /> मेरा ठाउँ तथ्यांकको नक्सामा नदेखाउने</label>
      <div className="msg">{err}</div>
      <div className="row">
        <button data-save disabled={busy} onClick={save}>{busy ? "सुरक्षित गर्दै…" : "सुरक्षित गर्ने"}</button>
        <button className="ghost" onClick={closeDialog}>रद्द</button>
      </div>
      <fieldset className="plc-fs">
        <legend>🕰 बसाइँसराइ — स्थायी ठेगानामा आउनुअघि बसेका ठाउँ</legend>
        <p className="mut">कहाँबाट कहाँ सर्नुभयो भन्ने देखिन्छ। थपेपछि तुरुन्तै सुरक्षित हुन्छ।</p>
        {past.map((r) => (
          <div className="row" key={r.id}><span><b>{nm(r)}</b> <small>{r.from ?? "?"} – {r.to}</small></span><button type="button" className="ghost" disabled={busy} onClick={async () => { const e = await deletePlaceHistory(r.id); if (e) setErr(e); }}>हटाउने</button></div>
        ))}
        <input value={hpick ? hpick.name : hq} onChange={(e) => { setHpick(null); setHq(e.target.value); }} placeholder="कहाँ बस्नुभएको (नगर / जिल्ला / देश)" />
        {!hpick && hq.trim() && <div className="plc-list">{searchPlaces(hq, 4).map((x) => <button key={x.key} type="button" className="ghost plc-opt" onClick={() => setHpick(x)}><b>{x.name}</b> <small>{kindLabel(x)}</small></button>)}</div>}
        <div className="row">
          <input className="yr" inputMode="numeric" value={hfrom} onChange={(e) => setHfrom(e.target.value)} placeholder="देखि" aria-label="सुरु वर्ष (BS)" />
          <input className="yr" inputMode="numeric" value={hto} onChange={(e) => setHto(e.target.value)} placeholder="सम्म" aria-label="अन्त्य वर्ष (BS)" />
          <button type="button" disabled={busy} onClick={addPast}>थप्ने</button>
        </div>
      </fieldset>
    </>
  );
}
