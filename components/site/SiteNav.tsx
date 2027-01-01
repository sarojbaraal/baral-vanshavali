"use client";
// The one navigation bar of the site: same on public pages and inside the app. Signed-out visitors get the public menu;
// signed-in members get the member menu, a role switch and an avatar menu with their account actions.
import "./site.css";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { clearAuthHint } from "@/lib/vansh/authHint";
import { createClient } from "@/utils/supabase/client";
import { myRoles, ROLE_L } from "@/lib/vansh/graph";
import type { VProfile } from "@/lib/vansh/types";

export type NavKey = "home" | "history" | "profile" | "lineage" | "members" | "contact" | "admin" | "none";
export type AppTab = "me" | "fam" | "tree" | "mem" | "admin";
export type AccountAction = "profile" | "add" | "search" | "kin" | "editme" | "download" | "privacy" | "access" | "branch" | "mail" | "report" | "password" | "logout";

export interface AccountInfo {
  name: string;
  /** photo / default figure, drawn inside the round avatar button */
  avatar: React.ReactNode;
  roles: { key: string; label: string }[];
  act: string | null;
  onRole?: (key: string) => void;
  /** shown only when the member can open two or more family trees */
  trees?: { id: string; name: string }[];
  tree?: string | null;
  onTree?: (id: string) => void;
  /** acting role is admin or moderator: shows the एडमिन item */
  staff: boolean;
  oauthOnly?: boolean;
  version?: string;
  /** new access requests waiting for this person: a dot on the avatar and a count on the menu item */
  badge?: number;
  /** unread site messages */
  mailBadge?: number;
  /** is the एडमिन of a tree branch: shows "मेरो शाखा" */
  branch?: boolean;
  /** may use the member search (approved members only) */
  canSearch?: boolean;
  onAction: (a: AccountAction) => void;
}

type Item = { k: NavKey; l: string; href: string; tab?: AppTab };

// signed out: the public pages and the tree gate. Signed in: five places, one question each —
// home (what is new), the tree (who are we), members (who is who), history, profile (who am I). "सम्पर्क" lives in the footer and the account menu.
const OUT: Item[] = [
  { k: "home", l: "गृहपृष्ठ", href: "/" },
  { k: "lineage", l: "वंशवृक्ष", href: "/app?tab=tree", tab: "tree" },
  { k: "members", l: "सदस्य", href: "/app?tab=fam", tab: "fam" },
  { k: "history", l: "इतिहास", href: "/history" },
  { k: "contact", l: "सम्पर्क", href: "/contact" },
];
const IN: Item[] = [
  { k: "home", l: "गृहपृष्ठ", href: "/" },
  { k: "lineage", l: "वंशवृक्ष", href: "/app?tab=tree", tab: "tree" },
  { k: "members", l: "सदस्य", href: "/app?tab=fam", tab: "fam" },
  { k: "history", l: "इतिहास", href: "/history" },
  { k: "profile", l: "प्रोफाइल", href: "/app?tab=me", tab: "me" },
];
const ADMIN: Item = { k: "admin", l: "एडमिन", href: "/app?tab=admin", tab: "admin" };

const MENU: { a: AccountAction; l: string; icon: string; sep?: boolean }[] = [
  { a: "profile", l: "प्रोफाइल", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" },
  { a: "privacy", l: "गोपनीयता सेटिङ", icon: "M6 11V8a6 6 0 1 1 12 0v3M5 11h14v10H5z", sep: true },
  { a: "mail", l: "सन्देश", icon: "M4 5h16v14H4zM4 7l8 6 8-6" },
  { a: "access", l: "विवरण हेर्ने अनुमति", icon: "M15 7a4 4 0 1 1-3.5 5.9L4 20v-3h3v-2h2v-2l2.6-2.1A4 4 0 0 1 15 7z" },
  { a: "branch", l: "मेरो शाखा", icon: "M12 21V11M12 11c-4 0-6-2-6-5M12 11c4 0 6-2 6-5M8 21h8" },
  { a: "report", l: "समस्या रिपोर्ट", icon: "M12 3l10 18H2zM12 10v5M12 18v.5" },
];

// icons for the bottom bar (phones/tablets): 24px outline paths, one per place
const ICON: Record<string, string> = {
  home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
  lineage: "M12 21V11M12 11c-4 0-6-2-6-5M12 11c4 0 6-2 6-5M12 16c-3 0-5-1.5-5-4M12 16c3 0 5-1.5 5-4M8 21h8",
  members: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3c2 .7 3.5 2.6 3.5 5.7",
  history: "M4 5.5C6.5 4 9.5 4 12 5.5c2.5-1.5 5.5-1.5 8 0V19c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0zM12 5.5V19",
  profile: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4.4 3.6-7 8-7s8 2.6 8 7",
  admin: "M12 3l8 3v6c0 4.5-3.3 7.8-8 9-4.7-1.2-8-4.5-8-9V6zM9 12l2.2 2.2L15.5 10",
  contact: "M4 5h16v14H4zM4 7l8 6 8-6",
  login: "M14 4h6v16h-6M10 8l-4 4 4 4M6 12h10",
};

export function Logo({ size = 48 }: { size?: number }) {
  // the approved Baral heritage badge (public/logo.png)
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/logo.png" width={size} height={size} alt="" aria-hidden="true" className="sn-logo" decoding="async" />;
}

/** Round avatar content: the member's photo (or default figure) when there is one, otherwise the first letter. */
function PubAvatar({ name, photo }: { name: string; photo: string | null }) {
  const [bad, setBad] = useState(false);
  const initial = Array.from(name.trim())[0] || "•";
  // eslint-disable-next-line @next/next/no-img-element
  if (photo && !bad) return <img src={photo} alt="" draggable={false} onError={() => setBad(true)} />;
  return <span className="sn-ini">{initial}</span>;
}

/** On public pages the app is not mounted, so read the session and profile here. */
function usePublicAccount(enabled: boolean): AccountInfo | null | undefined {
  const router = useRouter();
  const [act, setAct] = useState<string | null>(null);
  const [raw, setRaw] = useState<{ name: string; roles: string[]; photo: string | null; approved: boolean } | null | undefined>(undefined);

  useEffect(() => {
    if (!enabled) return;
    let off = false;
    const db = createClient();
    db.auth
      .getSession()
      .then(async ({ data }) => {
        if (!data.session) return !off && setRaw(null);
        const { data: pr } = await db.from("profiles").select("*").eq("id", data.session.user.id).maybeSingle();
        const p = pr as VProfile | null;
        const rs = myRoles(p);
        let saved: string | null = null;
        try {
          saved = localStorage.getItem("vv_role");
        } catch {}
        let photo: string | null = null;
        try {
          const { data: av } = await db.rpc("my_avatar");
          photo = (av as { photo_url?: string | null } | null)?.photo_url || null;
        } catch {}
        if (off) return;
        setAct(saved && (rs as string[]).includes(saved) ? saved : rs[0] || null);
        setRaw({ name: p?.full_name || data.session.user.email || "", roles: rs, photo, approved: !!p && p.role !== "pending" });
      })
      .catch(() => !off && setRaw(null));
    return () => {
      off = true;
    };
  }, [enabled]);

  return useMemo<AccountInfo | null | undefined>(() => {
    if (raw === undefined) return undefined;
    if (raw === null) return null;
    return {
      name: raw.name,
      avatar: <PubAvatar name={raw.name} photo={raw.photo} />,
      roles: raw.roles.map((r) => ({ key: r, label: ROLE_L[r as keyof typeof ROLE_L] || r })),
      act,
      staff: act === "admin" || act === "moderator",
      canSearch: raw.approved,
      onRole: (k) => {
        setAct(k);
        try {
          localStorage.setItem("vv_role", k);
        } catch {}
      },
      onAction: (a) => {
        if (a === "logout") {
          createClient().auth.signOut().then(() => router.refresh());
          setRaw(null);
        } else router.push(a === "profile" ? "/app?tab=me" : `/app?do=${a}`);
      },
    };
  }, [raw, act, router]);
}

function AccountMenu({ acc }: { acc: AccountInfo }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const go = (a: AccountAction) => {
    setOpen(false);
    acc.onAction(a);
  };
  return (
    <div className="sn-acc" ref={ref}>
      <button className="sn-avbtn" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} title={acc.name}>
        <span className="sn-av">{acc.avatar}</span>
        <svg className="sn-caret" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="sn-sr">खाता मेनु{acc.badge ? ` — ${acc.badge} नयाँ अनुमति अनुरोध` : ""}{acc.mailBadge ? ` — ${acc.mailBadge} नयाँ सन्देश` : ""}</span>
        {!!(acc.badge || acc.mailBadge) && <span className="sn-dot" aria-hidden="true" />}
      </button>
      {open && (
        <div className="sn-pop" role="menu" aria-label="खाता मेनु">
          <div className="sn-who">
            <b>{acc.name}</b>
            {acc.roles.length > 1 ? (
              <label className="sn-rolesel">
                <span>भूमिका</span>
                <select aria-label="भूमिका छान्नुहोस्" value={acc.act || ""} onChange={(e) => acc.onRole?.(e.target.value)}>
                  {acc.roles.map((r) => (
                    <option key={r.key} value={r.key}>{r.label}</option>
                  ))}
                </select>
              </label>
            ) : (
              <small>{(acc.act && ROLE_L[acc.act as keyof typeof ROLE_L]) || "पर्खाइमा"}</small>
            )}
            {acc.trees && acc.trees.length > 1 && (
              <label className="sn-rolesel">
                <span>रुख</span>
                <select aria-label="रुख छान्नुहोस्" value={acc.tree || "all"} onChange={(e) => acc.onTree?.(e.target.value)}>
                  {acc.trees.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                  <option value="all">सबै रुख</option>
                </select>
              </label>
            )}
          </div>
          {MENU.filter((m) => m.a !== "branch" || acc.branch).map((m) => (
            <React.Fragment key={m.a}>
              {m.sep && <hr />}
              <button role="menuitem" onClick={() => go(m.a)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={m.icon} />
                </svg>
                {m.l}
                {m.a === "access" && !!acc.badge && <span className="sn-cnt">{acc.badge}</span>}
                {m.a === "mail" && !!acc.mailBadge && <span className="sn-cnt">{acc.mailBadge}</span>}
              </button>
            </React.Fragment>
          ))}
          <Link role="menuitem" href="/contact" className="sn-mi" onClick={() => setOpen(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 5h16v14H4zM4 7l8 6 8-6" />
            </svg>
            सम्पर्क
          </Link>
          <hr />
          <button role="menuitem" onClick={() => go("password")}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <circle cx="8" cy="15" r="4" />
              <path d="M11 12l9-9M16 7l3 3" />
            </svg>
            पासवर्ड परिवर्तन
          </button>
          <button role="menuitem" className="out" onClick={() => go("logout")}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9" />
            </svg>
            लगआउट
          </button>
          {acc.version && <small className="sn-ver">{acc.version}</small>}
        </div>
      )}
    </div>
  );
}

export default function SiteNav({
  active,
  account,
  onTab,
  pending,
}: {
  active: NavKey;
  /** the app is still reading the session: show the bar without guest or member items */
  pending?: boolean;
  /** in the app: the account (null = signed out); on public pages leave undefined and it is looked up */
  account?: AccountInfo | null;
  onTab?: (t: AppTab) => void;
}) {
  const [open, setOpen] = useState(false);
  const pub = usePublicAccount(account === undefined);
  const acc = account === undefined ? pub : account;
  const items = acc ? (acc.staff ? [...IN, ADMIN] : IN) : OUT;
  const wait = !!pending || (account === undefined && pub === undefined);
  useEffect(() => {
    if (!pending && (account === null || pub === null)) clearAuthHint();
  }, [account, pub, pending]);

  return (
    <div className={`sn${wait ? " sn-wait" : ""}`} role="banner">
      <a className="sn-skip" href="#main">मुख्य सामग्रीमा जानुहोस्</a>
      <div className="sn-in">
        <Link href="/" className="sn-brand" aria-label="बराल वंशावली — गृहपृष्ठ">
          <Logo />
          <span>
            <b>बराल वंशावली</b>
            <small>हाम्रो इतिहास, हाम्रो पहिचान</small>
          </span>
        </Link>
        <nav id="sn-menu" className={`sn-menu${open ? " open" : ""}`} aria-label="मुख्य मेनु">
          {items.map((it) => (
            <Link
              key={it.k}
              href={it.href}
              aria-current={active === it.k ? "page" : undefined}
              className={active === it.k ? "on" : ""}
              onClick={(e) => {
                setOpen(false);
                if (it.tab && onTab) {
                  e.preventDefault();
                  onTab(it.tab);
                }
              }}
            >
              {it.l}
            </Link>
          ))}
          {acc === null && (
            <>
              <Link href="/app" onClick={() => setOpen(false)}>लगइन</Link>
              <Link className="sn-cta" href="/app?mode=signup" onClick={() => setOpen(false)}>
                नयाँ खाता
              </Link>
            </>
          )}
        </nav>
        {!wait && (
          <nav className="sn-dock" aria-label="तलको मेनु">
            {items.map((it) => (
              <Link
                key={it.k}
                href={it.href}
                aria-current={active === it.k ? "page" : undefined}
                className={active === it.k ? "on" : ""}
                onClick={(e) => {
                  if (it.tab && onTab) {
                    e.preventDefault();
                    onTab(it.tab);
                  }
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={ICON[it.k] || ICON.home} />
                </svg>
                <span>{it.l}</span>
                {acc === null && it.tab && (
                  <>
                    <i className="lk" aria-hidden="true" />
                    <span className="vh"> (लगइन चाहिन्छ)</span>
                  </>
                )}
              </Link>
            ))}
            {acc === null && (
              <Link href="/app" className="cta">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={ICON.login} />
                </svg>
                <span>लगइन</span>
              </Link>
            )}
          </nav>
        )}
        <div className="sn-end">
          {acc?.canSearch && (
            <button className="sn-add" onClick={() => acc.onAction("search")} title="सदस्य खोज्ने (Ctrl+K)" aria-label="सदस्य खोज्ने">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m20 20-4.2-4.2" />
              </svg>
              <span>सदस्य खोज्ने</span>
            </button>
          )}
          {acc && <AccountMenu acc={acc} />}
          <button className="sn-burger" aria-expanded={open} aria-controls="sn-menu" onClick={() => setOpen(!open)}>
            <span className="sn-bars" aria-hidden="true" />
            <span className="sn-sr">मेनु</span>
          </button>
        </div>
      </div>
    </div>
  );
}
