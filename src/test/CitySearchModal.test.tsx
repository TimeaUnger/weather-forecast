import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CitySearchModal } from "@/features/city-search/components/CitySearchModal/CitySearchModal";
import { useCitySearch } from "@/features/city-search/hooks/useCitySearch";
import type { City } from "@/features/city-search/types/city.types";

vi.mock("@/features/city-search/hooks/useCitySearch");

const mockedUseCitySearch = vi.mocked(useCitySearch);

const city: City = {
  id: 3054643,
  name: "Budapest",
  latitude: 47.4979,
  longitude: 19.0402,
  country: "Magyarország",
};

const defaultSearchState = {
  data: undefined,
  canSearch: false,
  isDebouncing: false,
  isLoading: false,
  isError: false,
  isSuccess: false,
};

describe("CitySearchModal", () => {
  it("displays the search input and initial message", () => {
    mockedUseCitySearch.mockReturnValue(defaultSearchState);

    render(<CitySearchModal open={true} canClose={false} onClose={vi.fn()} onSelect={vi.fn()} />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Város neve" })).toBeInTheDocument();
    expect(screen.getByText("Adj meg legalább 3 karaktert.")).toBeInTheDocument();
  });

  it("displays search results and selects a city", () => {
    mockedUseCitySearch.mockReturnValue({
      ...defaultSearchState,
      data: [city],
      canSearch: true,
      isSuccess: true,
    });

    const onSelect = vi.fn();

    render(<CitySearchModal open={true} canClose={false} onClose={vi.fn()} onSelect={onSelect} />);

    fireEvent.click(screen.getByText("Budapest"));

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(city);
  });

  it("displays a message when no cities are found", () => {
    mockedUseCitySearch.mockReturnValue({
      ...defaultSearchState,
      data: [],
      canSearch: true,
      isSuccess: true,
    });

    render(<CitySearchModal open={true} canClose={false} onClose={vi.fn()} onSelect={vi.fn()} />);

    expect(screen.getByText("Nincs találat.")).toBeInTheDocument();
  });
});
