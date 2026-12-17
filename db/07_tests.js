/* =========================================================
   MindMirror — 07_tests.js  (mongosh)  Test cases TC-01 … TC-12
   Duplicates, missing fields, invalid data and incomplete records.
   (TC-13 and TC-14 are the speed tests in 06_performance.js and AQ-5.)
   Run:  mongosh "mongodb://127.0.0.1:27017" db/07_tests.js
   ========================================================= */
const mm = db.getSiblingDB('mindmirror_db');
const HASH = '$2a$10$abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOP';
const LIKERT = [{ label: 'Strongly disagree', score: 0 }, { label: 'Disagree', score: 25 }, { label: 'Neutral', score: 50 }, { label: 'Agree', score: 75 }, { label: 'Strongly agree', score: 100 }];
const scores = { social: 50, decision: 50, life: 50, imag: 50, emotion: 50, lead: 50 };
const answers = (n) => Array.from({ length: n }, () => ({ questionId: new ObjectId(), code: 'Q01', choice: 2, score: 50 }));
const results = [];

function expectReject(id, title, fn) {
  try { fn(); results.push([id, title, 'Inserted', 'FAIL']); }
  catch (e) { results.push([id, title, 'Rejected: ' + (e.code === 11000 ? 'E11000 duplicate key' : e.code === 121 ? 'Document failed validation' : e.message.split('\n')[0]), 'PASS']); }
}

// clean old test data
mm.users.deleteMany({ email: /@tests\.mindmirror$/ }); mm.questions.deleteMany({ code: { $in: ['Q91', 'Q92', 'Q93'] } });
const testUser = new ObjectId();

// TC-01 valid data
try {
  mm.users.insertOne({ _id: testUser, name: 'Test User', email: 'valid@tests.mindmirror', passwordHash: HASH, role: 'user', createdAt: new Date() });
  mm.questions.insertOne({ code: 'Q91', trait: 'lead', pool: 'rotating', text: 'A valid test question for TC-01.', kind: 'likert', reverse: false, options: LIKERT, order: 91, active: false });
  mm.results.insertOne({ userId: testUser, attemptNo: 1, answers: answers(20), traitScores: scores, mainType: 'Ambivert', styleType: null, match: 90, aiInsight: null, completedAt: new Date() });
  results.push(['TC-01', 'Valid user, question and result', 'Inserted', 'PASS']);
} catch (e) { results.push(['TC-01', 'Valid user, question and result', 'Rejected: ' + e.message.split('\n')[0], 'FAIL']); }

expectReject('TC-02', 'Duplicate email', () => mm.users.insertOne({ name: 'Copy', email: 'valid@tests.mindmirror', passwordHash: HASH, role: 'user', createdAt: new Date() }));
expectReject('TC-03', 'Duplicate question code (Q91)', () => mm.questions.insertOne({ code: 'Q91', trait: 'lead', pool: 'rotating', text: 'Same code as another question.', kind: 'likert', reverse: false, options: LIKERT, order: 92, active: false }));
expectReject('TC-04', 'Same attempt submitted twice', () => mm.results.insertOne({ userId: testUser, attemptNo: 1, answers: answers(20), traitScores: scores, mainType: 'Ambivert', match: 90, completedAt: new Date() }));
expectReject('TC-06', 'User without email', () => mm.users.insertOne({ name: 'No Email', passwordHash: HASH, role: 'user', createdAt: new Date() }));
expectReject('TC-07', 'Result without userId', () => mm.results.insertOne({ attemptNo: 1, answers: answers(20), traitScores: scores, mainType: 'Ambivert', match: 90, completedAt: new Date() }));
expectReject('TC-08', 'Result without traitScores.lead', () => mm.results.insertOne({ userId: new ObjectId(), attemptNo: 1, answers: answers(20), traitScores: { social: 50, decision: 50, life: 50, imag: 50, emotion: 50 }, mainType: 'Ambivert', match: 90, completedAt: new Date() }));
expectReject('TC-09', 'Question with trait "happy"', () => mm.questions.insertOne({ code: 'Q92', trait: 'happy', pool: 'rotating', text: 'This trait does not exist at all.', kind: 'likert', reverse: false, options: LIKERT, order: 92, active: false }));
expectReject('TC-10', 'Option score 150', () => mm.questions.insertOne({ code: 'Q93', trait: 'lead', pool: 'rotating', text: 'Option score is out of range here.', kind: 'mcq', reverse: false, options: [{ label: 'Yes', score: 150 }, { label: 'No', score: 0 }], order: 93, active: false }));
expectReject('TC-11', 'Email "abc" (wrong format)', () => mm.users.insertOne({ name: 'Bad Email', email: 'abc', passwordHash: HASH, role: 'user', createdAt: new Date() }));
expectReject('TC-12', 'Result with only 12 answers', () => mm.results.insertOne({ userId: new ObjectId(), attemptNo: 1, answers: answers(12), traitScores: scores, mainType: 'Ambivert', match: 90, completedAt: new Date() }));
results.push(['TC-05', 'Two answers to the same question', 'Checked by the server API (returns 400 "Each question can be answered only once")', 'API']);

print('\nID     Test                                      Result');
results.sort().forEach(([id, t, r, s]) => print(`${id}  ${t.padEnd(42)} ${s.padEnd(5)} ${r}`));

// remove test data
mm.results.deleteMany({ userId: testUser }); mm.users.deleteMany({ email: /@tests\.mindmirror$/ }); mm.questions.deleteMany({ code: { $in: ['Q91', 'Q92', 'Q93'] } });
print('\nTest data removed.');
