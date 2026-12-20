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

  /* The four introvert kinds, highest first */
  function rankKinds(s) {
    return [['Social Introvert', s.introSoc], ['Thinking Introvert', s.introThink],
      ['Anxious Introvert', s.introAnx], ['Restrained Introvert', s.introRes]].sort((a, b) => b[1] - a[1]);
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
    // Kind of introvert: only when one kind clearly stands out (60+ and ahead of the rest), otherwise plain "Introvert"
    const kinds = rankKinds(s);
    const introKind = main === 'Introvert' && kinds[0][1] >= 60 && kinds[0][1] > kinds[1][1] ? kinds[0][0] : null;
    const styles = rankStyles(s);
    return { main, introKind, kinds, style: styles[0][1] >= 8 ? styles[0][0] : null, top3: styles.slice(0, 3), match: Math.min(98, Math.round(match)) };
  }

  /* Rule-based explanation. Used when the Gemini API key is missing or the AI does not answer. */
  function ruleInsight(r) {
    const s = r.s;
    const m = {
      Otrovert: 'you can enjoy people but rarely feel you belong to any group — you like to walk your own path',
      Introvert: 'you recharge best with quiet time and a few close people' + (r.introKind ? ', and you are mostly a ' + r.introKind.toLowerCase() : ''),
      Extrovert: 'you get your energy from people and lively places',
      Ambivert: 'you move easily between social time and quiet time',
      Omnivert: 'your social side changes strongly with your mood',
    }[r.main];
    const d = s.decision >= 55 ? 'make decisions with logic' : s.decision <= 45 ? 'make decisions with your heart' : 'mix logic and feelings when deciding';
    const l = s.life >= 55 ? 'like planning ahead' : s.life <= 45 ? 'prefer to keep things flexible' : 'plan when needed but stay flexible';
    const e = s.emotion >= 55 ? 'You handle pressure calmly, which helps others trust you.' : s.emotion <= 45 ? 'You feel things strongly — short breaks and talking to someone you trust can help on stressful days.' : 'You usually stay steady, though big pressure can shake you a little.';
    const fit = { Leader: 'Leading a group project would suit you.', Supporter: 'You shine in teams where you can help others succeed.', Creator: 'Creative work like design, writing or new ideas would suit you.', Realist: 'Hands-on, practical work where results are visible would suit you.', Planner: 'Roles that need organising — like managing a project plan — would suit you.', 'Free Spirit': 'Work with variety and freedom would suit you more than a strict routine.', Thinker: 'Problem-solving work like coding or analysis would suit you.', Empath: 'Work that helps people, like teaching or counselling, would suit you.', Anchor: 'People will rely on you when things get stressful — a great quality for any team.', 'Sensitive Soul': 'Your strong feelings are a strength in creative and caring work.' }[r.style] || 'You are well balanced, so you can fit into many kinds of roles.';
    return `Your answers show that ${m}. You ${l}, and you ${d}. ${e} ${fit}`;
  }

  const API = { scoreAnswers, judge, rankStyles, rankKinds, ruleInsight };
  if (typeof module === 'object' && module.exports) module.exports = API;
  else Object.assign(root, API);
})(typeof window !== 'undefined' ? window : globalThis);
