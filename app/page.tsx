'use client'; 
import { useState } from 'react';

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);

  // Helper function to suggest outfits
  const getOutfit = () => {
    if (!weather) return "";

    let advice = "";

    // 1. Check Temperature (Celsius)
    if (weather.temp >= 25) {
      advice = "It's hot! Wear a T-shirt, shorts, and sunglasses. ☀️👕";
    } else if (weather.temp >= 15) {
      advice = "It's a bit chilly. A light jacket or sweater would be perfect. 🧥";
    } else {
      advice = "It's cold! Grab a heavy coat, scarf, and gloves. ❄️🧤";
    }

    // 2. Check for Rain/Drizzle
    if (weather.condition === "Rain" || weather.condition === "Drizzle") {
      advice += " And don't forget an umbrella! ☂️";
    }

    return advice;
  };

  const handleSearch = async () => {
    if (!city.trim()) return;

    const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY; 
    // Changed to metric for Celsius
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (response.ok) {
        setWeather({
          temp: Math.round(data.main.temp),
          condition: data.weather[0].main,
          description: data.weather[0].description
        });
      } else {
        alert("City not found. Please try again!");
      }
    } catch (error) {
      console.error("Error fetching weather:", error);
      alert("Something went wrong. Check your connection!");
    }
  };
  
  return (
    <main className="flex min-h-screen flex-col items-center p-24 bg-blue-50">
      <h1 className="text-4xl font-bold text-blue-900 mb-8">
        ☀️ Weather Outfit Planner
      </h1>

      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md text-center">
        <input
          type="text"
          placeholder="Enter a city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border-2 border-blue-200 p-2 rounded-lg w-full mb-4 focus:outline-none focus:border-blue-500 text-black"
        />
        <button 
          onClick={handleSearch}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
          Check Weather
        </button>
      </div>

      <div className="mt-8 text-blue-800 italic text-center">
        {weather ? (
          <div className="not-italic bg-white/50 p-6 rounded-lg backdrop-blur-sm">
            <p className="text-2xl font-bold">It's {weather.temp}°C and {weather.condition} in {city}!</p>
            
            <div className="mt-4 p-4 bg-blue-600 text-white rounded-lg shadow-md">
              <p className="text-lg font-semibold">Today's Outfit:</p>
              <p className="mt-1">{getOutfit()}</p>
            </div>
          </div>
        ) : (
          "Weather results will appear here..."
        )}
      </div>
    </main>
  );
}