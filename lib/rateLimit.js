/* =========================================================
   Small in-memory rate limiter (no extra package).
   Stops password guessing, sign-up spam and reset-email spam.
   Note: on Vercel each server instance keeps its own counts, so the limit is per instance.
   ========================================================= */
function rateLimit({ windowMs, max, key = (req) => req.ip, message = 'Too many attempts. Please wait a few minutes and try again.' }) {
  const hits = new Map();                                     // key -> { count, reset }
  const timer = setInterval(() => {                           // forget old entries
    const now = Date.now();
    for (const [k, v] of hits) if (v.reset <= now) hits.delete(k);
  }, windowMs);
  if (timer.unref) timer.unref();

  return (req, res, next) => {
    const k = key(req);
    const now = Date.now();
    let h = hits.get(k);
    if (!h || h.reset <= now) { h = { count: 0, reset: now + windowMs }; hits.set(k, h); }
    h.count++;
    if (h.count > max) {
      res.set('Retry-After', String(Math.ceil((h.reset - now) / 1000)));
      return res.status(429).json({ error: message });
    }
    next();
  };
}

const MIN = 60 * 1000;
const email = (req) => String((req.body && req.body.email) || '').toLowerCase().trim();

module.exports = {
  rateLimit,
  // login: 10 tries per IP+email in 15 minutes, and 50 per IP (many emails) in 15 minutes
  loginLimit: [rateLimit({ windowMs: 15 * MIN, max: 10, key: (r) => r.ip + '|' + email(r) }), rateLimit({ windowMs: 15 * MIN, max: 50 })],
  signupLimit: rateLimit({ windowMs: 60 * MIN, max: 5, message: 'Too many accounts from this network. Please try again later.' }),
  forgotLimit: [rateLimit({ windowMs: 60 * MIN, max: 5 }), rateLimit({ windowMs: 60 * MIN, max: 3, key: (r) => 'f|' + email(r) })],
  resetLimit: rateLimit({ windowMs: 15 * MIN, max: 10 }),
  passwordLimit: rateLimit({ windowMs: 15 * MIN, max: 10, key: (r) => 'pw|' + (r.user ? r.user.id : r.ip) }),
  submitLimit: rateLimit({ windowMs: 60 * MIN, max: 30, key: (r) => 'sub|' + (r.user ? r.user.id : r.ip) }),
};
