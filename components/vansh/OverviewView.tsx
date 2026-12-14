"use client";
// "पारिवारिक तथ्यांक" — विस्तृत (staff only): donut / bar statistics. Ported from the original app.js ovView().
import React, { useMemo, useState } from "react";
import type { Graph } from "@/lib/vansh/graph";
import { myPos } from "@/lib/vansh/graph";
import { relMap } from "@/lib/vansh/relations";
import { bsYear, np, yr } from "@/lib/vansh/text";
import type { VPerson } from "@/lib/vansh/types";
import { useVansh } from "./VanshContext";
import StatDrawer, { type DrawerRow } from "@/components/site/StatDrawer";
import { PersonForm } from "./PersonDialogs";
import { byGeneration, dataHealth, decadeSeries, educationLevels, generationGap, householdSizes, livingByDecade, marriageAge, notables, summary, topOccupations } from "@/lib/vansh/stats";
import { birthPlaces, historyMoves, livingPlaces, moveArcs, moves, nepalSpots, permanentPlaces, worldSpots, type PlaceMove } from "@/lib/vansh/places";
import { LineChart, NepalMap, RouteMap, WorldMap } from "./StatCharts";

type TabKey = "sum" | "gen" | "time" | "place" | "fam" | "work" | "data";
const TABS_: [TabKey, string, boolean?][] = [["sum", "सारांश"], ["gen", "पुस्ता"], ["time", "समय"], ["place", "ठाउँ"], ["fam", "परिवार"], ["work", "पेशा र शिक्षा"], ["data", "डेटा", true]];
const dec = (d: number) => `${np(d)}–${np(d + 9)}`;

const PAL = ["#3B82F6", "#EC4899", "#F59E0B", "#14B8A6", "#8B5CF6", "#EF4444", "#6B7280"];
type Data = [string, string[]][];

const LV = [
  "",
  "👫 दाजुभाइ-दिदीबहिनी र तिनका सन्तान (साझा बुबा/आमा)",
  "🏠 काका/फुपू/ठूलोबुबा परिवार (साझा हजुरबुबा)",
  "🌳 साझा हजुरबुबाका बुबा",
];

/** Groups the pool by how they relate to `base` (shared ancestors, spouse, descendants…). */
export function ovGroups(g: Graph, pool: VPerson[], base: VPerson): Data {
  const A = g.ancUp(base.id);
  const G: Record<string, string[]> = {};
  const sps = new Set(g.spousesOf(base));
  const add = (k: string, id: string) => (G[k] ||= []).push(id);
  pool.forEach((x) => {
    if (x.id === base.id) return add("🙋 तपाईं", x.id);
    if (A[x.id] !== undefined) return add("⬆ सीधा पुर्खा", x.id);
    const Ax = g.ancUp(x.id);
    if (Ax[base.id] !== undefined) return add("⬇ आफ्नै सन्तान", x.id);
    if (sps.has(x.id)) return add("💞 पति/पत्नी", x.id);
    let k: number | null = null;
    Object.keys(Ax).forEach((i) => {
      if (A[i] !== undefined && (k === null || A[i] < k)) k = A[i];
    });
    if (k === null)
      return add(
        g.spousesOf(x).some((s) => Object.keys(g.ancUp(s)).some((i) => A[i] !== undefined))
          ? "🔗 विवाह सम्बन्धबाट आएका"
          : "🌐 साझा पुर्खा नभएका",
        x.id
      );
    add(LV[k] || "🌲 टाढाको साझा पुर्खा", x.id);
  });
  return Object.entries(G);
}

const AGE_BUCKETS = ["०-९", "१०-१९", "२०-२९", "३०-३९", "४०-४९", "५०-५९", "६०-६९", "७०-७९", "८०+"];
export function ageBuckets(pool: VPerson[], now: number): Data {
  const B: Record<string, string[]> = Object.fromEntries(AGE_BUCKETS.map((k) => [k, []]));
  const unk: string[] = [];
  pool.forEach((p) => {
    const b = parseInt(yr(p.birth_bs));
    const e = p.is_living ? now : parseInt(yr(p.death_bs));
    if (!b || !e || e < b) return void unk.push(p.id);
    B[AGE_BUCKETS[Math.min(8, Math.floor((e - b) / 10))]].push(p.id);
  });
  const ag: Data = Object.entries(B);
  if (unk.length) ag.push(["वर्ष नभएका", unk]);
  return ag;
}

/** Tooltip text: exact count, share and what it is a share of. */
const UNKNOWN = ["वर्ष नभएका", "अन्य/नतोकिएको", "अविवाहित/अज्ञात", "🌐 साझा पुर्खा नभएका"];
const tip = (l: string, n: number, total: number) =>
  `${l}: ${np(n)} जना · ${np(Math.round((n / total) * 100))}% (कुल ${np(total)} मध्ये)${UNKNOWN.includes(l) ? " — अज्ञात/अपूर्ण समूह" : ""}`;

function Donut({ title, data, onPick }: { title: string; data: Data; onPick: (t: string, l: string, ids: string[], total: number) => void }) {
  const T = data.reduce((a, d) => a + d[1].length, 0) || 1;
  const R = 40;
  const C = 2 * Math.PI * R;
  let o = 0;
  return (
    <div className="card ovc">
      <h3>{title}</h3>
      <div className="ovd">
        <svg viewBox="0 0 120 120" width="150" height="150">
          <circle r="40" cx="60" cy="60" fill="none" stroke="var(--line)" strokeWidth="20" />
          {data.map(([l, ids], i) => {
            const n = (ids.length / T) * C;
            const el = (
              <circle
                key={l}
                className="ovx"
                r={R}
                cx="60"
                cy="60"
                fill="none"
                stroke={PAL[i % 7]}
                strokeWidth="20"
                strokeDasharray={`${n} ${C - n}`}
                strokeDashoffset={-o}
                transform="rotate(-90 60 60)"
                aria-label={tip(l, ids.length, T)}
                onClick={() => onPick(title, l, ids, T)}
              />
            );
            o += n;
            return el;
          })}
          <text x="60" y="66" textAnchor="middle" fontSize="18" fontWeight="700" fill="currentColor">
            {np(T)}
          </text>
        </svg>
        <ul className="ovl">
          {data.map(([l, ids], i) => (
            <li className="ovx" key={l} title={tip(l, ids.length, T)} onClick={() => onPick(title, l, ids, T)}>
              <i style={{ background: PAL[i % 7] }} />
              {l} <b>{np(ids.length)}</b> <span className="mut">({np(Math.round((ids.length / T) * 100))}%)</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Bars({ title, data, note, onPick }: { title: string; data: Data; note?: string; onPick: (t: string, l: string, ids: string[], total: number) => void }) {
  const M = Math.max(1, ...data.map((d) => d[1].length));
  const TT = data.reduce((a, d) => a + d[1].length, 0) || 1;
  return (
    <div className="card ovc">
      <h3>{title}</h3>
      {data.map(([l, ids], i) => (
        <div className="ovb ovx" key={l} title={tip(l, ids.length, TT)} onClick={() => onPick(title, l, ids, TT)}>
          <span>{l}</span>
          <div>
            <i style={{ width: `${(ids.length / M) * 100}%`, background: PAL[i % 7] }} />
          </div>
          <b>{np(ids.length)}</b>
        </div>
      ))}
      {note && <p className="mut">{note}</p>}
    </div>
  );
}

type Pick = (t: string, l: string, ids: string[], total: number) => void;

/** one plain sentence first, then the four numbers people look for */
function SummaryBand({ g, pool, onPick, openProfile }: { g: Graph; pool: VPerson[]; onPick: Pick; openProfile: (id: string) => void }) {
  const s = useMemo(() => summary(g, pool), [g, pool]);
  const nots = useMemo(() => notables(pool, bsYear()), [pool]);
  const all = pool.map((p) => p.id);
  const tile = (n: string, l: string, onClick?: () => void) => (
    <button type="button" className="ovt" onClick={onClick} disabled={!onClick}><b>{n}</b><span>{l}</span></button>
  );
  return (
    <section className="ovsum card" aria-label="सारांश">
      <p className="ovsent">
        यहाँ तपाईंले हेर्न पाउने <b>{np(s.total)}</b> जनामा <b>{np(s.living)}</b> जीवित छन्, <b>{np(s.generations)}</b> पुस्तामा फैलिएका।
        {s.oldestBirth && <> सबैभन्दा पुरानो जन्म वि.सं. <b>{np(s.oldestBirth.year)}</b>{s.newestBirth && s.newestBirth.id !== s.oldestBirth.id ? <>, सबैभन्दा नयाँ <b>{np(s.newestBirth.year)}</b></> : null}।</>}
      </p>
      <div className="ovtiles">
        {tile(np(s.total), "सदस्य", () => onPick("सबै सदस्य", "सबै", all, s.total))}
        {tile(np(s.generations), "पुस्ता")}
        {tile(np(s.couples), "दम्पत्ति")}
        {tile(s.avgKids === null ? "—" : np(s.avgKids.toFixed(1)), "औसत सन्तान (सन्तान भएकामा)")}
      </div>
      {nots.length > 0 && (
        <ul className="ovnot">{nots.map((n) => <li key={n.label}><span>{n.label}</span> <button type="button" className="lnk" onClick={() => openProfile(n.id)}>{pool.find((p) => p.id === n.id)?.name}</button> <small>{n.value.replace(/\d+/g, (d) => np(d))}</small></li>)}</ul>
      )}
      <p className="mut">जन्म वर्ष भएका {np(s.withBirth)} जनाबाट मात्र वर्ष सम्बन्धी हिसाब निकालिएको हो।{s.oldestBirth && <> <button type="button" className="lnk" onClick={() => openProfile(s.oldestBirth!.id)}>सबैभन्दा पुरानो व्यक्ति हेर्ने</button></>}</p>
    </section>
  );
}

function GenTab({ g, pool, onPick }: { g: Graph; pool: VPerson[]; onPick: Pick }) {
  const rows = useMemo(() => byGeneration(g, pool), [g, pool]);
  const gap = useMemo(() => generationGap(g, pool), [g, pool]);
  return (
    <div className="ovgrid">
      <Bars title="पुस्ता अनुसार सदस्य" data={rows.map((r) => [r.gen >= 1 ? `${np(r.gen)} औँ पुस्ता` : `पूर्व ${np(1 - r.gen)}`, r.ids] as [string, string[]])} onPick={onPick} />
      <div className="card ovc">
        <h3>पुस्ताको औसत जन्म वर्ष</h3>
        {rows.map((r) => (
          <div className="ovb" key={r.gen}>
            <span>{r.gen >= 1 ? `${np(r.gen)} औँ` : `पूर्व ${np(1 - r.gen)}`}</span>
            <div>{r.avgBirth && <i style={{ width: "100%", background: "var(--cy, #313d24)", opacity: 0.25 }} />}</div>
            <b>{r.avgBirth ? np(r.avgBirth) : "—"}</b>
          </div>
        ))}
        <p className="mut">{gap ? <>बुबादेखि सन्तानसम्मको औसत अन्तर <b>{np(gap.years)}</b> वर्ष ({np(gap.pairs)} जोडीबाट)।</> : "बुबा र सन्तान दुवैको जन्म वर्ष भएका जोडी पुगेनन्।"} पुस्ता-संख्या एडमिनले तोकेको आधारबाट निस्कन्छ।</p>
      </div>
    </div>
  );
}

function TimeTab({ pool, onPick }: { pool: VPerson[]; onPick: Pick }) {
  const rows = useMemo(() => decadeSeries(pool), [pool]);
  const alive = useMemo(() => livingByDecade(pool), [pool]);
  if (!rows.length) return <div className="card">वर्ष भएका सदस्य छैनन्।</div>;
  const line = (decades: number[], get: (d: number) => string[]) => decades.map((d) => ({ label: np(d), ids: get(d) }));
  const ds = [...new Set([...rows.map((r) => r.decade)])];
  const lo = Math.min(...ds), hi = Math.max(...ds);
  const all: number[] = [];
  for (let d = lo; d <= hi; d += 10) all.push(d);
  const rm = new Map(rows.map((r) => [r.decade, r]));
  return (
    <div className="ovgrid">
      <LineChart title="जन्म र मृत्यु (दशकअनुसार, वि.सं.)" onPick={onPick}
        series={[
          { name: "जन्म", color: "#2F7D5B", points: line(all, (d) => rm.get(d)?.births ?? []) },
          { name: "मृत्यु", color: "#B3541E", points: line(all, (d) => rm.get(d)?.deaths ?? []) },
        ]}
        note="बिन्दु थिच्दा त्यस दशकका सदस्य खुल्छन्। वर्ष भएकाको मात्र गणना।" />
      <LineChart title="जीवित सदस्य (दशकको अन्त्यमा)" onPick={onPick}
        series={[{ name: "जीवित", color: "#3B6FB6", points: alive.map((r) => ({ label: np(r.decade), ids: r.ids })) }]}
        note="जन्म वर्ष भएका सदस्यबाट निकालिएको अनुमान — वर्ष नभएका गनिएका छैनन्, त्यसैले वास्तविकभन्दा कम देखिन सक्छ।" />
    </div>
  );
}

/** moves by decade (BS) from the residence history, plus the most common routes */
function MoveTime({ moves: ms, onPick }: { moves: PlaceMove[]; onPick: Pick }) {
  const dec = (y: number) => Math.floor(y / 10) * 10;
  const ds = [...new Set(ms.map((m) => dec(m.year)))].sort((a, b) => a - b);
  const lo = ds[0], hi = ds[ds.length - 1];
  const pts = [];
  for (let d = lo; d <= hi; d += 10) pts.push({ label: np(d) + "s", ids: ms.filter((m) => dec(m.year) === d).map((m) => m.id) });
  const routes = new Map<string, { t: string; ids: string[] }>();
  ms.forEach((m) => { const k = m.from + " → " + m.to; (routes.get(k) || routes.set(k, { t: k, ids: [] }).get(k)!).ids.push(m.id); });
  const top = [...routes.values()].sort((a, b) => b.ids.length - a.ids.length).slice(0, 6);
  return (
    <>
      <LineChart title="बसाइँसराइ — दशकअनुसार (BS)" series={[{ name: "सरेका", color: "var(--mg, #c2762b)", points: pts }]} onPick={onPick} note="बसोबासको इतिहासमा वर्ष भएका सरेका मात्र गनिन्छ।" />
      <div className="card ovc">
        <h3>धेरै सरिएका बाटा</h3>
        {top.map((r) => (
          <button type="button" className="ovh ovmv" key={r.t} onClick={() => onPick("बसाइँसराइ", r.t, r.ids, ms.length)}><span>{r.t}</span><b>{np(r.ids.length)}</b></button>
        ))}
      </div>
    </>
  );
}

function PlaceTab({ pool, onPick }: { pool: VPerson[]; onPick: Pick }) {
  const [mode, setMode] = useState<"now" | "birth" | "move" | "root" | "perm">("now");
  const { personPlaces, placeCfg, placesVer, placeHistory, perms, heritage } = useVansh();
  /* eslint-disable react-hooks/exhaustive-deps -- placesVer: the gazetteer (admin-added places) changed */
  const now = useMemo(() => livingPlaces(pool, personPlaces), [pool, personPlaces, placesVer]);
  const birth = useMemo(() => birthPlaces(pool, personPlaces), [pool, personPlaces, placesVer]);
  const perm = useMemo(() => permanentPlaces(pool, personPlaces), [pool, personPlaces, placesVer]);
  const mv = useMemo(() => moves(pool, personPlaces), [pool, personPlaces, placesVer]);
  /* eslint-enable react-hooks/exhaustive-deps */
  const arcs = useMemo(() => (mode === "move" ? moveArcs(pool, personPlaces).filter((a) => perms.isStaff || a.ids.length >= 3) : undefined), [mode, pool, personPlaces, perms.isStaff, placesVer]);
  const hm = useMemo(() => historyMoves(placeHistory, personPlaces, pool), [placeHistory, personPlaces, pool]);
  const raw = mode === "birth" ? birth : mode === "perm" ? perm : now;
  // living people's present place: a town with fewer than 3 people is not shown to ordinary members (it could point at one household)
  // how finely this viewer sees the list: staff always the finest; others as the admin set (Admin → ठाउँ मिलान)
  const fine = perms.isStaff || (mode === "birth" ? placeCfg.birth : placeCfg.living) === "city";
  const guard = mode !== "birth" && !perms.isStaff;
  const small = guard ? raw.at.filter((s) => s.ids.length < 3) : [];
  const smallFine = guard ? raw.fine.filter((s) => s.ids.length < 3) : [];
  const st = guard ? { ...raw, at: raw.at.filter((s) => s.ids.length >= 3), fine: raw.fine.filter((s) => s.ids.length >= 3) } : raw;
  const smallN = (fine ? smallFine : small).reduce((a, s) => a + s.ids.length, 0);
  const rowsL = fine ? st.fine : st.at;
  const T = st.at.reduce((a, s) => a + s.ids.length, 0);
  return (
    <>
      <div className="ovseg" role="group" aria-label="नक्सामा के देखाउने">
        <button className={mode === "now" ? "on" : ""} aria-pressed={mode === "now"} onClick={() => setMode("now")}>हालको (अस्थायी)</button>
        <button className={mode === "perm" ? "on" : ""} aria-pressed={mode === "perm"} onClick={() => setMode("perm")}>स्थायी ठेगाना</button>
        <button className={mode === "birth" ? "on" : ""} aria-pressed={mode === "birth"} onClick={() => setMode("birth")}>जन्मस्थान</button>
        <button className={mode === "move" ? "on" : ""} aria-pressed={mode === "move"} onClick={() => setMode("move")}>बसाइँसराइ</button>
        {heritage.length > 0 && <button className={mode === "root" ? "on" : ""} aria-pressed={mode === "root"} onClick={() => setMode("root")}>मूलथलो</button>}
      </div>
      {mode === "root" ? (
        <div className="ovgrid">
          <RouteMap title="पुर्खाको बाटो — विश्व" items={heritage} scope="world" />
          <RouteMap title="पुर्खाको बाटो — नेपाल" items={heritage} scope="nepal" />
          <div className="card ovc">
            <h3>मूलथलोको क्रम</h3>
            {heritage.map((h, i) => <div className="ovb" key={h.id}><span><b>{np(i + 1)}.</b> {h.name}</span><small>{h.era || ""}</small></div>)}
          </div>
        </div>
      ) : (
      <div className="ovgrid">
        <NepalMap title={mode === "birth" ? "सदस्यको जन्मस्थान" : mode === "perm" ? "जीवित सदस्यको स्थायी ठेगाना" : mode === "move" ? "जन्मस्थानबाट अहिलेको ठाउँ" : "जीवित सदस्य कहाँ बस्छन्"} spots={nepalSpots(st)} arcs={arcs} onPick={onPick}
          note="नेपालको २०७७ को आधिकारिक नक्सा (कालापानी–लिपुलेक–लिम्पियाधुरा सहित) र जिल्ला सीमा; बिन्दु अनुमानित (जिल्लाको बीच)। थिच्दा सदस्य खुल्छन्।" />
        <div className="card ovc">
          <h3>ठाउँको सूची{fine ? " (सहर/टोलसम्म)" : " (जिल्ला)"}</h3>
          {rowsL.slice(0, 10).map((s, i) => (
            <div className="ovb ovx" key={s.place.name} onClick={() => onPick("ठाउँ", s.place.name, s.ids, T || 1)}>
              <span>{s.place.level === "city" ? `${s.place.name}, ${s.place.parent}` : s.place.name}</span><div><i style={{ width: `${(s.ids.length / rowsL[0].ids.length) * 100}%`, background: PAL[i % 7] }} /></div><b>{np(s.ids.length)}</b>
            </div>
          ))}
          {st.abroad.length > 0 && <button type="button" className="lnk" onClick={() => onPick("ठाउँ", "विदेश", st.abroad, T + st.abroad.length)}>🌏 विदेशमा {np(st.abroad.length)} जना</button>}
          <p className="mut">नक्सामा नदेखिएका: ठाउँ चिनिन नसकेको {np(st.unknown.length)} · ठाउँ नलेखिएको {np(st.empty.length)}{st.hidden.length > 0 && <> · आफैँ नदेखाउने {np(st.hidden.length)}</>}{smallN > 0 && <> · ३ भन्दा कम भएका ठाउँ (गोपनीयताका लागि) {np(smallN)}</>}।</p>
        </div>
        {worldSpots(st).length > 0 && (
          <WorldMap title={mode === "birth" ? "विदेशमा जन्मेका सदस्य" : "विदेशमा बस्ने सदस्य"} spots={worldSpots(st)} arcs={arcs} onPick={onPick}
            note="देशको बिन्दु अनुमानित (देशको बीच)। थिच्दा सदस्य खुल्छन्।" />
        )}
        {hm.length > 0 ? <MoveTime moves={hm} onPick={onPick} /> : (
          <div className="card ovc">
            <h3>बसाइँसराइको समयरेखा</h3>
            <p className="mut">अहिले कसैको बसोबासको इतिहास (पहिले कहाँ बस्थे, कुन वर्षमा सरे) राखिएको छैन। प्रोफाइलमा “हाल बसेको ठाउँ तोक्ने” भित्र थप्न सकिन्छ — थपेपछि यहाँ कुन दशकमा कति जना कहाँ सरे भन्ने देखिन्छ।</p>
          </div>
        )}
        {mv.length > 0 && (
          <div className="card ovc">
            <h3>कहाँबाट कहाँ (जन्मस्थान → हाल)</h3>
            {mv.slice(0, 8).map((m) => (
              <button type="button" className="ovh ovmv" key={m.from + m.to} onClick={() => onPick("बसाइँसराइ", `${m.from} → ${m.to}`, m.ids, m.ids.length)}>
                <span>{m.from} → {m.to}</span><b>{np(m.ids.length)}</b>
              </button>
            ))}
          </div>
        )}
      </div>
      )}
    </>
  );
}

function WorkTab({ pool, onPick }: { pool: VPerson[]; onPick: Pick }) {
  const ed = useMemo(() => educationLevels(pool), [pool]);
  const oc = useMemo(() => topOccupations(pool, 8), [pool]);
  const data: Data = [...ed.levels, ...(ed.other.length ? [["अन्य / नचिनिएको", ed.other] as [string, string[]]] : [])];
  return (
    <div className="ovgrid">
      {data.length ? <Bars title="शिक्षाको स्तर (उच्चतम)" data={data} onPick={onPick} note={`शिक्षा नलेखिएका ${np(ed.empty.length)} जना गनिएका छैनन्। स्तर लेखाइबाट अनुमान गरिएको हो।`} /> : <div className="card ovc"><h3>शिक्षाको स्तर</h3><p className="mut">शिक्षा लेखिएका सदस्य छैनन्।</p></div>}
      {oc.length ? <Bars title="प्रमुख पेशा" data={oc.map((o) => [o.label, o.ids] as [string, string[]])} onPick={onPick} note="लेखिएअनुसार; एकै व्यक्तिको दुई पेशा भए दुवैमा गनिन्छ।" /> : <div className="card ovc"><h3>प्रमुख पेशा</h3><p className="mut">पेशा लेखिएका सदस्य छैनन्।</p></div>}
    </div>
  );
}

function FamTab({ g, pool, onPick, openProfile }: { g: Graph; pool: VPerson[]; onPick: Pick; openProfile: (id: string) => void }) {
  const h = useMemo(() => householdSizes(g, pool), [g, pool]);
  const mar = useMemo(() => marriageAge(pool), [pool]);
  const male = pool.filter((p) => p.gender === "M");
  const female = pool.filter((p) => p.gender === "F");
  return (
    <div className="ovgrid">
      <Bars title="सन्तान सङ्ख्या (बुबा/आमा भएकाहरू)" data={h.sizes} onPick={onPick} note="विवाहित वा सन्तान भएकाहरूको मात्र गणना।" />
      <div className="card ovc">
        <h3>सबैभन्दा ठूला परिवार</h3>
        {h.largest.length ? (
          <ol className="ovtop">
            {h.largest.map((x) => (
              <li key={x.id}><button type="button" className="lnk" onClick={() => openProfile(x.id)}>{g.byId[x.id]?.name}</button> <b>{np(x.n)}</b> सन्तान</li>
            ))}
          </ol>
        ) : <p className="mut">सन्तान जोडिएका सदस्य छैनन्।</p>}
        <p className="mut">पुरुष <b>{np(male.length)}</b> · महिला <b>{np(female.length)}</b>{male.length && female.length ? <> (प्रति १०० पुरुषमा {np(Math.round((female.length / male.length) * 100))} महिला)</> : null}</p>
      </div>
      {mar.byDecade.length > 0 && (
        <LineChart title="विवाह (दशकअनुसार, वि.सं.)" onPick={onPick} series={[{ name: "विवाह", color: "#8B5CF6", points: mar.byDecade.map((r) => ({ label: np(r.decade), ids: r.ids })) }]}
          note={[mar.male && `विवाहको औसत उमेर: पुरुष ${np(mar.male.avg)} (${np(mar.male.n)} जना)`, mar.female && `महिला ${np(mar.female.avg)} (${np(mar.female.n)} जना)`].filter(Boolean).join(" · ") + " — जन्म र विवाह दुवै वर्ष भएकाबाट।"} />
      )}
    </div>
  );
}

function DataTab({ pool, onMissing }: { pool: VPerson[]; onMissing: (h: { label: string; total: number }, ids: string[]) => void }) {
  const rows = useMemo(() => dataHealth(pool), [pool]);
  return (
    <div className="card ovc">
      <h3>कुन जानकारी कति भरिएको छ</h3>
      <p className="mut">यहाँ केही पनि “पूरा” भनिएको छैन — बाँकी रहेका सदस्य थिचेर हेर्न र भर्न सकिन्छ।</p>
      {rows.map((r) => {
        const done = r.total - r.missing.length;
        const pct = r.total ? Math.round((done / r.total) * 100) : 0;
        return (
          <button type="button" className="ovh" key={r.label} onClick={() => r.missing.length && onMissing(r, r.missing)} disabled={!r.missing.length}>
            <span>{r.label}</span>
            <span className="ovhb"><i style={{ width: pct + "%" }} /></span>
            <b>{np(done)}/{np(r.total)}</b>
            <small>{r.missing.length ? `${np(r.missing.length)} बाँकी` : ""}</small>
          </button>
        );
      })}
    </div>
  );
}

export default function OverviewView() {
  const { g, me, perms, setTab, openProfile, openDialog } = useVansh();
  const [list, setList] = useState<{ t: string; l: string; ids: string[]; total: number; miss?: string } | null>(null);
  const [tab, setTabK] = useState<TabKey>(() => {
    try { return (sessionStorage.getItem("vv_ov_tab") as TabKey) || "sum"; } catch { return "sum"; }
  });
  const chooseTab = (k: TabKey) => {
    setTabK(k);
    try { sessionStorage.setItem("vv_ov_tab", k); } catch {}
  };
  const pool = useMemo(() => g.people.filter((p) => perms.can(p.id)), [g, perms]);
  const R = useMemo(() => relMap(g, me).R, [g, me]);
  const f = (fn: (p: VPerson) => boolean) => pool.filter(fn).map((p) => p.id);
  const base = (myPos(me) && g.byId[myPos(me) as string]) || null;
  const nz = (d: Data) => d.filter((x) => x[1].length);
  const onPick = (t: string, l: string, ids: string[], total: number) => setList({ t, l, ids, total });
  // opened from the home page's "पारिवारिक तथ्यांक": go back there, to the same place (the mark is only good for ten minutes)
  const [fromHome] = useState(() => {
    try {
      const [path, ts] = (sessionStorage.getItem("vv_back") || "").split("|");
      return path === "/#stats" && Date.now() - Number(ts) < 600000;
    } catch {
      return false;
    }
  });
  const drawerRows: DrawerRow[] = list
    ? list.ids.map((id) => g.byId[id]).filter(Boolean).sort(g.byBirth).map((p) => ({
        id: p.id,
        name: p.name,
        gender: p.gender,
        sub: [R[p.id] || "", yr(p.birth_bs) ? np(yr(p.birth_bs)) : ""].filter(Boolean).join(" · "),
        missing: list.miss ?? (list.l === "वर्ष नभएका" ? (parseInt(yr(p.birth_bs)) ? "मृत्यु वर्ष" : "जन्म वर्ष") : list.l === "अन्य/नतोकिएको" ? "लिङ्ग" : undefined),
      }))
    : [];
  const goBack = () => {
    if (fromHome) {
      try { sessionStorage.removeItem("vv_back"); } catch {}
      window.location.assign("/#stats");
    } else setTab("fam");
  };

  return (
    <>
      <div className="row" style={{ margin: "0 0 1rem" }}>
        <button className="ghost" onClick={goBack}>{fromHome ? "← गृहपृष्ठ" : "← सदस्य"}</button>
      </div>
      <h2>
        📊 पारिवारिक तथ्यांक <small className="mut">{np(pool.length)} सदस्य · कुनै भाग थिच्दा सदस्य सूची खुल्छ</small>
      </h2>
      <StatDrawer
        open={!!list}
        onClose={() => setList(null)}
        title={list ? `${list.t} → ${list.l}` : ""}
        note={list ? `कुल ${np(list.total)} मध्ये ${np(list.ids.length)} जना (${np(Math.round((list.ids.length / list.total) * 100))}%)` : undefined}
        rows={drawerRows}
        fixHint="नाम थिचेर प्रोफाइल खोल्नुहोस्, वा ✏️ बाट सिधै विवरण भर्नुहोस्।"
        onOpen={(id) => { setList(null); openProfile(id); }}
        onFix={(id) => { const p = g.byId[id]; if (p) openDialog(<PersonForm action="update" p={p} />, true); }}
      />
      <SummaryBand g={g} pool={pool} onPick={onPick} openProfile={openProfile} />
      <div className="ovtabs" role="tablist" aria-label="तथ्यांकका भाग">
        {TABS_.filter(([, , staff]) => !staff || perms.isStaff).map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => chooseTab(k)}>{l}</button>
        ))}
      </div>
      {tab === "sum" && (
      <div className="ovgrid">
        <Donut
          title="१. लिङ्ग"
          onPick={onPick}
          data={nz([["पुरुष", f((p) => p.gender === "M")], ["महिला", f((p) => p.gender === "F")], ["अन्य/नतोकिएको", f((p) => p.gender !== "M" && p.gender !== "F")]])}
        />
        <Donut title="२. जीवित तथा दिवंगत" onPick={onPick} data={nz([["जीवित", f((p) => p.is_living)], ["दिवंगत", f((p) => !p.is_living)]])} />
        <Donut
          title="३. वैवाहिक स्थिति"
          onPick={onPick}
          data={nz([["विवाहित", f((p) => g.spousesOf(p).length > 0)], ["अविवाहित/अज्ञात", f((p) => !g.spousesOf(p).length)]])}
        />
        {base ? (
          <Bars title="४. म सँग साझा पुर्खा भएका (नाता अनुसार)" data={ovGroups(g, pool, base)} onPick={onPick} />
        ) : (
          <div className="card ovc">
            <h3>४. साझा पुर्खा</h3>
            <p className="mut">तपाईंको स्थान तोकिएपछि यो चार्ट देखिन्छ।</p>
          </div>
        )}
        <Bars title="५. उमेर वितरण (वर्ष)" data={ageBuckets(pool, bsYear())} note="उमेर = BS वर्षको अन्तर (अनुमानित)।" onPick={onPick} />
      </div>
      )}
      {tab === "gen" && <GenTab g={g} pool={pool} onPick={onPick} />}
      {tab === "time" && <TimeTab pool={pool} onPick={onPick} />}
      {tab === "place" && <PlaceTab pool={pool} onPick={onPick} />}
      {tab === "work" && <WorkTab pool={pool} onPick={onPick} />}
      {tab === "fam" && <FamTab g={g} pool={pool} onPick={onPick} openProfile={openProfile} />}
      {tab === "data" && perms.isStaff && <DataTab pool={pool} onMissing={(h, ids) => setList({ t: "डेटा", l: h.label + " नभएका", ids, total: h.total, miss: h.label })} />}
    </>
  );
}
