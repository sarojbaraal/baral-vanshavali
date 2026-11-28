// supabase/functions/inbound-sync/index.ts
// Pulls new mail from the family Zoho mailbox (IMAP, read-only: BODY.PEEK, nothing is flagged or deleted) into
// public.mail_inbound for the staff dashboard. Called every 5 minutes by pg_cron, and by the "अहिले जाँच्ने" button.
//
//  * Anonymous callers (the cron job) are throttled: nothing happens if the last sync is under 2 minutes old.
//    A signed-in admin/moderator can force a sync.
//  * Plain text only (HTML is reduced to text), attachments are listed, never stored. Messages over 2 MB, our own
//    mail, bounces and auto-replies are skipped. At most 50 messages per run; the first run looks back 7 days.
//
// Secrets: APP_SPECIFIC_PASSWORD (Zoho app-specific password; IMAP access must be enabled in Zoho Mail).
// Optional: ZOHO_USER (default vanshavali@sarojbaral.com.np), ZOHO_IMAP_HOST (default imap.zoho.com).
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import { ImapFlow } from "npm:imapflow@1.0.164";
import PostalMime from "npm:postal-mime@2.4.3";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
const MAX_RUN = 50;
const MAX_BYTES = 2 * 1024 * 1024;
const FIRST_DAYS = 7;
const THROTTLE_MS = 120_000;

const htmlToText = (h: string) =>
  h.replace(/<(style|script)[\s\S]*?<\/\1>/gi, " ").replace(/<br\s*\/?>|<\/(p|div|tr|li|h[1-6])>/gi, "\n").replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  const url = Deno.env.get("SUPABASE_URL");
  const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const pass = Deno.env.get("APP_SPECIFIC_PASSWORD");
  if (!url || !service) return json({ error: "server setup incomplete" }, 500);
  if (!pass) return json({ error: "APP_SPECIFIC_PASSWORD secret missing" }, 500);
  const user = Deno.env.get("ZOHO_USER") || "vanshavali@sarojbaral.com.np";
  const host = Deno.env.get("ZOHO_IMAP_HOST") || "imap.zoho.com";
  const db = createClient(url, service, { auth: { autoRefreshToken: false, persistSession: false } });

  // a signed-in admin / moderator may force a sync
  let forced = false;
  const token = req.headers.get("Authorization")?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (token) {
    const { data: au } = await db.auth.getUser(token);
    if (au?.user) {
      const { data: p } = await db.from("profiles").select("role,roles,suspended_at").eq("id", au.user.id).maybeSingle();
      const r = [p?.role, ...(Array.isArray(p?.roles) ? p.roles : [])];
      forced = !!p && !p.suspended_at && (r.includes("admin") || r.includes("moderator"));
    }
  }
  const { data: st } = await db.from("mail_inbound_state").select("*").eq("id", 1).maybeSingle();
  if (!forced && st?.synced_at && Date.now() - new Date(st.synced_at).getTime() < THROTTLE_MS) return json({ ok: true, skipped: "recent" });
  // claim the run so two overlapping callers do not both read the mailbox
  await db.from("mail_inbound_state").update({ synced_at: new Date().toISOString() }).eq("id", 1);

  const client = new ImapFlow({ host, port: 993, secure: true, auth: { user, pass }, logger: false });
  let imported = 0, skipped = 0;
  try {
    await client.connect();
    const lock = await client.getMailboxLock("INBOX");
    try {
      const mb = client.mailbox as { uidValidity: bigint | number };
      const validity = Number(mb.uidValidity);
      let uids: number[];
      if (!st || st.uidvalidity !== validity || !st.last_uid) {
        const found = (await client.search({ since: new Date(Date.now() - FIRST_DAYS * 864e5) }, { uid: true })) || [];
        uids = found.slice(-MAX_RUN);
      } else {
        const found = (await client.search({ uid: `${st.last_uid + 1}:*` }, { uid: true })) || [];
        uids = found.filter((u: number) => u > st.last_uid).slice(0, MAX_RUN);
      }
      let last = st && st.uidvalidity === validity ? st.last_uid : 0;
      for (const uid of uids.sort((a, b) => a - b)) {
        last = Math.max(last, uid);
        const msg = await client.fetchOne(String(uid), { source: true, size: true }, { uid: true });
        if (!msg || !msg.source || (msg.size ?? 0) > MAX_BYTES) { skipped++; continue; }
        const mail = await PostalMime.parse(msg.source);
        const from = (mail.from?.address || "").toLowerCase();
        const hdr = (k: string) => String((mail.headers || []).find((h: { key: string; value: string }) => h.key === k)?.value || "");
        const auto = !!hdr("auto-submitted") && hdr("auto-submitted").toLowerCase() !== "no";
        if (!from || from === user.toLowerCase() || /^(mailer-daemon|postmaster)@/.test(from) || auto || hdr("x-failed-recipients")) { skipped++; continue; }
        const text = (mail.text && mail.text.trim() ? mail.text : htmlToText(mail.html || "")).slice(0, 20000);
        const { error } = await db.from("mail_inbound").insert({
          message_id: (mail.messageId || `uid-${validity}-${uid}`).slice(0, 300),
          from_name: (mail.from?.name || "").slice(0, 120) || null,
          from_email: from.slice(0, 200),
          to_text: (mail.to || []).map((t: { address?: string }) => t.address).filter(Boolean).join(", ").slice(0, 300) || null,
          subject: (mail.subject || "").slice(0, 300) || null,
          body: text,
          in_reply_to: (mail.inReplyTo || "").slice(0, 300) || null,
          attach: (mail.attachments || []).slice(0, 20).map((a: { filename?: string; mimeType?: string; content?: ArrayBuffer | string }) => ({
            name: (a.filename || "फाइल").slice(0, 120), type: a.mimeType || "", size: typeof a.content === "string" ? a.content.length : (a.content as ArrayBuffer | undefined)?.byteLength || 0 })),
          received_at: (mail.date ? new Date(mail.date) : new Date()).toISOString(),
        });
        if (error && error.code !== "23505") throw new Error(error.message);
        if (!error) imported++; else skipped++;
      }
      await db.from("mail_inbound_state").update({ uidvalidity: validity, last_uid: last, synced_at: new Date().toISOString(), last_error: null }).eq("id", 1);
    } finally {
      lock.release();
    }
    await client.logout();
    return json({ ok: true, imported, skipped });
  } catch (e) {
    const x = e as { message?: string; responseText?: string; authenticationFailed?: boolean; code?: string };
    const m = [x.message, x.authenticationFailed ? "auth failed" : "", x.responseText || "", x.code || ""].filter(Boolean).join(" | ").slice(0, 300);
    console.error("inbound-sync", m);
    await db.from("mail_inbound_state").update({ last_error: m }).eq("id", 1);
    try { await client.close(); } catch { /* ignore */ }
    return json({ ok: false, error: "mailbox read failed" }, 502);
  }
});
