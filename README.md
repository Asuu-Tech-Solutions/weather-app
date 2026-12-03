 🌤️ Weather App

A simple, beautiful live weather app that works without any API key. 
Search any city in the world and get real-time weather + 7-day forecast.

Live Demo: https://MzeeAsuu.github.io/weather-app/

![Weather App Preview](screenshot.png)

 ✨ Features

- 🔍 Search any city - Nairobi, Mombasa, London, Lagos, New York...
- 📍 Use My Location with GPS
- 🌡️ Current temperature, feels-like, humidity, wind, visibility
- 📅 7-Day Forecast with icons
- 📱 Fully responsive - works on phone & desktop
- 🆓 100% Free - No API Key needed

 🛠️ Built With

- HTML, CSS, JavaScript
- [Open-Meteo API](https://open-meteo.com/) - Free weather data
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) - City search

 🚀 How To Run

1. Download / Clone this repo
2. Open `index.html` in your browser
3. That's it! It loads Nairobi weather by default.

📁 Project Structure
weather-app/
├── index.html  - Main app (HTML + CSS + JS in one file)
└── README.md   - Project infojavascript
 🔮 How It Works

1. You type a city → Geocoding API converts it to latitude & longitude
2. App calls `api.open-meteo.com` with those coordinates
3. App displays temperature, humidity, wind & 7-day forecast

 👨‍💻 Author

ASUU Tech Solutions
Built as a learning project to practice APIs and hosting.

 📄 License

Free to use for learning.
