import { skipToken, useQuery } from "@tanstack/react-query";
import type { City } from "@/features/city-search/types/city.types";
import { getWeather } from "../api/weather.api";

export function useWeather(city: City | null) {
  return useQuery({
    queryKey: ["weather", city?.latitude, city?.longitude],
    queryFn: city ? ({ signal }) => getWeather(city.latitude, city.longitude, signal) : skipToken,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });
}
