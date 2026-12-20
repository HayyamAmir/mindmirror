/* =========================================================
   MindMirror — 01_setup.js  (run with mongosh)
   Creates the 4 collections with $jsonSchema validation and all indexes.
   The Node server does the same automatically when it starts.

   Run:  mongosh "mongodb://127.0.0.1:27017" db/01_setup.js
   ========================================================= */
const mm = db.getSiblingDB('mindmirror_db');
const validators = {
  "users": {
    "$jsonSchema": {
      "bsonType": "object",
      "required": [
        "name",
        "email",
        "passwordHash",
        "role",
        "createdAt"
      ],
      "properties": {
        "name": {
          "bsonType": "string",
          "minLength": 2,
          "maxLength": 60
        },
        "email": {
          "bsonType": "string",
          "pattern": "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$"
        },
        "passwordHash": {
          "bsonType": "string",
          "minLength": 20
        },
        "role": {
          "enum": [
            "user",
            "admin"
          ]
        },
        "createdAt": {
          "bsonType": "date"
        }
      }
    }
  },
  "personality_types": {
    "$jsonSchema": {
      "bsonType": "object",
      "required": [
        "code",
        "group",
        "icon",
        "tagline",
        "description",
        "strengths",
        "growth"
      ],
      "properties": {
        "code": {
          "bsonType": "string",
          "minLength": 2
        },
        "group": {
          "enum": [
            "main",
            "intro",
            "style"
          ]
        },
        "description": {
          "bsonType": "string",
          "minLength": 10
        },
        "strengths": {
          "bsonType": "array",
          "minItems": 1,
          "items": {
            "bsonType": "string"
          }
        },
        "growth": {
          "bsonType": "array",
          "minItems": 1,
          "items": {
            "bsonType": "string"
          }
        }
      }
    }
  },
  "questions": {
    "$jsonSchema": {
      "bsonType": "object",
      "required": [
        "code",
        "trait",
        "text",
        "kind",
        "reverse",
        "options",
        "order",
        "active"
      ],
      "properties": {
        "code": {
          "bsonType": "string",
          "pattern": "^Q[0-9]{2,3}$"
        },
        "trait": {
          "enum": [
            "social",
            "decision",
            "life",
            "imag",
            "emotion",
            "lead",
            "otherness",
            "introSoc",
            "introThink",
            "introAnx",
            "introRes"
          ]
        },
        "text": {
          "bsonType": "string",
          "minLength": 10
        },
        "kind": {
          "enum": [
            "likert",
            "mcq"
          ]
        },
        "reverse": {
          "bsonType": "bool"
        },
        "order": {
          "bsonType": "number",
          "minimum": 1
        },
        "active": {
          "bsonType": "bool"
        },
        "options": {
          "bsonType": "array",
          "minItems": 2,
          "maxItems": 5,
          "items": {
            "bsonType": "object",
            "required": [
              "label",
              "score"
            ],
            "properties": {
              "label": {
                "bsonType": "string",
                "minLength": 1
              },
              "score": {
                "bsonType": "number",
                "minimum": 0,
                "maximum": 100
              }
            }
          }
        }
      }
    }
  },
  "results": {
    "$jsonSchema": {
      "bsonType": "object",
      "required": [
        "userId",
        "attemptNo",
        "answers",
        "traitScores",
        "mainType",
        "match",
        "completedAt"
      ],
      "properties": {
        "userId": {
          "bsonType": "objectId"
        },
        "attemptNo": {
          "bsonType": "number",
          "minimum": 1
        },
        "answers": {
          "bsonType": "array",
          "minItems": 24,
          "maxItems": 100,
          "items": {
            "bsonType": "object",
            "required": [
              "questionId",
              "choice",
              "score"
            ],
            "properties": {
              "questionId": {
                "bsonType": "objectId"
              },
              "choice": {
                "bsonType": "number",
                "minimum": 0,
                "maximum": 4
              },
              "score": {
                "bsonType": "number",
                "minimum": 0,
                "maximum": 100
              }
            }
          }
        },
        "traitScores": {
          "bsonType": "object",
          "required": [
            "social",
            "decision",
            "life",
            "imag",
            "emotion",
            "lead"
          ],
          "properties": {
            "social": {
              "bsonType": "number",
              "minimum": 0,
              "maximum": 100
            },
            "decision": {
              "bsonType": "number",
              "minimum": 0,
              "maximum": 100
            },
            "life": {
              "bsonType": "number",
              "minimum": 0,
              "maximum": 100
            },
            "imag": {
              "bsonType": "number",
              "minimum": 0,
              "maximum": 100
            },
            "emotion": {
              "bsonType": "number",
              "minimum": 0,
              "maximum": 100
            },
            "lead": {
              "bsonType": "number",
              "minimum": 0,
              "maximum": 100
            },
            "otherness": {
              "bsonType": "number",
              "minimum": 0,
              "maximum": 100
            },
            "introSoc": {
              "bsonType": "number",
              "minimum": 0,
              "maximum": 100
            },
            "introThink": {
              "bsonType": "number",
              "minimum": 0,
              "maximum": 100
            },
            "introAnx": {
              "bsonType": "number",
              "minimum": 0,
              "maximum": 100
            },
            "introRes": {
              "bsonType": "number",
              "minimum": 0,
              "maximum": 100
            }
          }
        },
        "mainType": {
          "enum": [
            "Introvert",
            "Extrovert",
            "Ambivert",
            "Omnivert",
            "Otrovert"
          ]
        },
        "introvertKind": {
          "enum": [
            "Social Introvert",
            "Thinking Introvert",
            "Anxious Introvert",
            "Restrained Introvert",
            null
          ]
        },
        "styleType": {
          "enum": [
            "Thinker",
            "Empath",
            "Planner",
            "Free Spirit",
            "Creator",
            "Realist",
            "Anchor",
            "Sensitive Soul",
            "Leader",
            "Supporter",
            null
          ]
        },
        "match": {
          "bsonType": "number",
          "minimum": 0,
          "maximum": 100
        },
        "aiInsight": {
          "bsonType": [
            "string",
            "null"
          ]
        },
        "completedAt": {
          "bsonType": "date"
        }
      }
    }
  }
};

print('\n=== Collections + validation rules ===');
const existing = mm.getCollectionNames();
for (const [name, validator] of Object.entries(validators)) {
  if (existing.includes(name)) { mm.runCommand({ collMod: name, validator, validationLevel: 'strict', validationAction: 'error' }); print('updated  ' + name); }
  else { mm.createCollection(name, { validator, validationLevel: 'strict', validationAction: 'error' }); print('created  ' + name); }
}

print('\n=== Indexes ===');
mm.users.createIndex({ email: 1 }, { unique: true, name: 'email_unique' });
mm.personality_types.createIndex({ code: 1 }, { unique: true, name: 'code_unique' });
mm.questions.createIndex({ code: 1 }, { unique: true, name: 'code_unique' });
mm.questions.createIndex({ active: 1, order: 1 }, { name: 'active_order' });
mm.questions.createIndex({ text: 'text' }, { name: 'text_search' });
mm.results.createIndex({ userId: 1, attemptNo: 1 }, { unique: true, name: 'user_attempt_unique' });
mm.results.createIndex({ userId: 1, completedAt: -1 }, { name: 'user_history' });
mm.results.createIndex({ mainType: 1, completedAt: -1 }, { name: 'type_date' });
for (const c of ['users', 'personality_types', 'questions', 'results']) print(c.padEnd(18) + mm[c].getIndexes().map((i) => i.name).join(', '));
print('\nDone.');
