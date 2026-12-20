/* First-start setup: validators, indexes, default types + questions (with translations), admin account */
const { applyValidators } = require('./validators');
const { TYPES, DEFAULT_QUESTIONS } = require('../public/js/data.js');
const User = require('../models/User');
const PersonalityType = require('../models/PersonalityType');
const Question = require('../models/Question');
const Result = require('../models/Result');
const { hashPassword } = require('./auth');

const typeDocs = () => Object.entries(TYPES).map(([code, t]) => ({
  code, group: t.group, icon: t.icon, tagline: t.tag, description: t.desc, strengths: t.str, growth: t.grow,
  trait: t.trait || null, pole: t.pole || null, emerging: !!t.emerging, tr: t.tr || {},
}));

async function setupDatabase(db) {
  // An older version of the project used other types / questions (no "pool" field, Urdu/Hindi). Replace them once.
  const old = await Question.exists({ pool: { $exists: false } }) || await PersonalityType.exists({ group: 'intro' });
  if (old) {
    await Promise.all([Question.deleteMany({}), PersonalityType.deleteMany({}), Result.deleteMany({})]);
    console.log('   Old question bank found — replaced with the new one (old results removed)');
  }
  await applyValidators(db);                                                // $jsonSchema on all 4 collections
  await Promise.all([User.syncIndexes(), PersonalityType.syncIndexes(), Question.syncIndexes(), Result.syncIndexes()]);

  // Types always follow data.js (so text and translation fixes reach the database)
  await PersonalityType.bulkWrite(typeDocs().map((d) => ({ replaceOne: { filter: { code: d.code }, replacement: d, upsert: true } })));
  if (!(await Question.countDocuments())) {
    await Question.insertMany(DEFAULT_QUESTIONS);
    console.log(`   Added ${DEFAULT_QUESTIONS.length} questions (10 core + ${DEFAULT_QUESTIONS.length - 10} rotating)`);
  }
  const email = (process.env.ADMIN_EMAIL || 'admin@mindmirror.com').toLowerCase();
  if (!(await User.exists({ role: 'admin' }))) {
    await User.create({ name: 'Admin', email, passwordHash: await hashPassword(process.env.ADMIN_PASSWORD || 'admin123'), role: 'admin' });
    console.log(`   Created admin account: ${email}`);
  }
}

module.exports = { setupDatabase, typeDocs };
