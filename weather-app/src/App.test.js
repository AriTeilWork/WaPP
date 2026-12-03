import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const originalFetch = global.fetch;
const originalApiKey = process.env.REACT_APP_OPENWEATHER_API_KEY;
const originalGeolocation = Object.getOwnPropertyDescriptor(navigator, 'geolocation');

const weatherFixture = {
  main: { temp: 12, humidity: 72 },
  weather: [{ description: 'clear sky', icon: '01d' }],
  wind: { speed: 3 },
};

afterEach(() => {
  global.fetch = originalFetch;
  if (originalApiKey === undefined) {
    delete process.env.REACT_APP_OPENWEATHER_API_KEY;
  } else {
    process.env.REACT_APP_OPENWEATHER_API_KEY = originalApiKey;
  }
  if (originalGeolocation) {
    Object.defineProperty(navigator, 'geolocation', originalGeolocation);
  } else {
    delete navigator.geolocation;
  }
});

test('shows current weather and forecast for London on startup', async () => {
  process.env.REACT_APP_OPENWEATHER_API_KEY = 'test-key';
  const currentWeather = { ...weatherFixture, name: 'London' };
  const forecastEntry = {
    ...currentWeather,
    dt: 1735689600,
    main: { ...currentWeather.main, temp: 15 },
  };
  const responses = {
    '/data/2.5/weather': currentWeather,
    '/data/2.5/forecast': { list: [forecastEntry] },
  };

  global.fetch = jest.fn(async (request) => {
    const { pathname } = new URL(request);
    return { ok: pathname in responses, json: async () => responses[pathname] };
  });

  render(<App />);

  expect(await screen.findByRole('heading', { name: 'London' })).toBeInTheDocument();
  expect(screen.getByText('12°C')).toBeInTheDocument();
  expect(await screen.findByText('15°C')).toBeInTheDocument();
});

test('requests device location on click and loads weather and forecast for those coordinates', async () => {
  process.env.REACT_APP_OPENWEATHER_API_KEY = 'test-key';
  const getCurrentPosition = jest.fn(success => {
    success({ coords: { latitude: 60.1699, longitude: 24.9384 } });
  });
  Object.defineProperty(navigator, 'geolocation', {
    configurable: true,
    value: { getCurrentPosition },
  });

  global.fetch = jest.fn(async request => {
    const url = new URL(request);
    const currentWeather = {
      ...weatherFixture,
      name: url.searchParams.get('lat') === '60.1699' ? 'Helsinki' : 'London',
    };
    const body = url.pathname.endsWith('/forecast')
      ? { list: [{ ...currentWeather, dt: 1735689600 }] }
      : currentWeather;
    return { ok: true, json: async () => body };
  });

  render(<App />);

  expect(getCurrentPosition).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Use my location' }));

  expect(await screen.findByRole('heading', { name: 'Helsinki' })).toBeInTheDocument();
  const locationRequests = global.fetch.mock.calls
    .map(([request]) => new URL(request))
    .filter(url => url.searchParams.get('lat') === '60.1699' && url.searchParams.get('lon') === '24.9384');
  expect(locationRequests.map(url => url.pathname)).toEqual([
    '/data/2.5/weather',
    '/data/2.5/forecast',
  ]);
});

test('shows setup instructions without requesting weather when the API key is missing', () => {
  delete process.env.REACT_APP_OPENWEATHER_API_KEY;
  global.fetch = jest.fn();

  render(<App />);

  expect(screen.getByRole('status')).toHaveTextContent('REACT_APP_OPENWEATHER_API_KEY');
  expect(global.fetch).not.toHaveBeenCalled();
});
