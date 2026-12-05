import { useState } from "react";
import { CitySearchModal } from "@/features/city-search/components/CitySearchModal/CitySearchModal";
import { useSelectedCity } from "@/features/city-search/hooks/useSelectedCity";
import { WeatherDashboard } from "@/features/weather/components/WeatherDashboard/WeatherDashboard";
import { Footer } from "@/components/Footer/Footer";
import styles from "./App.module.scss";

export default function App() {
  const { selectedCity, selectCity, storageError } = useSelectedCity();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const isModalOpen = !selectedCity || isSearchOpen;

  return (
    <div className={styles.app}>
      {selectedCity && (
        <WeatherDashboard city={selectedCity} onCityClick={() => setIsSearchOpen(true)} />
      )}

      {storageError && (
        <p role="status">A kiválasztott várost nem sikerült elmenteni a böngészőben.</p>
      )}

      <CitySearchModal
        open={isModalOpen}
        canClose={!!selectedCity}
        onClose={() => setIsSearchOpen(false)}
        onSelect={(city) => {
          selectCity(city);
          setIsSearchOpen(false);
        }}
      />
      <Footer />
    </div>
  );
}
