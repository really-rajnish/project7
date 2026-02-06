import React, { useState } from 'react';
import './App.css';

const API_KEY = '14b8406a3d71017480ac73a4f3a544e8';

export default function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      setWeather(null);
      return;
    }

    try {
      setError("");
      
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }

    } catch (err) {
      setError("Failed to fetch weather data.");
      setWeather(null);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      getWeather();
    }
  };

  
  const getBackgroundClass = () => {
    if (!weather) return 'app-neutral'; 
    const temp = weather.main.temp;
    if (temp > 16) return 'app-warm';  
    return 'app-cold';                  
  };

  return (
    
    <div className={`app-wrapper ${getBackgroundClass()}`}>
      
      <div className='app'>
        <div className='header'>
          <h1>🌤️Weather App</h1>
        </div>

        <div className='search-box'>
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button onClick={getWeather}>Search</button>
        </div>
        
        {error && <div className="error-message">{error}</div>}

        {weather && (
          <div className="weather-container">
            <h2>{weather.name}, {weather.sys.country}</h2>
            <div className="temp">
              {Math.round(weather.main.temp)}°C
            </div>
            <p>{weather.weather[0].description}</p>
            <div className="details">
              <div className="col">
                <p>{weather.main.humidity}%</p>
                <span>Humidity</span>
              </div>
              <div className="col">
                <p>{weather.wind.speed} m/s</p>
                <span>Wind</span>
              </div>
            </div>
          </div>
        )}
        <div className="footer">
          <p>Copyright 2026 Weather App. All rights reserved. - @ Rajnish Ranjan</p>
        </div>
      </div>
    </div>
  );
}