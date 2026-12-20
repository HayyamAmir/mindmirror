/* /api/types and /api/questions — read-only content for every visitor */
const router = require('express').Router();
const PersonalityType = require('../models/PersonalityType');
const Question = require('../models/Question');
const { wrap } = require('../lib/errors');
const { signData } = require('../lib/auth');
const { TEST } = require('../public/js/data.js');

router.get('/types', wrap(async (req, res) => {
  const filter = req.query.group ? { group: String(req.query.group) } : {};
  const types = await PersonalityType.find(filter, { _id: 0 }).lean();
  res.json(types.sort((a, b) => (a.group === b.group ? 0 : a.group === 'main' ? -1 : 1)));
}));

/* A new test every time: all active CORE questions + random ROTATING ones ($sample) per trait, then mixed.
   Uses the { active: 1, pool: 1, trait: 1 } index. */
const SHOW = { _id: 0, code: 1, trait: 1, kind: 1, text: 1, options: 1, tr: 1 };
router.get('/questions', wrap(async (req, res) => {
  const core = await Question.find({ active: true, pool: 'core' }, SHOW).lean();
  const want = Math.max(0, TEST.size - core.length);
  const picked = [];
  for (const [trait, n] of Object.entries(TEST.rotating)) {
    picked.push(...await Question.aggregate([{ $match: { active: true, pool: 'rotating', trait } }, { $sample: { size: n } }, { $project: SHOW }]));
  }
  if (picked.length < want) {                                             // a trait had too few questions: fill from the rest
    picked.push(...await Question.aggregate([{ $match: { active: true, pool: 'rotating', code: { $nin: picked.map((q) => q.code) } } }, { $sample: { size: want - picked.length } }, { $project: SHOW }]));
  }
  const all = [...core, ...picked.slice(0, want)];
  for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  // The test token is signed by the server and lists exactly which questions this test has,
  // so on submit nobody can swap in questions they picked themselves.
  res.json({ token: signData({ q: all.map((q) => q.code) }, 3 * 3600 * 1000), questions: all });
}));

module.exports = router;
