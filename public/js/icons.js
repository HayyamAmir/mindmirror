/* =========================================================
   MindMirror — icon set (simple line icons, drawn for this project)
   icon('moon') → <svg>…</svg>   ·   colour follows the text colour (currentColor)
   ========================================================= */
const ICONS = {
  /* personality types */
  moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  balance: '<path d="M12 4v16M8 20h8M5 7h14"/><path d="M5 7l-2.8 6.2a2.8 2.8 0 0 0 5.6 0z"/><path d="M19 7l-2.8 6.2a2.8 2.8 0 0 0 5.6 0z"/><circle cx="12" cy="4" r="1.2"/>',
  contrast: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none"/>',
  orbit: '<circle cx="12" cy="12" r="3.2"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(-28 12 12)"/><circle cx="19.6" cy="7.6" r="1.1" fill="currentColor" stroke="none"/>',
  brain: '<path d="M11 5.2A3 3 0 0 0 5.8 6.7 3 3 0 0 0 4 11.4a3.2 3.2 0 0 0 1.6 5.3A3 3 0 0 0 11 18.8z"/><path d="M13 5.2a3 3 0 0 1 5.2 1.5 3 3 0 0 1 1.8 4.7 3.2 3.2 0 0 1-1.6 5.3 3 3 0 0 1-5.4 2.1z"/><path d="M11 9.5H9.2M13 13h1.8"/>',
  heart: '<path d="M12 20s-7.5-4.6-9-9.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 9 3.4C19.5 15.4 12 20 12 20z"/>',
  clipboard: '<rect x="5" y="4.5" width="14" height="16.5" rx="2"/><rect x="9" y="2.8" width="6" height="3.4" rx="1"/><path d="M8.8 13.2l2.2 2.2 4.2-4.4"/>',
  wind: '<path d="M3 8.5h10.5a2.8 2.8 0 1 0-2.8-2.8"/><path d="M3 12.5h15a2.8 2.8 0 1 1-2.8 2.8"/><path d="M3 16.5h6.5"/>',
  palette: '<path d="M12 3.2a8.8 8.8 0 0 0 0 17.6c1.1 0 1.8-.8 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8h2.1a4.1 4.1 0 0 0 4.1-4.1C20.8 6.6 16.9 3.2 12 3.2z"/><circle cx="7.6" cy="11.2" r="1.1" fill="currentColor" stroke="none"/><circle cx="10" cy="7.4" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.6" cy="7.4" r="1.1" fill="currentColor" stroke="none"/>',
  wrench: '<path d="M14.6 6.4a4.2 4.2 0 0 0-5.5 5.4L3.4 17.5a1.9 1.9 0 0 0 2.7 2.7l5.7-5.7a4.2 4.2 0 0 0 5.4-5.5l-2.5 2.5-2.3-.6-.6-2.3z"/>',
  anchor: '<circle cx="12" cy="5" r="2"/><path d="M12 7v14"/><path d="M8.5 11h7"/><path d="M4 13.5a8 8 0 0 0 16 0"/><path d="M4 13.5l-1.4 1.6M20 13.5l1.4 1.6"/>',
  droplet: '<path d="M12 3.2s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/><path d="M9.2 14.6a2.8 2.8 0 0 0 2.4 2.7"/>',
  crown: '<path d="M3.5 8.5l4.3 3.8L12 5.5l4.2 6.8 4.3-3.8-1.8 9.5H5.3z"/><path d="M5.6 20.5h12.8"/>',
  handshake: '<path d="M2.5 11.5l3.7-4 3.5 1.2"/><path d="M21.5 11.5l-3.7-4-5.3 1.6-3 2.6a1.6 1.6 0 0 0 2.2 2.3l2.3-1.8 4.7 4.4"/><path d="M5.5 13.5l4.2 4a1.5 1.5 0 0 0 2.1-.1l1.1-1.2"/><path d="M12.4 17.8l1.1.9a1.5 1.5 0 0 0 2-.2l2-2.2"/>',
  /* traits */
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.8 14a5 5 0 0 1 5.2 5"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.3 8.7l-2 4.6-4.6 2 2-4.6z"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="M8 13.5h2M14 13.5h2M8 17h2"/>',
  bulb: '<path d="M9.2 17.5h5.6M10 20.8h4"/><path d="M12 3a6 6 0 0 0-3.7 10.7c.6.5.9 1.2.9 2v.3h5.6v-.3c0-.8.3-1.5.9-2A6 6 0 0 0 12 3z"/>',
  waves: '<path d="M2.5 9c1.8-1.8 3.7-1.8 5.5 0s3.7 1.8 5.5 0 3.7-1.8 5.5 0 2.2 1.2 2.5.8"/><path d="M2.5 15c1.8-1.8 3.7-1.8 5.5 0s3.7 1.8 5.5 0 3.7-1.8 5.5 0 2.2 1.2 2.5.8"/>',
  flag: '<path d="M5 21V3.8"/><path d="M5 4.5h11.5l-2.2 4 2.2 4H5"/>',
  /* interface */
  sparkles: '<path d="M11 3.5l1.7 4.6 4.6 1.7-4.6 1.7L11 16.1l-1.7-4.6-4.6-1.7 4.6-1.7z"/><path d="M18.5 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.6 13.4L7.2 21l4.8-2.8 4.8 2.8-1.4-7.6"/>',
  sprout: '<path d="M12 21v-8.5"/><path d="M12 12.5C12 8.6 9.2 6.5 5 6.5c0 3.9 2.8 6 7 6z"/><path d="M12 10.5c0-3.3 2.4-5.5 6.5-5.5 0 3.3-2.4 5.5-6.5 5.5z"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><path d="M12 14.5v2.5"/>',
  folder: '<path d="M3.5 7.2c0-1 .8-1.7 1.7-1.7h4l2 2h7.6c1 0 1.7.8 1.7 1.7v8.6c0 1-.8 1.7-1.7 1.7H5.2c-1 0-1.7-.8-1.7-1.7z"/><path d="M9 13.5l2 2 4-4"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.4 3.6 5.2 3.6 8.5s-1.1 6.1-3.6 8.5c-2.5-2.4-3.6-5.2-3.6-8.5S9.5 5.9 12 3.5z"/>',
  shield: '<path d="M12 3l7.5 2.8v5.6c0 4.6-3.1 7.9-7.5 9.1-4.4-1.2-7.5-4.5-7.5-9.1V5.8z"/><path d="M9 12l2 2 4-4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  download: '<path d="M12 3.5v11.5M7 10.5l5 5 5-5"/><path d="M4.5 19.5h15"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  list: '<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.5" cy="6.5" r="1" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="4.5" cy="17.5" r="1" fill="currentColor" stroke="none"/>',
  shuffle: '<path d="M3 7h3.5c3.5 0 5 10 8.5 10H21"/><path d="M3 17h3.5c1.5 0 2.6-1.7 3.6-3.8M14.2 9.6C15 8.1 16 7 17.5 7H21"/><path d="M18.5 4.5L21 7l-2.5 2.5M18.5 14.5L21 17l-2.5 2.5"/>',
  keyboard: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M9.5 10h.01M13 10h.01M16.5 10h.01M7 14h10"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  mirror: '<circle cx="12" cy="10" r="7"/><path d="M12 17v3.5M8.5 21h7"/><path d="M9 7.5l3-1.5M8.8 11l5-3"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
  sun2: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon2: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
  up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
};

function icon(name, size = 20, cls = '') {
  const body = ICONS[name] || ICONS.sparkles;
  return `<svg class="ic${cls ? ' ' + cls : ''}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

/* Same icon as a picture (for the PDF report, which is drawn on <canvas>) */
const ICON_IMG = {};
function iconImage(name, color = '#5A3B8C', px = 96) {
  const key = name + color + px;
  if (ICON_IMG[key]) return ICON_IMG[key];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" color="${color}">${(ICONS[name] || ICONS.sparkles).replace(/currentColor/g, color)}</svg>`;
  ICON_IMG[key] = new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
  return ICON_IMG[key];
}
