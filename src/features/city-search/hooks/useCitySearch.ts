import { useQuery } from "@tanstack/react-query";
import { searchCities } from "../api/citySearch.api";
import { useDebounce } from "./useDebounce";

export function useCitySearch(searchTerm: string) {
  const normalizedSearchTerm = searchTerm.trim();
  const debouncedSearchTerm = useDebounce(normalizedSearchTerm);

  const canSearch = normalizedSearchTerm.length >= 3;
  const isDebouncing = normalizedSearchTerm !== debouncedSearchTerm;

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ["cities", debouncedSearchTerm],
    queryFn: ({ signal }) => searchCities(debouncedSearchTerm, signal),
    enabled: canSearch && !isDebouncing,
  });

  return {
    data,
    isLoading,
    isError,
    isSuccess,
    canSearch,
    isDebouncing,
  };
}
