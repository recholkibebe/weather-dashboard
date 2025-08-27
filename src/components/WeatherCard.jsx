export default function WeatherCard({ weather }) {
	  const { name, main, wind, weather: w } = weather;

	  const iconUrl = getWeatherImage(w[0].main);

	  return (
		      <div className="bg-white p-6 rounded shadow-md w-full max-w-sm text-center">
		        <h2 className="text-2xl font-bold mb-2">{name}</h2>
		        <img src={iconUrl} alt={w[0].description} className="mx-auto" />
		        <p className="text-lg">Temperature: {main.temp}°C</p>
		        <p className="text-lg">Humidity: {main.humidity}%</p>
		        <p className="text-lg">Wind: {wind.speed} m/s</p>
		        <p className="mt-2 text-blue-700 italic">{getAdvice(w[0].main)}</p>
		      </div>
		    );
}

// Map weather conditions to advice messages
// function getAdvice(condition) {
//   switch (condition.toLowerCase()) {
//       case "rain":
//             return "Carry an umbrella!";
//                 case "clear":
//                       return "Great day for outdoor activities!";
//                           case "clouds":
//                                 return "Might be a bit cloudy today.";
//                                     default:
//                                           return "Check the weather and dress accordingly.";
//                                             }
//                                             }
//
//                                             // Map weather conditions to local images
//                                             function getWeatherImage(condition) {
//                                               switch (condition.toLowerCase()) {
//                                                   case "clear":
//                                                         return "/images/sunny.png";
//                                                             case "clouds":
//                                                                   return "/images/cloudy.png";
//                                                                       case "rain":
//                                                                           case "drizzle":
//                                                                                 return "/images/rain.png";
//                                                                                     case "thunderstorm":
//                                                                                           return "/images/thunderstorm.png";
//                                                                                               case "mist":
//                                                                                                   case "haze":
//                                                                                                         return "/images/mist.png";
//                                                                                                             default:
//                                                                                                                   return "/images/sunny.png";
//                                                                                                                     }
//                                                                                                                     }
//
