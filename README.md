# WaPP

Hey friends! WaPP is one of dozens of little projects I built for fun. I couldn't resist bringing it back to life and tidying it up a bit. Feel free to use it as a learning example of how to integrate several APIs in a React app.

Search for a city, click a spot on the map, or use your device location to see the current weather and a five-day forecast in three-hour steps.

## APIs and services I used

- **Open-Meteo** provides weather data and city search without an API key for non-commercial use. [Forecast API](https://open-meteo.com/en/docs) · [Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- **Nominatim** powers the place search inside the map. [Nominatim](https://nominatim.org/)
- **OpenStreetMap** supplies the map tiles, which I display with Leaflet. [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)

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


https://github.com/user-attachments/assets/006ef3a3-5eb5-4cf6-9952-f4ebc02ea82f

