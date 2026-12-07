import { describe, expect, test } from "vitest";
import { toNumber } from "../src/conversion/stringConversionUtils.js";

describe("toNumber — amount conversion and limitations", () => {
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

  // Conversion preserves the sign; amount validation rejects negatives.
  test("preserves a negative decimal value", () => {
    expect(toNumber("-12.50")).toBe(-12.5);
  });

  // Blank input needs separate validation before accepting a transfer.
  test("converts an empty string to zero", () => {
    expect(toNumber("")).toBe(0);
  });

  test("converts whitespace-only input to zero", () => {
    expect(toNumber(" \t\n ")).toBe(0);
  });

  test("returns NaN for non-numeric text", () => {
    expect(toNumber("abc")).toBeNaN();
  });

  test("rejects a numeric prefix followed by currency text", () => {
    expect(toNumber("100EUR")).toBeNaN();
  });

  // Conversion support does not define permitted application formats.
  test("converts scientific notation", () => {
    expect(toNumber("1e2")).toBe(100);
  });

  test("converts a decimal without a leading zero", () => {
    expect(toNumber(".75")).toBe(0.75);
  });
});