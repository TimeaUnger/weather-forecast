import { describe, expect, it } from "vitest";
import { formatWeekday } from "@/features/weather/utils/formatDate";

describe("formatWeekday", () => {
  it("returns the capitalized Hungarian weekday name", () => {
    expect(formatWeekday("2026-12-07")).toBe("Hétfő");
  });
});
