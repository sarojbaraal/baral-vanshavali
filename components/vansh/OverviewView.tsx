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
import { byGeneration, dataHealth, decadeSeries, generationGap, householdSizes, summary } from "@/lib/vansh/stats";

type TabKey = "sum" | "gen" | "time" | "fam" | "data";
const TABS_: [TabKey, string][] = [["sum", "सारांश"], ["gen", "पुस्ता"], ["time", "समय"], ["fam", "परिवार"], ["data", "डेटा"]];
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
  if (!rows.length) return <div className="card">वर्ष भएका सदस्य छैनन्।</div>;
  return (
    <div className="ovgrid">
      <Bars title="दशकअनुसार जन्म (वि.सं.)" data={rows.filter((r) => r.births.length).map((r) => [dec(r.decade), r.births] as [string, string[]])} onPick={onPick} note="जन्म वर्ष भएकाको मात्र।" />
      <Bars title="दशकअनुसार मृत्यु (वि.सं.)" data={rows.filter((r) => r.deaths.length).map((r) => [dec(r.decade), r.deaths] as [string, string[]])} onPick={onPick} note="मृत्यु वर्ष भएकाको मात्र।" />
    </div>
  );
}

function FamTab({ g, pool, onPick, openProfile }: { g: Graph; pool: VPerson[]; onPick: Pick; openProfile: (id: string) => void }) {
  const h = useMemo(() => householdSizes(g, pool), [g, pool]);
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
        {TABS_.map(([k, l]) => (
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
      {tab === "fam" && <FamTab g={g} pool={pool} onPick={onPick} openProfile={openProfile} />}
      {tab === "data" && <DataTab pool={pool} onMissing={(h, ids) => setList({ t: "डेटा", l: h.label + " नभएका", ids, total: h.total, miss: h.label })} />}
    </>
  );
}
