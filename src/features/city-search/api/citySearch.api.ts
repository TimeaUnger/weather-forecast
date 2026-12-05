import { httpClient } from "@/shared/api/httpClient";
import type { City, GeocodingResponse } from "../types/city.types";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

export async function searchCities(searchTerm: string, signal?: AbortSignal): Promise<City[]> {
  const response = await httpClient.get<GeocodingResponse>(GEOCODING_URL, {
    params: {
      name: searchTerm,
      count: 10,
      language: "hu",
      format: "json",
    },
    signal,
  });

  return response.data.results ?? [];
}
