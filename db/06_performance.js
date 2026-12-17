/* =========================================================
   MindMirror — 06_performance.js  (mongosh)
   Compares query speed WITHOUT and WITH indexes using explain("executionStats").
   First add sample data:  node db/02_seed.js
   Run:  mongosh "mongodb://127.0.0.1:27017" db/06_performance.js
   ========================================================= */
const mm = db.getSiblingDB('mindmirror_db');
const total = mm.results.countDocuments();
print(`results collection has ${total} documents`);
if (total < 1000) print('⚠️  Few documents — run "node db/02_seed.js" first for a meaningful comparison.');

const sample = mm.users.findOne({ email: /@seed\.mindmirror$/ }) || mm.users.findOne({ role: 'user' });
const uid = sample ? sample._id : new ObjectId();
const email = sample ? sample.email : 'nobody@example.com';

const tests = [
  { name: 'PQ-1 user history', coll: 'results', run: (c) => c.find({ userId: uid }).sort({ completedAt: -1 }) },
  { name: 'PQ-2 latest Ambiverts', coll: 'results', run: (c) => c.find({ mainType: 'Ambivert' }).sort({ completedAt: -1 }).limit(20) },
  { name: 'PQ-3 login lookup', coll: 'users', run: (c) => c.find({ email }) },
];

function stats(t) {
  const e = t.run(mm[t.coll]).explain('executionStats');
  const plan = JSON.stringify(e.queryPlanner.winningPlan);
  return { stage: plan.includes('IXSCAN') ? 'IXSCAN' : 'COLLSCAN', examined: e.executionStats.totalDocsExamined, returned: e.executionStats.nReturned, ms: e.executionStats.executionTimeMillis };
}
const line = (name, mode, s) => print(`${name.padEnd(24)} ${mode.padEnd(8)} ${s.stage.padEnd(9)} examined ${String(s.examined).padStart(7)}   returned ${String(s.returned).padStart(4)}   ${s.ms} ms`);

// 1) WITHOUT indexes: hide them (they stay on disk but the planner cannot use them)
const toHide = [['results', 'user_history'], ['results', 'type_date'], ['results', 'user_attempt_unique'], ['users', 'email_unique']];
toHide.forEach(([c, i]) => mm.runCommand({ collMod: c, index: { name: i, hidden: true } }));
print('\n--- WITHOUT indexes ---');
const before = tests.map((t) => { const s = stats(t); line(t.name, 'without', s); return s; });

// 2) WITH indexes
toHide.forEach(([c, i]) => mm.runCommand({ collMod: c, index: { name: i, hidden: false } }));
print('\n--- WITH indexes ---');
const after = tests.map((t) => { const s = stats(t); line(t.name, 'with', s); return s; });

print('\n--- Summary (copy these numbers into the report table) ---');
tests.forEach((t, i) => print(`${t.name}: ${before[i].stage} → ${after[i].stage}, docs examined ${before[i].examined} → ${after[i].examined}, time ${before[i].ms} ms → ${after[i].ms} ms`));
