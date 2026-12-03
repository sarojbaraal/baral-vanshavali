import { describe, expect, it } from "vitest";
import { rank, words } from "../search";
import type { VPerson } from "../types";

const P = (o: Partial<VPerson>) => ({ id: "x", name: "", gender: null, father_id: null, mother_id: null, spouse_id: null, is_living: true, ...o }) as VPerson;

describe("rank", () => {
  const ram = P({ name: "रामप्रसाद बराल", address: "काठमाडौं", occupation: "शिक्षक" });
  it("name words starting with the query rank first", () => {
    expect(rank(ram, words("राम")).r).toBe(0);
    expect(rank(ram, words("बराल")).r).toBe(0);
  });
  it("name containing it ranks second", () => {
    expect(rank(ram, words("प्रसाद")).r).toBe(1);
  });
  it("finds through other details, every word must match", () => {
    const r = rank(ram, words("राम काठमाडौं"));
    expect(r.r).toBe(2);
    expect(r.why).toContain("ठेगाना");
    expect(rank(ram, words("राम पोखरा")).r).toBe(-1);
  });
  it("latin query matches phonetically", () => {
    expect(rank(ram, words("ram")).r).toBe(0);
  });
});
