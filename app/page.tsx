'use client'; 
import { useState } from 'react';

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);

  const handleSearch = async () => {
    if (!city.trim()) return;

    const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=imperial&appid=${API_KEY}`;

    try {
      const response = await fetch(url);
      console.log(response);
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

      {/* This is where our weather results will go later */}
      <div className="mt-8 text-blue-800 italic text-center">
        {weather ? (
          <div className="not-italic">
            <p className="text-2xl font-bold">It's {weather.temp}°F and {weather.condition} in {city}!</p>
            <p className="mt-2 text-lg">You should wear: A light t-shirt and shorts. 👕🩳 </p>
          </div>
        ) : (
          "Weather results will appear here..."
        )}
      </div>
    </main>
  );
}