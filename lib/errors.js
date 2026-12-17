/* Turn database errors into clear messages for the page */
const mongoose = require('mongoose');

function sendError(res, err) {
  if (err instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({ error: Object.values(err.errors).map((e) => e.message).join(', ') });
  }
  if (err && err.code === 11000) {                                // unique index
    const field = Object.keys(err.keyValue || {}).join(' + ') || 'value';
    return res.status(409).json({ error: `This ${field} already exists (duplicate key).` });
  }
  if (err && err.code === 121) {                                  // $jsonSchema validator
    return res.status(400).json({ error: 'Document failed database validation.' });
  }
  if (err && err.status === 400) return res.status(400).json({ error: err.message });
  if (err instanceof mongoose.Error.CastError) return res.status(400).json({ error: 'Invalid id.' });
  console.error(err);
  return res.status(500).json({ error: 'Something went wrong on the server.' });
}

/* Wrap async route handlers so errors go to sendError */
const wrap = (fn) => (req, res) => Promise.resolve(fn(req, res)).catch((e) => sendError(res, e));

module.exports = { sendError, wrap };
