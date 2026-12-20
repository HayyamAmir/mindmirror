/* personality_types collection — 5 main types + 10 styles.
   strengths / growth are EMBEDDED arrays; translations (en-GB, es, it) are EMBEDDED in "tr". */
const mongoose = require('mongoose');

const typeSchema = new mongoose.Schema({
  code: { type: String, required: true, trim: true },                    // e.g. "Introvert", "Thinker"
  group: { type: String, enum: ['main', 'style'], required: true },
  icon: { type: String, required: true },                                // icon name from public/js/icons.js
  tagline: { type: String, required: true },
  description: { type: String, required: true, minlength: 10 },
  strengths: { type: [String], validate: [(a) => a.length >= 1, 'At least one strength'] },
  growth: { type: [String], validate: [(a) => a.length >= 1, 'At least one growth area'] },
  trait: { type: String, default: null },                                // styles only: which trait decides it
  pole: { type: String, enum: ['hi', 'lo', null], default: null },
  emerging: { type: Boolean, default: false },                           // true for Otrovert (new idea)
  tr: { type: Object, default: {} },                                     // { gb: {...}, es: {...}, it: {...} }
}, { collection: 'personality_types', versionKey: false, minimize: false });

typeSchema.index({ code: 1 }, { unique: true, name: 'code_unique' });
typeSchema.index({ group: 1 }, { name: 'group_idx' });

module.exports = mongoose.model('PersonalityType', typeSchema);
