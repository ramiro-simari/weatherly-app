const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");
const tempMax = document.getElementById("tempMax");
const tempMin = document.getElementById("tempMin");
const feelsLike = document.getElementById("feelsLike");

const loading = document.getElementById("loading");

const API_KEY = "dc19245ed4d4e2dd19c7a9e40122822a";

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        getWeather();
    }
});

function getWeatherIcon(weatherMain) {

    switch (weatherMain) {

        case "Clear":
            return "☀️";

        case "Clouds":
            return "☁️";

        case "Rain":
            return "🌧️";

        case "Drizzle":
            return "🌦️";

        case "Thunderstorm":
            return "⛈️";

        case "Snow":
            return "❄️";

        case "Mist":
        case "Fog":
        case "Haze":
            return "🌫️";

        default:
            return "🌤️";
    }
}

function updateBackground(weatherMain) {

    switch (weatherMain) {

        case "Clear":

            document.body.style.background =
                "linear-gradient(135deg, #4facfe, #00f2fe)";
            break;

        case "Clouds":

            document.body.style.background =
                "linear-gradient(135deg, #757f9a, #d7dde8)";
            break;

        case "Rain":
        case "Drizzle":

            document.body.style.background =
                "linear-gradient(135deg, #4b6cb7, #182848)";
            break;

        case "Thunderstorm":

            document.body.style.background =
                "linear-gradient(135deg, #232526, #414345)";
            break;

        case "Snow":

            document.body.style.background =
                "linear-gradient(135deg, #e6dada, #274046)";
            break;

        case "Mist":
        case "Fog":
        case "Haze":

            document.body.style.background =
                "linear-gradient(135deg, #bdc3c7, #2c3e50)";
            break;

        default:

            document.body.style.background =
                "linear-gradient(135deg, #4facfe, #00f2fe)";
    }
}

async function getWeather() {

    const city = cityInput.value.trim();

    if (!city) return;

    loading.classList.remove("hidden");
    loading.textContent = "🌤️ Loading weather...";

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`
        );

        if (!response.ok) {
            throw new Error("Ciudad no encontrada");
        }

        const data = await response.json();

        weatherIcon.textContent =
            getWeatherIcon(data.weather[0].main);

        updateBackground(data.weather[0].main);    

        cityName.textContent = data.name;

        temperature.textContent =
            `${Math.round(data.main.temp)}°C`;

        tempMax.textContent =
            `Max: ${Math.round(data.main.temp_max)}°C`;

        tempMin.textContent =
            `Min: ${Math.round(data.main.temp_min)}°C`;

        feelsLike.textContent =
            `Feels like: ${Math.round(data.main.feels_like)}°C`;    

        description.textContent =
            data.weather[0].description;

        humidity.textContent =
            `💧 Humedad: ${data.main.humidity}%`;

        wind.textContent =
            `🌬️ Viento: ${data.wind.speed} km/h`;

    } catch (error) {

        weatherIcon.textContent = "❓";

        cityName.textContent = "Error";

        temperature.textContent = "--";

        tempMax.textContent = "Max: --°C";
        tempMin.textContent = "Min: --°C";

        feelsLike.textContent =
            "Feels like: --°C";

        description.textContent =
            "Ciudad no encontrada";

        humidity.textContent = "";

        wind.textContent = "";

    } finally {

        setTimeout(() => {

            loading.classList.add("hidden");

        }, 500);
    }
}