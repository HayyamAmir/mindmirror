/* /api/types and /api/questions — read-only content for every visitor */
const router = require('express').Router();
const PersonalityType = require('../models/PersonalityType');
const Question = require('../models/Question');
const { wrap } = require('../lib/errors');

const GROUP_ORDER = { main: 0, intro: 1, style: 2 };

router.get('/types', wrap(async (req, res) => {
  const filter = req.query.group ? { group: req.query.group } : {};
  if (req.query.q) filter.$or = [{ code: { $regex: req.query.q, $options: 'i' } }, { strengths: { $regex: req.query.q, $options: 'i' } }];
  const types = await PersonalityType.find(filter, { _id: 0 }).lean();
  res.json(types.sort((a, b) => GROUP_ORDER[a.group] - GROUP_ORDER[b.group]));
}));

// Active questions in test order — uses the { active: 1, order: 1 } index
router.get('/questions', wrap(async (req, res) => {
  res.json(await Question.find({ active: true }, { _id: 0, code: 1, trait: 1, text: 1, kind: 1, options: 1, order: 1 }).sort({ order: 1 }).lean());
}));

module.exports = router;
