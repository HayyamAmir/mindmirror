/* =========================================================
   MindMirror — 03_crud.js  (mongosh)
   Create, Read, Update and Delete on every collection.
   Run:  mongosh "mongodb://127.0.0.1:27017" db/03_crud.js
   ========================================================= */
const mm = db.getSiblingDB('mindmirror_db');
const show = (title, x) => { print('\n--- ' + title + ' ---'); printjson(x); };

// clean up leftovers from an earlier run
mm.users.deleteMany({ email: 'crud.test@example.com' }); mm.questions.deleteMany({ code: 'Q90' });

// ---------- CREATE ----------
const u = mm.users.insertOne({ name: 'CRUD Test User', email: 'crud.test@example.com',
  passwordHash: '$2a$10$abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOP', role: 'user', createdAt: new Date() });
show('Create user', u);

const q = mm.questions.insertOne({ code: 'Q90', trait: 'lead', pool: 'rotating', text: 'People often come to me for advice on group decisions.',
  kind: 'likert', reverse: false, order: 90, active: false,
  options: [{ label: 'Strongly disagree', score: 0 }, { label: 'Disagree', score: 25 }, { label: 'Neutral', score: 50 },
            { label: 'Agree', score: 75 }, { label: 'Strongly agree', score: 100 }] });
show('Create question Q90', q);

// ---------- READ ----------
show('Read: active questions in test order (first 3)', mm.questions.find({ active: true }, { _id: 0, code: 1, text: 1 }).sort({ order: 1 }).limit(3).toArray());
show('Read: one personality type', mm.personality_types.findOne({ code: 'Ambivert' }, { _id: 0, code: 1, description: 1, strengths: 1 }));
show('Read: user by email', mm.users.findOne({ email: 'crud.test@example.com' }, { passwordHash: 0 }));

// ---------- UPDATE ----------
show('Update: question text', mm.questions.updateOne({ code: 'Q90' }, { $set: { text: 'Friends often ask me to decide for the group.' } }));
show('Update: user name', mm.users.updateOne({ email: 'crud.test@example.com' }, { $set: { name: 'CRUD User (renamed)' } }));
show('Update: add a strength (embedded array)', mm.personality_types.updateOne({ code: 'Leader' }, { $addToSet: { strengths: 'Inspiring' } }));

// ---------- DELETE ----------
show('Delete: question Q90', mm.questions.deleteOne({ code: 'Q90' }));
show('Delete: user and all their results', { results: mm.results.deleteMany({ userId: u.insertedId }).deletedCount, users: mm.users.deleteOne({ _id: u.insertedId }).deletedCount });
mm.personality_types.updateOne({ code: 'Leader' }, { $pull: { strengths: 'Inspiring' } });   // undo the demo change
print('\nDone.');
