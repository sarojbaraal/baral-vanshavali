"use client";
// 🧭 A person's own route: birth → places lived → home, on the Nepal map with arrows (and on the world map when the route leaves Nepal).
// The server only returns it when the owner's "places" audience (गोपनीयता सेटिङ) lets this viewer see it.
import React, { useEffect, useState } from "react";
import type { VPerson } from "@/lib/vansh/types";
import { useVansh } from "./VanshContext";
import { RouteMap } from "./StatCharts";
import { PrivacyDialog } from "./AccountDialogs";
import { heritagePoint, inNepal, personRoute, type RouteRow } from "@/lib/vansh/places";
import { np } from "@/lib/vansh/text";

const LEVEL: Record<string, string> = { all: "सबै सदस्य", near: "शाखा र परिवार", family: "परिवार मात्र", me: "आफू र एडमिन मात्र" };

export function PersonRoute({ p, inline = false }: { p: VPerson; inline?: boolean }) {
  const { db, me, perms, closeDialog, openDialog } = useVansh();
  const [res, setRes] = useState<{ allowed: boolean; rows?: RouteRow[]; level?: string } | null>(null);
  useEffect(() => {
    let off = false;
    db.rpc("get_person_route", { p_person: p.id }).then(({ data }: { data: typeof res }) => { if (!off) setRes(data || { allowed: false }); });
    return () => { off = true; };
  }, [db, p.id]);
  const mine = !!me?.position_person_id && me.position_person_id === p.id;
  const mayEditAudience = mine || perms.isAdm;
  const route = res?.allowed ? personRoute(res.rows || []) : [];
  const pts = route.map(heritagePoint);
  const abroad = route.filter((_, i) => pts[i] && !inNepal(pts[i]!));
  const inside = route.filter((_, i) => pts[i] && inNepal(pts[i]!));
  if (inline && res?.allowed && route.length === 0 && !mine) return null;
  const audience = mine ? (p.privacy as Record<string, string> | undefined)?.places || "near" : null;
  return (
    <>
      <h3>🧭 {inline ? "बसाइँसराइको बाटो" : `${p.name} — बसाइँसराइको बाटो`}</h3>
      {!res && <p className="mut">लोड हुँदैछ…</p>}
      {res && !res.allowed && (
        <p className="mut">🔒 यो सदस्यले आफ्नो सही ठाउँ र बसाइँसराइको बाटो {LEVEL[res.level || "near"] || "सीमित व्यक्ति"}लाई मात्र देखाउने गरी राख्नुभएको छ।</p>
      )}
      {res?.allowed && route.length === 0 && <p className="mut">अझै ठेगाना वा बसाइँसराइ भरिएको छैन।</p>}
      {route.length > 0 && (
        <>
          <ol className="pls-tl">
            {route.map((h) => (
              <li key={h.id}>
                <span><b>{h.name}</b> {h.era && <small>{np(h.era)}</small>} {h.note && <small className="mut">· {h.note}</small>}</span>
              </li>
            ))}
          </ol>
          {inside.length > 0 && <RouteMap title="नेपालमा" items={route} scope="nepal" />}
          {abroad.length > 0 && <RouteMap title="नेपाल बाहिर" items={route} scope="world" note={`नेपाल बाहिर: ${abroad.map((a) => a.name).join(", ")}`} />}
        </>
      )}
      {audience && (
        <p className="mut">
          👁 यो बाटो हेर्न सक्ने: <b>{LEVEL[audience]}</b>.{" "}
          <button className="ghost" onClick={() => openDialog(<PrivacyDialog />)}>कसले देख्ने बदल्ने</button>
        </p>
      )}
      {!audience && mayEditAudience && (
        <p className="mut"><button className="ghost" onClick={() => openDialog(<PrivacyDialog personId={p.id} />)}>🔒 कसले देख्ने तोक्ने</button></p>
      )}
      {!inline && <div className="row"><button className="ghost" onClick={closeDialog}>बन्द</button></div>}
    </>
  );
}
