/* =========================================================
   MindMirror — server (Node.js + Express + MongoDB/Mongoose)
   Open http://localhost:5000 after "npm start".
   ========================================================= */
require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const { setupDatabase } = require('./lib/setup');
const { aiReady, MODEL } = require('./lib/insight');

mongoose.set('autoCreate', false);                                         // collections are created with their validators in lib/setup.js

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mindmirror_db';

const app = express();
app.set('trust proxy', 1);                       // behind Vercel/hosting proxy: req.ip = the real visitor IP (used by the rate limiter)
app.disable('x-powered-by');
app.disable('x-powered-by');
app.use(express.json({ limit: '200kb' }));
app.use(express.static(path.join(__dirname, 'public')));

let dbConnectPromise = null;
async function ensureDatabase() {
  if (mongoose.connection.readyState === 1) return true;
  if (!process.env.MONGODB_URI && process.env.VERCEL) return false;
  if (!dbConnectPromise) {
    dbConnectPromise = mongoose.connect(MONGODB_URI)
      .then(async () => {
        console.log('✅ Connected to MongoDB:', mongoose.connection.name);
        await setupDatabase(mongoose.connection.db);
        return true;
      })
      .catch((err) => {
        dbConnectPromise = null;
        console.error('❌ Could not connect to MongoDB:', err.message);
        throw err;
      });
  }
  return dbConnectPromise;
}

app.get('/api/health', async (req, res) => {
  try {
    await ensureDatabase();
  } catch (err) {
    return res.json({ status: 'ok', database: 'not connected', error: err.message, ai: aiReady() ? MODEL : 'off' });
  }
  res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'not connected', ai: aiReady() ? MODEL : 'off' });
});

app.use('/api', async (req, res, next) => {
  try {
    const connected = await ensureDatabase();
    if (!connected) {
      return res.status(503).json({ error: 'Database is not configured. Please set MONGODB_URI in environment variables.' });
    }
    next();
  } catch (err) {
    res.status(503).json({ error: 'Database connection failed: ' + err.message });
  }
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api', require('./routes/content'));
app.use('/api/results', require('./routes/results'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api', (req, res) => res.status(404).json({ error: 'Unknown API route.' }));

if (require.main === module) {
  ensureDatabase()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`🚀 MindMirror is running at http://localhost:${PORT}`);
        console.log(aiReady() ? `🤖 Gemini AI is on (${MODEL})` : '⚠️  GEMINI_API_KEY is not set — results use the rule-based insight.');
      });
    })
    .catch((err) => {
      console.error('❌ Could not connect to MongoDB:', err.message);
      console.error('   Is MongoDB running? Check MONGODB_URI in the .env file.');
      process.exit(1);
    });
}

module.exports = app;
