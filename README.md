# WaPP

I built WaPP for fun to see how a few APIs could fit together in a little React weather app. Search for a city, click a spot on the map, or use your device location to see the current weather and a five-day forecast in three-hour steps.

## APIs and services I used

- **Open-Meteo** provides weather data and city search without an API key for non-commercial use. [Forecast API](https://open-meteo.com/en/docs) · [Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- **Nominatim** powers the place search inside the map. [Nominatim](https://nominatim.org/)
- **OpenStreetMap** supplies the map tiles, which I display with Leaflet. [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
- **Icons8** supplies the wind and humidity icons. [Icons8](https://icons8.com/)

## Run locally

From the repository root, run the following with Node.js and npm installed.

```bash
cd weather-app
npm ci
npm start
```

Open the app at [http://localhost:3000](http://localhost:3000). [App setup and commands](weather-app/README.md)

## License

WaPP's source code is available under the [MIT License](LICENSE).
