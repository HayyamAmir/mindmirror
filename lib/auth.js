/* =========================================================
   Login: passwords are hashed with bcrypt; the browser keeps a signed token.
   ========================================================= */
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

const IS_PROD = process.env.NODE_ENV === 'production' || !!process.env.VERCEL;
const DAYS = 7;

/* The token secret is never hard-coded.
   Live (production / Vercel): AUTH_SECRET must be set and at least 32 characters, or the server refuses to start.
   Local: if it is missing, a random one is made for this run (everyone is logged out after a restart). */
function loadSecret() {
  const s = process.env.AUTH_SECRET || '';
  const weak = s.length < 32 || /change-this/i.test(s);
  if (!weak) return s;
  if (IS_PROD) throw new Error('AUTH_SECRET is missing or too weak. Set a random value of at least 32 characters (e.g. run: node -e "console.log(require(\'crypto\').randomBytes(48).toString(\'hex\'))").');
  console.warn('⚠️  AUTH_SECRET is missing or weak — using a random secret for this run. Set a long AUTH_SECRET in .env.');
  return crypto.randomBytes(48).toString('hex');
}
const SECRET = loadSecret();

const b64 = (s) => Buffer.from(s).toString('base64url');
const sign = (data) => crypto.createHmac('sha256', SECRET).update(data).digest('base64url');

/* Signed, expiring data: used for login tokens and for test tokens (which questions a test contains). */
function signData(obj, ms) {
  const payload = b64(JSON.stringify({ ...obj, exp: Date.now() + ms }));
  return payload + '.' + sign(payload);
}
function readSigned(token) {
  if (typeof token !== 'string' || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const good = sign(payload);
  if (!sig || sig.length !== good.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    return data.exp > Date.now() ? data : null;
  } catch { return null; }
}

const makeToken = (user) => signData({ id: String(user._id), role: user.role }, DAYS * 864e5);
const readToken = (token) => { const d = readSigned(token); return d && d.id ? d : null; };

/* Express middleware */
function requireAuth(req, res, next) {
  const h = req.headers.authorization || '';
  const user = readToken(h.startsWith('Bearer ') ? h.slice(7) : '');
  if (!user) return res.status(401).json({ error: 'Please log in again.' });
  req.user = user;
  next();
}
function requireAdmin(req, res, next) {
  requireAuth(req, res, () => (req.user.role === 'admin' ? next() : res.status(403).json({ error: 'Admins only.' })));
}

/* Admin passwords that are too easy to guess (old default admin123 and friends) */
const WEAK_ADMIN = ['admin123', 'admin1234', 'admin12345', 'password', 'password123', '12345678', '123456789', 'changeme', 'mindmirror'];
const isWeakAdminPassword = (p) => typeof p !== 'string' || p.length < 10 || WEAK_ADMIN.includes(p.toLowerCase());

const hashPassword = (p) => bcrypt.hash(p, 10);
const checkPassword = (p, hash) => bcrypt.compare(p, hash);

module.exports = { IS_PROD, WEAK_ADMIN, isWeakAdminPassword, makeToken, readToken, signData, readSigned, requireAuth, requireAdmin, hashPassword, checkPassword };
