/* =========================================================
   MindMirror — 05_reports.js  (mongosh)  Aggregation reports R1 … R7
   The Statistics page runs the same pipelines through the server.
   Run:  mongosh "mongodb://127.0.0.1:27017" db/05_reports.js
   ========================================================= */
const mm = db.getSiblingDB('mindmirror_db');
const report = (title, pipeline) => { print('\n=== ' + title + ' ==='); mm.results.aggregate(pipeline).forEach((d) => printjson(d)); };

report('R1 Main type distribution (with %)', [
  { $group: { _id: '$mainType', count: { $sum: 1 } } },
  { $group: { _id: null, total: { $sum: '$count' }, types: { $push: { type: '$_id', count: '$count' } } } },
  { $unwind: '$types' },
  { $project: { _id: 0, type: '$types.type', count: '$types.count',
      percent: { $round: [{ $multiply: [{ $divide: ['$types.count', '$total'] }, 100] }, 1] } } },
  { $sort: { count: -1 } },
]);

report('R2 Average trait scores', [
  { $group: { _id: null, tests: { $sum: 1 },
      social: { $avg: '$traitScores.social' }, decision: { $avg: '$traitScores.decision' }, life: { $avg: '$traitScores.life' },
      imag: { $avg: '$traitScores.imag' }, emotion: { $avg: '$traitScores.emotion' }, lead: { $avg: '$traitScores.lead' } } },
  { $project: { _id: 0, tests: 1, social: { $round: ['$social', 1] }, decision: { $round: ['$decision', 1] }, life: { $round: ['$life', 1] },
      imag: { $round: ['$imag', 1] }, emotion: { $round: ['$emotion', 1] }, lead: { $round: ['$lead', 1] } } },
]);

report('R3 Style distribution', [
  { $group: { _id: { $ifNull: ['$styleType', 'Balanced'] }, count: { $sum: 1 } } }, { $sort: { count: -1 } },
]);

report('R4 Tests per day (last 14 days)', [
  { $match: { completedAt: { $gte: new Date(Date.now() - 14 * 864e5) } } },
  { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$completedAt' } }, tests: { $sum: 1 } } },
  { $sort: { _id: 1 } },
]);

report('R5 Top 5 type + style combinations', [
  { $group: { _id: { main: '$mainType', style: { $ifNull: ['$styleType', 'Balanced'] } }, count: { $sum: 1 } } },
  { $sort: { count: -1 } }, { $limit: 5 },
]);

report('R6 Answer distribution per question (first 5 questions)', [
  { $unwind: '$answers' },
  { $group: { _id: { q: '$answers.questionId', choice: '$answers.choice' }, count: { $sum: 1 } } },
  { $group: { _id: '$_id.q', choices: { $push: { choice: '$_id.choice', count: '$count' } } } },
  { $lookup: { from: 'questions', localField: '_id', foreignField: '_id', as: 'q' } },
  { $unwind: '$q' },
  { $project: { _id: 0, code: '$q.code', text: '$q.text', choices: { $sortArray: { input: '$choices', sortBy: { choice: 1 } } } } },
  { $sort: { code: 1 } }, { $limit: 5 },
]);

report('R7 Kinds of introvert', [
  { $match: { mainType: 'Introvert' } },
  { $group: { _id: { $ifNull: ['$introvertKind', 'Mix (no clear kind)'] }, count: { $sum: 1 } } },
  { $sort: { count: -1 } },
]);

print('\n=== User report (tests taken, first and latest type) — top 5 ===');
mm.results.aggregate([
  { $sort: { completedAt: 1 } },
  { $group: { _id: '$userId', tests: { $sum: 1 }, firstType: { $first: '$mainType' }, latestType: { $last: '$mainType' } } },
  { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } },
  { $project: { _id: 0, name: { $first: '$user.name' }, tests: 1, firstType: 1, latestType: 1, typeChanged: { $ne: ['$firstType', '$latestType'] } } },
  { $sort: { tests: -1 } }, { $limit: 5 },
], { allowDiskUse: true }).forEach((d) => printjson(d));
print('\nDone.');
