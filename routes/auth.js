/* /api/auth — sign up, log in, who am I */
const router = require('express').Router();
const User = require('../models/User');
const { makeToken, requireAuth, hashPassword, checkPassword } = require('../lib/auth');
const { wrap } = require('../lib/errors');

const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });

router.post('/signup', wrap(async (req, res) => {
  const { name, email, password } = req.body || {};
  if (typeof password !== 'string' || password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters.' });
  const user = await User.create({ name, email, passwordHash: await hashPassword(password), role: 'user' });   // unique email index stops duplicates
  res.status(201).json({ token: makeToken(user), user: publicUser(user) });
}));

router.post('/login', wrap(async (req, res) => {
  const { email, password } = req.body || {};
  const user = await User.findOne({ email: String(email || '').toLowerCase().trim() });   // uses the email index
  if (!user || !(await checkPassword(String(password || ''), user.passwordHash))) return res.status(401).json({ error: 'Wrong email or password.' });
  res.json({ token: makeToken(user), user: publicUser(user) });
}));

router.get('/me', requireAuth, wrap(async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(401).json({ error: 'Please log in again.' });
  res.json(publicUser(user));
}));

module.exports = router;
