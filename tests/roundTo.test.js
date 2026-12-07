import { describe, expect, test } from "vitest";
import { roundTo } from "../src/math/roundingUtils.js";

describe("roundTo — displayed transfer amounts", () => {
  // Proposed application rule: positive decimal ties round upward.
  // Precision varies by test; two decimal places are not universal.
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
    ["decimal precision case: 1.005", 1.005, 2, 1.01],
    ["decimal precision case: 10.075", 10.075, 2, 10.08],
  ])("%s", (_label, amount, decimals, expected) => {
    expect(roundTo(amount, decimals)).toBe(expected);
  });
});