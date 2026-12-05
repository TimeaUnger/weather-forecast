import { httpClient } from "@/shared/api/httpClient";
import type { WeatherResponse } from "../types/weather.types";

const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";

export async function getWeather(
  latitude: number,
  longitude: number,
  signal?: AbortSignal
): Promise<WeatherResponse> {
  const response = await httpClient.get<WeatherResponse>(WEATHER_API_URL, {
    params: {
      latitude,
      longitude,

      current: ["temperature_2m", "weather_code"].join(","),

      daily: [
        "weather_code",
        "temperature_2m_min",
        "temperature_2m_max",
        "precipitation_probability_max",
      ].join(","),

      hourly: "temperature_2m",

      forecast_days: 7,
      timezone: "auto",
    },
    signal,
  });

  return response.data;
}
