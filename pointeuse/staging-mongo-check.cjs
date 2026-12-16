'use strict';
// iCHEF TIME TRUST V365I-A: isolated, read-only connectivity probe.
// Does not load server.js, dotenv, RH, NFC or any production application.
const http = require('node:http');
const path = require('node:path');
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
async function probe(env, Client, expectedAtlas = EXPECTED_ATLAS) {
  const uri = validate(env, expectedAtlas);
  let client;
  let phase = 'INITIALISATION';
  let failed = false;
  try {
    client = new Client(uri, {tls:true, tlsAllowInvalidCertificates:false, tlsAllowInvalidHostnames:false,
      serverSelectionTimeoutMS:15000, connectTimeoutMS:10000, socketTimeoutMS:15000,
      maxPoolSize:2, minPoolSize:0, retryReads:false});
    phase = 'CONNEXION';
    await client.connect();
    const db = client.db(DB);
    phase = 'PING';
    const result = await db.command({ping:1});
    if (result?.ok !== 1) fail('PING_REFUSE');
    // No document is read, created, modified or deleted. Only metadata.
    phase = 'METADONNEES';
    const coll = await db.listCollections({name:'staging_setup'}, {nameOnly:true, maxTimeMS:5000}).toArray();
    if (!coll.some(c => c.name === 'staging_setup')) fail('COLLECTION_TEST_ABSENTE');
  } catch (e) {
    failed = true;
    const wrapped = new Error('PROBE_FAILED');
    wrapped.safeDiagnostic = safeDetail(e, phase);
    wrapped.safeCategory = safeError(e);
    throw wrapped;
  } finally { if (client) { try { await client.close(); } catch (e) { if (!failed) throw e; } } }
}
function safeError(e) {
  if (['REFUS_ENVIRONNEMENT','REFUS_URI','REFUS_OPTIONS_URI','PING_REFUSE','COLLECTION_TEST_ABSENTE'].includes(e?.safeCode)) return e.safeCode;
  if (e?.code === 18) return 'AUTHENTIFICATION_A_VERIFIER';
  if (e?.code === 8000) {
    const kind = classifyAtlasMessage(e);
    if (kind === 'AUTHENTIFICATION') return 'AUTHENTIFICATION_A_VERIFIER';
    if (kind === 'AUTORISATION') return 'PERMISSIONS_A_VERIFIER';
    return 'ERREUR_ATLAS_8000_A_VERIFIER';
  }
  if (e?.code === 13) return 'PERMISSIONS_A_VERIFIER';
  if (e?.name === 'MongoServerSelectionError') return 'RESEAU_DNS_TLS_A_VERIFIER';
  if (e?.code === 'MODULE_NOT_FOUND') return 'DEPENDANCE_ABSENTE';
  return 'ERREUR_CONNEXION_NON_DETAILLEE';
}
function classifyAtlasMessage(e) {
  const msg = typeof e?.message === 'string' ? e.message : '';
  if (/not authorized|unauthorized|authorization failed|permission denied|not allowed/i.test(msg)) return 'AUTORISATION';
  if (/authentication failed|bad auth|auth failed|invalid credentials|unable to authenticate/i.test(msg)) return 'AUTHENTIFICATION';
  return 'NON_CLASSE';
}
function safeDetail(e, phase) {
  const allowedPhases = ['INITIALISATION','CONNEXION','PING','METADONNEES'];
  const code = [13,18,8000].includes(e?.code) ? String(e.code) : 'AUTRE';
  return 'PHASE=' + (allowedPhases.includes(phase) ? phase : 'AUTRE') +
    ' | CODE=' + code + ' | TYPE=' + classifyAtlasMessage(e);
}
async function main() {
  validate(process.env); // Fail before opening any socket or loading the driver.
  const {MongoClient} = require(path.join(__dirname,'.tt-v365i-deps','node_modules','mongodb'));
  await probe(process.env, MongoClient);
  console.log('V365I-A MONGODB OK : ping + collection de test verifiee ; aucune ecriture.');
  const port = Number(process.env.PORT || 10000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) fail('REFUS_ENVIRONNEMENT');
  // Public endpoint is deliberately generic; does not expose DB metadata or credentials.
