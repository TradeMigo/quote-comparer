import { describe, expect, it } from "vitest";
import { assessQuote, blankQuote, cheapestIndex, isLowball, money, type Quote } from "./quotes";

const q = (patch: Partial<Quote>): Quote => ({ ...blankQuote(), ...patch });

describe("money", () => {
  it("keeps 0 as a real value and empty as null", () => {
    expect(money("0")).toBe(0);
    expect(money("")).toBeNull();
    expect(money("£1,250")).toBe(1250);
  });
});

describe("assessQuote", () => {
  it("adds VAT when the price is plus VAT", () => {
    expect(assessQuote(q({ price: "1000", vat: "extra" })).total).toBe(1200);
  });

  it("has no total when VAT isn't stated, and says so", () => {
    const r = assessQuote(q({ price: "1000", vat: "unknown" }));
    expect(r.total).toBeNull();
    expect(r.totalNote).toBe("£1,000, VAT unclear");
    expect(r.warns.some((w) => w.includes("whether VAT is included"))).toBe(true);
  });

  it("flags deposits over 25% of the price with VAT", () => {
    const r = assessQuote(q({ price: "1000", vat: "included", deposit: "300" }));
    expect(r.depositPct).toBe(30);
    expect(r.warns.some((w) => w.startsWith("The deposit is 30%"))).toBe(true);
    expect(assessQuote(q({ price: "1000", vat: "included", deposit: "250" })).warns.some((w) => w.startsWith("The deposit"))).toBe(false);
  });

  it("warns on verbal quotes and cash-only payment", () => {
    const r = assessQuote(q({ kind: "verbal", pay: "cash" }));
    expect(r.warns.some((w) => w.includes("isn’t in writing"))).toBe(true);
    expect(r.warns.some((w) => w.startsWith("Cash only"))).toBe(true);
  });

  it("praises a complete written quote with nothing to check", () => {
    const r = assessQuote(q({ kind: "quote", price: "1000", vat: "included", deposit: "0", includes: ["materials", "waste"], guarantee: "12", pay: "staged", insurance: "yes", quals: "yes" }));
    expect(r.warns).toEqual([]);
    expect(r.goods).toContain("12-month guarantee");
  });

  it("asks about materials and rubbish removal when not included", () => {
    expect(assessQuote(q({ kind: "quote", guarantee: "12" })).warns).toContain("Check whether materials and rubbish removal are included, or you may pay extra later.");
  });
});

describe("comparing quotes", () => {
  const results = [
    assessQuote(q({ price: "1000", vat: "included" })),
    assessQuote(q({ price: "1100", vat: "included" })),
    assessQuote(q({ price: "500", vat: "included" })),
  ];
  it("flags a price far below the others", () => {
    expect(isLowball(results, 2)).toBe(true);
    expect(isLowball(results, 0)).toBe(false);
  });
  it("finds the cheapest", () => {
    expect(cheapestIndex(results, [0, 1, 2])).toBe(2);
    expect(cheapestIndex(results, [0])).toBe(-1);
  });
});
