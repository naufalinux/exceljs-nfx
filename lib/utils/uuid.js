/* eslint-disable no-bitwise */
const crypto = require('crypto');

// RFC 4122 v4; replaces the `uuid` dependency (only v4 without a buffer is used)
const uuidv4 = () => {
  // crypto-browserify (browser bundle) has no randomUUID
  if (typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const b = crypto.randomBytes(16);
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = b.toString('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
};

module.exports = {v4: uuidv4};
