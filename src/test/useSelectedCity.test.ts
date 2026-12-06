import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useSelectedCity } from "@/features/city-search/hooks/useSelectedCity";
import type { City } from "@/features/city-search/types/city.types";

const STORAGE_KEY = "weather-forecast:selected-city";

const city: City = {
  id: 3054643,
  name: "Budapest",
  latitude: 47.4979,
  longitude: 19.0402,
};

describe("useSelectedCity", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns null when no city is stored", () => {
    const { result } = renderHook(() => useSelectedCity());

    expect(result.current.selectedCity).toBeNull();
  });

  it("restores the previously stored city", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(city));

    const { result } = renderHook(() => useSelectedCity());

    expect(result.current.selectedCity).toEqual(city);
  });

  it("updates and stores the selected city", () => {
    const { result } = renderHook(() => useSelectedCity());

    act(() => {
      result.current.selectCity(city);
    });

    expect(result.current.selectedCity).toEqual(city);
    expect(localStorage.getItem(STORAGE_KEY)).toBe(JSON.stringify(city));
  });
});
