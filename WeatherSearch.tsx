import React, { useState } from "react";
import axios from "axios";

type WeatherResponse = {
  main: {
    temp: number;
    humidity: number;
  };
  wind: {
    speed: number;
  };
  weather: {
    icon: string;
    description: string;
  }[];
};

export default function WeatherSearch() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const query = city.trim();
    if (!query) return;

    setError("");

    try {
      const response = await axios.get<WeatherResponse>(
        "https://api.openweathermap.org/data/2.5/weather",
        {
          params: {
            q: query,
            appid: "b8e4c9bea5b1fcaco0bf15019t432341",
            units: "metric",
          },
        }
      );

      setWeather(response.data);
    } catch {
      setWeather(null);
      setError(
        "Could not load the weather. Check the city name and try again."
      );
    }
  }

  const conditions = weather?.weather[0];

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="search"
          aria-label="City"
          placeholder="Enter a city..."
          value={city}
          onChange={(event) => setCity(event.target.value)}
          required
        />
        <button type="submit">Search</button>
      </form>

      {error && <p role="alert">{error}</p>}

      {weather && (
        <ul>
          <li>Temperature: {Math.round(weather.main.temp)}°C</li>
          {conditions && <li>Description: {conditions.description}</li>}
          <li>Humidity: {weather.main.humidity}%</li>
          <li>Wind: {Math.round(weather.wind.speed * 3.6)} km/h</li>
          {conditions && (
            <li>
              <img
                src={`https://openweathermap.org/img/wn/${conditions.icon}@2x.png`}
                alt={conditions.description}
              />
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
