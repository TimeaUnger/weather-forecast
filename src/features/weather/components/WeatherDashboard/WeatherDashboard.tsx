import { useEffect, useState } from "react";
import { Button, CircularProgress } from "@mui/material";
import { FiCloudOff } from "react-icons/fi";

import type { City } from "@/features/city-search/types/city.types";

import { useWeather } from "../../hooks/useWeather";
import { CurrentWeather } from "../CurrentWeather/CurrentWeather";
import { WeeklyForecast } from "../WeeklyForecast/WeeklyForecast";
import { TemperatureChart } from "../TemperatureChart/TemperatureChart";

import styles from "./WeatherDashboard.module.scss";

interface WeatherDashboardProps {
  city: City;
  onCityClick: () => void;
}

export function WeatherDashboard({ city, onCityClick }: WeatherDashboardProps) {
  const { data, isPending, isError } = useWeather(city);
  const [showSpinner, setShowSpinner] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        setShowSpinner(isPending);
      },
      isPending ? 300 : 0
    );

    return () => clearTimeout(timeout);
  }, [isPending]);

  if (isPending) {
    return (
      <main className={styles.stateContainer} aria-busy="true">
        {showSpinner && (
          <div className={styles.stateContent} role="status">
            <CircularProgress size={36} color="inherit" aria-hidden="true" />

            <p>Időjárási adatok betöltése...</p>
          </div>
        )}
      </main>
    );
  }

  if (isError && !data) {
    return (
      <main className={styles.stateContainer}>
        <div className={styles.stateContent}>
          <FiCloudOff className={styles.errorIcon} aria-hidden="true" />

          <p role="alert">Nem sikerült betölteni az időjárási adatokat.</p>

          <Button
            variant="contained"
            className={styles.errorButton}
            disableElevation
            onClick={onCityClick}
          >
            Másik város választása
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.dashboard}>
      {data && (
        <>
          <CurrentWeather cityName={city.name} weather={data.current} onCityClick={onCityClick} />

          <div className={styles.forecastContent}>
            <WeeklyForecast weather={data.daily} />

            <TemperatureChart weather={data.hourly} currentTime={data.current.time} />
          </div>

          {isError && (
            <p className={styles.refreshError} role="status">
              Az időjárási adatok frissítése nem sikerült. A korábban betöltött adatok láthatók.
            </p>
          )}
        </>
      )}
    </main>
  );
}
