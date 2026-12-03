# WaPP

I built WaPP for fun to see how a few APIs could fit together in a little React weather app. Search for a city, click a spot on the map, or use your device location to see the current weather and a five-day forecast in three-hour steps.

## APIs and services I used

- **OpenWeather** supplies current conditions by city or coordinates and the five-day forecast. [Current Weather API](https://openweathermap.org/api/current) · [5 Day / 3 Hour Forecast API](https://openweathermap.org/api/forecast5)
- **Nominatim** powers the place search inside the map. [Nominatim](https://nominatim.org/)
- **OpenStreetMap** supplies the map tiles, which I display with Leaflet. [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
- **Icons8** supplies the wind and humidity icons. [Icons8](https://icons8.com/)

## Run locally

From the repository root, run the following with Node.js and npm installed.

```bash
cd weather-app
npm ci
cp .env.example .env.local
```

Set `REACT_APP_OPENWEATHER_API_KEY` in `.env.local`, run `npm start`, and open [http://localhost:3000](http://localhost:3000). [App setup and commands](weather-app/README.md)

## License

WaPP's source code is available under the [MIT License](LICENSE).
