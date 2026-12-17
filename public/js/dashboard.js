/* MindMirror Admin Dashboard */
(() => {
  const page = $('page');
  renderChrome('dashboard.html');
  document.title = 'Dashboard · MindMirror';
  const dashNav = document.querySelector('.top .links a[href="dashboard.html"]');
  if (dashNav) dashNav.textContent = 'Dashboard';

  // The dashboard is an admin-only page; the server also protects its API.
  if (!gate(page, 'admin')) return;

  const session = getSession() || {};
  const number = (v) => Number(v || 0).toLocaleString();
  const safeDate = (v) => {
    if (!v) return '—';
    const d = new Date(v);
    return Number.isNaN(d.getTime()) ? '—' : fmtDate(d);
  };
  const initials = (name) => String(name || '?').trim().charAt(0).toUpperCase() || '?';
  const empty = (message) => `<div class="mm-empty">${esc(message)}</div>`;
  const typeIcon = (name) => {
    const item = (typeof TYPES !== 'undefined' && TYPES[name]) || {};
    return item.icon ? icon(item.icon, 17) : icon('sparkles', 17);
  };

  function kpi(iconName, label, value, foot, href = '') {
    const tag = href ? 'a' : 'article';
    const linkAttrs = href ? ` href="${href}" aria-label="Open ${label}"` : '';
    return `<${tag} class="card mm-kpi${href ? ' mm-kpi-link' : ''}"${linkAttrs}>
      <div class="mm-kpi-top"><span>${label}</span><span class="mm-kpi-icon">${icon(iconName,19)}</span></div>
      <strong class="mm-kpi-value">${value}</strong>
      <span class="mm-kpi-foot">${foot}</span>
    </${tag}>`;
  }

  function renderTypes(rows) {
    if (!rows || !rows.length) return empty('Personality type data will appear after the first completed test.');
    const max = Math.max(...rows.map(x => Number(x.count || 0)), 1);
    return `<div class="mm-bars">${rows.slice(0, 6).map(row => {
      const name = String(row._id || 'Unknown');
      const count = Number(row.count || 0);
      return `<div class="mm-bar-row">
        <span class="mm-bar-label">${typeIcon(name)} ${esc(name)}</span>
        <span class="mm-bar-track"><i class="mm-bar-fill" style="display:block;width:${count / max * 100}%"></i></span>
        <span class="mm-bar-count">${number(count)}</span>
      </div>`;
    }).join('')}</div>`;
  }

  function renderTrend(days) {
    if (!days || !days.length) return empty('No test activity is available yet.');
    const max = Math.max(...days.map(x => Number(x.tests || 0)), 1);
    return `<div class="mm-trend">${days.map(day => {
      const value = Number(day.tests || 0);
      const date = String(day._id || '');
      const label = date.length >= 10 ? date.slice(8, 10) : date;
      const height = value ? Math.max(7, value / max * 125) : 3;
      return `<div class="mm-trend-day" title="${esc(date)} · ${number(value)} tests">
        <span class="mm-trend-count">${number(value)}</span>
        <i class="mm-trend-bar" style="height:${height}px"></i>
        <span class="mm-trend-label">${esc(label)}</span>
      </div>`;
    }).join('')}</div>`;
  }

  function renderUsers(rows) {
    if (!rows || !rows.length) return empty('No registered users yet.');
    return `<div class="mm-table-wrap"><table class="mm-table">
      <thead><tr><th>User</th><th>Joined</th></tr></thead>
      <tbody>${rows.map(user => `<tr>
        <td><div class="mm-person">
          <span class="mm-avatar">${esc(initials(user.name))}</span>
          <span><b>${esc(user.name || 'Unnamed user')}</b><small>${esc(user.email || '')}</small></span>
        </div></td>
        <td>${esc(safeDate(user.createdAt))}</td>
      </tr>`).join('')}</tbody>
    </table></div>`;
  }

  function renderResults(rows) {
    if (!rows || !rows.length) return empty('No completed tests yet.');
    return `<div class="mm-table-wrap"><table class="mm-table">
      <thead><tr><th>Person</th><th>Personality</th><th>Match</th><th>Date</th></tr></thead>
      <tbody>${rows.map(result => {
        const user = result.userId || {};
        return `<tr>
          <td><div class="mm-person">
            <span class="mm-avatar">${esc(initials(user.name))}</span>
            <span><b>${esc(user.name || 'User')}</b><small>${esc(user.email || '')}</small></span>
          </div></td>
          <td><span class="mm-type-pill">${typeIcon(result.mainType)} ${esc(result.mainType || '—')}</span></td>
          <td><span class="mm-match">${Math.round(Number(result.match || 0))}%</span></td>
          <td>${esc(safeDate(result.completedAt))}</td>
        </tr>`;
      }).join('')}</tbody>
    </table></div>`;
  }

  function render(data, reports) {
    const k = data.kpis || {};
    const topType = (reports.mainTypes && reports.mainTypes[0]) ? reports.mainTypes[0]._id : '';
    const adminName = session.name || 'Administrator';
    const today = new Date().toLocaleDateString(undefined, { weekday:'long', day:'numeric', month:'long', year:'numeric' });

    page.innerHTML = `
      <div class="mm-dash-head">
        <div>
         
          <h1>Dashboard</h1>
          <p class="lead">A clear overview of your platform, members and personality test activity.</p>
        </div>
        <span class="mm-dash-date">${esc(today)}</span>
      </div>

      <section class="card mm-hero">
        <div class="mm-hero-copy">
          <span class="mm-hero-kicker">Reflect · Think · Grow</span>
          <h2>Welcome back, ${esc(adminName)} <span aria-hidden="true">✦</span></h2>
          <p>"A centralized view of your platform's performance and activity."</p>
        </div>
        <div class="mm-hero-mark" aria-hidden="true">${icon('brain',34)}</div>
      </section>

      <section class="mm-kpis" aria-label="Platform overview">
        ${kpi('users','Registered users',number(k.users),'User accounts in the system','users.html')}
        ${kpi('clipboard-check','Tests completed',number(k.tests),'Saved personality test results','users-results.html')}
        ${kpi('list-checks','Total questions',number(k.questions),`${number(k.activeQuestions)} currently active`,'admin.html')}
        ${kpi('target','Average match',`${Math.round(Number(k.avgMatch || 0))}%`,'Average result match score')}
      </section>

      <section class="mm-section-grid">
        <article class="card mm-panel">
          <div class="mm-panel-head"><div><h3>Personality type overview</h3><div class="mm-panel-sub">Most common result types across completed tests</div></div><a class="mm-text-link" href="stats.html">Full statistics ↗</a></div>
          ${renderTypes(reports.mainTypes)}
        </article>
        <article class="card mm-panel">
          <div class="mm-panel-head"><div><h3>Test activity</h3><div class="mm-panel-sub">Completed tests over the last 14 days</div></div><span class="chip">14 days</span></div>
          ${renderTrend(reports.perDay)}
        </article>
      </section>

      <section class="mm-lower-grid">
        <article class="card mm-panel">
          <div class="mm-panel-head"><div><h3><a class="mm-panel-title-link" href="users.html">Recently registered users ↗</a></h3><div class="mm-panel-sub">The latest member accounts</div></div><span class="chip">${number(k.users)} total</span></div>
          ${renderUsers(data.recentUsers)}
        </article>
        <article class="card mm-panel">
          <div class="mm-panel-head"><div><h3>Recent test activity</h3><div class="mm-panel-sub">Latest saved personality results</div></div><a class="mm-text-link" href="stats.html">View reports ↗</a></div>
          ${renderResults(data.recentResults)}
        </article>
      </section>

      <section class="mm-quick" aria-label="Quick actions">
        <a class="mm-quick-link" href="admin.html"><span class="mm-quick-icon">${icon('list-checks',19)}</span><span><b>Manage questions</b><small>Add, edit or deactivate questions</small></span></a>
        <a class="mm-quick-link" href="stats.html"><span class="mm-quick-icon">${icon('chart-no-axes-combined',19)}</span><span><b>View statistics</b><small>Explore reports and test trends</small></span></a>
        <a class="mm-quick-link" href="profile.html"><span class="mm-quick-icon">${icon('user-round',19)}</span><span><b>Admin profile</b><small>View your account information</small></span></a>
      </section>
    `;
  }

  async function load() {
    try {
      const [dashboard, reports] = await Promise.all([
        api('/api/admin/dashboard'),
        api('/api/admin/reports')
      ]);
      render(dashboard, reports);
    } catch (error) {
      page.innerHTML = `<div class="card empty mm-error">
        <h2>Dashboard could not be loaded</h2>
        <p class="muted">${esc(error.message || 'Please check your server connection and try again.')}</p>
        <button class="btn" id="retryDashboard">Try again</button>
      </div>`;
      const retry = $('retryDashboard');
      if (retry) retry.onclick = load;
    }
  }

  load();
})();
