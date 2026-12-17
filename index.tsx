
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import WeatherSearch from "./WeatherSearch";
import "./App.tsx";

const rootElement = document.getElementById("root");

if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <div className="App">
        <h1>Weather App</h1>
        <WeatherSearch />
      </div>
    </StrictMode>
  );
}
