"use client";
// Admin → पुस्ता: the generation numbers are the backbone of the whole family record, so they are set only here
// (not from a profile or a right-click). A marked person gets the number; every other number follows from the links.
import React, { useMemo, useState } from "react";
import { useVansh } from "./VanshContext";
import PersonSearch from "./PersonSearch";
import { dispName, na, np } from "@/lib/vansh/text";
import { gnum } from "@/lib/vansh/generation";

export function GenerationPanel() {
  const { people, g, genAnchors, setGeneration, toast, ask, askText } = useVansh();
  const [q, setQ] = useState("");
  const [pid, setPid] = useState("");
  const [num, setNum] = useState("");
  const [busy, setBusy] = useState(false);
  const byId = useMemo(() => Object.fromEntries(people.map((p) => [p.id, p])), [people]);
  const rows = genAnchors.map((a) => ({ ...a, p: byId[a.id] })).filter((r) => r.p).sort((a, b) => a.gen - b.gen);
  const chosen = pid ? byId[pid] : undefined;
  const now = chosen ? g.genOf(chosen.id) : undefined;

  const save = async (id: string, gen: number | null) => {
    setBusy(true);
    const err = await setGeneration(id, gen);
    setBusy(false);
    if (err) return toast("⚠ " + err);
    toast(gen === null ? "✅ आधार हटाइयो" : "✅ पुस्ता तोकियो");
  };
  const add = async () => {
    const n = Number(num.trim());
    if (!chosen || num.trim() === "" || !Number.isInteger(n)) return toast("⚠ व्यक्ति छानेर पूर्ण संख्या लेख्नुहोस्");
    await save(chosen.id, n);
    setQ(""); setPid(""); setNum("");
  };
  const edit = async (id: string, cur: number) => {
    const v = await askText("नयाँ पुस्ता संख्या (० वा ऋणात्मक = पूर्वज)", String(cur));
    if (v === null) return;
    const n = Number(v.trim());
    if (v.trim() === "" || !Number.isInteger(n)) return toast("⚠ पूर्ण संख्या लेख्नुहोस्");
    await save(id, n);
  };

  return (
    <>
      <div className="card">
        <h3>पुस्ता-आधार तोक्ने</h3>
        <p className="mut">कुनै व्यक्तिलाई “यो कति औँ पुस्ता” भनेर तोक्नुहोस्। बाँकी सबैको पुस्ता बाबु-आमा/सन्तानका लिङ्कबाट आफैँ निस्कन्छ। यो वंशावलीको आधार हो, त्यसैले यहाँबाट मात्र बदलिन्छ।</p>
        <div className="row" style={{ alignItems: "flex-end", flexWrap: "wrap", gap: ".6rem" }}>
          <PersonSearch className="msw" value={q} people={people} rel={{}} placeholder="🔍 व्यक्तिको नाम" onChange={(t) => { setQ(t); setPid(""); }} onChoose={(id) => { setPid(id); setQ(dispName(byId[id])); }} />
          <input type="text" inputMode="numeric" aria-label="पुस्ता संख्या" placeholder="पुस्ता (जस्तै १)" value={np(num)} onChange={(e) => setNum(na(e.target.value).replace(/\D/g, "").slice(0, 3))} style={{ width: "9rem" }} />
          <button className="pri" disabled={busy || !chosen} onClick={add}>तोक्ने</button>
        </div>
        {chosen && <p className="mut">{dispName(chosen)}: अहिले {now !== undefined ? gnum(now) : "तोकिएको छैन"}</p>}
      </div>
      <div className="card">
        <h3>अहिलेका आधार ({rows.length})</h3>
        {!rows.length && <p className="mut">कुनै आधार तोकिएको छैन।</p>}
        {rows.map((r) => (
          <div className="row" key={r.id} style={{ justifyContent: "space-between", gap: ".6rem", padding: ".35rem 0" }}>
            <span><b>{dispName(r.p)}</b> — {gnum(r.gen)}</span>
            <span className="row" style={{ gap: ".4rem" }}>
              <button className="ghost" disabled={busy} onClick={() => edit(r.id, r.gen)}>बदल्ने</button>
              <button className="ghost" disabled={busy} onClick={async () => (await ask(`"${dispName(r.p)}" को आधार हटाउने? यसबाट निस्केका सबै पुस्ता-संख्या बदलिन सक्छन्।`, { danger: true })) && save(r.id, null)}>हटाउने</button>
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
