import type { City } from "@/features/city-search/types/city.types";

import { useWeather } from "../../hooks/useWeather";

import styles from "./WeatherDashboard.module.scss";

interface WeatherDashboardProps {
  city: City;
  onCityClick: () => void;
}

export function WeatherDashboard({ city, onCityClick }: WeatherDashboardProps) {
  const { data, isPending, isError, refetch } = useWeather(city);

  return (
    <main className={styles.dashboard}>
      <button type="button" className={styles.cityButton} onClick={onCityClick}>
        {city.name}
      </button>

      {isPending && <p role="status">Időjárási adatok betöltése...</p>}

      {isError && (
        <div role="alert">
          <p>Nem sikerült betölteni az időjárási adatokat.</p>

          <button type="button" onClick={() => refetch()}>
            Próbáld újra
          </button>
        </div>
      )}

      {data && (
        <section className={styles.weather}>
          <h1>{data.current.temperature_2m} °C</h1>

          <p>Hőérzet: {data.current.apparent_temperature} °C</p>

          <p>Páratartalom: {data.current.relative_humidity_2m}%</p>

          <p>Szélsebesség: {data.current.wind_speed_10m} km/h</p>

          <p>Időjárási kód: {data.current.weather_code}</p>
        </section>
      )}
    </main>
  );
}
