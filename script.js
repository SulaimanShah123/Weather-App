// From GreatStack

const cityInput = document.getElementById("cityInput");
const btn = document.getElementById("btn");
const cityName = document.querySelector(".cityName");
const temp = document.querySelector(".temp");
const country = document.querySelector(".countryName");
const humidity = document.querySelector(".humidity");
const windSpeed = document.querySelector(".wind");
const weatherIcon = document.querySelector(".weatherIcon");
const condition = document.querySelector(".condition");

// Add your own WeatherAPI key here. Keep API keys private.
const apiKey = "YOUR_WEATHERAPI_KEY";

async function checkWeather(apiKey, cityInput) {
    const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(cityInput)}&aqi=yes`);
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.error?.message || "Unable to get weather information.");
    }

    return result;
}

btn.addEventListener("click", async () => {
    const input = cityInput.value.trim();

    if (!input) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
        return;
    }

    try {
        const result = await checkWeather(apiKey, input);

        cityName.innerText = result.location.name;
        country.innerText = result.location.country;
        temp.innerText = result.current.temp_c + " °C";
        humidity.innerText = result.current.humidity + " %";
        windSpeed.innerText = result.current.wind_kph + " km/h";
        condition.innerText = result.current.condition.text;

        const weatherCondition = result.current.condition.text;
        if (weatherCondition === "Partly cloudy") {
            weatherIcon.src = "images1/images/clouds.png";
        } else if (weatherCondition === "Clear") {
            weatherIcon.src = "images1/images/clear.png";
        } else if (weatherCondition === "Rain") {
            weatherIcon.src = "images1/images/rain.png";
        } else if (weatherCondition === "Drizzle") {
            weatherIcon.src = "images1/images/drizzle.png";
        } else if (weatherCondition === "Mist") {
            weatherIcon.src = "images1/images/mist.png";
        } else if (weatherCondition.toLowerCase().includes("snow")) {
            weatherIcon.src = "images1/images/snow.png";
        } else {
            weatherIcon.src = "images1/images/clouds.png";
        }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
    } catch (error) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }
});