// People feed: "own vansh only" is the default now. ?scoped=0 switches this device back to the old full feed (locked cards
// included), ?scoped=1 returns to the default. Server side: get_people_scoped = get_people without the locked "••••••" cards
// (supabase/migrations/20261208e_*). Admins get identical data from both.
export function peopleFn(): "get_people" | "get_people_scoped" {
  if (typeof window === "undefined") return "get_people_scoped";
  try {
    const q = new URLSearchParams(window.location.search).get("scoped");
    if (q === "0") window.localStorage.setItem("vv_scoped", "0");
    else if (q === "1") window.localStorage.removeItem("vv_scoped");
    return window.localStorage.getItem("vv_scoped") === "0" ? "get_people" : "get_people_scoped";
  } catch {
    return "get_people_scoped";
  }
}
