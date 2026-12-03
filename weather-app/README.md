# WaPP Weather App

WaPP is a React weather dashboard. Search for a city to see its current weather and a five-day forecast in three-hour intervals. The app opens on London and includes an interactive OpenStreetMap map.

## Features

- Search for a city by name, or select **Use my location** and allow browser location access to load your local weather.
- View current conditions, temperature in °C, humidity in %, and wind speed in m/s.
- Scroll through forecast cards showing the date, time, conditions, temperature, humidity, and wind speed. Forecast times follow your browser’s time zone.
- Pan and zoom the map, search for a place, or click a point. The marker follows the location whose weather you select.

## Run locally

You’ll need Node.js, npm, and an internet connection for weather data and map tiles. The steps below were verified with Node.js 24 and npm 11.

```bash
git clone https://github.com/AriTeilWork/WaPP.git
cd WaPP/weather-app
npm ci
cp .env.example .env.local
```

Set `REACT_APP_OPENWEATHER_API_KEY` in `.env.local`, run `npm start`, and open [http://localhost:3000](http://localhost:3000). [OpenWeather API keys](https://home.openweathermap.org/api_keys)

Git ignores `.env.local`. The app uses the key in browser requests, so anyone using a deployed build that includes a key can see it.

## Commands

| Command | What it does |
| --- | --- |
| `npm start` | Starts the development server. |
| `npm run build` | Creates the production build in `build/`. |
| `npm test` | Runs the Jest test suite in watch mode. |
| `npm test -- --watch=false` | Runs all tests once. |

The tests use mocked OpenWeather responses to check the default forecast, device-location lookup, and startup without an API key.

## Tech stack and source layout

The app uses React 18 and Create React App, Leaflet and React Leaflet for the map, OpenStreetMap for tiles, and Nominatim for the map’s place search. Weather data comes from two OpenWeather endpoints. [Current Weather API](https://openweathermap.org/api/current) · [5 Day / 3 Hour Forecast API](https://openweathermap.org/api/forecast5)

| Path | Role |
| --- | --- |
| [`src/App.js`](src/App.js) | Manages the selected coordinates and fetches weather data. |
| [`src/components/SearchBar.js`](src/components/SearchBar.js) | Handles city search. |
| [`src/components/Map.js`](src/components/Map.js) | Sets up the map, tile layer, marker, and place search. |
| [`src/components/WeatherInfo.js`](src/components/WeatherInfo.js) | Displays current conditions. |
| [`src/components/WeatherForecast.js`](src/components/WeatherForecast.js) and [`WeatherCard.js`](src/components/WeatherCard.js) | Sort and render the forecast. |
