import type { DailyWeather } from "../../types/weather.types";
import { formatWeekday } from "../../utils/formatDate";
import { WeatherIcon } from "../WeatherIcon/WeatherIcon";
import styles from "./WeeklyForecast.module.scss";

interface WeeklyForecastProps {
  weather: DailyWeather;
}

export function WeeklyForecast({ weather }: WeeklyForecastProps) {
  return (
    <section className={styles.weeklyForecast}>
      <h2 className={styles.title}>7 napos előrejelzés</h2>

      <ul className={styles.forecastList}>
        {weather.time.map((date, index) => (
          <li key={date} className={styles.forecastRow}>
            <span className={styles.day}>{formatWeekday(date)}</span>

            <WeatherIcon code={weather.weather_code[index]} />

            <span className={styles.precipitation}>
              {weather.precipitation_probability_max[index]}%
            </span>

            <span className={styles.temperature}>
              {Math.round(weather.temperature_2m_min[index])} °C /{" "}
              {Math.round(weather.temperature_2m_max[index])} °C
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
