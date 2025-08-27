import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ErrorMessage from "./components/ErrorMessage";
import "./App.css";

function App() {
	  const [weather, setWeather] = useState(null);
	  const [error, setError] = useState("");

	  const fetchWeather = async (city) => {
		      try {
			            setError("");
			            const apiKey = "YOUR_API_KEY"; // <-- replace with your OpenWeatherMap API key
			            const response = await fetch(
					            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
						          );

			            if (!response.ok) throw new Error("City not found");

			            const data = await response.json();
			            setWeather(data);
			          } catch (err) {
					        setError(err.message);
					        setWeather(null);
					      }
		    };

	  return (
		      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-100">
		        <h1 className="text-3xl font-bold mb-6">í¼¦ Weather Dashboard</h1>
		  <h1 className="text-4xl font-bold text-blue-500">Tailwind is Working í¾‰</h1>


		        <SearchBar onSearch={fetchWeather} />

		        {error && <ErrorMessage message={error} />}
		        {weather && <WeatherCard data={weather} />}
		      </div>
		    );
}

export default App;


