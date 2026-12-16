import { describe, expect, it } from "vitest";
import { wrapName } from "../treeArt";

describe("wrapName", () => {
  it("keeps a short name on one line", () => expect(wrapName("राम बराल", 13)).toEqual(["राम बराल"]));
  it("wraps a long name at the middle space and never cuts it with an ellipsis", () => {
    const l = wrapName("रामचन्द्र प्रसाद बराल", 13);
    expect(l).toEqual(["रामचन्द्र", "प्रसाद बराल"]);
    expect(l.join("")).not.toContain("…");
  });
});
