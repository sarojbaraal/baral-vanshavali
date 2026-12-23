"use client";
// "प्रोफाइल": the signed-in person's own page — facts, biography (AI-written from recorded facts, editable),
// the lineage from the grandfather, the common family facts, and a printable life-sheet.
import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { BASIS, IDENTITY } from "@/lib/vansh/intro";
import { generateBio } from "@/lib/vansh/aiSummary";
import { AI_TEXT_ENABLED } from "@/lib/vansh/aiFlag";
import { factsSummary } from "@/lib/vansh/factsSummary";
import { chartGoto } from "@/lib/vansh/chartGoto";
import { lineageSvg } from "@/lib/vansh/lineage";
import { descendantsSvg } from "@/lib/vansh/descendants";
import { fanSvg } from "@/lib/vansh/fan";
import { loadPhotos, pdfBlob, stamp as today10, svgBlob } from "@/lib/vansh/exporters";
import { faceSrc } from "@/lib/vansh/face";
import { getSiteAvatars, subscribeSiteAvatars, type SiteAvatars } from "@/lib/vansh/avatars";
import { lifeSheetHtml, openLifeSheet } from "@/lib/vansh/lifesheet";
import { householdPosterSvg, posterRel } from "@/lib/vansh/householdPoster";
import { isBaralByBirth } from "@/lib/vansh/gotra";
import { fatherLine, profileFacts } from "@/lib/vansh/profileFacts";
import { genNo, relsOf } from "@/lib/vansh/relations";
import { np } from "@/lib/vansh/text";
import { gnum } from "@/lib/vansh/generation";
import { completeness } from "@/lib/vansh/completeness";
import Wildcard from "../site/Wildcard";
import { PersonRoute } from "./PersonRoute";
import { ageLabel, deceasedLine } from "@/lib/vansh/bs";
import PdfViewer from "./PdfViewer";
import type { PersonDoc, VPerson } from "@/lib/vansh/types";
import { useVansh } from "./VanshContext";
import { Avatar, FactValue, LiveLegend, VerifiedBadge } from "./ui";
import { MineView } from "./RequestViews";
import { kinshipBetween } from "@/lib/vansh/kinship";
import { AnchorDialog, LinkFamilyDialog, MissingDialog, PersonForm, SlotDialog, type SlotKey } from "./PersonDialogs";
import { useTodayLabel } from "./HeroAi";
import { DownloadPreview, useStampMaker, type Prepared } from "./DownloadPreview";
import { ChartMenu, ZoomPill } from "./ChartMenu";
import { FitBox } from "./FitBox";
import { FieldRequestDialog } from "./FieldAccess";

const KIN_REL: Record<string, string> = { father: "बुबा", mother: "आमा", brother: "दाजुभाइ", sister: "दिदीबहिनी", sibling: "दाजुभाइ/दिदीबहिनी" };

// profiles already tried in this browser session (the server also limits to one try per person per hour)

export default function ProfileView({ pid }: { pid?: string }) {
  const { db, me, g, gPrint, perms, toast, reload, openDialog, closeDialog, setTab, pick, openProfile, closeProfile, famLinks, setFamilyLink } = useVansh();
  const today = useTodayLabel();
  // pid → someone's page opened from the side panel / lists; without it, the signed-in person's own page.
  // Same layout either way; the server has already removed whatever this viewer may not see.
  const ownId = me?.position_person_id || undefined;
  const p = (pid ? g.byId[pid] : ownId ? g.byId[ownId] : undefined) as typeof g.people[number] | undefined;
  const other = !!pid && pid !== ownId;
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [zoom, setZoom] = useState(0.8);
  const [ctab, setCtab] = useState<"royal" | "desc" | "fan">("royal");
  const [viewDoc, setViewDoc] = useState<PersonDoc | null>(null);

  const site = useSyncExternalStore(subscribeSiteAvatars, getSiteAvatars, () => ({}) as SiteAvatars);
  const chart = useMemo(() => (p ? lineageSvg(g, p, { selfLabel: other ? "यही व्यक्ति" : "म", nm: perms.nm }) : null), [g, p, perms.nm, other]);

  // the on-screen poster: grandparents, parents, the person with brothers and sisters, children and nephews/nieces
  const royal = useMemo(() => {
    if (!p) return null;
    const photos: Record<string, string> = {};
    g.people.forEach((x) => x.photo_url && perms.can(x.id) && !x.name_only && (photos[x.id] = x.photo_url));
    return householdPosterSvg(g, p.id, { nm: perms.nm, photos, rel: posterRel(g, p.id, other ? "यही व्यक्ति" : "म"), title: `${p.name} को वंशवृक्ष`, screen: true, slots: !other || perms.canEdit(p.id) });
  }, [g, p, perms, other]);
  const desc = useMemo(() => (p ? descendantsSvg(g, p, { nm: perms.nm, avatars: site }) : null), [g, p, perms.nm, site]);
  const fan = useMemo(() => (p ? fanSvg(g, p, { nm: perms.nm, avatars: site }) : null), [g, p, perms.nm, site]);
  const tabs = useMemo(() => {
    const t: { k: "royal" | "desc" | "fan"; l: string }[] = [{ k: "royal", l: "वंशवृक्ष" }];
    if (desc && desc.count > 1) t.push({ k: "desc", l: "वंश-विस्तार" });
    if (fan && fan.known > 0) t.push({ k: "fan", l: "पुर्खा-चक्र" });
    return t;
  }, [desc, fan]);
  const tab = tabs.some((t) => t.k === ctab) ? ctab : "royal";
  const tabKey = (e: React.KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.k === tab);
    const n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : -1;
    if (n < 0) return;
    e.preventDefault();
    const t = tabs[(n + tabs.length) % tabs.length];
    setCtab(t.k);
    requestAnimationFrame(() => document.getElementById(`ct-${t.k}`)?.focus());
  };
  const mkStamp = useStampMaker();
  const [fanBusy, setFanBusy] = useState("");

  // first view: the whole chart fits the screen (never larger than 80%)
  const descW = desc?.width || 0;
  useEffect(() => {
    if (descW) setZoom(Math.max(0.35, Math.min(0.8, (Math.min(window.innerWidth, 1100) - 64) / descW)));
  }, [descW]);

  if (!p && other)
    return (
      <div className="prof">
        <section className="card prof-empty">
          <h2>यो प्रोफाइल देखिएन</h2>
          <p>यो व्यक्ति सूचीमा छैन वा तपाईंलाई देखाउन मिल्दैन।</p>
          <button onClick={closeProfile}>← फर्कनुहोस्</button>
        </section>
      </div>
    );
  if (!p)
    return (
      <div className="prof">
        <section className="card prof-empty">
          <h2>आफ्नो स्थान छान्नुहोस्</h2>
          <p>वंशवृक्षमा आफू को हुनुहुन्छ भनेर छानेपछि यहाँ तपाईंको प्रोफाइल, जीवनी र हजुरबुबादेखिको वंशवृक्ष बन्छ।</p>
          <button onClick={() => openDialog(<AnchorDialog />)}>आफ्नो स्थान छान्ने</button>
        </section>
        <h3 className="prof-h">मैले पठाएका सुझाव</h3>
        <MineView />
      </div>
    );

  const facts = profileFacts(g, p, { showEmail: !other, nm: perms.nm });
  const gen = genNo(g, p.id);
  const direct = relsOf(g, p).filter((x) => perms.can(x.q.id));
  // people added to this household by name only (हजुरबुबा, फुपू …): the word comes from the kinship engine
  const household = famLinks
    .filter((l) => l.a === p.id || l.b === p.id)
    .map((l) => g.byId[l.a === p.id ? l.b : l.a])
    .filter((q): q is VPerson => !!q && !direct.some((x) => x.q.id === q.id) && perms.can(q.id))
    .map((q) => ({ q, l: kinshipBetween(g, p.id, q.id) || "परिवारका सदस्य", extra: true }));
  const family: { q: VPerson; l: string; extra?: boolean }[] = [...direct, ...household];
  // names-only families the viewer cannot open: a woman's own home (माइत); for a man, his wife's home (ससुराली)
  const kinBlocks = (() => {
    const out: { key: string; title: string; items: NonNullable<VPerson["kin_names"]> }[] = [];
    if (p.kin_names?.length) out.push({ key: "own", title: p.gender === "F" ? "माइत (नाम मात्र)" : "परिवारका अन्य सदस्य (नाम मात्र)", items: p.kin_names });
    if (p.gender !== "F") {
      for (const sid of g.spousesOf(p)) {
        const s = g.byId[sid];
        if (s?.kin_names?.length) out.push({ key: "sp" + sid, title: "ससुराली (नाम मात्र)", items: s.kin_names });
      }
    }
    return out;
  })();
  const age = ageLabel(p);
  const kin = fatherLine(g, p, perms.nm);
  const baral = isBaralByBirth(g, p);

  // the owner writes their own biography; an admin may write / correct anyone's (the server checks the same rule)
  const canBio = !other || perms.isAdm;
  const summary = factsSummary(g, p);
  const write = async () => {
    setBusy(true);
    try {
      const asDraft = await generateBio(db, p.id);
      await reload();
      toast(asDraft ? "✅ तपाईंको जीवनी जस्ताको तस्तै छ — नयाँ मस्यौदा तल राखिएको छ" : "✅ जीवनी तयार भयो");
    } catch (e) {
      toast("⚠ " + (e as Error).message);
    }
    setBusy(false);
  };
  const resolveDraft = async (action: "append" | "replace" | "discard") => {
    setBusy(true);
    const { error } = await db.rpc("resolve_bio_draft", { p_person: p.id, p_action: action });
    setBusy(false);
    if (error) return toast("⚠ " + error.message);
    await reload();
    toast(action === "discard" ? "मस्यौदा हटाइयो" : "✅ जीवनी अद्यावधिक भयो");
  };
  const saveDraft = async () => {
    setBusy(true);
    const { error } = await db.rpc("set_bio", { p_person: p.id, p_bio: draft });
    setBusy(false);
    if (error) return toast("⚠ " + error.message);
    setEditing(false);
    await reload();
    toast("✅ जीवनी सुरक्षित भयो");
  };
  const print = async () => {
    // printed from the graph without hidden people: a hidden relative is not named anywhere on the sheet
    const pp = gPrint.byId[p.id];
    if (p.hidden || !pp) return toast("⚠ लुकाइएको सदस्यको पाना छापिँदैन");
    // opened now, filled once the photos are ready — otherwise the pop-up blocker stops it
    const win = window.open("", "_blank");
    if (win) win.document.write("<p style='font:16px sans-serif;padding:2rem'>पाना तयार हुँदैछ…</p>");
    // every photo is fetched first and embedded in the page: a photo that fails to load (deleted file, slow network) falls back to
    // the default avatar instead of printing the browser's broken-image icon
    const first = householdPosterSvg(gPrint, pp.id, { nm: perms.nm });
    const shown = [pp, ...first.ids.map((i) => gPrint.byId[i]).filter(Boolean)];
    const photos = await loadPhotos(shown, perms.can).catch(() => ({} as Record<string, string>));
    const mural = householdPosterSvg(gPrint, pp.id, { nm: perms.nm, photos, rel: posterRel(gPrint, pp.id, other ? "यही व्यक्ति" : "म"), title: `${pp.name} को वंशवृक्ष` });
    const html = lifeSheetHtml({
      name: perms.nm(pp),
      photoUrl: faceSrc(pp, { photos, avatars: site }) || "",
      initial: Array.from(pp.name.trim())[0] || "•",
      line: fatherLine(gPrint, pp, perms.nm),
      facts: profileFacts(gPrint, pp, { showEmail: true, nm: perms.nm }),
      bio: pp.bio || "",
      bioAi: !!pp.bio_ai,
      chart: lineageSvg(gPrint, pp, { selfLabel: "म", nm: perms.nm }).svg,
      mural: mural.count > 1 ? mural.svg : undefined,
      today,
      baral,
    });
    if (!openLifeSheet(html, win)) toast("⚠ नयाँ विन्डो खुल्न दिइएन; ब्राउजरमा पप-अप अनुमति दिनुहोस्");
  };
  // every chart download: the site's default avatar (or the person's photo) is embedded, so the file stands alone;
  // PDF / SVG only, previewed before saving, with the usage notice and signature on the poster-type charts
  const saveChart = async (kind: "royal" | "desc" | "fan", fmt: "pdf" | "svg") => {
    const pp = gPrint.byId[p.id];
    if (!pp) return toast("⚠ लुकाइएको सदस्यको चार्ट डाउनलोड हुँदैन");
    if (perms.act === "general") return toast("⚠ डाउनलोडको अनुमति छैन");
    setFanBusy(kind);
    try {
      const st = await mkStamp(`${kind}|${pp.id}|${fmt}`);
      const photos = await loadPhotos(gPrint.people.filter((x) => x.photo_url), perms.can);
      const o = { nm: perms.nm, photos, avatars: site };
      const out = kind === "royal" ? householdPosterSvg(gPrint, pp.id, { nm: perms.nm, photos, stamp: st, rel: posterRel(gPrint, pp.id, other ? "यही व्यक्ति" : "म"), title: `${pp.name} को वंशवृक्ष` }) : kind === "desc" ? descendantsSvg(gPrint, pp, o) : fanSvg(gPrint, pp, { ...o, stamp: st });
      const n = "ids" in out ? out.ids.length : "count" in out ? out.count : out.known;
      db.rpc("log_print", { p_scope: `${kind}-${fmt}|${perms.act}|${n}` }).then(() => {}, () => {});
      const blob = fmt === "pdf" ? await pdfBlob(out.svg, out.width, out.height) : svgBlob(out.svg);
      const names = { royal: "vanshavriksha", desc: "vanshavistar", fan: "purkha-chakra" } as const;
      const data: Prepared = {
        blob,
        fileName: `${names[kind]}-${today10()}.${fmt}`,
        images: [{ src: URL.createObjectURL(svgBlob(out.svg)) }],
        note: `${np(n)} सदस्य · हस्ताक्षर ID ${st.id}`,
      };
      openDialog(<DownloadPreview data={data} onCancel={closeDialog} />);
    } catch (e) {
      toast("⚠ " + ((e as Error).message || "चित्र बनाउन सकिएन"));
    } finally {
      setFanBusy("");
    }
  };
  const seeInTree = () => {
    chartGoto.id = p.id;
    setTab("tree");
  };

  return (
    <div className="prof">
      <section className="prof-hero">
        <span className="prof-av" data-tip={p.id}><Avatar g={p.gender} photo={p.photo_url} /></span>
        <div className="prof-id">
          <h2>{p.is_living === false ? "स्व. " : ""}{p.name}</h2>
          <p className="prof-kin">{kin.length > 1 ? kin.join(" → ") : "वंश-क्रम पूरा भइसकेको छैन"}</p>
          <p className="prof-chips">
            <span className="gen">{gen > 0 ? `${np(gen)} औँ पुस्ता` : `${gnum(gen)} पुस्ता`}</span>
            {age && p.is_living !== false && (
              <span title={age}>
                उमेर {age.split(" ").slice(0, 2).join(" ")}
                {p.birth_exact && <VerifiedBadge size={15} title="जन्म मिति प्रमाणित" />}
              </span>
            )}
            {p.is_living === false && (
              <span>दिवङ्गत{deceasedLine(p) ? ": " + deceasedLine(p) : ""}{p.birth_exact && p.death_exact && deceasedLine(p) && <VerifiedBadge size={15} title="मिति प्रमाणित" />}</span>
            )}
            {(() => {
              const c = completeness(p);
              // a bar only while something is missing — a "complete" label would claim more than we know
              if (!c || c.pct === 100) return null;
              return (
                <span className="pct" title={`${np(c.done)} / ${np(c.total)} जानकारी भरिएको`}>
                  <i style={{ width: `${c.pct}%` }} />
                  <b>जानकारी {np(c.pct)}%</b>
                </span>
              );
            })()}
          </p>
        </div>
        <div className={"prof-act" + (((other ? 1 : 0) + ((!other || perms.canEdit(p.id)) ? 1 : 0) + 1 + (!other ? 2 : 0)) % 2 ? " odd" : "")}>
          {other && <button className="ghost" onClick={closeProfile}>← फर्कनुहोस्</button>}
          {(!other || perms.canEdit(p.id)) && <button className="prof-main" onClick={() => openDialog(<PersonForm action="update" p={p} />, true)}>✏ विवरण सच्याउने</button>}
          <button className="ghost" onClick={seeInTree}>🌳 वृक्षमा हेर्ने</button>
          {!other && <button className="ghost" onClick={print}>🖨 छाप्ने पाना</button>}
          {!other && (
            <button className="ghost" onClick={() => openDialog(<AnchorDialog />)} title="वंशवृक्षमा तपाईं को हुनुहुन्छ भनेर छान्नुहोस्">
              🧭 {me?.position_person_id ? "मेरो स्थान बदल्ने" : "म को हुँ?"}
            </button>
          )}
        </div>
      </section>
      {me && completeness(p)?.pct !== 100 && <Wildcard people={g.people} meId={ownId || null} uid={me.id} staff={perms.isStaff} focusId={p.id} />}

      {me && <section className="card"><PersonRoute p={p} inline /></section>}

      <div className="prof-grid">
        <section className="card">
          <h3>जीवनी</h3>
          {editing ? (
            <>
              <textarea rows={12} value={draft} maxLength={4000} aria-label="जीवनी" placeholder={"कहाँ जन्मनुभयो, कहाँ हुर्कनुभयो?\nके काम/पेसा गर्नुभयो? के सिक्नुभयो?\nपरिवारमा सम्झिन लायक कुरा, सिकाइ, योगदान…"} onChange={(e) => setDraft(e.target.value)} />
              <div className="row">
                <button disabled={busy} onClick={saveDraft}>सुरक्षित गर्ने</button>
                <button className="ghost" onClick={() => setEditing(false)}>रद्द</button>
              </div>
            </>
          ) : p.bio ? (
            <>
              <div className="bio">{p.bio.split(/\n{2,}/).map((x, i) => <p key={i}>{x}</p>)}</div>
              <p className="mut bio-src">
                {p.bio_ai ? "रेकर्डमा भएका तथ्यबाट लेखिएको हो, गलत भए आफैँ सच्याउनुहोस्।" : "✍ आफैँले लेखेको / सच्याएको। लेखेको जानकारी आफै मेटिदैन।"}
                {!p.bio_ai && " अर्को मस्यौदामा यो पूरै जीवनीका सबै तथ्य समावेश गरिनेछ।"}
              </p>
              {canBio && p.bio_draft && (
                <div className="bio-draft">
                  <b>नयाँ मस्यौदा</b>
                  <div className="bio">{p.bio_draft.split(/\n{2,}/).map((x, i) => <p key={i}>{x}</p>)}</div>
                  <div className="row">
                    <button disabled={busy} onClick={() => resolveDraft("append")}>आफ्नो जीवनीमा थप्ने</button>
                    <button className="ghost" disabled={busy} onClick={() => resolveDraft("replace")}>यसैले बदल्ने</button>
                    <button className="ghost" disabled={busy} onClick={() => resolveDraft("discard")}>हटाउने</button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {summary.length > 0 ? (
                <div className="bio bio-facts">{summary.map((x, i) => <p key={i}>{x}</p>)}</div>
              ) : (
                <p className="mut">जीवनी अहिलेसम्म लेखिएको छैन।</p>
              )}
              {summary.length > 0 && (
                <p className="mut bio-src">रेकर्डमा भएका विवरणबाट यही उपकरणमा बनेको सारांश हो — कुनै बाहिरी सेवा प्रयोग भएको छैन। जीवनी भने लेखिएको छैन।</p>
              )}
            </>
          )}
          {!editing && canBio && (
            <div className="row">
              {AI_TEXT_ENABLED && (
                <button disabled={busy} onClick={write}>{busy ? "लेख्दै…" : p.bio ? (p.bio_ai ? "फेरि लेख्ने" : "मस्यौदा बनाउने") : "बाट जीवनी लेख्ने"}</button>
              )}
              <button className={AI_TEXT_ENABLED ? "ghost" : undefined} onClick={() => { setDraft(p.bio || summary.join("\n\n")); setEditing(true); }}>
                {p.bio ? "आफैँ सच्याउने" : summary.length ? "सारांशबाट सुरु गरेर लेख्ने" : "आफैँ लेख्ने"}
              </button>
            </div>
          )}
        </section>

        <div className="prof-side">
        <section className="card">
          <h3>विवरण</h3>
          <dl className="facts">
            {facts.map((f) => (
              <React.Fragment key={f.k}>
                <dt>{f.k}</dt>
                <dd className={f.locked ? "lockd" : undefined} title={f.locked ? "यो विवरण मालिकले वा साइटको नियमले लुकाएको छ" : undefined}><FactValue v={f.v} />
                  {f.locked && f.key && other && me?.position_person_id && (
                    <button type="button" className="fa-ask" onClick={() => openDialog(<FieldRequestDialog personId={p.id} fields={[f.key!]} name={p.name} />)}>
                      अनुमति माग्ने
                    </button>
                  )}
                </dd>
              </React.Fragment>
            ))}
          </dl>
          {!facts.length && <p className="mut">थप विवरण राखिएको छैन।</p>}
        </section>
        {!!p.documents?.length && (
          <section className="card docs-card">
            <h3>कृति र कागजात</h3>
            <ul className="docs">
              {p.documents.map((d) => (
                <li key={d.path}>
                  <button type="button" className="doc" onClick={() => setViewDoc(d)}>
                    <span className="doc-ic" aria-hidden="true">PDF</span>
                    <span className="doc-t"><b>{d.name}</b><small>{d.size ? np((d.size / 1048576).toFixed(1)) + " MB" : "PDF"}</small></span>
                    <span aria-hidden="true">›</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
        </div>
      </div>

      <section className="card">
        <div className="prof-bar">
          <h3>{other ? "परिवार" : "मेरो परिवार"}</h3>
          {!other && <button className="ghost" onClick={() => openDialog(<LinkFamilyDialog p={p} />)}>+ परिवारमा सदस्य थप्ने</button>}
        </div>
        {family.length ? <LiveLegend /> : null}
        {family.length ? (
          <div className="kin-grid">
            {family.map(({ q, l, extra }) => (
              <div className="kin-w" key={q.id}>
                <button className={`kin g${q.gender || "O"} ${q.is_living === false ? "dead" : ""}`} onClick={() => (other ? openProfile(q.id) : pick(q.id))}>
                  <span className="kin-av" data-tip={q.id}><Avatar g={q.gender} photo={q.photo_url} live={q.is_living} /></span>
                  <b>{perms.nm(q)}</b>
                  <small>{l}</small>
                </button>
                {extra && !other && (
                  <button type="button" className="kin-x" aria-label={`${q.name} लाई परिवार सूचीबाट हटाउने`} title="परिवार सूचीबाट हटाउने" onClick={async () => {
                    if (!confirm(`"${q.name}" लाई परिवार सूचीबाट हटाउने? (वंशावलीबाट होइन)`)) return;
                    const e = await setFamilyLink(p.id, q.id, false);
                    toast(e ? "⚠ " + e : "✅ सूचीबाट हटाइयो");
                  }}>×</button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="mut">बुबा-आमा, जीवनसाथी, दाजुभाइ-दिदीबहिनी वा सन्तान अहिलेसम्म जोडिएका छैनन्।</p>
        )}
      </section>

      {kinBlocks.map((kb) => (
        <section className="card" key={kb.key}>
          <div className="prof-bar"><h3>{kb.title}</h3></div>
          <ul className="kin-names">
            {kb.items.map((k, i) => (
              <li key={i} className={`g${k.g || "O"}`} title="नाम मात्र देखिन्छ; पूरा प्रोफाइल हेर्न अनुमति चाहिन्छ">
                <b>{k.n}</b> <small>{KIN_REL[k.r] || "आफन्त"}</small>
              </li>
            ))}
          </ul>
          <p className="mut"><small>यी व्यक्तिको नाम मात्र देखिन्छ। पूरा प्रोफाइल हेर्न अनुमति चाहिन्छ।</small></p>
        </section>
      ))}

      <section className="card chart-card">
        <div className="prof-bar">
          <div className="ctabs" role="tablist" aria-label="वंश चार्ट">
            {tabs.map((t) => (
              <button key={t.k} type="button" role="tab" id={`ct-${t.k}`} aria-selected={tab === t.k} aria-controls="ct-panel" tabIndex={tab === t.k ? 0 : -1} className={tab === t.k ? "on" : ""} onClick={() => setCtab(t.k)} onKeyDown={tabKey}>
                {t.l}
              </button>
            ))}
          </div>
          <span className="chart-tools">
            {tab === "desc" && <ZoomPill zoom={zoom} set={setZoom} />}
            {perms.act !== "general" && (tab !== "royal" || (royal && royal.count > 1)) && (
              <ChartMenu busy={fanBusy === tab ? tab : ""} onPick={(f) => saveChart(tab, f)} />
            )}
          </span>
        </div>
        <div id="ct-panel" role="tabpanel" aria-labelledby={`ct-${tab}`} className="ct-panel">
          {tab === "royal" && (
            <>
              <p className="ct-sub">वंशवृक्ष <span>— हजुरबुबा-हजुरआमा, बुबा-आमा, दाजुभाइ-दिदीबहिनी, सन्तान र भतिजा-भतिजी</span></p>
              {royal && royal.count > 1 ? (
                <FitBox svg={royal.svg} label={`${p.name} — हजुरबुबादेखिको वंशवृक्ष`} openBtn={false} onSlot={(k) => p && openDialog(<SlotDialog me={p} slot={k.replace(/^x-/, "") as SlotKey} />)} />
              ) : (
                <FitBox svg={chart?.svg || ""} label={`${p.name} — वंशवृक्ष`} />
              )}
              <p className="ct-note">
                बुबा-आमाको नाम रेकर्डमा भए मात्र माथिल्ला पुस्ता देखिन्छन्।{" "}
                {(!other || perms.canEdit(p.id)) && (
                  <button type="button" className="lnk" onClick={() => openDialog(<MissingDialog p={p} />)}>+ नपुगेको विवरण थप्नुहोस्</button>
                )}
              </p>
            </>
          )}
          {tab === "desc" && desc && (
            <>
              <p className="ct-sub">{desc.root.id === p.id ? (other ? "यहाँदेखि तल" : "तपाईंदेखि तल") : "हजुरबुबादेखि तलका सबै"} · {np(desc.count)} जना</p>
              <div className="desc-wrap">
                <div className="desc" style={{ width: desc.width * zoom }} dangerouslySetInnerHTML={{ __html: desc.svg }} />
              </div>
              <p className="mut">सुनौलो बाटोले {other ? "यहाँसम्मको" : "तपाईंसम्मको"} वंश-क्रम देखाउँछ। चार्ट ठूलो भए दायाँ-बायाँ वा माथि-तल सार्नुहोस्।</p>
            </>
          )}
          {tab === "fan" && fan && (
            <>
              <p className="ct-sub">५ पुस्तासम्मका पुर्खा <span>— बायाँ बुबाको पक्ष, दायाँ आमाको पक्ष</span></p>
              <div className="fan-wrap" dangerouslySetInnerHTML={{ __html: fan.svg }} />
              <p className="mut">बायाँ भाग बुबाको पक्ष, दायाँ भाग आमाको पक्ष। भित्रबाट बाहिर एक-एक पुस्ता माथि जान्छ।</p>
            </>
          )}
        </div>
      </section>

      {baral ? (
        <section className="card">
          <div className="prof-bar">
            <h3>साझा वंश-जानकारी</h3>
            <Link href="/history">पूरा इतिहास पढ्नुहोस्</Link>
          </div>
          <dl className="facts">
            {IDENTITY.filter((x) => ["गोत्र", "वेद", "प्रवर", "थरको स्रोत"].includes(x.k)).map((x) => (
              <React.Fragment key={x.k}>
                <dt>{x.k}</dt>
                <dd>
                  {x.v.replace(/\s*\(परम्परागत\)\s*$/, "")} <span className={"ev b-" + x.b} title={BASIS[x.b].t}>{BASIS[x.b].l}</span>
                </dd>
              </React.Fragment>
            ))}
          </dl>
        </section>
      ) : (
        <section className="card">
          <div className="prof-bar">
            <h3>गोत्र र प्रवर</h3>
            <Link href="/history">बराल वंशको इतिहास</Link>
          </div>
          <p className="mut">{other ? "साइटमा देखाइएको गोत्र, वेद र प्रवर बराल थरको हो। यो व्यक्ति अर्को थरमा जन्मिएकाले गोत्र र प्रवर फरक हुन सक्छ; यहाँ अनुमान गरेर राखिएको छैन।" : "साइटमा देखाइएको गोत्र, वेद र प्रवर बराल थरको हो। तपाईं अर्को थरमा जन्मनुभएकाले तपाईंको गोत्र र प्रवर फरक हुन सक्छ; यहाँ अनुमान गरेर राखिएको छैन।"}</p>
        </section>
      )}

      {!other && (
        <>
          <h3 className="prof-h">मैले पठाएका सुझाव</h3>
          <MineView />
        </>
      )}
      <PdfViewer doc={viewDoc} onClose={() => setViewDoc(null)} />
    </div>
  );
}
