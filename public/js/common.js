/* =========================================================
   MindMirror — shared code for every page
   (API calls, login session, theme, header/footer, back-to-top)
   ========================================================= */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- browser storage: only the login token and the theme are kept here ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('mm_' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('mm_' + k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem('mm_' + k); } catch {} },
};
const getSession = () => (store.get('session', null) || {}).user || null;
const getToken = () => (store.get('session', null) || {}).token || '';
const setSession = (token, user) => store.set('session', { token, user });

/* ---------- API helper: every page talks to the Node.js server, the server talks to MongoDB ---------- */
async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (getToken()) headers.Authorization = 'Bearer ' + getToken();
  let res;
  try {
    res = await fetch(path, { ...options, headers: { ...headers, ...(options.headers || {}) } });
  } catch {
    throw new Error('Cannot reach the server. Is "npm start" running?');
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && getToken()) { store.del('session'); }
  if (!res.ok) throw new Error(data.error || 'Server error (' + res.status + ')');
  return data;
}

/* ---------- theme ---------- */
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  store.set('theme', t);
  const b = $('themeBtn');
  if (b) { b.innerHTML = t === 'dark' ? ICON.sun : ICON.moon; b.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); }
}
applyTheme(store.get('theme', 'dark'));

/* ---------- icons + logo ---------- */
const ICON = {
  sun: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>',
  up: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
  menu: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
};
/* Logo: an arched standing mirror with a golden sparkle on top, pearl dots on the frame and a shine on the glass */
function logoSVG(size = 40) {
  return `<svg class="logo-mark" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">
<defs>
 <linearGradient id="cFr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C7B5FA"/><stop offset=".45" stop-color="#8460CF"/><stop offset="1" stop-color="#432878"/></linearGradient>
 <linearGradient id="cIn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6E4BB3"/><stop offset="1" stop-color="#2E1C57"/></linearGradient>
 <linearGradient id="cGl" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#F1EBFF"/><stop offset="1" stop-color="#D6C7F7"/></linearGradient>
 <linearGradient id="cGd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C4B0F7"/><stop offset="1" stop-color="#7A55C2"/></linearGradient>
 <clipPath id="cClip"><path d="M20 52V27a12 12 0 0 1 24 0v25z"/></clipPath>
</defs>
<ellipse cx="32" cy="60.2" rx="17" ry="1.8" fill="#2A1E4D" opacity=".18"/>
<path d="M13.5 56V27a18.5 18.5 0 0 1 37 0v29z" fill="url(#cFr)"/>
<path d="M15.2 55V27a16.8 16.8 0 0 1 33.6 0" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".9"/>
<path d="M18 54V27a14 14 0 0 1 28 0v27z" fill="url(#cIn)"/>
<path d="M20 52V27a12 12 0 0 1 24 0v25z" fill="url(#cGl)"/>
<g clip-path="url(#cClip)">
 <path d="M18 40L40 12l5 0L22 46z" fill="#fff" opacity=".75"/>
 <path d="M24 50L46 22v6L28 54z" fill="#fff" opacity=".45"/>
</g>
<path d="M41 44.5l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z" fill="#B49AF0"/>
<g fill="#fff"><circle cx="16.3" cy="20.5" r="1"/><circle cx="20.5" cy="13.8" r="1"/><circle cx="43.5" cy="13.8" r="1"/><circle cx="47.7" cy="20.5" r="1"/></g>
<rect x="10.5" y="55" width="43" height="5" rx="2.5" fill="url(#cFr)"/>
<rect x="12" y="55.6" width="40" height="1.2" rx=".6" fill="#fff" opacity=".35"/>
<path d="M32 2.2l1.7 4.4 4.4 1.7-4.4 1.7L32 14.4l-1.7-4.4-4.4-1.7 4.4-1.7z" fill="url(#cGd)"/>
<circle cx="25" cy="5.5" r="1" fill="#B49AF0"/><circle cx="39.5" cy="5" r="1.3" fill="#D6C7F7"/>
  </svg>`;
}

/* ---------- header / footer / back-to-top ---------- */
const NAV = [
  ['index.html', 'Home'], ['test.html', 'Take Test'], ['types.html', 'Types'],
  ['history.html', 'My Results'], ['stats.html', 'Statistics', 'admin'], ['admin.html', 'Questions', 'admin'],
];
function renderChrome(active) {
  const s = getSession();
  const links = NAV.filter(([, , role]) => !role || (s && s.role === 'admin'))
    .map(([href, label]) => `<a href="${href}" class="${href === active ? 'on' : ''}">${label}</a>`).join('');
  const user = s
    ? `<div class="user"><span class="avatar">${esc(s.name[0] || '?').toUpperCase()}</span><span class="uname">${esc(s.name)}${s.role === 'admin' ? ' <em>admin</em>' : ''}</span><button class="btn-sm ghost" id="logoutBtn">Log out</button></div>`
    : `<a class="btn-sm primary" href="login.html">Log in</a>`;
  document.body.insertAdjacentHTML('afterbegin', `
  <header class="top">
    <a class="brand" href="index.html" aria-label="MindMirror home">${logoSVG(46)}<span><b>Mind</b>Mirror</span></a>
    <nav class="links" id="navLinks">${links}</nav>
    <div class="right">
      <button class="icon-btn" id="themeBtn"></button>
      ${user}
      <button class="icon-btn menu" id="menuBtn" aria-label="Menu">${ICON.menu}</button>
    </div>
  </header>`);
  document.body.insertAdjacentHTML('beforeend', `
  <footer class="foot">
    <div class="brand small">${logoSVG(34)}<span><b>Mind</b>Mirror</span></div>
    <p>AI-powered personality assessment · ADBMS PBL Project · Built with HTML, CSS, JavaScript, Node.js, MongoDB</p>
    <p class="muted">All accounts, questions and results are stored in MongoDB.</p>
  </footer>
  <button class="to-top" id="toTop" aria-label="Back to top">${ICON.up}</button>
  <div class="toast" id="toast" role="status" hidden></div>`);
  applyTheme(store.get('theme', 'dark'));
  $('themeBtn').onclick = () => applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  $('menuBtn').onclick = () => $('navLinks').classList.toggle('open');
  if ($('logoutBtn')) $('logoutBtn').onclick = () => { store.del('session'); location.href = 'index.html'; };
  const top = $('toTop');
  const onScroll = () => top.classList.toggle('show', window.scrollY > 300);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  top.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
}
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.tm); toast.tm = setTimeout(() => (t.hidden = true), 2400);
}
/* Gate for pages that need a login or admin role */
function gate(el, need) {
  const s = getSession();
  if (!s) { el.innerHTML = `<div class="card empty"><h2>Please log in</h2><p class="muted">This page shows your own data, so you need to log in first.</p><a class="btn" href="login.html">Log in / Sign up</a></div>`; return false; }
  if (need === 'admin' && s.role !== 'admin') { el.innerHTML = `<div class="card empty"><h2>Admins only</h2><p class="muted">This page is for the admin. Log in with the admin account set in the <b>.env</b> file.</p><a class="btn" href="login.html">Go to login</a></div>`; return false; }
  return true;
}

/* Small helpers used by several pages */
const fmtDate = (d) => new Date(d).toLocaleString();
const qs = (k) => new URLSearchParams(location.search).get(k);
function showError(el, msg) { el.innerHTML = `<div class="card empty"><h2>Something went wrong</h2><p class="muted">${esc(msg)}</p><a class="btn" href="index.html">Go home</a></div>`; }
