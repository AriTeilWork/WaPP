import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const originalFetch = global.fetch;
const originalGeolocation = Object.getOwnPropertyDescriptor(navigator, 'geolocation');
const firstHour = 1735689600;
const hours = Array.from({ length: 120 }, (_, index) => firstHour + index * 3600);
const forecastFixture = {
  current: {
    time: firstHour + 900,
    temperature_2m: 12,
    relative_humidity_2m: 72,
    wind_speed_10m: 3,
    weather_code: 0,
    is_day: 1,
  },
  hourly: {
    time: hours,
    temperature_2m: hours.map((_, index) => 14 + index),
    relative_humidity_2m: hours.map(() => 72),
    wind_speed_10m: hours.map(() => 3),
    weather_code: hours.map(() => 0),
    is_day: hours.map(() => 1),
  },
};

function mockOpenMeteo(cities = [], address) {
  global.fetch = jest.fn(async request => {
    const { pathname } = new URL(request);
    if (pathname === '/v1/search') {
      return { ok: true, json: async () => ({ results: cities }) };
    }
    if (pathname === '/v1/forecast') {
      return { ok: true, json: async () => forecastFixture };
    }
    if (pathname === '/reverse') {
      return { ok: true, json: async () => ({ address }) };
    }
    throw new Error(`Unexpected request: ${pathname}`);
  });
}

function requestedUrls() {
  return global.fetch.mock.calls.map(([url]) => new URL(url));
}

afterEach(() => {
  global.fetch = originalFetch;
  if (originalGeolocation) {
    Object.defineProperty(navigator, 'geolocation', originalGeolocation);
  } else {
    delete navigator.geolocation;
  }
});

test('loads the default weather without a key and shows a three-hour forecast', async () => {
  mockOpenMeteo();
  render(<App />);

  expect(await screen.findByRole('heading', { name: 'London' })).toBeInTheDocument();
  expect(screen.getByText('Humidity')).toBeInTheDocument();
  expect(screen.getByText('Wind speed')).toBeInTheDocument();
  expect(screen.getByText('12°C')).toBeInTheDocument();
  expect(screen.getByText('15°C')).toBeInTheDocument();
  expect(screen.getByText('18°C')).toBeInTheDocument();
  expect(screen.queryByText('14°C')).not.toBeInTheDocument();
  expect(screen.queryByText('16°C')).not.toBeInTheDocument();
  expect(screen.getAllByRole('img', { name: 'Clear sky' })).toHaveLength(40);
  expect(screen.getAllByRole('img', { name: 'Wind speed' })).toHaveLength(40);
  expect(screen.getAllByRole('img', { name: 'Humidity' })).toHaveLength(40);

  const [request] = requestedUrls();
  expect(global.fetch).toHaveBeenCalledTimes(1);
  expect(request.origin).toBe('https://api.open-meteo.com');
  expect(request.searchParams.get('latitude')).toBe('51.505');
  expect(request.searchParams.get('longitude')).toBe('-0.09');
  expect(request.searchParams.get('wind_speed_unit')).toBe('ms');
  expect(request.searchParams.has('apikey')).toBe(false);
  expect(request.searchParams.has('appid')).toBe(false);
});

test('resolves a city name before fetching its weather', async () => {
  mockOpenMeteo([{ name: 'Helsinki', country: 'Finland', latitude: 60.1699, longitude: 24.9384 }]);
  render(<App />);
  await screen.findByRole('heading', { name: 'London' });

  fireEvent.change(screen.getByRole('textbox', { name: 'City name' }), { target: { value: 'Helsinki' } });
  fireEvent.click(screen.getByRole('button', { name: 'Search', exact: true }));

  expect(await screen.findByRole('heading', { name: 'Helsinki, Finland' })).toBeInTheDocument();
  const [, geocodingRequest, forecastRequest] = requestedUrls();
  expect(geocodingRequest.origin).toBe('https://geocoding-api.open-meteo.com');
  expect(geocodingRequest.searchParams.get('name')).toBe('Helsinki');
  expect(forecastRequest.searchParams.get('latitude')).toBe('60.1699');
  expect(forecastRequest.searchParams.get('longitude')).toBe('24.9384');
});

test('shows the city and country code for the coordinates selected on the map', async () => {
  mockOpenMeteo([], { city: 'Maalahti', country_code: 'fi' });
  const { container } = render(<App />);
  await screen.findByRole('heading', { name: 'London' });

  fireEvent.click(container.querySelector('.leaflet-container'), { clientX: 20, clientY: 20 });

  expect(await screen.findByRole('heading', { name: 'Maalahti, FI' })).toBeInTheDocument();
  const [, placeRequest, forecastRequest] = requestedUrls();
  expect(placeRequest.origin).toBe('https://nominatim.openstreetmap.org');
  expect(placeRequest.pathname).toBe('/reverse');
  expect(placeRequest.searchParams.get('lat')).toBe(forecastRequest.searchParams.get('latitude'));
  expect(placeRequest.searchParams.get('lon')).toBe(forecastRequest.searchParams.get('longitude'));
});

test('switches forecast layouts without requesting the weather again', async () => {
  mockOpenMeteo();
  render(<App />);

  const cards = await screen.findByRole('button', { name: 'Cards' });
  const list = screen.getByRole('button', { name: 'List' });
  const forecast = screen.getByRole('region', { name: 'Five-day forecast in three-hour steps' });
  const originalCards = screen.getAllByRole('img', { name: 'Clear sky' });
  expect(cards).toHaveAttribute('aria-pressed', 'true');
  expect(forecast).toHaveClass('slider-container');

  fireEvent.click(list);

  expect(list).toHaveAttribute('aria-pressed', 'true');
  expect(forecast).toHaveClass('forecast-list');
  expect(screen.getAllByRole('img', { name: 'Clear sky' })).toEqual(originalCards);

  fireEvent.click(cards);

  expect(cards).toHaveAttribute('aria-pressed', 'true');
  expect(forecast).toHaveClass('slider-container');
  expect(global.fetch).toHaveBeenCalledTimes(1);
});

test('requests device location on click and loads weather for those coordinates', async () => {
  mockOpenMeteo();
  const getCurrentPosition = jest.fn(success => {
    success({ coords: { latitude: 60.1699, longitude: 24.9384 } });
  });
  Object.defineProperty(navigator, 'geolocation', {
    configurable: true,
    value: { getCurrentPosition },
  });

  render(<App />);
  await screen.findByRole('heading', { name: 'London' });

  expect(getCurrentPosition).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Use my location' }));

  expect(await screen.findByRole('heading', { name: 'My location' })).toBeInTheDocument();
  const [, request] = requestedUrls();
  expect(global.fetch).toHaveBeenCalledTimes(2);
  expect(request.pathname).toBe('/v1/forecast');
  expect(request.searchParams.get('latitude')).toBe('60.1699');
  expect(request.searchParams.get('longitude')).toBe('24.9384');
});

test('shows a message when no city matches the search', async () => {
  mockOpenMeteo();
  render(<App />);
  await screen.findByRole('heading', { name: 'London' });

  fireEvent.change(screen.getByRole('textbox', { name: 'City name' }), { target: { value: 'Unknown city' } });
  fireEvent.click(screen.getByRole('button', { name: 'Search', exact: true }));

  expect(await screen.findByRole('status')).toHaveTextContent('City not found');
  expect(requestedUrls().map(url => url.pathname)).toEqual(['/v1/forecast', '/v1/search']);
});
