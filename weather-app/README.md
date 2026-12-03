# WaPP Weather App

WaPP is a React weather dashboard. Search for a city to see its current weather and a five-day forecast in three-hour intervals. The app opens on London and includes an interactive OpenStreetMap map.

## Features

- Search for a city by name using the **Search** button above the map.
- View current conditions, temperature in °C, humidity in %, and wind speed in m/s.
- Scroll through forecast cards showing the date, time, conditions, temperature, humidity, and wind speed. Forecast times follow your browser’s time zone.
- Explore the map by panning, zooming, or using its place search.

Use the city search above the map to update weather data. Clicking the map recenters it. Weather lookup from map clicks currently fails because Leaflet provides `lng` and the app reads `lon`.

## Run locally

You’ll need Node.js, npm, and an internet connection for weather data and map tiles. The steps below were verified with Node.js 24 and npm 11.

```bash
git clone https://github.com/AriTeilWork/WaPP.git
cd WaPP/weather-app
npm ci
npm start
```

Open the app at [http://localhost:3000](http://localhost:3000).

Weather data requires an active OpenWeather API key. The app reads it from `apiKey` in `src/App.js` and sends it from the browser with each weather request. If the API returns `401`, replace the value locally with an active key from your account. [OpenWeather API keys](https://home.openweathermap.org/api_keys)

## Commands

| Command | What it does |
| --- | --- |
| `npm start` | Starts the development server. |
| `npm run build` | Creates the production build in `build/`. |
| `npm test` | Runs the Jest test suite in watch mode. |

The current test suite stops at the `react-leaflet` import because the Jest configuration cannot load its ES modules.

## Tech stack and source layout

The app uses React 18 and Create React App, Leaflet and React Leaflet for the map, OpenStreetMap for tiles, and Nominatim for the map’s place search. Weather data comes from two OpenWeather endpoints. [Current Weather API](https://openweathermap.org/api/current) · [5 Day / 3 Hour Forecast API](https://openweathermap.org/api/forecast5)

| Path | Role |
| --- | --- |
| [`src/App.js`](src/App.js) | Manages the selected coordinates and fetches weather data. |
| [`src/components/SearchBar.js`](src/components/SearchBar.js) | Handles city search. |
| [`src/components/Map.js`](src/components/Map.js) | Sets up the map, tile layer, marker, and place search. |
| [`src/components/WeatherInfo.js`](src/components/WeatherInfo.js) | Displays current conditions. |
| [`src/components/WeatherForecast.js`](src/components/WeatherForecast.js) and [`WeatherCard.js`](src/components/WeatherCard.js) | Sort and render the forecast. |
