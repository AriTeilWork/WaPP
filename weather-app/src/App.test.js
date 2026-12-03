import { render, screen } from '@testing-library/react';
import App from './App';

const originalFetch = global.fetch;
const originalApiKey = process.env.REACT_APP_OPENWEATHER_API_KEY;

afterEach(() => {
  global.fetch = originalFetch;
  if (originalApiKey === undefined) {
    delete process.env.REACT_APP_OPENWEATHER_API_KEY;
  } else {
    process.env.REACT_APP_OPENWEATHER_API_KEY = originalApiKey;
  }
});

test('shows current weather and forecast for London on startup', async () => {
  process.env.REACT_APP_OPENWEATHER_API_KEY = 'test-key';
  const currentWeather = {
    name: 'London',
    main: { temp: 12, humidity: 72 },
    weather: [{ description: 'clear sky', icon: '01d' }],
    wind: { speed: 3 },
  };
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

test('shows setup instructions without requesting weather when the API key is missing', () => {
  delete process.env.REACT_APP_OPENWEATHER_API_KEY;
  global.fetch = jest.fn();

  render(<App />);

  expect(screen.getByRole('status')).toHaveTextContent('REACT_APP_OPENWEATHER_API_KEY');
  expect(global.fetch).not.toHaveBeenCalled();
});
