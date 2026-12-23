'use strict';
// iCHEF TIME TRUST V365I-B4 : simulateur distant, un seul pointage fictif par code de test.
// Ne charge ni server.js, ni dotenv, ni les collections RH.
// Ecrit exclusivement dans tt_v365i_b4_probe de ichef_time_trust_test.
// Aucun pointage reel, aucune cle reelle. API de test limitee, authentifiee.
// Une seule preuve fictive par jeton. Etat et recu persistent apres redemarrage.
// --self-test : stockage simule en memoire, HTTP sur loopback uniquement.
const http = require('node:http');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const DB = 'ichef_time_trust_test';
const {createHash} = require('node:crypto');
// Fingerprint of the expected Atlas username and SRV host (not a secret).
const EXPECTED_ATLAS = '8dad1417e6924f5b0b63b9dd98cd789413dd64bde5f709f44f602f4ded58cc9c';
const fingerprint = (user,host) => createHash('sha256').update(user+'@'+host).digest('hex');
const SERVICE = 'tableau-system-staging';
const BRANCH = 'time-trust-staging';
const fail = code => { const e = new Error(code); e.safeCode = code; throw e; };
function validate(env, expectedAtlas = EXPECTED_ATLAS) {
  if (env.RENDER !== 'true' || env.RENDER_SERVICE_NAME !== SERVICE ||
      env.RENDER_EXTERNAL_HOSTNAME !== SERVICE + '.onrender.com' ||
      env.RENDER_GIT_BRANCH !== BRANCH) fail('REFUS_ENVIRONNEMENT');
  const raw = env.MONGO_URI;
  if (typeof raw !== 'string' || !raw || raw !== raw.trim() || /[\s\\<>]/.test(raw)) fail('REFUS_URI');
  let u;
  try { u = new URL(raw); } catch (_) { fail('REFUS_URI'); }
  if (u.protocol !== 'mongodb+srv:' || fingerprint(u.username,u.host) !== expectedAtlas ||
      u.pathname !== '/' + DB || !u.password || u.hash) fail('REFUS_URI');
  const options = new Map([['retryWrites','true'], ['w','majority'], ['authSource','admin']]);
  const seen = new Set();
  for (const [k,v] of u.searchParams) {
    if (seen.has(k) || options.get(k) !== v) fail('REFUS_OPTIONS_URI');
    seen.add(k);
  }
  let password;
  try { password = decodeURIComponent(u.password); } catch (_) { fail('REFUS_URI'); }
  if (!password || password === '<db_password>' || /[\u0000-\u001f\u007f]/.test(password)) fail('REFUS_URI');
  // Rebuild a canonical string: do not pass arbitrary URI options to the driver.
  return `mongodb+srv://${u.username}:${encodeURIComponent(password)}@${u.host}/${DB}?authSource=admin&retryWrites=true&w=majority`;
}
const COLLECTION='tt_v365i_b4_probe';
const MARK='ICHEF_STAGING_SYNTHETIC_V365I_B4';
const KINDS=['BADGE','STAFF','RECEIPT','ARCHIVE','AUDIT'];
const TX_OPTIONS={readPreference:'primary',readConcern:{level:'snapshot'},writeConcern:{w:'majority'},maxCommitTimeMS:10000};



