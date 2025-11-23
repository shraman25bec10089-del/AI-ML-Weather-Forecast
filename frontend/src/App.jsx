import { useState } from "react";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({
    day_of_year: "",
    prev_temp: "",
    prev_humidity: "",
    prev_pressure: ""
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const predictWeather = async () => {
  setResult("Loading...");

  const res = await fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      day_of_year: Number(form.day_of_year),
      prev_temp: Number(form.prev_temp),
      prev_humidity: Number(form.prev_humidity),
      prev_pressure: Number(form.prev_pressure)
    })
  });

  const data = await res.json();

  if (data.predicted_temp !== undefined) {
    setResult(`${data.predicted_temp.toFixed(2)} °C`);
  } else {
    setResult(`Error: ${data.error}`);
  }
};

  return (
    <div className="container">
      <h1 className="title">
        <span className="sun">☀</span> AI Weather Predictor
      </h1>

      <div className="glass-card">
        <h2>Enter Weather Data</h2>

        <input
          name="day_of_year"
          placeholder="Day of the Year (1–365)"
          onChange={handleChange}
        />

        <input
          name="prev_temp"
          placeholder="Previous Temperature (°C)"
          onChange={handleChange}
        />

        <input
          name="prev_humidity"
          placeholder="Previous Humidity (%)"
          onChange={handleChange}
        />

        <input
          name="prev_pressure"
          placeholder="Previous Pressure (hPa)"
          onChange={handleChange}
        />

        <button onClick={predictWeather} className="predict-btn">
          Predict Weather
        </button>

        {result && (
          <div className="result-box">
            <h3>Predicted Temperature</h3>
            <p>{result}</p>
          </div>
        )}
      </div>
    </div>
  );
}