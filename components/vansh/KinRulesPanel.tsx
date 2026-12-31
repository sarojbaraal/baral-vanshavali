"use client";
// Admin → साइनो नियम: fix a kinship word that is missing, wrong or unclear. Pick two people, write the right word, then
// choose: change it for EVERY pair with the same path (global), or only for this one pair. The impact is shown first.
import React, { useMemo, useState } from "react";
import { useVansh } from "./VanshContext";
import PersonSearch from "./PersonSearch";
import { dispName } from "@/lib/vansh/text";
import { baseKinship, kinImpact, pathBetween, pathWords } from "@/lib/vansh/kinship";

const BIG = 20; // a rule touching more pairs than this is flagged as a wide change

export function KinRulesPanel() {
  const { db, people, g, kinRules, reloadKinRules, toast, ask } = useVansh();
  const byId = useMemo(() => Object.fromEntries(people.map((p) => [p.id, p])), [people]);
  const [qa, setQa] = useState(""); const [a, setA] = useState("");
  const [qb, setQb] = useState(""); const [b, setB] = useState("");
  const [term, setTerm] = useState("");
  const [check, setCheck] = useState<{ path: string; pairs: number; viewers: number; samples: { from: string; to: string; old: string | null }[] } | null>(null);
  const [busy, setBusy] = useState(false);

  const path = a && b ? pathBetween(g.people, a, b) : null;
  const engine = a && b ? baseKinship(g.people, a, b) : null;
  const pairRule = kinRules.find((r) => !r.path && r.from === a && r.to === b);
  const pathRule = path ? kinRules.find((r) => r.path === path) : undefined;
  const now = pairRule?.term ?? pathRule?.term ?? engine;
  const t = term.trim();

  const verify = () => {
    if (!a || !b) return toast("⚠ दुवै व्यक्ति छान्नुहोस्");
    if (!path) return toast("⚠ यी दुई व्यक्ति वंश-लिङ्कले जोडिएका छैनन्");
    if (!t) return toast("⚠ साइनो शब्द लेख्नुहोस्");
    setCheck({ path, ...kinImpact(g.people, path, t) });
  };
  const save = async (global: boolean) => {
    setBusy(true);
    const { error } = global
      ? await db.rpc("admin_set_kinship_rule", { p_term: t, p_path: path })
      : await db.rpc("admin_set_kinship_rule", { p_term: t, p_from: a, p_to: b });
    setBusy(false);
    if (error) return toast("⚠ " + error.message);
    await reloadKinRules();
    toast(global ? "✅ यो पथका सबै जोडीमा लागू भयो" : "✅ यही जोडीमा मात्र लागू भयो");
    setCheck(null); setTerm("");
  };
  const del = async (id: string) => {
    const { error } = await db.rpc("admin_delete_kinship_rule", { p_id: id });
    if (error) return toast("⚠ " + error.message);
    await reloadKinRules();
  };
  const label = (r: (typeof kinRules)[number]) =>
    r.path ? `${pathWords(r.path)} = ${r.term}  (सबै जोडी)` : `${byId[r.from!] ? dispName(byId[r.from!]) : "?"} → ${byId[r.to!] ? dispName(byId[r.to!]) : "?"} = ${r.term}  (यही जोडी)`;

  return (
    <>
      <div className="card">
        <h3>साइनो सच्याउने / नयाँ तोक्ने</h3>
        <p className="mut">साइनो नभएको, गलत वा अस्पष्ट छ भने: “क” ले “ख” लाई के भन्छ भनेर छान्नुहोस्, सही शब्द लेख्नुहोस्। अनि यो सबै उस्तै पथका जोडीमा लगाउने कि यही जोडीमा मात्र भन्ने छान्नुहोस्।</p>
        <div className="row" style={{ flexWrap: "wrap", gap: ".6rem" }}>
          <PersonSearch className="msw" value={qa} people={people} rel={{}} placeholder="🔍 क (हेर्ने व्यक्ति)" onChange={(x) => { setQa(x); setA(""); setCheck(null); }} onChoose={(id) => { setA(id); setQa(dispName(byId[id])); setCheck(null); }} />
          <PersonSearch className="msw" value={qb} people={people} rel={{}} placeholder="🔍 ख (को हो?)" onChange={(x) => { setQb(x); setB(""); setCheck(null); }} onChoose={(id) => { setB(id); setQb(dispName(byId[id])); setCheck(null); }} />
        </div>
        {a && b && (
          <p className="mut">
            {path ? <>पथ: {path === "" ? "आफै" : pathWords(path)}. </> : "यी दुईबीच वंश-लिङ्क भेटिएन। "}
            अहिले: <b>{now ?? "साइनो तोकिएको छैन"}</b>
            {engine && now !== engine ? ` (प्रणालीले आफैँ: ${engine})` : ""}
            {pairRule ? " — यो जोडीको छुट्टै नियम छ" : pathRule ? " — यो पथको global नियम छ" : ""}
          </p>
        )}
        <div className="row" style={{ alignItems: "flex-end", flexWrap: "wrap", gap: ".6rem" }}>
          <input aria-label="साइनो शब्द" placeholder="सही साइनो (जस्तै फुपू)" maxLength={60} value={term} onChange={(e) => { setTerm(e.target.value); setCheck(null); }} style={{ minWidth: "12rem" }} />
          <button className="pri" disabled={busy} onClick={verify}>असर जाँच्ने</button>
        </div>
        {check && (
          <div className="card" role="alert" style={{ marginTop: ".8rem", borderColor: check.pairs > BIG || pathRule || pairRule ? "#b3541e" : undefined }}>
            <p>
              <b>“{pathWords(check.path)}”</b> पथ भएका <b>{check.pairs}</b> जोडी ({check.viewers} जना हेर्ने व्यक्ति) मा साइनो “{t}” बन्छ।
              {check.pairs > BIG && <> <b>यो ठूलो दायरा हो — सावधानी।</b></>}
            </p>
            {check.samples.length > 0 && (
              <ul className="mut">{check.samples.map((s, i) => <li key={i}>{s.from} → {s.to}: {s.old ?? "(साइनो थिएन)"} → {t}</li>)}</ul>
            )}
            {pathRule && pathRule.term !== t && <p>⚠ यो पथको global नियम पहिले नै छ: “{pathRule.term}”। लागू गरे यो बदलिन्छ।</p>}
            {pairRule && pairRule.term !== t && <p>⚠ यो जोडीको छुट्टै नियम पहिले नै छ: “{pairRule.term}”। लागू गरे यो बदलिन्छ।</p>}
            <p className="mut">नोट: यसले यही पथको साइनो मात्र बदल्छ; यसमाथि आधारित अरू लामा पथ (जस्तै यसको छोराको साइनो) आफ्नै गणनाबाट निस्कन्छन्, तिनलाई छुँदैन।</p>
            <div className="row" style={{ flexWrap: "wrap", gap: ".5rem" }}>
              <button disabled={busy} onClick={() => save(true)}>सबै उस्तै पथमा लागू ({check.pairs})</button>
              <button className="ghost" disabled={busy} onClick={() => save(false)}>यही जोडीमा मात्र</button>
              <button className="ghost" onClick={() => setCheck(null)}>रद्द</button>
            </div>
          </div>
        )}
      </div>
      <div className="card">
        <h3>लागू भएका नियम ({kinRules.length})</h3>
        {!kinRules.length && <p className="mut">कुनै नियम छैन; सबै साइनो प्रणालीले आफैँ निकालेको हो।</p>}
        {kinRules.map((r) => (
          <div className="row" key={r.id} style={{ justifyContent: "space-between", gap: ".6rem", padding: ".3rem 0" }}>
            <span>{label(r)}</span>
            <button className="ghost" onClick={async () => (await ask("यो नियम हटाउने? साइनो प्रणालीले निकालेको शब्दमा फर्कन्छ।", { danger: true })) && del(r.id)}>हटाउने</button>
          </div>
        ))}
      </div>
    </>
  );
}
