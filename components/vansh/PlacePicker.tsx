"use client";
// Place entry — three ways to say where someone was born / lives, all saved the same way (a gazetteer key, or free text kept for the admin to match):
//  1. type a name → suggestions   2. tap the map of Nepal → nearest districts   3. write it by hand (kept as text, matched later from Admin → ठाउँ मिलान).
import React, { useMemo, useRef, useState } from "react";
import { useVansh } from "./VanshContext";
import type { VPerson } from "@/lib/vansh/types";
import { DISTRICT_PATH, NEPAL_PATH } from "@/lib/vansh/nepalGeo";
import { PLACES, PLACE_BY_KEY, displayPlace, nearestDistricts, placeOf, searchPlaces, type Place, type PlaceKind } from "@/lib/vansh/places";
import { dispName } from "@/lib/vansh/text";

const SC = 84, KX = 0.88, LON0 = 80, LAT1 = 30.5;
const px = (lon: number) => (lon - LON0) * KX * SC;
const py = (lat: number) => (LAT1 - lat) * SC;
const MW = Math.round(px(88.3)), MH = Math.round(py(26.3));
const KIND_L: Record<PlaceKind, string> = { birth: "जन्मस्थान", residence: "हाल बसेको ठाउँ", origin: "पुर्ख्यौली थलो" };
const lvl = (p: Place) => (p.level === "district" ? `${p.province} प्रदेश` : p.level === "city" ? `${p.parent} जिल्ला` : "विदेश");

/** Residence history: where the person lived before, with BS years. Only for "हाल बसेको ठाउँ". */
export function HistoryBox({ p }: { p: VPerson }) {
  const { placeHistory, addPlaceHistory, deletePlaceHistory, setPlaceSince, setPersonPlace, personPlaces, toast } = useVansh();
  const mine = placeHistory.filter((r) => r.p === p.id && r.k === "residence");
  const cur = mine.find((r) => r.cur);
  const past = mine.filter((r) => !r.cur);
  const [q, setQ] = useState("");
  const [pick, setPick] = useState<Place | null>(null);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [since, setSince] = useState(cur?.from ? String(cur.from) : "");
  const [busy, setBusy] = useState(false);
  const yr = (v: string) => (v.trim() ? Number(v.trim().replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d)))) : null);
  const nm = (r: { key: string | null; label: string | null }) => (r.key && PLACE_BY_KEY[r.key] ? PLACE_BY_KEY[r.key].name : r.label || "—");
  const run = async (f: () => Promise<string | null>, ok: string) => {
    setBusy(true);
    const e = await f();
    setBusy(false);
    toast(e ? "⚠ " + e : ok);
    return !e;
  };
  const add = async () => {
    const t = yr(to);
    if (t === null || !Number.isInteger(t)) return toast("⚠ कुन वर्षसम्म (BS) लेख्नुहोस्");
    if (!pick && !q.trim()) return toast("⚠ ठाउँ चाहिन्छ");
    const f = yr(from);
    if (f !== null && !Number.isInteger(f)) return toast("⚠ सुरु वर्ष अमान्य");
    if (await run(() => addPlaceHistory(p.id, { key: pick?.key ?? null, label: pick ? null : q.trim(), from: f, to: t }), "✅ इतिहास थपियो")) {
      setQ(""); setPick(null); setFrom(""); setTo("");
    }
  };
  return (
    <div className="plc-hist">
      <h4>🕰 बसोबासको इतिहास</h4>
      <p className="mut">हालको ठाउँमा कहिलेदेखि (BS वर्ष) — अहिलेसम्म बसिरहेको मानिन्छ:</p>
      <div className="row">
        <input className="yr" inputMode="numeric" value={since} onChange={(e) => setSince(e.target.value)} placeholder="२०७०" aria-label="हालको ठाउँमा सुरु वर्ष" />
        <button type="button" className="ghost" disabled={busy} onClick={() => { const v = yr(since); if (v !== null && !Number.isInteger(v)) return toast("⚠ वर्ष अमान्य"); run(async () => {
            // the "since" year hangs on the current place: make that row first (from the written address) when it does not exist yet
            if (!personPlaces[p.id]?.residence) {
              const g = placeOf(p.address);
              const e0 = await setPersonPlace(p.id, "residence", { key: g && g !== "abroad" ? g.key : null, label: p.address?.trim() || null });
              if (e0) return e0;
            }
            return setPlaceSince(p.id, v);
          }, "✅ सुरक्षित भयो"); }}>सुरक्षित</button>
      </div>
      {past.length > 0 && <p className="mut">पहिले बसेका:</p>}
      {past.map((r) => (
        <div className="row" key={r.id}>
          <span><b>{nm(r)}</b> <small>{r.from ?? "?"} – {r.to}</small></span>
          <button type="button" className="ghost" disabled={busy} onClick={() => run(() => deletePlaceHistory(r.id), "✅ हटाइयो")}>हटाउने</button>
        </div>
      ))}
      <p className="mut">पहिले बसेको ठाउँ थप्ने:</p>
      <input value={pick ? pick.name : q} onChange={(e) => { setPick(null); setQ(e.target.value); }} placeholder="जिल्ला / सहर / देश (वा जस्तो छ त्यस्तै लेख्ने)" />
      {!pick && q.trim() && (
        <div className="plc-list">{searchPlaces(q, 4).map((x) => <button key={x.key} type="button" className="ghost plc-opt" onClick={() => setPick(x)}><b>{x.name}</b> <small>{lvl(x)}</small></button>)}</div>
      )}
      <div className="row">
        <input className="yr" inputMode="numeric" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="देखि" aria-label="सुरु वर्ष (BS)" />
        <input className="yr" inputMode="numeric" value={to} onChange={(e) => setTo(e.target.value)} placeholder="सम्म" aria-label="अन्त्य वर्ष (BS)" />
        <button type="button" disabled={busy} onClick={add}>थप्ने</button>
      </div>
    </div>
  );
}

export function PlaceDialog({ p, kind }: { p: VPerson; kind: PlaceKind }) {
  const { personPlaces, setPersonPlace, closeDialog, toast } = useVansh();
  const cur = personPlaces[p.id]?.[kind];
  const legacy = kind === "birth" ? p.birth_place : kind === "residence" ? p.address : "";
  const [mode, setMode] = useState<"search" | "map" | "text">("search");
  const [q, setQ] = useState("");
  const [text, setText] = useState(cur?.label || (cur?.key ? "" : legacy || ""));
  const [near, setNear] = useState<Place[]>([]);
  const [pin, setPin] = useState<[number, number] | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const hits = useMemo(() => searchPlaces(q, 8), [q]);
  const countries = useMemo(() => PLACES.filter((x) => x.level === "country"), []);
  const curPlace = cur?.key ? PLACE_BY_KEY[cur.key] : undefined;

  const save = async (v: { key?: string | null; label?: string | null; hidden?: boolean }, msg = "✅ ठाउँ सुरक्षित भयो") => {
    setBusy(true);
    const e = await setPersonPlace(p.id, kind, v);
    setBusy(false);
    if (e) return setErr(e);
    toast(msg);
    closeDialog();
  };
  const tap = (e: React.MouseEvent<SVGSVGElement>) => {
    const r = svg.current!.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * MW;
    const y = ((e.clientY - r.top) / r.height) * MH;
    const lon = x / (KX * SC) + LON0, lat = LAT1 - y / SC;
    setPin([x, y]);
    const hit = (e.target as SVGElement).getAttribute?.("data-d");
    const d = hit ? PLACE_BY_KEY[hit] : undefined;
    // the tapped district first, then its neighbours
    setNear(d ? [d, ...nearestDistricts(lat, lon, 4).filter((x) => x.key !== d.key)].slice(0, 4) : nearestDistricts(lat, lon, 4));
  };
  const Pick = ({ x }: { x: Place }) => (
    <button type="button" className="ghost plc-opt" disabled={busy} onClick={() => save({ key: x.key })}>
      <b>{x.name}</b> <small>{lvl(x)}</small>
    </button>
  );
  const guess = placeOf(text);

  return (
    <>
      <h3>{KIND_L[kind]} — {dispName(p)}</h3>
      <p className="mut">
        अहिले: <b>{cur?.hidden ? "नक्सामा नदेखाउने" : curPlace ? curPlace.name : cur?.label || legacy || "तोकिएको छैन"}</b>
      </p>
      <div className="ovseg" role="group" aria-label="ठाउँ राख्ने तरिका">
        <button className={mode === "search" ? "on" : ""} aria-pressed={mode === "search"} onClick={() => setMode("search")}>🔎 खोज्ने</button>
        <button className={mode === "map" ? "on" : ""} aria-pressed={mode === "map"} onClick={() => setMode("map")}>🗺 नक्सामा</button>
        <button className={mode === "text" ? "on" : ""} aria-pressed={mode === "text"} onClick={() => setMode("text")}>✍ आफैँ लेख्ने</button>
      </div>

      {mode === "search" && (
        <>
          <label>
            जिल्ला, सहर वा देशको नाम
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="जस्तै: काठ, kavre, जापान" autoFocus />
          </label>
          <div className="plc-list">
            {hits.map((x) => <Pick key={x.key} x={x} />)}
            {q.trim() && hits.length === 0 && <p className="mut">नभेटिएको भए “आफैँ लेख्ने” प्रयोग गर्नुहोस् — एडमिनले पछि मिलाउँछन्।</p>}
          </div>
        </>
      )}

      {mode === "map" && (
        <>
          <p className="mut">नक्सामा आफ्नो जिल्ला थिच्नुहोस् — त्यो जिल्ला र नजिकका जिल्ला तल देखिन्छन्।</p>
          <svg ref={svg} viewBox={`0 0 ${MW} ${MH}`} className="nmap plc-map" onClick={tap} role="img" aria-label="नेपालको नक्सा — थिचेर ठाउँ छान्ने">
            <path d={NEPAL_PATH} fill="color-mix(in srgb, var(--cy, #313d24) 7%, transparent)" />
            {Object.entries(DISTRICT_PATH).map(([d, path]) => (
              <path key={d} data-d={d} d={path} fill={near[0]?.name === d ? "color-mix(in srgb, var(--mg, #c2762b) 45%, transparent)" : "transparent"} stroke="var(--cy, #313d24)" strokeOpacity=".3" strokeWidth=".6" strokeLinejoin="round" />
            ))}
            <path d={NEPAL_PATH} fill="none" stroke="var(--cy, #313d24)" strokeWidth="1.6" strokeLinejoin="round" pointerEvents="none" />
            {pin && <circle cx={pin[0]} cy={pin[1]} r="7" fill="var(--mg, #c2762b)" stroke="#fff" strokeWidth="2" />}
          </svg>
          <div className="plc-list">{near.map((x) => <Pick key={x.key} x={x} />)}</div>
          <details>
            <summary>विदेशमा हुनुहुन्छ?</summary>
            <div className="plc-list">{countries.map((x) => <Pick key={x.key} x={x} />)}</div>
          </details>
        </>
      )}

      {mode === "text" && (
        <>
          <label>
            ठेगाना जस्तो छ त्यस्तै लेख्नुहोस्
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="जस्तै: वडा ५, धरान, सुनसरी" />
          </label>
          {guess && guess !== "abroad" && <p className="mut">चिनिएको ठाउँ: <b>{displayPlace(guess).name}</b> — नक्सामा यही देखिन्छ।</p>}
          {guess === "abroad" && <p className="mut">विदेश जस्तो देखिन्छ — देश छान्न “नक्सामा” बाट छान्नुहोस्।</p>}
          {text.trim() && !guess && <p className="mut">नक्सामा नदेखिन सक्छ; एडमिनले पछि मिलाउँछन्।</p>}
          <div className="row">
            <button data-save disabled={busy || !text.trim()} onClick={() => save({ key: guess && guess !== "abroad" ? guess.key : null, label: text.trim() })}>सुरक्षित गर्ने</button>
          </div>
        </>
      )}

      {kind === "residence" && p.is_living !== false && cur && !cur.hidden && <HistoryBox p={p} />}
      <div className="msg">{err}</div>
      <div className="row">
        {cur && !cur.hidden && <button className="ghost" disabled={busy} onClick={() => save({ hidden: true }, "✅ नक्सामा देखिँदैन")}>🙈 नक्सामा नदेखाउने</button>}
        {cur && <button className="ghost" disabled={busy} onClick={() => save({}, "✅ हटाइयो")}>हटाउने</button>}
        <button className="ghost" onClick={closeDialog}>रद्द</button>
      </div>
    </>
  );
}

/** A text field for a place / address that helps while typing: after a comma the last word is matched against known districts, towns and countries
 *  (tap one to write its proper name), and a line under it says whether the whole text is recognised on the map — what is not is left for the admin. */
export function AddressInput({ value, onChange, placeholder, hint }: { value: string; onChange: (v: string) => void; placeholder?: string; hint?: string }) {
  const parts = value.split(",");
  const last = parts[parts.length - 1].trim();
  const sug = last.length >= 2 ? searchPlaces(last, 4).filter((x) => x.name !== last) : [];
  const hit = value.trim() ? placeOf(value) : null;
  const pick = (x: Place) => onChange([...parts.slice(0, -1).map((t) => t.trim()), x.name].filter(Boolean).join(", "));
  return (
    <>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder || "टोल / घर, वडा, नगर, जिल्ला"} />
      {sug.length > 0 && (
        <span className="plc-sug" role="listbox" aria-label="ठाउँको सुझाव">
          {sug.map((x) => <button key={x.key} type="button" className="ghost" onClick={() => pick(x)}>{x.name} <small>{x.level === "city" ? x.parent : x.level === "country" ? "विदेश" : "जिल्ला"}</small></button>)}
        </span>
      )}
      {value.trim() && (
        <small className={hit ? "plc-ok" : "plc-no"}>
          {hit === "abroad" ? "🌏 विदेश जस्तो देखियो — देशको नाम लेख्नुहोस्" : hit ? `✅ नक्सामा चिनियो: ${displayPlace(hit).name}${hit.level === "city" ? ` (${hit.name})` : ""}` : "⚠ नक्सामा चिनिएन — एडमिनले पछि मिलाउँछन्"}
        </small>
      )}
      {hint && <small className="mut">{hint}</small>}
    </>
  );
}
