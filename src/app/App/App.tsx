import { lazy, Suspense, useState } from "react";
import { useSelectedCity } from "@/features/city-search/hooks/useSelectedCity";
import type { City } from "@/features/city-search/types/city.types";
import { WeatherDashboard } from "@/features/weather/components/WeatherDashboard/WeatherDashboard";
import { Footer } from "@/components/Footer/Footer";
import styles from "./App.module.scss";

const CitySearchModal = lazy(() =>
  import("@/features/city-search/components/CitySearchModal/CitySearchModal").then((module) => ({
    default: module.CitySearchModal,
  }))
);

export default function App() {
  const { selectedCity, selectCity } = useSelectedCity();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const isModalOpen = !selectedCity || isSearchOpen;

  function handleCitySelect(city: City) {
    selectCity(city);
    setIsSearchOpen(false);
  }

  return (
    <div className={styles.app}>
      {selectedCity && (
        <WeatherDashboard city={selectedCity} onCityClick={() => setIsSearchOpen(true)} />
      )}

      {isModalOpen && (
        <Suspense fallback={null}>
          <CitySearchModal
            open={isModalOpen}
            canClose={!!selectedCity}
            onClose={() => setIsSearchOpen(false)}
            onSelect={handleCitySelect}
          />
        </Suspense>
      )}

      <Footer />
    </div>
  );
}
