# WaPP Weather App

Current weather and a five-day forecast for the location you pick. [Live demo](https://ariteilwork.github.io/WaPP/)

## Run locally

With Node.js and npm installed, run these commands from the repository root.

```bash
cd weather-app
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). Open-Meteo works without an API key for non-commercial use. [Terms](https://open-meteo.com/en/terms)

## Test and build

- `npm test -- --watch=false` runs the tests once.
- `npm run build` writes the production build to `build/`.
