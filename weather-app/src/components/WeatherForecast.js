import React from 'react';
import WeatherCard from './WeatherCard';

const WeatherForecast = ({ forecastData }) => {
  if (!forecastData?.length) return null;

  return (
    <div className="slider-container">
      {forecastData.map(period => (
        <WeatherCard key={period.time} period={period} />
      ))}
    </div>
  );
};

export default WeatherForecast;
