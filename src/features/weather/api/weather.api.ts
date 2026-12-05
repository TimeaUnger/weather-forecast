import type { WeatherResponse } from "../types/weather.types";

const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";

export async function getWeather(
  latitude: number,
  longitude: number,
  signal?: AbortSignal
): Promise<WeatherResponse> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "weather_code",
      "wind_speed_10m",
    ].join(","),
    timezone: "auto",
  });

  const response = await fetch(`${WEATHER_API_URL}?${params}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error("Nem sikerült lekérni az időjárási adatokat.");
  }

  return response.json();
}
