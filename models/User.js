/* users collection — one document per account */
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'], trim: true, minlength: 2, maxlength: 60 },
  email: {
    type: String, required: [true, 'Email is required'], trim: true, lowercase: true,
    match: [/^[^@\s]+@[^@\s]+\.[^@\s]+$/, 'Please enter a valid email address'],
  },
  passwordHash: { type: String, required: true, minlength: 20 },        // bcrypt hash, never the real password
  role: { type: String, enum: ['user', 'admin'], default: 'user', required: true },
  createdAt: { type: Date, default: Date.now, required: true },
}, { collection: 'users', versionKey: false });

userSchema.index({ email: 1 }, { unique: true, name: 'email_unique' });

module.exports = mongoose.model('User', userSchema);
