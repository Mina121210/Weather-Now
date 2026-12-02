
# Weather Now

Weather Now is a responsive weather dashboard built with React and Vite.
It lets users search for cities around the world and view current
weather conditions, an hourly outlook, and a seven-day forecast in a
clean, visual interface.


## Features

-   **City search and suggestions** --- search for a city and choose a
    matching location from the suggestions.
-   **Current weather** --- view the current temperature, weather
    condition, and selected location.
-   **Weather details** --- review key conditions such as feels-like
    temperature, humidity, wind speed, and atmospheric pressure when the
    API provides them.
-   **Hourly forecast** --- see the upcoming hourly conditions,
    including temperature and precipitation probability.
-   **Seven-day forecast** --- compare daily weather conditions and
    minimum/maximum temperatures.
-   **Sunrise and sunset** --- view local sunrise and sunset times when
    available.
-   **Responsive interface** --- layouts adapt to desktop, tablet, and
    mobile screen sizes.
-   **Custom weather visuals** --- weather illustrations and interface
    icons are rendered within the application.


## Built With

-   [React] --- component-based user interface.
-   [Vite] --- development server and frontend build
    tooling.
-   [Tailwind CSS] --- utility-first styling.
-   JavaScript (ES modules)
-   Fetch API --- native browser requests; no dedicated HTTP client library is required.
-   [Open-Meteo Geocoding API] --- city search and location coordinates.
-   [Open-Meteo Forecast API] --- current conditions and forecast data.


## Getting Started

### Prerequisites

Make sure you have the following installed:

-   Node.js (a current LTS release is recommended)
-   npm

### Installation

1.  Clone the repository or download the project files.

2.  Open a terminal in the project root.

3.  Install the project dependencies: npm install


### Run the Development Server

npm run dev

Open the local URL printed by Vite in your terminal.


## API Information

Weather Now uses the Open-Meteo services:

  -----------------------------------------------------------------------
  Service                             Purpose
  ----------------------------------- -----------------------------------
  Geocoding API                       Finds matching cities and returns
                                      their geographic coordinates.

  Forecast API                        Returns current weather, hourly
                                      data, and daily forecast
                                      information.
  -----------------------------------------------------------------------

The application requests weather information using the selected
location's latitude and longitude. Forecast values are requested in
Celsius and wind speed in kilometres per hour. The API response uses the
location's automatic time zone.

Open-Meteo's public endpoints are used directly from the browser through
the native Fetch API. No API key is configured in the supplied
application code.



## Project Structure

├── components/
│   ├── HourlyCard.jsx
│   └── WeatherIcon.jsx
├── data/
│   └── weather.js
├── services/
│   └── weatherApi.js
├── utils/
│   └── weather.js
├── App.jsx
├── index.css
└── main.jsx


-   `App.jsx` --- main application interface and weather dashboard state.
-   `components/` --- reusable hourly forecast and weather icon components.
-   `services/weatherApi.js` --- functions for city lookup and weather forecast requests.
-   `utils/weather.js` --- weather descriptions and date/time formatting helpers.
-   `data/weather.js` --- weather-code descriptions and icon mapping utilities.
-   `index.css` --- application styling.
-   `main.jsx` --- React application entry point.



## Notes

-   An internet connection is required to search for locations and
    retrieve weather data.
-   Weather information depends on the availability and accuracy of the
    Open-Meteo service.
-   This project is a frontend weather dashboard; it does not include a
    custom backend or user account system.