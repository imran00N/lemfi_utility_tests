import { describe, expect, test } from "vitest";
import { multiply } from "../src/math/basicMathUtils.js";

describe("multiply — currency conversion calculation", () => {
  // Fixed, hypothetical exchange rates keep the tests reproducible.
  test("multiplies a whole amount by a whole rate", () => {
    expect(multiply(100, 120)).toBe(12000);
  });

  test("handles a fractional exchange rate", () => {
    expect(multiply(100, 1.25)).toBe(125);
  });

  test("preserves a decimal sending amount", () => {
    expect(multiply(100.5, 120)).toBe(12060);
  });

  test("handles decimals in both inputs", () => {
    expect(multiply(25.75, 1.23)).toBeCloseTo(31.6725, 10);
  });

  test("handles an amount below one", () => {
    expect(multiply(0.75, 120)).toBe(90);
  });

  test("handles a rate below one", () => {
    expect(multiply(100, 0.008)).toBeCloseTo(0.8, 10);
  });

  test("preserves the amount when the rate is one", () => {
    expect(multiply(100.5, 1)).toBe(100.5);
  });

  test("returns zero for a zero amount", () => {
    expect(multiply(0, 120)).toBe(0);
  });

  test("returns zero for a zero multiplier", () => {
    expect(multiply(100, 0)).toBe(0);
  });

  test("handles a larger amount", () => {
    expect(multiply(5000, 120)).toBe(600000);
  });

  // Arithmetic behaviour is separate from application input validation.
  test("preserves the sign of a negative product", () => {
    expect(multiply(-10, 1.25)).toBe(-12.5);
  });

  test("does not round the result to two decimal places", () => {
    expect(multiply(1.25, 1.25)).toBe(1.5625);
  });
});