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
const clean = (b) => ({
  code: String(b.code || '').trim().toUpperCase(),
  trait: b.trait, text: b.text, kind: b.kind, reverse: !!b.reverse, active: b.active !== false,
  order: Number(b.order),
  options: b.kind === 'likert' ? LIKERT.map((o) => ({ ...o })) : (b.options || []).map((o) => ({ label: o.label, score: Number(o.score) })),
});

router.get('/questions', wrap(async (req, res) => {
  const filter = {};
  if (req.query.trait) filter.trait = req.query.trait;
  if (req.query.q) filter.$text = { $search: req.query.q };                 // text index on question text
  res.json(await Question.find(filter, { _id: 0 }).sort({ order: 1 }).lean());
}));

router.post('/questions', wrap(async (req, res) => {
  res.status(201).json(await Question.create(clean(req.body || {})));       // unique code index stops duplicates
}));

router.put('/questions/:code', wrap(async (req, res) => {
  const data = clean({ ...req.body, code: req.params.code });
  const q = await Question.findOneAndUpdate({ code: req.params.code }, data, { new: true, runValidators: true });
  if (!q) return res.status(404).json({ error: 'Question not found.' });
  res.json(q);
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
  R7: [{ $match: { mainType: 'Introvert' } }, { $group: { _id: '$introvertKind', count: { $sum: 1 } } }, { $sort: { count: -1 } }],
};
const show = (p) => 'db.results.aggregate(' + JSON.stringify(typeof p === 'function' ? p() : p, null, 2) + ')';

router.get('/reports', wrap(async (req, res) => {
  const [mainTypes, avg, styles, perDayRaw, combos, dist, introKinds, kpi, users] = await Promise.all([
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
    mainTypes, avgTraits: avg[0] || {}, styles, perDay, combos, answerDist, introKinds,
    pipelines: Object.fromEntries(Object.entries(P).map(([k, p]) => [k, show(p)])),
  });
}));

module.exports = router;
