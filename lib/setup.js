/* First-start setup: validators, indexes, default types + questions (with translations), admin account */
const { applyValidators } = require('./validators');
const { TYPES, DEFAULT_QUESTIONS } = require('../public/js/data.js');
const User = require('../models/User');
const PersonalityType = require('../models/PersonalityType');
const Question = require('../models/Question');
const Result = require('../models/Result');
const crypto = require('crypto');
const { hashPassword, checkPassword, IS_PROD, WEAK_ADMIN, isWeakAdminPassword } = require('./auth');

const typeDocs = () => Object.entries(TYPES).map(([code, t]) => ({
  code, group: t.group, icon: t.icon, tagline: t.tag, description: t.desc, strengths: t.str, growth: t.grow,
  trait: t.trait || null, pole: t.pole || null, emerging: !!t.emerging, tr: t.tr || {},
}));

/* The admin password is never a built-in default.
   Live: ADMIN_PASSWORD must be strong (10+ chars, not a known weak one) or no admin is created.
   Local: if it is missing, a random password is made and printed once in the terminal. */
function adminPassword() {
  const p = process.env.ADMIN_PASSWORD || '';
  const weak = isWeakAdminPassword(p);
  if (IS_PROD && weak) {
    console.error('❌ ADMIN_PASSWORD is missing or weak (need 10+ characters). No admin account was created.');
    return null;
  }
  if (!p) {
    const made = crypto.randomBytes(9).toString('base64url');
    console.warn(`⚠️  ADMIN_PASSWORD is not set — admin password for this database: ${made}  (save it now)`);
    return made;
  }
  if (weak) console.warn('⚠️  ADMIN_PASSWORD is weak. Fine on your own computer, but use a strong one before going live.');
  return p;
}

/* Admin accounts made by older versions may still use admin123 (or another weak password).
   If ADMIN_PASSWORD in .env is strong, those admins get it automatically.
   If not: a warning is printed, and when live the login route refuses that weak password (routes/auth.js). */
async function fixWeakAdmins() {
  const admins = await User.find({ role: 'admin' }, { email: 1, passwordHash: 1 });
  const envPw = process.env.ADMIN_PASSWORD || '';
  for (const a of admins) {
    let weak = false;
    for (const w of WEAK_ADMIN) if (await checkPassword(w, a.passwordHash)) { weak = true; break; }
    if (!weak) continue;
    if (!isWeakAdminPassword(envPw)) {
      a.passwordHash = await hashPassword(envPw);
      await a.save();
      console.log(`   Admin ${a.email} had a weak password — replaced with ADMIN_PASSWORD from .env`);
    } else {
      console.warn(`⚠️  Admin ${a.email} still uses a weak password (like admin123). Set a strong ADMIN_PASSWORD (10+ characters) in .env and restart${IS_PROD ? ' — until then this admin cannot log in.' : '.'}`);
    }
  }
}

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
  await fixWeakAdmins();
  const email = (process.env.ADMIN_EMAIL || 'admin@mindmirror.com').toLowerCase();
  if (!(await User.exists({ role: 'admin' }))) {
    const password = adminPassword();
    if (password) {
      await User.create({ name: 'Admin', email, passwordHash: await hashPassword(password), passwordSet: true, role: 'admin' });
      console.log(`   Created admin account: ${email}`);
    }
  }
}

module.exports = { setupDatabase, typeDocs };
