const apiKey = "YOUR_OPENWEATHERMAP_API_KEY";

const weatherForm = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const resultContainer = document.getElementById("weather-result");
const locationName = document.getElementById("location-name");
const weatherDescription = document.getElementById("weather-description");
const temperatureEl = document.getElementById("temperature");
const feelsLikeEl = document.getElementById("feels-like");
const humidityEl = document.getElementById("humidity");
const errorMessage = document.getElementById("error-message");

weatherForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const city = cityInput.value.trim();

    if (!city) {
        return;
    }

    errorMessage.textContent = "";
    resultContainer.classList.add("hidden");

    try {
        const weatherData = await fetchWeather(city);
        displayWeather(weatherData);
    } catch (error) {
        errorMessage.textContent = error.message;
    }
});

async function fetchWeather(city) {
    if (!apiKey || apiKey === "YOUR_OPENWEATHERMAP_API_KEY") {
        throw new Error("Please add your OpenWeatherMap API key in script.js.");
    }

    const endpoint = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
    const response = await fetch(endpoint);

    if (!response.ok) {
        if (response.status === 404) {
            throw new Error("City not found. Try another location.");
        }
        throw new Error("Unable to fetch weather data. Please try again later.");
    }

    const data = await response.json();
    return data;
}

function displayWeather(data) {
    const temp = Math.round(data.main.temp);
    const feelsLike = Math.round(data.main.feels_like);
    const humidity = data.main.humidity;
    const description = data.weather?.[0]?.description ?? "No description";
    const city = data.name;
    const country = data.sys.country;

    locationName.textContent = `${city}, ${country}`;
    weatherDescription.textContent = description;
    temperatureEl.textContent = `${temp}°C`;
    feelsLikeEl.textContent = `${feelsLike}°C`;
    humidityEl.textContent = `${humidity}%`;
    resultContainer.classList.remove("hidden");
}
