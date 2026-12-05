import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

describe("Test environment", () => {
  it("renders a heading", () => {
    render(<h1>Weather Forecast</h1>);

    expect(
      screen.getByRole("heading", {
        name: "Weather Forecast",
      })
    ).toBeInTheDocument();
  });
});
