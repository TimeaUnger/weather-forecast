import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CurrentWeather } from "@/features/weather/components/CurrentWeather/CurrentWeather";
import type { CurrentWeather as CurrentWeatherData } from "@/features/weather/types/weather.types";

const weather: CurrentWeatherData = {
  time: "2026-12-06T12:00",
  temperature_2m: 24.7,
  weather_code: 0,
};

describe("CurrentWeather", () => {
  it("displays the city name, temperature and weather description", () => {
    render(<CurrentWeather cityName="Budapest" weather={weather} onCityClick={vi.fn()} />);

    expect(screen.getByText("Budapest")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "25 °C" })).toBeInTheDocument();
    expect(screen.getByText("Tiszta idő")).toBeInTheDocument();
  });

  it("calls onCityClick when the city button is clicked", () => {
    const onCityClick = vi.fn();

    render(<CurrentWeather cityName="Budapest" weather={weather} onCityClick={onCityClick} />);

    fireEvent.click(screen.getByRole("button", { name: "Város módosítása: Budapest" }));

    expect(onCityClick).toHaveBeenCalledTimes(1);
  });
});
