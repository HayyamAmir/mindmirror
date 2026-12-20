/* =========================================================
   MindMirror — 04_queries.js  (mongosh)  Advanced queries AQ-1 … AQ-10
   Run:  mongosh "mongodb://127.0.0.1:27017" db/04_queries.js
   ========================================================= */
const mm = db.getSiblingDB('mindmirror_db');
const show = (title, cursorOrDoc) => { print('\n--- ' + title + ' ---'); printjson(cursorOrDoc && cursorOrDoc.toArray ? cursorOrDoc.toArray() : cursorOrDoc); };
const anyUser = mm.results.findOne({}, { userId: 1 });
const uid = anyUser ? anyUser.userId : null;

show('AQ-1 Questions of one trait, in test order (filter + sort + projection)',
  mm.questions.find({ trait: 'social', active: true }, { _id: 0, code: 1, text: 1 }).sort({ order: 1 }));

show('AQ-2 How many Ambiverts or Omniverts ($in)',
  mm.results.countDocuments({ mainType: { $in: ['Ambivert', 'Omnivert'] } }));

show('AQ-3 Strong leaders in the last 30 days (range on embedded field + date) — first 3',
  mm.results.find({ 'traitScores.lead': { $gte: 70 }, completedAt: { $gte: new Date(Date.now() - 30 * 864e5) } },
    { _id: 0, mainType: 1, styleType: 1, 'traitScores.lead': 1 }).limit(3));

show('AQ-4 Results where Q01 was answered "Strongly agree" ($elemMatch on embedded array)',
  mm.results.countDocuments({ answers: { $elemMatch: { code: 'Q01', choice: 4 } } }));

show('AQ-5 Keyword search on question text ($text + textScore)',
  mm.questions.find({ $text: { $search: 'people alone' } }, { _id: 0, code: 1, text: 1, score: { $meta: 'textScore' } }).sort({ score: { $meta: 'textScore' } }));

show('AQ-6 Types whose name starts with "s" ($regex, case-insensitive)',
  mm.personality_types.find({ code: { $regex: '^s', $options: 'i' } }, { _id: 0, code: 1, group: 1 }));

if (uid) show('AQ-7 Page 2 of one user\'s history, 5 per page (sort + skip + limit)',
  mm.results.find({ userId: uid }, { _id: 0, attemptNo: 1, mainType: 1, completedAt: 1 }).sort({ completedAt: -1 }).skip(5).limit(5));

show('AQ-8 Latest result with the user name and type description ($lookup join)',
  mm.results.aggregate([
    { $sort: { completedAt: -1 } }, { $limit: 1 },
    { $lookup: { from: 'users', localField: 'userId', foreignField: '_id', as: 'user' } },
    { $lookup: { from: 'personality_types', localField: 'mainType', foreignField: 'code', as: 'type' } },
    { $project: { _id: 0, user: { $first: '$user.name' }, mainType: 1, introvertKind: 1, match: 1, description: { $first: '$type.description' } } },
  ]));

show('AQ-9 Introverts with no clear kind (null check)',
  mm.results.countDocuments({ mainType: 'Introvert', introvertKind: null }));

show('AQ-10 Socially energetic leaders ($expr comparing two embedded fields)',
  mm.results.countDocuments({ $expr: { $and: [{ $gte: ['$traitScores.social', 65] }, { $gte: ['$traitScores.lead', 65] }] } }));
print('\nDone.');
