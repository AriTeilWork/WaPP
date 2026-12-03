import React from 'react';
import { describeWeather, formatReading } from '../weather';

const WeatherInfo = ({ weatherData, name }) => {
  if (!weatherData) {
    return <div>Loading...</div>;
  }

  const { temperature, humidity, windSpeed, weatherCode, isDay } = weatherData;
  const { description, icon } = describeWeather(weatherCode, isDay);

  return (
    <div className="weather">
      <h2 className="city">{name}</h2>
      <span className="weather-icon" aria-hidden="true">{icon}</span>
      <h1 className="temp">{formatReading(Math.round(temperature ?? NaN), '°C')}</h1>
      <div className="details">
        <div className="col">
          <img src="https://img.icons8.com/ios/50/000000/humidity.png" alt="" />
          <div>
            <p className="metric-value">{formatReading(humidity, '%')}</p>
            <p className="metric-label">Humidity</p>
          </div>
        </div>
        <div className="col">
          <img src="https://img.icons8.com/ios/50/000000/wind.png" alt="" />
          <div>
            <p className="metric-value">{formatReading(windSpeed, ' m/s')}</p>
            <p className="metric-label">Wind speed</p>
          </div>
        </div>
      </div>
      <p>{description}</p>
    </div>
  );
};

export default WeatherInfo;
