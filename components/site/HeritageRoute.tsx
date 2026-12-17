"use client";
// इतिहास पृष्ठ: पुर्खाको बाटो (मूलथलो) — only for signed-in members (the ancestral places are read through a member-only RPC).
import React, { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { RouteMap } from "@/components/vansh/StatCharts";
import { heritageSummary, type Heritage } from "@/lib/vansh/places";
import { useMember } from "./useMember";

export default function HeritageRoute() {
  const { d } = useMember();
  const [items, setItems] = useState<Heritage[]>([]);
  const signedIn = !!d;
  useEffect(() => {
    if (!signedIn) return;
    let off = false;
    createClient().rpc("get_heritage_places").then(({ data }) => { if (!off) setItems((data as Heritage[]) || []); });
    return () => { off = true; };
  }, [signedIn]);
  if (!signedIn || !items.length) return null;
  // sits inside the "पश्चिमबाट पूर्वतिर" section of the history page (members only)
  return (
    <div className="heritage" style={{ ["--cy" as string]: "#2f4a2d", ["--mg" as string]: "#b8732a" }}>
      <h3>पुर्खाको बाटो</h3>
      <div className="geo-maps">
        <RouteMap title="विश्व" items={items} scope="world" />
        <RouteMap title="नेपाल" items={items} scope="nepal" note="एउटै ठाउँबाट धेरैतिर छरिएको भए हरेक शाखा आफ्नै तीरले देखिन्छ।" />
        <p className="mut" style={{ lineHeight: 1.7 }}>{heritageSummary(items)}</p>
      </div>
    </div>
  );
}
