import { useState } from "react";
import { CitySearchModal } from "@/features/city-search/components/CitySearchModal/CitySearchModal";
import type { City } from "@/features/city-search/types/city.types";
import { useSelectedCity } from "@/features/city-search/hooks/useSelectedCity";
import styles from "./App.module.scss";

export default function App() {
  const { selectedCity, selectCity, storageError } = useSelectedCity();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const isModalOpen = !selectedCity || isSearchOpen;

  function handleCitySelect(city: City) {
    selectCity(city);
    setIsSearchOpen(false);
  }

  return (
    <div className={styles.app}>
      <button type="button" onClick={() => setIsSearchOpen(true)}>
        {selectedCity?.name ?? "Város kiválasztása"}
      </button>

      {storageError && (
        <p role="status">A kiválasztott várost nem sikerült elmenteni a böngészőben.</p>
      )}

      <CitySearchModal
        open={isModalOpen}
        canClose={selectedCity !== null}
        onClose={() => setIsSearchOpen(false)}
        onSelect={handleCitySelect}
      />
    </div>
  );
}
