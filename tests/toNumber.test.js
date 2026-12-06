import { describe, expect, test } from "vitest";
import { toNumber } from "../src/conversion/stringConversionUtils.js";

describe("toNumber — transfer amount conversion", () => {
  test("converts a whole-number string", () => {
    expect(toNumber("100")).toBe(100);
  });

  test("preserves the decimal part of an amount", () => {
    expect(toNumber("100.50")).toBe(100.5);
  });

  test("preserves an amount below one", () => {
    expect(toNumber("0.75")).toBe(0.75);
  });

  test("converts an amount with surrounding spaces", () => {
    expect(toNumber("  25.50  ")).toBe(25.5);
  });

  test("converts zero", () => {
    expect(toNumber("0")).toBe(0);
  });

  // Conversion preserves the sign; amount validation rejects negatives later.
  test("preserves a negative decimal value", () => {
    expect(toNumber("-12.50")).toBe(-12.5);
  });
});