# WaPP Weather App

WaPP is a React weather dashboard. Search for a city to see its current weather and a five-day forecast in three-hour intervals. The app opens on London and includes an interactive OpenStreetMap map.

## Features

- Search for a city by name to see the city and country in the weather card. Select **Use my location** and allow browser location access to load your local weather.
- View current conditions, temperature in °C, humidity in %, and wind speed in m/s.
- Switch between **Cards** and **List** for the five-day forecast. Both show the date, time, conditions, temperature, humidity, and wind speed. Forecast times follow your browser’s time zone.
- Pan and zoom the map, search for a place, or click a point. The marker follows the location whose weather you select.

## Run locally

You’ll need Node.js, npm, and an internet connection for weather data and map tiles. The steps below were verified with Node.js 24 and npm 11.

```bash
git clone https://github.com/AriTeilWork/WaPP.git
cd WaPP/weather-app
npm ci
npm start
```

Open the app at [http://localhost:3000](http://localhost:3000). The app uses Open-Meteo's free API for non-commercial projects without an API key. [Open-Meteo terms](https://open-meteo.com/en/terms)

## Commands

| Command | What it does |
| --- | --- |
| `npm start` | Starts the development server. |
| `npm run build` | Creates the production build in `build/`. |
| `npm test` | Runs the Jest test suite in watch mode. |
| `npm test -- --watch=false` | Runs all tests once. |

The tests use mocked Open-Meteo responses to check the default forecast, city search, and device-location lookup.

## Tech stack and source layout

The app uses React 18 and Create React App, Leaflet and React Leaflet for the map, OpenStreetMap for tiles, and Nominatim for the map’s place search. Open-Meteo provides current conditions and hourly forecasts, which the app displays in three-hour steps. It also resolves city names in the search bar. [Forecast API](https://open-meteo.com/en/docs) · [Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

| Path | Role |
| --- | --- |
| [`src/App.js`](src/App.js) | Manages the selected location and weather requests. |
| [`src/weather.js`](src/weather.js) | Queries Open-Meteo and converts its responses for the weather UI. |
| [`src/components/SearchBar.js`](src/components/SearchBar.js) | Handles city search. |
| [`src/components/Map.js`](src/components/Map.js) | Sets up the map, tile layer, marker, and place search. |
| [`src/components/WeatherInfo.js`](src/components/WeatherInfo.js) | Displays current conditions. |
| [`src/components/WeatherForecast.js`](src/components/WeatherForecast.js) and [`WeatherCard.js`](src/components/WeatherCard.js) | Render three-hour forecast cards. |
