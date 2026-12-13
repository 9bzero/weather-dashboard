# weather-dashboard

![weather-dashboard screenshot](docs/screenshot.png)

<!-- Live demo: add the GitHub Pages link here once Pages is enabled and the deploy workflow has run. -->

7-day weather forecast using the Open-Meteo API. No API key needed.

## Features

- Search by city name (geocoded via Open-Meteo's geocoding API)
- Current conditions: temperature, feels-like, humidity, wind speed, visibility
- 7-day forecast with daily high/low and precipitation
- Background gradient that follows the current condition

## Run

```bash
npm install && npm run dev
```

## Development

```bash
npm ci
npm test
npm run build
npm run preview
```

Weather and geocoding data come from Open-Meteo. Nothing is stored; the city you search for is sent to Open-Meteo's geocoding API.
