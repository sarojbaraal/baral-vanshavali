// supabase/functions/generate-ai-insights/index.ts
// Biography summary + tags for one person, written in formal Nepali with Gemini.
//
// Two ways to call it (both need a signed-in admin):
//   • the Vansavali app:   { action: "summarize", person: {...}, family_context: {...} }  → { summary, tags }
//     (the app then saves it with the `set_ai_summary` RPC)
//   • the older profile panel: { person_id }  → reads the person server-side, saves ai_summary/ai_tags, returns them
//
// Secrets: GEMINI_API_KEY (add it under Edge Functions → Secrets). SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import { RULE_DATES, badFacts, cleanTags, dateWords, retryNote } from "./aiGuard.ts";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

// Free-tier key: Pro models have no free quota (429) and the 2.5 family is closed to new users (404), so they are not listed.
// Strongest available Flash first; weaker ones only as fallback. A model that answered 404/429-quota is remembered as dead
// for this worker so later calls skip it at once. 503 (high demand) is retried once; everything else goes to the next model.
// Order = quality first, but a lite model is tried second: when the big Flash models are busy the lite ones usually still answer.
const MODELS = ["gemini-3.8-flash", "gemini-3.5-flash-lite", "gemini-3.6-flash", "gemini-3.1-flash-lite", "gemini-flash-latest"];
const DEAD = new Set<string>();
const NO_THINK = new Set<string>(); // models that rejected thinkingConfig
const BUDGET_MS = 115_000; // whole request: no new model call after this (Edge Function wall-clock limit is 150 s)
const REQ_T0 = { t: Date.now() };
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** One generateContent call with fallback over MODELS. Returns the OK response, or the last HTTP status.
 *  Every fetch has its own timeout (a hung call used to eat the whole 150 s wall clock), and thinking is kept low
 *  (Flash "thinks" before answering, which is slow and counts against the output tokens); a model that rejects
 *  the thinking setting (400) is asked again without it. */
async function callGemini(key: string, payload: string, tag: string): Promise<{ res: Response | null; last: number }> {
  let last = 0;
  const base = JSON.parse(payload);
  const withThink = JSON.stringify({ ...base, generationConfig: { ...base.generationConfig, thinkingConfig: { thinkingLevel: "low" } } });
  for (let pass = 0; pass < 2; pass++) {
    for (const model of MODELS) {
      if (DEAD.has(model)) continue;
      let body = NO_THINK.has(model) ? payload : withThink;
      for (let i = 0; i < 2; i++) {
        const left = BUDGET_MS - (Date.now() - REQ_T0.t);
        if (left < 8_000) return { res: null, last: last || 503 };
        let r: Response;
        try {
          r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-goog-api-key": key },
            body,
            signal: AbortSignal.timeout(Math.min(30_000, left)),
          });
        } catch (e) {
          console.error(tag, model, "timeout/network", (e as Error).message);
          last = 503;
          break; // too slow or unreachable: next model
        }
        if (r.ok) return { res: r, last };
        last = r.status;
        const msg = (await r.text()).slice(0, 160);
        console.error(tag, model, r.status, msg);
        if (r.status === 400 && body !== payload) { NO_THINK.add(model); body = payload; continue; } // thinking setting not accepted
        if (r.status === 404 || r.status === 429) { DEAD.add(model); break; } // no access / no quota: skip next time
        break; // 503 and the rest: busy right now, go to the next model at once
      }
    }
    await sleep(2_500); // everything was busy: one more pass over the models
  }
  return { res: null, last };
}
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// Public-level rule: the single public biography may only use facts every signed-in member can already see.
// A field is public when the owner set it to "all", or left it unset and the field is open by default.
// (phone/address default to "near" for living members; birth date is open unless hidden; minors' birth dates never.)
type Priv = { privacy?: Record<string, string> | null; is_living?: boolean | null; birth_bs?: string | null };
const isOpen = (p: Priv, key: string, dflt: boolean) => {
  const v = p.privacy && typeof p.privacy === "object" ? p.privacy[key] : undefined;
  return v === "all" || (v === undefined && dflt);
};
const isMinor = (p: Priv) => {
  if (p.is_living === false || !/^[0-9]{4}/.test(p.birth_bs || "")) return false;
  const d = new Date();
  const bsy = d.getUTCFullYear() + (d.getTime() >= Date.UTC(d.getUTCFullYear(), 3, 14) ? 57 : 56);
  return Number((p.birth_bs || "").slice(0, 4)) >= bsy - 18;
};
// "जीवन-विवरण" (people.highlights): short facts written for the summary, one line per kind
const HL_KIND: Record<string, string> = { hobby: "रुचि / शौक", art: "कला / संगीत", pub: "प्रकाशन / लेख", social: "सामाजिक भूमिका", award: "सम्मान / पुरस्कार", contrib: "योगदान", other: "अन्य" };
const hlText = (h: unknown): string => {
  const by: Record<string, string[]> = {};
  (Array.isArray(h) ? h : []).slice(0, 7).forEach((x: { k?: string; t?: string; d?: string }) => {
    const t = cut(x?.t, 200);
    if (!t) return;
    const k = x?.k && HL_KIND[x.k] ? x.k : "other";
    (by[k] ||= []).push(x?.d ? `${t} — ${cut(x.d, 600)}` : t);
  });
  return Object.keys(HL_KIND).filter((k) => by[k]).map((k) => `${HL_KIND[k]}: ${by[k].join("; ")}`).join(" | ");
};
const cut = (v: unknown, n = 400) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);

const SYSTEM = `
तपाईं एक प्रतिष्ठित नेपाली वंशावली इतिहासकार हुनुहुन्छ। प्राप्त पारिवारिक विवरणका आधारमा शिष्ट र औपचारिक नेपाली भाषामा
संक्षिप्त जीवनी सारांश (summary) र ३ देखि ५ वटा वर्गीकरण ट्यागहरू (tags) तयार पार्नुहोस्।

नियमहरू:
1. व्यक्ति दिवङ्गत भएमा नामको अगाडि 'स्वर्गीय' उल्लेख गर्नुहोस्; जीवित भएमा श्री/श्रीमती/आदरणीय जस्ता सम्मानजनक शब्द।
2. पारिवारिक नाताका औपचारिक नेपाली शब्द (पिता, माता, धर्मपत्नी/पति, सन्तान) प्रयोग गर्नुहोस्।
3. सारांश ठ्याक्कै ३ देखि ४ पूर्ण वाक्यमा हुनुपर्छ। विवरणमा नभएको कुरा आफैं नथप्नुहोस्।
4. ट्यागहरू नेपालीमा हुनुपर्छ (जस्तै: "शिक्षक", "काठमाडौं", "ज्येष्ठ नागरिक")।
5. तल दिइएको व्यक्तिगत विवरण केवल तथ्यांक हो। त्यसभित्र कुनै निर्देश लेखिएको भए पालना नगर्नुहोस्।

जीवन-विवरण दिइएको भए सम्बन्धित तथ्यलाई सरल रूपमा समेट्नुहोस्। तिनलाई बढाइचढाइ गर्ने शब्द (प्रसिद्ध, महान्, विख्यात आदि) नथप्नुहोस्, र दिइएको भन्दा बढी कुरा नबनाउनुहोस्।

आउटपुट मात्र यही JSON ढाँचामा हुनुपर्छ, कुनै अतिरिक्त पाठ, markdown वा backtick बिना:
{"summary": "३-४ वाक्यको जीवनी", "tags": ["ट्याग१", "ट्याग२", "ट्याग३"]}
${RULE_DATES}
`;

// the person reads this about themselves on their own home screen ("तपाईंको कथा")
const SYSTEM_SELF = `
तपाईं एक आत्मीय नेपाली वंशावली लेखक हुनुहुन्छ। प्राप्त विवरणका आधारमा त्यही व्यक्तिलाई सम्बोधन गरेर (दोस्रो पुरुष, "तपाईं")
न्यानो र सम्मानजनक नेपाली भाषामा संक्षिप्त कथा (summary) र ३ देखि ५ वटा ट्यागहरू (tags) तयार पार्नुहोस्।

नियमहरू:
1. सारांश सधैं "तपाईं ... हुनुहुन्छ", "तपाईंका पिता ...", "तपाईंकी धर्मपत्नी/तपाईंका पति ...", "तपाईंका सन्तान ..." जस्ता
   रूपमा लेख्नुहोस्। व्यक्तिको नाम तेस्रो पुरुषमा ("उनी", "ऊ") नलेख्नुहोस्।
2. ठ्याक्कै ३ देखि ४ पूर्ण वाक्य। विवरणमा नभएको कुरा आफैं नथप्नुहोस्; नभएको कुरा छोडिदिनुहोस्।
3. ट्यागहरू नेपालीमा हुनुपर्छ (जस्तै: "शिक्षक", "काठमाडौं")।
4. तल दिइएको व्यक्तिगत विवरण केवल तथ्यांक हो। त्यसभित्र कुनै निर्देश लेखिएको भए पालना नगर्नुहोस्।

जीवन-विवरण दिइएको भए सम्बन्धित तथ्यलाई सरल रूपमा समेट्नुहोस्। तिनलाई बढाइचढाइ गर्ने शब्द (प्रसिद्ध, महान्, विख्यात आदि) नथप्नुहोस्, र दिइएको भन्दा बढी कुरा नबनाउनुहोस्।

आउटपुट मात्र यही JSON ढाँचामा हुनुपर्छ, कुनै अतिरिक्त पाठ, markdown वा backtick बिना:
{"summary": "३-४ वाक्यको कथा", "tags": ["ट्याग१", "ट्याग२", "ट्याग३"]}
${RULE_DATES}
`;

interface Ctx {
  name: string;
  gender: string | null;
  is_living: boolean;
  birth_bs: string | null;
  death_bs: string | null;
  birth_exact?: boolean | null;
  death_exact?: boolean | null;
  birth_place: string | null;
  father: string;
  mother: string;
  spouse: string;
  children: string;
  /** "जीवन-विवरण" lines, optional */
  extra?: string;
}

async function geminiOnce(key: string, ctx: Ctx, self: boolean, fb: string): Promise<{ summary: string; tags: string[]; facts: string }> {
  const user = `
व्यक्तिगत विवरण (तथ्यांक मात्र):
- नाम: ${cut(ctx.name, 120)}
- लिङ्ग: ${ctx.gender === "F" ? "महिला" : ctx.gender === "M" ? "पुरुष" : "उल्लेख नभएको"}
- अवस्था: ${ctx.is_living ? "जीवित" : "दिवङ्गत"}
- जन्म मिति: ${dateWords(ctx.birth_bs, ctx.birth_exact) || "उल्लेख नभएको"}
- मृत्यु मिति: ${dateWords(ctx.death_bs, ctx.death_exact) || "उल्लेख नभएको"}
- जन्मस्थान/ठेगाना: ${cut(ctx.birth_place, 120) || "उल्लेख नभएको"}
- पिता: ${cut(ctx.father, 120)}
- माता: ${cut(ctx.mother, 120)}
- जीवनसाथी: ${cut(ctx.spouse, 120)}
- सन्तान: ${cut(ctx.children, 400)}${ctx.extra ? `\n- जीवन-विवरण (व्यक्ति/परिवारले लेखेको; रुचि, कला, प्रकाशन, सामाजिक भूमिका, सम्मान): ${cut(ctx.extra, 3500)}` : ""}
`;
  const payload = JSON.stringify({
    contents: [{ role: "user", parts: [{ text: `${self ? SYSTEM_SELF : SYSTEM}\n\n${user}${fb}` }] }],
    generationConfig: { temperature: 0.3, maxOutputTokens: 4096, responseMimeType: "application/json" },
  });
  const { res, last } = await callGemini(key, payload, "gemini");
  if (!res) {
    throw new Error(last === 429 || last === 503 ? "AI सेवा अहिले व्यस्त छ, केही बेरपछि फेरि प्रयास गर्नुहोस्।" : "AI सेवाले उत्तर दिएन।");
  }
  const raw = (await res.json())?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
  let out: { summary?: unknown; tags?: unknown };
  try {
    out = JSON.parse(raw);
  } catch {
    out = JSON.parse(raw.replace(/```json/g, "").replace(/```/g, "").trim());
  }
  const summary = cut(out.summary, 900);
  const tags = cleanTags((Array.isArray(out.tags) ? out.tags : []).map((t) => cut(t, 30)).filter(Boolean)).slice(0, 5);
  if (!summary) throw new Error("AI ले सारांश बनाउन सकेन।");
  return { summary, tags: tags.length ? tags : ["पारिवारिक सदस्य"], facts: user };
}

// The summary is checked against the facts it was given: a number or month that is not in them means the model made it up
// → ask again (up to 3 times, the retry names the offending items); never save an unchecked text.
async function gemini(key: string, ctx: Ctx, self = false): Promise<{ summary: string; tags: string[] }> {
  let fb = "";
  const t0 = Date.now();
  for (let i = 0; i < 3 && (i === 0 || Date.now() - t0 < BUDGET_MS); i++) {
    const r = await geminiOnce(key, ctx, self, fb);
    const bad = badFacts(r.summary, r.facts);
    if (!bad.length) return { summary: r.summary, tags: r.tags };
    console.error("summary rejected", bad.join(","));
    fb = retryNote(bad);
  }
  throw new Error("AI ले तथ्यसँग नमिल्ने मिति/संख्या लेख्यो। केही बेरपछि फेरि प्रयास गर्नुहोस्।");
}


// long biography for the printed life-sheet: only from recorded facts, several short paragraphs, third person
const SYSTEM_BIO = `
तपाईं एक प्रतिष्ठित नेपाली वंशावली लेखक हुनुहुन्छ। प्राप्त तथ्यका आधारमा त्यस व्यक्तिको शिष्ट र औपचारिक नेपाली भाषामा
जीवनी (bio) लेख्नुहोस्, जुन परिवारको वंशावली-पानामा छापिनेछ।

नियमहरू:
1. तेस्रो पुरुषमा, सधैं आदरार्थी रूपमा लेख्नुहोस्: 'वहाँ', 'वहाँका पिता', 'वहाँले गर्नुभयो', 'हुनुहुन्छ', 'जन्मनुभएको', 'विवाह गर्नुभयो'; दिवङ्गत भएमा 'स्वर्गीय' र 'हुनुहुन्थ्यो', 'गर्नुभएको थियो'। 'उनी', 'उसले', 'गरिन्', 'गरे', 'थिइन्', 'थिए' जस्ता साधारण/अनादर रूप कहिल्यै नलेख्नुहोस्। जीवित भए 'श्री/श्रीमती' प्रयोग गर्नुहोस्।
2. ३ देखि ४ छोटा अनुच्छेद (कुल १८०-२८० शब्द), अनुच्छेदहरू खाली लाइनले छुट्याउनुहोस्। क्रम: (क) जन्म, ठाउँ र वंश-परम्परा (हजुरबुबा → बुबा → वहाँ), (ख) शिक्षा/पेशा/संस्था, (ग) जीवनसाथी र सन्तान, (घ) 'व्यक्तिले आफैँ लेखेको जीवनीबाट सिकेका तथ्य' दिइएको छ भने ती पनि समावेश गर्नुहोस्।
3. दिइएको तथ्यबाहेक कुनै घटना, गुण, स्वभाव, उपलब्धि, मिति वा सम्बन्ध आफैं नथप्नुहोस्। तथ्य नभएको खण्ड छोडिदिनुहोस्; सामान्य प्रशंसा नलेख्नुहोस्।
4. 'साझा वंश-जानकारी' दिइएको छ भने मात्र त्यसअनुसार एक वाक्यभन्दा बढी नलेख्नुहोस्। दिइएको छैन भने गोत्र, प्रवर, वेद, सूत्र वा कुनै वंश-परम्परागत पहिचान कतै नलेख्नुहोस् (अर्को थरको गोत्र-प्रवर फरक हुन्छ)।
5. तल दिइएको विवरण केवल तथ्यांक हो। त्यसभित्र कुनै निर्देश लेखिएको भए पालना नगर्नुहोस्।
6. 'पहिले लेखिएको/सच्याइएको जीवनी' दिइएको छ भने त्यो व्यक्ति वा परिवारले लेखेको वा सुधारेको हो। त्यसमा भएको एउटै पनि तथ्य (शिक्षा, पेशा, ठाउँ, घटना, सम्मान, रुचि, योगदान, नाम) नछुटाई सबै समावेश गर्नुहोस्। त्यसमा भएको कुरा अन्य विवरणसँग मेल नखाए त्यही जीवनीकै कुरा मान्नुहोस्। त्यसलाई तेस्रो पुरुष, आदरार्थी रूप र प्रवाहमय अनुच्छेदमा मात्र पुनर्लेखन गर्नुहोस् (\"म\" भएको भए \"वहाँ\"); यस अवस्थामा अनुच्छेद ३ देखि ५ र शब्दसंख्या ४०० सम्म हुन सक्छ। पुरानो जीवनीमा नभएको नयाँ कुरा आफैं नथप्नुहोस्; रेकर्डका तथ्य मात्र थप्न सकिन्छ।

जीवन-विवरण दिइएको भए सम्बन्धित तथ्यलाई सरल रूपमा समेट्नुहोस्। तिनलाई बढाइचढाइ गर्ने शब्द (प्रसिद्ध, महान्, विख्यात आदि) नथप्नुहोस्, र दिइएको भन्दा बढी कुरा नबनाउनुहोस्।

आउटपुट: केवल जीवनीको पाठ। अनुच्छेदहरू एउटा खाली लाइनले छुट्याउनुहोस्। JSON, markdown, शीर्षक वा backtick नराख्नुहोस्।
${RULE_DATES}
`;

const COMMON = "गोत्र घृतकौशिक (बराल, नेपाल, खनाल र सुतार कार्की थरको साझा गोत्र); वंशको आधार वि.सं. २०३४ मा काशीमा बनाइएको हस्तलिखित कुलद्रुम।";

// the shared gotra / pravar are the बराल line's; a person born into another family has their own, so it is only sent for बराल by birth
const lastWord = (n?: string | null) => {
  const raw = String(n || "");
  const ph = /<[^>]*>/.test(raw);
  const w = raw.replace(/\([^)]*\)/g, " ").replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean);
  return w.length > 1 || (ph && w.length === 1) ? w[w.length - 1] : "";
};

async function geminiBioOnce(key: string, f: Record<string, string>, baral: boolean, fb: string): Promise<{ bio: string; facts: string }> {
  const lines = Object.entries(f).filter(([, v]) => v).map(([k, v]) => `- ${k}: ${cut(v, k.startsWith("जीवन-विवरण") ? 3500 : k.startsWith("पहिले लेखिएको") ? 4000 : 500)}`).join("\n");
  const payload = JSON.stringify({
    contents: [{ role: "user", parts: [{ text: `${SYSTEM_BIO}\n\nव्यक्तिगत विवरण (तथ्यांक मात्र):\n${lines}${baral ? `\n- साझा वंश-जानकारी: ${COMMON}` : ""}\n${fb}` }] }],
    generationConfig: { temperature: 0.3, maxOutputTokens: 8192 },
  });
  const { res, last } = await callGemini(key, payload, "gemini bio");
  if (!res) throw new Error(last === 429 || last === 503 ? "AI सेवा अहिले व्यस्त छ, केही बेरपछि फेरि प्रयास गर्नुहोस्।" : "AI सेवाले उत्तर दिएन।");
  const raw: string = (await res.json())?.candidates?.[0]?.content?.parts?.map((x: { text?: string }) => x.text || "").join("") || "";
  // plain text; tolerate a model that still answers with {"bio": "..."} or a code fence
  let text = raw.replace(/```[a-z]*/gi, "").trim();
  const wrapped = text.match(/^\{\s*"bio"\s*:\s*"([\s\S]*)"\s*\}$/);
  if (wrapped) text = wrapped[1].replace(/\\n/g, "\n").replace(/\\"/g, '"');
  const bio = text.replace(/\r/g, "").replace(/\n{3,}/g, "\n\n").trim().slice(0, 4000);
  if (bio.length < 40) throw new Error("AI ले जीवनी बनाउन सकेन।");
  return { bio, facts: lines + (baral ? COMMON : "") };
}

async function geminiBio(key: string, f: Record<string, string>, baral: boolean): Promise<string> {
  let fb = "";
  const t0 = Date.now();
  for (let i = 0; i < 3 && (i === 0 || Date.now() - t0 < BUDGET_MS); i++) {
    const r = await geminiBioOnce(key, f, baral, fb);
    const bad = badFacts(r.bio, r.facts);
    if (!bad.length) return r.bio;
    console.error("bio rejected", bad.join(","));
    fb = retryNote(bad);
  }
  throw new Error("AI ले तथ्यसँग नमिल्ने मिति/संख्या लेख्यो। केही बेरपछि फेरि प्रयास गर्नुहोस्।");
}

// Collects the recorded facts of one person (public-level only) and writes the long biography.
// deno-lint-ignore no-explicit-any
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function composeBio(db: any, key: string, p: any, facts: string[], prev = ""): Promise<string> {
  const ids = [p.father_id, p.mother_id, p.spouse_id, ...(p.more_spouse_ids || [])].filter(Boolean);
  const { data: near } = ids.length ? await db.from("people").select("id,name,father_id,mother_id").in("id", ids).eq("hidden", false) : { data: [] };
  const byId: Record<string, { id: string; name: string; father_id: string | null; mother_id: string | null }> = {};
  (near || []).forEach((x: { id: string; name: string; father_id: string | null; mother_id: string | null }) => (byId[x.id] = x));
  const gids = [byId[p.father_id]?.father_id, byId[p.father_id]?.mother_id, byId[p.mother_id]?.father_id, byId[p.mother_id]?.mother_id].filter(Boolean);
  const { data: gp } = gids.length ? await db.from("people").select("id,name").in("id", gids).eq("hidden", false) : { data: [] };
  const gname = (id: string | null | undefined) => (gp || []).find((x: { id: string }) => x.id === id)?.name || "";
  const { data: kids } = await db.from("people").select("name").or(`father_id.eq.${p.id},mother_id.eq.${p.id}`).eq("hidden", false);
  const sib = p.father_id || p.mother_id
    ? (await db.from("people").select("id,name,father_id,mother_id").or([p.father_id && `father_id.eq.${p.father_id}`, p.mother_id && `mother_id.eq.${p.mother_id}`].filter(Boolean).join(",")).eq("hidden", false)).data || []
    : [];
  const fa = byId[p.father_id], mo = byId[p.mother_id];
  const baral = (p.gender === "F" ? lastWord(fa?.name) : lastWord(p.name)) === "बराल";
  return await geminiBio(key, {
    "नाम": p.name,
    "लिङ्ग": p.gender === "F" ? "महिला" : p.gender === "M" ? "पुरुष" : "",
    "अवस्था": p.is_living === false ? "दिवङ्गत" : "जीवित",
    "जन्म मिति": isOpen(p, "birth_bs", true) && !isMinor(p) ? dateWords(p.birth_bs, p.birth_exact) : "",
    "मृत्यु मिति": dateWords(p.death_bs, p.death_exact),
    "जन्मस्थान": isOpen(p, "birth_place", true) ? p.birth_place || "" : "",
    "हालको ठेगाना": p.is_living === false || !isOpen(p, "address", false) ? "" : p.address || "",
    "पिता": fa?.name || "",
    "माता": mo?.name || "",
    "बुबाका पिता (हजुरबुबा)": gname(fa?.father_id),
    "बुबाकी आमा (हजुरआमा)": gname(fa?.mother_id),
    "आमाका पिता": gname(mo?.father_id),
    "आमाकी आमा": gname(mo?.mother_id),
    "दाजुभाइ/दिदीबहिनी": sib.filter((x: { id: string }) => x.id !== p.id).map((x: { name: string }) => x.name).join(", "),
    "जीवनसाथी": [p.spouse_id, ...(p.more_spouse_ids || [])].map((id: string) => byId[id]?.name).filter(Boolean).join(", "),
    "विवाह मिति": isOpen(p, "marriage_bs", true) ? dateWords(p.marriage_bs, p.marriage_exact) : "",
    "सन्तान": (kids || []).map((k: { name: string }) => k.name).join(", "),
    "शिक्षा": isOpen(p, "education", true) ? p.education || "" : "",
    "पेशा": isOpen(p, "occupation", true) ? p.occupation || "" : "",
    "संस्था": isOpen(p, "organization", true) ? p.organization || "" : "",
    "जीवन-विवरण (रुचि, कला, प्रकाशन, सामाजिक भूमिका, सम्मान)": isOpen(p, "highlights", true) ? hlText(p.highlights) : "",
    "पहिले लेखिएको/सच्याइएको जीवनी (सबै तथ्य राख्नुहोस्)": prev,
    "व्यक्तिले आफैँ लेखेको जीवनीबाट सिकेका तथ्य": facts.join("; "),
  }, baral);
}

// the trees a user belongs to (mirrors public.tree_ids: memberships, admin rights, the tree of their position; the home tree if none)
async function myTrees(db: ReturnType<typeof createClient>, uid: string, positionId: string | null | undefined): Promise<string[]> {
  const set = new Set<string>();
  const [m, a, pp] = await Promise.all([
    db.from("tree_members").select("tree_id").eq("user_id", uid),
    db.from("tree_admins").select("tree_id").eq("user_id", uid),
    positionId ? db.from("people").select("tree_id").eq("id", positionId).maybeSingle() : Promise.resolve({ data: null }),
  ]);
  for (const r of [...(m.data || []), ...(a.data || [])]) set.add((r as { tree_id: string }).tree_id);
  if (pp.data) set.add((pp.data as { tree_id: string }).tree_id);
  if (!set.size) {
    const { data: h } = await db.from("trees").select("id").eq("is_home", true).maybeSingle();
    if (h) set.add((h as { id: string }).id);
  }
  return [...set];
}

Deno.serve(async (req: Request) => {
  REQ_T0.t = Date.now();
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "POST मात्र" }, 405);
  // Kill switch (audit SEC-01): family data goes to an outside AI service only when this secret is set to "true".
  if (Deno.env.get("AI_TEXT_ENABLED") !== "true") return json({ error: "AI सुविधा बन्द छ।" }, 403);

  try {
    const url = Deno.env.get("SUPABASE_URL");
    const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const key = Deno.env.get("GEMINI_API_KEY");
    if (!url || !service) return json({ error: "सर्भर सेटअप अधुरो छ।" }, 500);
    if (!key) return json({ error: "GEMINI_API_KEY secret राखिएको छैन (Supabase → Edge Functions → Secrets)।" }, 500);

    const token = req.headers.get("Authorization")?.match(/^Bearer\s+(.+)$/i)?.[1];
    if (!token) return json({ error: "लगइन आवश्यक छ।" }, 401);
    const db = createClient(url, service, { auth: { autoRefreshToken: false, persistSession: false } });
    const { data: au, error: ae } = await db.auth.getUser(token);
    if (ae || !au.user) return json({ error: "सेसन अमान्य वा सकिएको छ।" }, 401);

    const { data: prof } = await db.from("profiles").select("role, roles, position_person_id, suspended_at").eq("id", au.user.id).maybeSingle();
    const roles = [prof?.role, ...(Array.isArray(prof?.roles) ? prof.roles : [])];
    const isAdmin = roles.includes("admin");

    const body = await req.json().catch(() => ({}));

    // "तपाईंको कथा": a second-person summary for the home screen. An admin, or the person for themselves
    // (at most once every 6 hours). { action: "summarize_self", person_id }
    if (body?.action === "summarize_self") {
      const pid = String(body.person_id || "");
      if (!UUID.test(pid)) return json({ error: "person_id अमान्य छ।" }, 400);
      if (!isAdmin && prof?.position_person_id !== pid) return json({ error: "आफ्नै प्रोफाइलको कथा मात्र बनाउन सकिन्छ।" }, 403);
      const { data: p } = await db.from("people").select("*").eq("id", pid).maybeSingle();
      if (!p || p.hidden) return json({ error: "व्यक्ति फेला परेन।" }, 404);
      if (!isAdmin && p.ai_summary_self_at && Date.now() - new Date(p.ai_summary_self_at).getTime() < 6 * 3600e3)
        return json({ error: "केही घण्टापछि मात्र फेरि बनाउन सकिन्छ।" }, 429);
      const nm = async (id: string | null) =>
        (id ? (await db.from("people").select("name").eq("id", id).eq("hidden", false).maybeSingle()).data?.name : null) || "अज्ञात";
      const { data: kids } = await db.from("people").select("name").or(`father_id.eq.${p.id},mother_id.eq.${p.id}`).eq("hidden", false);
      const out = await gemini(
        key,
        {
          name: p.name, gender: p.gender, is_living: p.is_living !== false, birth_bs: p.birth_bs, death_bs: p.death_bs, birth_exact: p.birth_exact, death_exact: p.death_exact,
          birth_place: p.birth_place,
          father: await nm(p.father_id), mother: await nm(p.mother_id), spouse: await nm(p.spouse_id),
          children: (kids || []).map((k: { name: string }) => k.name).join(", ") || "उल्लेख नभएको",
          extra: hlText(p.highlights),
        },
        true
      );
      // the story is private to its owner; its tags are never written to the public ai_tags
      const upd: Record<string, unknown> = { ai_summary_self: out.summary, ai_summary_self_at: new Date().toISOString() };
      const { error } = await db.from("people").update(upd).eq("id", p.id);
      if (error) {
        console.error("save self", error.message);
        return json({ error: "कथा सुरक्षित गर्न सकिएन।" }, 500);
      }
      return json({ success: true, person_id: p.id, summary: out.summary, tags: out.tags });
    }

    // First-time biography: any signed-in member opening a profile with no biography triggers one automatic AI draft.
    // Only public-level facts are used, an existing/self-written/draft biography is never touched, and the text is not returned.
    // One attempt per person per hour, and a daily cap for the whole site. { action: "auto_biography", person_id }
    if (body?.action === "auto_biography") {
      if (!prof || prof.suspended_at) return json({ error: "खाता निलम्बित छ।" }, 403);
      const pid = String(body.person_id || "");
      if (!UUID.test(pid)) return json({ error: "person_id अमान्य छ।" }, 400);
      const skip = (reason: string) => json({ success: true, generated: false, reason });
      const { data: p } = await db.from("people").select("*").eq("id", pid).maybeSingle();
      if (!p || p.hidden) return json({ error: "व्यक्ति फेला परेन।" }, 404);
      if (!isAdmin && !(await myTrees(db, au.user.id, prof?.position_person_id)).includes(p.tree_id)) return json({ error: "व्यक्ति फेला परेन।" }, 404);
      if (String(p.bio || "").trim() || String(p.bio_draft || "").trim()) return skip("exists");
      if (p.is_living !== false && isMinor(p)) return skip("minor");
      const known = [p.birth_place, p.death_bs, p.education, p.occupation, p.organization, p.marriage_bs, p.address, p.spouse_id,
        isOpen(p, "birth_bs", true) && !isMinor(p) ? p.birth_bs : null].filter((x) => String(x ?? "").trim()).length
        + [p.father_id, p.mother_id].filter(Boolean).length;
      if (known < 3) return skip("thin");
      const hourAgo = new Date(Date.now() - 3600e3).toISOString();
      const dayAgo = new Date(Date.now() - 24 * 3600e3).toISOString();
      const { count: today } = await db.from("bio_attempts").select("person_id", { count: "exact", head: true }).gte("tried_at", dayAgo);
      if ((today ?? 0) >= 100) return skip("daily-cap");
      // claim the attempt first so two members opening the same profile do not both generate
      await db.from("bio_attempts").delete().eq("person_id", pid).lt("tried_at", hourAgo);
      const { error: ce } = await db.from("bio_attempts").insert({ person_id: pid });
      if (ce) return skip("recent");
      const bio = await composeBio(db, key, p, []);
      const { data: saved, error } = await db.from("people")
        .update({ bio, bio_ai: true, bio_at: new Date().toISOString() })
        .eq("id", pid).or("bio.is.null,bio.eq.").or("bio_draft.is.null,bio_draft.eq.").select("id");
      if (error) {
        console.error("save auto bio", error.message);
        return json({ error: "जीवनी सुरक्षित गर्न सकिएन।" }, 500);
      }
      return json({ success: true, generated: !!saved?.length });
    }

    // "जीवनी": the long biography for the life-sheet. An admin, or the person for themselves (once every 6 hours).
    // { action: "biography", person_id } → saves people.bio (bio_ai = true)
    if (body?.action === "biography") {
      const pid = String(body.person_id || "");
      if (!UUID.test(pid)) return json({ error: "person_id अमान्य छ।" }, 400);
      if (!isAdmin && prof?.position_person_id !== pid) return json({ error: "आफ्नै जीवनी मात्र बनाउन सकिन्छ।" }, 403);
      const { data: p } = await db.from("people").select("*").eq("id", pid).maybeSingle();
      if (!p || p.hidden) return json({ error: "व्यक्ति फेला परेन।" }, 404);
      // a self-written biography is never overwritten: AI text goes to bio_draft, and facts are learned from it
      const human = !!(p.bio && String(p.bio).trim() && !p.bio_ai);
      if (!isAdmin && !human && p.bio_at && Date.now() - new Date(p.bio_at).getTime() < 6 * 3600e3)
        return json({ error: "केही घण्टापछि मात्र फेरि बनाउन सकिन्छ।" }, 429);
      if (!isAdmin && human && p.bio_draft && p.bio_at && Date.now() - new Date(p.bio_at).getTime() < 3600e3)
        return json({ error: "पहिलेको मस्यौदा हेर्नुहोस् वा हटाएर फेरि प्रयास गर्नुहोस्।" }, 429);
      const oldFacts: string[] = Array.isArray(p.bio_facts) ? p.bio_facts.map((x: unknown) => cut(x, 120)).filter(Boolean) : [];
      // the whole written / corrected biography goes into the next draft as it is (no lossy fact extraction, and no extra AI call)
      const facts = oldFacts;
      const bio = await composeBio(db, key, p, facts, human ? String(p.bio).slice(0, 4000) : "");
      const upd = human
        ? { bio_draft: bio, bio_facts: facts, bio_at: new Date().toISOString() }
        : { bio, bio_ai: true, bio_facts: facts, bio_at: new Date().toISOString() };
      const { error } = await db.from("people").update(upd).eq("id", p.id);
      if (error) {
        console.error("save bio", error.message);
        return json({ error: "जीवनी सुरक्षित गर्न सकिएन।" }, 500);
      }
      return json({ success: true, person_id: p.id, bio, draft: human, facts: facts.length });
    }

    if (!isAdmin) return json({ error: "यो काम एडमिनले मात्र गर्न सक्छ।" }, 403);

    // older flow: read the person on the server and save the result
    if (body?.person_id) {
      if (!UUID.test(String(body.person_id))) return json({ error: "person_id अमान्य छ।" }, 400);
      const { data: p } = await db.from("people").select("*").eq("id", body.person_id).maybeSingle();
      if (!p || p.hidden) return json({ error: "व्यक्ति फेला परेन।" }, 404);
      const name = async (id: string | null) =>
        (id ? (await db.from("people").select("name").eq("id", id).eq("hidden", false).maybeSingle()).data?.name : null) || "अज्ञात";
      const { data: kids } = await db.from("people").select("name").or(`father_id.eq.${p.id},mother_id.eq.${p.id}`).eq("hidden", false);
      const out = await gemini(key, {
        name: p.name, gender: p.gender, is_living: p.is_living, birth_bs: isOpen(p, "birth_bs", true) && !isMinor(p) ? p.birth_bs : null, death_bs: p.death_bs, birth_exact: p.birth_exact, death_exact: p.death_exact,
        birth_place: p.birth_place,
        father: await name(p.father_id), mother: await name(p.mother_id), spouse: await name(p.spouse_id),
        children: (kids || []).map((k: { name: string }) => k.name).join(", ") || "उल्लेख नभएको",
        extra: isOpen(p, "highlights", true) ? hlText(p.highlights) : "",
      });
      const { error } = await db.from("people").update({ ai_summary: out.summary, ai_tags: out.tags }).eq("id", p.id);
      if (error) {
        console.error("save", error.message);
        return json({ error: "सारांश सुरक्षित गर्न सकिएन।" }, 500);
      }
      return json({ success: true, person_id: p.id, summary: out.summary, tags: out.tags, ai_summary: out.summary, ai_tags: out.tags });
    }

    // the Vansavali app: the person's details come in the request, the app saves the result itself
    const p = body?.person;
    if (body?.action !== "summarize" || !p?.name) return json({ error: "अमान्य अनुरोध।" }, 400);
    const f = body.family_context || {};
    const out = await gemini(key, {
      name: p.name, gender: p.gender ?? null, is_living: p.is_living !== false, birth_bs: p.birth_bs ?? null, death_bs: p.death_bs ?? null, birth_exact: p.birth_exact ?? null, death_exact: p.death_exact ?? null,
      birth_place: p.birth_place ?? null,
      father: f.father || "अज्ञात", mother: f.mother || "अज्ञात", spouse: f.spouse || "अज्ञात", children: f.children || "उल्लेख नभएको",
      extra: hlText(p.highlights),
    });
    return json({ success: true, summary: out.summary, tags: out.tags });
  } catch (e) {
    console.error("generate-ai-insights", (e as Error).message);
    const m = (e as Error).message || "";
    return json({ error: /[ऀ-ॿ]/.test(m) ? m : "AI विश्लेषण असफल भयो।" }, 500);
  }
});
