
const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

async function fetchJson(url, signal, errorMessage) {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(errorMessage);
  }

  return response.json();
}

export async function searchCity(cityName, signal) {
  const normalizedCityName = cityName.trim();

  if (!normalizedCityName) {
    return [];
  }

  const searchParameters = new URLSearchParams({
    name: normalizedCityName,
    count: "7",
    language: "en",
    format: "json",
  });

  const data = await fetchJson(
    `${GEOCODING_URL}?${searchParameters}`,
    signal,
    "City search is temporarily unavailable. Please try again."
  );

  return Array.isArray(data.results) ? data.results : [];
}

export async function getWeather(latitude, longitude, signal) {
  const forecastParameters = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "precipitation",
      "weather_code",
      "pressure_msl",
      "wind_speed_10m",
    ].join(","),
    hourly: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "precipitation_probability",
      "weather_code",
      "wind_speed_10m",
    ].join(","),
    daily: [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "sunrise",
      "sunset",
      "precipitation_probability_max",
    ].join(","),
    forecast_days: "7",
    timezone: "auto",
    wind_speed_unit: "kmh",
    temperature_unit: "celsius",
  });

  const weatherData = await fetchJson(
    `${FORECAST_URL}?${forecastParameters}`,
    signal,
    "Weather information is temporarily unavailable. Please try again."
  );

  if (
    !weatherData.current ||
    !weatherData.hourly ||
    !weatherData.daily
  ) {
    throw new Error(
      "The weather service returned incomplete data. Please try again."
    );
  }

  return weatherData;
}