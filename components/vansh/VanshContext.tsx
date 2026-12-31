"use client";
// App state for the Vansavali UI: session, profile, active role, people, tab, selection, dialogs, toast.
import { AskDialog, type AskState } from "./AskDialog";
import { ViewRequestDialog } from "./ViewAccess";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/utils/supabase/client";
import type { ChangeRequest, NewRequest, RequestAction, TabKey, TreeInfo, VPerson, VProfile, Role } from "@/lib/vansh/types";
import { printable } from "@/lib/vansh/hidden";
import { guardDb } from "@/lib/vansh/previewGuard";
import { generationMap, type GenAnchor } from "@/lib/vansh/generation";
import { setKinRules, type KinRule } from "@/lib/vansh/kinship";
import { setCustomPlaces, type CustomPlace, type Heritage, type HistRow, type PersonPlaces, type PlaceKind } from "@/lib/vansh/places";
import {
  computeAccess, createGraph, hasClaim, hasPos, makePerms, myPos, myRoles,
  type Access, type Graph, type Perms,
} from "@/lib/vansh/graph";
import { guardRequest, makeRequest } from "@/lib/vansh/requests";
import { loadSiteAvatars, primeSiteAvatars } from "@/lib/vansh/avatars";
import { applyLocal, clearSnapshot, isNetErr, loadOutbox, loadSnapshot, remapIds, saveOutbox, saveSnapshot, type OutboxItem, type Snapshot } from "@/lib/vansh/offline";
import { peopleFn } from "@/lib/vansh/scoped";

const dataUrl = (b: Blob) => new Promise<string>((res) => { const f = new FileReader(); f.onload = () => res(String(f.result)); f.onerror = () => res(""); f.readAsDataURL(b); });

export type Phase = "loading" | "auth" | "reset" | "pos" | "pending" | "app";

export interface TreeApi {
  /** Unfold a person's branch and glide the chart to them. */
  reveal: (id: string) => void;
  /** Tree depth (0 = root generation) of a laid-out person. */
  depthOf: (id: string) => number | undefined;
  /** Open the print window for a person's branch. */
  print: (id: string) => void;
}

interface DialogState {
  node: React.ReactNode;
  ed: boolean;
}

export interface Vansh {
  db: SupabaseClient;
  phase: Phase;
  me: VProfile | null;
  act: Role | null;
  setAct: (r: Role) => void;
  roles: Role[];
  /** the people of the selected tree (all of them when the member has one tree) */
  people: VPerson[];
  /** trees the member can open; the switcher shows only when there are two or more */
  trees: TreeInfo[];
  /** re-read the tree list (after the super admin creates / renames / deletes one) */
  reloadTrees: () => void;
  /** super admin (Admin → पुस्ता): the marked people and the number each is given; setGeneration(id, null) clears one */
  genAnchors: GenAnchor[];
  /** admin-written kinship words (Admin → साइनो नियम) and a way to re-read them after a change */
  kinRules: KinRule[];
  reloadKinRules: () => Promise<void>;
  /** household list: pairs [person, member] — "मेरो परिवार" */
  famLinks: { a: string; b: string }[];
  /** saved places: personPlaces[id].birth / .residence / .origin */
  personPlaces: PersonPlaces;
  /** admin-added local places and how finely ordinary members see places; `placesVer` changes when they do */
  customPlaces: CustomPlace[];
  placeCfg: { living: "district" | "city"; birth: "district" | "city" };
  placesVer: number;
  /** past stays (and "since" years of the current place), BS years */
  placeHistory: HistRow[];
  /** मूलथलो (ancestral places) in route order; admins edit them */
  heritage: Heritage[];
  saveHeritage: (h: { id?: string | null; seq: number; name: string; key: string | null; lat: number | null; lon: number | null; era: string; note: string; parent?: string | null }) => Promise<string | null>;
  deleteHeritage: (id: string) => Promise<string | null>;
  addPlaceHistory: (person: string, v: { key?: string | null; label?: string | null; from: number | null; to: number }) => Promise<string | null>;
  deletePlaceHistory: (id: string) => Promise<string | null>;
  setPlaceSince: (person: string, from: number | null, kind?: PlaceKind) => Promise<string | null>;
  addCustomPlace: (name: string, parent: string, aliases: string[]) => Promise<string | null>;
  delCustomPlace: (id: string) => Promise<string | null>;
  setPlaceCfg: (living: "district" | "city", birth: "district" | "city") => Promise<string | null>;
  setPersonPlace: (person: string, kind: PlaceKind, v: { key?: string | null; label?: string | null; hidden?: boolean; lat?: number | null; lon?: number | null }) => Promise<string | null>;
  setFamilyLink: (person: string, member: string, on: boolean) => Promise<string | null>;
  setGeneration: (id: string, gen: number | null) => Promise<string | null>;
  activeTree: TreeInfo | null;
  setTreeId: (id: string) => void;
  g: Graph;
  /** the graph for anything that is printed or exported: hidden people removed (lib/vansh/hidden.ts) */
  gPrint: Graph;
  access: Access;
  perms: Perms;
  /** admin preview: see the site as this person (read only) */
  previewAs: string | null;
  setPreviewAs: (id: string | null, role?: Role) => void;
  tab: TabKey;
  setTab: (t: TabKey) => void;
  /** the person whose full profile page is open (tab "pf") */
  profId: string | null;
  openProfile: (id: string) => void;
  closeProfile: () => void;
  sel: string | null;
  pick: (id: string, opts?: { fromTree?: boolean }) => void;
  unpick: () => void;
  toast: (m: string) => void;
  toastMsg: string;
  reload: () => Promise<void>;
  boot: () => Promise<void>;
  openDialog: (node: React.ReactNode, ed?: boolean) => void;
  closeDialog: () => void;
  dialog: DialogState | null;
  /** In-app confirmation (replaces window.confirm). `typed` = a word the person must type first. */
  ask: (text: string, o?: { ok?: string; danger?: boolean; typed?: string }) => Promise<boolean>;
  /** In-app one-line question (replaces window.prompt). null = cancelled. */
  askText: (text: string, initial?: string) => Promise<string | null>;
  /** Insert change requests; admins have them approved immediately. Returns an error message or null. */
  submit: (rows: NewRequest[], okMsg: string, opts?: { photo?: { blob: Blob; name: string } }) => Promise<string | null>;
  /** false while the device has no connection */
  online: boolean;
  /** changes made offline that are waiting to be sent (items with `error` were refused by the server) */
  outbox: OutboxItem[];
  syncNow: () => Promise<void>;
  discardOutbox: (id: string) => void;
  /** Build + submit one request after role checks. Returns an error message or null. */
  send: (action: RequestAction, personId: string | null, payload: Record<string, unknown>, note: string, opts?: { photo?: { blob: Blob; name: string } }) => Promise<string | null>;
  treeApi: React.MutableRefObject<TreeApi | null>;
  setRecovering: (v: boolean) => void;
  myPosId: string | null;
  invite: () => string | null;
  clearInvite: () => void;
}

const Ctx = createContext<Vansh | null>(null);
export const useVansh = (): Vansh => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useVansh outside provider");
  return v;
};

const invTok = (): string | null => {
  try {
    return localStorage.getItem("vv_invite");
  } catch {
    return null;
  }
};

const TABS: TabKey[] = ["me", "fam", "tree", "mem", "mine", "admin", "ov"];
/** The public navigation links here as /app?tab=tree|fam|mine; unknown values fall back to the family list. */
function tabFromUrl(): TabKey {
  try {
    const t = new URLSearchParams(location.search).get("tab") as TabKey | null;
    if (t && TABS.includes(t)) return t;
  } catch {}
  return "fam";
}

export function VanshProvider({ children }: { children: React.ReactNode }) {
  const asRef = useRef<string | null>(null);
  const rawDb = useMemo(() => createClient(), []);
  // while an admin previews the site as someone else, nothing may be written: only reading calls go through
  const db = useMemo(() => guardDb(rawDb, () => asRef.current !== null), [rawDb]);
  const [phase, setPhase] = useState<Phase>("loading");
  const [meReal, setMe] = useState<VProfile | null>(null);
  const [act, setActState] = useState<Role | null>(null);
  const [people, setPeople] = useState<VPerson[]>([]);
  const [trees, setTrees] = useState<TreeInfo[]>([]);
  // generation anchors set by the super admin (see lib/vansh/generation.ts)
  const [genAnchors, setGenAnchors] = useState<GenAnchor[]>([]);
  const [kinRules, setKinRulesState] = useState<KinRule[]>([]);
  const [famLinks, setFamLinks] = useState<{ a: string; b: string }[]>([]);
  const [personPlaces, setPersonPlaces] = useState<PersonPlaces>({});
  const [customPlaces, setCustomList] = useState<CustomPlace[]>([]);
  const [placeCfg, setCfg] = useState<{ living: "district" | "city"; birth: "district" | "city" }>({ living: "district", birth: "city" });
  const [placesVer, setPlacesVer] = useState(0);
  const [placeHistory, setPlaceHistory] = useState<HistRow[]>([]);
  const [heritage, setHeritage] = useState<Heritage[]>([]);
  const [treeId, setTreeIdState] = useState<string | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    try { setTreeIdState(localStorage.getItem("vv_tree")); } catch {}
  }, []);
  // a running preview survives reloads and other tabs until it is closed (read before boot() asks for the people)
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem("vv_preview") || "null");
      if (v?.id) {
        asRef.current = v.id;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setPreviewAsState(v.id);
      }
    } catch {}
  }, []);
  // the server render has no URL, so start on the default and read ?tab= after hydration (otherwise the nav's active state stays stale)
  const [tab, setTabState] = useState<TabKey>("fam");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTabState(tabFromUrl());
  }, []);
  const [sel, setSel] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState("");
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const treeApi = useRef<TreeApi | null>(null);
  const recovering = useRef(false);
  const bootSeq = useRef(0);
  const userId = useRef<string | null>(null);
  const actRef = useRef<Role | null>(null);
  const [previewAs, setPreviewAsState] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [online, setOnline] = useState(true);
  const [outbox, setOutbox] = useState<OutboxItem[]>([]);
  const peopleRef = useRef<VPerson[]>([]);
  const meRef = useRef<VProfile | null>(null);
  const snap = useRef<Snapshot | null>(null);
  const syncing = useRef(false);

  useEffect(() => { peopleRef.current = people; }, [people]);
  // one "app opened" record per page load for a signed-in, approved member (best-effort; the server also de-duplicates)
  useEffect(() => {
    if (phase === "app") db.rpc("log_activity", { p_kind: "visit" }).then(() => {}, () => {});
  }, [phase, db]);
  // the trees this member can open (best-effort: without the list everything shown stays as before)
  const meId = meReal?.id;
  const loadAnchors = useCallback(async () => {
    const { data } = await db.rpc("get_generation_anchors");
    setGenAnchors(Array.isArray(data) ? (data as GenAnchor[]) : []);
  }, [db]);
  const reloadKinRules = useCallback(async () => {
    const { data } = await db.rpc("get_kinship_rules");
    setKinRulesState(Array.isArray(data) ? (data as { id: string; path: string | null; from: string | null; to: string | null; term: string }[]) : []);
  }, [db]);
  const loadFamLinks = useCallback(async () => {
    const { data } = await db.rpc("get_family_links");
    setFamLinks(Array.isArray(data) ? (data as { a: string; b: string }[]) : []);
  }, [db]);
  const setFamilyLink = useCallback(
    async (person: string, member: string, on: boolean) => {
      const { error } = await db.rpc("set_family_link", { p_person: person, p_member: member, p_on: on });
      if (error) return error.message;
      await loadFamLinks();
      return null;
    },
    [db, loadFamLinks]
  );
  const loadPlaces = useCallback(async () => {
    const { data } = await db.rpc("get_person_places");
    const m: PersonPlaces = {};
    ((data as { p: string; k: PlaceKind; key: string | null; label: string | null; hidden: boolean; lat?: number | null; lon?: number | null }[]) || []).forEach((r) => {
      (m[r.p] ||= {})[r.k] = { key: r.key, label: r.label, hidden: r.hidden, lat: r.lat ?? null, lon: r.lon ?? null };
    });
    setPersonPlaces(m);
  }, [db]);
  const loadPlaceMeta = useCallback(async () => {
    const [c, cfg] = await Promise.all([db.rpc("get_custom_places"), db.rpc("get_place_config")]);
    const list = ((c.data as CustomPlace[]) || []);
    setCustomPlaces(list);
    setCustomList(list);
    const k = cfg.data as { living?: "district" | "city"; birth?: "district" | "city" } | null;
    if (k?.living) setCfg({ living: k.living, birth: k.birth || "city" });
    setPlacesVer((v) => v + 1);
  }, [db]);
  const addCustomPlace = useCallback(
    async (name: string, parent: string, aliases: string[]) => {
      const { error } = await db.rpc("admin_add_custom_place", { p_name: name, p_parent: parent, p_aliases: aliases });
      if (error) return error.message;
      await loadPlaceMeta();
      return null;
    },
    [db, loadPlaceMeta]
  );
  const delCustomPlace = useCallback(
    async (id: string) => {
      const { error } = await db.rpc("admin_delete_custom_place", { p_id: id });
      if (error) return error.message;
      await loadPlaceMeta();
      return null;
    },
    [db, loadPlaceMeta]
  );
  const setPlaceCfg = useCallback(
    async (living: "district" | "city", birth: "district" | "city") => {
      const { error } = await db.rpc("admin_set_place_config", { p_living: living, p_birth: birth });
      if (error) return error.message;
      setCfg({ living, birth });
      return null;
    },
    [db]
  );
  const loadHeritage = useCallback(async () => {
    const { data } = await db.rpc("get_heritage_places");
    setHeritage((data as Heritage[]) || []);
  }, [db]);
  const saveHeritage = useCallback(
    async (h: { id?: string | null; seq: number; name: string; key: string | null; lat: number | null; lon: number | null; era: string; note: string; parent?: string | null }) => {
      const { error } = await db.rpc("admin_save_heritage_place", { p_parent: h.parent ?? null, p_id: h.id ?? null, p_seq: h.seq, p_name: h.name, p_key: h.key, p_lat: h.lat, p_lon: h.lon, p_era: h.era, p_note: h.note });
      if (error) return error.message;
      await loadHeritage();
      return null;
    },
    [db, loadHeritage]
  );
  const deleteHeritage = useCallback(
    async (id: string) => {
      const { error } = await db.rpc("admin_delete_heritage_place", { p_id: id });
      if (error) return error.message;
      await loadHeritage();
      return null;
    },
    [db, loadHeritage]
  );
  const loadHistory = useCallback(async () => {
    const { data } = await db.rpc("get_place_history");
    setPlaceHistory((data as HistRow[]) || []);
  }, [db]);
  const addPlaceHistory = useCallback(
    async (person: string, v: { key?: string | null; label?: string | null; from: number | null; to: number }) => {
      const { error } = await db.rpc("add_place_history", { p_person: person, p_kind: "residence", p_key: v.key ?? null, p_label: v.label ?? null, p_from: v.from, p_to: v.to });
      if (error) return error.message;
      await loadHistory();
      return null;
    },
    [db, loadHistory]
  );
  const deletePlaceHistory = useCallback(
    async (id: string) => {
      const { error } = await db.rpc("delete_place_history", { p_id: id });
      if (error) return error.message;
      await loadHistory();
      return null;
    },
    [db, loadHistory]
  );
  const setPlaceSince = useCallback(
    async (person: string, from: number | null, kind: PlaceKind = "residence") => {
      const { error } = await db.rpc("set_place_since", { p_person: person, p_kind: kind, p_from: from });
      if (error) return error.message;
      await loadHistory();
      return null;
    },
    [db, loadHistory]
  );
  const setPersonPlace = useCallback(
    async (person: string, kind: PlaceKind, v: { key?: string | null; label?: string | null; hidden?: boolean; lat?: number | null; lon?: number | null }) => {
      const { error } = await db.rpc("set_person_place", { p_person: person, p_kind: kind, p_key: v.key ?? null, p_label: v.label ?? null, p_hidden: !!v.hidden, p_lat: v.lat ?? null, p_lon: v.lon ?? null });
      if (error) return error.message;
      await loadPlaces();
      return null;
    },
    [db, loadPlaces]
  );
  useEffect(() => {
    if (phase !== "app" || !meId) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadPlaceMeta();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadHistory();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadHeritage();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadPlaces();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    reloadKinRules();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadFamLinks();
  }, [phase, meId, reloadKinRules, loadFamLinks, loadPlaces, loadPlaceMeta, loadHistory, loadHeritage]);
  useEffect(() => {
    if (phase !== "app" || !meId) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadAnchors();
  }, [phase, meId, loadAnchors]);
  /** super admin: say which generation a person is (null = remove the mark); every other number follows from the links. Returns an error text or null. */
  const setGeneration = useCallback(
    async (id: string, gen: number | null) => {
      const { error } = await db.rpc("admin_set_generation", { p_person: id, p_gen: gen });
      if (error) return error.message;
      await loadAnchors();
      return null;
    },
    [db, loadAnchors]
  );
  const [treesTick, setTreesTick] = useState(0);
  const reloadTrees = useCallback(() => setTreesTick((n) => n + 1), []);
  useEffect(() => {
    if (phase !== "app" || !meId) return;
    let off = false;
    db.rpc("my_trees_info").then(({ data }) => { if (!off) setTrees(Array.isArray(data) ? (data as TreeInfo[]) : []); }, () => {});
    return () => { off = true; };
  }, [phase, meId, db, treesTick]);
  useEffect(() => { meRef.current = meReal; }, [meReal]);
  const roles = useMemo(() => myRoles(meReal), [meReal]);
  // the person being previewed: the site then behaves exactly as for them (own position, own name); the admin's real id is kept for the server
  const me = useMemo<VProfile | null>(() => {
    if (!meReal || !previewAs) return meReal;
    const pp = people.find((x) => x.id === previewAs);
    return { ...meReal, role: "member", roles: [], position_person_id: previewAs, full_name: pp?.name || meReal.full_name, custom_anchor: null } as VProfile;
  }, [meReal, previewAs, people]);
  // a member of two or more trees looks at one tree at a time; with one tree nothing is filtered
  // only the super admin chooses a tree ("all" shows everyone); a member's own lineage is already worked out by the server
  const isSuper = me?.role === "admin" && (act === "admin" || act === null) && !previewAs; // an admin acting as a plain member sees what a member sees
  // everyone else is offered only their own tree (one entry, nothing to switch, nothing filtered)
  const ownTreeId = people.find((p) => p.id === me?.position_person_id)?.tree_id;
  const shownTrees = useMemo(() => {
    if (isSuper) return trees;
    const own = trees.find((t) => t.id === ownTreeId) ?? trees.find((t) => t.is_home) ?? trees[0];
    return own ? [own] : [];
  }, [isSuper, trees, ownTreeId]);
  const activeTree = useMemo(() => (shownTrees.length > 1 && treeId !== "all" ? shownTrees.find((t) => t.id === treeId) ?? shownTrees[0] : null), [shownTrees, treeId]);
  const setTreeId = useCallback((id: string) => {
    setTreeIdState(id);
    try { localStorage.setItem("vv_tree", id); } catch {}
    setSel(null);
  }, []);
  const allPeople = people;
  // a tree is the view opened from its root person (descendants + spouses); nobody is moved or copied into it
  const treePeople = useMemo(() => {
    if (!activeTree) return allPeople;
    const root = activeTree.root_person_id;
    if (!root || !allPeople.some((p) => p.id === root)) return allPeople.filter((p) => !p.tree_id || p.tree_id === activeTree.id);
    const keep = createGraph(allPeople).downSet(root);
    return allPeople.filter((p) => keep.has(p.id));
  }, [allPeople, activeTree]);
  // one generation number per person, worked out over everyone — a tree, a branch or a download is only a view of it
  const genAll = useMemo(() => generationMap(allPeople, genAnchors), [allPeople, genAnchors]);
  const g = useMemo(() => {
    setKinRules(kinRules); // the kinship words everything below is computed with
    return createGraph(treePeople, genAll);
  }, [treePeople, genAll, kinRules]);
  const gPrint = useMemo(() => (treePeople.some((p) => p.hidden) ? createGraph(printable(treePeople), genAll) : g), [treePeople, g, genAll]);
  const access = useMemo(() => computeAccess(g, me, act), [g, me, act]);
  const perms = useMemo(() => makePerms(act, access), [act, access]);

  const toast = useCallback((m: string) => {
    setToastMsg(m);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(""), 2800);
  }, []);

  const remember = useCallback((role: Role | null, list: VPerson[]) => {
    const uid = userId.current;
    if (!uid || asRef.current) return; // a preview must never become the offline copy
    const prev = snap.current && snap.current.userId === uid ? snap.current : null;
    snap.current = { userId: uid, me: meRef.current, act: role, peopleByRole: { ...(prev?.peopleByRole || {}), [role ?? "none"]: list }, savedAt: Date.now() };
    saveSnapshot(snap.current);
  }, []);

  const loadPeople = useCallback(
    async (role: Role | null, pre?: PromiseLike<{ data: unknown; error: { message: string } | null }>) => {
      const { data, error } = await (pre ?? db.rpc(peopleFn(), { p_role: role, p_as_person: asRef.current }));
      if (error) {
        if (isNetErr(error.message)) {
          // no connection: show the last copy we received for this role
          const old = snap.current?.peopleByRole[role ?? "none"];
          if (old) setPeople(old);
          setOnline(false);
          return;
        }
        alert(error.message);
        return;
      }
      setOnline(true);
      setPeople((data as VPerson[]) || []);
      remember(role, (data as VPerson[]) || []);
    },
    [db, remember]
  );

  const reload = useCallback(async () => {
    await loadPeople(actRef.current);
  }, [loadPeople]);

  // preview: persisted (all tabs, reloads) until "बन्द गर्ने"; the role being previewed is kept, and the admin's own role is put back on close
  const setPreviewAs = useCallback(
    (id: string | null, role?: Role) => {
      let prev: string | null = null;
      try { prev = JSON.parse(localStorage.getItem("vv_preview") || "null")?.prev ?? null; } catch {}
      const had = asRef.current !== null;
      asRef.current = id;
      setPreviewAsState(id);
      let next = actRef.current;
      if (id) {
        if (!had) prev = actRef.current;
        if (role) next = role;
        try { localStorage.setItem("vv_preview", JSON.stringify({ id, prev })); } catch {}
      } else {
        try { localStorage.removeItem("vv_preview"); } catch {}
        if (prev) next = prev as Role;
      }
      if (next !== actRef.current) {
        actRef.current = next;
        setActState(next);
        try { if (next) localStorage.setItem("vv_role", next); } catch {}
      }
      setSel(null);
      loadPeople(next);
    },
    [loadPeople, setPreviewAsState, setActState, setSel]
  );

  const boot = useCallback(async () => {
    const seq = ++bootSeq.current;
    const stale = () => seq !== bootSeq.current;
    const {
      data: { session },
    } = await db.auth.getSession();
    if (stale()) return;
    const applySnap = (sn: Snapshot) => {
      userId.current = sn.userId;
      snap.current = sn;
      setMe(sn.me);
      actRef.current = sn.act;
      setActState(sn.act);
      setPeople(sn.peopleByRole[sn.act ?? "none"] || []);
      setOnline(false);
      setPhase("app");
    };
    if (!session) {
      // offline with an expired token: the stored copy still opens (read + queue changes)
      const sn = await loadSnapshot();
      if (stale()) return;
      if (sn && (navigator.onLine === false)) return applySnap(sn);
      userId.current = null;
      setMe(null);
      setPeople([]);
      setPhase("auth");
      return;
    }
    userId.current = session.user.id;
    if (recovering.current || session.user.user_metadata?.must_change_password) {
      setPhase("reset");
      return;
    }
    // Returning visitor: show the copy saved on this device at once and refresh it from the server below,
    // instead of a blank page until profile + get_people (~0.5 s + 650 KB) have arrived. The server answer
    // always replaces it, and a changed role / suspension / position still wins (see the phase changes below).
    if (!(invTok() || session.user.user_metadata?.invite)) {
      const early = await loadSnapshot();
      if (stale()) return;
      if (early && early.userId === session.user.id && early.me && !early.me.suspended_at && myRoles(early.me).length) {
        let saved: string | null = null;
        try {
          saved = localStorage.getItem("vv_role");
        } catch {}
        const er = myRoles(early.me);
        const role = er.includes(saved as Role) ? (saved as Role) : early.act;
        const cached = early.peopleByRole[role ?? "none"];
        if (cached) {
          snap.current = early;
          meRef.current = early.me;
          setMe(early.me);
          actRef.current = role;
          setActState(role);
          setPeople(cached);
          setPhase("app");
        }
      }
    }
    // ask for the people at the same time as the profile (one round trip less): the server falls back to the
    // user's highest role when none is saved, exactly as `chosen` does below
    let savedRole: string | null = null;
    try {
      savedRole = localStorage.getItem("vv_role");
    } catch {}
    const peopleP = Promise.resolve(db.rpc(peopleFn(), { p_role: savedRole, p_as_person: asRef.current })); // the builder only sends when awaited, so start it now
    let claimed = false;
    const profRes = await db.from("profiles").select("*").eq("id", session.user.id).single();
    let data = profRes.data;
    const pe = profRes.error;
    if (stale()) return;
    if (pe && isNetErr(pe.message)) {
      const sn = await loadSnapshot();
      if (stale()) return;
      if (sn && sn.userId === session.user.id) return applySnap(sn);
    }
    let profile = data as VProfile | null;
    const md = session.user.user_metadata || {};
    const inv = invTok() || md.invite;
    if (profile && inv) {
      const { data: whoName, error: ie } = await db.rpc("claim_invite", { p_token: inv });
      try {
        localStorage.removeItem("vv_invite");
      } catch {}
      if (md.invite) db.auth.updateUser({ data: { invite: null } });
      if (ie) toast("निम्तो: " + ie.message);
      else {
        claimed = true; // roles may have changed: do not trust the early people request
        ({ data } = await db.from("profiles").select("*").eq("id", session.user.id).single());
        profile = (data as VProfile | null) || profile;
        toast("✅ तपाईंको खाता " + whoName + " को प्रोफाइलसँग जोडियो");
      }
      if (stale()) return;
    }
    setMe(profile);
    if (profile?.suspended_at) {
      setPeople([]);
      return setPhase("pending");
    }
    const rs = myRoles(profile);
    let chosen: Role | null = null;
    if (rs.length) {
      let s: string | null = null;
      try {
        s = localStorage.getItem("vv_role");
      } catch {}
      chosen = rs.includes(s as Role) ? (s as Role) : rs[0];
    }
    actRef.current = chosen;
    setActState(chosen);
    if (profile && !rs.length && !hasPos(profile) && !hasClaim(profile)) return setPhase("pos");
    if (!profile || !rs.length) return setPhase("pending");
    const sn0 = await loadSnapshot();
    snap.current = sn0 && sn0.userId === session.user.id ? sn0 : null;
    meRef.current = profile;
    await loadPeople(chosen, !claimed && (savedRole === chosen || !savedRole || !rs.includes(savedRole as Role)) ? peopleP : undefined);
    if (stale()) return;
    setPhase("app");
  }, [db, loadPeople, toast]);

  // auth events
  useEffect(() => {
    primeSiteAvatars();
    loadSiteAvatars(db);
  }, [db]);

  useEffect(() => {
    // an invitation link (?invite=token) is remembered, then removed from the address bar
    try {
      const t = new URLSearchParams(location.search).get("invite");
      if (t) {
        localStorage.setItem("vv_invite", t);
        history.replaceState(null, "", location.pathname);
      }
    } catch {}
    const { data: sub } = db.auth.onAuthStateChange((ev, session) => {
      if (ev === "PASSWORD_RECOVERY") recovering.current = true;
      if (ev === "TOKEN_REFRESHED") return;
      if (ev === "SIGNED_OUT") { snap.current = null; clearSnapshot(); }
      // SIGNED_IN also fires when the tab regains focus; only re-boot if the user changed
      if (ev === "SIGNED_IN" && session?.user.id === userId.current) return;
      setTimeout(boot, 0);
    });
    return () => sub.subscription.unsubscribe();
  }, [db, boot]);

  const setAct = useCallback(
    (r: Role) => {
      actRef.current = r;
      setActState(r);
      try {
        localStorage.setItem("vv_role", r);
      } catch {}
      if ((r === "general" || r === "premium") && tab === "admin") setTabState("fam");
      loadPeople(r);
    },
    [loadPeople, tab]
  );

  const setTab = useCallback((t: TabKey) => {
    setTabState(t);
    setSel(null);
  }, []);

  // a person's full profile page; remembers where it was opened from so "back" lands there with the person selected
  const [profId, setProfId] = useState<string | null>(null);
  const profFrom = useRef<TabKey>("fam");
  const openProfile = useCallback(
    (id: string) => {
      if (!perms.can(id)) {
        setDialog({ node: <ViewRequestDialog personId={id} />, ed: false });
        return;
      }
      if (tab !== "pf") profFrom.current = tab;
      db.rpc("log_activity", { p_kind: "profile", p_person: id }).then(() => {}, () => {}); // activity record is best-effort
      setProfId(id);
      setTabState("pf");
      setSel(null);
      try { window.scrollTo({ top: 0 }); } catch {}
    },
    [perms, tab, db]
  );
  const closeProfile = useCallback(() => {
    const from = profFrom.current === "pf" ? "fam" : profFrom.current;
    setTabState(from);
    setSel(profId);
  }, [profId]);

  const pick = useCallback(
    (id: string) => {
      if (!perms.can(id)) {
        setDialog({ node: <ViewRequestDialog personId={id} />, ed: false });
        return;
      }
      setSel(id);
    },
    [perms]
  );
  const unpick = useCallback(() => setSel(null), []);

  const openDialog = useCallback((node: React.ReactNode, ed = false) => setDialog({ node, ed }), []);
  const closeDialog = useCallback(() => setDialog(null), []);
  const [askS, setAskS] = useState<AskState | null>(null);
  const ask = useCallback(
    (text: string, o?: { ok?: string; danger?: boolean; typed?: string }) =>
      new Promise<boolean>((resolve) =>
        setAskS({ kind: "confirm", text, ok: o?.ok ?? "ठीक छ", danger: !!(o?.danger || o?.typed), typed: o?.typed, resolve: (v) => resolve(v === true) })
      ),
    []
  );
  const askText = useCallback(
    (text: string, initial = "") =>
      new Promise<string | null>((resolve) =>
        setAskS({ kind: "text", text, ok: "सुरक्षित गर्ने", danger: false, initial, resolve: (v) => resolve(typeof v === "string" ? v : null) })
      ),
    []
  );

  const syncRef = useRef<() => Promise<void>>(async () => {});

  const queue = useCallback(
    async (rows: NewRequest[], okMsg: string, photo?: { blob: Blob; name: string }) => {
      const uid = userId.current;
      if (!uid) return "लगइन आवश्यक छ।";
      let created: string[] = [];
      if (perms.isAdm) {
        // an admin's change shows immediately; it is sent and approved when the connection returns
        const r = applyLocal(peopleRef.current, rows, photo ? await dataUrl(photo.blob) : undefined);
        created = r.created;
        setPeople(r.people);
        remember(actRef.current, r.people);
      }
      const item: OutboxItem = { id: Date.now() + "-" + Math.random().toString(36).slice(2, 6), userId: uid, rows, okMsg, admin: perms.isAdm, photo, tmp: created, ts: Date.now() };
      const all = [...(await loadOutbox()), item];
      await saveOutbox(all);
      setOutbox(all.filter((i) => i.userId === uid));
      toast(perms.isAdm ? "📴 ऑफलाइन — सुरक्षित भयो; इन्टरनेट आएपछि आफैँ सर्भरमा जान्छ" : "📴 ऑफलाइन — अनुरोध सुरक्षित भयो; इन्टरनेट आएपछि आफैँ पठाइनेछ");
      return null;
    },
    [perms.isAdm, remember, toast]
  );

  const submit = useCallback(
    async (rows: NewRequest[], okMsg: string, opts?: { photo?: { blob: Blob; name: string } }): Promise<string | null> => {
      if (navigator.onLine === false) return queue(rows, okMsg, opts?.photo);
      const { data, error } = await db.rpc("submit_request", { p_rows: rows });
      if (error) return isNetErr(error.message) ? queue(rows, okMsg, opts?.photo) : error.message;
      if (!perms.isAdm && ((data as { applied: boolean }[]) || []).some((r) => r.applied)) {
        toast("✅ तपाईंको शाखामा सीधै लागू भयो");
        await reload();
        return null;
      }
      if (perms.isAdm) {
        for (const r of (data as { id: string }[]) || []) {
          const { error: e } = await db.rpc("review_request", { req: r.id, approve: true });
          if (e) return "अनुरोध बन्यो तर लागू हुन सकेन: " + e.message;
        }
        toast("✅ सुरक्षित भयो");
        await reload();
        return null;
      }
      toast(okMsg);
      return null;
    },
    [db, perms.isAdm, queue, reload, toast]
  );

  /** Sends queued changes in order; stops at the first connection failure. */
  const syncNow = useCallback(async () => {
    const uid = userId.current;
    if (syncing.current || !uid || navigator.onLine === false) return;
    syncing.current = true;
    try {
      let all = await loadOutbox();
      const mine = all.filter((i) => i.userId === uid && !i.error);
      if (!mine.length) { setOutbox(all.filter((i) => i.userId === uid)); return; }
      const map: Record<string, string> = {};
      let sent = 0;
      for (const item of mine) {
        const rows = remapIds(item.rows, map).map((r) => ({ ...r, payload: { ...r.payload } }));
        if (item.photo) {
          const { error: ue } = await db.storage.from("profile-photos").upload(item.photo.name, item.photo.blob, { contentType: item.photo.blob.type || undefined });
          if (ue) {
            if (isNetErr(ue.message)) break;
            item.error = "फोटो अपलोड असफल: " + ue.message;
            continue;
          }
          if (rows[0]) rows[0].payload.photo_url = db.storage.from("profile-photos").getPublicUrl(item.photo.name).data.publicUrl;
        }
        const known = new Set(peopleRef.current.filter((p) => !p.id.startsWith("tmp-")).map((p) => p.id));
        const { data, error } = await db.rpc("submit_request", { p_rows: rows });
        if (error) {
          if (isNetErr(error.message)) break;
          item.error = error.message;
          continue;
        }
        let failed = "";
        if (item.admin) {
          for (const r of (data as { id: string }[]) || []) {
            const { error: e } = await db.rpc("review_request", { req: r.id, approve: true });
            if (e) { failed = "अनुरोध बन्यो तर लागू हुन सकेन: " + e.message; break; }
          }
        }
        if (failed) { item.error = failed; continue; }
        all = all.filter((i) => i.id !== item.id);
        sent++;
        if (item.admin && item.tmp?.length) {
          // learn the real ids of people created locally so later queued changes can refer to them
          const { data: fresh } = await db.rpc(peopleFn(), { p_role: actRef.current });
          const used = new Set<string>();
          for (const t of item.tmp) {
            const local = peopleRef.current.find((p) => p.id === t);
            const hit = ((fresh as VPerson[]) || []).find((p) => !known.has(p.id) && !used.has(p.id) && local && p.name === local.name);
            if (hit) { map[t] = hit.id; used.add(hit.id); }
          }
        }
      }
      await saveOutbox(all);
      setOutbox(all.filter((i) => i.userId === uid));
      if (sent) {
        await reload();
        toast(`✅ ऑफलाइन गरिएका ${sent} परिवर्तन सर्भरमा पठाइयो`);
      }
    } finally {
      syncing.current = false;
    }
  }, [db, reload, toast]);
  syncRef.current = syncNow;

  const discardOutbox = useCallback(async (id: string) => {
    const all = (await loadOutbox()).filter((i) => i.id !== id);
    await saveOutbox(all);
    setOutbox(all.filter((i) => i.userId === userId.current));
  }, []);

  // connection state, and automatic sending when the connection returns
  useEffect(() => {
    setOnline(navigator.onLine !== false);
    const up = () => { setOnline(true); setTimeout(() => syncRef.current(), 600); };
    const down = () => setOnline(false);
    addEventListener("online", up);
    addEventListener("offline", down);
    const iv = setInterval(() => { if (navigator.onLine !== false) syncRef.current(); }, 45000);
    return () => { removeEventListener("online", up); removeEventListener("offline", down); clearInterval(iv); };
  }, []);
  useEffect(() => {
    if (phase !== "app") return;
    loadOutbox().then((all) => { setOutbox(all.filter((i) => i.userId === userId.current)); syncRef.current(); });
  }, [phase]);

  const send = useCallback(
    async (action: RequestAction, personId: string | null, payload: Record<string, unknown>, note: string, opts?: { photo?: { blob: Blob; name: string } }) => {
      if (!me) return "लगइन आवश्यक छ।";
      const bad = guardRequest(perms, action, personId, payload);
      if (bad) return bad;
      return submit([makeRequest(me, action, personId, payload, note)], "✅ अनुरोध पठाइयो — एडमिनको स्वीकृतिपछि देखिनेछ", opts);
    },
    [me, perms, submit]
  );

  const value: Vansh = {
    db, phase, me, act, setAct, roles, people: treePeople, trees: shownTrees, reloadTrees, genAnchors, setGeneration, kinRules, reloadKinRules, famLinks, setFamilyLink, personPlaces, setPersonPlace, customPlaces, placeCfg, placesVer, placeHistory, heritage, saveHeritage, deleteHeritage, addPlaceHistory, deletePlaceHistory, setPlaceSince, addCustomPlace, delCustomPlace, setPlaceCfg, activeTree, setTreeId, g, gPrint, access, perms, tab, setTab, profId, openProfile, closeProfile, sel, pick, unpick, toast, toastMsg,
    reload, boot, openDialog, closeDialog, dialog, ask, askText, submit, send, treeApi, online, outbox, syncNow, discardOutbox,
    setRecovering: (v) => {
      recovering.current = v;
    },
    myPosId: myPos(me),
    previewAs, setPreviewAs,
    invite: invTok,
    clearInvite: () => {
      try {
        localStorage.removeItem("vv_invite");
      } catch {}
    },
  };
  return (
    <Ctx.Provider value={value}>
      {children}
      <AskDialog s={askS} done={() => setAskS(null)} />
    </Ctx.Provider>
  );
}

export type { ChangeRequest };
