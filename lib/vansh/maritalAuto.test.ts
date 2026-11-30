import { describe, expect, it } from "vitest";
import { autoMarital } from "./text";

describe("autoMarital", () => {
  it("has a spouse → married (divorced stays)", () => {
    expect(autoMarital({ hasSpouse: true, stored: "unknown" })).toBe("married");
    expect(autoMarital({ hasSpouse: true, stored: "unmarried" })).toBe("married");
    expect(autoMarital({ hasSpouse: true, stored: "divorced" })).toBe("divorced");
  });
  it("saved value wins when no spouse", () => {
    expect(autoMarital({ hasSpouse: false, stored: "unmarried", birth: "1980-01-01" })).toBe("unmarried");
  });
  it("under 18 → unmarried, adult or unknown age → unknown", () => {
    const y = new Date().getFullYear() + 57;
    expect(autoMarital({ hasSpouse: false, birth: `${y - 10}-01-01` })).toBe("unmarried");
    expect(autoMarital({ hasSpouse: false, birth: `${y - 30}-01-01` })).toBe("unknown");
    expect(autoMarital({ hasSpouse: false })).toBe("unknown");
  });
  it("a dead person is aged at death", () => {
    expect(autoMarital({ hasSpouse: false, birth: "2000-01-01", death: "2010-01-01", living: false })).toBe("unmarried");
    expect(autoMarital({ hasSpouse: false, birth: "1950-01-01", death: "2010-01-01", living: false })).toBe("unknown");
  });
});
