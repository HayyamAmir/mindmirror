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
app.disable('x-powered-by');
app.use(express.json({ limit: '200kb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'not connected', ai: aiReady() ? MODEL : 'off' }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api', require('./routes/content'));
app.use('/api/results', require('./routes/results'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api', (req, res) => res.status(404).json({ error: 'Unknown API route.' }));

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB:', mongoose.connection.name);
    await setupDatabase(mongoose.connection.db);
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
