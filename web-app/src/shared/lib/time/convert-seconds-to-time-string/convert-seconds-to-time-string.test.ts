import { describe, it, expect } from "vitest";

import { convertSecondsToTimeString } from "./convert-seconds-to-time-string";

describe("convertSecondsToTimeString function", () => {
  it("should convert time in seconds to clock format (00:34:23)", () => {
    const convertedTime = convertSecondsToTimeString({
      timeInSeconds: 7654,
      format: "clock",
    });

    expect(convertedTime).toBe("02:07:34");
  });

  it("should convert time in seconds to clock format with spaces around ':' symbol (00 : 34 : 23)", () => {
    const convertedTime = convertSecondsToTimeString({
      timeInSeconds: 7654,
      format: "clockWithSpaces",
    });

    expect(convertedTime).toBe("02 : 07 : 34");
  });

  describe("should convert time in seconds to compact format with unit suffixes", () => {
    it("should convert hours, minutes, seconds", () => {
      const convertedTime = convertSecondsToTimeString({
        timeInSeconds: 7654,
        format: "compactWithUnitSuffixes",
      });

      expect(convertedTime).toBe("2h 7m 34s");
    });

    it("should convert minutes and seconds (without hours)", () => {
      const convertedTime = convertSecondsToTimeString({
        timeInSeconds: 562,
        format: "compactWithUnitSuffixes",
      });

      expect(convertedTime).toBe("9m 22s");
    });

    it("should convert seconds only (without hours and minutes", () => {
      const convertedTime = convertSecondsToTimeString({
        timeInSeconds: 42,
        format: "compactWithUnitSuffixes",
      });

      expect(convertedTime).toBe("42s");
    });
  });
});
