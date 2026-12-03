import React from 'react';
import WeatherCard from './WeatherCard';

const WeatherForecast = ({ forecastData }) => {
  if (!forecastData?.length) return null;

  return (
    <section className="slider-container" aria-label="Five-day forecast in three-hour steps" tabIndex={0}>
      {forecastData.map(period => (
        <WeatherCard key={period.time} period={period} />
      ))}
    </section>
  );
};

export default WeatherForecast;
