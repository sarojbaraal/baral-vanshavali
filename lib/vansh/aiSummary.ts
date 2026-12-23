// Generates and saves the AI summary of one person (shared by the profile panel and the family home).
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Graph } from "./graph";
import type { VPerson } from "./types";
import { AI_OFF_MSG, AI_TEXT_ENABLED } from "./aiFlag";

export async function generateAiSummary(db: SupabaseClient, g: Pick<Graph, "byId" | "kidsOf">, p: VPerson): Promise<void> {
  if (!AI_TEXT_ENABLED) throw new Error(AI_OFF_MSG);
  const { data, error } = await db.functions.invoke("generate-ai-insights", {
    body: {
      action: "summarize",
      person: { name: p.name, gender: p.gender, birth_bs: p.birth_bs, death_bs: p.death_bs, birth_exact: p.birth_exact, death_exact: p.death_exact, is_living: p.is_living, birth_place: p.birth_place, highlights: p.highlights },
      family_context: {
        father: (p.father_id && g.byId[p.father_id]?.name) || "अज्ञात",
        mother: (p.mother_id && g.byId[p.mother_id]?.name) || "अज्ञात",
        spouse: p.spouse_id ? g.byId[p.spouse_id]?.name : "अज्ञात",
        children: g.kidsOf(p).map((k) => k.name).join(", ") || "उल्लेख नभएको",
      },
    },
  });
  if (error) throw error;
  const { error: e2 } = await db.rpc("set_ai_summary", { pid: p.id, summary: data.summary, tags: data.tags || [] });
  if (e2) throw e2;
}

/** "तपाईंको कथा": the second-person summary (the person themselves, or an admin, may create it). Saved by the server. */
export async function generateSelfStory(db: SupabaseClient, personId: string): Promise<void> {
  if (!AI_TEXT_ENABLED) throw new Error(AI_OFF_MSG);
  const { data, error } = await db.functions.invoke("generate-ai-insights", { body: { action: "summarize_self", person_id: personId } });
  if (error) {
    // the function answers with a readable Nepali message in the body
    let msg = error.message;
    try {
      const j = await (error as unknown as { context?: Response }).context?.json();
      if (j?.error) msg = j.error;
    } catch {
      /* keep the generic message */
    }
    throw new Error(msg);
  }
  if (!data?.success) throw new Error(data?.error || "कथा बनेन");
}

/** The long biography for the profile and the printed life-sheet. Written only from recorded facts; saved by the server. */
/** returns true when the text went to a draft (a self-written bio exists and is left untouched) */
export async function generateBio(db: SupabaseClient, personId: string): Promise<boolean> {
  if (!AI_TEXT_ENABLED) throw new Error(AI_OFF_MSG);
  const { data, error } = await db.functions.invoke("generate-ai-insights", { body: { action: "biography", person_id: personId } });
  if (error) {
    let msg = error.message;
    try {
      const j = await (error as unknown as { context?: Response }).context?.json();
      if (j?.error) msg = j.error;
    } catch {
      /* keep the generic message */
    }
    throw new Error(msg);
  }
  if (!data?.success) throw new Error(data?.error || "जीवनी बनेन");
  return !!data.draft;
}

/** First view of a profile with no biography: the server writes one from public-level facts (rate limited). true = a biography was saved */
export async function autoBio(db: SupabaseClient, personId: string): Promise<boolean> {
  if (!AI_TEXT_ENABLED) return false;
  const { data, error } = await db.functions.invoke("generate-ai-insights", { body: { action: "auto_biography", person_id: personId } });
  return !error && !!data?.generated;
}
