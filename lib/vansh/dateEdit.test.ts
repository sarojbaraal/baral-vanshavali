import { describe, expect, it } from "vitest";
import { reflowDate } from "./dateEdit";

describe("reflowDate", () => {
  it("typing digits one after another", () => {
    expect(reflowDate("2050", true)).toBe("2050");
    expect(reflowDate("20501", true)).toBe("2050-1");
    expect(reflowDate("20502", true)).toBe("2050-02");
    expect(reflowDate("2050-12", true)).toBe("2050-12");
    expect(reflowDate("2050-121", true)).toBe("2050-12-1");
    expect(reflowDate("2050-12-5", true)).toBe("2050-12-05");
    expect(reflowDate("20500115", true)).toBe("2050-01-15");
  });
  it("deleting one digit changes only that part", () => {
    expect(reflowDate("2050-1-15", false)).toBe("2050-1-15"); // month digit deleted
    expect(reflowDate("205-10-15", false)).toBe("205-10-15"); // year digit deleted
    expect(reflowDate("2050-10-1", false)).toBe("2050-10-1"); // day digit deleted
    expect(reflowDate("2050--15", false)).toBe("2050--15"); // whole month deleted
  });
  it("retyping the deleted digit restores the date", () => {
    expect(reflowDate("2050-10-15", true)).toBe("2050-10-15");
    expect(reflowDate("2050-1-15", true)).toBe("2050-1-15");
  });
  it("a deleted hyphen does not shift the digits", () => {
    expect(reflowDate("205010-15", false)).toBe("2050-10-15");
  });
  it("keeps a typed trailing hyphen", () => {
    expect(reflowDate("2050-", true)).toBe("2050-");
    expect(reflowDate("2050-10-", true)).toBe("2050-10-");
  });
});
