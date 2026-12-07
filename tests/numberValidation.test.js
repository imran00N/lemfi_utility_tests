import { describe, expect, test } from "vitest";
import {
  isFiniteNumber,
  inRange,
} from "../src/validation/numberValidationUtils.js";

describe("isFiniteNumber — numeric input validation", () => {
  test.each([
    ["positive integer", 100, true],
    ["decimal amount", 100.5, true],
    ["zero", 0, true],
    ["negative number", -10, true],
    ["NaN", NaN, false],
    ["positive infinity", Infinity, false],
    ["negative infinity", -Infinity, false],
    ["numeric string", "100", false],
    ["empty string", "", false],
    ["null", null, false],
    ["undefined", undefined, false],
    ["boolean", true, false],
    ["object", {}, false],
    ["array", [100], false],
  ])("%s", (_label, value, expected) => {
    expect(isFiniteNumber(value)).toBe(expected);
  });
});

describe("inRange — transfer amount limits", () => {
  // Hypothetical limits for testing, not LemFi's actual limits.
  const minimum = 1;
  const maximum = 5000;

  test.each([
    ["minimum boundary", 1, true],
    ["maximum boundary", 5000, true],
    ["amount inside the range", 250, true],
    ["decimal amount inside the range", 100.5, true],
    ["just below the minimum", 0.99, false],
    ["just above the maximum", 5000.01, false],
    ["zero", 0, false],
    ["negative amount", -10, false],
    ["NaN", NaN, false],
    ["positive infinity", Infinity, false],
    ["negative infinity", -Infinity, false],
  ])("%s", (_label, value, expected) => {
    expect(inRange(value, minimum, maximum)).toBe(expected);
  });

  test("accepts the exact value when both boundaries are equal", () => {
    expect(inRange(100, 100, 100)).toBe(true);
  });

  test("rejects a different value when both boundaries are equal", () => {
    expect(inRange(100.01, 100, 100)).toBe(false);
  });
});