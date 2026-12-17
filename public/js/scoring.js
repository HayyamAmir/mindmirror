
/* =========================================================
   MindMirror — scoring rules (used by the browser AND the Node server)
   ========================================================= */
(function (root) {
  const D = (typeof module === 'object' && module.exports) ? require('./data.js') : root;

  /* answers[i] is the chosen option index for questions[i] */
  function scoreAnswers(questions, answers) {
    const per = {};
    Object.keys(D.SCALES).forEach((k) => (per[k] = []));
    questions.forEach((q, i) => {
      let v = q.options[answers[i]].score;
      if (q.reverse) v = 100 - v;
      if (per[q.trait]) per[q.trait].push(v);
    });
    const s = {};
    for (const k in per) s[k] = per[k].length ? Math.round(per[k].reduce((a, b) => a + b, 0) / per[k].length) : 50;
    return { s, per };
  }

  /* Styles ranked by how far their trait is from 50 (towards that style's side) */
  function rankStyles(s) {
    return Object.entries(D.TYPES).filter(([, t]) => t.group === 'style')
      .map(([name, t]) => [name, t.pole === 'hi' ? s[t.trait] - 50 : 50 - s[t.trait]])
      .sort((a, b) => b[1] - a[1]);
  }

  function judge({ s, per }) {
    const S = s.social;
    const hi = per.social.filter((v) => v >= 75).length, lo = per.social.filter((v) => v <= 25).length;
    let main, match;
    if (per.otherness.length && s.otherness >= 72) { main = 'Otrovert'; match = 70 + (s.otherness - 72) * 0.9; }
    else if (hi >= 2 && lo >= 2 && S >= 30 && S <= 70) { main = 'Omnivert'; match = 70 + Math.min(hi, lo) * 6; }
    else if (S < 40) { main = 'Introvert'; match = 62 + (40 - S) * 0.9; }
    else if (S > 60) { main = 'Extrovert'; match = 62 + (S - 60) * 0.9; }
    else { main = 'Ambivert'; match = 95 - Math.abs(S - 50) * 2.5; }
    const styles = rankStyles(s);
    return { main, style: styles[0][1] >= 8 ? styles[0][0] : null, top3: styles.slice(0, 3), match: Math.min(98, Math.round(match)) };
  }

  /* Picks the questions for ONE test: every active "core" question + a random set from the "rotating" pool,
     using the quotas in TEST.rotating (so every trait stays covered). The result is shuffled. */
  function pickTest(all, rnd = Math.random) {
    const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const active = all.filter((q) => q.active !== false);
    const core = active.filter((q) => q.pool === 'core');
    const pool = active.filter((q) => q.pool !== 'core');
    const want = Math.max(0, D.TEST.size - core.length);
    let chosen = [];
    for (const [trait, n] of Object.entries(D.TEST.rotating)) chosen.push(...shuffle(pool.filter((q) => q.trait === trait)).slice(0, n));
    if (chosen.length < want) chosen.push(...shuffle(pool.filter((q) => !chosen.includes(q))).slice(0, want - chosen.length));
    return shuffle([...core, ...chosen.slice(0, want)]);
  }

  /* Rule-based explanation in the chosen language (en, gb, es, it). Used when the AI key is missing or the AI does not answer. */
  function ruleInsight(r, lang) {
    const T = D.INSIGHT[lang] || D.INSIGHT.en, s = r.s;
    const band = (v) => (v >= 55 ? 'hi' : v <= 45 ? 'lo' : 'mid');
    return [T.m[r.main], T.l[band(s.life)], T.d[band(s.decision)], T.e[band(s.emotion)], T.fit[r.style] || T.fit.none].join(' ');
  }

  const API = { scoreAnswers, judge, rankStyles, pickTest, ruleInsight };
  if (typeof module === 'object' && module.exports) module.exports = API;
  else Object.assign(root, API);
})(typeof window !== 'undefined' ? window : globalThis);

