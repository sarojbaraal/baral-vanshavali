"use client";
// The address part of the person form: स्थायी ठेगाना and हालको (अस्थायी) ठेगाना side by side (stacked on a phone), जन्मस्थान, and the
// बसाइँसराइ timeline — all inside the same form, saved together with the rest through one request (payload.places).
// "Find a place" (rounded, 🔎, tinted) and "write the street / tol" (plain box) are deliberately different looking fields.
import React, { useMemo, useState } from "react";
import { useVansh } from "./VanshContext";
import { PlaceMapPicker } from "./PlaceMapPicker";
import { NumInput } from "./ui";
import type { VPerson } from "@/lib/vansh/types";
import { PLACE_BY_KEY, placeOf, searchPlaces, type Place, type PRow } from "@/lib/vansh/places";
import { districtAt, nearestCountry, nearestLocals } from "@/lib/vansh/geo";

export interface Val { key: string | null; detail: string; lat: number | null; lon: number | null }
export interface Stay { key: string | null; label: string; from: string; to: string }
const EMPTY: Val = { key: null, detail: "", lat: null, lon: null };

const placeName = (p: Place) => (p.level === "city" ? `${p.name}, ${p.parent}` : p.name);
const kindLabel = (p: Place) =>
  p.level === "city"
    ? `${p.parent} · ${p.kind === "म" ? "महानगर" : p.kind === "उ" ? "उप-महानगर" : p.kind === "न" ? "नगर" : p.kind === "गा" ? "गाउँपालिका" : "स्थानीय तह"}`
    : p.level === "country" ? "देश" : "जिल्ला";
/** the written address: the street / tol part, then the chosen place */
export const compose = (v: Val) => {
  const p = v.key ? PLACE_BY_KEY[v.key] : undefined;
  return [v.detail.trim().replace(/,\s*$/, ""), p ? placeName(p) : ""].filter(Boolean).join(", ");
};
const isEmpty = (v: Val) => !v.key && !v.detail.trim();
const fromRow = (r?: PRow | null, legacy?: string | null): Val => {
  if (r && (r.key || r.label)) {
    const pl = r.key ? PLACE_BY_KEY[r.key] : undefined;
    let d = r.label || "";
    if (pl) { const i = d.indexOf(pl.name); d = (i >= 0 ? d.slice(0, i) : r.key && !d ? "" : d).replace(/[\s,]+$/, ""); }
    return { key: r.key, detail: d, lat: r.lat ?? null, lon: r.lon ?? null };
  }
  const l = legacy?.trim();
  if (l) { const g = placeOf(l); const pl = g && g !== "abroad" ? g : null; if (pl) { const i = l.indexOf(pl.name); return { key: pl.key, detail: (i > 0 ? l.slice(0, i) : "").replace(/[\s,]+$/, ""), lat: null, lon: null }; } return { ...EMPTY, detail: l }; }
  return EMPTY;
};
const digits = (s: string) => s.trim().replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d)));
const yrOk = (s: string) => !s.trim() || /^\d{4}$/.test(digits(s));

/** one place: find it (search box) → written detail (plain box) → optional GPS / map */
function PlaceField({ v, onChange, id }: { v: Val; onChange: (v: Val) => void; id: string }) {
  const [q, setQ] = useState("");
  const [map, setMap] = useState(false);
  const [sug, setSug] = useState<Place[]>([]);
  const [gpsMsg, setGpsMsg] = useState("");
  const hits = q.trim() ? searchPlaces(q, 6) : [];
  const chosen = v.key ? PLACE_BY_KEY[v.key] : undefined;
  const choose = (p: Place, extra: Partial<Val> = {}) => { onChange({ ...v, ...extra, key: p.key }); setQ(""); setSug([]); };
  const point = (lat: number, lon: number) => {
    const d = districtAt(lat, lon);
    const base = { lat: +lat.toFixed(5), lon: +lon.toFixed(5) };
    if (d) {
      setSug(nearestLocals(lat, lon, 3, d));
      const keep = v.key && PLACE_BY_KEY[v.key]?.level === "city" && PLACE_BY_KEY[v.key].parent === d;
      onChange({ ...v, ...base, key: keep ? v.key : d });
    } else {
      const c = nearestCountry(lat, lon);
      setSug(c ? [c] : []);
      onChange({ ...v, ...base });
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
    <div className="pf">
      {chosen ? (
        <div className="pf-chip" role="status">
          <span>✅ <b>{chosen.name}</b> <small>{kindLabel(chosen)}</small></span>
          <button type="button" className="ghost" onClick={() => onChange({ ...v, key: null, lat: null, lon: null })} aria-label="बदल्ने — ठाउँ">बदल्ने</button>
        </div>
      ) : (
        <div className="pf-find">
          <label htmlFor={id + "-q"}>ठाउँ छान्नुहोस्</label>
          <div className="pf-sbox">
            <span aria-hidden>🔎</span>
            <input id={id + "-q"} type="search" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} placeholder="नगर / गाउँपालिका / जिल्ला / देश" />
          </div>
          {hits.length > 0 && (
            <div className="pf-hits" role="listbox">
              {hits.map((x) => <button key={x.key} type="button" onClick={() => choose(x)}><b>{x.name}</b> <small>{kindLabel(x)}</small></button>)}
            </div>
          )}
          {q.trim() && hits.length === 0 && <small className="mut">नभेटिए पनि हुन्छ — तल टोल / घर लेख्नुहोस्, एडमिनले मिलाउँछन्।</small>}
        </div>
      )}
      <label className="pf-fill" htmlFor={id + "-d"}>
        <span>टोल / घर / चौक <em>(थाहा भए)</em></span>
        <input id={id + "-d"} value={v.detail} onChange={(e) => onChange({ ...v, detail: e.target.value, key: v.key ?? (() => { const g = placeOf(e.target.value); return g && g !== "abroad" ? g.key : null; })() })} placeholder="जस्तै: वडा ४, भेटघाट चौक" />
      </label>
      <div className="pf-tools">
        <button type="button" className="ghost" onClick={gps}>📍 GPS</button>
        <button type="button" className="ghost" onClick={() => setMap(!map)} aria-expanded={map}>{map ? "नक्सा बन्द" : "🗺 नक्सामा"}</button>
        {v.lat != null && <small className="mut">📌 सही बिन्दु राखिएको (गोप्य)</small>}
      </div>
      {gpsMsg && <small className="mut">{gpsMsg}</small>}
      {map && (
        <PlaceMapPicker
          pin={v.lat != null && v.lon != null ? { lat: v.lat, lon: v.lon } : null}
          onPick={point}
          onLocal={(p) => choose(p, { lat: p.pt?.lat ?? v.lat, lon: p.pt?.lon ?? v.lon })}
        />
      )}
      {sug.length > 0 && (
        <div className="pf-hits"><small className="mut">यही हो?</small>{sug.map((x) => <button key={x.key} type="button" onClick={() => choose(x)}><b>{x.name}</b> <small>{kindLabel(x)}</small></button>)}</div>
      )}
    </div>
  );
}

export interface PlacesState {
  perm: Val; cur: Val; birth: Val; sameCur: boolean; sameBirth: boolean; permSince: string; curSince: string; hide: boolean; stays: Stay[];
}
type Initial = PlacesState;
const rowKey = (r: { key: string | null; label: string | null }) => (r.key && PLACE_BY_KEY[r.key] ? PLACE_BY_KEY[r.key].name : r.label || "");

/** all the address state of the form + what to send. `address` / `birthPlace` keep the old text columns in step. */
export function usePlaces(p: VPerson | null, legacyAddress: string, legacyBirth: string) {
  const { personPlaces, placeHistory } = useVansh();
  const init = useMemo<Initial>(() => {
    const mine = (p && personPlaces[p.id]) || {};
    const perm = fromRow(mine.permanent);
    const cur = fromRow(mine.residence, legacyAddress);
    const birth = fromRow(mine.birth, legacyBirth);
    const rows = p ? placeHistory.filter((r) => r.p === p.id && r.k === "residence") : [];
    const since = (k: "permanent" | "residence") => { const r = p ? placeHistory.find((x) => x.p === p.id && x.k === k && x.cur) : undefined; return r?.from ? String(r.from) : ""; };
    return {
      perm, cur, birth,
      sameCur: isEmpty(cur) ? true : !isEmpty(perm) && compose(perm) === compose(cur),
      sameBirth: !isEmpty(perm) && !isEmpty(birth) && compose(perm) === compose(birth),
      permSince: since("permanent"), curSince: since("residence"),
      hide: !!(mine.permanent?.hidden || mine.residence?.hidden || mine.birth?.hidden),
      stays: rows.filter((r) => !r.cur).sort((a, b) => (a.to ?? 0) - (b.to ?? 0)).map((r) => ({ key: r.key, label: r.label || "", from: r.from ? String(r.from) : "", to: r.to ? String(r.to) : "" })),
    };
    // the form reads the rows once when it opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [st, setSt] = useState<PlacesState>(init);
  const eff = (k: "cur" | "birth"): Val => ((k === "cur" ? st.sameCur : st.sameBirth) ? st.perm : st[k]);
  const ser = (s: PlacesState, e: (k: "cur" | "birth") => Val) => ({
    permanent: { key: s.perm.key, label: compose(s.perm), lat: s.perm.lat, lon: s.perm.lon, from: s.permSince.trim() ? digits(s.permSince) : "", hidden: s.hide },
    residence: { key: e("cur").key, label: compose(e("cur")), lat: e("cur").lat, lon: e("cur").lon, from: (s.sameCur ? s.permSince : s.curSince).trim() ? digits(s.sameCur ? s.permSince : s.curSince) : "", hidden: s.hide },
    birth: { key: e("birth").key, label: compose(e("birth")), lat: e("birth").lat, lon: e("birth").lon, hidden: s.hide },
    stays: s.stays.map((x) => ({ key: x.key, label: x.key ? "" : x.label.trim(), from: digits(x.from), to: digits(x.to) })),
  });
  const effOf = (s: PlacesState) => (k: "cur" | "birth"): Val => ((k === "cur" ? s.sameCur : s.sameBirth) ? s.perm : s[k]);
  const a = ser(init, effOf(init));
  const b = ser(st, eff);
  const changed = {
    permanent: JSON.stringify(a.permanent) !== JSON.stringify(b.permanent),
    residence: JSON.stringify(a.residence) !== JSON.stringify(b.residence),
    birth: JSON.stringify(a.birth) !== JSON.stringify(b.birth),
    stays: JSON.stringify(a.stays) !== JSON.stringify(b.stays),
  };
  const any = changed.permanent || changed.residence || changed.birth || changed.stays;
  const error = !yrOk(st.permSince) || !yrOk(st.curSince) ? "कहिलेदेखि बसेको वर्ष BS मा ४ अंकको लेख्नुहोस् (जस्तै २०६०)"
    : st.stays.some((x) => !yrOk(x.from) || !/^\d{4}$/.test(digits(x.to)) || (x.from.trim() && Number(digits(x.from)) > Number(digits(x.to)))) ? "बसाइँसराइको वर्ष BS मा ४ अंकको हुनुपर्छ (सम्मको वर्ष अनिवार्य, देखि सम्म भन्दा पछि हुँदैन)" : "";
  const payload = (): Record<string, unknown> | undefined => {
    if (!any) return undefined;
    const out: Record<string, unknown> = {};
    (["permanent", "residence", "birth"] as const).forEach((k) => { if (changed[k]) out[k] = b[k]; });
    if (changed.stays) out.stays = b.stays;
    return out;
  };
  return {
    st, set: (x: Partial<PlacesState>) => setSt((s) => ({ ...s, ...x })), changed: any, error, payload,
    /** the old text columns, kept in step with the places */
    address: changed.residence ? compose(eff("cur")) : legacyAddress,
    birthPlace: changed.birth ? compose(eff("birth")) : legacyBirth,
    key: JSON.stringify(b),
  };
}

export type PlacesApi = ReturnType<typeof usePlaces>;

export function PlacesSection({ api, direct }: { api: PlacesApi; direct: boolean }) {
  const { st, set } = api;
  const [sq, setSq] = useState("");
  const [sp, setSp] = useState<Place | null>(null);
  const [sf, setSf] = useState("");
  const [sto, setSto] = useState("");
  const [serr, setSerr] = useState("");
  const addStay = () => {
    if (!sp && !sq.trim()) return setSerr("ठाउँ छान्नुहोस् वा लेख्नुहोस्");
    if (!/^\d{4}$/.test(digits(sto))) return setSerr("कुन वर्षसम्म बस्नुभयो (BS, ४ अंक) लेख्नुहोस्");
    if (!yrOk(sf)) return setSerr("सुरु वर्ष ४ अंकको हुनुपर्छ");
    if (sf.trim() && Number(digits(sf)) > Number(digits(sto))) return setSerr("सुरु वर्ष अन्त्यभन्दा पछि हुन सक्दैन");
    set({ stays: [...st.stays, { key: sp?.key ?? null, label: sp ? "" : sq.trim(), from: sf, to: sto }].sort((a, b) => Number(digits(a.to)) - Number(digits(b.to))) });
    setSerr(""); setSq(""); setSp(null); setSf(""); setSto("");
  };
  const hits = !sp && sq.trim() ? searchPlaces(sq, 4) : [];
  const done = [!isEmpty(st.perm), !isEmpty(st.sameCur ? st.perm : st.cur), !isEmpty(st.sameBirth ? st.perm : st.birth)].filter(Boolean).length;
  return (
    <section className="pls" id="pls">
      <p className="pls-lead">
        जति थाहा छ त्यति भर्नुहोस् — ठाउँ खोजेर छान्दा नक्सामा आफैँ चिनिन्छ। {done}/३ भरियो.{" "}
        {!direct && <span className="mut">यो एडमिन/मोडरेटरले स्वीकार गरेपछि मात्र लागू हुन्छ।</span>}
      </p>
      <div className="pls-cols">
        <div className="pls-col">
          <h4>🏠 स्थायी ठेगाना <small>बसाइँ गरेर बसेको घर</small></h4>
          <PlaceField id="pl-perm" v={st.perm} onChange={(v) => set({ perm: v })} />
          <label className="pls-yr">कहिलेदेखि (BS वर्ष)
            <NumInput inputMode="numeric" maxLength={4} digitsOnly value={st.permSince} onChange={(v) => set({ permSince: v })} placeholder="२०६०" />
          </label>
        </div>
        <div className="pls-col">
          <h4>📍 हालको (अस्थायी) ठेगाना <small>अहिले बसिरहेको</small></h4>
          <label className="chk pls-same"><input type="checkbox" checked={st.sameCur} onChange={(e) => set({ sameCur: e.target.checked })} /> स्थायी ठेगाना जस्तै</label>
          {st.sameCur ? (
            <p className="pls-auto">✔ स्थायी ठेगानाबाट आफैँ भरियो{!isEmpty(st.perm) && <><br /><b>{compose(st.perm)}</b></>}</p>
          ) : (
            <>
              <PlaceField id="pl-cur" v={st.cur} onChange={(v) => set({ cur: v })} />
              <label className="pls-yr">कहिलेदेखि (BS वर्ष)
                <NumInput inputMode="numeric" maxLength={4} digitsOnly value={st.curSince} onChange={(v) => set({ curSince: v })} placeholder="२०८०" />
              </label>
            </>
          )}
        </div>
      </div>
      <div className="pls-birth">
        <h4>📌 जन्मस्थान</h4>
        <label className="chk pls-same"><input type="checkbox" checked={st.sameBirth} onChange={(e) => set({ sameBirth: e.target.checked })} /> स्थायी ठेगाना जस्तै</label>
        {st.sameBirth ? <p className="pls-auto">✔ स्थायी ठेगानाबाट आफैँ भरियो</p> : <PlaceField id="pl-birth" v={st.birth} onChange={(v) => set({ birth: v })} />}
      </div>
      <div className="pls-hist">
        <h4>🕰 बसाइँसराइ <small>स्थायी ठेगानामा आउनुअघि बसेका ठाउँ</small></h4>
        {st.stays.length > 0 ? (
          <ol className="pls-tl">
            {st.stays.map((x, i) => (
              <li key={i}>
                <span><b>{rowKey(x) || "—"}</b> <small>{x.from.trim() || "?"} – {x.to}</small></span>
                <button type="button" className="ghost" aria-label="हटाउने" onClick={() => set({ stays: st.stays.filter((_, j) => j !== i) })}>✕</button>
              </li>
            ))}
          </ol>
        ) : <p className="mut">अझै केही थपिएको छैन। एक ठाउँभन्दा बढी बसेको भए एकएक गरेर थप्नुहोस्।</p>}
        <div className="pls-add">
          <div className="pf-sbox"><span aria-hidden>🔎</span>
            <input type="search" value={sp ? sp.name : sq} onChange={(e) => { setSp(null); setSq(e.target.value); }} placeholder="कहाँ बस्नुभएको (नगर / जिल्ला / देश)" aria-label="बसेको ठाउँ" />
          </div>
          {hits.length > 0 && <div className="pf-hits">{hits.map((x) => <button key={x.key} type="button" onClick={() => setSp(x)}><b>{x.name}</b> <small>{kindLabel(x)}</small></button>)}</div>}
          <div className="pls-add-r">
            <NumInput inputMode="numeric" maxLength={4} digitsOnly value={sf} onChange={setSf} placeholder="देखि" aria-label="सुरु वर्ष (BS)" />
            <NumInput inputMode="numeric" maxLength={4} digitsOnly value={sto} onChange={setSto} placeholder="सम्म" aria-label="अन्त्य वर्ष (BS)" />
            <button type="button" onClick={addStay}>＋ थप्ने</button>
          </div>
          {serr && <small className="plc-no">{serr}</small>}
        </div>
      </div>
      <label className="chk pls-hide"><input type="checkbox" checked={st.hide} onChange={(e) => set({ hide: e.target.checked })} /> मेरा ठाउँ तथ्यांकको नक्सामा नदेखाउने</label>
      {api.error && <div className="msg">{api.error}</div>}
    </section>
  );
}
