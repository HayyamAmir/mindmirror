/* MindMirror Admin — registered users */
(() => {
  const page = $('page');
  renderChrome('users.html');
  document.title = 'Registered Users · MindMirror';
  if (!gate(page, 'admin')) return;

  let currentPage = 1;
  const limit = 25;
  let searchTerm = '';
  const number = value => Number(value || 0).toLocaleString();
  const initials = name => String(name || '?').trim().charAt(0).toUpperCase() || '?';
  const safeDate = value => {
    if (!value) return '—';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '—' : fmtDate(date);
  };

  function render(data) {
    const totalPages = Math.max(1, Math.ceil(data.total / limit));
    page.innerHTML = `
      <div class="mm-dash-head">
        <div><h1>Registered Users</h1><p class="lead">Browse all member accounts registered on MindMirror.</p></div>
        <span class="mm-dash-date">${number(data.total)} users</span>
      </div>
      <section class="card mm-panel">
        <div class="mm-panel-head">
          <div><h3>Recently registered users</h3><div class="mm-panel-sub">Newest accounts appear first</div></div>
          <a class="mm-text-link" href="dashboard.html">← Back to dashboard</a>
        </div>
        <div class="mm-users-toolbar">
          <input id="userSearch" type="search" placeholder="Search by name or email…" value="${esc(searchTerm)}" aria-label="Search registered users">
          <span class="mm-panel-sub">${number(data.total)} total users</span>
        </div>
        ${data.items.length ? `<div class="mm-table-wrap mm-users-table-wrap"><table class="mm-table">
          <thead><tr><th>User</th><th>Email</th><th>Joined</th></tr></thead>
          <tbody>${data.items.map(user => `<tr>
            <td><div class="mm-person"><span class="mm-avatar">${esc(initials(user.name))}</span><span><b>${esc(user.name || 'Unnamed user')}</b></span></div></td>
            <td>${esc(user.email || '—')}</td><td>${esc(safeDate(user.createdAt))}</td>
          </tr>`).join('')}</tbody>
        </table></div>` : `<div class="mm-empty">No registered users found.</div>`}
        <div class="mm-users-pagination">
          <button class="btn ghost" id="usersPrev" ${currentPage <= 1 ? 'disabled' : ''}>Previous</button>
          <span class="mm-panel-sub">Page ${currentPage} of ${totalPages}</span>
          <button class="btn ghost" id="usersNext" ${currentPage >= totalPages ? 'disabled' : ''}>Next</button>
        </div>
      </section>`;

    const input = $('userSearch');
    let timer;
    input.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => { searchTerm = input.value.trim(); currentPage = 1; load(); }, 250);
    });
    $('usersPrev').onclick = () => { if (currentPage > 1) { currentPage--; load(); } };
    $('usersNext').onclick = () => { if (currentPage < totalPages) { currentPage++; load(); } };
  }

  async function load() {
    try {
      const params = new URLSearchParams({ page: String(currentPage), limit: String(limit) });
      if (searchTerm) params.set('q', searchTerm);
      render(await api(`/api/admin/users?${params.toString()}`));
    } catch (error) {
      page.innerHTML = `<section class="card mm-panel mm-error"><h2>Users could not be loaded</h2><p class="muted">${esc(error.message || 'Please try again.')}</p><button class="btn" id="retryUsers">Try again</button></section>`;
      const retry = $('retryUsers');
      if (retry) retry.onclick = load;
    }
  }

  load();
})();
