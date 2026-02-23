import React, { useState } from 'react';
import './App.css';

const api = {
  key: "d748ca49a12461f80137c4ba2cd5b185",
  base: "https://api.openweathermap.org/data/2.5/"
};

function App() {
  const [query, setQuery] = useState('');
  const [weather, setWeather] = useState({});

  const search = () => {
    fetch(`${api.base}weather?q=${query}&units=metric&APPID=${api.key}`)
      .then(res => res.json())
      .then(result => {
        setWeather(result);
        setQuery('');
      });
  };

  return (
    <div className="app">
      <main>
        <div className="search-box">
          <h1>Ob-havo ☁️</h1>
          <div className="input-wrapper">
            <input 
              type="text"
              className="search-bar"
              placeholder="Shahar nomi..."
              onChange={e => setQuery(e.target.value)}
              value={query}
              onKeyPress={(e) => e.key === 'Enter' && search()}
            />
            <button className="search-button" onClick={search}>🔍</button>
          </div>
          {weather.main && (
            <div className="weather-info">
              <div className="location">{weather.name}, {weather.sys.country}</div>
              <div className="temp">{Math.round(weather.main.temp)}°C</div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;