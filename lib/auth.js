/* =========================================================
   Login: passwords are hashed with bcrypt; the browser keeps a signed token.
   ========================================================= */
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

const SECRET = process.env.AUTH_SECRET || 'change-this-secret-in-.env';
const DAYS = 7;

const b64 = (s) => Buffer.from(s).toString('base64url');
const sign = (data) => crypto.createHmac('sha256', SECRET).update(data).digest('base64url');

function makeToken(user) {
  const payload = b64(JSON.stringify({ id: String(user._id), role: user.role, exp: Date.now() + DAYS * 864e5 }));
  return payload + '.' + sign(payload);
}

function readToken(token) {
  if (!token || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const good = sign(payload);
  if (sig.length !== good.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    return data.exp > Date.now() ? data : null;
  } catch { return null; }
}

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

const hashPassword = (p) => bcrypt.hash(p, 10);
const checkPassword = (p, hash) => bcrypt.compare(p, hash);

module.exports = { makeToken, requireAuth, requireAdmin, hashPassword, checkPassword };
