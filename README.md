# Weather Forecast App

A responsive weather forecast application built with React and TypeScript,
based on the provided Figma design.

## Live Demo

[View the live application](https://timeaunger.github.io/weather-forecast/)

## Features

- City search using the Open-Meteo Geocoding API
- Current temperature and weather conditions
- Daily minimum and maximum temperatures
- Precipitation probability
- Five-day weather forecast
- Temperature chart
- Selected city persistence using localStorage
- Loading, error and empty states
- Responsive desktop and mobile layouts
- Keyboard-accessible city search

## Tech Stack

- React
- TypeScript
- Vite
- TanStack React Query
- Axios
- Material UI
- SCSS Modules
- Chart.js
- Lucide React
- Vitest
- React Testing Library

## Getting Started

### Installation

Clone the repository and install the dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Testing

Run the tests:

```bash
npm run test -- --run
```

## Linting

```bash
npm run lint
```

## Architecture

The application follows a feature-based folder structure with a clear
separation of UI components, API services, custom hooks and TypeScript types.

TanStack React Query is used for server state management, data fetching
and caching.

## Performance

- Debounced city search
- Query caching
- Lazy loading of the city search modal
- Conditional API requests

## UX Improvement Suggestion

The current implementation follows the provided Figma design.

As a possible future enhancement, I would suggest a slightly larger font
size for the city name and a small search icon or a dedicated city
selection button. These adjustments could improve readability and make
the city selection functionality more intuitive and easier to discover.

The original design has been preserved to remain consistent with the
provided Figma specifications.

## API

Weather and location data are provided by Open-Meteo.

- [Weather Forecast API](https://open-meteo.com/en/docs)
- [Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

No API key is required.
