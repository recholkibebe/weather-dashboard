import { useState } from "react";

export default function SearchBar({ setWeather, setError, setLoading }) {
	  const [city, setCity] = useState("");

	  const handleSubmit = async (e) => {
		      e.preventDefault();
		      if (!city) {
			            setError("Please enter a city name");
			            return;
			          }

		      try {
			            setLoading(true);
			            setError(null);

			            const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
			            const response = await fetch(
					            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
					          );

			            if (!response.ok) throw new Error("City not found");

			            const data = await response.json();
			            setWeather(data);
			            setCity("");
			          } catch (err) {
					        setError(err.message);
					      } finally {
						            setLoading(false);
						          }
		    };

	  return (
		      <form onSubmit={handleSubmit} className="flex items-center gap-2">
		        <input
		          type="text"
		          value={city}
		          onChange={(e) => setCity(e.target.value)}
		          placeholder="Enter city"
		          className="p-2 border rounded w-full"
		        />
		        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
		          Search
		        </button>
		      </form>
		    );
}

