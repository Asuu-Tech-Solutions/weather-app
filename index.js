const cityInput = document.getElementById("cityInput");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");

// Weather code -> Emoji + Text
function getWeatherInfo(code) {
  if (code === 0) return { icon: "☀️", text: "Clear Sky" };
  if (code === 1 || code === 2) return { icon: "🌤️", text: "Partly Cloudy" };
  if (code === 3) return { icon: "☁️", text: "Overcast" };
  if (code === 45 || code === 48) return { icon: "🌫️", text: "Foggy" };
  if (code >= 51 && code <= 55) return { icon: "🌦️", text: "Drizzle" };
  if (code >= 61 && code <= 65) return { icon: "🌧️", text: "Rain" };
  if (code >= 71 && code <= 77) return { icon: "❄️", text: "Snow" };
  if (code >= 80 && code <= 82) return { icon: "🌧️", text: "Rain Showers" };
  if (code >= 95) return { icon: "⛈️", text: "Thunderstorm" };
  return { icon: "🌤️", text: "Cloudy" };
}

async function getWeatherByCoords(lat, lon, name, country) {
  loading.style.display = "block";
  errorBox.style.display = "none";
  try {
    // FETCH FROM OPEN-METEO API - FREE, NO KEY
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,visibility&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
    const res = await fetch(url);
    const data = await res.json();

    const cur = data.current;
    const info = getWeatherInfo(cur.weather_code);

    document.getElementById("current").style.display = "block";
    document.getElementById("forecast").style.display = "block";
    document.getElementById("cityName").textContent = name;
    document.getElementById("country").textContent = country;
    document.getElementById("weatherIcon").textContent = info.icon;
    document.getElementById("temp").textContent = Math.round(
      cur.temperature_2m,
    );
    document.getElementById("condition").textContent = info.text;
    document.getElementById("feelsLike").textContent =
      Math.round(cur.apparent_temperature) + "°C";
    document.getElementById("humidity").textContent =
      cur.relative_humidity_2m + "%";
    document.getElementById("wind").textContent =
      Math.round(cur.wind_speed_10m) + " km/h";
    document.getElementById("highLow").textContent =
      Math.round(data.daily.temperature_2m_max[0]) +
      "° / " +
      Math.round(data.daily.temperature_2m_min[0]) +
      "°";
    document.getElementById("visibility").textContent =
      (cur.visibility / 1000).toFixed(1) + " km";
    document.getElementById("dateNow").textContent =
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
      });

    // 7-Day Forecast
    const list = document.getElementById("forecastList");
    list.innerHTML = "";
    data.daily.time.forEach((date, i) => {
      const dayInfo = getWeatherInfo(data.daily.weather_code[i]);
      const dayName = new Date(date + "T12:00:00").toLocaleDateString("en-US", {
        weekday: "short",
      });
      list.innerHTML += `
          <div class="day-card">
            <div class="d">${i === 0 ? "Today" : dayName}</div>
            <div class="icon">${dayInfo.icon}</div>
            <div class="t">${Math.round(data.daily.temperature_2m_max[i])}° <small>/ ${Math.round(data.daily.temperature_2m_min[i])}°</small></div>
            <div style="font-size:11px;color:#888">${dayInfo.text}</div>
          </div>`;
    });
  } catch (e) {
    errorBox.textContent = "❌ Could not load weather. Check your internet.";
    errorBox.style.display = "block";
  }
  loading.style.display = "none";
}

async function searchCity(city) {
  if (!city) return;
  loading.style.display = "block";
  try {
    // 1. Geocoding API: City name -> Latitude & Longitude
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
    );
    const geoData = await geoRes.json();
    if (!geoData.results) {
      errorBox.textContent =
        "❌ City not found. Try Nairobi, London, New York...";
      errorBox.style.display = "block";
      loading.style.display = "none";
      return;
    }
    const place = geoData.results[0];
    getWeatherByCoords(
      place.latitude,
      place.longitude,
      place.name,
      place.country,
    );
  } catch (e) {
    errorBox.textContent = "❌ Error searching city.";
    errorBox.style.display = "block";
    loading.style.display = "none";
  }
}

document
  .getElementById("searchBtn")
  .addEventListener("click", () => searchCity(cityInput.value.trim()));
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchCity(cityInput.value.trim());
});

// Use my location button
document.getElementById("locBtn").addEventListener("click", () => {
  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      getWeatherByCoords(
        pos.coords.latitude,
        pos.coords.longitude,
        "Your Location",
        "GPS",
      );
    },
    () => alert("Please allow location permission"),
  );
});

// Load Nairobi by default (since you are in Kenya)
searchCity("Nairobi");
