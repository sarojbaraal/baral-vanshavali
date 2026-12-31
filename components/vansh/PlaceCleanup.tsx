"use client";
// Admin → ठाउँ मिलान: people who have old free-text birthplace / address but no saved place yet. The name-match is only a suggestion until accepted.
import React, { useMemo, useState } from "react";
import { useVansh } from "./VanshContext";
import { PLACE_BY_KEY, displayPlace, norm, placeOf, searchPlaces, type PlaceKind } from "@/lib/vansh/places";
import { dispName } from "@/lib/vansh/text";
import { NumInput } from "./ui";

type Row = { id: string; kind: PlaceKind; text: string; sug: string | null; abroad: boolean };

/** Admin: मूलथलो — the family's ancestral places in route order (shown to every member as numbered points joined by a dashed route). */
function HeritagePanel() {
  const { perms, heritage, saveHeritage, deleteHeritage, toast, ask } = useVansh();
  const [id, setId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [seq, setSeq] = useState("");
  const [parent, setParent] = useState("");
  const [era, setEra] = useState("");
  const [note, setNote] = useState("");
  const [q, setQ] = useState("");
  const [key, setKey] = useState<string | null>(null);
  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");
  const [busy, setBusy] = useState(false);
  if (!perms.isAdm) return null;
  const reset = () => { setId(null); setName(""); setSeq(""); setParent(""); setEra(""); setNote(""); setQ(""); setKey(null); setLat(""); setLon(""); };
  const edit = (h: (typeof heritage)[number]) => {
    setId(h.id); setName(h.name); setSeq(String(h.seq)); setParent(h.parent || ""); setEra(h.era || ""); setNote(h.note || ""); setKey(h.key); setQ(""); setLat(h.lat != null ? String(h.lat) : ""); setLon(h.lon != null ? String(h.lon) : "");
  };
  const save = async () => {
    const la = lat.trim() ? Number(lat) : null, lo = lon.trim() ? Number(lon) : null;
    if (!key && (la === null || lo === null || Number.isNaN(la) || Number.isNaN(lo))) return toast("⚠ सूचीबाट ठाउँ छान्नुहोस् वा अक्षांश/देशान्तर दिनुहोस् (जस्तै 27.06 र 79.92)");
    const n = seq.trim() ? Number(seq) : heritage.length + 1;
    if (!Number.isInteger(n)) return toast("⚠ क्रम पूर्ण सङ्ख्या हुनुपर्छ");
    setBusy(true);
    const e = await saveHeritage({ id, seq: n, parent: parent || null, name, key, lat: key ? null : la, lon: key ? null : lo, era, note });
    setBusy(false);
    if (e) return toast("⚠ " + e);
    toast("✅ मूलथलो सुरक्षित भयो");
    reset();
  };
  return (
    <div className="card">
      <h3>🏛 मूलथलो (पुर्खाको बसाइँको बाटो)</h3>
      <p className="mut">पुर्खा जहाँबाट आए/बसे — क्रम अनुसार (१, २, ३…)। नेपालभित्रको भए जिल्ला/देश सूचीबाट छान्नुहोस्; बाहिरको भए अक्षांश/देशान्तर दिनुहोस् (गुगल नक्सामा ठाउँ थिचेर देखिने सङ्ख्या)। सबै सदस्यले होम पेज र तथ्यांकमा देख्छन्।</p>
      <label>ठाउँको नाम<input value={name} onChange={(e) => setName(e.target.value)} placeholder="जस्तै: कन्नौज" /></label>
      <label>क्रम<NumInput inputMode="numeric" value={seq} onChange={setSeq} placeholder={String(heritage.length + 1)} /></label>
      <label>कहाँबाट आएको (अघिल्लो ठाउँ)
        <select value={parent} onChange={(e) => setParent(e.target.value)}>
          <option value="">क्रम अनुसार अघिल्लो ठाउँबाट</option>
          {heritage.filter((h) => h.id !== id).map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
        </select>
        <small className="mut">एउटै ठाउँबाट धेरैतिर छरिएको भए (जस्तै सिन्धुलीबाट धनकुटा, तेह्रथुम, तराई) हरेकमा “सिन्धुली” छान्नुहोस्।</small>
      </label>
      <label>समय / युग (ऐच्छिक)<input value={era} onChange={(e) => setEra(e.target.value)} placeholder="जस्तै: करिब १५औँ शताब्दी" /></label>
      <label>टिप्पणी (ऐच्छिक)<textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} /></label>
      <label>नक्सामा ठाउँ — सूचीबाट (जिल्ला/देश)
        <input value={key ? PLACE_BY_KEY[key]?.name || "" : q} onChange={(e) => { setKey(null); setQ(e.target.value); }} placeholder="खोज्नुहोस्: अछाम, भारत…" />
      </label>
      {!key && q.trim() && (
        <div className="plc-list">{searchPlaces(q, 5).map((x) => <button key={x.key} type="button" className="ghost plc-opt" onClick={() => setKey(x.key)}>{x.name}</button>)}</div>
      )}
      {!key && (
        <div className="row">
          <NumInput inputMode="decimal" value={lat} onChange={setLat} placeholder="अक्षांश 27.06" aria-label="अक्षांश" />
          <NumInput inputMode="decimal" value={lon} onChange={setLon} placeholder="देशान्तर 79.92" aria-label="देशान्तर" />
        </div>
      )}
      <div className="row"><button disabled={busy || !name.trim()} onClick={save}>{id ? "सुरक्षित गर्ने" : "थप्ने"}</button>{id && <button className="ghost" onClick={reset}>रद्द</button>}</div>
      {heritage.map((h, i) => (
        <div className="plc-row" key={h.id}>
          <div><b>{i + 1}. {h.name}</b> <small>{h.parent ? `← ${heritage.find((x) => x.id === h.parent)?.name || "?"} · ` : ""}क्रम {h.seq}{h.era ? ` · ${h.era}` : ""}</small>{h.note && <div className="mut">{h.note}</div>}</div>
          <div className="row">
            <button className="ghost" onClick={() => edit(h)}>सच्याउने</button>
            <button className="ghost" onClick={async () => { if (!(await ask(`"${h.name}" हटाउने?`, { danger: true }))) return; const e = await deleteHeritage(h.id); toast(e ? "⚠ " + e : "✅ हटाइयो"); }}>हटाउने</button>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Admin: how finely ordinary members see places, and the list of local places (villages / toles) added by hand. */
function PlaceControl() {
  const { perms, placeCfg, setPlaceCfg, customPlaces, addCustomPlace, delCustomPlace, toast, ask } = useVansh();
  const [name, setName] = useState("");
  const [al, setAl] = useState("");
  const [q, setQ] = useState("");
  const [parent, setParent] = useState("");
  const [busy, setBusy] = useState(false);
  if (!perms.isAdm) return null;
  const cfgSel = (k: "living" | "birth", label: string) => (
    <label>
      {label}
      <select value={placeCfg[k]} onChange={async (e) => { const v = e.target.value as "district" | "city"; const err = await setPlaceCfg(k === "living" ? v : placeCfg.living, k === "birth" ? v : placeCfg.birth); toast(err ? "⚠ " + err : "✅ सुरक्षित भयो"); }}>
        <option value="district">जिल्लासम्म</option>
        <option value="city">सहर / टोलसम्म</option>
      </select>
    </label>
  );
  const add = async () => {
    if (!name.trim() || !parent) return toast("⚠ नाम र जिल्ला चाहिन्छ");
    setBusy(true);
    const e = await addCustomPlace(name.trim(), parent, al.split(/[,،]/).map((x) => x.trim()).filter(Boolean));
    setBusy(false);
    if (e) return toast("⚠ " + e);
    toast("✅ ठाउँ थपियो");
    setName(""); setAl(""); setParent(""); setQ("");
  };
  return (
    <div className="card">
      <h3>🎚 कति नजिक देखाउने</h3>
      <p className="mut">सामान्य सदस्यले तथ्यांकको सूचीमा देख्ने स्तर। पुरा ठेगाना सधैँ सुरक्षित रहन्छ; एडमिन/स्टाफले सधैँ सबैभन्दा नजिकको देख्छन्। हाल बस्ने ठाउँमा ३ भन्दा कम भएको ठाउँ सामान्य सदस्यलाई लुकाइन्छ।</p>
      {cfgSel("living", "जीवित सदस्यको हाल बसेको ठाउँ")}
      {cfgSel("birth", "जन्मस्थान")}
      <h3>🏘 आफ्नै स्थानीय ठाउँ</h3>
      <p className="mut">गाउँ/टोल/क्षेत्र जुन सूचीमा छैन (जस्तै खोर्साने) — नाम र जिल्ला एक पटक राखेपछि ठेगानामा त्यो नाम लेख्ने सबैको मिल्छ।</p>
      <label>नाम<input value={name} onChange={(e) => setName(e.target.value)} placeholder="जस्तै: खोर्साने" /></label>
      <label>अर्को वर्णविन्यास (अल्पविरामले छुट्याउने)<input value={al} onChange={(e) => setAl(e.target.value)} placeholder="Khorsane, खोर्सने" /></label>
      <label>कुन जिल्लामा
        <input value={parent ? PLACE_BY_KEY[parent]?.name || "" : q} onChange={(e) => { setParent(""); setQ(e.target.value); }} placeholder="जिल्ला खोज्नुहोस्" />
      </label>
      {!parent && q.trim() && (
        <div className="plc-list">
          {searchPlaces(q, 6).filter((x) => x.level === "district").map((x) => (
            <button key={x.key} type="button" className="ghost plc-opt" onClick={() => setParent(x.key)}>{x.name} <small>{x.province} प्रदेश</small></button>
          ))}
        </div>
      )}
      <div className="row"><button disabled={busy} onClick={add}>ठाउँ थप्ने</button></div>
      {customPlaces.map((c) => (
        <div className="plc-row" key={c.id}>
          <div><b>{c.name}</b> <small>{c.parent}</small>{c.alias.length > 0 && <div className="mut">{c.alias.join(", ")}</div>}</div>
          <div className="row"><button className="ghost" onClick={async () => { if (!(await ask(`"${c.name}" हटाउने? (मानिसका ठेगाना नमेटिने)`, { danger: true }))) return; const e = await delCustomPlace(c.id); toast(e ? "⚠ " + e : "✅ हटाइयो"); }}>हटाउने</button></div>
        </div>
      ))}
    </div>
  );
}

export function PlaceCleanupPanel() {
  const { people, personPlaces, setPersonPlace, placesVer, toast, ask } = useVansh();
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
    // eslint-disable-next-line react-hooks/exhaustive-deps -- placesVer: admin-added places change what matches
  }, [people, personPlaces, placesVer]);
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
    if (!(await ask(`${withSug.length} वटा सुझाव एकसाथ स्वीकार गर्ने? (मूल लेखिएको ठेगाना जस्ताको तस्तै रहन्छ)`, { danger: true }))) return;
    setBusy(true);
    let ok = 0;
    for (const r of withSug) if (await accept(r, r.sug)) ok++;
    setBusy(false);
    toast(`✅ ${ok} ठाउँ मिलाइयो`);
  };

  return (
    <>
    <PlaceControl />
    <HeritagePanel />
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
    </>
  );
}
