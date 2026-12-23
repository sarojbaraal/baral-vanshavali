import type { NextConfig } from "next";

// Build stamp shown (on hover) at the top-right of the app: V<HHmm>_<DD><Mon>, Nepal time.
function buildStamp(): string {
  const d = new Date(Date.now() + (5 * 60 + 45) * 60_000); // UTC+05:45
  const p = (n: number) => String(n).padStart(2, "0");
  const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getUTCMonth()];
  return `V${p(d.getUTCHours())}${p(d.getUTCMinutes())}_${p(d.getUTCDate())}${mon}`;
}

// NEXT_PUBLIC_DEMO_API is only ever set by tools/demo. It is always defined ("" otherwise) so the bundler can drop the demo client from
// production builds, and it is ignored on Vercel (where VERCEL is set), so a stray environment variable there can never switch demo mode on.
const demoApi = process.env.VERCEL ? "" : process.env.NEXT_PUBLIC_DEMO_API || "";

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_APP_VER: buildStamp(), NEXT_PUBLIC_DEMO_API: demoApi },
  // Old Next.js auth pages wrote to `profiles` directly (now blocked by design); the app at "/" handles sign-in/up.
  async redirects() {
    // the old vercel.app addresses always goes to the real domain (so shared links, print footers and stamps show one address)
    const canonical = {
      source: "/:path*",
      has: [{ type: "host" as const, value: "(baral-vanshavali|baraltree)\\.vercel\\.app" }],
      destination: "https://vanshavali.sarojbaral.com.np/:path*",
      permanent: true,
    };
    return [
      canonical,
      ...["login", "signup", "forgot-password"].map((p) => ({
        source: `/auth/${p}`,
        destination: "/",
        permanent: false,
      })),
    ];
  },
  // Browser hardening headers (audit SEC-04). A Content-Security-Policy is a separate step: it needs a report endpoint first.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=(self), payment=(), usb=()" },
        ],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
