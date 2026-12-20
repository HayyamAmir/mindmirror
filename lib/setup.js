/* First-start setup: validators, indexes, default types + questions, admin account */
const { applyValidators } = require('./validators');
const { TYPES, DEFAULT_QUESTIONS } = require('../public/js/data.js');
const User = require('../models/User');
const PersonalityType = require('../models/PersonalityType');
const Question = require('../models/Question');
const Result = require('../models/Result');
const { hashPassword } = require('./auth');

async function setupDatabase(db) {
  await applyValidators(db);                                                // $jsonSchema on all 4 collections
  await Promise.all([User.syncIndexes(), PersonalityType.syncIndexes(), Question.syncIndexes(), Result.syncIndexes()]);

  if (!(await PersonalityType.countDocuments())) {
    await PersonalityType.insertMany(Object.entries(TYPES).map(([code, t]) => ({
      code, group: t.group, icon: t.icon, tagline: t.tag, description: t.desc, strengths: t.str, growth: t.grow,
      trait: t.trait || null, pole: t.pole || null, emerging: !!t.emerging,
    })));
    console.log('   Added 19 personality types');
  }
  if (!(await Question.countDocuments())) {
    await Question.insertMany(DEFAULT_QUESTIONS);
    console.log(`   Added ${DEFAULT_QUESTIONS.length} questions`);
  }
  const email = (process.env.ADMIN_EMAIL || 'admin@mindmirror.com').toLowerCase();
  if (!(await User.exists({ role: 'admin' }))) {
    await User.create({ name: 'Admin', email, passwordHash: await hashPassword(process.env.ADMIN_PASSWORD || 'admin123'), role: 'admin' });
    console.log(`   Created admin account: ${email}`);
  }
}

module.exports = { setupDatabase };
