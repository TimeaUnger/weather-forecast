import { useState } from "react";
import type { City } from "../types/city.types";

const STORAGE_KEY = "weather-forecast:selected-city";

function getStoredCity(): City | null {
  try {
    const storedCity = localStorage.getItem(STORAGE_KEY);

    if (!storedCity) {
      return null;
    }

    const city: City = JSON.parse(storedCity);

    if (
      typeof city?.id !== "number" ||
      typeof city?.name !== "string" ||
      typeof city?.latitude !== "number" ||
      typeof city?.longitude !== "number"
    ) {
      return null;
    }

    return city;
  } catch {
    return null;
  }
}

export function useSelectedCity() {
  const [selectedCity, setSelectedCity] = useState<City | null>(getStoredCity);

  function selectCity(city: City) {
    setSelectedCity(city);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(city));
    } catch (error) {
      console.warn("Failed to save selected city.", error);
    }
  }

  return {
    selectedCity,
    selectCity,
  };
}
