// While the super admin previews the site as someone else, the app must only READ. This wraps the Supabase client:
// rpc() calls pass only when they are known reading calls, table writes and storage uploads are refused.
import type { SupabaseClient } from "@supabase/supabase-js";

export const PREVIEW_MSG = "पूर्वावलोकनमा केवल हेर्न मिल्छ — कुनै परिवर्तन गरिँदैन।";

export const READ_RPC =
  /^(get_people|get_people_scoped|get_generation_anchors|get_kinship_rules|get_person_places|get_custom_places|get_place_history|get_heritage_places|get_place_config|my_download_access|admin_download_requests|get_family_links|my_(field_access|branch_staff|trees_info|privacy_log|anchor_request)|mail_(unread|list|directory)|list_messages|invite_(preview|info)|privacy_audience|admin_(view_requests|anchor_requests|scope_preview|scope_list|scope_log|group_scope_list|group_scope_preview|rule_explain|privacy_log|activity|tree_staff_list|tree_staff_requests))$/;

const blocked = () => {
  const dummy: unknown = new Proxy(function () {}, {
    get: (_t, k) => (k === "then" ? (res: (v: unknown) => unknown) => res({ data: null, error: { message: PREVIEW_MSG } }) : () => dummy),
    apply: () => dummy,
  });
  return dummy;
};

export function guardDb(db: SupabaseClient, preview: () => boolean): SupabaseClient {
  return new Proxy(db, {
    get(target, key, receiver) {
      if (key === "rpc") {
        return (name: string, ...rest: unknown[]) => (preview() && !READ_RPC.test(name) ? blocked() : (target.rpc as (...a: unknown[]) => unknown)(name, ...rest));
      }
      if (key === "from") {
        return (table: string) => {
          const b = target.from(table);
          return preview() ? new Proxy(b, { get: (bt, bk) => (["insert", "update", "upsert", "delete"].includes(String(bk)) ? () => blocked() : Reflect.get(bt, bk, bt)) }) : b;
        };
      }
      if (key === "functions") {
        // edge functions can write or send mail (generate-ai-insights, reply-message ...): refused while previewing
        const fn = target.functions;
        return new Proxy(fn, { get: (t, k) => (k === "invoke" && preview() ? () => Promise.resolve({ data: null, error: { message: PREVIEW_MSG } }) : Reflect.get(t, k, t)) });
      }
      if (key === "storage") {
        const st = target.storage;
        return new Proxy(st, {
          get: (t, k) => {
            if (k !== "from") return Reflect.get(t, k, t);
            return (bucket: string) => {
              const bk = t.from(bucket);
              return new Proxy(bk, { get: (b2, k2) => (preview() && ["upload", "update", "remove", "move", "copy"].includes(String(k2)) ? () => blocked() : Reflect.get(b2, k2, b2)) });
            };
          },
        });
      }
      return Reflect.get(target, key, receiver === undefined ? target : target);
    },
  });
}
