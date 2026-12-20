/* =========================================================
   Database-level validation ($jsonSchema).
   The server applies these when it starts, so MongoDB itself rejects
   invalid documents — even ones inserted from mongosh or Compass.
   The same rules are in db/01_setup.js for running by hand.
   ========================================================= */
const { SCALES, TRAITS, TYPES } = require('../public/js/data.js');
const MAIN = Object.keys(TYPES).filter((k) => TYPES[k].group === 'main');
const STYLES = Object.keys(TYPES).filter((k) => TYPES[k].group === 'style');

const num0to100 = { bsonType: 'number', minimum: 0, maximum: 100 };

const validators = {
  users: { $jsonSchema: {
    bsonType: 'object',
    required: ['name', 'email', 'passwordHash', 'role', 'createdAt'],
    properties: {
      name: { bsonType: 'string', minLength: 2, maxLength: 60 },
      email: { bsonType: 'string', pattern: '^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$' },
      passwordHash: { bsonType: 'string', minLength: 20 },
      googleId: { bsonType: ['string', 'null'] },
      passwordSet: { bsonType: 'bool' },
      resetPasswordToken: { bsonType: ['string', 'null'], minLength: 64, maxLength: 64 },   // sha256 hex, never the raw token
      resetPasswordExpires: { bsonType: ['date', 'null'] },
      role: { enum: ['user', 'admin'] },
      createdAt: { bsonType: 'date' },
    },
  } },

  personality_types: { $jsonSchema: {
    bsonType: 'object',
    required: ['code', 'group', 'icon', 'tagline', 'description', 'strengths', 'growth'],
    properties: {
      code: { bsonType: 'string', minLength: 2 },
      group: { enum: ['main', 'style'] },
      tr: { bsonType: 'object' },
      description: { bsonType: 'string', minLength: 10 },
      strengths: { bsonType: 'array', minItems: 1, items: { bsonType: 'string' } },
      growth: { bsonType: 'array', minItems: 1, items: { bsonType: 'string' } },
    },
  } },

  questions: { $jsonSchema: {
    bsonType: 'object',
    required: ['code', 'trait', 'pool', 'text', 'kind', 'reverse', 'options', 'order', 'active'],
    properties: {
      code: { bsonType: 'string', pattern: '^Q[0-9]{2,3}$' },
      trait: { enum: Object.keys(SCALES) },
      pool: { enum: ['core', 'rotating'] },
      tr: { bsonType: 'object' },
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
        bsonType: 'array', minItems: 20, maxItems: 100,
        items: { bsonType: 'object', required: ['questionId', 'choice', 'score'], properties: {
          questionId: { bsonType: 'objectId' }, choice: { bsonType: 'number', minimum: 0, maximum: 4 }, score: num0to100 } },
      },
      traitScores: {
        bsonType: 'object', required: Object.keys(TRAITS),
        properties: Object.fromEntries(Object.keys(SCALES).map((k) => [k, num0to100])),
      },
      mainType: { enum: MAIN },
      styleType: { enum: [...STYLES, null] },
      lang: { enum: ['en', 'gb', 'es', 'it'] },
      match: num0to100,
      aiInsight: { bsonType: ['string', 'null'] },
      aiSource: { enum: ['gemini', 'rules'] },
      completedAt: { bsonType: 'date' },
    },
  } },
};

/* Create each collection with its validator, or update the validator if it already exists */
async function applyValidators(db) {
  const existing = (await db.listCollections({}, { nameOnly: true }).toArray()).map((c) => c.name);
  for (const [name, validator] of Object.entries(validators)) {
    if (existing.includes(name)) await db.command({ collMod: name, validator, validationLevel: 'strict', validationAction: 'error' });
    else {
      try { await db.createCollection(name, { validator, validationLevel: 'strict', validationAction: 'error' }); }
      catch (e) { if (e.code !== 48) throw e; await db.command({ collMod: name, validator, validationLevel: 'strict', validationAction: 'error' }); }   // 48 = already exists
    }
  }
}

module.exports = { validators, applyValidators };
