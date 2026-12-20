/* =========================================================
   AI insight with Google Gemini, written in the user's language.
   If there is no API key, or the AI is busy, the rule-based text is used
   so the result is always saved.
   ========================================================= */
const { ruleInsight } = require('../public/js/scoring.js');
const { TRAITS, LANG_PROMPT } = require('../public/js/data.js');

const KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
let ai = null;
if (KEY && KEY !== 'your_key_here') {
  const { GoogleGenAI } = require('@google/genai');
  ai = new GoogleGenAI({ apiKey: KEY });
}

const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('AI timeout')), ms))]);

async function makeInsight(r, lang = 'en') {
  const fallback = { text: ruleInsight(r, lang), source: 'rules' };
  if (!ai) return fallback;
  const traits = Object.entries(TRAITS).map(([k, t]) => `${t.name} (${t.lo} 0 – ${t.hi} 100): ${r.s[k]}`).join('\n');
  const prompt = `You are MindMirror, a friendly personality guide. Write ONE short paragraph (70–100 words) in simple ${LANG_PROMPT[lang] || 'American English'}, speaking to the user as "you".
Explain their result kindly, mention one strength and one tip to grow. Do not use lists, headings or emojis. Do not give medical advice.
Main type: ${r.main}
Style: ${r.style || 'Balanced'}
Trait scores:
${traits}`;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await withTimeout(ai.models.generateContent({ model: MODEL, contents: prompt }), 12000);
      const text = (res.text || '').trim();
      if (text) return { text, source: 'gemini' };
    } catch (e) {
      console.warn(`AI attempt ${attempt} failed:`, e.message);
      if (!/503|UNAVAILABLE|timeout/i.test(e.message)) break;        // only retry when the model is busy
    }
  }
  return fallback;
}

module.exports = { makeInsight, aiReady: () => !!ai, MODEL };
