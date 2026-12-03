import React, { useCallback, useEffect, useRef, useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherInfo from './components/WeatherInfo';
import WeatherForecast from './components/WeatherForecast';
import MyMap from './components/Map';
import './App.css';

const initialLocation = { lat: 51.505, lon: -0.09 };

async function fetchWeather(endpoint, location, apiKey, signal) {
  const query = new URLSearchParams({ ...location, units: 'metric', appid: apiKey });
  const response = await fetch(`https://api.openweathermap.org/data/2.5/${endpoint}?${query}`, { signal });
  if (!response.ok) {
    throw new Error(`OpenWeather request failed (${response.status})`);
  }
  return response.json();
}

const App = () => {
  const [location, setLocation] = useState(initialLocation);
  const [mapPosition, setMapPosition] = useState(initialLocation);
  const [locationStatus, setLocationStatus] = useState(null);
  const [weather, setWeather] = useState(null);
  const [hasError, setHasError] = useState(false);
  const locationRequest = useRef(0);
  const apiKey = process.env.REACT_APP_OPENWEATHER_API_KEY?.trim();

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
          selectLocation({ lat: coords.latitude, lon: coords.longitude });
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
    if (!apiKey) {
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    setHasError(false);

    async function loadWeather() {
      try {
        const currentRequest = fetchWeather('weather', location, apiKey, signal);
        const forecastLocation = location.q ? (await currentRequest).coord : location;
        const forecastRequest = fetchWeather('forecast', forecastLocation, apiKey, signal);
        const [current, forecast] = await Promise.all([currentRequest, forecastRequest]);
        if (!signal.aborted) {
          setWeather({ current, forecast });
          if (location.q) {
            setMapPosition(forecastLocation);
          }
        }
      } catch {
        if (!signal.aborted) {
          setHasError(true);
        }
      }
    }

    loadWeather();
    return () => controller.abort();
  }, [apiKey, location]);

  let status;
  if (!apiKey) {
    status = 'Set REACT_APP_OPENWEATHER_API_KEY in .env.local to load weather.';
  } else if (hasError) {
    status = 'Could not load weather for this location.';
  }

  return (
    <div className="cards">
      <SearchBar
        onSearch={city => selectLocation({ q: city })}
        onLocate={locateDevice}
        locationStatus={locationStatus}
      />
      <MyMap position={mapPosition} onSelect={selectLocation} />
      {status ? (
        <p className="weather" role="status">{status}</p>
      ) : (
        <>
          <WeatherInfo weatherData={weather?.current} />
          <WeatherForecast forecastData={weather?.forecast} />
        </>
      )}
    </div>
  );
};

export default App;
