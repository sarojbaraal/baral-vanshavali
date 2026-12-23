"use client";
// Profile side panel (FamilySearch-style) — ported from the original app.js detail().
import React, { useEffect, useMemo, useRef, useState } from "react";
import { relMap, relsOf, genNo } from "@/lib/vansh/relations";
import { ordinalOf } from "@/lib/vansh/kinship";
import type { VPerson } from "@/lib/vansh/types";
import { chartGoto } from "@/lib/vansh/chartGoto";
import { ageLabel, deceasedLine, neDate, neTime } from "@/lib/vansh/bs";
import { ProofDate, VerifiedBadge } from "./ui";
import { generateAiSummary } from "@/lib/vansh/aiSummary";
import { AI_TEXT_ENABLED } from "@/lib/vansh/aiFlag";
import { cleanHighlights, hlLabel } from "@/lib/vansh/highlights";
import { ageN, autoMarital, dispName, dropSharedSurname, fbOk, maritalLabel, np, yr } from "@/lib/vansh/text";
import { gnum } from "@/lib/vansh/generation";
import { openDoc } from "@/lib/vansh/docs";
import { useVansh } from "./VanshContext";
import { Avatar, KidCount } from "./ui";
import { AddMenu, DeleteDialog, HideDialog, InviteDialog, PersonForm } from "./PersonDialogs";
import { PersonRoute } from "./PersonRoute";
import { FieldRequestDialog } from "./FieldAccess";
import { PrivacyDialog } from "./AccountDialogs";

function Box({ c, ic, l, children, mg, lock, ask }: { c: string; ic: string; l: string; children?: React.ReactNode; mg?: boolean; lock?: boolean; ask?: () => void }) {
  if (!children && !lock) return null;
  if (!children)
    return (
      <div className={`ib w lockd${mg ? " mgl" : ""}`} style={{ ["--c" as string]: mg ? "var(--mg)" : c }} title="यो विवरण मालिकले वा साइटको नियमले लुकाएको छ">
        <span className="ii">🔒</span>
        <div>
          <small>{l}</small>
          <b>गोप्य</b>
          {ask && (
            <button type="button" className="fa-ask" onClick={ask}>
              अनुमति माग्ने
            </button>
          )}
        </div>
      </div>
    );
  return (
    <div className={`ib w${mg ? " mgl" : ""}`} style={{ ["--c" as string]: mg ? "var(--mg)" : c }}>
      <span className="ii">{ic}</span>
      <div>
        <small>{l}</small>
        <b>{children}</b>
      </div>
    </div>
  );
}

/** Section heading that folds / unfolds its content. */
function Sec({ id, title, col, toggle, children }: { id: string; title: React.ReactNode; col: Record<string, boolean>; toggle: (id: string) => void; children: React.ReactNode }) {
  const shut = !!col[id];
  return (
    <>
      <div
        className={`pp-h pp-tg ${shut ? "shut" : ""}`}
        id={id === "pi" ? "pi" : undefined}
        role="button"
        tabIndex={0}
        aria-expanded={!shut}
        onClick={() => toggle(id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle(id);
          }
        }}
      >
        <span>{title}</span>
        <i aria-hidden>▾</i>
      </div>
      {!shut && children}
    </>
  );
}

export default function DetailPanel({
  depthOf, onGo, onPrint, top,
}: {
  /** Distance from the viewport top (below the header) when the panel is docked beside the page. */
  top?: number;
  depthOf?: (id: string) => number | undefined;
  /** Called when a relative is clicked (tree view unfolds + glides there). */
  onGo?: (id: string) => void;
  onPrint?: (id: string) => void;
}) {
  const { db, g, me, sel, perms, pick, unpick, openDialog, toast, reload, setTab, openProfile } = useVansh();
  const [more, setMore] = useState(false);
  // desktop: the panel can be folded to a small tab so the chart is fully visible (remembered on this device)
  const [folded, setFolded] = useState(() => {
    try { return localStorage.getItem("vv_det_fold") === "1"; } catch { return false; }
  });
  const fold = (v: boolean) => {
    setFolded(v);
    try { localStorage.setItem("vv_det_fold", v ? "1" : "0"); } catch {}
  };
  const [famAll, setFamAll] = useState(false);
  const asideRef = useRef<HTMLElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  // folded sections are remembered on this device
  const [col, setCol] = useState<Record<string, boolean>>({});
  useEffect(() => {
    try {
      setCol(JSON.parse(localStorage.getItem("vv_pp_col") || "{}") || {});
    } catch {}
  }, []);
  const toggle = (id: string) =>
    setCol((c) => {
      const n = { ...c, [id]: !c[id] };
      try { localStorage.setItem("vv_pp_col", JSON.stringify(n)); } catch {}
      return n;
    });
  // the "More" dropdown closes on an outside click or Esc
  useEffect(() => {
    if (!more) return;
    const down = (e: PointerEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setMore(false);
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setMore(false);
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
  }, [more]);

  // desktop: remembered width, set by dragging the right edge
  useEffect(() => {
    try {
      const w = parseInt(localStorage.getItem("vv_det_w") || "", 10);
      if (w >= 300 && w <= 680) document.documentElement.style.setProperty("--det-w", w + "px");
    } catch {}
  }, []);
  const startResize = (e: React.PointerEvent) => {
    e.preventDefault();
    const left = asideRef.current?.getBoundingClientRect().left || 0;
    let w = 0;
    const move = (ev: PointerEvent) => {
      w = Math.max(300, Math.min(680, Math.round(ev.clientX - left)));
      document.documentElement.style.setProperty("--det-w", w + "px");
    };
    const up = () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      if (w) try { localStorage.setItem("vv_det_w", String(w)); } catch {}
    };
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
  };
  // Esc closes the panel (not while a dialog or a text field has focus)
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      if (document.querySelector("dialog[open]")) return;
      const t = e.target as HTMLElement | null;
      if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      unpick();
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [unpick]);
  // phone bottom sheet: three snap heights; swipe up = taller, swipe down = shorter (then close)
  const [snap, setSnap] = useState<0 | 1 | 2>(1);
  const swipe = useRef<{ y: number; dy: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    if (innerWidth > 640) return;
    swipe.current = { y: e.touches[0].clientY, dy: 0 };
  };
  const onTouchMove = (e: React.TouchEvent) => {
    const s = swipe.current;
    if (!s || !asideRef.current) return;
    s.dy = e.touches[0].clientY - s.y;
    if (s.dy > 0) {
      asideRef.current.style.transform = `translateY(${s.dy}px)`;
      asideRef.current.style.transition = "none";
    }
  };
  const onTouchEnd = () => {
    const s = swipe.current;
    swipe.current = null;
    const el = asideRef.current;
    if (!s || !el) return;
    el.style.transition = "";
    el.style.transform = "";
    if (s.dy > 80) {
      if (snap === 0) unpick();
      else setSnap((snap - 1) as 0 | 1);
    } else if (s.dy < -60 && snap < 2) setSnap((snap + 1) as 1 | 2);
  };
  const [busyAi, setBusyAi] = useState(false);
  // root ancestor → … → this person, following the father (the mother when no father is recorded)
  const lineage = useMemo(() => {
    const out: VPerson[] = [];
    let cur = sel ? g.byId[sel] : undefined;
    const seen = new Set<string>();
    while (cur && !seen.has(cur.id)) {
      seen.add(cur.id);
      out.unshift(cur);
      const nxt: string | null | undefined = cur.father_id || cur.mother_id;
      cur = nxt ? g.byId[nxt] : undefined;
    }
    return out;
  }, [g.byId, sel]);
  const p = sel ? g.byId[sel] : undefined;
  if (!p) return null;

  const { can, canEdit, isAdm, isStaff, nm } = perms;
  const ce = canEdit(p.id);
  const lim = !!p.name_only;
  const rl = relMap(g, me).R[p.id];
  const ord = ordinalOf(g, p.id);
  const RL: { q: typeof p; l: string; self?: boolean }[] = relsOf(g, p);
  RL.splice(RL.filter((x) => x.l === "बुबा" || x.l === "आमा").length, 0, { q: p, l: "यही प्रोफाइल", self: true });
  const age = p.is_living !== false ? ageLabel(p) : "";
  const gone = deceasedLine(p);

  const showInChart = () => {
    if (!p) return;
    if (onGo) onGo(p.id);
    else {
      chartGoto.id = p.id;
      setTab("tree");
    }
  };

  // the full profile page of this person (the same page they see for themselves, minus what the server hides from this viewer)
  const lk = (k: string) => !!p.locked_fields?.includes(k);
  const askFn = (k: string) => (me?.position_person_id && p.id !== me.position_person_id ? () => openDialog(<FieldRequestDialog personId={p.id} fields={[k]} name={p.name} />) : undefined);
  const goProfile = () => {
    setMore(false);
    openProfile(p.id);
  };

  const aiSummary = async () => {
    setBusyAi(true);
    toast("विश्लेषण गर्दै...");
    try {
      await generateAiSummary(db, g, p);
      toast("✅ सारांश सुरक्षित भयो!");
      await reload();
    } catch (err) {
      toast("पुन: प्रयास गर्नुहोस् " + (err as Error).message);
    } finally {
      setBusyAi(false);
    }
  };

  return (
    <>
    <aside id="det" ref={asideRef} data-snap={snap} className={folded ? "folded" : ""} style={top ? { top } : undefined}>
      {folded && (
        <button type="button" className="det-tab" onClick={() => fold(false)} aria-label={`${dispName(p)} — पैनल खोल्नुहोस्`} title="पैनल खोल्नुहोस्" aria-expanded={false}>
          <span className={`pp-av g${p.gender || "O"}`}><Avatar g={p.gender} photo={p.photo_url} live={p.is_living} /></span>
          <i aria-hidden="true">›</i>
        </button>
      )}
      <div className="pp-fix" hidden={folded} onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
        <button type="button" className="sheet-handle" aria-label="उचाइ बदल्नुहोस्" onClick={() => setSnap(((snap + 1) % 3) as 0 | 1 | 2)} />
        <button className="ghost pp-fold" aria-label="पैनल लुकाउने" aria-expanded={true} title="पैनल लुकाउने (चार्ट पूरा देखिन्छ)" onClick={() => fold(true)}>‹</button>
        <button className="ghost pp-x" id="dx" aria-label="बन्द" onClick={unpick}>×</button>
        <div className="pp-top">
          <div className="pp-avw">
            <div className={`pp-av g${p.gender || "O"}`}>
              <Avatar g={p.gender} photo={p.photo_url} live={p.is_living} />
            </div>
          </div>
          <div className="pp-info">
            <h3>{dispName(p)}</h3>
            {p.hidden && <div className="pp-l hid">🙈 लुकाइएको — एडमिनले मात्र देख्छ; छाप्दा/डाउनलोडमा आउँदैन</div>}
            {rl && <div className="pp-l">💠 {rl === "तपाईं" ? "तपाईं" : "तपाईंको " + rl}</div>}
            {ord && <div className="pp-l">🔢 {ord} {p.gender === "F" ? "छोरी" : "छोरा"}</div>}
            <div className="pp-l">
              🧬 पुस्ता# {gnum(genNo(g, p.id, depthOf))}
              {age ? " · उमेर " + age : ""}
              {age && p.birth_exact && <VerifiedBadge size={15} />}
              {gone ? " · दिवङ्गत: " + gone : ""}
              {gone && p.birth_exact && p.death_exact && <VerifiedBadge size={15} />}
            </div>
            {g.addrOf(p) && <div className="pp-l">📍 {g.addrOf(p)}</div>}
          </div>
        </div>
        {!lim && (
          <div className="pp-act">
            <button className="ghost on" onClick={goProfile} title="पूरा प्रोफाइल पेज">
              <i>🪪</i>प्रोफाइल
            </button>
            <button className="ghost" onClick={showInChart} title="चार्टमा हेर्नुहोस्">
              <i>🌳</i>चार्ट
            </button>
            {ce && (
              <button className="ghost" onClick={() => openDialog(<PersonForm action="update" p={p} />, true)} title={isAdm ? "सच्याउने" : "सच्याउने (अनुरोध)"}>
                <i>✏️</i>सच्याउने
              </button>
            )}
            <div className="pp-moreW" ref={moreRef}>
              <button className={`ghost ${more ? "on" : ""}`} aria-haspopup="menu" aria-expanded={more} aria-label="थप विकल्प" title="थप विकल्प" onClick={() => setMore((m) => !m)}>
                <i>⋯</i>थप
              </button>
              {more && (
                <div className="pp-menu" role="menu">
                  {ce && <button role="menuitem" onClick={() => { setMore(false); openDialog(<AddMenu p={p} />); }}>➕ सदस्य जोड्ने</button>}
                  {perms.isStaff && me?.position_person_id !== p.id && (
                    <button role="menuitem" onClick={() => { setMore(false); openDialog(<PrivacyDialog personId={p.id} />); }}>🔒 गोपनीयता सेटिङ</button>
                  )}
                  {isAdm && AI_TEXT_ENABLED && <button role="menuitem" disabled={busyAi} onClick={() => { setMore(false); aiSummary(); }}>📖 AI सारांश</button>}
                  {onPrint && <button role="menuitem" onClick={() => { setMore(false); onPrint(p.id); }}>🖨️ प्रिन्ट</button>}
                  {ce && isAdm && <button role="menuitem" onClick={() => { setMore(false); openDialog(<InviteDialog p={p} />); }}>🔗 निम्तो पठाउने</button>}
                  {isAdm && (
                    <button role="menuitem" onClick={() => { setMore(false); openDialog(<HideDialog p={p} />); }}>
                      {p.hidden ? "👁 फेरि देखाउने" : "🙈 सदस्य लुकाउने"}
                    </button>
                  )}
                  {ce && (
                    <button role="menuitem" className="bad" onClick={() => { setMore(false); openDialog(<DeleteDialog p={p} />); }}>
                      {isAdm ? "🗑 हटाउने" : "🗑 हटाउने अनुरोध"}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      {folded ? null : lim ? (
        <p className="mut" style={{ marginTop: "1rem" }}>यो शाखाको नाम मात्र हेर्न मिल्छ।</p>
      ) : (
        <>
          {p.ai_summary && (
            <Sec id="ai" title="सारांश" col={col} toggle={toggle}>
              <div className="ib w" style={{ ["--c" as string]: "#8B5CF6" }}>
                <span className="ii">📖</span>
                <div>
                  <small>विश्लेषण</small>
                  <p style={{ margin: "0.5rem 0 0", lineHeight: 1.5, fontSize: "0.9rem" }}>{p.ai_summary}</p>
                  {!!p.ai_tags?.length && (
                    <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                      {p.ai_tags.map((t) => (
                        <span key={t} style={{ background: "var(--acc-glow)", color: "var(--acc)", padding: "0.2rem 0.6rem", borderRadius: 99, fontSize: "0.75rem", fontWeight: 600 }}>
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Sec>
          )}
          {lineage.length > 1 && (
            <Sec id="lin" title="वंश परम्परा" col={col} toggle={toggle}>
              <p className="kpt">
                {lineage.map((x, i) => (
                  <React.Fragment key={x.id}>
                    {i > 0 && <span className="ka" aria-hidden="true">&gt;</span>}
                    {can(x.id) ? (
                      <button className={`kl ${x.id === p.id ? "ke" : ""}`} onClick={() => x.id !== p.id && pick(x.id)}>{dropSharedSurname(dispName(x, true), lineage[i + 1]?.name)}</button>
                    ) : (
                      <span>{dropSharedSurname(nm(x), lineage[i + 1]?.name)}</span>
                    )}
                  </React.Fragment>
                ))}
              </p>
            </Sec>
          )}
          <Sec id="fam" title="परिवार" col={col} toggle={toggle}>
          {RL.length ? (
            (famAll ? RL : RL.slice(0, 8)).map(({ q, l, self }) => {
              const ok = can(q.id);
              return (
                <div
                  key={q.id + l}
                  className={`fr ${ok ? "" : "locked"} ${self ? "hl" : ""}`}
                  onClick={() => {
                    if (!ok || self) return;
                    if (onGo) onGo(q.id);
                    pick(q.id);
                  }}
                >
                  {ok ? <i className={`st ${q.is_living ? "live" : "gone"}`} title={q.is_living ? "जीवित" : "दिवंगत"} /> : <span>🔒</span>}
                  <div className="fn">
                    <b>{ok ? dispName(q) : nm(q)}</b>
                    <small>
                      {l}
                      {ok && yr(q.birth_bs) ? " · " + np(yr(q.birth_bs)) : ""}
                    </small>
                  </div>
                  {ok && <KidCount kids={g.kidsOf(q)} onPick={openProfile} />}
                </div>
              );
            })
          ) : (
            <p className="mut">कुनै नाता जोडिएको छैन।</p>
          )}
          {RL.length > 8 && (
            <button type="button" className="ghost fam-more" aria-expanded={famAll} onClick={() => setFamAll((v) => !v)}>
              {famAll ? "कम देखाउने" : `+${RL.length - 8} थप देखाउने`}
            </button>
          )}
          </Sec>
          <Sec id="pi" title="व्यक्तिगत विवरण" col={col} toggle={toggle}>
          <Box c="#F59E0B" ic="🎂" l="जन्म मिति" lock={lk("birth_bs")} ask={askFn("birth_bs")}>{neDate(p.birth_bs) ? <ProofDate date={p.birth_bs} exact={p.birth_exact} /> : ""}</Box>
          <Box c="#F59E0B" ic="🕰" l="जन्म समय" mg>{neTime(p.birth_time)}</Box>
          {!p.is_living && <Box c="#6B7280" ic="🕊" l="मृत्यु मिति">{neDate(p.death_bs) ? <ProofDate date={p.death_bs} exact={p.death_exact} /> : ""}</Box>}
          {!p.is_living && <Box c="#6B7280" ic="🌙" l="मृत्यु तिथि" mg>{p.death_tithi}</Box>}
          {!p.is_living && <Box c="#6B7280" ic="🩺" l="मृत्युको कारण" mg>{p.death_reason}</Box>}
          {!p.is_living && <Box c="#6B7280" ic="🪦" l="मृत्यु स्थान" mg>{p.death_place}</Box>}
          <Box c="" ic="🎓" l="शिक्षा" mg lock={lk("education")} ask={askFn("education")}>{p.education}</Box>
          <Box c="" ic="💼" l="पेशा" mg lock={lk("occupation")} ask={askFn("occupation")}>{p.occupation}</Box>
          <Box c="" ic="🏢" l="कार्यरत संस्था" mg lock={lk("organization")} ask={askFn("organization")}>{p.organization}</Box>
          {!!cleanHighlights(p.highlights).length && (
            <Box c="" ic="✨" l="जीवन-विवरण" mg>
              <span className="hl-list">
                {cleanHighlights(p.highlights).map((h, i) => (
                  <span className="hl-item" key={i}>
                    <small>{hlLabel(h.k)}</small>
                    <b>{h.u ? <a href={h.u} target="_blank" rel="noopener noreferrer">{h.t}</a> : h.t}</b>
                    {h.d && <span className="hl-d">{h.d}</span>}
                  </span>
                ))}
              </span>
            </Box>
          )}
          <Box c="" ic="👫" l="बैवाहिक स्थिति" mg>{(() => { const m = autoMarital({ stored: p.marital_status, hasSpouse: g.spousesOf(p).length > 0, birth: p.birth_bs, death: p.death_bs, living: p.is_living !== false }); return m !== "unknown" ? maritalLabel(m) : null; })()}</Box>
          <Box c="" ic="💒" l="विवाह मिति" mg lock={lk("marriage_bs")} ask={askFn("marriage_bs")}>{neDate(p.marriage_bs) ? <ProofDate date={p.marriage_bs} exact={p.marriage_exact} /> : ""}</Box>
          {p.marital_status === "divorced" && <Box c="" ic="💔" l="सम्बन्ध विच्छेद मिति" mg lock={lk("divorce_bs")} ask={askFn("divorce_bs")}>{neDate(p.divorce_bs) ? <ProofDate date={p.divorce_bs} exact={p.divorce_exact} /> : ""}</Box>}
          {p.gender === "F" && (
            <>
              <Box c="#EC4899" ic="👰" l="विवाहअघिको थर">{p.maiden_name}</Box>
              <Box c="#EF4444" ic="💍" l="विवाहपछिको थर">{p.married_name}</Box>
            </>
          )}
          <Box c="#F59E0B" ic="📌" l="जन्म स्थान" lock={lk("birth_place")} ask={askFn("birth_place")}>{p.birth_place}</Box>
          <Box c="#14B8A6" ic="📞" l="फोन" lock={lk("phone")} ask={askFn("phone")}>{p.phone ? np(p.phone) : p.phone}</Box>
          {(isStaff || p.id === me?.position_person_id) && <Box c="#3B82F6" ic="✉️" l="इमेल (लगइन)">{p.email}</Box>}
          <Box c="#8B5CF6" ic="📍" l="ठेगाना" lock={lk("address") && p.is_living !== false} ask={askFn("address")}>{g.addrOf(p)}</Box>
          <div className="ib w plc-edit">
            <button type="button" className="ghost" onClick={() => openDialog(<PersonRoute p={p} />, true)}>🧭 बसाइँसराइको बाटो (नक्सामा)</button>
          </div>
          {(isStaff || p.id === me?.position_person_id) && (
            <div className="ib w plc-edit">
              <button type="button" className="ghost" onClick={() => openDialog(<PersonForm action="update" p={p} focus="places" />, true)}>📍 ठेगाना र बसाइँसराइ (स्थायी · हाल · जन्मस्थान)</button>
            </div>
          )}
          {fbOk(p.facebook) && (
            <Box c="#1877F2" ic="🔗" l="Facebook">
              <a href={p.facebook!} target="_blank" rel="noopener noreferrer">प्रोफाइल खोल्नुहोस्</a>
            </Box>
          )}
          <Box c="#D97706" ic="📝" l="टिप्पणी">{p.notes}</Box>
          {!!p.documents?.length && (
            <Box c="#0EA5E9" ic="📎" l="कागजात (PDF)">
              <span className="dl">
                {p.documents.map((d) => (
                  <button key={d.path} type="button" className="ghost" onClick={async () => { const e = await openDoc(db, d.path); if (e) toast(e); }}>📄 {d.name}</button>
                ))}
              </span>
            </Box>
          )}
          </Sec>
        </>
      )}
    </aside>
    <div className="det-grip" style={top ? { top } : undefined} role="separator" aria-orientation="vertical" aria-label="चौडाइ मिलाउनुहोस्" onPointerDown={startResize} />
    </>
  );
}
