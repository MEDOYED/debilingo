import { describe, it, expect } from "vitest";

import { convertSecondsToTimeParts } from "./convert-seconds-to-time-parts";

describe("convertSecondsToTimeParts", () => {
  it("should convert seconds to hours, minutes, seconds integer number, without decimal", () => {
    const firstTimeConvertion = convertSecondsToTimeParts(7450);
    expect(firstTimeConvertion.hours).toBe(2);
    expect(firstTimeConvertion.minutes).toBe(4);
    expect(firstTimeConvertion.seconds).toBe(10);

    const secondTimeConversion = convertSecondsToTimeParts(24634);
    expect(secondTimeConversion.hours).toBe(6);
    expect(secondTimeConversion.minutes).toBe(50);
    expect(secondTimeConversion.seconds).toBe(34);
  });
});
