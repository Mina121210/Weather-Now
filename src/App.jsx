
import { useEffect, useMemo, useRef, useState } from "react";
import { getWeather, searchCity } from "./services/weatherApi.js";
import WeatherArt from "./components/WeatherArt.jsx";
import MetricCard from "./components/MetricCard.jsx";
import {
  Search,
  Sun,
  MapPin,
  CalendarDays,
  Clock3,
  Thermometer,
  Droplet,
  Wind,
  Gauge,
  House,
  LoaderCircle,
  X,
  Sunrise,
  Sunset,
} from "./components/IllustratedIcon.jsx";
import { weatherInfo, formatDay, formatHour, round } from "./utils/weather.js";


function App() {
  const [place, setPlace] = useState({
    name: "Berlin",
    country: "Germany",
    latitude: 52.52,
    longitude: 13.405,
  });
  
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [weather, setWeather] = useState(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");
  const [loadingError, setLoadingError] = useState("");
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1);
  const searchRef = useRef(null);
  const suggestionBoxRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setLoadingWeather(true);
      setLoadingError("");

      try {
        const weatherData = await getWeather(
          place.latitude,
          place.longitude,
          controller.signal
        );

        setWeather(weatherData);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setLoadingError(
            requestError.message || "Could not load weather data."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingWeather(false);
        }
      }
    }

    loadWeather();

    return () => controller.abort();
  }, [place]);

  useEffect(() => {
    const term = query.trim();

    if (term.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      setSearching(false);
      setSelectedSuggestion(-1);
      return undefined;
    }

    const controller = new AbortController();
    let isCurrentRequest = true;

    const timeoutId = window.setTimeout(async () => {
      setSearching(true);
      setError("");

      try {
        const places = await searchCity(term, controller.signal);

        if (isCurrentRequest) {
          setSuggestions(places);
          setShowSuggestions(true);
          setSelectedSuggestion(-1);

          if (places.length === 0) {
            setError("No places found. Try another city or country.");
          }
        }
      } catch (requestError) {
        if (
          requestError.name !== "AbortError" &&
          isCurrentRequest
        ) {
          setError("Unable to search right now. Please try again.");
          setSuggestions([]);
          setShowSuggestions(true);
        }
      } finally {
        if (isCurrentRequest) {
          setSearching(false);
        }
      }
    }, 320);

    return () => {
      isCurrentRequest = false;
      controller.abort();
      window.clearTimeout(timeoutId);
    };
  }, [query]);

  useEffect(() => {
    const handleClick = (event) => {
      if (!suggestionBoxRef.current?.contains(event.target) && !searchRef.current?.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const current = weather?.current;
  const hourly = useMemo(() => {
    if (!weather?.hourly?.time || !current?.time) return [];
    const startIndex = Math.max(0, weather.hourly.time.findIndex((time) => time >= current.time.slice(0, 13)));
    return weather.hourly.time.slice(startIndex, startIndex + 8).map((time, index) => {
      const i = startIndex + index;
      return {
        time,
        temperature: weather.hourly.temperature_2m[i],
        code: weather.hourly.weather_code[i],
      };
    });
  }, [weather, current]);

  const days = useMemo(() => {
    if (!weather?.daily?.time) return [];
    return weather.daily.time.map((date, index) => ({
      date,
      code: weather.daily.weather_code[index],
      max: weather.daily.temperature_2m_max[index],
      min: weather.daily.temperature_2m_min[index],
    }));
  }, [weather]);

  const choosePlace = (item) => {
    setPlace({
      name: item.name,
      country: item.country || "",
      latitude: item.latitude,
      longitude: item.longitude,
    });
    setQuery("");
    setSuggestions([]);
    setShowSuggestions(false);
    setError("");
    searchRef.current?.blur();
  };

  const submitSearch = (event) => {
    event.preventDefault();
    if (selectedSuggestion >= 0 && suggestions[selectedSuggestion]) {
      choosePlace(suggestions[selectedSuggestion]);
    } else if (suggestions.length) {
      choosePlace(suggestions[0]);
    } else if (query.trim()) {
      setError("Choose a place from the suggestions to see its weather.");
      setShowSuggestions(true);
    }
  };

  const handleKeyDown = (event) => {
    if (!showSuggestions || !suggestions.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedSuggestion((currentIndex) => Math.min(currentIndex + 1, suggestions.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedSuggestion((currentIndex) => Math.max(currentIndex - 1, 0));
    } else if (event.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  const todayInfo = current ? weatherInfo(current.weather_code, current.is_day) : null;
  const dateLabel = current?.time
    ? new Intl.DateTimeFormat("en-US", { weekday: "long", month: "short", day: "numeric", year: "numeric" }).format(new Date(current.time))
    : "Loading local date";

  return (
    <main className="weather-app min-h-screen w-full bg-[#03152f] px-3 py-3 text-white sm:px-5 sm:py-4 lg:px-6">
      <div className="weather-shell w-full">
        <header className="weather-header mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex shrink-0 items-center gap-4">
            <Sun className="h-10 w-10 text-amber-400 drop-shadow-[0_0_12px_rgba(251,191,36,.35)] sm:h-12 sm:w-12" strokeWidth={1.8} />
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">Weather Now</h1>
          </div>

          <div className="weather-search relative w-full min-w-0 md:ml-auto md:max-w-[min(70%,900px)]">
            <form onSubmit={submitSearch} className="flex w-full items-center gap-3">
              <div ref={suggestionBoxRef} className="relative min-w-0 flex-1">
                <div className="flex h-[54px] items-center gap-4 rounded-xl border border-[#3b5680] bg-[#142b4d]/95 px-4 shadow-inner shadow-black/10 transition focus-within:border-sky-400 focus-within:ring-2 focus-within:ring-sky-400/20">
                  {searching ? <LoaderCircle className="h-7 w-7 shrink-0 animate-spin text-sky-300" /> : <Search className="h-7 w-7 shrink-0 text-slate-300" />}
                  <input
                    ref={searchRef}
                    value={query}
                    onChange={(event) => { setQuery(event.target.value); setError(""); }}
                    onFocus={() => suggestions.length && setShowSuggestions(true)}
                    onKeyDown={handleKeyDown}
                    placeholder="Search for a city or country..."
                    aria-label="Search for a city or country"
                    autoComplete="off"
                    className="h-full min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-slate-300 sm:text-xl"
                  />
                  {query && <button type="button" onClick={() => { setQuery(""); setError(""); }} className="rounded-full p-1 text-slate-300 hover:bg-white/10" aria-label="Clear search"><X size={19} /></button>}
                </div>

                {showSuggestions && query.trim().length >= 2 && (
                  <div className="absolute left-0 right-0 top-[62px] z-30 overflow-hidden rounded-2xl border border-[#3b5680] bg-[#102545] shadow-2xl shadow-black/50">
                    {suggestions.length ? suggestions.map((item, index) => (
                      <button
                        type="button"
                        key={`${item.id}-${item.latitude}`}
                        onClick={() => choosePlace(item)}
                        onMouseEnter={() => setSelectedSuggestion(index)}
                        className={`flex w-full items-center gap-3 border-b border-white/[0.06] px-5 py-3.5 text-left last:border-0 hover:bg-sky-400/10 ${selectedSuggestion === index ? "bg-sky-400/10" : ""}`}
                      >
                        <MapPin className="h-5 w-5 shrink-0 text-sky-300" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-semibold text-white">{item.name}</span>
                          <span className="block truncate text-sm text-slate-400">{[item.admin1, item.country].filter(Boolean).join(", ")}</span>
                        </span>
                        <span className="text-xs text-slate-500">{item.country_code || ""}</span>
                      </button>
                    )) : (
                      <p className="px-5 py-4 text-sm text-slate-300">{searching ? "Finding places..." : "No matching places found."}</p>
                    )}
                  </div>
                )}
              </div>
              <button type="submit" className="h-[54px] rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 px-5 text-sm font-semibold shadow-lg shadow-blue-900/30 transition hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 sm:px-7 sm:text-base">
                Search
              </button>
            </form>
            {error && <p className="absolute left-2 top-[72px] z-20 mt-1 text-sm text-amber-300">{error}</p>}
          </div>
        </header>

        {loadingError && (
          <div className="mb-5 flex items-center justify-between rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
            {loadingError}
            <button onClick={() => setPlace({ ...place })} className="font-semibold underline">Retry</button>
          </div>
        )}

        <section className="dashboard-layout">
          <div className="min-w-0">
            <div className="hero-card relative min-h-[285px] overflow-hidden rounded-[22px] border border-[#3c5883] sm:min-h-[300px]">
              <div className="hero-overlay absolute inset-0" />
              <div className="relative z-10 flex h-full min-h-[285px] flex-col justify-around p-5 sm:min-h-[300px] sm:p-6">
                <div className="flex flex-col justify-between gap-6 md:flex-row">
                  <div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-9 w-9 shrink-0 fill-white text-white sm:h-10 sm:w-10" />
                      <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{place.name}, {place.country}</h2>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-base text-slate-100 sm:text-lg">
                      <CalendarDays className="h-7 w-7 shrink-0" />
                      <span>{dateLabel}</span>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#041a39]/80 px-4 py-2 shadow-lg backdrop-blur-sm">
                      <WeatherArt symbol={todayInfo?.symbol || "sun"} className="h-8 w-8" />
                      <span className="text-sm font-semibold">{todayInfo?.label || "Loading weather"}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 self-start md:mt-7">
                    <WeatherArt symbol={todayInfo?.symbol || "sun"} className="h-20 w-20 sm:h-24 sm:w-24 drop-shadow-[0_5px_18px_rgba(70,180,255,.22)]" />
                    <div>
                      <div className="text-5xl font-bold leading-none tracking-tight sm:text-6xl">{current ? `${round(current.temperature_2m)}°` : "--°"}</div>
                      <p className="mt-2 whitespace-nowrap text-sm text-slate-100 sm:text-lg">Feels like {current ? `${round(current.apparent_temperature)}°` : "--°"}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 max-w-[360px] border-t border-white/30 pt-3">
                  <p className="text-sm leading-relaxed text-slate-100 sm:text-base">
                    {todayInfo ? `${todayInfo.label} conditions in ${place.name} today.` : "Getting the latest weather conditions..."}
                  </p>
                  {weather?.daily?.sunrise?.[0] && (
                    <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-200">
                      <span className="flex items-center gap-2"><Sunrise size={17} className="text-amber-300" /> Sunrise {formatHour(weather.daily.sunrise[0])}</span>
                      <span className="flex items-center gap-2"><Sunset size={17} className="text-orange-300" /> Sunset {formatHour(weather.daily.sunset[0])}</span>
                    </div>
                  )}
                </div>
                {loadingWeather && <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full bg-black/30 px-3 py-1.5 text-xs text-white/80"><LoaderCircle size={14} className="animate-spin" /> Updating</div>}
              </div>
            </div>

            <div className="metrics-grid">
              <MetricCard Icon={Thermometer} title="Temperature" value={current ? `${round(current.apparent_temperature)}°` : "--"} note="Feels like" iconNote={House} />
              <MetricCard Icon={Droplet} title="Humidity" value={current ? `${round(current.relative_humidity_2m)}%` : "--"} note="Relative humidity" iconNote={Droplet} />
              <MetricCard Icon={Wind} title="Wind" value={current ? `${round(current.wind_speed_10m)} km/h` : "--"} note="Wind speed" iconNote={Wind} />
              <MetricCard Icon={Gauge} title="Pressure" value={current ? `${round(current.pressure_msl)} hPa` : "--"} note="Sea level pressure" iconNote={Gauge} />
            </div>
          </div>

          <aside className="rounded-[22px] border border-[#314d76] bg-gradient-to-br from-[#12294a] to-[#102442] p-3 shadow-xl shadow-black/10 sm:p-4">
            <div className="mb-3 flex items-center gap-3 px-1 pt-1">
              <Clock3 className="h-7 w-7 text-white" />
              <h3 className="text-xl font-semibold">Hourly forecast</h3>
            </div>
            <div className="hourly-list">
              {hourly.map((item) => {
                const info = weatherInfo(item.code);
                return (
                  <div key={item.time} className="grid grid-cols-[48px_38px_minmax(0,1fr)_38px] items-center gap-2 rounded-xl border border-white/[0.035] bg-white/[0.045] px-2.5 py-1.5 transition hover:bg-white/[0.09] sm:grid-cols-[56px_42px_minmax(0,1fr)_42px]">
                    <span className="text-xs text-slate-200 sm:text-sm">{formatHour(item.time)}</span>
                    <WeatherArt symbol={info.symbol} className="h-9 w-9" />
                    <span className="truncate text-xs text-slate-200 sm:text-sm">{info.label}</span>
                    <strong className="text-right text-base sm:text-lg">{round(item.temperature)}°</strong>
                  </div>
                );
              })}
              {!hourly.length && <div className="flex h-56 items-center justify-center text-slate-400"><LoaderCircle className="mr-2 animate-spin" size={20} /> Loading hourly forecast</div>}
            </div>
          </aside>
        </section>

        <section className="forecast-grid" aria-label="7-day weather forecast">
          {days.map((day, index) => {
            const info = weatherInfo(day.code);
            return (
              <article key={day.date} className="metric-card flex min-h-[124px] min-w-0 flex-col items-center justify-between rounded-[18px] border border-[#314d76] bg-gradient-to-br from-[#142b4d] to-[#102442] p-3 text-center shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:border-sky-400/60">
                <h3 className="forecast-day text-sm font-semibold">{index === 0 ? "Today" : formatDay(day.date)}</h3>
                <WeatherArt symbol={info.symbol} className="forecast-icon" />
                <p className="forecast-label min-h-4 text-xs text-slate-200">{info.label}</p>
                <div className="forecast-temperatures mt-1 flex items-center gap-2 text-base font-bold">
                  <span>{round(day.max)}°</span>
                  <span className="font-medium text-slate-400">{round(day.min)}°</span>
                </div>
              </article>
            );
          })}
        </section>

        <footer className="pb-0 pt-6 text-center text-[10px] text-slate-500">
          Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="text-sky-300 hover:text-sky-200">Open-Meteo</a>
          <span className="mx-2">·</span>
        Designed & Developed by Mina Morcos
        </footer>
      </div>
    </main>
  );
}

export default App;