import { render, screen } from '@testing-library/react';
import App from './App';

const originalFetch = global.fetch;

afterEach(() => {
  global.fetch = originalFetch;
});

test('shows current weather and forecast for London on startup', async () => {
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
    return { json: async () => responses[pathname] };
  });

  render(<App />);

  expect(await screen.findByRole('heading', { name: 'London' })).toBeInTheDocument();
  expect(screen.getByText('12°C')).toBeInTheDocument();
  expect(await screen.findByText('15°C')).toBeInTheDocument();
});
