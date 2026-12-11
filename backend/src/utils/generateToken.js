const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const env = require('../config/env');

const generateJwtToken = (payload) => {
  if (!env.jwtSecret) {
    throw new Error('JWT_SECRET is not configured');
  }
  return jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
};

const verifyJwtToken = (token) => {
  if (!env.jwtSecret) {
    throw new Error('JWT_SECRET is not configured');
  }
  return jwt.verify(token, env.jwtSecret);
};

const getEncryptionKey = () => {
  const rawKey = env.tokenEncryptionKey || env.jwtSecret;
  if (!rawKey) {
    throw new Error('TOKEN_ENCRYPTION_KEY or JWT_SECRET must be configured');
  }
  return crypto.createHash('sha256').update(String(rawKey)).digest();
};

const encryptToken = (plainText) => {
  if (!plainText) return '';
  const iv = crypto.randomBytes(12);
  const key = getEncryptionKey();
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(plainText, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted.toString('hex')}`;
};

const decryptToken = (cipherText) => {
  if (!cipherText) return '';
  const parts = cipherText.split(':');
  if (parts.length !== 3) {
    throw new Error('Invalid encrypted token format');
  }
  const [ivHex, authTagHex, encryptedHex] = parts;
  const key = getEncryptionKey();
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(ivHex, 'hex'));
  decipher.setAuthTag(Buffer.from(authTagHex, 'hex'));
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(encryptedHex, 'hex')),
    decipher.final(),
  ]);
  return decrypted.toString('utf8');
};

module.exports = {
  generateJwtToken,
  verifyJwtToken,
  encryptToken,
  decryptToken,
};
