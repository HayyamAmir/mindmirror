/* MindMirror authentication: password, Google Identity, password reset */
const router = require('express').Router();
const crypto = require('crypto');
const { OAuth2Client } = require('google-auth-library');
const nodemailer = require('nodemailer');
const User = require('../models/User');
const Result = require('../models/Result');
const { makeToken, requireAuth, hashPassword, checkPassword, IS_PROD, WEAK_ADMIN, isWeakAdminPassword } = require('../lib/auth');
const { wrap } = require('../lib/errors');
const { loginLimit, signupLimit, forgotLimit, resetLimit, passwordLimit } = require('../lib/rateLimit');

// Does this account have a password the user knows? Google-only accounts do not.
// (older documents have no passwordSet field: then an account without googleId has a password)
const hasPassword = (u) => (typeof u.passwordSet === 'boolean' ? u.passwordSet : !u.googleId);
const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role, createdAt: u.createdAt, google: !!u.googleId, hasPassword: hasPassword(u) });
const googleClient = new OAuth2Client();
const appUrl = (process.env.APP_URL || `http://localhost:${process.env.PORT || 5000}`).replace(/\/$/, '');

function mailer() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || 'false') === 'true',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
}

router.post('/signup', signupLimit, wrap(async (req, res) => {
  const { name, email, password } = req.body || {};
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').toLowerCase().trim();
  if (cleanName.length < 2 || cleanName.length > 60) return res.status(400).json({ error: 'Name must be 2–60 characters.' });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) return res.status(400).json({ error: 'Please enter a valid email address.' });
  if (typeof password !== 'string' || password.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters.' });
  const user = await User.create({ name: cleanName, email: cleanEmail, passwordHash: await hashPassword(password), passwordSet: true, role: 'user' });
  res.status(201).json({ token: makeToken(user), user: publicUser(user) });
}));

router.post('/login', loginLimit, wrap(async (req, res) => {
  const { email, password } = req.body || {};
  const user = await User.findOne({ email: String(email || '').toLowerCase().trim() });
  if (!user || !user.passwordHash || !(await checkPassword(String(password || ''), user.passwordHash))) return res.status(401).json({ error: 'Invalid email or password.' });
  // live site: an admin may not log in with an old default / easy password like admin123
  if (IS_PROD && user.role === 'admin' && WEAK_ADMIN.includes(String(password).toLowerCase())) {
    return res.status(403).json({ error: 'This admin password is too weak for a live site. Set a strong ADMIN_PASSWORD (10+ characters) on the server and restart it.' });
  }
  res.json({ token: makeToken(user), user: publicUser(user) });
}));

router.post('/google', loginLimit, wrap(async (req, res) => {
  const credential = String((req.body || {}).credential || '');
  if (!credential || !process.env.GOOGLE_CLIENT_ID) return res.status(503).json({ error: 'Google Login is not configured yet. Add GOOGLE_CLIENT_ID to your .env file.' });
  let ticket;
  try { ticket = await googleClient.verifyIdToken({ idToken: credential, audience: process.env.GOOGLE_CLIENT_ID }); }
  catch { return res.status(401).json({ error: 'Google account verification failed. Please try again.' }); }
  const p = ticket.getPayload();
  if (!p || !p.email || !p.email_verified || !p.sub) return res.status(401).json({ error: 'Google did not provide a verified email address.' });
  const email = p.email.toLowerCase();
  let user = await User.findOne({ email });
  if (user) {
    if (user.googleId && user.googleId !== p.sub) return res.status(409).json({ error: 'This email is already linked to another Google account.' });
    if (!user.googleId) { user.googleId = p.sub; await user.save(); }
  } else {
    user = await User.create({ name: String(p.name || email.split('@')[0]).slice(0, 60), email, googleId: p.sub, passwordHash: await hashPassword(crypto.randomBytes(32).toString('hex')), passwordSet: false, role: 'user' });
  }
  res.json({ token: makeToken(user), user: publicUser(user) });
}));

router.post('/forgot-password', forgotLimit, wrap(async (req, res) => {
  const email = String((req.body || {}).email || '').toLowerCase().trim();
  const generic = { ok: true, message: 'If an account exists for that email, a password reset link has been sent.' };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(200).json(generic);
  const transport = mailer();
  if (!transport) return res.status(503).json({ error: 'Password reset email is not configured. Please add SMTP settings to your .env file.' });
  const user = await User.findOne({ email });
  if (user) {
    const rawToken = crypto.randomBytes(32).toString('hex');
    user.resetPasswordToken = crypto.createHash('sha256').update(rawToken).digest('hex');
    user.resetPasswordExpires = new Date(Date.now() + 30 * 60 * 1000);
    await user.save();
    const link = `${appUrl}/reset-password.html?token=${rawToken}`;
    try {
      await transport.sendMail({
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        to: user.email,
        subject: 'Reset your MindMirror password',
        text: `Hello ${user.name},\n\nUse this link to reset your MindMirror password (valid for 30 minutes):\n${link}\n\nIf you did not request this, you can ignore this email.`,
        html: `<p>Hello ${escapeHtml(user.name)},</p><p>Use the button below to reset your MindMirror password. This link expires in 30 minutes.</p><p><a href="${link}">Reset password</a></p><p>If you did not request this, ignore this email.</p>`
      });
    } catch (e) {
      user.resetPasswordToken = null; user.resetPasswordExpires = null; await user.save();
      console.error('Password reset email failed:', e.message);
      return res.status(502).json({ error: 'Could not send the reset email. Check your SMTP settings.' });
    }
  }
  res.json(generic);
}));

router.post('/reset-password', resetLimit, wrap(async (req, res) => {
  const { token, password } = req.body || {};
  if (typeof password !== 'string' || password.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters.' });
  if (!token || typeof token !== 'string') return res.status(400).json({ error: 'This reset link is invalid or expired.' });
  const hashed = crypto.createHash('sha256').update(token).digest('hex');
  const user = await User.findOne({ resetPasswordToken: hashed, resetPasswordExpires: { $gt: new Date() } }).select('+resetPasswordToken +resetPasswordExpires');
  if (!user) return res.status(400).json({ error: 'This reset link is invalid or expired. Please request a new one.' });
  if (user.role === 'admin' && isWeakAdminPassword(password)) return res.status(400).json({ error: 'Admin password must be at least 10 characters and not an easy one like admin123.' });
  user.passwordHash = await hashPassword(password); user.passwordSet = true;    // a Google user who resets now has a real password too
  user.resetPasswordToken = null; user.resetPasswordExpires = null;
  await user.save();
  res.json({ ok: true, message: 'Your password has been reset. You can now log in.' });
}));

router.get('/me', requireAuth, wrap(async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(401).json({ error: 'Please log in again.' });
  res.json(publicUser(user));
}));
router.patch('/me', requireAuth, wrap(async (req, res) => {
  const name = String((req.body || {}).name || '').trim();
  if (name.length < 2 || name.length > 60) return res.status(400).json({ error: 'Name must be 2–60 characters.' });
  const user = await User.findByIdAndUpdate(req.user.id, { $set: { name } }, { new: true, runValidators: true });
  if (!user) return res.status(401).json({ error: 'Please log in again.' });
  res.json(publicUser(user));
}));
router.patch('/password', requireAuth, passwordLimit, wrap(async (req, res) => {
  const { current, password } = req.body || {};
  const user = await User.findById(req.user.id);
  if (!user) return res.status(401).json({ error: 'Please log in again.' });
  if (!hasPassword(user)) return res.status(400).json({ error: 'You signed in with Google, so this account has no password to change.' });
  if (!user.passwordHash || !(await checkPassword(String(current || ''), user.passwordHash))) return res.status(400).json({ error: 'Your current password is wrong. Use Forgot Password if you do not know it.' });
  if (typeof password !== 'string' || password.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters.' });
  if (user.role === 'admin' && isWeakAdminPassword(password)) return res.status(400).json({ error: 'Admin password must be at least 10 characters and not an easy one like admin123.' });
  user.passwordHash = await hashPassword(password); await user.save(); res.json({ ok: true });
}));

// Delete my account: removes the user AND all of their results (no orphan data left behind)
router.delete('/me', requireAuth, passwordLimit, wrap(async (req, res) => {
  const { password, confirm } = req.body || {};
  const user = await User.findById(req.user.id);
  if (!user) return res.status(401).json({ error: 'Please log in again.' });
  if (user.role === 'admin') return res.status(403).json({ error: 'Admin accounts cannot be deleted from the profile page.' });
  if (confirm !== 'DELETE') return res.status(400).json({ error: 'Type DELETE to confirm.' });
  // Google-only accounts have a random password nobody knows, so they confirm with DELETE only
  if (hasPassword(user) && !(await checkPassword(String(password || ''), user.passwordHash))) return res.status(400).json({ error: 'Your password is wrong.' });
  const out = await Result.deleteMany({ userId: user._id });          // results first, so a failure never leaves orphans
  await User.deleteOne({ _id: user._id });
  res.json({ deleted: true, results: out.deletedCount });
}));

function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
module.exports = router;
