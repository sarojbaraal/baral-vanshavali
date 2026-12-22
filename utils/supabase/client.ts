// utils/supabase/client.ts
import { createBrowserClient } from "@supabase/ssr";

function realClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://bbrdnjkbmjwdgwahkbro.supabase.co";
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJicmRuamtibWp3ZGd3YWhrYnJvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIzMDgzNDUsImV4cCI6MjEwNzg4NDM0NX0.flZ3i0T8Mw042r5zVRV2NpilqPVchlKj0YjFLYt0mno";

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}

export function createClient(): ReturnType<typeof realClient> {
  // Demo mode (tools/demo): a local stand-in client. NEXT_PUBLIC_* values are inlined at build time, so without the variable
  // this branch and utils/supabase/demo.ts are removed from the production bundle.
  if (process.env.NEXT_PUBLIC_DEMO_API) {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return (require("./demo") as typeof import("./demo")).createDemoClient() as ReturnType<typeof realClient>;
  }
  return realClient();
}
