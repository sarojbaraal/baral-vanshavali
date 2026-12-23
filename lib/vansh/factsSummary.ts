// "तथ्य सारांश": a short life summary written on the device from the fields the viewer is already allowed to see.
// No outside service is involved. Fields the server hid (privacy, minors, hidden people) are simply absent from `p`,
// so they cannot appear here. Nothing is computed or guessed: a missing fact is a missing sentence.
import type { Graph } from "./graph";
import type { VPerson } from "./types";
import { np } from "./text";

const MONTHS = ["बैशाख", "जेठ", "असार", "श्रावण", "भदौ", "आश्विन", "कार्तिक", "मंसिर", "पौष", "माघ", "फागुन", "चैत"];

/** "2045-05-12" → "वि.सं. २०४५ भदौ १२ गते"; an estimate becomes "करिब वि.सं. २०४५ तिर". */
export function bsWords(stored?: string | null, exact?: boolean | null): string {
  const m = /^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?$/.exec(String(stored || "").trim());
  if (!m) return "";
  const mo = Number(m[2] || 0), d = Number(m[3] || 0);
  let out = `वि.सं. ${np(m[1])}`;
  if (mo >= 1 && mo <= 12) {
    out += ` ${MONTHS[mo - 1]}`;
    out += d >= 1 && d <= 32 ? ` ${np(d)} गते` : " महिना";
  }
  return exact ? out : `करिब ${out} तिर`;
}

const clean = (s?: string | null) => String(s || "").replace(/\s+/g, " ").trim();
const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : xs.slice(0, -1).join(", ") + " र " + xs[xs.length - 1]);
const kid = (g: string | null) => (g === "M" ? "छोरा" : g === "F" ? "छोरी" : "सन्तान");

/** Paragraphs (possibly none) describing `p` from recorded facts only. */
export function factsSummary(g: Pick<Graph, "byId" | "kidsOf" | "spousesOf">, p: VPerson): string[] {
  const out: string[] = [];
  const nm = (id?: string | null) => (id && g.byId[id] && !g.byId[id].hidden ? clean(g.byId[id].name) : "");

  // birth and parents
  const a: string[] = [];
  const born = bsWords(p.birth_bs, p.birth_exact);
  const bplace = clean(p.birth_place);
  const dad = nm(p.father_id), mom = nm(p.mother_id);
  const parents = list([dad && `बुबा ${dad}`, mom && `आमा ${mom}`].filter(Boolean) as string[]);
  if (parents) a.push(`${clean(p.name)} ${parents} का ${kid(p.gender)} हुन्।`);
  if (born || bplace) a.push(`वहाँको जन्म ${[born, bplace && bplace + "मा"].filter(Boolean).join(" ")} भएको हो।`.replace("  ", " "));
  if (a.length) out.push(a.join(" "));

  // study and work
  const w: string[] = [];
  const edu = clean(p.education), job = clean(p.occupation), org = clean(p.organization);
  if (edu) w.push(`शिक्षा: ${edu}।`);
  if (job || org) w.push(`${[job && "पेसा " + job, org && org + "मा"].filter(Boolean).join(", ")}।`.replace("।।", "।"));
  if (w.length) out.push(w.join(" "));

  // marriage and children
  const f: string[] = [];
  const sp = g.spousesOf(p).map((id) => nm(id)).filter(Boolean);
  if (sp.length) {
    const md = bsWords(p.marriage_bs, p.marriage_exact);
    f.push(`${list(sp)} सँग${md ? " " + md + " मा" : ""} विवाह भएको हो।`);
  }
  const kids = g.kidsOf(p).filter((c) => !c.hidden).map((c) => clean(c.name)).filter(Boolean);
  if (kids.length) f.push(`${np(kids.length)} सन्तान: ${list(kids)}।`);
  if (f.length) out.push(f.join(" "));

  // present / passing
  const dead = !p.is_living;
  const home = clean(p.address);
  if (dead) {
    const d = bsWords(p.death_bs, p.death_exact), dp = clean(p.death_place);
    if (d || dp) out.push(`${[d, dp && dp + "मा"].filter(Boolean).join(" ")} वहाँको निधन भएको हो।`);
  } else if (home) {
    out.push(`हाल ${home}मा बस्नुहुन्छ।`);
  }
  return out;
}
