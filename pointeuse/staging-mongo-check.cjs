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
  try {
    client = new Client(uri, {tls:true, tlsAllowInvalidCertificates:false, tlsAllowInvalidHostnames:false,
      serverSelectionTimeoutMS:15000, connectTimeoutMS:10000, socketTimeoutMS:15000,
      maxPoolSize:2, minPoolSize:0, retryReads:false});
    await client.connect();
    const db = client.db(DB);
    const result = await db.command({ping:1});
    if (result?.ok !== 1) fail('PING_REFUSE');
    // No document is read, created, modified or deleted. Only metadata.
    const coll = await db.listCollections({name:'staging_setup'}, {nameOnly:true, maxTimeMS:5000}).toArray();
    if (!coll.some(c => c.name === 'staging_setup')) fail('COLLECTION_TEST_ABSENTE');
  } finally { if (client) await client.close(); }
}
function safeError(e) {
  if (['REFUS_ENVIRONNEMENT','REFUS_URI','REFUS_OPTIONS_URI','PING_REFUSE','COLLECTION_TEST_ABSENTE'].includes(e?.safeCode)) return e.safeCode;
  if (e?.code === 18 || e?.code === 8000) return 'AUTHENTIFICATION_A_VERIFIER';
  if (e?.code === 13) return 'PERMISSIONS_A_VERIFIER';
  if (e?.name === 'MongoServerSelectionError') return 'RESEAU_DNS_TLS_A_VERIFIER';
  if (e?.code === 'MODULE_NOT_FOUND') return 'DEPENDANCE_ABSENTE';
  return 'ERREUR_CONNEXION_NON_DETAILLEE';
}
async function main() {
  validate(process.env); // Fail before opening any socket or loading the driver.
  const {MongoClient} = require(path.join(__dirname,'.tt-v365i-deps','node_modules','mongodb'));
  await probe(process.env, MongoClient);
  console.log('V365I-A MONGODB OK : ping + collection de test verifiee ; aucune ecriture.');
  const port = Number(process.env.PORT || 10000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) fail('REFUS_ENVIRONNEMENT');
  // Public endpoint is deliberately generic; does not expose DB metadata or credentials.
  http.createServer((req,res)=>{
    res.setHeader('Cache-Control','no-store');
    res.setHeader('Content-Type','text/plain; charset=utf-8');
    if (!['GET','HEAD'].includes(req.method) || !['/','/healthz'].includes(req.url)) {
      res.statusCode=404; return res.end('Not found');
    }
    res.end('iCHEF STAGING ONLY');
  }).listen(port,'0.0.0.0',()=>console.log('V365I-A HTTP temporaire pret.'));
}
async function selfTest() {
  const assert = require('node:assert/strict');
  const HOST='fixture.mongodb.net', USER='fixture_user';
  const fixtureAtlas=fingerprint(USER,HOST);
  const env = {RENDER:'true', RENDER_SERVICE_NAME:SERVICE, RENDER_EXTERNAL_HOSTNAME:SERVICE+'.onrender.com', RENDER_GIT_BRANCH:BRANCH,
    MONGO_URI:`mongodb+srv://${USER}:fake%40pass@${HOST}/${DB}?retryWrites=true&w=majority&authSource=admin`};
  let n=0;
  const check = (label, fn) => {fn();n++;console.log('OK : '+label);};
  check('URI test canonique',()=>assert.equal(validate(env,fixtureAtlas),`mongodb+srv://${USER}:fake%40pass@${HOST}/${DB}?authSource=admin&retryWrites=true&w=majority`));
  for(const [label, patch] of [
    ['service production refuse',{RENDER_SERVICE_NAME:'tableau-system'}],
    ['branche main refusee',{RENDER_GIT_BRANCH:'main'}],
    ['hote Render incorrect refuse',{RENDER_EXTERNAL_HOSTNAME:'other.onrender.com'}],
    ['URI manquante',{MONGO_URI:''}],
    ['autre cluster refuse',{MONGO_URI:env.MONGO_URI.replace(HOST,'other.mongodb.net')}],
    ['autre base refusee',{MONGO_URI:env.MONGO_URI.replace(DB,'production')}],
    ['autre utilisateur refuse',{MONGO_URI:env.MONGO_URI.replace(USER,'admin')}],
    ['TLS non securise refuse',{MONGO_URI:env.MONGO_URI+'&tls=false'}],
    ['option repetee refusee',{MONGO_URI:env.MONGO_URI+'&authSource=admin'}],
    ['mot de passe placeholder refuse',{MONGO_URI:env.MONGO_URI.replace('fake%40pass','<db_password>')}]
  ]) check(label,()=>assert.throws(()=>validate({...env,...patch},fixtureAtlas)));
  const calls=[];
  class Fake {constructor(uri,opts){calls.push('new');assert.equal(opts.tls,true);assert.equal(opts.tlsAllowInvalidCertificates,false);}
    async connect(){calls.push('connect');} db(name){assert.equal(name,DB);calls.push('db');return {
      command:async c=>{assert.deepEqual(c,{ping:1});calls.push('ping');return {ok:1};},
      listCollections:(filter,opts)=>{assert.deepEqual(filter,{name:'staging_setup'});assert.equal(opts.nameOnly,true);calls.push('metadata');return {toArray:async()=>[{name:'staging_setup'}]};}
    };} async close(){calls.push('close');}}
  check('fixture refusee avec configuration Atlas reelle',()=>assert.throws(()=>validate(env)));
  await probe(env,Fake,fixtureAtlas);
  check('ping et metadata uniquement, fermeture',()=>assert.deepEqual(calls,['new','connect','db','ping','metadata','close']));
  await assert.rejects(probe({...env,RENDER_GIT_BRANCH:'main'},class{constructor(){assert.fail('client ne doit pas etre cree');}},fixtureAtlas),e=>e.safeCode==='REFUS_ENVIRONNEMENT');
  n++; console.log('OK : refus avant connexion');
  check('aucune fuite du message brut',()=>assert.equal(safeError(new Error(env.MONGO_URI)),'ERREUR_CONNEXION_NON_DETAILLEE'));
  console.log(`${n} controles locaux OK ; pilote MongoDB simule, aucun reseau.`);
}
if(require.main===module){
  (process.argv[2]==='--self-test'?selfTest():main()).catch(e=>{console.error('V365I-A ECHEC : '+safeError(e));process.exitCode=1;});
}
