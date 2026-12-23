"use client";
// App shell: header (tabs, user, theme), the active view, profile panel, dialogs, toast, PWA install button.
import Crumbs from "./Crumbs";
import PersonTip from "./PersonTip";
import React, { useEffect, useRef, useState } from "react";
import { DownloadDialog } from "./DownloadMenu";
import Link from "next/link";
import { ROLE_L } from "@/lib/vansh/graph";
import { np } from "@/lib/vansh/text";
import type { Role, TabKey } from "@/lib/vansh/types";
import { VanshProvider, useVansh } from "./VanshContext";
import { Avatar, DialogHost, Toast } from "./ui";
import SearchPalette from "./SearchPalette";
import { AuthView, PendingView, PosView, ResetView } from "./AuthViews";
import { MembersView } from "./ListViews";
import SiteNav, { type AccountAction, type AccountInfo } from "@/components/site/SiteNav";
import TreeView from "./TreeView";
import DetailPanel from "./DetailPanel";
import { AdminView } from "./RequestViews";
import ProfileView from "./ProfileView";
import { PrivacyDialog, ReportDialog } from "./AccountDialogs";
import { AccessDialog } from "./FieldAccess";
import { MailDialog } from "./Mail";
import { BranchStaffDialog } from "./BranchStaff";
import OverviewView from "./OverviewView";
import { AnchorDialog, PasswordDialog, PersonForm } from "./PersonDialogs";
import { useDailyEvents, useTodayLabel } from "./HeroAi";
import { neStamp } from "@/lib/vansh/bs";

const APP_VER = process.env.NEXT_PUBLIC_APP_VER || "dev";

function InstallButton() {
  const [ev, setEv] = useState<Event & { prompt?: () => void } | null>(null);
  useEffect(() => {
    const h = (e: Event) => {
      e.preventDefault();
      setEv(e as Event & { prompt?: () => void });
    };
    addEventListener("beforeinstallprompt", h);
    return () => removeEventListener("beforeinstallprompt", h);
  }, []);
  if (!ev) return null;
  return (
    <button
      id="inst"
      onClick={() => {
        ev.prompt?.();
        setEv(null);
      }}
    >
      📲 एप इन्स्टल गर्नुहोस्
    </button>
  );
}

function Shell() {
  const { db, phase, me, act, roles, setAct, tab, setTab, profId, sel, perms, treeApi, people, openDialog, online, outbox, syncNow, discardOutbox, previewAs, setPreviewAs, g, toast, dialog, openProfile, trees, activeTree, setTreeId } = useVansh();
  const [wide, setWide] = useState(true);
  const [hdrH, setHdrH] = useState(72);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const f = () => {
      setWide(innerWidth > 640);
      const r = document.querySelector(".sn")?.getBoundingClientRect();
      setHdrH(Math.max(0, Math.round(r?.bottom ?? 52)) + 6);
    };
    f();
    addEventListener("resize", f);
    addEventListener("scroll", f, { passive: true });
    return () => {
      removeEventListener("resize", f);
      removeEventListener("scroll", f);
    };
  }, [phase]);

  // "मुख्य डाउनलोड मेनुमा जाने" (शाखा प्रिन्ट) works from any tab
  useEffect(() => {
    const h = () => openDialog(<DownloadDialog />);
    window.addEventListener("vv-open-download", h);
    return () => window.removeEventListener("vv-open-download", h);
  }, [openDialog]);

  // register the service worker (offline shell)
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js")
      .then(() => navigator.serviceWorker.ready)
      .then((reg) => {
        // first visit: the files this page already loaded are handed to the worker so the next start works offline
        const urls = [location.pathname, ...performance.getEntriesByType("resource").map((x) => x.name).filter((n) => n.startsWith(location.origin))];
        reg.active?.postMessage({ type: "cache", urls });
      })
      .catch(() => {});
  }, []);

  const inApp = phase === "app";
  // Ctrl/⌘+K jumps to the search box of the current view
  useEffect(() => {
    if (!inApp) return;
    const k = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        const el = ["q", "fq", "mq"].map((i) => document.getElementById(i) as HTMLInputElement | null).find((x) => x && x.offsetParent);
        if (el) { e.preventDefault(); el.focus(); el.select(); }
      }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [inApp]);
  useDailyEvents(inApp);
  const todayTxt = useTodayLabel();
  const eff: TabKey =
    (tab === "admin" && !perms.isStaff) ? "fam" : tab;
  const panelOpen = inApp && !!sel && !!people.length;
  const pushed = panelOpen && wide;

  useEffect(() => {
    document.body.classList.toggle("det-open", pushed);
    return () => document.body.classList.remove("det-open");
  }, [pushed]);


  const dispName = (me?.position_person_id && people.find((p) => p.id === me.position_person_id)?.name) || me?.full_name || me?.email || "";
  const [oauthOnly, setOauthOnly] = useState(false);
  useEffect(() => {
    if (phase !== "app") return;
    db.auth.getUser().then(({ data }) => {
      const u = data.user;
      const ids = (u?.identities || []).map((i) => i.provider);
      setOauthOnly(!!u && ids.length > 0 && !ids.includes("email"));
    });
  }, [db, phase]);
  const showWho = phase === "app" || phase === "pos" || phase === "pending";

  const banner = previewAs ? (
    <div className="card preview-bar" role="status">
      🔎 पूर्वावलोकन: <b>{g.byId[previewAs]?.name}</b> ले देख्ने दृश्य ({act ? ROLE_L[act] : ""}) — केवल हेर्न मात्र, कुनै डेटा बदलिँदैन।{" "}
      <button onClick={() => setPreviewAs(null)}>बन्द गर्ने</button>
    </div>
  ) : null;
  // new access requests: shown inside the site (a dot on the account menu and a message), never by email
  const [reqN, setReqN] = useState(0);
  const [mailN, setMailN] = useState(0);
  const seenMail = useRef<number | null>(null);
  const seenN = useRef<number | null>(null);
  const meId = me?.id;
  const noDialog = dialog === null;
  useEffect(() => {
    if (!inApp || !meId || previewAs) return;
    let off = false;
    const poll = async () => {
      if (document.visibilityState === "hidden") return;
      const { data } = await db.rpc("my_field_access");
      if (off || !data) return;
      const n = Array.isArray((data as { incoming?: unknown[] }).incoming) ? (data as { incoming: unknown[] }).incoming.length : 0;
      setReqN(n);
      if (n > (seenN.current ?? 0)) toast(`🔑 ${n} नयाँ अनुमति अनुरोध — खाता मेनु → विवरण हेर्ने अनुमति`);
      seenN.current = n;
      const { data: mu } = await db.rpc("mail_unread");
      if (off) return;
      const mn = typeof mu === "number" ? mu : 0;
      setMailN(mn);
      if (mn > (seenMail.current ?? 0)) toast(`✉ ${mn} नयाँ सन्देश — खाता मेनु → सन्देश`);
      seenMail.current = mn;
    };
    poll();
    const t = setInterval(poll, 60000);
    document.addEventListener("visibilitychange", poll);
    return () => {
      off = true;
      clearInterval(t);
      document.removeEventListener("visibilitychange", poll);
    };
  }, [db, inApp, meId, previewAs, toast, noDialog]);
  // a शाखा-एडमिन (admin of a tree branch) gets the "मेरो शाखा" menu item
  const [branchAdmin, setBranchAdmin] = useState(false);
  useEffect(() => {
    if (!inApp || !meId || previewAs) return;
    let off = false;
    db.rpc("my_branch_staff").then(({ data }) => { if (!off) setBranchAdmin(Array.isArray(data) && data.length > 0); }, () => {});
    return () => { off = true; };
  }, [db, inApp, meId, previewAs]);
  const meP = me?.position_person_id ? g.byId[me.position_person_id] : undefined;
  const account: AccountInfo | null = showWho
    ? {
        name: dispName,
        avatar: <Avatar g={meP?.gender} photo={meP?.photo_url} />,
        roles: roles.map((r) => ({ key: r, label: ROLE_L[r] })),
        act,
        onRole: (k) => setAct(k as Role),
        trees,
        tree: activeTree?.id ?? null,
        onTree: setTreeId,
        staff: perms.isStaff,
        branch: branchAdmin && !previewAs,
        canSearch: phase === "app",
        badge: reqN,
        mailBadge: mailN,
        oauthOnly,
        version: `आज ${todayTxt}${perms.isAdm ? ` · Build: ${APP_VER}` : ` · ${APP_VER}`}`,
        onAction: (a) => {
          if (a === "profile") setTab("me");
          else if (a === "search") setSearchOpen(true);
          else if (a === "add") openDialog(<PersonForm action="add" />, true);
          else if (a === "kin") openDialog(<AnchorDialog />);
          else if (a === "editme") { if (meP) openDialog(<PersonForm action="update" p={meP} />, true); else openDialog(<AnchorDialog />); }
          else if (a === "download") openDialog(<DownloadDialog />);
          else if (a === "privacy") openDialog(<PrivacyDialog />);
          else if (a === "access") openDialog(<AccessDialog />);
          else if (a === "mail") openDialog(<MailDialog />);
          else if (a === "branch") openDialog(<BranchStaffDialog />);
          else if (a === "report") openDialog(<ReportDialog />);
          else if (a === "password") openDialog(<PasswordDialog />);
          else if (a === "logout") db.auth.signOut();
        },
      }
    : null;
  // Ctrl/⌘+K and "/" open the member search (not while typing somewhere, nor over another dialog)
  const canSearch = phase === "app";
  useEffect(() => {
    if (!canSearch) return;
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
      const mod = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k";
      const slash = e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !typing;
      if (!mod && !slash) return;
      if (document.querySelector("dialog[open]")) return;
      e.preventDefault();
      setSearchOpen(true);
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [canSearch]);
  const doRef = useRef<string | null>(null);
  useEffect(() => {
    if (!inApp || doRef.current) return;
    const u = new URL(location.href);
    const d = u.searchParams.get("do");
    if (!d) return;
    // "open:<id>" = that person's profile; "fix:<id>:<field>" = edit form (members outside their edit area are told so)
    const m = /^(open|fix):([^:]+)(?::(.+))?$/.exec(d);
    if (m && !g.byId[m[2]]) return;
    doRef.current = d;
    u.searchParams.delete("do");
    history.replaceState(null, "", u.pathname + u.search);
    if (m) {
      const per = g.byId[m[2]];
      if (m[1] === "open") openProfile(per.id);
      else if (perms.canEdit(per.id)) openDialog(<PersonForm action="update" p={per} />, true);
      else toast("यो व्यक्ति तपाईंको सम्पादन क्षेत्रमा हुनुहुन्न — नजिकको परिवारका सदस्य वा एडमिनलाई भन्नुहोस्।");
      return;
    }
    account?.onAction(d as AccountAction);
  });

  let body: React.ReactNode = null;
  if (phase === "auth")
    body = (
      <>
        <div className="card gate" role="note">
          🔒 वंशवृक्ष र परिवारको विवरण हेर्न लगइन वा दर्ता गर्नुहोस्। <Link href="/history">इतिहास</Link> भने सबैका लागि खुला छ।
        </div>
        <AuthView />
      </>
    );
  else if (phase === "reset") body = <ResetView />;
  else if (phase === "pos") body = <PosView />;
  else if (phase === "pending") body = <PendingView />;
  else if (inApp)
    body = {
      fam: <MembersView />,
      tree: <TreeView />,
      mem: <MembersView />,
      me: <ProfileView />,
      mine: <ProfileView />,
      pf: <ProfileView pid={profId || undefined} />,
      admin: <AdminView />,
      ov: <OverviewView />,
    }[eff];

  return (
    <>
      <SiteNav
        active={
          !inApp ? "none" : eff === "tree" ? "lineage" : eff === "fam" || eff === "mem" || eff === "pf" ? "members" : eff === "me" || eff === "mine" ? "profile"
          : eff === "admin" ? "admin" : "none"
        }
        account={account}
        pending={phase === "loading"}
        onTab={inApp ? (t) => setTab(t) : undefined}
      />
      {inApp && (!online || outbox.length > 0) && (
        <div className="offb" role="status">
          {!online && <div>📴 इन्टरनेट छैन — पछिल्लो सुरक्षित डाटा देखाइँदैछ। हेर्ने, खोज्ने, थप्ने र सच्याउने सबै चल्छ; परिवर्तन इन्टरनेट आएपछि आफैँ सर्भरमा जान्छ।</div>}
          {outbox.filter((i) => !i.error).length > 0 && (
            <div>
              ⏳ पठाउन बाँकी: {np(outbox.filter((i) => !i.error).length)} परिवर्तन
              {online && <button className="ghost" onClick={() => syncNow()}>अहिले पठाउने</button>}
            </div>
          )}
          {outbox.filter((i) => i.error).map((i) => (
            <div key={i.id} className="offe">
              ⚠ पठाउन सकिएन ({neStamp(i.ts, true)}): {i.error}
              <button className="ghost" onClick={() => discardOutbox(i.id)}>हटाउने</button>
            </div>
          ))}
        </div>
      )}
      <main id="app" className={inApp && eff === "tree" ? "wide" : ""} style={pushed ? { marginLeft: "calc(var(--det-w, 460px) + 18px)", marginRight: 0 } : undefined}>
        {/* skip-link target and the page's one h1 (screen readers announce the section) */}
        <h1 id="main" tabIndex={-1} className="vh">{inApp ? PAGE_H1[eff] : "हाम्रो वंशावली"}</h1>
        {phase === "loading" ? <div className="boot" role="status" aria-live="polite">
          <svg className="boot-mark" viewBox="0 0 120 120" width="112" height="112" aria-hidden="true">
            <circle cx="60" cy="60" r="56" className="bm-bg" />
            {["M60 96V52", "M60 52V24", "M60 52L36 38", "M60 52L84 38", "M60 72L26 62", "M60 72L94 62"].map((d, i) => (
              <path key={d} d={d} pathLength={1} className="bm-l" style={{ ["--d" as string]: `${i * 0.18}s` }} />
            ))}
            {[[60, 24], [36, 38], [84, 38], [26, 62], [94, 62]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="6.5" className="bm-n" style={{ ["--d" as string]: `${0.5 + i * 0.18}s` }} />
            ))}
          </svg>
          <span>वंशावली खुल्दैछ…</span>
        </div> : <>{banner}{inApp && !previewAs && (reqN > 0 || mailN > 0) && (
          <div className="card notice-bar" role="status">
            {reqN > 0 && <button className="ghost" onClick={() => account?.onAction("access")}>🔑 {np(reqN)} नयाँ अनुमति अनुरोध — हेर्नुहोस्</button>}
            {mailN > 0 && <button className="ghost" onClick={() => account?.onAction("mail")}>✉ {np(mailN)} नयाँ सन्देश — पढ्नुहोस्</button>}
          </div>
        )}{inApp && <Crumbs tab={eff} />}{body}</>}
      </main>
      {panelOpen && (
        <div style={pushed ? ({ ["--det-top" as string]: `${hdrH}px` } as React.CSSProperties) : undefined}>
          <DetailPanel
            top={pushed ? hdrH : undefined}
            depthOf={eff === "tree" ? (id) => treeApi.current?.depthOf(id) : undefined}
            onGo={eff === "tree" ? (id) => treeApi.current?.reveal(id) : undefined}
            onPrint={eff === "tree" ? (id) => treeApi.current?.print(id) : undefined}
          />
        </div>
      )}
      <DialogHost />
      {canSearch && <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />}
      <PersonTip />
      <Toast />
      <InstallButton />
    </>
  );
}

const PAGE_H1: Record<TabKey, string> = {
  me: "मेरो प्रोफाइल", fam: "परिवार", tree: "वंशवृक्ष", mem: "सदस्यहरू", mine: "मेरो परिवार", admin: "व्यवस्थापन", ov: "सारांश", pf: "प्रोफाइल",
};

export default function VanshApp() {
  return (
    <VanshProvider>
      <Shell />
    </VanshProvider>
  );
}
