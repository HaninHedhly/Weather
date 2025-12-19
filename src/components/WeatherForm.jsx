import React, { useState } from "react";
import "../styles/WeatherForm.css"; // ✅ Normal CSS import

export default function WeatherForm() {
  const [weather, setWeather] = useState({
    city: "Tunis",
    temp: 25,
    condition: "ensoleillé",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setWeather((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="container">
      <h2 className="title">Modifier la météo</h2>

      <form className="form">
        <input
          type="text"
          name="city"
          value={weather.city}
          onChange={handleChange}
          placeholder="Nom de la ville"
          className="input"
        />

        <input
          type="text"
          name="temp"
          value={weather.temp}
          onChange={handleChange}
          placeholder="Température (°C)"
          className="input"
        />

        <select
          name="condition"
          value={weather.condition}
          onChange={handleChange}
          className="select"
        >
          <option value="ensoleillé">☀️ Ensoleillé</option>
          <option value="pluvieux">🌧️ Pluvieux</option>
          <option value="nuageux">☁️ Nuageux</option>
          <option value="orageux">🌩️ Orageux</option>
        </select>
      </form>

      <div className="card">
        <h3>🌆 Ville : {weather.city || "-"}</h3>
        <p>🌡️ Température : {weather.temp || "-"} °C</p>
        <p>🌤️ Condition : {weather.condition || "-"}</p>
      </div>
    </div>
  );
}
