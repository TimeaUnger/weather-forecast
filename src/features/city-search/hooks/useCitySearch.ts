import { useQuery } from "@tanstack/react-query";
import { searchCities } from "../api/citySearch.api";
import { useDebounce } from "./useDebounce";

export function useCitySearch(searchTerm: string) {
  const normalizedSearchTerm = searchTerm.trim();
  const debouncedSearchTerm = useDebounce(normalizedSearchTerm);

  const canSearch = normalizedSearchTerm.length >= 3;
  const isDebouncing = normalizedSearchTerm !== debouncedSearchTerm;

  const query = useQuery({
    queryKey: ["cities", debouncedSearchTerm],
    queryFn: ({ signal }) => searchCities(debouncedSearchTerm, signal),
    enabled: canSearch && !isDebouncing,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  return {
    ...query,
    canSearch,
    isDebouncing,
  };
}
