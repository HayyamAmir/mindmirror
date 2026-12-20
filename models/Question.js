/* questions collection — options are EMBEDDED (2–5, always read with the question) */
const mongoose = require('mongoose');
const { SCALES } = require('../public/js/data.js');

const optionSchema = new mongoose.Schema({
  label: { type: String, required: true, trim: true, minlength: 1 },
  score: { type: Number, required: true, min: 0, max: 100 },
}, { _id: false });

const questionSchema = new mongoose.Schema({
  code: { type: String, required: true, trim: true, uppercase: true, match: [/^Q[0-9]{2,3}$/, 'Code must look like Q01 – Q999'] },
  trait: { type: String, required: true, enum: { values: Object.keys(SCALES), message: 'Unknown trait "{VALUE}"' } },
  text: { type: String, required: true, trim: true, minlength: [10, 'Question text must have at least 10 characters'] },
  kind: { type: String, required: true, enum: ['likert', 'mcq'] },
  reverse: { type: Boolean, required: true, default: false },
  options: { type: [optionSchema], validate: [(a) => a.length >= 2 && a.length <= 5, 'A question needs 2 to 5 options'] },
  order: { type: Number, required: true, min: 1 },
  active: { type: Boolean, required: true, default: true },
}, { collection: 'questions', versionKey: false });

questionSchema.index({ code: 1 }, { unique: true, name: 'code_unique' });
questionSchema.index({ active: 1, order: 1 }, { name: 'active_order' });
questionSchema.index({ text: 'text' }, { name: 'text_search' });

module.exports = mongoose.model('Question', questionSchema);
