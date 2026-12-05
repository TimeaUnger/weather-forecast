import type { CurrentWeather as CurrentWeatherData } from "../../types/weather.types";
import { getWeatherCondition } from "../../utils/weatherCode";
import styles from "./CurrentWeather.module.scss";

interface CurrentWeatherProps {
  cityName: string;
  weather: CurrentWeatherData;
  onCityClick: () => void;
}

export function CurrentWeather({ cityName, weather, onCityClick }: CurrentWeatherProps) {
  const { description } = getWeatherCondition(weather.weather_code);

  return (
    <section className={styles.currentWeather}>
      <button
        type="button"
        className={styles.cityButton}
        onClick={onCityClick}
        aria-label={`Város módosítása: ${cityName}`}
      >
        {cityName}
      </button>

      <h1 className={styles.temperature}>{Math.round(weather.temperature_2m)} °C</h1>

      <p className={styles.description}>{description}</p>
    </section>
  );
}
