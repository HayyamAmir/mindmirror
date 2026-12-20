/* =========================================================
   Database-level validation ($jsonSchema).
   The server applies these when it starts, so MongoDB itself rejects
   invalid documents — even ones inserted from mongosh or Compass.
   The same rules are in db/01_setup.js for running by hand.
   ========================================================= */
const { SCALES, TRAITS } = require('../public/js/data.js');

const num0to100 = { bsonType: 'number', minimum: 0, maximum: 100 };

const validators = {
  users: { $jsonSchema: {
    bsonType: 'object',
    required: ['name', 'email', 'passwordHash', 'role', 'createdAt'],
    properties: {
      name: { bsonType: 'string', minLength: 2, maxLength: 60 },
      email: { bsonType: 'string', pattern: '^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$' },
      passwordHash: { bsonType: 'string', minLength: 20 },
      role: { enum: ['user', 'admin'] },
      createdAt: { bsonType: 'date' },
    },
  } },

  personality_types: { $jsonSchema: {
    bsonType: 'object',
    required: ['code', 'group', 'icon', 'tagline', 'description', 'strengths', 'growth'],
    properties: {
      code: { bsonType: 'string', minLength: 2 },
      group: { enum: ['main', 'intro', 'style'] },
      description: { bsonType: 'string', minLength: 10 },
      strengths: { bsonType: 'array', minItems: 1, items: { bsonType: 'string' } },
      growth: { bsonType: 'array', minItems: 1, items: { bsonType: 'string' } },
    },
  } },

  questions: { $jsonSchema: {
    bsonType: 'object',
    required: ['code', 'trait', 'text', 'kind', 'reverse', 'options', 'order', 'active'],
    properties: {
      code: { bsonType: 'string', pattern: '^Q[0-9]{2,3}$' },
      trait: { enum: Object.keys(SCALES) },
      text: { bsonType: 'string', minLength: 10 },
      kind: { enum: ['likert', 'mcq'] },
      reverse: { bsonType: 'bool' },
      order: { bsonType: 'number', minimum: 1 },
      active: { bsonType: 'bool' },
      options: {
        bsonType: 'array', minItems: 2, maxItems: 5,
        items: { bsonType: 'object', required: ['label', 'score'], properties: { label: { bsonType: 'string', minLength: 1 }, score: num0to100 } },
      },
    },
  } },

  results: { $jsonSchema: {
    bsonType: 'object',
    required: ['userId', 'attemptNo', 'answers', 'traitScores', 'mainType', 'match', 'completedAt'],
    properties: {
      userId: { bsonType: 'objectId' },
      attemptNo: { bsonType: 'number', minimum: 1 },
      answers: {
        bsonType: 'array', minItems: 24, maxItems: 100,
        items: { bsonType: 'object', required: ['questionId', 'choice', 'score'], properties: {
          questionId: { bsonType: 'objectId' }, choice: { bsonType: 'number', minimum: 0, maximum: 4 }, score: num0to100 } },
      },
      traitScores: {
        bsonType: 'object', required: Object.keys(TRAITS),
        properties: Object.fromEntries(Object.keys(SCALES).map((k) => [k, num0to100])),
      },
      mainType: { enum: ['Introvert', 'Extrovert', 'Ambivert', 'Omnivert', 'Otrovert'] },
      introvertKind: { enum: ['Social Introvert', 'Thinking Introvert', 'Anxious Introvert', 'Restrained Introvert', null] },
      styleType: { enum: ['Thinker', 'Empath', 'Planner', 'Free Spirit', 'Creator', 'Realist', 'Anchor', 'Sensitive Soul', 'Leader', 'Supporter', null] },
      match: num0to100,
      aiInsight: { bsonType: ['string', 'null'] },
      completedAt: { bsonType: 'date' },
    },
  } },
};

/* Create each collection with its validator, or update the validator if it already exists */
async function applyValidators(db) {
  const existing = (await db.listCollections({}, { nameOnly: true }).toArray()).map((c) => c.name);
  for (const [name, validator] of Object.entries(validators)) {
    if (existing.includes(name)) await db.command({ collMod: name, validator, validationLevel: 'strict', validationAction: 'error' });
    else await db.createCollection(name, { validator, validationLevel: 'strict', validationAction: 'error' });
  }
}

module.exports = { validators, applyValidators };
