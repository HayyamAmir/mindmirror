/* results collection — one document per completed test.
   answers + traitScores are EMBEDDED; userId and answers.questionId are REFERENCES. */
const mongoose = require('mongoose');
const { Types } = mongoose.Schema;
const { SCALES, TYPES } = require('../public/js/data.js');

const MAIN = Object.keys(TYPES).filter((k) => TYPES[k].group === 'main');
const STYLES = Object.keys(TYPES).filter((k) => TYPES[k].group === 'style');

const answerSchema = new mongoose.Schema({
  questionId: { type: Types.ObjectId, ref: 'Question', required: true },
  code: { type: String, required: true },                                // copy of the code, handy for reports
  choice: { type: Number, required: true, min: 0, max: 4 },
  score: { type: Number, required: true, min: 0, max: 100 },
}, { _id: false });

const traitScores = {};
Object.keys(SCALES).forEach((k) => (traitScores[k] = { type: Number, min: 0, max: 100, required: true }));

const resultSchema = new mongoose.Schema({
  userId: { type: Types.ObjectId, ref: 'User', required: true },
  attemptNo: { type: Number, required: true, min: 1 },
  answers: { type: [answerSchema], validate: [(a) => a.length >= 20 && a.length <= 100, 'A result needs at least 20 answers'] },
  traitScores,
  mainType: { type: String, required: true, enum: MAIN },
  styleType: { type: String, default: null, enum: [...STYLES, null] },
  match: { type: Number, required: true, min: 0, max: 100 },
  lang: { type: String, enum: ['en', 'gb', 'es', 'it'], default: 'en' },
  aiInsight: { type: String, default: null },
  aiSource: { type: String, enum: ['gemini', 'rules'], default: 'rules' },
  completedAt: { type: Date, required: true, default: Date.now },
}, { collection: 'results', versionKey: false });

resultSchema.index({ userId: 1, attemptNo: 1 }, { unique: true, name: 'user_attempt_unique' });   // no duplicate submission
resultSchema.index({ userId: 1, completedAt: -1 }, { name: 'user_history' });                      // ESR: equality, then sort
resultSchema.index({ mainType: 1, completedAt: -1 }, { name: 'type_date' });

module.exports = mongoose.model('Result', resultSchema);
