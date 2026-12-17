/* /api/admin — question management (CRUD) and statistics reports. Admin only. */
const router = require('express').Router();
const Question = require('../models/Question');
const Result = require('../models/Result');
const User = require('../models/User');
const { requireAdmin } = require('../lib/auth');
const { wrap } = require('../lib/errors');
const { LIKERT } = require('../public/js/data.js');

router.use(requireAdmin);

/* ---------- Questions CRUD ---------- */
const bad = (msg) => { const e = new Error(msg); e.status = 400; throw e; };
function clean(b) {
  const kind = b.kind === 'mcq' ? 'mcq' : 'likert';
  const options = kind === 'likert' ? LIKERT.map((o) => ({ ...o }))
    : (Array.isArray(b.options) ? b.options : []).map((o) => ({ label: String(o.label || '').trim(), score: Math.round(Number(o.score)) }));
  if (kind === 'mcq' && (options.length < 2 || options.length > 5 || options.some((o) => !o.label || isNaN(o.score)))) bad('A situation question needs 2–5 options with a score from 0 to 100.');
  return {
    code: String(b.code || '').trim().toUpperCase(),
    trait: b.trait, pool: b.pool === 'core' ? 'core' : 'rotating',
    text: String(b.text || '').trim(), kind, reverse: !!b.reverse, active: b.active !== false,
    order: Number(b.order) || 1, options,
  };
}

router.get('/questions', wrap(async (req, res) => {
  const filter = {};
  if (req.query.trait) filter.trait = req.query.trait;
  if (req.query.q) filter.$text = { $search: req.query.q };                 // text index on question text
  res.json(await Question.find(filter, { _id: 0 }).sort({ order: 1 }).lean());
}));

router.post('/questions', wrap(async (req, res) => {
  const data = clean(req.body || {});
  if (!req.body.order) data.order = (await Question.countDocuments()) + 1;
  res.status(201).json(await Question.create({ ...data, tr: {} }));       // unique code index stops duplicates
}));

router.put('/questions/:code', wrap(async (req, res) => {
  const data = clean({ ...req.body, code: req.params.code });
  const old = await Question.findOne({ code: req.params.code }).lean();
  if (!old) return res.status(404).json({ error: 'Question not found.' });
  // if the English text or options changed, the old translations no longer fit
  const same = old.text === data.text && JSON.stringify(old.options.map((o) => o.label)) === JSON.stringify(data.options.map((o) => o.label));
  data.tr = same ? old.tr || {} : {};
  res.json(await Question.findOneAndUpdate({ code: req.params.code }, data, { new: true, runValidators: true }));
}));

router.patch('/questions/:code/toggle', wrap(async (req, res) => {
  const q = await Question.findOne({ code: req.params.code });
  if (!q) return res.status(404).json({ error: 'Question not found.' });
  q.active = !q.active;
  await q.save();
  res.json(q);
}));

router.delete('/questions/:code', wrap(async (req, res) => {
  const used = await Result.countDocuments({ 'answers.code': req.params.code });
  if (used) return res.status(409).json({ error: `This question is used in ${used} results. Turn it off instead of deleting it.` });
  const out = await Question.deleteOne({ code: req.params.code });
  if (!out.deletedCount) return res.status(404).json({ error: 'Question not found.' });
  res.json({ deleted: 1 });
}));


/* ---------- Admin dashboard overview ---------- */
router.get('/dashboard', wrap(async (req, res) => {
  const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - 6);
  const recentSince = new Date(); recentSince.setDate(recentSince.getDate() - 30);
  const [users, tests, questions, activeQuestions, avg, typeRows, dayRows, recentUsers, recentResults, recentTestTakers, testTakingUsers] = await Promise.all([
    User.countDocuments(), Result.countDocuments(), Question.countDocuments(), Question.countDocuments({ active: true }),
    Result.aggregate([{ $group: { _id: null, avgMatch: { $avg: '$match' } } }]),
    Result.aggregate([{ $group: { _id: '$mainType', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Result.aggregate([{ $match: { completedAt: { $gte: start } } }, { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$completedAt' } }, tests: { $sum: 1 } } }, { $sort: { _id: 1 } }]),
    User.find({ role: 'user' }, { name: 1, email: 1, createdAt: 1, _id: 0 }).sort({ createdAt: -1 }).lean(),
    Result.find({}, { answers: 0 })
  .populate('userId', 'name email')
  .sort({ completedAt: -1 })
  .limit(6)
  .lean(),
    Result.distinct('userId', { completedAt: { $gte: recentSince } }),
    Result.distinct('userId'),
  ]);
  const dayMap = Object.fromEntries(dayRows.map(d => [d._id, d.tests]));
  const testsPerDay = Array.from({ length: 7 }, (_, i) => { const date = new Date(start); date.setDate(start.getDate() + i); const key = date.toISOString().slice(0,10); return { date: key, tests: dayMap[key] || 0 }; });
  res.json({
    kpis: { users, tests, questions, activeQuestions, avgMatch: avg[0] ? avg[0].avgMatch : 0,
      recentTestTakers: recentTestTakers.length, avgTestsPerUser: testTakingUsers.length ? tests / testTakingUsers.length : 0 },
    mainTypes: typeRows, testsPerDay, recentUsers, recentResults,
  });
}));

/* ---------- Registered users list ---------- */
router.get('/users', wrap(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 25));
  const search = String(req.query.q || '').trim().slice(0, 100);
  const filter = { role: 'user' };
  if (search) {
    const safe = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { name: { $regex: safe, $options: 'i' } },
      { email: { $regex: safe, $options: 'i' } },
    ];
  }
  const [items, total] = await Promise.all([
    User.find(filter, { name: 1, email: 1, createdAt: 1 })
      .sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    User.countDocuments(filter),
  ]);
  res.json({ items, total, page, limit });
}));

/* ---------- All users' results ---------- */
router.get('/results/meta', wrap(async (req, res) => {
  const [results, uniqueUsers, types] = await Promise.all([
    Result.countDocuments(), Result.distinct('userId'),
    Result.aggregate([{ $group: { _id: '$mainType', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
  ]);
  res.json({ results, uniqueUsers: uniqueUsers.length, types: types.map(t => t._id).filter(Boolean).sort(), topType: types[0]?._id || null, topTypeCount: types[0]?.count || 0 });
}));

router.get('/results', wrap(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10));
  const filter = {};
  if (req.query.type) filter.mainType = String(req.query.type).slice(0, 80);
  if (req.query.period === '7' || req.query.period === '30') {
    const days = Number(req.query.period); const sinceDate = new Date(); sinceDate.setDate(sinceDate.getDate() - days);
    filter.completedAt = { $gte: sinceDate };
  }
  const search = String(req.query.q || '').trim().slice(0, 100);
  if (search) {
    const safe = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const matchingUsers = await User.find({ $or: [{ name: { $regex: safe, $options: 'i' } }, { email: { $regex: safe, $options: 'i' } }] }, { _id: 1 }).limit(500).lean();
    filter.userId = { $in: matchingUsers.map(user => user._id) };
  }
  const [items, total] = await Promise.all([
    Result.find(filter, { answers: 0 }).populate('userId', 'name email createdAt').sort({ completedAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Result.countDocuments(filter),
  ]);
  res.json({ items, total, page, limit });
}));

router.get('/results/user/:userId', wrap(async (req, res) => {
  if (!/^[a-f\d]{24}$/i.test(req.params.userId)) return res.status(400).json({ error: 'Invalid user ID.' });
  const items = await Result.find({ userId: req.params.userId }, { mainType: 1, styleType: 1, match: 1, attemptNo: 1, completedAt: 1 })
    .sort({ completedAt: -1 }).limit(20).lean();
  res.json({ items });
}));

router.get('/results/:id', wrap(async (req, res) => {
  if (!/^[a-f\d]{24}$/i.test(req.params.id)) return res.status(400).json({ error: 'Invalid result ID.' });
  const result = await Result.findById(req.params.id).populate('userId', 'name email createdAt').lean();
  if (!result) return res.status(404).json({ error: 'Result not found.' });
  res.json(result);
}));

/* ---------- Reports (aggregation pipelines) ---------- */
const since = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - 13); return d; };
const P = {
  R1: [{ $group: { _id: '$mainType', count: { $sum: 1 } } }, { $sort: { count: -1 } }],
  R2: [{ $group: { _id: null, social: { $avg: '$traitScores.social' }, decision: { $avg: '$traitScores.decision' }, life: { $avg: '$traitScores.life' },
    imag: { $avg: '$traitScores.imag' }, emotion: { $avg: '$traitScores.emotion' }, lead: { $avg: '$traitScores.lead' } } }],
  R3: [{ $group: { _id: { $ifNull: ['$styleType', 'Balanced'] }, count: { $sum: 1 } } }, { $sort: { count: -1 } }],
  R4: () => [{ $match: { completedAt: { $gte: since() } } },
    { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$completedAt' } }, tests: { $sum: 1 } } }, { $sort: { _id: 1 } }],
  R5: [{ $group: { _id: { main: '$mainType', style: '$styleType' }, count: { $sum: 1 } } }, { $sort: { count: -1 } }, { $limit: 6 }],
  R6: [{ $unwind: '$answers' }, { $group: { _id: { q: '$answers.questionId', c: '$answers.choice' }, count: { $sum: 1 } } },
    { $group: { _id: '$_id.q', choices: { $push: { c: '$_id.c', n: '$count' } } } },
    { $lookup: { from: 'questions', localField: '_id', foreignField: '_id', as: 'q' } }, { $unwind: '$q' },
    { $project: { _id: 0, code: '$q.code', text: '$q.text', order: '$q.order', labels: '$q.options.label', choices: 1 } }, { $sort: { order: 1 } }],
  R7: [{ $match: { mainType: 'Introvert' } }, { $group: { _id: { $ifNull: ['$styleType', 'Balanced'] }, count: { $sum: 1 } } }, { $sort: { count: -1 } }],
};
const show = (p) => 'db.results.aggregate(' + JSON.stringify(typeof p === 'function' ? p() : p, null, 2) + ')';

router.get('/reports', wrap(async (req, res) => {
  const [mainTypes, avg, styles, perDayRaw, combos, dist, introStyles, kpi, users] = await Promise.all([
    Result.aggregate(P.R1), Result.aggregate(P.R2), Result.aggregate(P.R3), Result.aggregate(P.R4()), Result.aggregate(P.R5),
    Result.aggregate(P.R6), Result.aggregate(P.R7),
    Result.aggregate([{ $group: { _id: null, tests: { $sum: 1 }, avgMatch: { $avg: '$match' } } }]),
    User.countDocuments(),
  ]);
  // fill empty days with 0 so the chart always shows 14 days
  const map = Object.fromEntries(perDayRaw.map((d) => [d._id, d.tests]));
  const perDay = [...Array(14)].map((_, i) => { const d = since(); d.setDate(d.getDate() + i); const k = d.toISOString().slice(0, 10); return { _id: k, tests: map[k] || 0 }; });
  const answerDist = dist.map((q) => { const counts = q.labels.map((_, i) => (q.choices.find((c) => c.c === i) || { n: 0 }).n); return { code: q.code, text: q.text, labels: q.labels, counts }; });
  res.json({
    kpis: { tests: kpi[0] ? kpi[0].tests : 0, avgMatch: kpi[0] ? kpi[0].avgMatch : 0, users },
    mainTypes, avgTraits: avg[0] || {}, styles, perDay, combos, answerDist, introStyles,
    pipelines: Object.fromEntries(Object.entries(P).map(([k, p]) => [k, show(p)])),
  });
}));

module.exports = router;
