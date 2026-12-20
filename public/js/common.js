
/* =========================================================
   MindMirror — shared code for every page
   (API calls, login session, theme, header/footer, back-to-top)
   ========================================================= */

const $ = (id) => document.getElementById(id);

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

/* ---------- browser storage ---------- */

const store = {
  get(k, d) {
    try {
      const v = localStorage.getItem('mm_' + k);
      return v === null ? d : JSON.parse(v);
    } catch {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('mm_' + k, JSON.stringify(v));
    } catch {}
  },
  del(k) {
    try {
      localStorage.removeItem('mm_' + k);
    } catch {}
  },
};

const getSession = () => (store.get('session', null) || {}).user || null;
const getToken = () => (store.get('session', null) || {}).token || '';
const setSession = (token, user) => store.set('session', { token, user });

/* ---------- API helper ---------- */

async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json' };

  if (getToken()) {
    headers.Authorization = 'Bearer ' + getToken();
  }

  let res;

  try {
    res = await fetch(path, {
      ...options,
      headers: { ...headers, ...(options.headers || {}) }
    });
  } catch {
    throw new Error(t('err.net'));
  }

  const data = await res.json().catch(() => ({}));

  if (res.status === 401 && getToken()) {
    store.del('session');
  }

  if (!res.ok) {
    throw new Error(data.error || 'Server error (' + res.status + ')');
  }

  return data;
}

/* ---------- theme ---------- */

function applyTheme(th) {
  document.documentElement.setAttribute('data-theme', th);
  store.set('theme', th);

  const b = $('themeBtn');

  if (b) {
    b.innerHTML = th === 'dark'
      ? icon('sun2', 20)
      : icon('moon2', 20);

    b.setAttribute(
      'aria-label',
      th === 'dark' ? t('theme.toLight') : t('theme.toDark')
    );
  }
}

applyTheme(store.get('theme', 'dark'));

/* ---------- logo ---------- */

const LOGO_SRC = window.LOGO_SRC || 'img/logo-mark.png';

function logoHTML(size = 44, tagline = true) {
  return `<img class="logo-mark" src="${LOGO_SRC}" width="${size}" height="${size}" alt="">` +
    `<span class="wm"><span class="wm-name"><b>Mind</b><i>Mirror</i></span>${tagline ? '<small>Reflect · Think · Grow</small>' : ''}</span>`;
}

/* ---------- header / footer / navigation ---------- */

/*
  Normal users:
  Home, About, Test, Types, History

  Admin:
  Dashboard, Statistics, Users' Results, Questions

  My Profile:
  Opens by clicking the user's avatar.
*/

const NAV = [
  // Normal user pages
  ['index.html', 'nav.home'],
  ['about.html', 'nav.about'],
  ['test.html', 'nav.test'],
  ['types.html', 'nav.types'],
  ['history.html', 'nav.history'],

  // Admin-only pages
  ['dashboard.html', 'nav.dashboard', 'admin'],
  ['stats.html', 'nav.stats', 'admin'],
  ['users-results.html', 'nav.userResults', 'admin'],
  ['admin.html', 'nav.questions', 'admin'],
];

let CHROME_ACTIVE = '', SCROLL_BOUND = false;

function buildChrome() {
  document.querySelectorAll(
    'header.top, footer.foot, .to-top, #toast'
  ).forEach((el) => el.remove());

  const s = getSession();
  const isAdmin = !!s && s.role === 'admin';
  const active = CHROME_ACTIVE;

  // Admin sees only admin pages.
  // Normal users see only normal user pages.
  const links = NAV
    .filter(([, , role]) => isAdmin ? role === 'admin' : role !== 'admin')
   .map(([href, key]) =>
  `<a href="${href}" class="${href === active ? 'on' : ''}">${t(key)}</a>`
)
    .join('');

  // User profile and logout
  const user = s
    ? `<div class="user">
        <a class="user-link" href="profile.html"
           title="${t('prof.open')}"
           aria-label="${t('prof.open')}">
          <span class="avatar">${esc(s.name[0] || '?').toUpperCase()}</span>
          <span class="uname">${esc(s.name)}${isAdmin ? ` <em>${t('admin')}</em>` : ''}</span>
        </a>
        <button class="btn-sm ghost" id="logoutBtn">${t('logout')}</button>
      </div>`
    : `<a class="btn-sm primary" href="login.html">${t('login')}</a>`;

  const langSel = `
    <select class="lang-sel" id="langSel" aria-label="${t('lang.label')}">
      ${Object.entries(LANGS).map(([k, v]) =>
        `<option value="${k}"${k === LANG ? ' selected' : ''}>${v.native}</option>`
      ).join('')}
    </select>`;

  // Header
  document.body.insertAdjacentHTML('afterbegin', `
    <header class="top${isAdmin ? ' is-admin' : ''}">
      <a class="brand" href="index.html" aria-label="MindMirror">
        ${logoHTML(44)}
      </a>

      <nav class="links" id="navLinks">
        ${links}
      </nav>

      <div class="right">
        ${langSel}

        <button class="icon-btn" id="themeBtn"></button>

        ${user}

        <button class="icon-btn menu" id="menuBtn"
                aria-label="${t('menu')}">
          ${icon('menu', 22)}
        </button>
      </div>
    </header>
  `);

  const fl = (href, key) => `<a href="${href}">${t(key)}</a>`;

  // Footer
  document.body.insertAdjacentHTML('beforeend', `
    <footer class="foot">
      <div class="foot-in">

        <div class="foot-brand">
          <a class="brand brand-lg" href="index.html">
            ${logoHTML(56)}
          </a>
          <p>${t('foot.d1')}</p>
          <p>${t('foot.d2')}</p>
        </div>

        <nav class="foot-col" aria-label="${t('foot.explore')}">
          <h4>${t('foot.explore')}</h4>

          ${
            isAdmin
              ? fl('dashboard.html', 'nav.dashboard')
                + fl('stats.html', 'nav.stats')
                + fl('users-results.html', 'nav.userResults')
                + fl('admin.html', 'nav.questions')
              : fl('about.html', 'nav.about')
                + fl('index.html', 'nav.home')
                + fl('test.html', 'nav.test')
                + fl('types.html', 'nav.types')
                + fl('history.html', 'nav.history')
          }
        </nav>

        <nav class="foot-col" aria-label="${t('foot.account')}">
          <h4>${t('foot.account')}</h4>

          ${
            s
              ? fl('profile.html', 'prof.tag') +
                `<a href="index.html" id="footLogout">${t('logout')}</a>`
              : `<a href="login.html">${t('login')}</a>
                 <a href="login.html?tab=signup">${t('btn.create')}</a>`
          }
        </nav>

      </div>

      <div class="foot-bottom">
  <span>© ${new Date().getFullYear()} MindMirror. ${t('foot.rights')}</span>
</div>

    <button class="to-top" id="toTop" aria-label="${t('totop')}">
      ${icon('up', 22)}
    </button>

    <div class="toast" id="toast" role="status" hidden></div>
  `);

  // Theme button
  applyTheme(store.get('theme', 'dark'));

  $('themeBtn').onclick = () => {
    applyTheme(
      document.documentElement.getAttribute('data-theme') === 'dark'
        ? 'light'
        : 'dark'
    );
  };

  // Mobile menu
  $('menuBtn').onclick = () => {
    $('navLinks').classList.toggle('open');
  };

  // Language selector
  $('langSel').onchange = (e) => changeLang(e.target.value);

  // Logout
  const logout = (e) => {
    if (e) e.preventDefault();
    store.del('session');
    go('index.html');
  };

  if ($('logoutBtn')) {
    $('logoutBtn').onclick = logout;
  }

  if ($('footLogout')) {
    $('footLogout').onclick = logout;
  }

  // Back to top
  const top = $('toTop');

  const onScroll = () => {
    const b = $('toTop');
    if (b) {
      b.classList.toggle('show', window.scrollY > 300);
    }
  };

  if (!SCROLL_BOUND) {
    window.addEventListener('scroll', onScroll, { passive: true });
    SCROLL_BOUND = true;
  }

  onScroll();

  top.onclick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
}

/* ---------- render shared header and footer ---------- */

function renderChrome(active) {
  CHROME_ACTIVE = active;

  buildChrome();
  applyI18n();

  const n = NAV.find(([href]) => href === active);

  document.title = (
    n
      ? t(n[1])
      : active === 'login.html'
        ? t('login')
        : active === 'result.html'
          ? t('res.title')
          : active === 'profile.html'
            ? t('prof.tag')
            : 'MindMirror'
  ) + ' · MindMirror';
}

/* ---------- language switch ---------- */

function changeLang(l) {
  setLang(l);

  if (typeof window.onLang === 'function') {
    buildChrome();
    applyI18n();

    document.title = document.title.replace(
      /^.*·/,
      (
        document.querySelector('.top .links a.on')
          ? document.querySelector('.top .links a.on').textContent
          : t('res.title')
      ) + ' ·'
    );

    window.onLang();
  } else {
    location.reload();
  }
}

/* ---------- toast notification ---------- */

function toast(msg) {
  const el = $('toast');

  el.textContent = msg;
  el.hidden = false;

  clearTimeout(toast.tm);

  toast.tm = setTimeout(() => {
    el.hidden = true;
  }, 2400);
}

/* ---------- page access protection ---------- */

function gate(el, need) {
  const s = getSession();

  if (!s) {
    el.innerHTML = `
      <div class="card empty">
        <h2>${t('gate.login.h')}</h2>
        <p class="muted">${t('gate.login.p')}</p>
        <a class="btn" href="login.html">${t('gate.login.b')}</a>
      </div>
    `;
    return false;
  }

  if (need === 'admin' && s.role !== 'admin') {
    el.innerHTML = `
      <div class="card empty">
        <h2>${t('gate.admin.h')}</h2>
        <p class="muted">${t('gate.admin.p')}</p>
        <a class="btn" href="login.html">${t('gate.admin.b')}</a>
      </div>
    `;
    return false;
  }

  return true;
}

/* ---------- small shared helpers ---------- */

const fmtDate = (d) => new Date(d).toLocaleString(
  LANGS[LANG].locale,
  { dateStyle: 'medium', timeStyle: 'short' }
);

const qs = (k) => new URLSearchParams(location.search).get(k);

const go = (url) => {
  location.href = url;
};

function showError(el, msg) {
  el.innerHTML = `
    <div class="card empty">
      <h2>${t('err.h')}</h2>
      <p class="muted">${esc(msg)}</p>
      <a class="btn" href="index.html">${t('err.home')}</a>
    </div>
  `;
}
