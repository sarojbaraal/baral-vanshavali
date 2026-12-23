import { describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { guardDb, PREVIEW_MSG, READ_RPC } from "../previewGuard";

const fake = () => {
  const rpc = vi.fn(async () => ({ data: "ok", error: null }));
  const upd = vi.fn(async () => ({ data: "wrote", error: null }));
  const from = vi.fn(() => ({ select: () => "sel", update: upd }));
  return { rpc, from, upd, client: { rpc, from, storage: { from: () => ({ upload: vi.fn(), createSignedUrl: () => "u" }) } } as unknown as SupabaseClient };
};

describe("guardDb (preview as someone else is read only)", () => {
  it("passes everything when no preview runs", async () => {
    const f = fake();
    const db = guardDb(f.client, () => false);
    expect(await db.rpc("set_bio" as never)).toEqual({ data: "ok", error: null });
  });
  it("in preview: reads pass, writes are refused with a message", async () => {
    const f = fake();
    const db = guardDb(f.client, () => true);
    expect(await db.rpc("get_people_scoped" as never)).toEqual({ data: "ok", error: null });
    expect(await (db.rpc("submit_request" as never) as unknown as PromiseLike<{ error: { message: string } }>)).toEqual({ data: null, error: { message: PREVIEW_MSG } });
    const r = await (db.from("people").update({}) as unknown as PromiseLike<{ error: { message: string } }>);
    expect(r.error.message).toBe(PREVIEW_MSG);
    expect(f.upd).not.toHaveBeenCalled();
    expect(db.from("people").select("*")).toBe("sel");
    const up = await (db.storage.from("b").upload("p", new Blob()) as unknown as PromiseLike<{ error: { message: string } }>);
    expect(up.error.message).toBe(PREVIEW_MSG);
  });
  it("in preview: edge functions are refused, otherwise they pass", async () => {
    const invoke = vi.fn(async () => ({ data: "fn", error: null }));
    const client = { functions: { invoke } } as unknown as SupabaseClient;
    expect(await guardDb(client, () => false).functions.invoke("x")).toEqual({ data: "fn", error: null });
    expect(await guardDb(client, () => true).functions.invoke("x")).toEqual({ data: null, error: { message: PREVIEW_MSG } });
    expect(invoke).toHaveBeenCalledTimes(1);
  });
  it("the read list has no writing call", () => {
    for (const w of ["set_bio", "submit_request", "review_request", "admin_set_generation", "admin_create_tree", "log_activity", "claim_invite", "mail_send", "tree_staff_request"]) expect(READ_RPC.test(w)).toBe(false);
  });
});
