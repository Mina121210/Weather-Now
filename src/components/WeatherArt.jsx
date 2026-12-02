
function WeatherArt({ symbol = "sun", className = "" }) {
  
  const cloud = <g>
    <path d="M23 55h43c10 0 17-7 17-16 0-9-7-16-16-16-2-12-12-20-24-18-10 1-17 9-18 19-10-1-18 6-18 16 0 9 7 15 16 15Z" fill="#DCEBFA" stroke="#91B8DA" strokeWidth="2.5" />
    <path d="M14 49c4 4 9 6 15 6h37c7 0 12-3 15-8" fill="none" stroke="#FFFFFF" strokeWidth="3" opacity=".75" />
  </g>;

  return (
    <svg viewBox="0 0 96 88" className={className} role="img" aria-label={`${symbol} weather`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`sun-${symbol}`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FFF176"/><stop offset="1" stopColor="#FF9800"/>
        </linearGradient>
        <linearGradient id={`rain-${symbol}`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#75E0FF"/><stop offset="1" stopColor="#168BFF"/>
        </linearGradient>
      </defs>
      {symbol === "sun" && <>
        <g stroke="#FFB52E" strokeWidth="4" strokeLinecap="round">
          <path d="M48 4v8M48 64v8M12 38h8M76 38h8M22 12l6 6M68 58l6 6M74 12l-6 6M28 58l-6 6"/>
        </g>
        <circle cx="48" cy="38" r="23" fill={`url(#sun-${symbol})`} stroke="#FFD45A" strokeWidth="2"/>
        <circle cx="40" cy="32" r="3" fill="#FFF8D2" opacity=".7"/>
      </>}
      {symbol === "cloud-sun" && <>
        <circle cx="62" cy="27" r="17" fill={`url(#sun-${symbol})`} />
        <g stroke="#FFB52E" strokeWidth="3" strokeLinecap="round"><path d="M62 3v6M86 27h-6M78 10l-4 4"/></g>{cloud}
      </>}
      {symbol === "cloud" && cloud}
      {symbol === "fog" && <>
        {cloud}<g stroke="#9CC6E8" strokeWidth="4" strokeLinecap="round"><path d="M20 66h55M28 76h43"/></g>
      </>}
      {symbol === "rain" && <>
        {cloud}<g stroke={`url(#rain-${symbol})`} strokeWidth="6" strokeLinecap="round"><path d="m31 64-5 12M49 64l-5 12M67 64l-5 12"/></g>
      </>}
      {symbol === "drizzle" && <>
        {cloud}<g fill="#55C9F5"><circle cx="31" cy="68" r="3"/><circle cx="49" cy="73" r="3"/><circle cx="67" cy="67" r="3"/></g>
      </>}
      {symbol === "snow" && <>
        {cloud}<g stroke="#8BE5FF" strokeWidth="3" strokeLinecap="round"><path d="M30 65v12m-5-9 10 6m0-6-10 6M52 65v12m-5-9 10 6m0-6-10 6M73 65v12m-5-9 10 6m0-6-10 6"/></g>
      </>}
      {symbol === "storm" && <>
        {cloud}<path d="m51 55-15 21h12l-4 12 20-25H51l7-8Z" fill="#FFD34E" stroke="#F59E0B" strokeWidth="2" strokeLinejoin="round"/>
      </>}
    </svg>
  );
}

export default WeatherArt;