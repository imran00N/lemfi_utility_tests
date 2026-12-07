import { describe, expect, test } from "vitest";
import { add } from "../src/math/basicMathUtils.js";

describe("add — transfer amounts and arithmetic", () => {
  // Hypothetical amounts, not LemFi's actual fees.
  test("adds a positive fee to the sending amount", () => {
    expect(add(100, 2)).toBe(102);
  });

  test("preserves the amount when the fee is zero", () => {
    expect(add(100, 0)).toBe(100);
  });

  test("adds decimal amounts and fees", () => {
    expect(add(100.5, 2.25)).toBeCloseTo(102.75, 2);
  });

  test("adds two zeros", () => {
    expect(add(0, 0)).toBe(0);
  });

  test("handles a zero first operand", () => {
    expect(add(0, 2.5)).toBe(2.5);
  });

  // Signed inputs test arithmetic, not permitted transfer amounts.
  test("adds a negative second operand", () => {
    expect(add(100, -2)).toBe(98);
  });

  test("adds two negative operands", () => {
    expect(add(-10, -2)).toBe(-12);
  });

  test("handles decimal floating-point arithmetic", () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3, 10);
  });

  test("preserves a small fee added to a larger amount", () => {
    expect(add(5000, 0.01)).toBeCloseTo(5000.01, 10);
  });
});