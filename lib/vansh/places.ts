// Place names → a rough point on a schematic map of Nepal. Hand-made list: the points are approximate (a town centre, or the
// district's middle), good for "where do we live / come from" bubbles, not for navigation. Free-text addresses are matched by name.
import type { VPerson } from "./types";
import { LOCAL_LEVELS } from "./localLevels";

/** Gazetteer spellings corrected for display only. */
const SHOWN_AS: Record<string, string> = { "काठमाण्डौं": "काठमाडौं महानगर", "बिरगंज": "वीरगञ्ज" };

export type PlaceLevel = "district" | "city" | "country";
export interface Place { key: string; name: string; level: PlaceLevel; province?: string; /** the district a city belongs to */ parent?: string; lat: number; lon: number; alias: string[]; /** a local level (नगर/गाउँपालिका) from the official list: matched by whole words only */ local?: boolean; /** its own centre point (lat/lon above are the district's) */ pt?: { lat: number; lon: number }; /** म / उ / न / गा */ kind?: string }
const D = (province: string, name: string, lat: number, lon: number, ...alias: string[]): Place => ({ key: name, name, level: "district", province, lat, lon, alias: [name, ...alias] });
const C = (name: string, parent: string, ...alias: string[]): Place => ({ key: "नगर:" + name, name, level: "city", parent, lat: 0, lon: 0, alias: [name, ...alias] });
const W = (name: string, lat: number, lon: number, ...alias: string[]): Place => ({ key: "देश:" + name, name, level: "country", lat, lon, alias: [name, ...alias] });

/** Nepal's 77 districts (point = approximate middle), well-known towns (they take their district's point), and the countries Nepalis live in. Keys are stable: they are what gets stored. */
export const PLACES: Place[] = [
  D("कोशी", "ताप्लेजुङ", 27.35, 87.67, "taplejung"),
  D("कोशी", "पाँचथर", 27.13, 87.8, "panchthar"),
  D("कोशी", "इलाम", 26.9, 87.93, "ilam"),
  D("कोशी", "झापा", 26.6, 87.9, "jhapa"),
  D("कोशी", "मोरङ", 26.6, 87.5, "morang", "उर्लाबारी"),
  D("कोशी", "सुनसरी", 26.65, 87.15, "sunsari"),
  D("कोशी", "धनकुटा", 26.98, 87.35, "dhankuta"),
  D("कोशी", "तेह्रथुम", 27.12, 87.55, "terhathum"),
  D("कोशी", "सङ्खुवासभा", 27.4, 87.2, "sankhuwasabha", "खाँदबारी"),
  D("कोशी", "भोजपुर", 27.17, 87.05, "bhojpur"),
  D("कोशी", "खोटाङ", 27.0, 86.85, "khotang"),
  D("कोशी", "ओखलढुङ्गा", 27.3, 86.5, "okhaldhunga", "ओखलढुंगा"),
  D("कोशी", "सोलुखुम्बु", 27.7, 86.7, "solukhumbu"),
  D("कोशी", "उदयपुर", 26.93, 86.7, "udayapur", "गाईघाट"),
  D("मधेश", "सप्तरी", 26.6, 86.75, "saptari", "राजविराज", "rajbiraj"),
  D("मधेश", "सिराहा", 26.65, 86.2, "siraha"),
  D("मधेश", "धनुषा", 26.82, 86.0, "dhanusha"),
  D("मधेश", "महोत्तरी", 26.85, 85.8, "mahottari", "जलेश्वर"),
  D("मधेश", "सर्लाही", 27.0, 85.55, "sarlahi", "मलङ्गवा"),
  D("मधेश", "रौतहट", 26.9, 85.3, "rautahat", "गौर"),
  D("मधेश", "बारा", 27.0, 85.0, "bara", "कलैया"),
  D("मधेश", "पर्सा", 27.0, 84.87, "parsa"),
  D("बागमती", "सिन्धुली", 27.25, 85.97, "sindhuli"),
  D("बागमती", "रामेछाप", 27.33, 86.08, "ramechhap"),
  D("बागमती", "दोलखा", 27.67, 86.17, "dolakha"),
  D("बागमती", "सिन्धुपाल्चोक", 27.9, 85.7, "sindhupalchok"),
  D("बागमती", "काभ्रेपलाञ्चोक", 27.62, 85.55, "kavre", "kavrepalanchok", "काभ्रे", "धुलिखेल", "बनेपा"),
  D("बागमती", "ललितपुर", 27.67, 85.32, "lalitpur", "पाटन"),
  D("बागमती", "भक्तपुर", 27.67, 85.43, "bhaktapur"),
  D("बागमती", "काठमाडौं", 27.71, 85.32, "काठमाडौँ", "काठमाण्डौ", "kathmandu", "ktm"),
  D("बागमती", "नुवाकोट", 27.9, 85.17, "nuwakot", "बिदुर"),
  D("बागमती", "रसुवा", 28.1, 85.3, "rasuwa"),
  D("बागमती", "धादिङ", 27.9, 84.9, "dhading"),
  D("बागमती", "मकवानपुर", 27.43, 85.03, "makwanpur"),
  D("बागमती", "चितवन", 27.68, 84.43, "chitwan"),
  D("गण्डकी", "गोरखा", 28.0, 84.63, "gorkha"),
  D("गण्डकी", "लमजुङ", 28.28, 84.35, "lamjung"),
  D("गण्डकी", "तनहुँ", 27.97, 84.27, "tanahun", "tanahu"),
  D("गण्डकी", "स्याङ्जा", 28.1, 83.87, "syangja", "स्याङजा"),
  D("गण्डकी", "कास्की", 28.3, 84.0, "kaski"),
  D("गण्डकी", "मनाङ", 28.65, 84.0, "manang"),
  D("गण्डकी", "मुस्ताङ", 28.9, 83.9, "mustang"),
  D("गण्डकी", "पर्वत", 28.3, 83.7, "parbat"),
  D("गण्डकी", "म्याग्दी", 28.35, 83.5, "myagdi"),
  D("गण्डकी", "बागलुङ", 28.27, 83.6, "baglung"),
  D("गण्डकी", "नवलपुर", 27.65, 84.1, "nawalpur", "गैँडाकोट"),
  D("लुम्बिनी", "परासी", 27.55, 83.65, "parasi", "नवलपरासी", "nawalparasi"),
  D("लुम्बिनी", "रुपन्देही", 27.5, 83.45, "rupandehi"),
  D("लुम्बिनी", "कपिलवस्तु", 27.55, 83.05, "kapilvastu"),
  D("लुम्बिनी", "पाल्पा", 27.87, 83.55, "palpa"),
  D("लुम्बिनी", "अर्घाखाँची", 27.95, 83.1, "arghakhanchi"),
  D("लुम्बिनी", "गुल्मी", 28.08, 83.28, "gulmi"),
  D("लुम्बिनी", "प्युठान", 28.1, 82.85, "pyuthan"),
  D("लुम्बिनी", "रोल्पा", 28.4, 82.6, "rolpa"),
  D("लुम्बिनी", "पूर्वी रुकुम", 28.65, 82.55, "east rukum"),
  D("लुम्बिनी", "दाङ", 28.1, 82.3, "dang"),
  D("लुम्बिनी", "बाँके", 28.05, 81.62, "banke"),
  D("लुम्बिनी", "बर्दिया", 28.3, 81.35, "bardiya"),
  D("कर्णाली", "पश्चिम रुकुम", 28.6, 82.5, "rukum", "west rukum", "रुकुम"),
  D("कर्णाली", "सल्यान", 28.38, 82.17, "salyan"),
  D("कर्णाली", "सुर्खेत", 28.6, 81.63, "surkhet"),
  D("कर्णाली", "दैलेख", 28.84, 81.71, "dailekh"),
  D("कर्णाली", "जाजरकोट", 28.7, 82.2, "jajarkot"),
  D("कर्णाली", "डोल्पा", 29.0, 82.85, "dolpa"),
  D("कर्णाली", "जुम्ला", 29.27, 82.18, "jumla"),
  D("कर्णाली", "कालिकोट", 29.2, 81.6, "kalikot"),
  D("कर्णाली", "मुगु", 29.55, 82.1, "mugu"),
  D("कर्णाली", "हुम्ला", 29.8, 81.8, "humla"),
  D("सुदूरपश्चिम", "बाजुरा", 29.5, 81.3, "bajura"),
  D("सुदूरपश्चिम", "बझाङ", 29.55, 81.2, "bajhang"),
  D("सुदूरपश्चिम", "अछाम", 29.05, 81.25, "achham", "बारला"),
  D("सुदूरपश्चिम", "डोटी", 29.25, 80.98, "doti"),
  D("सुदूरपश्चिम", "कैलाली", 28.7, 80.95, "kailali"),
  D("सुदूरपश्चिम", "कञ्चनपुर", 28.96, 80.18, "kanchanpur", "कंचनपुर"),
  D("सुदूरपश्चिम", "डडेलधुरा", 29.3, 80.58, "dadeldhura"),
  D("सुदूरपश्चिम", "बैतडी", 29.5, 80.5, "baitadi"),
  D("सुदूरपश्चिम", "दार्चुला", 29.85, 80.55, "darchula"),
  C("पोखरा", "कास्की", "pokhara"),
  C("विराटनगर", "मोरङ", "biratnagar", "बिराटनगर", "biranagar", "birat nagar", "बिरातनगर", "बिराट", "हाटखोला", "hatkhola", "नेताचौक", "netachowk"),
  C("धरान", "सुनसरी", "dharan"),
  C("इटहरी", "सुनसरी", "itahari", "हलगडा", "halgada", "भेटघाट", "झुम्का", "रेडक्रस चोक", "redcross"),
  C("चक्रघट्टी", "सुनसरी", "chakraghatti", "चक्रघट्टि"),
  C("कुरुले तेनुपा", "धनकुटा", "कुरुले तनुपा", "कुरुले", "तेनुपा"),
  C("बेलबारी", "मोरङ", "belbari"),
  C("जनकपुर", "धनुषा", "janakpur", "जनकपुरधाम"),
  C("वीरगञ्ज", "पर्सा", "birgunj", "बीरगंज"),
  C("भरतपुर", "चितवन", "bharatpur"),
  C("हेटौँडा", "मकवानपुर", "hetauda", "हेटौडा"),
  C("बुटवल", "रुपन्देही", "butwal"),
  C("भैरहवा", "रुपन्देही", "bhairahawa", "siddharthanagar"),
  C("नेपालगञ्ज", "बाँके", "nepalgunj", "नेपालगंज"),
  C("धनगढी", "कैलाली", "dhangadhi"),
  C("महेन्द्रनगर", "कञ्चनपुर", "mahendranagar"),
  C("वीरेन्द्रनगर", "सुर्खेत", "birendranagar", "बीरेन्द्रनगर"),
  C("दमक", "झापा", "damak"),
  C("बिर्तामोड", "झापा", "birtamod"),
  C("भद्रपुर", "झापा", "bhadrapur"),
  C("घोराही", "दाङ", "ghorahi"),
  C("तुलसीपुर", "दाङ", "tulsipur"),
  C("दमौली", "तनहुँ", "damauli"),
  C("साँफेबगर", "अछाम", "sanfebagar"),
  C("दिपायल", "डोटी", "dipayal"),
  C("तानसेन", "पाल्पा", "tansen"),
  C("मंगलसेन", "अछाम", "mangalsen"),
  W("अमेरिका", 39, -98, "usa", "united states", "युएसए", "us", "america"),
  W("बेलायत", 54, -2, "uk", "united kingdom", "यूके", "युके", "england", "लन्डन", "london"),
  W("अस्ट्रेलिया", -25, 134, "australia", "अष्ट्रेलिया", "sydney", "melbourne"),
  W("क्यानडा", 56, -106, "canada", "क्यानाडा", "toronto"),
  W("जापान", 36, 138, "japan", "tokyo"),
  W("दक्षिण कोरिया", 36, 128, "korea", "south korea", "कोरिया"),
  W("संयुक्त अरब इमिरेट्स", 24, 54, "uae", "dubai", "दुबई", "abu dhabi"),
  W("कतार", 25.3, 51.2, "qatar", "doha"),
  W("साउदी अरब", 24, 45, "saudi", "saudi arabia", "साउदी"),
  W("कुवेत", 29.3, 47.7, "kuwait"),
  W("मलेसिया", 4, 102, "malaysia"),
  W("भारत", 21, 78, "india", "दिल्ली", "मुम्बई", "delhi", "mumbai"),
  W("जर्मनी", 51, 10, "germany"),
  W("फ्रान्स", 46, 2, "france"),
  W("इटली", 42.8, 12.5, "italy"),
  W("स्पेन", 40, -4, "spain"),
  W("पोर्चुगल", 39.5, -8, "portugal"),
  W("चीन", 35, 103, "china"),
  W("सिङ्गापुर", 1.35, 103.8, "singapore"),
  W("हङकङ", 22.3, 114.2, "hong kong", "hongkong"),
  W("बहराइन", 26, 50.5, "bahrain"),
  W("ओमान", 21, 57, "oman"),
  W("इजरायल", 31, 35, "israel"),
  W("न्युजिल्यान्ड", -41, 174, "new zealand"),
  W("डेनमार्क", 56, 10, "denmark"),
  W("स्वीडेन", 62, 15, "sweden"),
  W("नर्वे", 61, 9, "norway"),
  W("फिनल्यान्ड", 64, 26, "finland"),
  W("रूस", 60, 100, "russia"),
  W("बंगलादेश", 24, 90, "bangladesh"),
  W("थाइल्यान्ड", 15, 101, "thailand"),
  W("तुर्की", 39, 35, "turkey"),
  W("युक्रेन", 49, 32, "ukraine"),
  W("पोल्यान्ड", 52, 19, "poland"),
  W("माल्टा", 35.9, 14.4, "malta"),
  W("साइप्रस", 35, 33, "cyprus"),
  W("मालदिभ्स", 3.2, 73.2, "maldives"),
];

export const PLACE_BY_KEY: Record<string, Place> = Object.fromEntries(PLACES.map((p) => [p.key, p]));
// local levels (the official list) join the gazetteer as towns: one that is already listed above keeps its key (stored data stays valid) and gets its own point
const SUFFIX = /\s*(उपमहानगरपालिका|महानगरपालिका|नगरपालिका|गाउँपालिका)\s*$/;
{
  const foldKey = (x: string) => x.replace(/[ईऊ]/g, (c) => (c === "ई" ? "इ" : "उ")).replace(/ी/g, "ि").replace(/ू/g, "ु").replace(/[ंँ]/g, "").replace(/[शष]/g, "स").replace(/व/g, "ब").replace(/ण/g, "न").replace(/[ञनङ]्/g, "").replace(/\s+/g, " ").trim();
  const baseCount = new Map<string, number>();
  LOCAL_LEVELS.forEach(([n]) => { const b = foldKey(n.replace(SUFFIX, "")); baseCount.set(b, (baseCount.get(b) || 0) + 1); });
  LOCAL_LEVELS.forEach(([full, kind, dist, lat, lon]) => {
    const base = full.replace(SUFFIX, "").trim();
    const fb = foldKey(base);
    const ex = PLACES.find((q) => q.level === "city" && !q.local && q.parent === dist && foldKey(q.name) === fb);
    if (ex) { ex.local = true; ex.pt = { lat, lon }; ex.kind = kind; ex.alias.push(full); return; }
    const key = "नगर:" + base + ((baseCount.get(fb) || 0) > 1 ? ` (${dist})` : "");
    if (PLACES.some((q) => q.key === key)) return;
    // shown spelling is corrected; the key and the old spelling stay (22 saved rows use the old key, and it must stay searchable)
    const shown = SHOWN_AS[base] || base;
    PLACES.push({ key, name: shown, level: "city", parent: dist, lat: 0, lon: 0, alias: shown === base ? [base, full] : [shown, base, full], local: true, pt: { lat, lon }, kind });
  });
}
PLACES.forEach((q) => { PLACE_BY_KEY[q.key] = q; });
// a town takes the point of its district
PLACES.forEach((p) => { if (p.level === "city") { const d = PLACE_BY_KEY[p.parent!]; p.lat = d.lat; p.lon = d.lon; p.province = d.province; } });
/** the place shown on a map: a town shows as its district (never finer), a country as itself */
export const displayPlace = (p: Place): Place => (p.level === "city" ? PLACE_BY_KEY[p.parent!] : p);

/** words that mean "abroad" (not drawn on the map, counted apart) */
export const ABROAD = /(अमेरिका|युएसए|\busa\b|\bus\b|बेलायत|यु\.?के|\buk\b|जापान|अष्ट्रेलिया|अस्ट्रेलिया|क्यानडा|क्यानाडा|दुबई|कतार|मलेसिया|कोरिया|भारत|दिल्ली|मुम्बई|बेलायत|जर्मनी|युरोप|सिङ्गापुर|विदेश|abroad|australia|canada|japan|qatar|dubai|korea|india)/i;

/** spelling-fold: ई/इ, ी/ि, ू/ु, ँ/ं, श/ष/स, व/ब, ण/न and "न्ड/ं" nasals all compare equal, so काठमान्डौ = काठमाडौं and ईटहरी = इटहरी */
export const norm = (s: string) =>
  s.toLowerCase().replace(/[ंँ]/g, "").replace(/[ईऊ]/g, (c) => (c === "ई" ? "इ" : "उ")).replace(/ी/g, "ि").replace(/ू/g, "ु")
    .replace(/[शष]/g, "स").replace(/व/g, "ब").replace(/ण/g, "न").replace(/[ञनङ]्/g, "")
    .replace(/[.,;()\-–/।]/g, " ").replace(/\s+/g, " ").trim();
const ixOf = (all: Place[]) => all.flatMap((p) => p.alias.map((a) => [norm(a), p] as const)).sort((a, b) => b[0].length - a[0].length);
let INDEX = ixOf(PLACES);

export interface CustomPlace { id: string; name: string; parent: string; alias: string[] }
let CUSTOM: Place[] = [];
const rebuild = () => {
  INDEX = ixOf([...PLACES, ...CUSTOM]);
};
/** admin-added local places (village / tole under a district). They behave like built-in towns: matched by name, counted in their district. */
export function setCustomPlaces(list: CustomPlace[]) {
  CUSTOM.forEach((c) => delete PLACE_BY_KEY[c.key]);
  CUSTOM = list.filter((c) => PLACE_BY_KEY[c.parent]?.level === "district").map((c) => {
    const d = PLACE_BY_KEY[c.parent];
    return { key: "स्थान:" + c.name, name: c.name, level: "city" as const, province: d.province, parent: c.parent, lat: d.lat, lon: d.lon, alias: [c.name, ...c.alias] };
  });
  CUSTOM.forEach((c) => (PLACE_BY_KEY[c.key] = c));
  rebuild();
}

/** the first known place named in a free-text address, or "abroad", or null */
export function placeOf(text?: string | null): Place | "abroad" | null {
  const t = norm(text || "");
  if (!t) return null;
  const padded = ` ${t} `;
  const has = (a: string, p: Place) => (p.local ? padded.includes(` ${a} `) : t.includes(a));
  const hits = INDEX.filter(([a, p]) => a && has(a, p));
  // a town / local level beats a district: "इटहरी -४, सुनसरी" is इटहरी. A name that several towns share only counts when its district is also written.
  const towns = hits.filter(([, p]) => p.level === "city");
  const byAlias = new Map<string, Place[]>();
  towns.forEach(([a, p]) => (byAlias.get(a) || byAlias.set(a, []).get(a)!).push(p));
  for (const [, list] of byAlias) {
    const uniq = [...new Set(list)];
    if (uniq.length === 1) return uniq[0];
    const withDist = uniq.filter((p) => t.includes(norm(p.parent || "")));
    if (withDist.length === 1) return withDist[0];
  }
  const rest = hits.filter(([, p]) => p.level !== "city"); // an ambiguous town name is not guessed
  if (rest.length) return rest[0][1];
  return ABROAD.test(t) ? "abroad" : null;
}

/** One saved place of a person (table person_places). `key` is a gazetteer key; a row with only a `label` is a hand-written place not matched yet. */
export interface PRow { key: string | null; label: string | null; hidden: boolean; /** exact point (GPS / map pin) — only sent to the person, their stewards and admins */ lat?: number | null; lon?: number | null }
export type PlaceKind = "birth" | "residence" | "origin" | "permanent";
export type PersonPlaces = Record<string, Partial<Record<PlaceKind, PRow>>>;

type Resolved = { place: Place } | "abroad" | "unknown" | "hidden" | "empty";
/** the saved place if there is one, else the old free-text field matched by name */
function resolve(p: VPerson, kind: PlaceKind, pp: PersonPlaces | undefined): Resolved {
  const row = pp?.[p.id]?.[kind];
  if (row) {
    if (row.hidden) return "hidden";
    if (row.key && PLACE_BY_KEY[row.key]) return { place: PLACE_BY_KEY[row.key] };
    if (row.label?.trim()) {
      const r = placeOf(row.label);
      return r === "abroad" ? "abroad" : r ? { place: r } : "unknown";
    }
  }
  const t = kind === "birth" ? p.birth_place : kind === "residence" ? p.address : null;
  if (!t || !t.trim()) return "empty";
  const r = placeOf(t);
  return r === "abroad" ? "abroad" : r ? { place: r } : "unknown";
}

export interface PlaceStat {
  /** where people are, one point per district / country (a town counts in its district) */
  at: { place: Place; ids: string[] }[];
  abroad: string[];
  /** has text but no known place */
  unknown: string[];
  /** no place at all */
  empty: string[];
  /** chose not to be shown on the map */
  hidden: string[];
  /** the same people at the finest known place (a town or local place stays itself instead of counting in its district) */
  fine: { place: Place; ids: string[] }[];
}
const tally = (pool: VPerson[], kind: PlaceKind, pp?: PersonPlaces): PlaceStat => {
  const m = new Map<string, { place: Place; ids: string[] }>();
  const f = new Map<string, { place: Place; ids: string[] }>();
  const out: PlaceStat = { at: [], abroad: [], unknown: [], empty: [], hidden: [], fine: [] };
  pool.forEach((p) => {
    const r = resolve(p, kind, pp);
    if (r === "empty") return void out.empty.push(p.id);
    if (r === "hidden") return void out.hidden.push(p.id);
    if (r === "abroad") return void out.abroad.push(p.id);
    if (r === "unknown") return void out.unknown.push(p.id);
    (f.get(r.place.key) || f.set(r.place.key, { place: r.place, ids: [] }).get(r.place.key)!).ids.push(p.id);
    const d = displayPlace(r.place);
    (m.get(d.key) || m.set(d.key, { place: d, ids: [] }).get(d.key)!).ids.push(p.id);
  });
  out.at = [...m.values()].sort((a, b) => b.ids.length - a.ids.length);
  out.fine = [...f.values()].sort((a, b) => b.ids.length - a.ids.length);
  return out;
};
/** where people were born, and where they live now (living people only for "now") */
export const birthPlaces = (pool: VPerson[], pp?: PersonPlaces) => tally(pool, "birth", pp);
export const livingPlaces = (pool: VPerson[], pp?: PersonPlaces) => tally(pool.filter((p) => p.is_living !== false), "residence", pp);
export const permanentPlaces = (pool: VPerson[], pp?: PersonPlaces) => tally(pool.filter((p) => p.is_living !== false), "permanent", pp);
export const originPlaces = (pool: VPerson[], pp?: PersonPlaces) => tally(pool, "origin", pp);

/** people whose birthplace and present place are both known and differ: "अछाम → काठमाडौं" */
export function moves(pool: VPerson[], pp?: PersonPlaces): { from: string; to: string; ids: string[] }[] {
  const m = new Map<string, { from: string; to: string; ids: string[] }>();
  const nm = (r: Resolved) => (r === "abroad" ? "विदेश" : typeof r === "object" ? displayPlace(r.place).name : null);
  pool.filter((p) => p.is_living !== false).forEach((p) => {
    const an = nm(resolve(p, "birth", pp));
    const bn = nm(resolve(p, "residence", pp));
    if (!an || !bn || an === bn) return;
    const k = an + ">" + bn;
    (m.get(k) || m.set(k, { from: an, to: bn, ids: [] }).get(k)!).ids.push(p.id);
  });
  return [...m.values()].sort((a, b) => b.ids.length - a.ids.length);
}

/** search the gazetteer by name (Nepali or English, any alias); districts and countries first, then towns */
export function searchPlaces(q: string, limit = 8): Place[] {
  const t = norm(q);
  if (!t) return [];
  const rank = (p: Place) => {
    const hits = p.alias.map(norm);
    const best = hits.some((a) => a === t) ? 0 : hits.some((a) => a.startsWith(t)) ? 1 : hits.some((a) => a.includes(t)) ? 2 : 9;
    return best * 3 + (p.level === "city" ? 1 : p.level === "country" ? 0 : 0);
  };
  return [...PLACES, ...CUSTOM].map((p) => [p, rank(p)] as const).filter(([, r]) => r < 9 * 3).sort((a, b) => a[1] - b[1]).slice(0, limit).map(([p]) => p);
}

/** the places nearest to a tapped point on the map (districts only), nearest first */
export function nearestDistricts(lat: number, lon: number, n = 3): Place[] {
  const k = Math.cos((28.5 * Math.PI) / 180);
  return PLACES.filter((p) => p.level === "district")
    .map((p) => [p, Math.hypot(p.lat - lat, (p.lon - lon) * k)] as const)
    .sort((a, b) => a[1] - b[1]).slice(0, n).map(([p]) => p);
}



/** one stay from the residence history (years are BS). The current place has `cur` and no `to`. */
export interface HistRow { id: string; p: string; k: PlaceKind; key: string | null; label: string | null; from: number | null; to: number | null; cur: boolean }
export interface PlaceMove { id: string; year: number; from: string; to: string }
const stayName = (r: HistRow): string | null => {
  const pl = r.key ? PLACE_BY_KEY[r.key] : (() => { const x = placeOf(r.label); return x && x !== "abroad" ? x : null; })();
  return pl ? displayPlace(pl).name : null;
};
/** Moves implied by the residence history: two consecutive stays at different districts / countries. The year is when the next stay began
 *  (or when the previous ended). Stays without any year cannot be dated, so they give no move. A person's current place counts as the last stay. */
export function historyMoves(rows: HistRow[], pp: PersonPlaces | undefined, pool: VPerson[]): PlaceMove[] {
  const live = new Set(pool.map((p) => p.id));
  const by = new Map<string, HistRow[]>();
  rows.filter((r) => r.k === "residence" && live.has(r.p)).forEach((r) => (by.get(r.p) || by.set(r.p, []).get(r.p)!).push(r));
  const out: PlaceMove[] = [];
  by.forEach((list, id) => {
    const sorted = [...list].sort((a, b) => (a.from ?? a.to ?? 0) - (b.from ?? b.to ?? 0));
    for (let i = 1; i < sorted.length; i++) {
      const a = stayName(sorted[i - 1]), b = stayName(sorted[i]);
      const yr = sorted[i].from ?? sorted[i - 1].to;
      if (a && b && a !== b && yr) out.push({ id, year: yr, from: a, to: b });
    }
  });
  void pp;
  return out;
}
/** countries where people live (for the world map) — from the same tally */
export const worldSpots = (st: PlaceStat) => st.at.filter((s) => s.place.level === "country");
export const nepalSpots = (st: PlaceStat) => st.at.filter((s) => s.place.level !== "country");

export interface Arc { from: Place; to: Place; ids: string[] }
/** birthplace → present place, one arc per pair of districts / countries (people still living; needs both places known and different) */
export function moveArcs(pool: VPerson[], pp?: PersonPlaces): Arc[] {
  const m = new Map<string, Arc>();
  pool.filter((p) => p.is_living !== false).forEach((p) => {
    const a = resolve(p, "birth", pp), b = resolve(p, "residence", pp);
    if (typeof a !== "object" || typeof b !== "object") return;
    const f = displayPlace(a.place), t = displayPlace(b.place);
    if (f.key === t.key) return;
    const k = f.key + ">" + t.key;
    (m.get(k) || m.set(k, { from: f, to: t, ids: [] }).get(k)!).ids.push(p.id);
  });
  return [...m.values()].sort((x, y) => y.ids.length - x.ids.length);
}

/** मूलथलो — an ancestral place, in route order */
export interface Heritage { id: string; seq: number; name: string; key: string | null; lat: number | null; lon: number | null; era: string | null; note: string | null; /** the place this one came from; null = the previous place in order */ parent?: string | null }
/** where it is on the map: the gazetteer place if it has one, otherwise its own coordinates */
export function heritagePoint(h: Heritage): { lat: number; lon: number } | null {
  const pl = h.key ? PLACE_BY_KEY[h.key] : undefined;
  if (pl) return { lat: pl.lat, lon: pl.lon };
  return h.lat != null && h.lon != null ? { lat: h.lat, lon: h.lon } : null;
}
export const inNepal = (pt: { lat: number; lon: number }) => pt.lat > 26.3 && pt.lat < 30.5 && pt.lon > 80 && pt.lon < 88.3;

/** The route as a tree: each place comes from its chosen parent, or (when none is chosen) from the previous place in order. The first place has no parent.
 *  One place with many children is a fan-out (e.g. सिन्धुली → धनकुटा, तेह्रथुम, तराई), not a chain. */
export function heritageEdges(items: Heritage[]): { from: Heritage; to: Heritage }[] {
  const by = new Map(items.map((h) => [h.id, h]));
  const out: { from: Heritage; to: Heritage }[] = [];
  items.forEach((h, i) => {
    const par = (h.parent && h.parent !== h.id ? by.get(h.parent) : undefined) ?? (i > 0 ? items[i - 1] : undefined);
    if (par) out.push({ from: par, to: h });
  });
  return out;
}

/** One row of a person's route as the server gives it (get_person_route). */
export interface RouteRow { k: PlaceKind; key: string | null; label: string | null; from: number | null; to: number | null; cur: boolean; lat: number | null; lon: number | null }
const rowName = (r: RouteRow): string => {
  const pl = r.key ? PLACE_BY_KEY[r.key] : undefined;
  if (pl) return pl.name;
  return (r.label || "").split(",").map((x) => x.trim()).filter(Boolean).pop() || "?";
};
/** Birth → past stays → current home as a chain of route points (a repeat of the same place in a row is dropped). The exact GPS point is
 *  used when the viewer is allowed to have it; otherwise the gazetteer place. Years go in `era`. */
export function personRoute(rows: RouteRow[]): Heritage[] {
  const birth = rows.filter((r) => r.k === "birth");
  const past = rows.filter((r) => r.k === "residence" && !r.cur).sort((a, b) => (a.to ?? 0) - (b.to ?? 0));
  const home = rows.filter((r) => (r.k === "permanent" || r.k === "residence") && r.cur);
  // the permanent home is the end of the journey; a different current (temporary) place comes last
  const perm = home.filter((r) => r.k === "permanent"), cur = home.filter((r) => r.k === "residence");
  const chain = [...birth, ...past, ...perm, ...cur];
  const out: Heritage[] = [];
  chain.forEach((r) => {
    const g0 = r.key ? null : placeOf(r.label || rowName(r));
    const k0 = r.key ?? (g0 && g0 !== "abroad" ? g0.key : null);
    const nm = k0 && PLACE_BY_KEY[k0] ? PLACE_BY_KEY[k0].name : rowName(r);
    const last = out[out.length - 1];
    if (last && last.name === nm) return;
    const years = r.k === "birth" ? null : r.cur ? (r.from ? `${r.from} देखि` : "हाल") : r.from || r.to ? `${r.from ?? "?"} – ${r.to ?? "?"}` : null;
    const gps = r.lat != null && r.lon != null;
    const key = k0;
    out.push({ id: `r${out.length}`, seq: out.length, name: nm, key: gps ? null : key, lat: gps ? r.lat : null, lon: gps ? r.lon : null, era: years, note: r.k === "birth" ? "जन्मस्थान" : r.k === "permanent" ? "स्थायी ठेगाना" : r.cur ? "हालको ठेगाना" : null, parent: null });
  });
  return out;
}

/** The ancestral route in one line: "भारत → सिन्धुली → (धनकुटा · तेह्रथुम · सुनसरी)" — a branch is written inside brackets. */
export function heritageSummary(items: Heritage[]): string {
  if (!items.length) return "";
  const edges = heritageEdges(items);
  const kids = new Map<string, Heritage[]>();
  const hasParent = new Set<string>();
  edges.forEach((e) => { kids.set(e.from.id, [...(kids.get(e.from.id) || []), e.to]); hasParent.add(e.to.id); });
  const seen = new Set<string>();
  const fmt = (h: Heritage): string => {
    if (seen.has(h.id)) return h.name;
    seen.add(h.id);
    const k = kids.get(h.id) || [];
    return k.length === 0 ? h.name : k.length === 1 ? `${h.name} → ${fmt(k[0])}` : `${h.name} → (${k.map(fmt).join(" · ")})`;
  };
  return items.filter((h) => !hasParent.has(h.id)).map(fmt).join("  |  ");
}
