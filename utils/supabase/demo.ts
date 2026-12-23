// DEMO MODE ONLY — see tools/demo/README.md.
// A stand-in for the Supabase browser client that talks to the local demo API (tools/demo/server.mjs) instead of Supabase.
// It is compiled in only when NEXT_PUBLIC_DEMO_API is set at build time (client.ts checks that), refuses to run anywhere
// except localhost, and never sees real data: the demo database holds an invented family.
/* eslint-disable @typescript-eslint/no-explicit-any */

const API = (process.env.NEXT_PUBLIC_DEMO_API || "").replace(/\/$/, "");
const SESSION_KEY = "vv_demo_session";

type DemoUser = { id: string; email: string; aud: string; role: string; user_metadata: Record<string, unknown>; app_metadata: Record<string, unknown>; created_at?: string };
type Session = { access_token: string; refresh_token: string; token_type: "bearer"; expires_in: number; expires_at: number; user: DemoUser };
type Err = { message: string; code?: string; details?: string | null; hint?: string | null } | null;

const isBrowser = () => typeof window !== "undefined";
const listeners = new Set<(ev: string, s: Session | null) => void>();

function load(): Session | null {
  if (!isBrowser()) return null;
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}
function save(s: Session | null) {
  if (!isBrowser()) return;
  try {
    if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}
const mk = (user: DemoUser): Session => ({ access_token: "demo", refresh_token: "demo", token_type: "bearer", expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, user });
const emit = (ev: string, s: Session | null) => listeners.forEach((l) => { try { l(ev, s); } catch { /* ignore */ } });

async function post(path: string, body: unknown, uid?: string): Promise<any> {
  const r = await fetch(API + path, { method: "POST", headers: { "content-type": "application/json", ...(uid ? { "x-demo-uid": uid } : {}) }, body: JSON.stringify(body ?? {}) });
  return r.json();
}
const uidNow = () => load()?.user.id;
const netErr = (e: unknown): Err => ({ message: "Failed to fetch — डेमो सर्भर चलिरहेको छैन? (" + String((e as Error)?.message || e) + ")", code: "NETWORK" });

// ---- a PostgREST-like builder: only what the app uses ----
class Builder implements PromiseLike<{ data: any; error: Err }> {
  spec: any = { op: "select", filters: [], order: [], columns: "*" };
  constructor(private kind: "rpc" | "table", private name: string, private args?: Record<string, unknown>) {
    if (kind === "table") this.spec.table = name;
  }
  select(cols = "*") {
    if (this.spec.op !== "select") this.spec.returning = true;
    this.spec.columns = cols;
    return this;
  }
  insert(v: unknown) { this.spec.op = "insert"; this.spec.values = v; return this; }
  update(v: unknown) { this.spec.op = "update"; this.spec.values = v; return this; }
  upsert(v: unknown, o?: { onConflict?: string }) { this.spec.op = "upsert"; this.spec.values = v; this.spec.onConflict = o?.onConflict || null; return this; }
  delete() { this.spec.op = "delete"; return this; }
  private f(op: string, col: string, val: unknown) { this.spec.filters.push({ op, col, val }); return this; }
  eq(c: string, v: unknown) { return this.f("eq", c, v); }
  neq(c: string, v: unknown) { return this.f("neq", c, v); }
  gt(c: string, v: unknown) { return this.f("gt", c, v); }
  gte(c: string, v: unknown) { return this.f("gte", c, v); }
  lt(c: string, v: unknown) { return this.f("lt", c, v); }
  lte(c: string, v: unknown) { return this.f("lte", c, v); }
  like(c: string, v: unknown) { return this.f("like", c, v); }
  ilike(c: string, v: unknown) { return this.f("ilike", c, v); }
  is(c: string, v: unknown) { return this.f("is", c, v); }
  in(c: string, v: unknown[]) { return this.f("in", c, v); }
  order(col: string, o?: { ascending?: boolean }) { this.spec.order.push({ col, asc: o?.ascending !== false }); return this; }
  limit(n: number) { this.spec.limit = n; return this; }
  single() { this.spec.single = "one"; return this; }
  maybeSingle() { this.spec.single = "maybe"; return this; }
  private async run(): Promise<{ data: any; error: Err }> {
    try {
      if (this.kind === "rpc") return await post("/rpc/" + encodeURIComponent(this.name), this.args || {}, uidNow());
      return await post("/q", this.spec, uidNow());
    } catch (e) {
      return { data: null, error: netErr(e) };
    }
  }
  then<A = { data: any; error: Err }, B = never>(ok?: ((v: { data: any; error: Err }) => A | PromiseLike<A>) | null, fail?: ((e: unknown) => B | PromiseLike<B>) | null): PromiseLike<A | B> {
    return this.run().then(ok, fail);
  }
}

// ---- demo account bar (a floating switcher; the account is chosen by the demo API, no passwords are involved) ----
let barMounted = false;
function mountBar(ready: Promise<void>) {
  if (barMounted || !isBrowser()) return;
  barMounted = true;
  try {
    if (new URLSearchParams(location.search).get("bar") === "0") sessionStorage.setItem("vv_demo_bar", "0");
    if (new URLSearchParams(location.search).get("bar") === "1") sessionStorage.removeItem("vv_demo_bar");
    if (sessionStorage.getItem("vv_demo_bar") === "0") return;
  } catch {
    /* ignore */
  }
  const start = async () => {
    await ready;
    const el = document.createElement("div");
    el.id = "vv-demo-bar";
    el.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:2147483000;font:13px/1.35 system-ui,sans-serif;color:#1a1a1a";
    const btn = document.createElement("button");
    const cur = load();
    btn.textContent = "डेमो" + (cur ? " · " + (cur.user.email.split("@")[0] || "") : " · लगआउट");
    btn.style.cssText = "background:#7a1f1f;color:#fff;border:0;border-radius:999px;padding:6px 12px;cursor:pointer;opacity:.92;box-shadow:0 1px 6px rgba(0,0,0,.35)";
    btn.setAttribute("aria-label", "डेमो खाता बदल्ने");
    const panel = document.createElement("div");
    panel.style.cssText = "display:none;margin-bottom:6px;background:#fff;border:1px solid #bbb;border-radius:10px;padding:8px;max-height:60vh;overflow:auto;width:min(300px,calc(100vw - 24px));box-shadow:0 4px 18px rgba(0,0,0,.3)";
    el.append(panel, btn);
    document.body.append(el);
    btn.onclick = async () => {
      if (panel.style.display === "block") { panel.style.display = "none"; return; }
      panel.style.display = "block";
      panel.textContent = "…";
      try {
        const accs: { key: string; name: string; person: string | null; roles: string[]; staff: string | null; suspended: boolean }[] = await (await fetch(API + "/accounts")).json();
        panel.textContent = "";
        const h = document.createElement("div");
        h.textContent = "नक्कली परिवार · पासवर्ड चाहिँदैन · यो असली डाटा होइन";
        h.style.cssText = "font-weight:600;margin-bottom:6px";
        panel.append(h);
        const row = (label: string, sub: string, go: string) => {
          const b = document.createElement("button");
          b.style.cssText = "display:block;width:100%;text-align:left;background:#f4f1ec;border:1px solid #ddd;border-radius:8px;margin:3px 0;padding:6px 8px;cursor:pointer;color:#1a1a1a";
          b.innerHTML = "";
          const t = document.createElement("div"); t.textContent = label; t.style.fontWeight = "600";
          const s = document.createElement("div"); s.textContent = sub; s.style.cssText = "font-size:12px;opacity:.75";
          b.append(t, s);
          b.onclick = () => { const u = new URL(location.href); u.searchParams.set("as", go); location.href = u.toString(); };
          panel.append(b);
        };
        for (const a of accs) row(a.key + (a.staff ? " (शाखा " + a.staff + ")" : ""), (a.roles.join("+") || "कुनै भूमिका छैन") + " · " + (a.person || "स्थान छैन") + (a.suspended ? " · निलम्बित" : ""), a.key);
        row("anon", "लगआउट (सार्वजनिक आगन्तुक)", "anon");
      } catch (e) {
        panel.textContent = "डेमो सर्भर भेटिएन: " + String((e as Error).message);
      }
    };
  };
  if (document.body) void start();
  else document.addEventListener("DOMContentLoaded", () => void start());
}

let client: any = null;
export function createDemoClient(): any {
  if (client) return client;
  if (isBrowser() && !["localhost", "127.0.0.1"].includes(location.hostname)) {
    throw new Error("demo client refuses to run on " + location.hostname);
  }
  // ?as=<key> switches the demo account before the app boots
  const ready: Promise<void> = (async () => {
    if (!isBrowser()) return;
    const u = new URL(location.href);
    const as = u.searchParams.get("as");
    if (!as) return;
    await new Promise((r) => setTimeout(r, 0)); // not during render: Next's router patches history.replaceState
    u.searchParams.delete("as");
    history.replaceState(null, "", u.pathname + (u.search || "") + u.hash);
    if (as === "anon") return save(null);
    try {
      const r = await post("/auth/impersonate", { key: as });
      if (r.data?.user) save(mk(r.data.user));
    } catch {
      /* the bar shows the error */
    }
  })();
  mountBar(ready);

  const auth = {
    async getSession() { await ready; return { data: { session: load() }, error: null }; },
    async getUser() { await ready; return { data: { user: load()?.user ?? null }, error: null }; },
    async signInWithPassword({ email, password }: { email: string; password: string }) {
      try {
        const r = await post("/auth/login", { email, password });
        if (r.error) return { data: { user: null, session: null }, error: r.error };
        const s = mk(r.data.user);
        save(s);
        emit("SIGNED_IN", s);
        return { data: { user: s.user, session: s }, error: null };
      } catch (e) { return { data: { user: null, session: null }, error: netErr(e) }; }
    },
    async signUp({ email, password, options }: { email: string; password: string; options?: { data?: Record<string, unknown> } }) {
      try {
        const r = await post("/auth/signup", { email, password, data: options?.data || {} });
        if (r.error) return { data: { user: null, session: null }, error: r.error };
        const s = mk(r.data.user);
        save(s);
        emit("SIGNED_IN", s);
        return { data: { user: s.user, session: s }, error: null };
      } catch (e) { return { data: { user: null, session: null }, error: netErr(e) }; }
    },
    async signOut() { save(null); emit("SIGNED_OUT", null); return { error: null }; },
    async updateUser({ password, data }: { password?: string; data?: Record<string, unknown> }) {
      try {
        const r = await post("/auth/update", { password, data }, uidNow());
        if (r.data?.user) { const s = mk(r.data.user); save(s); emit("USER_UPDATED", s); }
        return { data: { user: r.data?.user ?? null }, error: r.error || null };
      } catch (e) { return { data: { user: null }, error: netErr(e) }; }
    },
    async resetPasswordForEmail() { return { data: {}, error: null }; },
    async signInWithOAuth() { return { data: { provider: "", url: null }, error: { message: "डेमोमा Google/Facebook लगइन उपलब्ध छैन — माथिको डेमो बटनबाट खाता छान्नुहोस्।" } }; },
    onAuthStateChange(cb: (ev: string, s: Session | null) => void) {
      listeners.add(cb);
      void ready.then(() => setTimeout(() => cb("INITIAL_SESSION", load()), 0));
      return { data: { subscription: { unsubscribe: () => { listeners.delete(cb); } } } };
    },
  };

  const bucketApi = (bucket: string) => ({
    async upload(path: string, file: Blob, opts?: { contentType?: string }) {
      try {
        const r = await fetch(`${API}/storage/upload/${bucket}/${path.split("/").map(encodeURIComponent).join("/")}`, { method: "POST", headers: { "content-type": opts?.contentType || file.type || "application/octet-stream" }, body: file });
        return await r.json();
      } catch (e) { return { data: null, error: netErr(e) }; }
    },
    getPublicUrl(path: string) { return { data: { publicUrl: `${API}/storage/public/${bucket}/${path.split("/").map(encodeURIComponent).join("/")}` } }; },
    async createSignedUrl(path: string) { return { data: { signedUrl: `${API}/storage/public/${bucket}/${path.split("/").map(encodeURIComponent).join("/")}` }, error: null }; },
    async list(prefix = "") {
      try { return await (await fetch(`${API}/storage/list/${bucket}/${prefix}`, { method: "POST" })).json(); } catch (e) { return { data: null, error: netErr(e) }; }
    },
    async remove(paths: string[]) {
      try { return await post(`/storage/remove/${bucket}`, paths); } catch (e) { return { data: null, error: netErr(e) }; }
    },
  });

  client = {
    auth,
    rpc: (name: string, args?: Record<string, unknown>) => new Builder("rpc", name, args),
    from: (table: string) => new Builder("table", table),
    storage: { from: bucketApi },
    functions: {
      async invoke(name: string, opts?: { body?: unknown }) {
        try {
          const r = await fetch(`${API}/fn/${name}`, { method: "POST", headers: { "content-type": "application/json", ...(uidNow() ? { "x-demo-uid": uidNow() as string } : {}) }, body: JSON.stringify(opts?.body ?? {}) });
          const j = await r.json();
          if (!r.ok) return { data: null, error: Object.assign(new Error(j?.error || "Edge Function returned a non-2xx status code"), { context: new Response(JSON.stringify(j), { status: r.status }) }) };
          return { data: j, error: null };
        } catch (e) { return { data: null, error: netErr(e) }; }
      },
    },
  };
  return client;
}
