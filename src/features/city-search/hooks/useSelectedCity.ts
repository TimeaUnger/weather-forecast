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

    if (typeof city?.latitude !== "number" || typeof city?.longitude !== "number") {
      return null;
    }

    return city;
  } catch {
    return null;
  }
}

export function useSelectedCity() {
  const [selectedCity, setSelectedCity] = useState<City | null>(getStoredCity);
  const [storageError, setStorageError] = useState(false);

  function selectCity(city: City) {
    setSelectedCity(city);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(city));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  return {
    selectedCity,
    selectCity,
    storageError,
  };
}
