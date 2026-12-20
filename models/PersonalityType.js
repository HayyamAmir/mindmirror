/* personality_types collection — the 19 types (strengths and growth are EMBEDDED arrays) */
const mongoose = require('mongoose');

const typeSchema = new mongoose.Schema({
  code: { type: String, required: true, trim: true },                    // e.g. "Introvert", "Thinking Introvert", "Leader"
  group: { type: String, enum: ['main', 'intro', 'style'], required: true },
  icon: { type: String, required: true },
  tagline: { type: String, required: true },
  description: { type: String, required: true, minlength: 10 },
  strengths: { type: [String], validate: [(a) => a.length >= 1, 'At least one strength'] },
  growth: { type: [String], validate: [(a) => a.length >= 1, 'At least one growth area'] },
  trait: { type: String, default: null },                                // styles only: which trait decides it
  pole: { type: String, enum: ['hi', 'lo', null], default: null },
  emerging: { type: Boolean, default: false },                           // true for Otrovert (new idea)
}, { collection: 'personality_types', versionKey: false });

typeSchema.index({ code: 1 }, { unique: true, name: 'code_unique' });

module.exports = mongoose.model('PersonalityType', typeSchema);
