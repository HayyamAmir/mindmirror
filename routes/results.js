/* /api/results — submit a test, read history, delete */
const router = require('express').Router();
const mongoose = require('mongoose');
const Question = require('../models/Question');
const Result = require('../models/Result');
const { requireAuth } = require('../lib/auth');
const { wrap } = require('../lib/errors');
const { scoreAnswers, judge } = require('../public/js/scoring.js');
const { makeInsight } = require('../lib/insight');

// Submit answers: [{ code, choice }]
router.post('/', requireAuth, wrap(async (req, res) => {
  const sent = Array.isArray(req.body && req.body.answers) ? req.body.answers : null;
  if (!sent) return res.status(400).json({ error: 'Answers are missing.' });

  const questions = await Question.find({ active: true }).sort({ order: 1 }).lean();
  const codes = sent.map((a) => a && a.code);
  if (new Set(codes).size !== codes.length) return res.status(400).json({ error: 'Each question can be answered only once.' });   // duplicate answer check
  if (sent.length !== questions.length) return res.status(400).json({ error: `Please answer all ${questions.length} questions.` });

  const byCode = Object.fromEntries(sent.map((a) => [a.code, a.choice]));
  const choices = questions.map((q) => byCode[q.code]);
  for (let i = 0; i < questions.length; i++) {
    const c = choices[i];
    if (!Number.isInteger(c) || c < 0 || c >= questions[i].options.length) return res.status(400).json({ error: `Invalid answer for ${questions[i].code}.` });
  }

  const sc = scoreAnswers(questions, choices);
  const j = judge(sc);
  const ai = await makeInsight({ ...j, s: sc.s });
  const last = await Result.findOne({ userId: req.user.id }, { attemptNo: 1 }).sort({ attemptNo: -1 }).lean();
  const attemptNo = (last ? last.attemptNo : 0) + 1;                // unique index { userId, attemptNo } blocks duplicates

  const doc = await Result.create({
    userId: req.user.id,
    attemptNo,
    answers: questions.map((q, i) => ({ questionId: q._id, code: q.code, choice: choices[i], score: q.options[choices[i]].score })),
    traitScores: sc.s,
    mainType: j.main,
    introvertKind: j.introKind,
    styleType: j.style,
    match: j.match,
    aiInsight: ai.text,
    aiSource: ai.source,
    completedAt: new Date(),
  });
  res.status(201).json(doc);
}));

// My history (newest first) with pagination + a small summary
router.get('/me', requireAuth, wrap(async (req, res) => {
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 5));
  const skip = Math.max(0, parseInt(req.query.skip, 10) || 0);
  const userId = new mongoose.Types.ObjectId(req.user.id);
  const [items, total, common] = await Promise.all([
    Result.find({ userId }, { answers: 0 }).sort({ completedAt: -1 }).skip(skip).limit(limit).lean(),   // index { userId: 1, completedAt: -1 }
    Result.countDocuments({ userId }),
    Result.aggregate([{ $match: { userId } }, { $group: { _id: '$mainType', n: { $sum: 1 } } }, { $sort: { n: -1 } }, { $limit: 1 }]),
  ]);
  const latest = skip === 0 ? items[0] : await Result.findOne({ userId }, { mainType: 1, introvertKind: 1 }).sort({ completedAt: -1 }).lean();
  res.json({ items, total, mostCommon: common[0] ? common[0]._id : null, latest: latest || null });
}));

router.get('/:id', requireAuth, wrap(async (req, res) => {
  const r = await Result.findOne({ _id: req.params.id, userId: req.user.id }).lean();
  if (!r) return res.status(404).json({ error: 'Result not found.' });
  res.json(r);
}));

router.delete('/:id', requireAuth, wrap(async (req, res) => {
  const out = await Result.deleteOne({ _id: req.params.id, userId: req.user.id });
  if (!out.deletedCount) return res.status(404).json({ error: 'Result not found.' });
  res.json({ deleted: 1 });
}));

module.exports = router;
