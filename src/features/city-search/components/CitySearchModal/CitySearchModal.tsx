import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  List,
  ListItemButton,
  ListItemText,
  CircularProgress,
  Alert,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

import { useCitySearch } from "../../hooks/useCitySearch";
import type { City } from "../../types/city.types";

import styles from "./CitySearchModal.module.scss";

interface CitySearchModalProps {
  open: boolean;
  canClose: boolean;
  onClose: () => void;
  onSelect: (city: City) => void;
}

export function CitySearchModal({ open, canClose, onClose, onSelect }: CitySearchModalProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const {
    data: cities = [],
    canSearch,
    isDebouncing,
    isLoading,
    isError,
    isSuccess,
  } = useCitySearch(searchTerm);

  const isSearching = isDebouncing || isLoading;

  function handleClose() {
    if (canClose) {
      setSearchTerm("");
      onClose();
    }
  }

  function handleSelect(city: City) {
    setSearchTerm("");
    onSelect(city);
  }

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
      <DialogTitle>Város keresése</DialogTitle>

      <DialogContent>
        <TextField
          className={styles.searchInput}
          autoFocus
          fullWidth
          size="small"
          placeholder="Írd be a város nevét"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            },
            htmlInput: {
              "aria-label": "Város neve",
            },
          }}
        />

        <div className={styles.results}>
          {!canSearch ? (
            <p className={styles.message}>Adj meg legalább 3 karaktert.</p>
          ) : isSearching ? (
            <div className={styles.loading}>
              <CircularProgress size={24} />
            </div>
          ) : isError ? (
            <Alert severity="error">A keresés sikertelen. Próbáld újra!</Alert>
          ) : isSuccess && cities.length === 0 ? (
            <p className={styles.message}>Nincs találat.</p>
          ) : (
            <List disablePadding>
              {cities.map((city) => (
                <ListItemButton key={city.id} divider onClick={() => handleSelect(city)}>
                  <ListItemText
                    primary={city.name}
                    secondary={[city.admin1, city.country].filter(Boolean).join(", ")}
                  />
                </ListItemButton>
              ))}
            </List>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
