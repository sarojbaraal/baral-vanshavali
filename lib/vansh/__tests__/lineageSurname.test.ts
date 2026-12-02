import { describe, expect, it } from "vitest";
import { dropSharedSurname } from "../text";

describe("dropSharedSurname", () => {
  it("drops the surname when the next person has the same one", () => {
    expect(dropSharedSurname("स्व. शिवराज बराल", "रामप्रसाद बराल")).toBe("स्व. शिवराज");
  });
  it("keeps it when it differs, when last, or when single-word", () => {
    expect(dropSharedSurname("शिवराज बराल", "रामप्रसाद शर्मा")).toBe("शिवराज बराल");
    expect(dropSharedSurname("सरोज बराल", undefined)).toBe("सरोज बराल");
    expect(dropSharedSurname("सरोज", "हरि सरोज")).toBe("सरोज");
  });
});
