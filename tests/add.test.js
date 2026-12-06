import { describe, expect, test } from "vitest";
import { add } from "../src/math/basicMathUtils.js";

describe("add — transfer amount and fee", () => {
  // Hypothetical amounts; these are not LemFi's actual fees.
  test("adds a positive fee to the sending amount", () => {
    expect(add(100, 2)).toBe(102);
  });

  test("preserves the sending amount when the fee is zero", () => {
    expect(add(100, 0)).toBe(100);
  });

  test("adds decimal amounts and fees", () => {
    expect(add(100.5, 2.25)).toBeCloseTo(102.75, 2);
  });
});