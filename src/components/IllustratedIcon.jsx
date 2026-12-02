
function IllustratedIcon({ name, className = "", size, strokeWidth = 2, ...props }) {
  
  const drawings = {
    search: <><circle cx="10.5" cy="10.5" r="6.8" fill="url(#glass)" stroke="#8CE7FF" strokeWidth="1.5"/><path d="m15.6 15.6 5.1 5.1" stroke="#FFD166" strokeWidth="3" strokeLinecap="round"/><path d="M7 9.5c.5-2 2.1-3.2 4.1-3.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" opacity=".8"/></>,
    sun: <><g stroke="#FFB52E" strokeWidth="2.5" strokeLinecap="round"><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.5 4.5l2.1 2.1m10.8 10.8 2.1 2.1m0-15-2.1 2.1M6.6 17.4l-2.1 2.1"/></g><circle cx="12" cy="12" r="6.2" fill="url(#gold)" stroke="#FFE18A" strokeWidth="1.2"/><ellipse cx="10" cy="9.5" rx="2.2" ry="1.3" fill="#FFF9D9" opacity=".55"/></>,
    "map-pin": <><path d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z" fill="url(#pin)" stroke="#FFB4C3" strokeWidth="1.2"/><circle cx="12" cy="10" r="3.1" fill="#FFF4D6" stroke="#F59E0B" strokeWidth="1.5"/><circle cx="11" cy="9" r="1" fill="#FFFFFF"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3" fill="url(#blue)" stroke="#8CE0FF" strokeWidth="1.3"/><path d="M7 2.5v5M17 2.5v5M3 9h18" stroke="#D8F5FF" strokeWidth="1.8" strokeLinecap="round"/><path d="M7 13h3m4 0h3M7 17h3" stroke="#FFE28A" strokeWidth="1.7" strokeLinecap="round"/><circle cx="17" cy="17" r="1.2" fill="#FF9E55"/></>,
    clock: <><circle cx="12" cy="12" r="9" fill="url(#blue)" stroke="#8CE0FF" strokeWidth="1.3"/><path d="M12 6.5V12l4 2.5" stroke="#FFE18A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="1.4" fill="#FFFFFF"/></>,
    thermometer: <><path d="M9 14.5V5a3.5 3.5 0 0 1 7 0v9.5a5.5 5.5 0 1 1-7 0Z" fill="url(#hot)" stroke="#FFC4B4" strokeWidth="1.3"/><path d="M12.5 8v9" stroke="#FFF3D4" strokeWidth="2.2" strokeLinecap="round"/><circle cx="12.5" cy="18" r="2.5" fill="#FFE36E"/><path d="M16 6h2" stroke="#FFFFFF" strokeWidth="1.2" opacity=".8"/></>,
    droplet: <><path d="M12 2.2S5 10.8 5 15.1a7 7 0 0 0 14 0C19 10.8 12 2.2 12 2.2Z" fill="url(#water)" stroke="#9DEBFF" strokeWidth="1.2"/><path d="M8.3 15.4a3.7 3.7 0 0 0 3.7 3.3" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round"/><path d="M10 7.5 8.5 10" stroke="#FFFFFF" strokeWidth="1.2" opacity=".7"/></>,
    wind: <><path d="M3 8h12a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 1-2.5 2.5M4 16h7" fill="none" stroke="#78DFFF" strokeWidth="2.2" strokeLinecap="round"/><path d="M3 8h6" stroke="#FFE18A" strokeWidth="2.2" strokeLinecap="round"/></>,
    gauge: <><path d="M4 18a9 9 0 1 1 16 0" fill="url(#blue)" stroke="#8CE0FF" strokeWidth="1.5"/><path d="m12 14 5-5" stroke="#FFB547" strokeWidth="2.5" strokeLinecap="round"/><circle cx="12" cy="14" r="2.2" fill="#FFE27A" stroke="#FFF4C2"/><path d="M5 18h14" stroke="#B6EEFF" strokeWidth="1.5" strokeLinecap="round"/></>,
    house: <><path d="m3 10.5 9-7 9 7v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5Z" fill="url(#blue)" stroke="#8CE0FF" strokeWidth="1.3"/><path d="M9 21v-7h6v7" fill="#FFD166" stroke="#FFF0B8" strokeWidth="1.2"/><path d="m2 11 10-8 10 8" fill="none" stroke="#FFBE55" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><rect x="5.5" y="12" width="2.5" height="3" rx=".5" fill="#B9F0FF"/></>,
    loader: <><circle cx="12" cy="12" r="8.5" stroke="#4B759D" strokeWidth="3" fill="none"/><path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" stroke="#FFD166" strokeWidth="3" strokeLinecap="round" fill="none"/><path d="M20.5 12a8.5 8.5 0 0 1-5 7.8" stroke="#72DFFF" strokeWidth="3" strokeLinecap="round" fill="none"/></>,
    x: <><circle cx="12" cy="12" r="9" fill="#572D49" stroke="#FF9BA8" strokeWidth="1.2"/><path d="m8 8 8 8M16 8l-8 8" stroke="#FFD9D9" strokeWidth="2" strokeLinecap="round"/></>,
    sunrise: <><path d="M3 18h18" stroke="#B9E9FF" strokeWidth="1.8" strokeLinecap="round"/><path d="M5 16a7 7 0 0 1 14 0" fill="url(#gold)" stroke="#FFB547" strokeWidth="1.2"/><path d="M12 2v4M4.5 6l2.2 2.2m12.8-2.2-2.2 2.2M2 11h3m14 0h3" stroke="#FFD166" strokeWidth="2" strokeLinecap="round"/><path d="m9 14 3-3 3 3" fill="none" stroke="#FFF0B8" strokeWidth="1.5"/></>,
    sunset: <><path d="M3 18h18" stroke="#B9E9FF" strokeWidth="1.8" strokeLinecap="round"/><path d="M5 16a7 7 0 0 1 14 0" fill="url(#sunset)" stroke="#FF8A65" strokeWidth="1.2"/><path d="M12 2v4M4.5 6l2.2 2.2m12.8-2.2-2.2 2.2M2 11h3m14 0h3" stroke="#FFB547" strokeWidth="2" strokeLinecap="round"/><path d="m9 12 3 3 3-3" fill="none" stroke="#FFF0B8" strokeWidth="1.5"/></>,
  };

  return (
    <svg viewBox="0 0 24 24" width={size || undefined} height={size || undefined} className={className} strokeWidth={strokeWidth} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" {...props}>
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFF6A5"/><stop offset=".55" stopColor="#FFC247"/><stop offset="1" stopColor="#FF8A32"/></linearGradient>
        <linearGradient id="blue" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#3CCBFA"/><stop offset="1" stopColor="#1765C5"/></linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#A4F2FF"/><stop offset=".45" stopColor="#39C7F5"/><stop offset="1" stopColor="#1673D8"/></linearGradient>
        <linearGradient id="hot" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFB36B"/><stop offset="1" stopColor="#F04458"/></linearGradient>
        <linearGradient id="pin" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FF9AAE"/><stop offset="1" stopColor="#E83E73"/></linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8DEAFF"/><stop offset="1" stopColor="#2586D8"/></linearGradient>
        <linearGradient id="sunset" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFD36B"/><stop offset="1" stopColor="#FF6B65"/></linearGradient>
      </defs>
      {drawings[name] || drawings.sun}
    </svg>
  );
}

const Search = (props) => <IllustratedIcon name="search" {...props} />;
const Sun = (props) => <IllustratedIcon name="sun" {...props} />;
const MapPin = (props) => <IllustratedIcon name="map-pin" {...props} />;
const CalendarDays = (props) => <IllustratedIcon name="calendar" {...props} />;
const Clock3 = (props) => <IllustratedIcon name="clock" {...props} />;
const Thermometer = (props) => <IllustratedIcon name="thermometer" {...props} />;
const Droplet = (props) => <IllustratedIcon name="droplet" {...props} />;
const Wind = (props) => <IllustratedIcon name="wind" {...props} />;
const Gauge = (props) => <IllustratedIcon name="gauge" {...props} />;
const House = (props) => <IllustratedIcon name="house" {...props} />;
const LoaderCircle = (props) => <IllustratedIcon name="loader" {...props} />;
const X = (props) => <IllustratedIcon name="x" {...props} />;
const Sunrise = (props) => <IllustratedIcon name="sunrise" {...props} />;
const Sunset = (props) => <IllustratedIcon name="sunset" {...props} />;


export {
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
};