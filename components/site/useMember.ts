"use client";
// The signed-in member's data for the public home page (which has no app provider): profile + the people they may see.
// One request is shared by everything on the page; `reload` fetches again after something changed (e.g. a new story).
import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { myRoles } from "@/lib/vansh/graph";
import { clearAuthHint } from "@/lib/vansh/authHint";
import { loadSnapshot } from "@/lib/vansh/offline";
import type { VPerson, VProfile } from "@/lib/vansh/types";
import { peopleFn } from "@/lib/vansh/scoped";

export interface MemberData {
  name: string;
  people: VPerson[];
  meId: string | null;
  /** auth user id (keys per-member settings kept on this device) */
  uid: string;
  /** acting role is admin or moderator */
  staff: boolean;
}

let cache: Promise<MemberData | null> | null = null;

async function load(): Promise<MemberData | null> {
  const db = createClient();
  const { data } = await db.auth.getSession();
  if (!data.session) return null;
  let saved: string | null = null;
  try {
    saved = localStorage.getItem("vv_role");
  } catch {}
  // start get_people with the saved role at the same time as the profile (builders are lazy: Promise.resolve sends it now)
  const early = Promise.resolve(db.rpc(peopleFn(), { p_role: saved, p_as_person: null }));
  const { data: pr } = await db.from("profiles").select("*").eq("id", data.session.user.id).maybeSingle();
  const p = pr as VProfile | null;
  if (!p || p.suspended_at) return null;
  const rs = myRoles(p) as string[];
  const role = saved && rs.includes(saved) ? saved : rs[0] || null;
  const { data: ppl, error } = role === saved ? await early : await db.rpc(peopleFn(), { p_role: role, p_as_person: null });
  if (error) return null;
  return { name: p.full_name || "", people: (ppl as VPerson[]) || [], meId: p.position_person_id || null, uid: p.id, staff: role === "admin" || role === "moderator" };
}

/** The copy this device saved last time (same one /app opens from), so a returning member sees their page at once. */
async function fromSnapshot(): Promise<MemberData | null> {
  try {
    const { data } = await createClient().auth.getSession();
    const sn = await loadSnapshot();
    if (!data.session || !sn || sn.userId !== data.session.user.id || !sn.me || sn.me.suspended_at) return null;
    const rs = myRoles(sn.me) as string[];
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("vv_role");
    } catch {}
    const role = saved && rs.includes(saved) ? saved : sn.act || rs[0] || null;
    const people = sn.peopleByRole[role ?? "none"];
    if (!people) return null;
    return { name: sn.me.full_name || "", people, meId: sn.me.position_person_id || null, uid: sn.me.id, staff: role === "admin" || role === "moderator" };
  } catch {
    return null;
  }
}

export function useMember(): { d: MemberData | null; reload: () => Promise<void> } {
  const [d, setD] = useState<MemberData | null>(null);
  useEffect(() => {
    let off = false;
    const fresh = (cache ||= load().catch(() => null));
    void fromSnapshot().then((x) => {
      if (x && !off) setD((cur) => cur ?? x); // never replaces data the server already sent
    });
    fresh.then((x) => {
      if (!x) clearAuthHint(); // no session: the signed-out page may show
      if (!off) setD(x);
    });
    return () => {
      off = true;
    };
  }, []);
  const reload = useCallback(async () => {
    cache = load().catch(() => null);
    setD(await cache);
  }, []);
  return { d, reload };
}
