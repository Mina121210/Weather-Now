
export function weatherInfo(code, isDay = 1) {
  if (code === 0) return { label: "Clear sky", symbol: "sun" };
  if ([1, 2].includes(code)) return { label: "Partly cloudy", symbol: "cloud-sun" };
  if (code === 3) return { label: "Cloudy", symbol: "cloud" };
  if ([45, 48].includes(code)) return { label: "Foggy", symbol: "fog" };
  if ([51, 53, 55, 56, 57].includes(code)) return { label: "Drizzle", symbol: "drizzle" };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { label: "Rain", symbol: "rain" };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: "Snow", symbol: "snow" };
  if ([95, 96, 99].includes(code)) return { label: "Thunderstorm", symbol: "storm" };

  return { label: isDay ? "Fair" : "Clear night", symbol: "sun" };
}

export function formatDay(dateString, options = { weekday: "short" }) {
  return new Intl.DateTimeFormat("en-US", options).format(new Date(`${dateString}T12:00:00`));
}

export function formatHour(dateString) {
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", hour12: true }).format(new Date(dateString));
}

export function round(value) {
  return Math.round(Number(value) || 0);
}