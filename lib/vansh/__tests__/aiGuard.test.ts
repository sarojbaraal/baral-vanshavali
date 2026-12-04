import { describe, expect, it } from "vitest";
import { badFacts, cleanTags, dateWords } from "../../../supabase/functions/generate-ai-insights/aiGuard";

describe("dateWords", () => {
  it("writes ready Nepali words, month name included", () => {
    expect(dateWords("2045-05-12", true)).toBe("वि.सं. २०४५ भदौ १२ गते (प्रमाणित मिति)");
    expect(dateWords("2007-10-18", true)).toContain("२००७ माघ १८ गते");
  });
  it("marks estimates and keeps partial dates partial", () => {
    expect(dateWords("2045-05-12", false)).toContain("अनुमानित");
    expect(dateWords("2045-05", true)).toBe("वि.सं. २०४५ भदौ महिना (प्रमाणित मिति)");
    expect(dateWords("1975", null)).toMatch(/^वि\.सं\. १९७५ \(अनुमानित/);
  });
  it("is empty for nothing or junk", () => {
    expect(dateWords("", true)).toBe("");
    expect(dateWords("abc", true)).toBe("");
    expect(dateWords(null, null)).toBe("");
  });
});

describe("badFacts", () => {
  const facts = "- जन्म मिति: वि.सं. २००७ माघ १८ गते (प्रमाणित मिति)\n- सन्तान: सरोज बराल, रेखा बराल";
  it("accepts text that copies the dates, in either digit script", () => {
    expect(badFacts("जन्म वि.सं. २००७ साल माघ १८ गते भएको हो।", facts)).toEqual([]);
    expect(badFacts("जन्म वि.सं. 2007 माघ 18 गते।", facts)).toEqual([]);
  });
  it("flags a wrong day, year or month", () => {
    expect(badFacts("जन्म वि.सं. २००७ माघ २८ गते।", facts)).toEqual(["२८"]);
    expect(badFacts("जन्म वि.सं. २००८ माघ १८ गते।", facts)).toEqual(["२००८"]);
    expect(badFacts("जन्म वि.सं. २००७ पौष १८ गते।", facts)).toEqual(["पौष"]);
  });
  it("flags a computed age or an AD year", () => {
    expect(badFacts("उमेर ७३ वर्ष, सन् १९५० मा जन्मे।", facts).sort()).toEqual(["१९५०", "७३"].sort());
  });
  it("lets counts in words and no-number text through", () => {
    expect(badFacts("वहाँका दुई सन्तान सरोज र रेखा हुन्।", facts)).toEqual([]);
  });
});

describe("cleanTags", () => {
  it("drops tags with Latin or Cyrillic letters, keeps Nepali ones", () => {
    expect(cleanTags(["बराल वंश", "bapaл", "Baral", "धनकुटा", "जीवित"])).toEqual(["बराल वंश", "धनकुटा", "जीवित"]);
  });
});

describe("badFacts stray scripts", () => {
  it("flags Gurmukhi / Cyrillic letters inside Nepali text", () => {
    expect(badFacts("मुख्य पेਸा बैदेशिक", "")).toContain("ਸ");
    expect(badFacts("राम बराल", "")).toEqual([]);
  });
});
