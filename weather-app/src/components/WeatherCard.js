import React from 'react';
import { describeWeather, formatReading } from '../weather';

const WeatherCard = ({ period }) => {
  const { temperature, humidity, windSpeed, weatherCode, isDay } = period;
  const { description, icon } = describeWeather(weatherCode, isDay);
  const dateObj = new Date(period.time * 1000);
  const dayOfWeek = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
  const date = dateObj.toLocaleDateString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '.');
  const time = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

  return (
    <div className="weather-card">
      <div className="day-info">
        <div className="day-name">{dayOfWeek}</div>
        <div className="date">{date}</div>
        <div className="time">{time}</div>
      </div>
      <div className="temperature">
        <span className="forecast-icon" role="img" aria-label={description}>{icon}</span>
        <div className="temp-details">{formatReading(Math.round(temperature ?? NaN), '°C')}</div>
      </div>
      <div className="additional-info">
        <div className="info-item">
          <img src="https://img.icons8.com/ios/50/000000/wind.png" alt="Wind speed" />
          <div className="info-text">{formatReading(windSpeed, ' m/s')}</div>
        </div>
        <div className="info-item">
          <img src="https://img.icons8.com/ios/50/000000/humidity.png" alt="Humidity" />
          <div className="info-text">{formatReading(humidity, '%')}</div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
