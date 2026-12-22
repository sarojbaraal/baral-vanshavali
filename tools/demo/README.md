# Demo mode (local harness)

Run the whole app, every page and every role, on your own computer with an **invented family**. No Supabase, no Vercel, no real passwords.

> **Insecure by design.** The demo API trusts whatever user id the browser sends. It binds to `127.0.0.1` only. Never expose it, never point it at real data, and never deploy a build that was made with `NEXT_PUBLIC_DEMO_API`.

## What it is

| Piece | Where | What it does |
| --- | --- | --- |
| Database | `tools/demo/*.mjs` | Replays every file in `supabase/migrations` into PGlite (Postgres in WebAssembly), then seeds an invented family of about 420 people and 12 demo accounts. The real SQL functions run unchanged. |
| API | `tools/demo/server.mjs` | A small HTTP server (default `127.0.0.1:54331`, change with `DEMO_PORT`) that answers the RPC, table, storage and edge-function calls the app makes. |
| Client | `utils/supabase/demo.ts` | A stand-in for the Supabase browser client. `utils/supabase/client.ts` uses it only when `NEXT_PUBLIC_DEMO_API` was set at build time. |

Not replayed: pg_cron, pg_net, pgvector, Supabase Auth (a fake session replaces it), email, and the AI edge function (it returns a text labelled as a demo). Files uploaded in the demo live in memory and vanish when the server restarts.

## Run it

```bash
cd tools/demo
npm install
node setup.mjs          # rebuilds the database from scratch (takes seconds)
node server.mjs         # leave this running: http://127.0.0.1:54331

# in another terminal, from the repo root
NEXT_PUBLIC_DEMO_API=http://127.0.0.1:54331 npx next build
NEXT_PUBLIC_DEMO_API=http://127.0.0.1:54331 npx next start -p 3100
```

Open <http://localhost:3100/app>. If the database reports "PGlite failed to initialize properly" (it can happen when the server is killed mid-write), run `node setup.mjs` again.

## Accounts

Every account is `<key>@demo.invalid` with the password `demo`.

| Key | Who |
| --- | --- |
| `admin` | Super admin |
| `moderator` | Moderator (global) |
| `premium` | Premium member |
| `general` | Ordinary member |
| `elder` | Eldest living member |
| `youth` | Young adult member |
| `branchadmin` | Branch admin for one tree |
| `treemod` | Tree moderator for one tree |
| `newuser` | Signed up, no position chosen yet |
| `pending` | Waiting for approval |
| `suspended` | Suspended account |
| `resetpw` | Must change password |

Switch account with `?as=<key>` on any URL, for example `/app?tab=admin&as=admin`. A small bar also lets you switch; add `?bar=0` to hide it.

## Safety

- The demo client is compiled out of production builds: `next.config.ts` always defines `NEXT_PUBLIC_DEMO_API` (empty unless set), so the bundler removes the dead branch.
- On Vercel the variable is ignored completely (`VERCEL` is set there), so a stray environment variable cannot switch demo mode on.
- Nothing here contains real people. Do not copy real data into `tools/demo`.

## Good for, and not good for

Good for: reviewing every screen, taking screenshots, accessibility crawls with axe and Playwright, and authorization tests that call the real database functions inside a rolled-back transaction.

Not good for: performance numbers (local, synthetic data), anything that depends on pg_cron, pg_net, pgvector or real Auth settings, and proving that the live project behaves the same. Three live functions changed outside the repo's migrations, so the replay can differ from live.
