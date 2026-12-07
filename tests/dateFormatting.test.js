import { describe, expect, test } from "vitest";
import {
  formatISO,
  formatDate,
} from "../src/dates/formatDateUtils.js";

describe("formatISO — transaction timestamps", () => {
  test.each([
    [
      "ordinary UTC timestamp",
      "2026-12-07T12:30:45Z",
      "2026-12-07T12:30:45.000Z",
    ],
    [
      "preserves milliseconds",
      "2026-12-07T12:30:45.123Z",
      "2026-12-07T12:30:45.123Z",
    ],
    [
      "midnight",
      "2026-12-07T00:00:00Z",
      "2026-12-07T00:00:00.000Z",
    ],
    [
      "positive timezone offset",
      "2026-12-07T14:30:00+02:00",
      "2026-12-07T12:30:00.000Z",
    ],
    [
      "negative timezone offset",
      "2026-12-07T07:30:00-05:00",
      "2026-12-07T12:30:00.000Z",
    ],
    [
      "offset crosses into the previous year",
      "2026-01-01T00:30:00+02:00",
      "2025-12-31T22:30:00.000Z",
    ],
    [
      "leap day",
      "2024-02-29T12:00:00Z",
      "2024-02-29T12:00:00.000Z",
    ],
    [
      "Unix epoch",
      "1970-01-01T00:00:00Z",
      "1970-01-01T00:00:00.000Z",
    ],
  ])("%s", (_label, input, expected) => {
    expect(formatISO(new Date(input))).toBe(expected);
  });

  // Characterize invalid-date handling; do not silently invent a timestamp.
  test("throws RangeError for an invalid Date", () => {
    expect(() => formatISO(new Date(NaN))).toThrow(RangeError);
  });

  test("does not change the original Date", () => {
    const date = new Date("2026-12-07T12:30:45.123Z");
    const originalTimestamp = date.getTime();

    formatISO(date);

    expect(date.getTime()).toBe(originalTimestamp);
  });
});

describe("formatDate — local transaction dates", () => {
  // Month inputs below are 1–12; the Date constructor uses 0–11.
  // Local constructors match this function's local-calendar contract.
  test.each([
    ["single-digit month and day", 2026, 1, 5, "2026-01-05"],
    ["two-digit month and day", 2026, 12, 17, "2026-12-17"],
    ["single-digit day in October", 2026, 10, 9, "2026-10-09"],
    ["first day of the year", 2026, 1, 1, "2026-01-01"],
    ["last day of the year", 2026, 12, 31, "2026-12-31"],
    ["leap day", 2024, 2, 29, "2024-02-29"],
    ["February in a non-leap year", 2025, 2, 28, "2025-02-28"],
    ["first day after February", 2024, 3, 1, "2024-03-01"],
  ])("%s", (_label, year, month, day, expected) => {
    const date = new Date(year, month - 1, day, 12, 30, 45);

    expect(formatDate(date)).toBe(expected);
  });

  test("does not change the original Date", () => {
    const date = new Date(2026, 11, 7, 12, 30, 45);
    const originalTimestamp = date.getTime();

    formatDate(date);

    expect(date.getTime()).toBe(originalTimestamp);
  });
});