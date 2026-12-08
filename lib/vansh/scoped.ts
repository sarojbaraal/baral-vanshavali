// Opt-in "own vansh only" people feed. ?scoped=1 turns it on (remembered on this device), ?scoped=0 turns it off.
// Server side: get_people_scoped = get_people without the locked "••••••" cards (see supabase/migrations/20261208e_*).
export function peopleFn(): "get_people" | "get_people_scoped" {
  if (typeof window === "undefined") return "get_people";
  try {
    const q = new URLSearchParams(window.location.search).get("scoped");
    if (q === "1") window.localStorage.setItem("vv_scoped", "1");
    else if (q === "0") window.localStorage.removeItem("vv_scoped");
    return window.localStorage.getItem("vv_scoped") === "1" ? "get_people_scoped" : "get_people";
  } catch {
    return "get_people";
  }
}
