import { describe, expect, test } from "vitest";
import { isEmptyString } from "../src/validation/stringValidationUtils.js";
import { trim } from "../src/strings/trimUtils.js";

describe("isEmptyString — required recipient fields", () => {
  // These checks detect blank text, not identity or bank-account validity.
  test.each([
    ["empty input", "", true],
    ["spaces only", "   ", true],
    ["tab only", "\t", true],
    ["line breaks only", "\r\n", true],
    ["mixed whitespace", " \t\n ", true],
    ["non-breaking space", "\u00A0", true],
    ["ordinary name", "Imran Khan", false],
    ["name with surrounding spaces", "  Imran Khan  ", false],
    ["Bengali name", "ইমরান", false],
    ["single character", "A", false],
    ["zero as text", "0", false],
    ["punctuation", "-", false],
  ])("%s", (_label, input, expected) => {
    expect(isEmptyString(input)).toBe(expected);
  });
});

describe("trim — recipient field cleanup", () => {
  // Remove surrounding whitespace while preserving the entered name.
  test.each([
    ["leading spaces", "  Imran", "Imran"],
    ["trailing spaces", "Imran  ", "Imran"],
    ["spaces on both sides", "  Imran Khan  ", "Imran Khan"],
    ["tabs and line breaks", "\tImran Khan\r\n", "Imran Khan"],
    ["non-breaking spaces", "\u00A0Imran\u00A0", "Imran"],
    ["already clean input", "Imran Khan", "Imran Khan"],
    ["empty input", "", ""],
    ["whitespace-only input", " \t\n ", ""],
    ["internal spaces", "  Imran  Khan  ", "Imran  Khan"],
    ["Bengali characters", "  ইমরান  ", "ইমরান"],
    ["accented characters", "  José  ", "José"],
    ["name punctuation", "  Anne-Marie O'Neill  ", "Anne-Marie O'Neill"],
  ])("%s", (_label, input, expected) => {
    expect(trim(input)).toBe(expected);
  });
});