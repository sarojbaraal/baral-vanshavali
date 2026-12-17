import { describe, expect, it } from "vitest";
import { neStamp } from "../bs";

describe("neStamp", () => {
  it("shows a timestamp as a Nepali (BS) date, never as 12/16/2026", () => {
    const s = neStamp(new Date(2026, 11, 16, 14, 30));
    expect(s).toBe("पौष १, २०८३");
    expect(neStamp(new Date(2026, 11, 16, 14, 30), true)).toBe("पौष १, २०८३ · १४:३०");
  });
  it("is empty for nothing or garbage", () => {
    expect(neStamp(null)).toBe("");
    expect(neStamp("x")).toBe("");
  });
});
