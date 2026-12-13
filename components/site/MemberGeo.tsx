"use client";
// Home page, signed-in members: "भौगोलिक सम्पदा" — where the family was born and lives (Nepal's 2020 map with its districts, a world map for those
// abroad, and birthplace → present-place arcs). Same privacy rules as the statistics page: districts / countries only, a place with fewer than 3
// living people is hidden from ordinary members, and anyone who chose "do not show me" is only counted.
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import StatDrawer, { type DrawerRow } from "./StatDrawer";
import { NepalMap, RouteMap, WorldMap } from "@/components/vansh/StatCharts";
import { birthPlaces, livingPlaces, moveArcs, nepalSpots, setCustomPlaces, worldSpots, type CustomPlace, type Heritage, type PersonPlaces, type PlaceKind } from "@/lib/vansh/places";
import { np, yr } from "@/lib/vansh/text";
import { useMember } from "./useMember";

type Mode = "now" | "birth" | "move" | "root";

export default function MemberGeo() {
  const { d } = useMember();
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("now");
  const [pp, setPp] = useState<PersonPlaces>({});
  const [ver, setVer] = useState(0);
  const [heritage, setHeritage] = useState<Heritage[]>([]);
  const [drawer, setDrawer] = useState<{ t: string; l: string; ids: string[]; total: number } | null>(null);

  const signedIn = !!d;
  useEffect(() => {
    if (!signedIn) return;
    let off = false;
    const db = createClient();
    (async () => {
      const [a, c, h] = await Promise.all([db.rpc("get_person_places"), db.rpc("get_custom_places"), db.rpc("get_heritage_places")]);
      if (off) return;
      setHeritage((h.data as Heritage[]) || []);
      setCustomPlaces((c.data as CustomPlace[]) || []);
      const m: PersonPlaces = {};
      ((a.data as { p: string; k: PlaceKind; key: string | null; label: string | null; hidden: boolean }[]) || []).forEach((r) => ((m[r.p] ||= {})[r.k] = { key: r.key, label: r.label, hidden: r.hidden }));
      setPp(m);
      setVer((v) => v + 1);
    })();
    return () => {
      off = true;
    };
  }, [signedIn]);

  const pool = useMemo(() => (d ? d.people.filter((x) => !x.is_locked) : []), [d]);
  const staff = !!d?.staff;
  /* eslint-disable react-hooks/exhaustive-deps -- ver: the gazetteer (admin-added places) was loaded */
  const now = useMemo(() => livingPlaces(pool, pp), [pool, pp, ver]);
  const birth = useMemo(() => birthPlaces(pool, pp), [pool, pp, ver]);
  const arcs = useMemo(() => moveArcs(pool, pp).filter((a) => staff || a.ids.length >= 3), [pool, pp, ver, staff]);
  /* eslint-enable react-hooks/exhaustive-deps */
  if (!d) return null;

  const st = mode === "birth" ? birth : now;
  const keep = (s: { ids: string[] }) => mode === "birth" || staff || s.ids.length >= 3;
  const nep = nepalSpots(st).filter(keep);
  const wor = worldSpots(st).filter(keep);
  const placed = [...nep, ...wor].reduce((a, s) => a + s.ids.length, 0);
  if (placed === 0 && mode !== "move" && !staff && heritage.length === 0) return null; // nothing to show yet: no empty card on the home page

  const byId = Object.fromEntries(pool.map((p) => [p.id, p]));
  const rows: DrawerRow[] = drawer
    ? drawer.ids.map((id) => byId[id]).filter(Boolean).map((p) => ({
        id: p.id, name: p.name, gender: p.gender,
        sub: [yr(p.birth_bs) ? np(yr(p.birth_bs)) : "", p.is_living === false ? "दिवङ्गत" : ""].filter(Boolean).join(" · "),
      }))
    : [];
  const tabs: [Mode, string][] = [["now", "हाल बसेको"], ["birth", "जन्मस्थान"], ["move", "बसाइँसराइ"], ...(heritage.length ? ([["root", "मूलथलो"]] as [Mode, string][]) : [])];
  const pick = (t: string, l: string, ids: string[], total: number) => setDrawer({ t, l, ids, total });

  return (
    <section className="sec geo" id="geo" aria-labelledby="geo-h">
      <div className="sec-in">
        <div className="stat">
          <div className="stat-h">
            <h2 id="geo-h">भौगोलिक सम्पदा</h2>
            <Link href="/app?tab=ov">विस्तृत तथ्यांक</Link>
          </div>
          <ul className="stat-tiles" aria-label="ठाउँको सारांश">
            <li><div className="tile"><b>{np(nep.length)}</b><span>जिल्ला</span></div></li>
            <li><div className="tile"><b>{np(wor.length)}</b><span>देश (विदेश)</span></div></li>
            <li><div className="tile"><b>{np(placed)}</b><span>ठाउँ थाहा भएका</span></div></li>
          </ul>
          <div className="sx-seg" role="group" aria-label="नक्सामा के देखाउने">
            {tabs.map(([k, l]) => (
              <button key={k} type="button" className={mode === k ? "on" : ""} aria-pressed={mode === k} onClick={() => setMode(k)}>{l}</button>
            ))}
          </div>
          <div className="geo-maps" style={{ ["--cy" as string]: "#2f4a2d", ["--mg" as string]: "#b8732a" }}>
            {mode === "root" ? (
              <>
                <RouteMap title="पुर्खाको बाटो — विश्व" items={heritage} scope="world" />
                <RouteMap title="पुर्खाको बाटो — नेपाल" items={heritage} scope="nepal" />
              </>
            ) : <NepalMap title={mode === "birth" ? "जन्मस्थान" : mode === "move" ? "जन्मस्थानबाट अहिलेको ठाउँ" : "जीवित सदस्य कहाँ बस्छन्"} spots={nep} arcs={mode === "move" ? arcs : undefined} onPick={pick}
              note="नेपालको नयाँ नक्सा (कालापानी–लिपुलेक–लिम्पियाधुरा सहित) र जिल्ला सीमा। बिन्दु जिल्लाको अनुमानित बीच हो; थिच्दा सदस्य खुल्छन्।" />}
            {mode !== "root" && (wor.length > 0 || (mode === "move" && arcs.some((a) => a.to.level === "country"))) && (
              <WorldMap title={mode === "birth" ? "विदेशमा जन्मेका" : "विदेशमा बस्ने"} spots={wor} arcs={mode === "move" ? arcs : undefined} onPick={pick} />
            )}
          </div>
          {mode === "root" && (
            <ol className="geo-route">
              {heritage.map((h) => <li key={h.id}><b>{h.name}</b>{h.era ? <small> · {h.era}</small> : null}{h.note ? <p>{h.note}</p> : null}</li>)}
            </ol>
          )}
          <p className="mut">ठाउँ जिल्ला/देश स्तरमा मात्र देखिन्छ। हाल बसेको ठाउँमा ३ भन्दा कम भएको ठाउँ र आफैँ नदेखाउन रोजेकाहरू देखाइँदैन।</p>
        </div>
      </div>
      <StatDrawer
        open={!!drawer}
        onClose={() => setDrawer(null)}
        title={drawer ? `${drawer.l}` : ""}
        note={drawer ? `${np(drawer.ids.length)} जना` : undefined}
        rows={rows}
        onOpen={(id) => router.push(`/app?do=open:${id}`)}
        onFix={() => {}}
      />
    </section>
  );
}
