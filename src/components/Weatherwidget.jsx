import React, { useState, useEffect } from "react";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY; // Add to .env file
const DEFAULT_CITY = "Hyderabad";

const WEATHER_ICONS = {
  "01d": "☀️", "01n": "🌙",
  "02d": "⛅", "02n": "🌥️",
  "03d": "☁️", "03n": "☁️",
  "04d": "☁️", "04n": "☁️",
  "09d": "🌧️", "09n": "🌧️",
  "10d": "🌦️", "10n": "🌧️",
  "11d": "⛈️", "11n": "⛈️",
  "13d": "❄️", "13n": "❄️",
  "50d": "🌫️", "50n": "🌫️",
};

const WeatherWidget = ({ city = DEFAULT_CITY }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchWeather(city);
  }, [city]);

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) {
        if (res.status === 401) throw new Error("Invalid API key. Check your VITE_WEATHER_API_KEY in .env");
        if (res.status === 404) throw new Error(`City "${cityName}" not found`);
        throw new Error(`Error ${res.status}`);
      }
      const data = await res.json();

      // Calculate dew point (approximation formula)
      const dewPoint = Math.round(
        data.main.temp - ((100 - data.main.humidity) / 5)
      );

      setWeather({
        city: data.name,
        country: data.sys.country,
        icon: data.weather[0].icon,
        description: data.weather[0].description,
        temp: Math.round(data.main.temp),
        feelsLike: Math.round(data.main.feels_like),
        wind: data.wind.speed,
        pressure: data.main.pressure,
        humidity: data.main.humidity,
        dewPoint,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-3xl p-6 shadow-xl">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" />
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-100" />
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-200" />
        </div>
        <p className="text-purple-300 text-sm">Fetching weather...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-3xl p-6 shadow-xl">
        <p className="text-red-400 text-sm mb-3">⚠️ {error}</p>
        <button
          onClick={() => fetchWeather(city)}
          className="text-purple-300 text-xs underline hover:text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-purple-900 to-blue-900 rounded-3xl p-6 shadow-xl">
      {/* Location */}
      <p className="text-purple-300 text-xs mb-3">
        📍 {weather.city}, {weather.country}
      </p>

      {/* Main weather info */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-purple-200 text-xs mb-1">
            {WEATHER_ICONS[weather.icon] || "🌡️"} {weather.description}
          </p>
          <p className="text-white text-3xl font-bold">{weather.temp}°C</p>
          <p className="text-purple-300 text-xs mt-1">
            Feels like {weather.feelsLike}°C
          </p>
        </div>
        <div className="text-right">
          <p className="text-purple-200 text-xs mb-1">Wind</p>
          <p className="text-white text-lg font-bold">{weather.wind} m/s</p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="border-t border-purple-700 pt-3 grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-purple-300 text-xs">Pressure</p>
          <p className="text-white text-sm font-bold">{weather.pressure} mb</p>
        </div>
        <div>
          <p className="text-purple-300 text-xs">Humidity</p>
          <p className="text-white text-sm font-bold">{weather.humidity}%</p>
        </div>
        <div>
          <p className="text-purple-300 text-xs">Dew</p>
          <p className="text-white text-sm font-bold">{weather.dewPoint}°C</p>
        </div>
      </div>

      {/* Refresh button */}
      <button
        onClick={() => fetchWeather(city)}
        className="mt-3 w-full text-purple-400 text-xs hover:text-white transition-colors"
      >
        🔄 Refresh
      </button>
    </div>
  );
};

export default WeatherWidget;