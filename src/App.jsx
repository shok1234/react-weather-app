import { useState } from 'react'
import './App.css'

function App() {
  const [city,setCity]=useState("");
  const [weather,setWeather]=useState(null);
  const [loading,setLoading]=useState(false);
  const [error, setError] = useState("");
  
  function getWeatherText(code) {
  if (code === 0) return "Clear sky";
  if (code === 1) return "Mainly clear";
  if (code === 2) return "Partly cloudy";
  if (code === 3) return "Overcast";
  return "Unknown";
}
const getWeather= async()=>{
  setWeather(null);
  setLoading(true);
  setError("");
  
  if(!city){
    setError("Please enter a city");
    setLoading(false);
    return;
  }
  console.log("loading...");
  const geo=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
  const geoData=await geo.json();
  console.log(geoData);
  if (!geoData.results || geoData.results.length === 0) {
  setError("City not found");
  setLoading(false);
  return;
}
  const firstResult=geoData.results[0];
  const{name,country,latitude,longitude}=firstResult;
  console.log(latitude,longitude);
  const weatherRes=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
  const weatherData=await weatherRes.json();
  console.log(weatherData);
  const {temperature, windspeed, weathercode}=weatherData.current_weather;
  const condition = getWeatherText(weathercode);
  setWeather({temperature,windspeed,condition,name,country});
setLoading(false);
  setCity("");
  console.log("fetching weather for: "+city);
  
}

return (
  <div className="app">
    <div className="card">
       {loading && <p>Loading...</p>}
      <h1>Weather App</h1>
     
      <div className="search">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city..."
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {weather && (
        <div className="weather">
          <h2>{weather.name}, {weather.country}</h2>
          <p>🌡️ {weather.temperature}°C</p>
          <p>💨 {weather.windspeed} km/h</p>
          <p>🌥️ {weather.condition}</p>
        </div>
      )}
       {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  </div>
);

}

export default App
