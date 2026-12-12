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

/** Nepal's border, [lon, lat] points — Natural Earth 1:50m (public domain), via the `world-atlas` data set, rounded to 2 decimals */
export const NEPAL_OUTLINE: [number, number][] = [[88.11,27.87],[88.15,27.84],[88.16,27.8],[88.15,27.75],[88.11,27.64],[88.07,27.57],[88.02,27.41],[87.98,27.13],[87.99,27.09],[88.11,26.93],[88.16,26.81],[88.16,26.72],[88.11,26.59],[88.06,26.43],[88.03,26.39],[87.99,26.38],[87.85,26.44],[87.75,26.43],[87.63,26.4],[87.51,26.41],[87.41,26.42],[87.29,26.36],[87.17,26.39],[87.09,26.43],[87.04,26.54],[87.01,26.56],[86.76,26.44],[86.7,26.43],[86.54,26.5],[86.41,26.56],[86.37,26.57],[86.24,26.6],[86.13,26.61],[86.01,26.65],[85.86,26.6],[85.79,26.6],[85.74,26.64],[85.71,26.71],[85.7,26.78],[85.65,26.83],[85.57,26.84],[85.46,26.8],[85.29,26.74],[85.24,26.75],[85.19,26.77],[85.18,26.78],[85.15,26.85],[85.12,26.86],[85.09,26.86],[85.02,26.88],[84.94,26.93],[84.69,27.04],[84.65,27.09],[84.65,27.2],[84.64,27.25],[84.61,27.3],[84.48,27.35],[84.23,27.43],[84.09,27.49],[84.02,27.46],[83.9,27.43],[83.83,27.38],[83.75,27.4],[83.55,27.46],[83.45,27.47],[83.38,27.45],[83.37,27.41],[83.29,27.37],[83.21,27.4],[83.07,27.45],[82.93,27.47],[82.73,27.52],[82.71,27.6],[82.68,27.67],[82.63,27.69],[82.45,27.67],[82.29,27.76],[82.11,27.87],[82.04,27.9],[81.99,27.91],[81.95,27.9],[81.9,27.87],[81.85,27.87],[81.76,27.91],[81.64,27.98],[81.49,28.06],[81.31,28.18],[81.24,28.24],[81.21,28.29],[81.17,28.34],[81.02,28.41],[80.89,28.47],[80.75,28.54],[80.73,28.55],[80.67,28.6],[80.59,28.65],[80.52,28.67],[80.5,28.64],[80.48,28.6],[80.42,28.61],[80.33,28.67],[80.23,28.72],[80.15,28.78],[80.07,28.83],[80.05,28.87],[80.08,28.99],[80.13,29.1],[80.17,29.12],[80.23,29.19],[80.26,29.32],[80.25,29.42],[80.32,29.57],[80.4,29.73],[80.55,29.9],[80.61,29.96],[80.69,29.99],[80.82,30.12],[80.85,30.14],[80.91,30.17],[80.97,30.18],[81.01,30.16],[81.06,30.1],[81.11,30.04],[81.18,30.04],[81.25,30.09],[81.42,30.34],[81.64,30.39],[81.86,30.36],[82.04,30.33],[82.1,30.25],[82.14,30.16],[82.16,30.12],[82.22,30.06],[82.49,29.94],[82.64,29.83],[82.85,29.68],[83.02,29.62],[83.16,29.61],[83.23,29.55],[83.35,29.44],[83.46,29.31],[83.58,29.18],[83.67,29.19],[83.79,29.23],[83.94,29.28],[84.02,29.25],[84.1,29.22],[84.13,29.16],[84.17,29.04],[84.23,28.91],[84.31,28.87],[84.41,28.8],[84.47,28.75],[84.65,28.66],[84.68,28.62],[84.71,28.6],[84.76,28.58],[84.8,28.56],[84.85,28.55],[85.07,28.61],[85.12,28.6],[85.16,28.59],[85.16,28.57],[85.12,28.48],[85.09,28.37],[85.12,28.32],[85.21,28.29],[85.41,28.28],[85.68,28.28],[85.76,28.22],[85.84,28.14],[85.92,27.99],[85.95,27.93],[86,27.91],[86.06,27.93],[86.08,28],[86.08,28.08],[86.14,28.12],[86.18,28.09],[86.22,28.02],[86.33,27.96],[86.41,27.93],[86.49,27.94],[86.52,27.96],[86.55,28.09],[86.62,28.1],[86.69,28.09],[86.72,28.07],[86.75,28.02],[86.84,28],[86.94,27.97],[87.02,27.93],[87.14,27.84],[87.29,27.82],[87.46,27.82],[87.55,27.82],[87.62,27.81],[87.68,27.82],[87.86,27.89],[87.93,27.89],[88.02,27.88],[88.11,27.87]];
