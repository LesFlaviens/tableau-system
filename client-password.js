






'use strict';
// V355 — composant autonome. Non raccordé aux routes iCHEF historiques.
const crypto = require('node:crypto');
const { promisify } = require('node:util');
const scrypt = promisify(crypto.scrypt);
const options = { N: 131072, r: 8, p: 1, maxmem: 192 * 1024 * 1024 };
function criteria(password) {
  const p = typeof password === 'string' ? password : '';
  const n = [...p].length;
  return { length: n >= 6 && n <= 18, upper: /\p{Lu}/u.test(p), lower: /\p{Ll}/u.test(p), digit: /[0-9]/.test(p), special: /[\p{P}\p{S}]/u.test(p), printable: !/[\p{C}\p{Zl}\p{Zp}]/u.test(p) };
}
function valid(password) { return Object.values(criteria(password)).every(Boolean); }
async function hashPassword(password) {
  if (!valid(password)) throw new Error('Mot de passe non conforme.');
  const salt = crypto.randomBytes(16);
  const key = await scrypt(password, salt, 32, options);
  return { algorithm: 'scrypt-v355', salt: salt.toString('hex'), hash: key.toString('hex') };
}
async function checkPassword(password, record) {
  if (!valid(password) || record?.algorithm !== 'scrypt-v355' || !/^[0-9a-f]{32}$/.test(record?.salt || '') || !/^[0-9a-f]{64}$/.test(record?.hash || '')) return false;
  const key = await scrypt(password, Buffer.from(record.salt, 'hex'), 32, options);
  return crypto.timingSafeEqual(key, Buffer.from(record.hash, 'hex'));
}
module.exports = {criteria, valid, hashPassword, checkPassword};




