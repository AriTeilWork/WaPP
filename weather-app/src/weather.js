const weatherFields = 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,is_day';

const conditions = [
  { codes: [0], description: 'Clear sky', icon: '☀️' },
  { codes: [1], description: 'Mainly clear', icon: '🌤️' },
  { codes: [2], description: 'Partly cloudy', icon: '⛅' },
  { codes: [3], description: 'Overcast', icon: '☁️' },
  { codes: [45, 48], description: 'Fog', icon: '🌫️' },
  { codes: [51, 53, 55], description: 'Drizzle', icon: '🌦️' },
  { codes: [56, 57], description: 'Freezing drizzle', icon: '🌨️' },
  { codes: [61, 63, 65], description: 'Rain', icon: '🌧️' },
  { codes: [66, 67], description: 'Freezing rain', icon: '🌨️' },
  { codes: [71, 73, 75, 77], description: 'Snow', icon: '🌨️' },
  { codes: [80, 81, 82], description: 'Rain showers', icon: '🌧️' },
  { codes: [85, 86], description: 'Snow showers', icon: '🌨️' },
  { codes: [95], description: 'Thunderstorm', icon: '⛈️' },
  { codes: [96, 99], description: 'Thunderstorm with hail', icon: '⛈️' },
];

async function fetchJson(url, params, signal) {
  const query = new URLSearchParams(params);
  const response = await fetch(`${url}?${query}`, { signal });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

export async function findCity(name, signal) {
  const { results } = await fetchJson('https://geocoding-api.open-meteo.com/v1/search', {
    name,
    count: 1,
    language: 'en',
  }, signal);
  const city = results?.[0];
  if (!city) {
    return null;
  }
  return {
    lat: city.latitude,
    lon: city.longitude,
    name: [city.name, city.country].filter(Boolean).join(', '),
  };
}

export async function findPlaceAt({ lat, lon }, signal) {
  const { address } = await fetchJson('https://nominatim.openstreetmap.org/reverse', {
    lat,
    lon,
    format: 'jsonv2',
    zoom: 13,
    addressdetails: 1,
  }, signal);
  if (!address) {
    return null;
  }

  const place = address.city || address.town || address.village || address.municipality || address.hamlet;
  return place ? [place, address.country_code?.toUpperCase()].filter(Boolean).join(', ') : null;
}

export async function fetchWeather({ lat, lon }, signal) {
  const { current, hourly } = await fetchJson('https://api.open-meteo.com/v1/forecast', {
    latitude: lat,
    longitude: lon,
    current: weatherFields,
    hourly: weatherFields,
    forecast_hours: 120,
    timeformat: 'unixtime',
    wind_speed_unit: 'ms',
  }, signal);

  const forecast = [];
  const firstHour = hourly.time.findIndex(time => time > current.time);
  if (firstHour >= 0) {
    for (let i = firstHour; i < hourly.time.length; i += 3) {
      forecast.push({
        time: hourly.time[i],
        temperature: hourly.temperature_2m[i],
        humidity: hourly.relative_humidity_2m[i],
        windSpeed: hourly.wind_speed_10m[i],
        weatherCode: hourly.weather_code[i],
        isDay: hourly.is_day[i],
      });
    }
  }

  return {
    current: {
      temperature: current.temperature_2m,
      humidity: current.relative_humidity_2m,
      windSpeed: current.wind_speed_10m,
      weatherCode: current.weather_code,
      isDay: current.is_day,
    },
    forecast,
  };
}

export function describeWeather(code, isDay) {
  const condition = conditions.find(({ codes }) => codes.includes(code));
  if (!condition) {
    return { description: 'Conditions unavailable', icon: '–' };
  }
  if (isDay === 0 && (code === 0 || code === 1)) {
    return { ...condition, icon: '🌙' };
  }
  return condition;
}

export function formatReading(value, unit) {
  return Number.isFinite(value) ? `${value}${unit}` : '—';
}
