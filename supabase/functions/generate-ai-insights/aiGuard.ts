// Guards for AI-written biographies / stories: dates are handed to the model ready-made (it copies, never computes),
// and whatever it writes is checked against the facts it was given before anything is saved. Pure — no Deno APIs.

export const MONTHS_NE = ["बैशाख", "जेठ", "असार", "श्रावण", "भदौ", "आश्विन", "कार्तिक", "मंसिर", "पौष", "माघ", "फागुन", "चैत"];
const DEV = "०१२३४५६७८९";
/** Latin and Devanagari digits → ASCII, so "२०४५" and "2045" are the same number. */
export const asciiDigits = (s: string) => s.replace(/[०-९]/g, (c) => String(DEV.indexOf(c)));
const toDev = (n: number | string) => String(n).replace(/[0-9]/g, (c) => DEV[Number(c)]);

/** Stored BS date ("2045-05-12", "2045-05", "2045") → ready Nepali words. `exact` false/unknown → marked as an estimate. */
export function dateWords(stored?: string | null, exact?: boolean | null): string {
  const m = /^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?$/.exec(String(stored || "").trim());
  if (!m) return "";
  const y = m[1], mo = Number(m[2] || 0), d = Number(m[3] || 0);
  let out = `वि.सं. ${toDev(y)}`;
  if (mo >= 1 && mo <= 12) {
    out += ` ${MONTHS_NE[mo - 1]}`;
    if (d >= 1 && d <= 32) out += ` ${toDev(d)} गते`;
    else out += " महिना";
  }
  return exact ? `${out} (प्रमाणित मिति)` : `${out} (अनुमानित — निश्चित मितिको रूपमा नलेख्नुहोस्, "करिब"/"तिर" प्रयोग गर्नुहोस्)`;
}

/** Added to every system prompt. */
export const RULE_DATES = `
मिति र संख्यासम्बन्धी कडा नियम:
- तथ्यमा दिइएको मिति, वर्ष, गते र महिना जस्ताको तस्तै (अक्षरशः) सार्नुहोस्। आफैं गणना, रूपान्तरण वा अनुमान नगर्नुहोस्।
- वि.सं. लाई ई.सं. मा नबदल्नुहोस्; ई.सं. वर्ष कतै नलेख्नुहोस्।
- उमेर, वर्षको अन्तर, पुस्ता-संख्या वा कुनै गणना गरिएको अङ्क नलेख्नुहोस्।
- तथ्यमा नदिइएको कुनै मिति, वर्ष, महिना वा गते कदापि नलेख्नुहोस्; मिति नभए मितिबारे केही नभन्नुहोस्।
- "(अनुमानित)" चिन्ह लागेको मितिलाई निश्चित नभनी "करिब वि.सं. ... तिर" भन्नुहोस्।
`;

const NUM = /\d+/g;
const STRAY = /[\u0400-\u04ff\u0980-\u09ff\u0a00-\u0a7f\u0a80-\u0dff\u0e00-\u1fff\u3040-\u9fff]/g;
const monthsIn = (s: string) => MONTHS_NE.filter((m) => s.includes(m));

/**
 * Numbers / month names in `output` that are not in `facts` (the exact text the model was given).
 * A number is fine when the same number appears anywhere in the facts; counts written in words are fine too.
 */
export function badFacts(output: string, facts: string): string[] {
  const okNums = new Set(asciiDigits(facts).match(NUM) || []);
  const okMonths = new Set(monthsIn(facts));
  const bad: string[] = [];
  for (const n of asciiDigits(output).match(NUM) || []) if (!okNums.has(n) && !bad.includes(toDev(n))) bad.push(toDev(n));
  for (const m of monthsIn(output)) if (!okMonths.has(m) && !bad.includes(m)) bad.push(m);
  // letters of other scripts (Gurmukhi "ਾ", Bengali, Cyrillic, CJK ...) are model glitches, never part of a Nepali text
  for (const c of output.match(STRAY) || []) if (!bad.includes(c)) bad.push(c);
  return bad;
}

/** Feedback line for the retry. */
export const retryNote = (bad: string[]) =>
  `\n\nसुधार: तपाईंको अघिल्लो उत्तरमा तथ्यमा नभएका यी संख्या/महिना थिए: ${bad.join(", ")}। तिनलाई नलेखी, दिइएका तथ्य मात्र जस्ताको तस्तै प्रयोग गरेर फेरि लेख्नुहोस्।`;

/** Tags must be Nepali words: a tag with Latin or Cyrillic letters ("bapaл") is dropped. */
export const cleanTags = (tags: string[]): string[] => tags.filter((t) => /[ऀ-ॿ]/.test(t) && !/[A-Za-zЀ-ӿ]/.test(t));
