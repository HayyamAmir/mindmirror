/* =========================================================
   MindMirror — shared data (used by the browser AND the Node server)
   The server copies TYPES and DEFAULT_QUESTIONS into MongoDB the first
   time it starts (collections: personality_types, questions).
   ========================================================= */
(function (root) {
const TRAITS = {
  social:   { name: 'Social Energy',     icon: '🔋', lo: 'Introvert',   hi: 'Extrovert' },
  decision: { name: 'Decision Style',    icon: '🧭', lo: 'Feeler',      hi: 'Thinker' },
  life:     { name: 'Lifestyle',         icon: '📅', lo: 'Free Spirit', hi: 'Planner' },
  imag:     { name: 'Imagination',       icon: '💡', lo: 'Practical',   hi: 'Creative' },
  emotion:  { name: 'Emotional Balance', icon: '🌊', lo: 'Sensitive',   hi: 'Calm' },
  lead:     { name: 'Leadership',        icon: '👑', lo: 'Supporter',   hi: 'Leader' },
};

/* Extra scales (not shown as trait bars). They decide Otrovert and the kind of introvert. */
const FACETS = {
  otherness:  { name: 'Otherness',            icon: '🧭', short: 'Otherness' },
  introSoc:   { name: 'Social introversion',  icon: '🏡', short: 'Social' },
  introThink: { name: 'Thinking introversion', icon: '💭', short: 'Thinking' },
  introAnx:   { name: 'Anxious introversion', icon: '😟', short: 'Anxious' },
  introRes:   { name: 'Restrained introversion', icon: '🐢', short: 'Restrained' },
};
const SCALES = { ...TRAITS, ...FACETS };

/* 19 personality types: 4 main (social energy) + 10 styles (one for each pole of the other 5 traits) */
const TYPES = {
  Introvert: { group: 'main', icon: '🌙', tag: 'Recharges alone',
    desc: 'You feel most like yourself in calm places or with a few close people. Big crowds tire you, and you think carefully before you speak.',
    str: ['Deep thinker', 'Good listener', 'Focused', 'Independent'], grow: ['Speaking up', 'Meeting new people', 'Asking for help'] },
  Extrovert: { group: 'main', icon: '☀️', tag: 'Energised by people',
    desc: 'People give you energy. You enjoy talking, meeting new faces and being where things are happening, and you bring life to any group.',
    str: ['Confident', 'Friendly', 'Energetic', 'Great at networking'], grow: ['Quiet reflection', 'Listening fully', 'Slowing down'] },
  Ambivert: { group: 'main', icon: '⚖️', tag: 'Balance of both',
    desc: 'You enjoy people and conversations, but you also value your quiet time. You adjust easily — lively with friends, calm and focused when alone.',
    str: ['Adaptable', 'Balanced', 'Easy to talk to', 'Reads situations well'], grow: ['Knowing your limits', 'Saying no', 'Rest time'] },
  Omnivert: { group: 'main', icon: '🎭', tag: 'Changes with mood',
    desc: 'Some days you are the life of the party, other days you want no one around. Your social side switches strongly with your mood and situation.',
    str: ['Flexible', 'Expressive', 'Understands both sides'], grow: ['Planning around moods', 'Explaining your needs', 'Steady routines'] },
  Otrovert: { group: 'main', icon: '🪐', tag: 'Walks their own path', emerging: true,
    desc: 'You can be friendly and social, but you rarely feel that you truly belong to any group. You prefer your own path over following the crowd and think independently.',
    str: ['Independent thinker', 'Original', 'Self-reliant'], grow: ['Letting people in', 'Asking for support', 'Sharing your ideas'] },

  'Social Introvert': { group: 'intro', icon: '🏡', tag: 'Small circles, lots of me-time',
    desc: 'You prefer a few close friends or small groups, and you value time alone even more than that.',
    str: ['Loyal friend', 'Deep conversations', 'Comfortable alone'], grow: ['Joining new groups', 'Keeping in touch'] },
  'Thinking Introvert': { group: 'intro', icon: '💭', tag: 'Lives in their thoughts',
    desc: 'You are reflective and imaginative. You enjoy reading, learning and getting lost in your own thoughts and ideas.',
    str: ['Reflective', 'Imaginative', 'Curious learner'], grow: ['Sharing ideas aloud', 'Staying present'] },
  'Anxious Introvert': { group: 'intro', icon: '😟', tag: 'Quiet because of nerves',
    desc: 'You often feel nervous or self-conscious around people you do not know well, so you keep to yourself to feel safe.',
    str: ['Careful', 'Sensitive to others', 'Thoughtful'], grow: ['Building confidence', 'Small social steps', 'Being kind to yourself'] },
  'Restrained Introvert': { group: 'intro', icon: '🐢', tag: 'Thinks before acting',
    desc: 'You like to take your time. You think carefully before you speak or act and prefer a calm, steady pace.',
    str: ['Calm', 'Considered', 'Reliable'], grow: ['Acting quickly when needed', 'Speaking up early'] },

  Thinker:   { group: 'style', trait: 'decision', pole: 'hi', icon: '🧠', tag: 'Logic first',
    desc: 'You decide with facts and reasons, and you stay fair even when feelings run high.',
    str: ['Logical', 'Fair', 'Problem solver'], grow: ['Showing feelings', 'Patience with others'] },
  Empath:    { group: 'style', trait: 'decision', pole: 'lo', icon: '💗', tag: 'Feels deeply',
    desc: 'You notice how others feel and care a lot about keeping people happy and comfortable.',
    str: ['Caring', 'Kind', 'Understanding'], grow: ['Protecting your energy', 'Setting boundaries'] },
  Planner:   { group: 'style', trait: 'life', pole: 'hi', icon: '📋', tag: 'Organised and on time',
    desc: 'You like lists, plans and finishing things on time. Order and routine make you feel calm.',
    str: ['Organised', 'Reliable', 'Punctual'], grow: ['Handling surprises', 'Relaxing plans'] },
  'Free Spirit': { group: 'style', trait: 'life', pole: 'lo', icon: '🪁', tag: 'Goes with the flow',
    desc: 'You love freedom and surprises, and you do your best work without strict rules or timetables.',
    str: ['Spontaneous', 'Flexible', 'Fun to be around'], grow: ['Meeting deadlines', 'Finishing tasks'] },
  Creator:   { group: 'style', trait: 'imag', pole: 'hi', icon: '🎨', tag: 'Full of ideas',
    desc: 'Your mind is full of ideas, stories and new ways of doing things. You enjoy art, design and imagination.',
    str: ['Imaginative', 'Original', 'Curious'], grow: ['Finishing ideas', 'Practical next steps'] },
  Realist:   { group: 'style', trait: 'imag', pole: 'lo', icon: '🔧', tag: 'Down to earth',
    desc: 'You trust what works. You are practical, notice details and turn plans into real results.',
    str: ['Practical', 'Detail-oriented', 'Hands-on'], grow: ['Trying new ideas', 'Thinking big picture'] },
  Anchor:    { group: 'style', trait: 'emotion', pole: 'hi', icon: '⚓', tag: 'Calm under pressure',
    desc: 'You stay steady when things go wrong. Others feel safe around you because you rarely panic.',
    str: ['Calm', 'Patient', 'Dependable in a crisis'], grow: ['Sharing your feelings', 'Showing excitement'] },
  'Sensitive Soul': { group: 'style', trait: 'emotion', pole: 'lo', icon: '🌸', tag: 'Feels everything',
    desc: 'You feel emotions strongly — joy, worry and excitement. This makes you warm, honest and very aware of your world.',
    str: ['Emotionally aware', 'Honest', 'Warm'], grow: ['Managing stress', 'Self-confidence'] },
  Leader:    { group: 'style', trait: 'lead', pole: 'hi', icon: '👑', tag: 'Takes charge',
    desc: 'You step forward, make decisions and guide your group towards the goal.',
    str: ['Decisive', 'Responsible', 'Motivating'], grow: ['Sharing control', 'Listening to the team'] },
  Supporter: { group: 'style', trait: 'lead', pole: 'lo', icon: '🤝', tag: 'Team player',
    desc: 'You help the team succeed from behind the scenes. You are loyal, cooperative and happy to support others.',
    str: ['Loyal', 'Cooperative', 'Helpful'], grow: ['Leading sometimes', 'Speaking your opinion'] },
};

const LIKERT = [
  { label: 'Strongly disagree', score: 0 }, { label: 'Disagree', score: 25 }, { label: 'Neutral', score: 50 },
  { label: 'Agree', score: 75 }, { label: 'Strongly agree', score: 100 },
];
const mcq = (...o) => o.map(([label, score]) => ({ label, score }));

/* Default question bank: 35 questions (4 per trait + 3 otherness + 8 introvert-kind). Same shape as the MongoDB "questions" collection. */
const DEFAULT_QUESTIONS = [
  { code: 'Q01', trait: 'social', kind: 'likert', reverse: true,  text: 'After a long day with lots of people, I need quiet time alone to recharge.' },
  { code: 'Q02', trait: 'social', kind: 'likert', reverse: false, text: 'I enjoy being the centre of attention at gatherings.' },
  { code: 'Q03', trait: 'social', kind: 'likert', reverse: true,  text: 'I would rather text than make a phone call.' },
  { code: 'Q04', trait: 'social', kind: 'mcq', reverse: false, text: 'Your weekend is free. What sounds best?',
    options: mcq(['Going out with a big group of friends', 95], ['A small hangout with one or two close friends', 50], ['Staying home with a movie or a book', 8], ['Depends completely on my mood that day', 50]) },
  { code: 'Q05', trait: 'decision', kind: 'likert', reverse: false, text: 'When I make a big decision, I trust facts more than my feelings.' },
  { code: 'Q06', trait: 'decision', kind: 'likert', reverse: true,  text: 'It upsets me for a long time if I hurt someone, even by mistake.' },
  { code: 'Q07', trait: 'decision', kind: 'likert', reverse: false, text: 'I can give honest criticism even if it makes the other person sad.' },
  { code: 'Q08', trait: 'decision', kind: 'mcq', reverse: false, text: 'Your friend is upset about a bad exam result. You first…',
    options: mcq(['Comfort them and listen to how they feel', 10], ['Help them find what went wrong and plan better', 90], ['Do a bit of both', 50]) },
  { code: 'Q09', trait: 'life', kind: 'likert', reverse: false, text: 'I make a to-do list or a plan before I start my day.' },
  { code: 'Q10', trait: 'life', kind: 'likert', reverse: true,  text: 'I often leave my work until the last minute.' },
  { code: 'Q11', trait: 'life', kind: 'likert', reverse: false, text: 'Sudden changes of plan make me uncomfortable.' },
  { code: 'Q12', trait: 'life', kind: 'mcq', reverse: false, text: 'You are going on a trip. How do you prepare?',
    options: mcq(['Full plan: tickets, timings and places booked early', 95], ['A rough plan, the rest on the spot', 50], ['No plan — I like to see what happens', 8]) },
  { code: 'Q13', trait: 'imag', kind: 'likert', reverse: false, text: 'I often daydream or imagine new ideas and stories.' },
  { code: 'Q14', trait: 'imag', kind: 'likert', reverse: true,  text: 'I prefer proven methods over trying something new.' },
  { code: 'Q15', trait: 'imag', kind: 'likert', reverse: false, text: 'I enjoy art, design, writing or music in my free time.' },
  { code: 'Q16', trait: 'imag', kind: 'mcq', reverse: false, text: 'Your teacher gives an open project with no rules. You feel…',
    options: mcq(['Excited — I can try my own creative idea', 92], ['Fine, but I would like some examples', 50], ['Worried — I prefer clear instructions', 10]) },
  { code: 'Q17', trait: 'emotion', kind: 'likert', reverse: false, text: 'I stay calm when things go wrong.' },
  { code: 'Q18', trait: 'emotion', kind: 'likert', reverse: true,  text: 'Small problems can ruin my whole day.' },
  { code: 'Q19', trait: 'emotion', kind: 'likert', reverse: true,  text: 'I worry a lot about what others think of me.' },
  { code: 'Q20', trait: 'emotion', kind: 'mcq', reverse: false, text: 'Five minutes before a presentation, you feel…',
    options: mcq(['Relaxed and ready', 92], ['A little nervous, but in control', 55], ['Very anxious — my heart is racing', 10]) },
  { code: 'Q21', trait: 'lead', kind: 'likert', reverse: false, text: 'In group projects, I usually take charge.' },
  { code: 'Q22', trait: 'lead', kind: 'likert', reverse: true,  text: 'I prefer to follow instructions rather than give them.' },
  { code: 'Q23', trait: 'lead', kind: 'likert', reverse: false, text: 'I feel comfortable making decisions for a group.' },
  { code: 'Q24', trait: 'lead', kind: 'mcq', reverse: false, text: 'Your group cannot agree on an idea. You…',
    options: mcq(['Take charge and decide the plan', 95], ['Suggest a vote so everyone is heard', 55], ['Go with whatever the group chooses', 12]) },
  { code: 'Q25', trait: 'otherness', kind: 'likert', reverse: false, text: 'Even with my friends, I often feel that I am not really part of the group.' },
  { code: 'Q26', trait: 'otherness', kind: 'likert', reverse: false, text: 'I prefer to follow my own path rather than what most people around me do.' },
  { code: 'Q27', trait: 'otherness', kind: 'mcq', reverse: false, text: 'Your class makes a group chat for a trip. You…',
    options: mcq(['Join and chat a lot — I love being part of the group', 5], ['Join and reply sometimes', 45], ['Join, but I never feel like I belong there', 90], ['Skip it — I will plan my own way', 95]) },
  { code: 'Q28', trait: 'introSoc', kind: 'likert', reverse: false, text: 'I prefer a small group of close friends to a big party.' },
  { code: 'Q29', trait: 'introThink', kind: 'likert', reverse: false, text: 'I spend a lot of time lost in my own thoughts and imagination.' },
  { code: 'Q30', trait: 'introAnx', kind: 'likert', reverse: false, text: 'I feel nervous and self-conscious around people I do not know well.' },
  { code: 'Q31', trait: 'introRes', kind: 'likert', reverse: false, text: 'I like to think carefully and take my time before I speak or act.' },
  { code: 'Q32', trait: 'introSoc', kind: 'likert', reverse: false, text: 'I enjoy spending a whole day alone at home.' },
  { code: 'Q33', trait: 'introThink', kind: 'likert', reverse: false, text: 'I think about life, ideas or myself more deeply than most people do.' },
  { code: 'Q34', trait: 'introAnx', kind: 'likert', reverse: false, text: 'Before meeting new people, I worry about saying something wrong.' },
  { code: 'Q35', trait: 'introRes', kind: 'likert', reverse: false, text: 'I prefer a slow, calm pace and do not like to rush into things.' },
].map((q, i) => ({ ...q, order: i + 1, active: true, options: q.options || LIKERT.map((o) => ({ ...o })) }));

  const API = { TRAITS, FACETS, SCALES, TYPES, LIKERT, DEFAULT_QUESTIONS };
  if (typeof module === 'object' && module.exports) module.exports = API;
  else Object.assign(root, API);
})(typeof window !== 'undefined' ? window : globalThis);
