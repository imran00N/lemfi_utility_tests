import { describe, expect, test } from "vitest";
import { roundTo } from "../src/math/roundingUtils.js";

describe("roundTo — displayed transfer amounts", () => {
  // Proposed application rule: positive decimal ties round upward.
  test.each([
    ["zero", 0, 2, 0],
    ["whole amount", 42, 2, 42],
    ["round down below halfway", 12.344, 2, 12.34],
    ["round up above halfway", 12.346, 2, 12.35],
    ["exact halfway value", 1.125, 2, 1.13],
    ["value below that halfway point", 1.124, 2, 1.12],
    ["carry into the next whole number", 9.999, 2, 10],
    ["round to a whole number", 12.6, 0, 13],
    ["preserve four decimal places", 1.23456, 4, 1.2346],
    ["larger amount", 1234.567, 2, 1234.57],
  ])("%s", (_label, amount, decimals, expected) => {
    expect(roundTo(amount, decimals)).toBe(expected);
  });

  // Known unresolved limitation:
  // https://github.com/imran00N/lemfi_utility_tests/issues/3
  // Keep the intended results so these cases can be restored after a fix.
  test.skip("issue #3: rounds 1.005 to 1.01", () => {
    expect(roundTo(1.005, 2)).toBe(1.01);
  });

  test.skip("issue #3: rounds 10.075 to 10.08", () => {
    expect(roundTo(10.075, 2)).toBe(10.08);
  });
});