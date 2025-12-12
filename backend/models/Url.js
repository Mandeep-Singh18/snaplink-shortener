const mongoose = require('mongoose');

const UrlSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, index: true },
  longUrl: { type: String, required: true },
  shortUrl: { type: String }, 
  customAlias: { type: String },
  clicks: { type: Number, default: 0 },
  lastAccessedAt: { type: Date, default: null },
  createdAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, default: null }
});

// TTL index for expiration - MongoDB will auto-delete docs after expiresAt passes
UrlSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('Url', UrlSchema);
