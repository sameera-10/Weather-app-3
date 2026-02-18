const apiKey = "5edfdbb8bb4f8a69a17204497ad02b20"; 
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const weatherCard = document.getElementById("weather-card");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const icon = document.getElementById("icon");
const details = document.getElementById("details");

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    if (!response.ok) {
      alert("City not found!");
      return;
    }
    const data = await response.json();

    // Fill card with data
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    temperature.textContent = `🌡 ${data.main.temp} °C`;
    description.textContent = `☁ ${data.weather[0].description}`;
    icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    details.textContent = `Humidity: ${data.main.humidity}% | Wind: ${data.wind.speed} m/s`;

    weatherCard.classList.remove("hidden");
  } catch (error) {
    alert("Error fetching weather data!");
    console.error(error);
  }
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
    cityInput.value = "";
  }
});