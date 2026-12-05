export type WeatherIconName =
  | "sun"
  | "partly-cloudy"
  | "cloud"
  | "fog"
  | "drizzle"
  | "sleet"
  | "rain"
  | "heavy-rain"
  | "snow"
  | "thunderstorm"
  | "unknown";

interface WeatherCondition {
  description: string;
  icon: WeatherIconName;
}

const weatherConditions: Partial<Record<number, WeatherCondition>> = {
  0: { description: "Tiszta idő", icon: "sun" },
  1: { description: "Többnyire derült", icon: "partly-cloudy" },
  2: { description: "Részben felhős", icon: "partly-cloudy" },
  3: { description: "Borult", icon: "cloud" },

  45: { description: "Ködös", icon: "fog" },
  48: { description: "Zúzmarás köd", icon: "fog" },

  51: { description: "Enyhe szitálás", icon: "drizzle" },
  53: { description: "Szitálás", icon: "drizzle" },
  55: { description: "Erős szitálás", icon: "drizzle" },
  56: { description: "Enyhe ónos szitálás", icon: "sleet" },
  57: { description: "Erős ónos szitálás", icon: "sleet" },

  61: { description: "Enyhe eső", icon: "rain" },
  63: { description: "Eső", icon: "rain" },
  65: { description: "Erős eső", icon: "heavy-rain" },
  66: { description: "Enyhe ónos eső", icon: "sleet" },
  67: { description: "Erős ónos eső", icon: "sleet" },

  71: { description: "Enyhe havazás", icon: "snow" },
  73: { description: "Havazás", icon: "snow" },
  75: { description: "Erős havazás", icon: "snow" },
  77: { description: "Hószemcsék", icon: "snow" },

  80: { description: "Enyhe zápor", icon: "rain" },
  81: { description: "Zápor", icon: "rain" },
  82: { description: "Erős zápor", icon: "heavy-rain" },

  85: { description: "Enyhe hózápor", icon: "snow" },
  86: { description: "Erős hózápor", icon: "snow" },

  95: { description: "Zivatar", icon: "thunderstorm" },
  96: { description: "Zivatar enyhe jégesővel", icon: "thunderstorm" },
  99: { description: "Zivatar erős jégesővel", icon: "thunderstorm" },
};

const unknownWeather: WeatherCondition = {
  description: "Ismeretlen időjárás",
  icon: "unknown",
};

export function getWeatherCondition(code: number): WeatherCondition {
  return weatherConditions[code] ?? unknownWeather;
}
