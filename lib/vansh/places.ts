// Place names → a rough point on a schematic map of Nepal. Hand-made list: the points are approximate (a town centre, or the
// district's middle), good for "where do we live / come from" bubbles, not for navigation. Free-text addresses are matched by name.
import type { VPerson } from "./types";

export interface Place { name: string; lat: number; lon: number; alias: string[] }
const P = (name: string, lat: number, lon: number, ...alias: string[]): Place => ({ name, lat, lon, alias: [name, ...alias] });

export const PLACES: Place[] = [
  P("अछाम", 29.05, 81.25, "साँफेबगर", "मंगलसेन", "achham", "बारला"),
  P("डोटी", 29.25, 80.98, "दिपायल", "doti"), P("बाजुरा", 29.5, 81.3, "bajura"), P("बझाङ", 29.55, 81.2, "bajhang"),
  P("डडेलधुरा", 29.3, 80.58, "dadeldhura"), P("बैतडी", 29.5, 80.5, "baitadi"), P("दार्चुला", 29.85, 80.55, "darchula"),
  P("कैलाली", 28.7, 80.95, "धनगढी", "dhangadhi", "kailali"), P("कञ्चनपुर", 28.96, 80.18, "महेन्द्रनगर", "कंचनपुर", "kanchanpur"),
  P("सुर्खेत", 28.6, 81.63, "बीरेन्द्रनगर", "वीरेन्द्रनगर", "surkhet"), P("दैलेख", 28.84, 81.71, "dailekh"), P("जुम्ला", 29.27, 82.18, "jumla"),
  P("बाँके", 28.05, 81.62, "नेपालगञ्ज", "नेपालगंज", "banke"), P("बर्दिया", 28.3, 81.35, "गुलरिया", "bardiya"),
  P("दाङ", 28.1, 82.3, "घोराही", "तुलसीपुर", "dang"), P("रोल्पा", 28.4, 82.6, "rolpa"), P("प्युठान", 28.1, 82.85, "pyuthan"),
  P("रुकुम", 28.6, 82.5, "rukum"), P("सल्यान", 28.38, 82.17, "salyan"),
  P("पाल्पा", 27.87, 83.55, "तानसेन", "palpa"), P("गुल्मी", 28.08, 83.28, "gulmi"), P("अर्घाखाँची", 27.95, 83.1, "arghakhanchi"),
  P("रुपन्देही", 27.5, 83.45, "भैरहवा", "बुटवल", "siddharthanagar", "butwal", "bhairahawa", "rupandehi"),
  P("कपिलवस्तु", 27.55, 83.05, "तौलिहवा", "kapilvastu"), P("नवलपरासी", 27.55, 83.65, "परासी", "parasi"),
  P("पोखरा", 28.21, 83.99, "कास्की", "pokhara", "kaski"), P("स्याङ्जा", 28.1, 83.87, "स्याङजा", "syangja"), P("तनहुँ", 27.97, 84.27, "दमौली", "tanahun", "tanahu"),
  P("लमजुङ", 28.28, 84.35, "lamjung"), P("गोरखा", 28.0, 84.63, "gorkha"), P("पर्वत", 28.3, 83.7, "parbat"), P("म्याग्दी", 28.35, 83.5, "myagdi"), P("बागलुङ", 28.27, 83.6, "baglung"),
  P("मुस्ताङ", 28.9, 83.9, "mustang"), P("चितवन", 27.68, 84.43, "भरतपुर", "chitwan", "bharatpur"), P("नवलपुर", 27.65, 84.1, "गैँडाकोट", "nawalpur"),
  P("धादिङ", 27.9, 84.9, "dhading"), P("नुवाकोट", 27.9, 85.17, "बिदुर", "nuwakot"), P("रसुवा", 28.1, 85.3, "rasuwa"),
  P("काठमाडौं", 27.71, 85.32, "काठमाडौँ", "काठमाण्डौ", "kathmandu", "ktm"), P("ललितपुर", 27.67, 85.32, "पाटन", "lalitpur"), P("भक्तपुर", 27.67, 85.43, "bhaktapur"),
  P("काभ्रे", 27.62, 85.55, "धुलिखेल", "बनेपा", "kavre", "kavrepalanchok"), P("सिन्धुपाल्चोक", 27.9, 85.7, "सिन्धुपाल्चोक", "sindhupalchok"),
  P("मकवानपुर", 27.43, 85.03, "हेटौँडा", "हेटौडा", "makwanpur", "hetauda"), P("सिन्धुली", 27.25, 85.97, "sindhuli"), P("रामेछाप", 27.33, 86.08, "ramechhap"), P("दोलखा", 27.67, 86.17, "dolakha"),
  P("पर्सा", 27.01, 84.87, "वीरगञ्ज", "बीरगंज", "birgunj", "parsa"), P("बारा", 27.0, 85.0, "कलैया", "bara"), P("रौतहट", 26.9, 85.3, "गौर", "rautahat"),
  P("सर्लाही", 27.0, 85.55, "मलङ्गवा", "sarlahi"), P("महोत्तरी", 26.85, 85.8, "जलेश्वर", "mahottari"), P("धनुषा", 26.82, 86.0, "जनकपुर", "janakpur", "dhanusha"),
  P("सिराहा", 26.65, 86.2, "siraha"), P("सप्तरी", 26.6, 86.75, "राजविराज", "saptari", "rajbiraj"),
  P("उदयपुर", 26.93, 86.7, "गाईघाट", "udayapur"), P("ओखलढुङ्गा", 27.3, 86.5, "ओखलढुंगा", "okhaldhunga"), P("खोटाङ", 27.0, 86.85, "khotang"), P("सोलुखुम्बु", 27.7, 86.7, "solukhumbu"),
  P("भोजपुर", 27.17, 87.05, "bhojpur"), P("धनकुटा", 26.98, 87.35, "dhankuta"), P("तेह्रथुम", 27.12, 87.55, "terhathum"), P("सङ्खुवासभा", 27.4, 87.2, "खाँदबारी", "sankhuwasabha"),
  P("धरान", 26.81, 87.28, "dharan"), P("इटहरी", 26.66, 87.28, "itahari", "सुनसरी", "sunsari"), P("विराटनगर", 26.45, 87.28, "बिराटनगर", "biratnagar"), P("मोरङ", 26.6, 87.5, "morang", "उर्लाबारी"),
  P("झापा", 26.6, 87.9, "दमक", "भद्रपुर", "बिर्तामोड", "jhapa", "damak", "birtamod"), P("इलाम", 26.9, 87.93, "ilam"), P("पाँचथर", 27.13, 87.8, "panchthar"), P("ताप्लेजुङ", 27.35, 87.67, "taplejung"),
];

/** words that mean "abroad" (not drawn on the map, counted apart) */
export const ABROAD = /(अमेरिका|युएसए|\busa\b|\bus\b|बेलायत|यु\.?के|\buk\b|जापान|अष्ट्रेलिया|अस्ट्रेलिया|क्यानडा|क्यानाडा|दुबई|कतार|मलेसिया|कोरिया|भारत|दिल्ली|मुम्बई|बेलायत|जर्मनी|युरोप|सिङ्गापुर|विदेश|abroad|australia|canada|japan|qatar|dubai|korea|india)/i;

const norm = (s: string) => s.toLowerCase().replace(/[.,;()\-–/]/g, " ").replace(/\s+/g, " ").trim();
const INDEX = PLACES.flatMap((p) => p.alias.map((a) => [norm(a), p] as const)).sort((a, b) => b[0].length - a[0].length);

/** the first known place named in a free-text address, or "abroad", or null */
export function placeOf(text?: string | null): Place | "abroad" | null {
  const t = norm(text || "");
  if (!t) return null;
  const hit = INDEX.find(([a]) => t.includes(a));
  if (hit) return hit[1];
  return ABROAD.test(t) ? "abroad" : null;
}

export interface PlaceStat {
  /** place name → ids */
  at: { place: Place; ids: string[] }[];
  abroad: string[];
  /** has text but no known place */
  unknown: string[];
  /** no text at all */
  empty: string[];
}
const tally = (pool: VPerson[], text: (p: VPerson) => string | null | undefined): PlaceStat => {
  const m = new Map<string, { place: Place; ids: string[] }>();
  const out: PlaceStat = { at: [], abroad: [], unknown: [], empty: [] };
  pool.forEach((p) => {
    const t = text(p);
    if (!t || !t.trim()) return void out.empty.push(p.id);
    const r = placeOf(t);
    if (r === "abroad") return void out.abroad.push(p.id);
    if (!r) return void out.unknown.push(p.id);
    (m.get(r.name) || m.set(r.name, { place: r, ids: [] }).get(r.name)!).ids.push(p.id);
  });
  out.at = [...m.values()].sort((a, b) => b.ids.length - a.ids.length);
  return out;
};
/** where people were born, and where they live now (living people only for "now") */
export const birthPlaces = (pool: VPerson[]) => tally(pool, (p) => p.birth_place);
export const livingPlaces = (pool: VPerson[]) => tally(pool.filter((p) => p.is_living !== false), (p) => p.address);

/** people whose birthplace and present place are both known and differ: "अछाम → काठमाडौं" */
export function moves(pool: VPerson[]): { from: string; to: string; ids: string[] }[] {
  const m = new Map<string, { from: string; to: string; ids: string[] }>();
  pool.filter((p) => p.is_living !== false).forEach((p) => {
    const a = placeOf(p.birth_place);
    const b = placeOf(p.address);
    const an = a === "abroad" ? "विदेश" : a?.name;
    const bn = b === "abroad" ? "विदेश" : b?.name;
    if (!an || !bn || an === bn) return;
    const k = an + ">" + bn;
    (m.get(k) || m.set(k, { from: an, to: bn, ids: [] }).get(k)!).ids.push(p.id);
  });
  return [...m.values()].sort((a, b) => b.ids.length - a.ids.length);
}

/** schematic outline of Nepal, [lon, lat] points, west → north → east → south (approximate) */
export const NEPAL_OUTLINE: [number, number][] = [
  [80.06, 28.83], [80.2, 29.2], [80.1, 29.75], [80.35, 30.2], [80.9, 30.15], [81.3, 30.2], [81.8, 30.38], [82.2, 30.1], [82.7, 29.8], [83.1, 29.5], [83.6, 29.25], [84.1, 29.3], [84.2, 28.85],
  [84.9, 28.55], [85.2, 28.3], [85.75, 28.25], [86.3, 27.95], [86.95, 28.1], [87.5, 27.85], [88.15, 27.9], [88.05, 27.4], [88.0, 26.95], [88.15, 26.45], [87.5, 26.4], [86.7, 26.45], [86.0, 26.62],
  [85.2, 26.75], [84.65, 27.05], [84.0, 27.4], [83.4, 27.45], [82.8, 27.5], [82.1, 27.85], [81.45, 28.2], [81.0, 28.45], [80.55, 28.6],
];
