import { useState } from "react";
import axios from "axios";
import {
  FaSearch,
  FaTint,
  FaWind,
  FaTemperatureHigh,
  FaCloudSun,
} from "react-icons/fa";
import "./App.css";

const API_KEY = "b57597abddbfb78065cf326072920f77";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const handleSearch = async () => {
    if (city.trim() === "") {
      alert("Please enter a city name");
      return;
    }

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeather(response.data);
    } catch (error) {
  console.log(error.response);
  alert(error.response?.data?.message || "Something went wrong!");
}
  };

  return (
    <div className="app">
      <div className="weather-card">

        <div className="top">
          <FaCloudSun className="main-icon" />
          <h1>Weather App</h1>
          <p className="date">
            {new Date().toDateString()}
          </p>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />

          <button onClick={handleSearch}>
            <FaSearch />
          </button>
        </div>

        <div className="weather">

          <h2>
            {weather ? weather.name : "Hyderabad"}
          </h2>

          <div className="temperature">
            {weather ? `${Math.round(weather.main.temp)}°C` : "30°C"}
          </div>

          <p className="condition">
            {weather
              ? `${weather.weather[0].main}`
              : "☀️ Clear Sky"}
          </p>

          <p className="message">
            {weather
              ? weather.weather[0].description
              : "🌤 Perfect weather for an evening walk!"}
          </p>

          <div className="details">

            <div className="box">
              <FaTemperatureHigh />
              <h4>Feels Like</h4>
              <p>
                {weather
                  ? `${Math.round(weather.main.feels_like)}°C`
                  : "32°C"}
              </p>
            </div>

            <div className="box">
              <FaTint />
              <h4>Humidity</h4>
              <p>
                {weather
                  ? `${weather.main.humidity}%`
                  : "60%"}
              </p>
            </div>

            <div className="box">
              <FaWind />
              <h4>Wind</h4>
              <p>
                {weather
                  ? `${weather.wind.speed} m/s`
                  : "8 km/h"}
              </p>
            </div>

            <div className="box">
              👁
              <h4>Visibility</h4>
              <p>
                {weather
                  ? `${weather.visibility / 1000} km`
                  : "10 km"}
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default App;