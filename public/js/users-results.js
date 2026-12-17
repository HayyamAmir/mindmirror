/* MindMirror Admin — All Users' Results and individual assessment history. */
(() => {
  const page = $('page');
  renderChrome('users-results.html');
  document.title = "All Users' Results · MindMirror";
  if (!gate(page, 'admin')) return;

  const state = { page:1, limit:10, q:'', type:'', period:'all' };
  let searchTimer=null;
  const initials=(name)=>String(name||'?').trim().charAt(0).toUpperCase()||'?';
  const safeDate=(value)=>{ if(!value)return '—'; const d=new Date(value); return Number.isNaN(d.getTime())?'—':fmtDate(d); };
  const number=(v)=>Number(v||0).toLocaleString();
  const typeIcon=(name)=>{ const item=(typeof TYPES!=='undefined'&&TYPES[name])||{}; return item.icon?icon(item.icon,16):icon('sparkles',16); };
  const empty=(message)=>`<div class="mm-results-empty">${esc(message)}</div>`;

  function shell(){
    page.innerHTML=`
      <div class="mm-results-head"><div><h1>All Users' Results</h1><p class="lead">Explore completed assessments, compare personality outcomes and review each user's test history.</p></div><a class="btn-sm ghost" href="dashboard.html">${icon('arrow-left',16)} Dashboard</a></div>
      <section class="mm-results-summary" id="resultSummary">
        <article class="card mm-results-stat"><small>Completed results</small><strong id="statResults">—</strong><span>All saved test attempts</span></article>
        <article class="card mm-results-stat"><small>Unique test-takers</small><strong id="statUsers">—</strong><span>Users with at least one result</span></article>
        <article class="card mm-results-stat"><small>Most common personality</small><strong class="mm-results-stat-type" id="statTopType">—</strong><span id="statTopTypeCount">No result data yet</span></article>
      </section>
      <section class="mm-results-toolbar" aria-label="Search and filters">
        <div><label for="resultSearch">Search users</label><input id="resultSearch" type="search" placeholder="Search by name or email…" autocomplete="off"></div>
        <div><label for="typeFilter">Personality type</label><select id="typeFilter"><option value="">All personality types</option></select></div>
        <div><label for="periodFilter">Test date</label><select id="periodFilter"><option value="all">All time</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option></select></div>
        <button class="btn-sm primary" id="resultSearchBtn">${icon('search',16)} Search</button>
      </section>
      <section class="card mm-results-table-card"><div class="mm-results-table-top"><h2>Completed test results</h2><span class="chip" id="resultCount">Loading…</span></div><div id="resultsTableArea"><div class="mm-results-loading"><span class="mm-results-spinner"></span> Loading results…</div></div><div class="mm-results-pagination" id="resultsPagination"></div></section>
      <div class="mm-results-modal-backdrop" id="resultModalBackdrop" role="dialog" aria-modal="true" aria-labelledby="resultModalTitle"><div class="mm-results-modal"><div class="mm-results-modal-head"><div><span class="tag">Assessment details</span><h2 id="resultModalTitle">Test result</h2></div><button class="mm-results-close" id="resultModalClose" aria-label="Close">✕</button></div><div id="resultModalBody"></div></div></div>`;
    $('resultSearch').value=state.q; $('typeFilter').value=state.type; $('periodFilter').value=state.period;
    $('resultSearchBtn').onclick=applyFilters;
    $('resultSearch').addEventListener('keydown',e=>{if(e.key==='Enter')applyFilters();});
    $('resultSearch').addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(applyFilters,350);});
    $('typeFilter').onchange=applyFilters; $('periodFilter').onchange=applyFilters;
    $('resultModalClose').onclick=closeModal;
    $('resultModalBackdrop').addEventListener('click',e=>{if(e.target===$('resultModalBackdrop'))closeModal();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
  }

  function applyFilters(){state.q=$('resultSearch').value.trim();state.type=$('typeFilter').value;state.period=$('periodFilter').value;state.page=1;loadResults();}

  function renderRows(items){
    if(!items.length)return empty('No completed results match your filters.');
    return `<div class="mm-results-table-wrap"><table class="mm-results-table"><thead><tr><th>User</th><th>Personality type</th><th>Match</th><th>Completed</th><th>Attempt</th><th></th></tr></thead><tbody>${items.map(result=>{const user=result.userId||{};return `<tr><td><div class="mm-result-person"><span class="mm-result-avatar">${esc(initials(user.name))}</span><span><b>${esc(user.name||'Unnamed user')}</b><small>${esc(user.email||'')}</small></span></div></td><td><span class="mm-result-type">${typeIcon(result.mainType)} ${esc(result.mainType||'—')}${result.styleType?` · ${esc(result.styleType)}`:''}</span></td><td><span class="mm-result-match">${Math.round(Number(result.match||0))}%</span></td><td>${esc(safeDate(result.completedAt))}</td><td>${number(result.attemptNo)}</td><td><button class="btn-sm mm-result-view" data-result-id="${esc(result._id)}">View details</button></td></tr>`;}).join('')}</tbody></table></div>`;
  }

  async function loadMeta(){
    const meta=await api('/api/admin/results/meta');
    $('statUsers').textContent=number(meta.uniqueUsers);
    $('statResults').textContent=number(meta.results);
    $('statTopType').textContent=meta.topType||'—';
    $('statTopTypeCount').textContent=meta.topType?`${number(meta.topTypeCount)} saved results`:'No result data yet';
    $('typeFilter').innerHTML='<option value="">All personality types</option>'+(meta.types||[]).map(t=>`<option value="${esc(t)}">${esc(t)}</option>`).join('');
    $('typeFilter').value=state.type;
  }

  async function loadResults(){
    $('resultsTableArea').innerHTML='<div class="mm-results-loading"><span class="mm-results-spinner"></span> Loading results…</div>';$('resultCount').textContent='Loading…';$('resultsPagination').innerHTML='';
    const params=new URLSearchParams({page:String(state.page),limit:String(state.limit),period:state.period});if(state.q)params.set('q',state.q);if(state.type)params.set('type',state.type);
    try{
      const data=await api('/api/admin/results?'+params.toString());
      $('resultsTableArea').innerHTML=renderRows(data.items||[]);$('resultCount').textContent=`${number(data.total)} results`;
      $('resultsTableArea').querySelectorAll('[data-result-id]').forEach(b=>b.onclick=()=>openDetails(b.dataset.resultId));
      const pages=Math.max(1,Math.ceil(data.total/state.limit));
      $('resultsPagination').innerHTML=`<span class="muted">Page ${state.page} of ${pages}</span><div class="mm-results-page-buttons"><button class="btn-sm ghost" id="prevResults" ${state.page<=1?'disabled':''}>Previous</button><button class="btn-sm ghost" id="nextResults" ${state.page>=pages?'disabled':''}>Next</button></div>`;
      $('prevResults').onclick=()=>{state.page--;loadResults();};$('nextResults').onclick=()=>{state.page++;loadResults();};
    }catch(error){$('resultsTableArea').innerHTML=`<div class="mm-results-empty"><b>Results could not be loaded.</b><p>${esc(error.message||'Please try again.')}</p><button class="btn-sm primary" id="retryResults">Try again</button></div>`;$('retryResults').onclick=loadResults;$('resultCount').textContent='Unavailable';}
  }

  async function openDetails(id){
    const body=$('resultModalBody');$('resultModalTitle').textContent='Loading result…';body.innerHTML='<div class="mm-results-loading"><span class="mm-results-spinner"></span> Loading assessment details…</div>';$('resultModalBackdrop').classList.add('open');
    try{
      const result=await api('/api/admin/results/'+encodeURIComponent(id));const user=result.userId||{};$('resultModalTitle').textContent=user.name||'User assessment';
      const traits=result.traitScores||{};const traitRows=Object.entries(traits).map(([name,value])=>`<div class="mm-results-trait"><div class="mm-results-trait-top"><span>${esc(name)}</span><b>${Math.round(Number(value||0))}%</b></div><div class="mm-results-trait-track"><i style="width:${Math.max(0,Math.min(100,Number(value||0)))}%"></i></div></div>`).join('');
      body.innerHTML=`<div class="mm-results-detail-grid"><div class="mm-results-detail"><small>Email</small><b>${esc(user.email||'—')}</b></div><div class="mm-results-detail"><small>Personality type</small><b>${esc(result.mainType||'—')}${result.styleType?' · '+esc(result.styleType):''}</b></div><div class="mm-results-detail"><small>Match score</small><b>${Math.round(Number(result.match||0))}%</b></div><div class="mm-results-detail"><small>Completed</small><b>${esc(safeDate(result.completedAt))}</b></div><div class="mm-results-detail"><small>Attempt number</small><b>${number(result.attemptNo)}</b></div><div class="mm-results-detail"><small>Answers recorded</small><b>${number((result.answers||[]).length)}</b></div></div><h3>Personality trait scores</h3><div class="mm-results-traits">${traitRows||'<p class="muted">Trait scores are not available.</p>'}</div><section class="mm-results-insight"><b>AI personality insight</b><p>${esc(result.aiInsight||'No insight was saved for this assessment.')}</p></section><section class="mm-results-history"><div class="mm-results-history-head"><h3>Other test attempts</h3><button class="btn-sm ghost" id="loadUserHistory" data-user-id="${esc(user._id||'')}">View user history</button></div><div id="userHistoryArea"><p class="muted">View this user's previous assessments.</p></div></section>`;
      $('loadUserHistory').onclick=()=>loadUserHistory(user._id);
    }catch(error){body.innerHTML=`<div class="mm-results-empty">${esc(error.message||'Could not load this result.')}</div>`;}
  }

  async function loadUserHistory(userId){
    if(!userId)return;const area=$('userHistoryArea');area.innerHTML='<p class="muted">Loading user history…</p>';
    try{const data=await api('/api/admin/results/user/'+encodeURIComponent(userId));area.innerHTML=(data.items||[]).length?`<div class="mm-results-history-list">${data.items.map(item=>`<div><span><b>${esc(item.mainType||'—')}</b><small>${esc(safeDate(item.completedAt))} · Attempt ${number(item.attemptNo)}</small></span><strong>${Math.round(Number(item.match||0))}%</strong></div>`).join('')}</div>`:empty('No other attempts found.');}
    catch(error){area.innerHTML=empty(error.message||'Could not load user history.');}
  }
  function closeModal(){$('resultModalBackdrop').classList.remove('open');}
  shell();Promise.all([loadMeta(),loadResults()]).catch(error=>{$('resultsTableArea').innerHTML=empty(error.message||'Could not load page data.');});
})();
