
/* =========================================================
   MindMirror — shared data (used by the browser AND the Node server)
   The server copies TYPES and DEFAULT_QUESTIONS into MongoDB the first
   time it starts (collections: personality_types, questions).
   ========================================================= */
(function (root) {
const TRAITS = {
  social:   { name: 'Social Energy',     icon: 'users', lo: 'Introvert',   hi: 'Extrovert' },
  decision: { name: 'Decision Style',    icon: 'compass', lo: 'Feeler',      hi: 'Thinker' },
  life:     { name: 'Lifestyle',         icon: 'calendar', lo: 'Free Spirit', hi: 'Planner' },
  imag:     { name: 'Imagination',       icon: 'bulb', lo: 'Practical',   hi: 'Creative' },
  emotion:  { name: 'Emotional Balance', icon: 'waves', lo: 'Sensitive',   hi: 'Calm' },
  lead:     { name: 'Leadership',        icon: 'flag', lo: 'Supporter',   hi: 'Leader' },
};

/* Extra scale (not shown as a trait bar). It decides Otrovert. */
const FACETS = {
  otherness: { name: 'Otherness', icon: 'orbit', short: 'Otherness' },
};
const SCALES = { ...TRAITS, ...FACETS };

/* 15 personality types: 5 main (social energy) + 10 styles (one for each side of 5 traits) */
const TYPES = {
  Introvert: { group: 'main', icon: 'moon', tag: 'Recharges alone',
    desc: 'You feel most like yourself in calm places or with a few close people. Big crowds tire you, and you think carefully before you speak.',
    str: ['Deep thinker', 'Good listener', 'Focused', 'Independent'], grow: ['Speaking up', 'Meeting new people', 'Asking for help'] },
  Extrovert: { group: 'main', icon: 'sun', tag: 'Energized by people',
    desc: 'People give you energy. You enjoy talking, meeting new faces and being where things are happening, and you bring life to any group.',
    str: ['Confident', 'Friendly', 'Energetic', 'Great at networking'], grow: ['Quiet reflection', 'Listening fully', 'Slowing down'] },
  Ambivert: { group: 'main', icon: 'balance', tag: 'Balance of both',
    desc: 'You enjoy people and conversations, but you also value your quiet time. You adjust easily — lively with friends, calm and focused when alone.',
    str: ['Adaptable', 'Balanced', 'Easy to talk to', 'Reads situations well'], grow: ['Knowing your limits', 'Saying no', 'Rest time'] },
  Omnivert: { group: 'main', icon: 'contrast', tag: 'Changes with mood',
    desc: 'Some days you are the life of the party, other days you want no one around. Your social side switches strongly with your mood and situation.',
    str: ['Flexible', 'Expressive', 'Understands both sides'], grow: ['Planning around moods', 'Explaining your needs', 'Steady routines'] },
  Otrovert: { group: 'main', icon: 'orbit', tag: 'Walks their own path', emerging: true,
    desc: 'You can be friendly and social, but you rarely feel that you truly belong to any group. You prefer your own path over following the crowd and think independently.',
    str: ['Independent thinker', 'Original', 'Self-reliant'], grow: ['Letting people in', 'Asking for support', 'Sharing your ideas'] },

  Thinker:   { group: 'style', trait: 'decision', pole: 'hi', icon: 'brain', tag: 'Logic first',
    desc: 'You decide with facts and reasons, and you stay fair even when feelings run high.',
    str: ['Logical', 'Fair', 'Problem solver'], grow: ['Showing feelings', 'Patience with others'] },
  Empath:    { group: 'style', trait: 'decision', pole: 'lo', icon: 'heart', tag: 'Feels deeply',
    desc: 'You notice how others feel and care a lot about keeping people happy and comfortable.',
    str: ['Caring', 'Kind', 'Understanding'], grow: ['Protecting your energy', 'Setting boundaries'] },
  Planner:   { group: 'style', trait: 'life', pole: 'hi', icon: 'clipboard', tag: 'Organized and on time',
    desc: 'You like lists, plans and finishing things on time. Order and routine make you feel calm.',
    str: ['Organized', 'Reliable', 'Punctual'], grow: ['Handling surprises', 'Relaxing plans'] },
  'Free Spirit': { group: 'style', trait: 'life', pole: 'lo', icon: 'wind', tag: 'Goes with the flow',
    desc: 'You love freedom and surprises, and you do your best work without strict rules or timetables.',
    str: ['Spontaneous', 'Flexible', 'Fun to be around'], grow: ['Meeting deadlines', 'Finishing tasks'] },
  Creator:   { group: 'style', trait: 'imag', pole: 'hi', icon: 'palette', tag: 'Full of ideas',
    desc: 'Your mind is full of ideas, stories and new ways of doing things. You enjoy art, design and imagination.',
    str: ['Imaginative', 'Original', 'Curious'], grow: ['Finishing ideas', 'Practical next steps'] },
  Realist:   { group: 'style', trait: 'imag', pole: 'lo', icon: 'wrench', tag: 'Down to earth',
    desc: 'You trust what works. You are practical, notice details and turn plans into real results.',
    str: ['Practical', 'Detail-oriented', 'Hands-on'], grow: ['Trying new ideas', 'Thinking big picture'] },
  Anchor:    { group: 'style', trait: 'emotion', pole: 'hi', icon: 'anchor', tag: 'Calm under pressure',
    desc: 'You stay steady when things go wrong. Others feel safe around you because you rarely panic.',
    str: ['Calm', 'Patient', 'Dependable in a crisis'], grow: ['Sharing your feelings', 'Showing excitement'] },
  'Sensitive Soul': { group: 'style', trait: 'emotion', pole: 'lo', icon: 'droplet', tag: 'Feels everything',
    desc: 'You feel emotions strongly — joy, worry and excitement. This makes you warm, honest and very aware of your world.',
    str: ['Emotionally aware', 'Honest', 'Warm'], grow: ['Managing stress', 'Self-confidence'] },
  Leader:    { group: 'style', trait: 'lead', pole: 'hi', icon: 'crown', tag: 'Takes charge',
    desc: 'You step forward, make decisions and guide your group towards the goal.',
    str: ['Decisive', 'Responsible', 'Motivating'], grow: ['Sharing control', 'Listening to the team'] },
  Supporter: { group: 'style', trait: 'lead', pole: 'lo', icon: 'handshake', tag: 'Team player',
    desc: 'You help the team succeed from behind the scenes. You are loyal, cooperative and happy to support others.',
    str: ['Loyal', 'Cooperative', 'Helpful'], grow: ['Leading sometimes', 'Speaking your opinion'] },
};

const LIKERT = [
  { label: 'Strongly disagree', score: 0 }, { label: 'Disagree', score: 25 }, { label: 'Neutral', score: 50 },
  { label: 'Agree', score: 75 }, { label: 'Strongly agree', score: 100 },
];
const mcq = (...o) => o.map(([label, score]) => ({ label, score }));

/* Default question bank: 33 questions in two groups.
   core     (10) = shown in EVERY test.
   rotating (23) = a pool; each test picks 10 of them at random (see TEST.rotating and pickTest in scoring.js).
   Same shape as the MongoDB "questions" collection. */
const TEST = { size: 20, rotating: { social: 1, decision: 1, life: 2, imag: 2, emotion: 2, lead: 1, otherness: 1 } };
const L = (code, trait, pool, reverse, text) => ({ code, trait, pool, kind: 'likert', reverse, text });
const M = (code, trait, pool, text, ...o) => ({ code, trait, pool, kind: 'mcq', reverse: false, text, options: mcq(...o) });
const BANK = [
  L('Q01', 'social', 'core', true, 'After a long day with lots of people, I need quiet time alone to recharge.'),
  L('Q02', 'social', 'core', false, 'I enjoy being the center of attention at gatherings.'),
  L('Q03', 'social', 'core', true, 'I would rather text than make a phone call.'),
  M('Q04', 'social', 'rotating', 'Your weekend is free. What sounds best?', ['Going out with a big group of friends', 95], ['A small hangout with one or two close friends', 50], ['Staying home with a movie or a book', 8], ['Depends completely on my mood that day', 50]),
  L('Q05', 'decision', 'core', false, 'When I make a big decision, I trust facts more than my feelings.'),
  L('Q06', 'decision', 'rotating', true, 'It upsets me for a long time if I hurt someone, even by mistake.'),
  L('Q07', 'decision', 'core', false, 'I can give honest criticism even if it makes the other person sad.'),
  M('Q08', 'decision', 'rotating', 'Your friend is upset about a bad exam result. You first…', ['Comfort them and listen to how they feel', 10], ['Help them find what went wrong and plan better', 90], ['Do a bit of both', 50]),
  L('Q09', 'life', 'core', false, 'I make a to-do list or a plan before I start my day.'),
  L('Q10', 'life', 'rotating', true, 'I often leave my work until the last minute.'),
  L('Q11', 'life', 'rotating', false, 'Sudden changes of plan make me uncomfortable.'),
  M('Q12', 'life', 'rotating', 'You are going on a trip. How do you prepare?', ['Full plan: tickets, timings and places booked early', 95], ['A rough plan, the rest on the spot', 50], ['No plan — I like to see what happens', 8]),
  L('Q13', 'imag', 'core', false, 'I often daydream or imagine new ideas and stories.'),
  L('Q14', 'imag', 'rotating', true, 'I prefer proven methods over trying something new.'),
  L('Q15', 'imag', 'rotating', false, 'I enjoy art, design, writing or music in my free time.'),
  M('Q16', 'imag', 'rotating', 'Your teacher gives an open project with no rules. You feel…', ['Excited — I can try my own creative idea', 92], ['Fine, but I would like some examples', 50], ['Worried — I prefer clear instructions', 10]),
  L('Q17', 'emotion', 'core', false, 'I stay calm when things go wrong.'),
  L('Q18', 'emotion', 'rotating', true, 'Small problems can ruin my whole day.'),
  L('Q19', 'emotion', 'rotating', true, 'I worry a lot about what others think of me.'),
  M('Q20', 'emotion', 'rotating', 'Five minutes before a presentation, you feel…', ['Relaxed and ready', 92], ['A little nervous, but in control', 55], ['Very anxious — my heart is racing', 10]),
  L('Q21', 'lead', 'core', false, 'In group projects, I usually take charge.'),
  L('Q22', 'lead', 'rotating', true, 'I prefer to follow instructions rather than give them.'),
  L('Q23', 'lead', 'rotating', false, 'I feel comfortable making decisions for a group.'),
  M('Q24', 'lead', 'rotating', 'Your group cannot agree on an idea. You…', ['Take charge and decide the plan', 95], ['Suggest a vote so everyone is heard', 55], ['Go with whatever the group chooses', 12]),
  L('Q25', 'otherness', 'core', false, 'Even with my friends, I often feel that I am not really part of the group.'),
  L('Q26', 'otherness', 'rotating', false, 'I prefer to follow my own path rather than what most people around me do.'),
  M('Q27', 'otherness', 'rotating', 'Your class makes a group chat for a trip. You…', ['Join and chat a lot — I love being part of the group', 5], ['Join and reply sometimes', 45], ['Join, but I never feel like I belong there', 90], ['Skip it — I will plan my own way', 95]),
  L('Q28', 'social', 'rotating', false, 'I feel full of energy after spending time with a large group of people.'),
  L('Q29', 'social', 'rotating', false, 'I find it easy to start a conversation with someone I have just met.'),
  L('Q30', 'decision', 'rotating', false, 'When two friends argue, I decide who is right by the facts, not by who I like more.'),
  L('Q31', 'life', 'rotating', false, 'I like to keep my room, desk and bag neat and organized.'),
  L('Q32', 'imag', 'rotating', false, 'I enjoy thinking of new ways to do ordinary everyday things.'),
  L('Q33', 'emotion', 'rotating', false, 'After a bad moment, I can let it go and move on quickly.'),
];
const LQ = (typeof module === 'object' && module.exports) ? require('./lang-questions.js') : root.LANGQ;
const DEFAULT_QUESTIONS = BANK.map((q, i) => ({
  ...q, order: i + 1, active: true, options: q.options || LIKERT.map((o) => ({ ...o })), tr: LQ.buildQuestionTr(q.code),
}));

  /* Translations (gb / es / it) are attached to each type. English text stays in the fields above. */
  const LC = (typeof module === 'object' && module.exports) ? require('./lang-content.js') : root.LANGC;
  for (const lang of Object.keys(LC.TYPE_TR)) for (const [name, tr] of Object.entries(LC.TYPE_TR[lang])) (TYPES[name].tr = TYPES[name].tr || {})[lang] = tr;

  const API = { TRAITS, FACETS, SCALES, TYPES, LIKERT, TEST, DEFAULT_QUESTIONS, TRAIT_TR: LC.TRAIT_TR, INSIGHT: LC.INSIGHT, LANG_PROMPT: LC.LANG_PROMPT };
  if (typeof module === 'object' && module.exports) module.exports = API;
  else Object.assign(root, API);
})(typeof window !== 'undefined' ? window : globalThis);

