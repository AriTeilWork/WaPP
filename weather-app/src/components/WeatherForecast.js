import React from 'react';
import WeatherCard from './WeatherCard';

const WeatherForecast = ({ forecastData, view, onViewChange }) => {
  if (!forecastData?.length) return null;

  const isList = view === 'list';

  return (
    <section aria-labelledby="forecast-heading">
      <div className="forecast-toolbar">
        <h2 id="forecast-heading">Five-day forecast</h2>
        <div className="forecast-options" role="group" aria-label="Forecast view">
          <button type="button" aria-pressed={!isList} onClick={() => onViewChange('cards')}>
            Cards
          </button>
          <button type="button" aria-pressed={isList} onClick={() => onViewChange('list')}>
            List
          </button>
        </div>
      </div>
      <section
        className={isList ? 'forecast-list' : 'slider-container'}
        aria-label="Five-day forecast in three-hour steps"
        tabIndex={isList ? undefined : 0}
      >
        {forecastData.map(period => (
          <WeatherCard key={period.time} period={period} />
        ))}
      </section>
    </section>
  );
};

export default WeatherForecast;
