export interface CurrentWeather {
  time: string;
  temperature_2m: number;
  weather_code: number;
}

export interface DailyWeather {
  time: string[];
  weather_code: number[];
  temperature_2m_min: number[];
  temperature_2m_max: number[];
  precipitation_probability_max: number[];
}

export interface HourlyWeather {
  time: string[];
  temperature_2m: number[];
}

export interface WeatherResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  current: CurrentWeather;
  daily: DailyWeather;
  hourly: HourlyWeather;
}
