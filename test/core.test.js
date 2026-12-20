/* Automated tests (no database needed).  Run:  npm test */
process.env.AUTH_SECRET = 'test-secret-'.padEnd(48, 'x');
const test = require('node:test');
const assert = require('node:assert');

const auth = require('../lib/auth');
const { rateLimit } = require('../lib/rateLimit');
const { scoreAnswers, judge, pickTest } = require('../public/js/scoring.js');
const { TEST, DEFAULT_QUESTIONS } = require('../public/js/data.js');

test('login token: valid token is read back', () => {
  const t = auth.makeToken({ _id: 'abc123', role: 'user' });
  const d = auth.readToken(t);
  assert.strictEqual(d.id, 'abc123');
  assert.strictEqual(d.role, 'user');
});

test('login token: changed payload (user -> admin) is rejected', () => {
  const t = auth.makeToken({ _id: 'abc123', role: 'user' });
  const fake = Buffer.from(JSON.stringify({ id: 'abc123', role: 'admin', exp: Date.now() + 1e9 })).toString('base64url');
  assert.strictEqual(auth.readToken(fake + '.' + t.split('.')[1]), null);
  assert.strictEqual(auth.readToken('garbage'), null);
  assert.strictEqual(auth.readToken(''), null);
});

test('expired signed data is rejected', () => {
  assert.strictEqual(auth.readSigned(auth.signData({ q: ['Q01'] }, -1000)), null);
});

test('a test token cannot be used as a login token', () => {
  assert.strictEqual(auth.readToken(auth.signData({ q: ['Q01'] }, 60000)), null);
});

test('weak admin passwords are detected', () => {
  for (const p of ['admin123', 'ADMIN123', 'password', 'short', '', undefined]) assert.ok(auth.isWeakAdminPassword(p), String(p));
  assert.ok(!auth.isWeakAdminPassword('Str0ng-Admin-Pass!'));
});

test('rate limiter blocks after the limit with 429', () => {
  const lim = rateLimit({ windowMs: 60000, max: 2 });
  const req = { ip: '1.2.3.4' };
  let status = 200; const res = { set() {}, status(s) { status = s; return this; }, json() {} };
  let passed = 0; const next = () => passed++;
  lim(req, res, next); lim(req, res, next); lim(req, res, next);
  assert.strictEqual(passed, 2);
  assert.strictEqual(status, 429);
  lim({ ip: '5.6.7.8' }, res, next);                      // another visitor is not blocked
  assert.strictEqual(passed, 3);
});

test('pickTest gives TEST.size different questions incl. all core ones', () => {
  const qs = pickTest(DEFAULT_QUESTIONS);
  assert.strictEqual(qs.length, TEST.size);
  assert.strictEqual(new Set(qs.map((q) => q.code)).size, TEST.size);
  for (const c of DEFAULT_QUESTIONS.filter((q) => q.pool === 'core')) assert.ok(qs.some((q) => q.code === c.code));
});

test('scoring returns trait scores 0–100 and a known main type', () => {
  const qs = pickTest(DEFAULT_QUESTIONS);
  for (const pick of [0, 2, 4]) {
    const sc = scoreAnswers(qs, qs.map((q) => Math.min(pick, q.options.length - 1)));
    for (const v of Object.values(sc.s)) assert.ok(v >= 0 && v <= 100);
    const j = judge(sc);
    assert.ok(['Introvert', 'Extrovert', 'Ambivert', 'Omnivert', 'Otrovert'].includes(j.main));
    assert.ok(j.match >= 0 && j.match <= 100);
  }
});
