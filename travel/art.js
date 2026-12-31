'use strict';
const icons = {
  home:'<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 16h6"/>',
  map:'<circle cx="12" cy="12" r="9.3"/><path d="m16.6 7.4-2.9 6.3-6.3 2.9 2.9-6.3z"/>',
  shop:'<path d="M5 7h14l1.6 12A2 2 0 0 1 18.7 21H5.3a2 2 0 0 1-1.9-2z"/><path d="M8.5 9V6a3.5 3.5 0 1 1 7 0v3"/>',
  user:'<circle cx="12" cy="7.7" r="4.5"/><path d="M3.5 21v-1a8.8 7.8 0 0 1 17 0v1"/>',
  qr:'<rect x="3" y="3" width="6.5" height="6.5" rx="1.2"/><rect x="14.5" y="3" width="6.5" height="6.5" rx="1.2"/><rect x="3" y="14.5" width="6.5" height="6.5" rx="1.2"/><path d="M15 15h2v2h-2zm6 0v2m-6 4h2m4-1v1h-1"/>',
  crown:'<path d="m3 6 5 4 4-7 4 7 5-4-2 12H5z" fill="currentColor"/><path d="M6 21h12"/>',
  arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
  next:'<path d="m9 6 6 6-6 6"/>', back:'<path d="m15 5-7 7 7 7"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  check:'<path d="m5 12 5 5L20 7"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  phone:'<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M11 18h2"/>',
  history:'<path d="M3 11a9 9 0 1 1 2 7M3 5v6h5M12 7v6l3 2"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  plane:'<path d="m2 13 20-10-6 18-5-6-4 3v-4Zm5 1L22 3 11 15"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8c-9 0-7-6-4-6 2 0 4 4 4 6 9 0 7-6 4-6-2 0-4 4-4 6Z"/>',
  coin:'<circle cx="12" cy="12" r="9"/><path d="m9 7 3 4 3-4m-6 4h6m-6 3h6m-3-3v6"/>',
  points:'<circle cx="12" cy="12" r="9.3"/><path d="m12 6 1.7 3.5 3.8.6-2.8 2.7.7 3.9-3.4-1.9-3.4 1.9.7-3.9-2.8-2.7 3.8-.6Z"/>',
  tickets:'<path d="M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM15 5v2m0 4v2m0 4v2"/>',
  friends:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 5a3.8 3.8 0 0 1 0 7m2 3a7 7 0 0 1 4 6"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.5 2.6c-1.4.7-1.5 1.1-1.5 2.4m0 3h.01"/>',
  reset:'<path d="M3 11a9 9 0 1 1 2 7M3 5v6h5"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10q0 1 1 1h1"/>',
  heart:'<path d="M12 21 4 13C-2 7 6-1 12 6c6-7 14 1 8 7z"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h2m3 0h2"/>',
};
function icon(name, size=22) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icons[name]}</svg>`;
}
const illustrations = {
  wallet:['#ffb948','#fa5f31',`<g transform="rotate(-10 34 32)">
    <rect x="13" y="14" width="44" height="36" rx="7" fill="#b7491e"/>
    <rect x="19" y="8" width="34" height="28" rx="4" fill="#ffc453"/><path d="M19 15h34v5H19" fill="#fff0ad"/>
    <rect x="10" y="20" width="46" height="35" rx="7" fill="url(#wallet)"/>
    <path d="M13 25q1-2 6-2h30" stroke="#ffd192" stroke-width="1.8" fill="none"/>
    <rect x="36" y="31" width="24" height="15" rx="6" fill="#ffebba"/><circle cx="44" cy="38.5" r="3" fill="#f67f32"/></g>
    <circle cx="49" cy="15" r="11" fill="#ff6a38"/><path d="M44 15h10m-5-5v10" stroke="white" stroke-linecap="round" stroke-width="3.3"/>`],
  earn:['#57e3bd','#009489',`<g transform="rotate(-12 32 32)">
    <rect x="7" y="13" width="48" height="34" rx="7" fill="url(#earn)"/>
    <path d="M7 22h48v7H7" fill="#097e73"/><path d="M14 37h12" stroke="#ecfff6" stroke-width="4" stroke-linecap="round"/></g>
    <circle cx="43" cy="41" r="16.8" fill="#dfa135"/><circle cx="43" cy="39" r="16" fill="#ffcc52"/>
    <circle cx="43" cy="39" r="12.5" fill="none" stroke="#ffed95" stroke-width="2"/>
    <path d="m43 29 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#fffae5"/>`],
  box:['#ff967d','#f04960',`<g transform="rotate(8 32 33)">
    <path d="M32 21C13 22 10 8 20 9c8 1 12 12 12 12 7-20 25-15 19-6-3 5-13 7-19 6Z" stroke="#ff6e59" stroke-width="5.5" fill="none"/>
    <rect x="11" y="25" width="43" height="31" rx="6" fill="url(#box)"/>
    <path d="M11 31h43v5H11" fill="#df3845" opacity=".55"/>
    <rect x="7" y="19" width="51" height="14" rx="4" fill="url(#box)"/>
    <path d="M27 19h11v37H27" fill="#ffdd7b"/><path d="M32 19v37" stroke="#fff4c6" stroke-width="2"/></g>`],
  log:['#86c6ff','#4780e2',`<g transform="rotate(-9 32 32)">
    <rect x="12" y="10" width="40" height="46" rx="7" fill="url(#log)"/>
    <path fill="#c3e6ff" d="m38 10 14 14h-9a5 5 0 0 1-5-5Z"/>
    <path d="M21 25h9m-9 8h17m-17 8h10" stroke="white" stroke-width="3.6" stroke-linecap="round"/></g>
    <circle cx="46" cy="45" r="12.5" stroke="#5993f1" stroke-width="3" fill="#dbf4ff"/><path d="M46 38v7l5 3" stroke="#4888e4" stroke-width="3" fill="none" stroke-linecap="round"/>`],
};
function art(name) {
  const [light,dark,paths]=illustrations[name];
  return `<svg viewBox="0 0 66 66" aria-hidden="true"><defs><linearGradient id="${name}" x1=".15" y1="0" x2=".85" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>${paths}</svg>`;
}
