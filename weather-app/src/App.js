import React, { useCallback, useEffect, useRef, useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherInfo from './components/WeatherInfo';
import WeatherForecast from './components/WeatherForecast';
import MyMap from './components/Map';
import { fetchWeather, findCity, findPlaceAt } from './weather';
import './App.css';

const initialLocation = { lat: 51.505, lon: -0.09, name: 'London' };

const App = () => {
  const [location, setLocation] = useState(initialLocation);
  const [mapPosition, setMapPosition] = useState(initialLocation);
  const [locationStatus, setLocationStatus] = useState(null);
  const [weather, setWeather] = useState(null);
  const [weatherError, setWeatherError] = useState(null);
  const [forecastView, setForecastView] = useState('cards');
  const locationRequest = useRef(0);

  const selectLocation = useCallback((selection) => {
    locationRequest.current += 1;
    setLocationStatus(null);
    setLocation(selection);
    if (!selection.q) {
      setMapPosition(selection);
    }
  }, []);

  function locateDevice() {
    if (!navigator.geolocation) {
      setLocationStatus('error');
      return;
    }

    const request = ++locationRequest.current;
    setLocationStatus('pending');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (request === locationRequest.current) {
          selectLocation({ lat: coords.latitude, lon: coords.longitude, name: 'My location' });
        }
      },
      () => {
        if (request === locationRequest.current) {
          setLocationStatus('error');
        }
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  }

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setWeatherError(null);

    async function loadWeather() {
      try {
        const position = location.q ? await findCity(location.q, signal) : location;
        if (signal.aborted) {
          return;
        }
        if (!position) {
          setWeatherError('City not found. Try another name.');
          return;
        }

        const placeRequest = position.name ? null : findPlaceAt(position, signal).catch(() => null);
        const data = await fetchWeather(position, signal);
        if (signal.aborted) {
          return;
        }

        const name = position.name ?? `${position.lat.toFixed(2)}°, ${position.lon.toFixed(2)}°`;
        setWeather({ ...data, name });
        if (location.q) {
          setMapPosition(position);
        }

        if (placeRequest) {
          const place = await placeRequest;
          if (place && !signal.aborted) {
            setWeather({ ...data, name: place });
            setMapPosition({ ...position, name: place });
          }
        }
      } catch {
        if (!signal.aborted) {
          setWeatherError('Could not load weather for this location.');
        }
      }
    }

    loadWeather();
    return () => controller.abort();
  }, [location]);

  return (
    <div className="cards">
      <SearchBar
        onSearch={city => selectLocation({ q: city })}
        onLocate={locateDevice}
        locationStatus={locationStatus}
      />
      <MyMap position={mapPosition} onSelect={selectLocation} />
      {weatherError ? (
        <p className="weather" role="status">{weatherError}</p>
      ) : (
        <>
          <WeatherInfo weatherData={weather?.current} name={weather?.name} />
          <WeatherForecast
            forecastData={weather?.forecast}
            view={forecastView}
            onViewChange={setForecastView}
          />
        </>
      )}
      <footer className="weather-attribution">Weather data by <a href="https://open-meteo.com/">Open-Meteo</a></footer>
    </div>
  );
};

export default App;
