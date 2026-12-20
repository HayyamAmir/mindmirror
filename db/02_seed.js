/* =========================================================
   MindMirror — 02_seed.js  (run with Node, not mongosh)
   Adds sample users and results for reports and the explain() speed test.

   Run:    node db/02_seed.js            → 5,000 users × 10 tests = 50,000 results
           node db/02_seed.js 500        → 500 users × 10 = 5,000 results (faster)
           node db/02_seed.js --clear    → remove all sample data again
   Sample users have emails ending with @seed.mindmirror
   (Start the server once first, so the questions exist.)
   ========================================================= */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Question = require('../models/Question');
const Result = require('../models/Result');
const { scoreAnswers, judge, ruleInsight, pickTest } = require('../public/js/scoring.js');
const { SCALES } = require('../public/js/data.js');

const URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mindmirror_db';
const DOMAIN = '@seed.mindmirror';

async function main() {
  await mongoose.connect(URI);
  console.log('Connected to', mongoose.connection.name);

  if (process.argv.includes('--clear')) {
    const ids = await User.find({ email: { $regex: DOMAIN.replace('.', '\\.') + '$' } }).distinct('_id');
    const r = await Result.deleteMany({ userId: { $in: ids } });
    const u = await User.deleteMany({ _id: { $in: ids } });
    console.log(`Removed ${u.deletedCount} sample users and ${r.deletedCount} results.`);
    return mongoose.disconnect();
  }

  const USERS = parseInt(process.argv[2], 10) || 5000, PER_USER = 10;
  const questions = await Question.find({ active: true }).sort({ order: 1 }).lean();
  if (!questions.length) throw new Error('No questions found. Start the server once ("npm start") so it adds the questions.');

  let seed = 42; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const HASH = require('bcryptjs').hashSync('sample123', 10);           // all sample users share the password sample123
  const start = Date.now() - 30 * 864e5;

  for (let u0 = 0; u0 < USERS; u0 += 500) {
    const users = await User.insertMany(Array.from({ length: Math.min(500, USERS - u0) }, (_, i) => ({
      name: 'Sample User ' + (u0 + i + 1), email: `user${u0 + i + 1}${DOMAIN}`, passwordHash: HASH, role: 'user', createdAt: new Date(start),
    })));
    const results = [];
    for (const user of users) {
      const bias = {}; Object.keys(SCALES).forEach((k) => (bias[k] = rnd()));
      for (let a = 1; a <= PER_USER; a++) {
        const qs = pickTest(questions, rnd);                            // 10 core + 10 random, like a real test
        const choices = qs.map((q) => {
          const n = q.options.length;
          let k = Math.round((bias[q.trait] * 0.75 + rnd() * 0.25) * (n - 1));
          if (q.reverse) k = n - 1 - k;
          return Math.max(0, Math.min(n - 1, k));
        });
        const sc = scoreAnswers(qs, choices), j = judge(sc);
        results.push({
          userId: user._id, attemptNo: a,
          answers: qs.map((q, i) => ({ questionId: q._id, code: q.code, choice: choices[i], score: q.options[choices[i]].score })),
          traitScores: sc.s, mainType: j.main, styleType: j.style, match: j.match, lang: 'en',
          aiInsight: ruleInsight({ ...j, s: sc.s }, 'en'), aiSource: 'rules',
          completedAt: new Date(start + rnd() * 30 * 864e5),
        });
      }
    }
    await Result.insertMany(results, { ordered: false });
    process.stdout.write(`\rInserted ${Math.min(u0 + 500, USERS)} users, ${Math.min(u0 + 500, USERS) * PER_USER} results...`);
  }
  console.log('\nDone. Now try db/06_performance.js in mongosh.');
  await mongoose.disconnect();
}

main().catch((e) => { console.error('Seed failed:', e.message); process.exit(1); });
