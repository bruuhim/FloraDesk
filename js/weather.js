const weatherTemperature = document.getElementById("weather-temperature");
const weatherWind = document.getElementById("weather-wind");
const weatherPrecipitation = document.getElementById("weather-precipitation");
const cityInput = document.getElementById("city-input");
const weatherSearchForm = document.getElementById("weather-search-form");
const weatherTitle = document.getElementById("weather-title");
const weatherAdvice = document.getElementById("weather-advice");
const weatherLoading = document.getElementById("weather-loading");

weatherSearchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  weatherData();
});

async function fetchMeteo(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Something went wrong!");
  }

  return await response.json();
}

async function weatherData() {
  const city = cityInput.value.trim();

  if (!city) return;

  weatherLoading.classList.remove("hidden");

  try {
    let url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

    const data = await fetchMeteo(url);

    if (!data.results || data.results.length === 0) {
      NotifyX.error("", {
        title: "City not found.",
        theme: "glass",
        duration: 4000,
      });
      return;
    }

    const info = data.results[0];

    await weatherParser(info.latitude, info.longitude, info.name);
  } catch (error) {
    console.error(error);

    NotifyX.error("", {
      title: "Unable to fetch weather data.",
      theme: "glass",
      duration: 4000,
    });
  } finally {
    weatherLoading.classList.add("hidden");
  }
}

async function weatherParser(lat, long, city) {
  try {
    let url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,wind_speed_10m,weather_code&timezone=auto`;

    const data = await fetchMeteo(url);
    const info = data.current;

    weatherAdvice.textContent = getCareAdvice(
      info.temperature_2m,
      info.precipitation,
    );

    weatherTemperature.textContent = info.temperature_2m;
    weatherWind.textContent = info.wind_speed_10m;
    weatherPrecipitation.textContent = info.precipitation;

    weatherTitle.textContent = `Weather in ${city}`;

    cityInput.value = "";
  } catch (error) {
    console.error(error);

    NotifyX.error("", {
      title: "Unable to fetch weather data.",
      theme: "glass",
      duration: 4000,
    });
  }
}

function getCareAdvice(temperature, precipitation) {
  if (precipitation > 0.5) {
    return "Rain is currently reported. Check the soil before watering. Postpone watering if the soil is already damp.";
  }

  if (temperature >= 30) {
    return "Hot weather! Check soil moisture daily. Water when needed, preferably early in the morning or evening.";
  }

  if (temperature <= 10) {
    return "Cool weather. Plants generally need less water. Avoid overwatering and let the soil dry slightly before watering.";
  }

  return "Moderate weather. Follow each plant's usual watering schedule and check the soil before watering.";
}
