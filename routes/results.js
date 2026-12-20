/* /api/results — submit a test, read history, delete */
const router = require('express').Router();
const mongoose = require('mongoose');
const Question = require('../models/Question');
const Result = require('../models/Result');
const { requireAuth, readSigned } = require('../lib/auth');
const { submitLimit } = require('../lib/rateLimit');
const { wrap } = require('../lib/errors');
const { scoreAnswers, judge } = require('../public/js/scoring.js');
const { makeInsight } = require('../lib/insight');

const LANGS = ['en', 'gb', 'es', 'it'];

// Submit answers: { lang, testToken, answers: [{ code, choice }] }
router.post('/', requireAuth, submitLimit, wrap(async (req, res) => {
  const sent = Array.isArray(req.body && req.body.answers) ? req.body.answers : null;
  if (!sent) return res.status(400).json({ error: 'Answers are missing.' });
  const lang = LANGS.includes(req.body.lang) ? req.body.lang : 'en';

  const codes = sent.map((a) => String(a && a.code));
  if (new Set(codes).size !== codes.length) return res.status(400).json({ error: 'Each question can be answered only once.' });   // duplicate answer check
  // the answers must match the questions the server gave out for this test (signed test token)
  const test = readSigned(req.body.testToken);
  if (!test || !Array.isArray(test.q)) return res.status(400).json({ error: 'This test has expired. Please start the test again.' });
  if (sent.length !== test.q.length || !test.q.every((c) => codes.includes(c))) return res.status(400).json({ error: `Please answer all ${test.q.length} questions of this test.` });

  const found = await Question.find({ code: { $in: codes }, active: true }).lean();
  const byCode = Object.fromEntries(found.map((q) => [q.code, q]));
  const questions = codes.map((c) => byCode[c]);
  if (questions.some((q) => !q)) return res.status(400).json({ error: 'Unknown question in the answers. Please start the test again.' });

  const choices = sent.map((a) => a.choice);
  for (let i = 0; i < questions.length; i++) {
    const c = choices[i];
    if (!Number.isInteger(c) || c < 0 || c >= questions[i].options.length) return res.status(400).json({ error: `Invalid answer for ${questions[i].code}.` });
  }

  const sc = scoreAnswers(questions, choices);
  const j = judge(sc);
  const ai = await makeInsight({ ...j, s: sc.s }, lang);
  const data = {
    userId: req.user.id,
    answers: questions.map((q, i) => ({ questionId: q._id, code: q.code, choice: choices[i], score: q.options[choices[i]].score })),
    traitScores: sc.s,
    mainType: j.main,
    styleType: j.style,
    match: j.match,
    lang,
    aiInsight: ai.text,
    aiSource: ai.source,
    completedAt: new Date(),
  };
  // attemptNo = last + 1. The unique index { userId, attemptNo } blocks duplicates; if two submits race, try the next number.
  for (let tries = 0; ; tries++) {
    const last = await Result.findOne({ userId: req.user.id }, { attemptNo: 1 }).sort({ attemptNo: -1 }).lean();
    try {
      const doc = await Result.create({ ...data, attemptNo: (last ? last.attemptNo : 0) + 1 });
      return res.status(201).json(doc);
    } catch (e) {
      if (e && e.code === 11000 && tries < 3) continue;
      throw e;
    }
  }
}));

// My history (newest first) with pagination + a small summary
router.get('/me', requireAuth, wrap(async (req, res) => {
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 5));
  const skip = Math.max(0, parseInt(req.query.skip, 10) || 0);
  const userId = new mongoose.Types.ObjectId(req.user.id);
  const [items, total, common, latest] = await Promise.all([
    Result.find({ userId }, { answers: 0 }).sort({ completedAt: -1 }).skip(skip).limit(limit).lean(),   // index { userId: 1, completedAt: -1 }
    Result.countDocuments({ userId }),
    Result.aggregate([{ $match: { userId } }, { $group: { _id: '$mainType', n: { $sum: 1 } } }, { $sort: { n: -1 } }, { $limit: 1 }]),
    Result.findOne({ userId }, { answers: 0 }).sort({ completedAt: -1 }).lean(),
  ]);
  res.json({ items, total, mostCommon: common[0] ? common[0]._id : null, latest: latest || null });
}));

router.get('/:id', requireAuth, wrap(async (req, res) => {
  const r = await Result.findOne({ _id: req.params.id, userId: req.user.id }, { answers: 0 }).lean();
  if (!r) return res.status(404).json({ error: 'Result not found.' });
  res.json(r);
}));

router.delete('/:id', requireAuth, wrap(async (req, res) => {
  const out = await Result.deleteOne({ _id: req.params.id, userId: req.user.id });
  if (!out.deletedCount) return res.status(404).json({ error: 'Result not found.' });
  res.json({ ok: true });
}));

module.exports = router;
