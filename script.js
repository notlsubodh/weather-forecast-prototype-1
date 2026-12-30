
// My API key and assigned city
const apiKey = "Your_Open_weather_Api_Key";
const defaultCity = "Bilaspur,IN";

const apiUrl = "https://api.openweathermap.org/data/2.5/weather";

// Getting the HTML elements
const cityName = document.getElementById("cityName");
const date = document.getElementById("date");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const mainWeather = document.getElementById("mainWeather");
const description = document.getElementById("description");
const pressure = document.getElementById("pressure");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const windDirection = document.getElementById("windDirection");
const message = document.getElementById("message");


// Getting weather information from OpenWeather
async function getWeather(city) {

    // Making the API URL
    const weatherUrl = `${apiUrl}?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;

    try {

        message.textContent = "Getting weather data...";

        // Sending the request
        const response = await fetch(weatherUrl);

        // Converting the response into JSON
        const weatherData = await response.json();

        // Checking if the API request was successful
        if (!response.ok) {
            throw new Error(weatherData.message || `Error ${response.status}`);
        }

        console.log(weatherData);

        // Getting the weather information
        const weatherInfo = weatherData.weather[0];

        // Showing the city name
        cityName.textContent = `Weather in ${weatherData.name}, ${weatherData.sys.country}`;

        // Showing temperature in Celsius
        temperature.textContent = `${Math.round(weatherData.main.temp)} °C`;

        // Showing weather condition and description
        mainWeather.textContent = weatherInfo.main;
        description.textContent = weatherInfo.description;

        // Showing pressure, humidity and wind
        pressure.textContent = weatherData.main.pressure;
        humidity.textContent = weatherData.main.humidity;
        windSpeed.textContent = weatherData.wind.speed;
        windDirection.textContent = weatherData.wind.deg ?? "Not available";

        // Getting the weather icon
        weatherIcon.src = `https://openweathermap.org/img/wn/${weatherInfo.icon}@2x.png`;
        weatherIcon.alt = weatherInfo.description;
        weatherIcon.hidden = false;

        // Getting the date according to the city's timezone
        const cityDate = new Date((weatherData.dt + weatherData.timezone) * 1000);

        date.textContent = cityDate.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "UTC"
        });

        message.textContent = "Weather updated successfully.";

    }

    catch (error) {

        console.log("Weather error:", error);

        message.textContent = `Unable to get weather: ${error.message}`;

        // Hide the icon if weather data is not available
        weatherIcon.hidden = true;

    }
}


// Searching for another city
document.getElementById("searchForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const searchCity = document.getElementById("cityInput").value.trim();

    if (searchCity === "") {
        message.textContent = "Please enter a city name.";
        return;
    }

    getWeather(searchCity);

});


// Loading the assigned city when the page opens
getWeather(defaultCity);
