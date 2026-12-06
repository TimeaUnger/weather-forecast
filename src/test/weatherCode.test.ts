import { describe, expect, it } from "vitest";
import { getWeatherCondition } from "@/features/weather/utils/weatherCode";

describe("getWeatherCondition", () => {
  it("returns the sunny icon for clear weather", () => {
    const condition = getWeatherCondition(0);

    expect(condition.icon).toBe("sun");
  });

  it("returns the rain icon for rainy weather", () => {
    const condition = getWeatherCondition(61);

    expect(condition.icon).toBe("rain");
  });

  it("returns the fallback icon for an unknown weather code", () => {
    const condition = getWeatherCondition(999);

    expect(condition.icon).toBe("unknown");
  });
});
