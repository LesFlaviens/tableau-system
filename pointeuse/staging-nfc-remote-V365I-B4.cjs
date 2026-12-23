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

// Exact same AES-CMAC / SDM format as the audited server.js, with ONLY fresh fictitious keys.
function cmac(key,message){
  const aes=block=>{const c=crypto.createCipheriv('aes-128-ecb',key,null);c.setAutoPadding(false);return Buffer.concat([c.update(block),c.final()]);};
  const xor=(a,b)=>Buffer.from(a.map((x,i)=>x^b[i]));
  const dbl=a=>{const out=Buffer.alloc(16);let carry=0;for(let i=15;i>=0;i--){out[i]=((a[i]<<1)|carry)&255;carry=a[i]>>>7;}if(carry)out[15]^=0x87;return out;};
  const k1=dbl(aes(Buffer.alloc(16))),k2=dbl(k1),complete=message.length>0&&message.length%16===0;
  const n=Math.max(1,Math.ceil(message.length/16));let last=Buffer.alloc(16),state=Buffer.alloc(16);
  message.copy(last,0,(n-1)*16);if(!complete)last[message.length%16]=0x80;
  last=xor(last,complete?k1:k2);
  for(let i=0;i<n-1;i++)state=aes(xor(state,message.subarray(i*16,i*16+16)));
  return aes(xor(state,last));
}
function expectedMac(key,uid,counter){
  const le=Buffer.alloc(3);le.writeUIntLE(counter,0,3);
  const session=cmac(key,Buffer.concat([Buffer.from('3cc300010080','hex'),Buffer.from(uid,'hex'),le]));
  return Buffer.from([...cmac(session,Buffer.alloc(0))].filter((_,i)=>i%2===1));
}
function equalText(a,b){
  if(typeof a!=='string'||typeof b!=='string')return false;
  const x=Buffer.from(a),y=Buffer.from(b);
  return x.length===y.length&&crypto.timingSafeEqual(x,y);
}

const API='/api/rh/nfc/v357',TENANT='testenfc';
const ORIGIN='https://'+SERVICE+'.onrender.com';
const MAX_BODY=2048;
const validToken=t=>typeof t==='string'&&/^[a-f0-9]{48}$/.test(t);
const exact=(v,keys)=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&
  Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
function newRun(token){
  if(!validToken(token))fail('CODE_TEST_ABSENT_OU_INVALIDE');
  // Domain-separated derivation ONLY for fictitious fixtures, never production keys.
  const derive=label=>crypto.createHmac('sha256',Buffer.from(token,'hex')).update('iCHEF B4 FICTIF '+label).digest();
  const runId=derive('run').subarray(0,16).toString('hex');
  const marks={runId,marker:MARK},prefix='tt-b4:'+runId+':';
  const badge={letter:'A',uid:derive('uid').subarray(0,7).toString('hex').toUpperCase(),key:derive('key').subarray(0,16),staffId:'staff-fictif'};
  const doc=(kind,id,fields={})=>({_id:prefix+id,...marks,kind,...fields});
  const filter=(kind,id)=>({_id:prefix+id,...marks,kind});
  const scope={...marks,_id:{$regex:'^'+prefix},kind:{$in:KINDS}};
  const proof=(badge,counter)=>({uid:badge.uid,ctr:counter.toString(16).padStart(6,'0').toUpperCase(),mac:expectedMac(badge.key,badge.uid,counter).toString('hex').toUpperCase()});
  return {runId,marks,prefix,badges:[badge],tokens:[{id:'terminal-fictif',token}],doc,filter,scope,proof};
}
async function transaction(client,fn){
  const session=client.startSession();
  try{return await session.withTransaction(()=>fn({session}),TX_OPTIONS);}
  finally{await session.endSession();}
}
const control=run=>run.filter('CONTROL','control');
async function initialize(client,col,run){
  // Explicit control doc also creates the test collection before any transaction.
  try{await col.updateOne(control(run),{$setOnInsert:{...run.doc('CONTROL','control'),state:'NEW',revision:0}},
    {upsert:true,writeConcern:{w:'majority'}});}
  catch(e){if(e?.code!==11000)throw e;}
  await transaction(client,async opts=>{
    const c=await col.findOne(control(run),opts);
    if(!c||!['NEW','ACTIVE','CLOSED'].includes(c.state))fail('FIXTURE_INVALIDE');
    if(c.state!=='NEW')return;
    const changed=await col.updateOne({...control(run),state:'NEW'},{$set:{state:'ACTIVE'},$inc:{revision:1}},opts);
    if(changed.matchedCount!==1)fail('CONFLIT_TEST');
    const [b]=run.badges;
    await col.insertMany([
      run.doc('BADGE','badge-'+b.uid,{staffId:b.staffId,counter:0,revoked:false}),
      run.doc('STAFF',b.staffId,{name:'COLLABORATEUR FICTIF B4',onDuty:false,lastAt:null,active:true,revision:0})
    ],opts);
  });
}
async function lockActive(col,run,opts){
  // Every punch and cleanup writes the same control document in its transaction.
  // Thus cleanup cannot race a late punch even during overlapping deployments.
  const changed=await col.updateOne({...control(run),state:'ACTIVE'},{$inc:{revision:1}},opts);
  if(changed.matchedCount!==1)fail('TEST_FERME');
}
function verifiedInput(run,token,proof){
  const terminal=run.tokens.find(x=>equalText(token,x.token));
  if(!terminal)fail('BORNE_REFUSEE');
  if(!proof||typeof proof!=='object'||Array.isArray(proof)||Object.keys(proof).length!==3||
     typeof proof.uid!=='string'||typeof proof.ctr!=='string'||typeof proof.mac!=='string'||
     !/^[A-F0-9]{14}$/.test(proof.uid)||!/^[A-F0-9]{6}$/.test(proof.ctr)||!/^[A-F0-9]{16}$/.test(proof.mac))fail('PREUVE_REFUSEE');
  const badge=run.badges.find(x=>x.uid===proof.uid);
  const counter=parseInt(proof.ctr,16);
  if(!badge||counter!==1||
    !crypto.timingSafeEqual(expectedMac(badge.key,proof.uid,counter),Buffer.from(proof.mac,'hex')))fail('PREUVE_REFUSEE');
  return {terminal,badge,counter};
}
// Moteur transactionnel B2/B3, restreint ici a un seul badge et compteur fictifs.
async function commitPunch(client,col,run,token,proof,now){
  const {terminal,badge,counter}=verifiedInput(run,token,proof);
  if(!Number.isSafeInteger(now)||now<1)fail('HORLOGE_TEST_INVALIDE');
  const badgeId='badge-'+badge.uid, staffId=badge.staffId;
  const receiptId='receipt-'+badge.uid+'-'+counter;
  const punchId=run.prefix+'punch-'+badge.uid+'-'+counter;
  const session=client.startSession();
  try {
    return await session.withTransaction(async()=>{
      const opts={session};
      await lockActive(col,run,opts);
      const b=await col.findOne(run.filter('BADGE',badgeId),opts);
      const staff=await col.findOne(run.filter('STAFF',staffId),opts);
      if(!b||b.revoked||b.staffId!==staffId||!staff||!staff.active)fail('IDENTITE_REFUSEE');
      // Exact same proof, valid terminal, same owner: return the committed receipt unchanged.
      const prior=await col.findOne(run.filter('RECEIPT',receiptId),opts);
      if(prior){
        if(prior.terminalId!==terminal.id||prior.staffId!==staffId)fail('REJEU_AUTRE_BORNE');
        return prior.result;
      }
      if(counter<=b.counter)fail('COMPTEUR_REJOUÉ');
      const advance=await col.updateOne({...run.filter('BADGE',badgeId),counter:b.counter,revoked:false},
        {$set:{counter}},opts);
      if(advance.matchedCount!==1)fail('CONFLIT_BADGE');
      // A refusal inside the cooldown consumes the cryptographic read AND stores a stable
      // refusal, so replaying that exact proof later cannot toggle presence.
      if(staff.lastAt!==null && now-staff.lastAt<60000){
        const result={success:false,code:'POINTAGE_RECENT'};
        await col.insertOne(run.doc('RECEIPT',receiptId,{terminalId:terminal.id,staffId,counter,result}),opts);
        return result;
      }
      const punchType=staff.onDuty?'SORTIE':'ENTRÉE';
      const punch={id:punchId,staffId,staffName:staff.name,type:punchType,timestamp:now,pointageMode:'BADGE_SDM360',tenantID:'testenfc'};
      const result={success:true,punchType,punch,onDuty:punchType==='ENTRÉE'};
      const update=await col.updateOne({...run.filter('STAFF',staffId),revision:staff.revision,active:true},
        {$set:{lastAt:now,onDuty:result.onDuty},$inc:{revision:1}},opts);
      if(update.matchedCount!==1)fail('CONFLIT_STAFF');
      await col.insertOne(run.doc('ARCHIVE','archive-'+receiptId,{punch}),opts);
      await col.insertOne(run.doc('AUDIT','audit-'+receiptId,{punchId,operation:'CREATE_SYNTHETIC'}),opts);
      await col.insertOne(run.doc('RECEIPT',receiptId,{terminalId:terminal.id,staffId,counter,result}),opts);
      return result;
    },TX_OPTIONS);
  } finally {await session.endSession();}
}

async function audit(client,col,run){
  return transaction(client,async opts=>{
    const c=await col.findOne(control(run),opts);
    if(!c)fail('FIXTURE_INVALIDE');
    const count=kind=>col.countDocuments({...run.scope,kind},opts);
    const [b]=run.badges;
    const staff=await col.findOne(run.filter('STAFF',b.staffId),opts);
    return {success:true,runId:run.runId,state:c.state,archives:await count('ARCHIVE'),
      audits:await count('AUDIT'),recus:await count('RECEIPT'),
      documents:await col.countDocuments(run.scope,opts),onDuty:staff?.onDuty===true};
  });
}
async function cleanup(client,col,run){
  await transaction(client,async opts=>{
    const c=await col.findOne(control(run),opts);
    if(!c)fail('FIXTURE_INVALIDE');
    if(c.state==='CLOSED')return;
    await lockActive(col,run,opts);
    await col.deleteMany(run.scope,opts);
    await col.updateOne(control(run),{$set:{state:'CLOSED'}},opts);
  });
  const state=await audit(client,col,run);
  if(state.documents!==0||state.state!=='CLOSED')fail('NETTOYAGE_INCOMPLET');
  return state;
}
function fakeDatabase(){
  let docs=new Map(), pending=Promise.resolve();
  const copy=v=>structuredClone(v);
  const matches=(o,f)=>!!o&&Object.entries(f).every(([k,v])=>{
    if(v&&typeof v==='object'){
      if('$regex'in v)return new RegExp(v.$regex).test(o[k]);
      if('$in'in v)return v.$in.includes(o[k]);
    }return o[k]===v;
  });
  const store=opts=>opts?.session?.view||docs;
  const add=(d,opts)=>{const s=store(opts);if(s.has(d._id))throw Error('duplicate');s.set(d._id,copy(d));};
  const col={
    insertMany:async(xs,o)=>{for(const x of xs)add(x,o);},
    insertOne:async(x,o)=>add(x,o),
    findOne:async(f,o)=>{const x=[...store(o).values()].find(d=>matches(d,f));return x?copy(x):null;},
    updateOne:async(f,u,o)=>{const s=store(o),x=[...s.values()].find(d=>matches(d,f));if(!x&&o?.upsert){const d={...f,...u.$setOnInsert};add(d,o);return {matchedCount:0,upsertedCount:1};}if(!x)return {matchedCount:0};Object.assign(x,copy(u.$set||{}));for(const[k,v]of Object.entries(u.$inc||{}))x[k]+=v;return {matchedCount:1};},
    deleteMany:async(f,o)=>{const s=store(o);for(const [id,d]of s)if(matches(d,f))s.delete(id);},
    countDocuments:async(f,o)=>[...store(o).values()].filter(d=>matches(d,f)).length
  };
  const client={startSession(){const s={view:null,async withTransaction(fn){
    const last=pending;let release;pending=new Promise(r=>release=r);await last;s.view=copy(docs);
    try{const r=await fn();docs=s.view;return r;}finally{s.view=null;release();}
  },async endSession(){}};return s;}};
  return {client,col};
}

function json(res,status,value){
  if(res.destroyed)return;
  res.writeHead(status,{'Content-Type':'application/json; charset=utf-8',
    'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  res.end(JSON.stringify(value));
}
function refusal(res,status,code){return json(res,status,{success:false,code});}
function readJSON(req){
  return new Promise((resolve,reject)=>{
    let size=0,parts=[],tooLarge=false;
    req.on('data',part=>{
      size+=part.length;
      if(size>MAX_BODY){tooLarge=true;parts=[];}
      else if(!tooLarge)parts.push(part);
    });
    req.on('error',reject);
    req.on('aborted',()=>reject(new Error('REQUEST_ABORTED')));
    req.on('end',()=>{
      if(tooLarge){const e=new Error('BODY_TOO_LARGE');e.safeCode='BODY_TOO_LARGE';return reject(e);}
      try{resolve(JSON.parse(Buffer.concat(parts).toString('utf8')));}
      catch(_){const e=new Error('INVALID_JSON');e.safeCode='INVALID_JSON';reject(e);}
    });
  });
}
async function listen(server,port,host){
  await new Promise((resolve,reject)=>{
    server.once('error',reject);
    server.listen(port,host,()=>{server.removeListener('error',reject);resolve();});
  });
  return server.address().port;
}
async function closeServer(server){
  if(!server.listening)return;
  await new Promise((resolve,reject)=>{
    server.close(e=>e?reject(e):resolve());
    if(typeof server.closeIdleConnections==='function')server.closeIdleConnections();
  });
}
function request(port,payload,opts={}){
  const raw=opts.raw===undefined?JSON.stringify(payload):opts.raw;
  const body=Buffer.from(raw||'');
  return new Promise((resolve,reject)=>{
    const req=http.request({hostname:'127.0.0.1',port,path:opts.path||API,
      method:opts.method||'POST',agent:false,
      headers:{'Content-Type':'application/json','Content-Length':body.length,...opts.headers}},res=>{
      const parts=[];let n=0;
      res.on('data',part=>{n+=part.length;if(n>32768){res.destroy();reject(Error('REPLY_TOO_LARGE'));}else parts.push(part);});
      res.on('error',reject);res.on('aborted',()=>reject(Error('REPLY_ABORTED')));
      res.on('end',()=>{try{resolve({status:res.statusCode,body:JSON.parse(Buffer.concat(parts).toString())});}
        catch(e){reject(e);}});
    });
    req.on('error',reject);req.setTimeout(60000,()=>req.destroy(Error('REQUEST_TIMEOUT')));
    req.end(body);
  });
}
function safeError(e){
  if(['REFUS_ENVIRONNEMENT','REFUS_URI','REFUS_OPTIONS_URI','COLLECTION_TEST_ABSENTE','PING_REFUSE','NETTOYAGE_INCOMPLET','CODE_TEST_ABSENT_OU_INVALIDE'].includes(e?.safeCode))return e.safeCode;
  if(e?.code===13)return 'PERMISSIONS_A_VERIFIER';
  if(e?.code===18||e?.code===8000)return 'ATLAS_CONNEXION_OU_PERMISSION_A_VERIFIER';
  if(e?.code==='MODULE_NOT_FOUND')return 'DEPENDANCE_ABSENTE';
  if(e?.name==='MongoServerSelectionError')return 'RESEAU_DNS_TLS_A_VERIFIER';
  if(e?.code===20||e?.code===263)return 'TRANSACTIONS_NON_DISPONIBLES_A_VERIFIER';
  if(e?.code==='ERR_ASSERTION')return 'CONTROLE_NON_VALIDE';
  if(e?.code==='EADDRINUSE')return 'PORT_HTTP_INDISPONIBLE';
  return 'ERREUR_NON_DETAILLEE';
}

function createApi(client,col,run,log=console.log){
  const handler=async(req,res)=>{
    if(req.method==='GET'&&req.url==='/'){
      res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store',
        'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
        'Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"});
      return res.end(HTML);
    }
    if(['GET','HEAD'].includes(req.method)&&req.url==='/healthz')return json(res,200,{service:'iCHEF STAGING ONLY',version:'V365I-B4',mode:'SIMULATION'});
    if(req.url!==API)return refusal(res,404,'ROUTE_INCONNUE');
    if(req.method!=='POST')return refusal(res,405,'METHODE_REFUSEE');
    if(req.headers.origin!==undefined&&req.headers.origin!==ORIGIN)return refusal(res,403,'ORIGINE_REFUSEE');
    if(!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(req.headers['content-type']||'')||req.headers['content-encoding']!==undefined)return refusal(res,415,'FORMAT_REFUSE');
    if(Number(req.headers['content-length']||0)>MAX_BODY)return refusal(res,413,'REQUETE_TROP_LONGUE');
    let b;try{b=await readJSON(req);}catch(e){return refusal(res,e.safeCode==='BODY_TOO_LARGE'?413:400,'REQUETE_REFUSEE');}
    if(!b||typeof b!=='object'||Array.isArray(b)||b.tenantID!==TENANT)return refusal(res,403,'ETABLISSEMENT_REFUSE');
    if(!validToken(b.terminalToken)||!equalText(b.terminalToken,run.tokens[0].token))return refusal(res,403,'BORNE_REFUSEE');
    const op=b.op;
    if(!['terminalCheck361B','prepareB4','oneTouch360','auditB4','cleanupB4'].includes(op)||
      !exact(b,op==='oneTouch360'?['tenantID','op','terminalToken','proof']:['tenantID','op','terminalToken']))
      return refusal(res,400,'REQUETE_REFUSEE');
    try{
      if(op==='terminalCheck361B'){
        const c=await col.findOne(control(run));
        if(!c)fail('FIXTURE_INVALIDE');
        return json(res,200,{success:true,authorized:c.state==='ACTIVE',tenantID:TENANT,protocol:'361B',version:'V365I-B4',runId:run.runId,state:c.state});
      }
      if(op==='auditB4')return json(res,200,await audit(client,col,run));
      if(op==='cleanupB4'){
        const result=await cleanup(client,col,run);log('V365I-B4 NETTOYAGE OK : donnees fictives supprimees, cycle ferme.');
        return json(res,200,result);
      }
      if(op==='prepareB4'){
        const c=await col.findOne(control(run));if(c?.state!=='ACTIVE')fail('TEST_FERME');
        return json(res,200,{success:true,runId:run.runId,proof:run.proof(run.badges[0],1)});
      }
      const r=await commitPunch(client,col,run,b.terminalToken,b.proof,Date.now());
      // No proof, token, URI, names, dates of real persons or external inputs in logs.
      log('V365I-B4 RECU OK : pointage fictif confirme ou restitue.');
      return json(res,r.success?200:409,r);
    }catch(e){
      const status={PREUVE_REFUSEE:403,BORNE_REFUSEE:403,IDENTITE_REFUSEE:403,TEST_FERME:409,
        REJEU_AUTRE_BORNE:409,'COMPTEUR_REJOUÉ':409}[e?.safeCode];
      return refusal(res,status||503,status?e.safeCode:'POINTAGE_NON_CONFIRME');
    }
  };
  const server=http.createServer((req,res)=>{handler(req,res).catch(()=>refusal(res,503,'POINTAGE_NON_CONFIRME'));});
  server.requestTimeout=15000;server.headersTimeout=10000;server.keepAliveTimeout=1000;server.maxHeadersCount=40;
  return server;
}

const HTML=String.raw`<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>iCHEF Time Trust | B4</title>
<style>
:root{color-scheme:light;--ink:#132d35;--muted:#526773;--accent:#176347}
*{box-sizing:border-box}body{margin:0;background:#eef3f3;color:var(--ink);font:16px system-ui,sans-serif}
main{max-width:660px;margin:auto;padding:22px 18px 40px}header{padding:12px 0 20px}
.brand{font-weight:750;letter-spacing:.06em;font-size:17px}h1{font-size:30px;line-height:1.15;margin:12px 0}
p{line-height:1.5;margin:8px 0;color:var(--muted)}section{background:white;border:1px solid #d4e0df;padding:20px;border-radius:15px;margin-bottom:14px}
h2{font-size:20px;margin:0 0 14px}label{display:block;font-weight:650;margin-bottom:8px}input,button{font:inherit;width:100%;min-height:49px;border-radius:9px}
input{border:1px solid #9bb0b3;padding:8px 12px;margin-bottom:12px}button{border:0;background:#183b44;color:white;font-weight:650;padding:11px;margin-top:8px;cursor:pointer}
button.secondary{background:#edf2f2;color:var(--ink);border:1px solid #bccccc}button.danger{color:#8b2532;border:1px solid #dfb7bf;background:#fff}
button:disabled{opacity:.48;cursor:not-allowed}.status{margin:0 0 12px;padding:14px;background:#e8f1ec;border-radius:10px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.5;font-weight:600}
small{display:block;color:var(--muted);margin-top:10px}
</style></head><body><main><header><div class="brand">iCHEF · TIME TRUST</div><h1>Simulateur NFC</h1><p>V365I-B4 · STAGING exclusivement. Un badge fictif, aucun collaborateur réel.</p></header>
<section><h2>Connexion de test</h2><label for="token">Code B4</label>
<input type="password" autocomplete="off" spellcheck="false" id="token" placeholder="Code de test dédié">
<button id="connect">Connecter</button><small>Le code reste dans cette page. Ne pas utiliser de code de production.</small></section>
<section><h2>Pointage virtuel</h2><div id="status" class="status" role="status" aria-live="polite">Connecte la borne de test.</div>
<button id="punch" disabled>Simuler un badge et ignorer le reçu</button>
<button id="recover" disabled>Récupérer le pointage en attente</button>
<button id="audit" class="secondary" disabled>Vérifier les écritures</button>
<button id="clean" class="danger" disabled>Clôturer et nettoyer le test</button>
<small>Après la simulation, ferme puis rouvre la page. Reconnecte-toi avec le même code et récupère le reçu. Aucun second badge nécessaire.</small></section></main>
<script>
'use strict';
const $=id=>document.getElementById(id),storageKey='ichef-b4-pending-v1',origin='https://tableau-system-staging.onrender.com';
let token='',runId='',active=false,busy=false,verified=false;
const setStatus=t=>$('status').textContent=t;
function load(){const s=localStorage.getItem(storageKey);return s?JSON.parse(s):null}
function same(p){return p&&p.runId===runId&&p.proof&&/^[A-F0-9]{14}$/.test(p.proof.uid)&&p.proof.ctr==='000001'&&/^[A-F0-9]{16}$/.test(p.proof.mac)}
function store(p){localStorage.setItem(storageKey,JSON.stringify(p));if(!same(load()))throw Error('Sauvegarde non confirmée. Aucun envoi.')}
function redraw(){
  let pending=false;try{pending=!!load()}catch(_){pending=true}
  $('connect').disabled=busy;$('punch').disabled=busy||!active||pending||verified;
  $('recover').disabled=busy||!active||!pending;$('audit').disabled=busy||!runId;
  $('clean').disabled=busy||!runId||!verified||pending;
}
async function rpc(op,extra={}){
  if(location.origin!==origin)throw Error('Hôte non STAGING refusé.');
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),90000);
  try{
    const r=await fetch('/api/rh/nfc/v357',{method:'POST',redirect:'error',cache:'no-store',
      credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({tenantID:'testenfc',op,terminalToken:token,...extra}),signal:controller.signal});
    const d=await r.json();
    if(!r.ok||d.success!==true)throw Error('Requête non confirmée : '+(typeof d.code==='string'?d.code:'HTTP'));
    return d;
  }finally{clearTimeout(timer)}
}
function checkedReceipt(d){
  const p=d.punch;
  if(d.punchType!=='ENTRÉE'||!p||p.type!=='ENTRÉE'||p.tenantID!=='testenfc'||p.staffName!=='COLLABORATEUR FICTIF B4'||
    p.pointageMode!=='BADGE_SDM360'||typeof p.id!=='string'||!p.id.startsWith('tt-b4:'+runId+':')||
    !Number.isSafeInteger(p.timestamp)||p.timestamp<1000000000000||d.onDuty!==true)throw Error('Reçu invalide. En attente conservée.');
  return p;
}
async function guarded(fn){
  if(busy)return;busy=true;redraw();
  try{await fn()}catch(e){setStatus(e.message||'Non confirmé. Ne pas effectuer de nouveau passage.')}
  finally{busy=false;redraw()}
}
$('connect').onclick=()=>guarded(async()=>{
  active=false;runId='';verified=false;token=$('token').value.trim();$('token').value='';
  if(!/^[a-f0-9]{48}$/.test(token))throw Error('Code B4 incorrect.');
  const r=await rpc('terminalCheck361B');
  if(r.version!=='V365I-B4'||r.tenantID!=='testenfc'||r.protocol!=='361B'||!/^[a-f0-9]{32}$/.test(r.runId))throw Error('Serveur B4 non confirmé.');
  runId=r.runId;const p=load();if(p&&!same(p))throw Error('En attente locale d’un autre cycle. Ne pas écraser le fichier.');
  active=r.authorized===true&&r.state==='ACTIVE';
  if(!active){setStatus('Cycle clôturé. Aucun pointage autorisé.');return}
  const a=await rpc('auditB4');
  if(a.archives===1&&!p){ // Recoverable even if browser storage was cleared.
    const f=await rpc('prepareB4');store({runId,proof:f.proof});
    setStatus('Un reçu existe déjà. Clique sur Récupérer le pointage.');return;
  }
  setStatus(p?'Pointage en attente détecté. Clique sur Récupérer le pointage.':'Borne de test connectée. Prête pour un badge virtuel.');
});
$('punch').onclick=()=>guarded(async()=>{
  if(!active||load())throw Error('Un passage est déjà en attente.');
  const f=await rpc('prepareB4');if(f.runId!==runId)throw Error('Cycle incorrect.');
  const pending={runId,proof:f.proof};if(!same(pending))throw Error('Preuve fictive invalide.');
  store(pending); // Durable browser journal BEFORE first network submission.
  setStatus('Envoi en cours…');
  try{await rpc('oneTouch360',{proof:pending.proof});
    setStatus('Réponse volontairement ignorée. Ferme et rouvre cette page, puis reconnecte-toi.');
  }catch(_){setStatus('Réponse non confirmée. Ferme et rouvre la page, puis récupère le pointage.')}
});
$('recover').onclick=()=>guarded(async()=>{
  const p=load();if(!same(p)||!active)throw Error('En attente non valide.');
  const d=await rpc('oneTouch360',{proof:p.proof}),r=checkedReceipt(d);
  const a=await rpc('auditB4');if(a.archives!==1||a.audits!==1||a.recus!==1||!a.onDuty)throw Error('Cohérence non confirmée. En attente conservée.');
  verified=true;localStorage.removeItem(storageKey);
  setStatus('ENTRÉE CONFIRMÉE — COLLABORATEUR FICTIF B4\n'+new Date(r.timestamp).toLocaleString('fr-FR')+'\n1 pointage · 1 archive · 1 audit · 1 reçu');
});
$('audit').onclick=()=>guarded(async()=>{
  const a=await rpc('auditB4');
  setStatus('État : '+a.state+'\n'+a.archives+' archive(s) · '+a.audits+' audit(s) · '+a.recus+' reçu(s)\n'+a.documents+' document(s) fictif(s)');
});
$('clean').onclick=()=>guarded(async()=>{
  if(!verified||load())throw Error('Récupère le pointage avant de nettoyer.');
  if(!confirm('Clôturer ce cycle et supprimer uniquement ses données fictives ?'))return;
  const a=await rpc('cleanupB4');if(a.state!=='CLOSED'||a.documents!==0)throw Error('Nettoyage non confirmé.');
  active=false;verified=false;setStatus('NETTOYAGE OK — cycle clôturé. Aucun pointage supplémentaire possible.');
});
try{if(load())setStatus('Un pointage en attente est conservé sur cet appareil. Reconnecte-toi.');}
catch(_){setStatus('Stockage local indisponible. Aucun envoi autorisé.')}
redraw();
</script></body></html>`;

let phase='VERROUILLAGE';
async function main(){
  const uri=validate(process.env),run=newRun(process.env.TT_B4_TEST_TOKEN);
  const port=Number(process.env.PORT||10000);
  if(!Number.isInteger(port)||port<1||port>65535)fail('REFUS_ENVIRONNEMENT');
  phase='CONNEXION';
  const {MongoClient}=require(path.join(__dirname,'.tt-v365i-deps','node_modules','mongodb'));
  const client=new MongoClient(uri,{tls:true,tlsAllowInvalidCertificates:false,tlsAllowInvalidHostnames:false,
    serverSelectionTimeoutMS:15000,connectTimeoutMS:10000,socketTimeoutMS:20000,maxPoolSize:4,minPoolSize:0,retryReads:true});
  try{
    await client.connect();const db=client.db(DB);
    phase='PING';if((await db.command({ping:1}))?.ok!==1)fail('PING_REFUSE');
    phase='METADONNEES';
    if(!(await db.listCollections({name:'staging_setup'},{nameOnly:true,maxTimeMS:5000}).toArray()).some(c=>c.name==='staging_setup'))fail('COLLECTION_TEST_ABSENTE');
    phase='FIXTURE';const col=db.collection(COLLECTION);
    await initialize(client,col,run);
    phase='HTTP';const server=createApi(client,col,run);
    await listen(server,port,'0.0.0.0');
    console.log('V365I-B4 STAGING PRET : simulateur distant, un pointage fictif maximum par code.');
    const stop=async()=>{await closeServer(server);await client.close();};
    process.once('SIGTERM',()=>{stop().catch(()=>{process.exitCode=1;});});
  }catch(e){await client.close();throw e;}
}
async function selfTest(){
  const env={RENDER:'true',RENDER_SERVICE_NAME:SERVICE,RENDER_EXTERNAL_HOSTNAME:SERVICE+'.onrender.com',RENDER_GIT_BRANCH:BRANCH,
    MONGO_URI:'mongodb+srv://user:fake%40p@fixture.mongodb.net/'+DB+'?authSource=admin&retryWrites=true&w=majority'};
  const fixture=fingerprint('user','fixture.mongodb.net');
  assert.ok(validate(env,fixture));
  for(const patch of [{RENDER_GIT_BRANCH:'main'},{RENDER_SERVICE_NAME:'tableau-system'},{RENDER_EXTERNAL_HOSTNAME:'tableau-system.onrender.com'},
    {MONGO_URI:env.MONGO_URI.replace(DB,'production')},{MONGO_URI:env.MONGO_URI.replace('fixture.mongodb.net','different.mongodb.net')},
    {MONGO_URI:env.MONGO_URI+'&tls=false'},{MONGO_URI:env.MONGO_URI+'&authSource=admin'}])assert.throws(()=>validate({...env,...patch},fixture));
  assert.throws(()=>validate(env));assert.throws(()=>newRun(''));
  const {client,col}=fakeDatabase(),token=crypto.randomBytes(24).toString('hex'),run=newRun(token);
  const auth=op=>({tenantID:TENANT,op,terminalToken:token});
  let server,n=0,port;
  const check=async(label,fn)=>{await fn();n++;console.log('V365I-B4 OK : '+label);};
  const start=async()=>{server=createApi(client,col,newRun(token),()=>{});port=await listen(server,0,'127.0.0.1');};
  const call=(op,extra={},opts)=>request(port,{...auth(op),...extra},opts);
  const ok=r=>{assert.equal(r.status,200);assert.equal(r.body.success,true);return r.body;};
  try{
    await initialize(client,col,run);await start();
    await check('connexion initiale et environnement verrouille',async()=>{
      const a=ok(await call('terminalCheck361B'));assert.equal(a.authorized,true);assert.equal(a.runId,run.runId);
      assert.equal((await call('terminalCheck361B',{terminalToken:'0'.repeat(48)})).status,403);
      assert.equal((await call('prepareB4',{tenantID:'production'})).status,403);
      assert.equal((await call('prepareB4',{}, {headers:{Origin:'https://evil.invalid'}})).status,403);
    });
    const f=ok(await call('prepareB4')),proof=f.proof;
    await check('preuve fixe et champs additionnels refuses',async()=>{
      assert.deepEqual(ok(await call('prepareB4')).proof,proof);
      assert.equal((await call('oneTouch360',{proof,now:42})).status,400);
      const wrong=run.proof(run.badges[0],2);
      assert.equal((await call('oneTouch360',{proof:wrong})).status,403);
      assert.equal(ok(await call('auditB4')).archives,0);
    });
    let original;
    await check('deux requetes concurrentes : un recu et une seule ecriture',async()=>{
      const [x,y]=await Promise.all([call('oneTouch360',{proof}),call('oneTouch360',{proof})]);
      original=ok(x);assert.deepEqual(original,ok(y));assert.equal(original.punchType,'ENTRÉE');
    });
    await check('redemarrage du serveur : identite et recu conserves',async()=>{
      await closeServer(server);await initialize(client,col,newRun(token));await start();
      assert.deepEqual(ok(await call('oneTouch360',{proof})),original);
      const a=ok(await call('auditB4'));assert.equal(a.archives,1);assert.equal(a.audits,1);assert.equal(a.recus,1);assert.equal(a.onDuty,true);
    });
    await check('nettoyage atomique face a un rejeu',async()=>{
      const [x,y]=await Promise.all([call('cleanupB4'),call('oneTouch360',{proof})]);
      assert.equal(ok(x).documents,0);assert.ok([200,409].includes(y.status));
      assert.equal(ok(await call('auditB4')).documents,0);
    });
    await check('cycle ferme persistant apres redemarrage',async()=>{
      await closeServer(server);await initialize(client,col,newRun(token));await start();
      assert.equal(ok(await call('terminalCheck361B')).authorized,false);
      assert.equal((await call('oneTouch360',{proof})).status,409);
      assert.equal(ok(await call('auditB4')).documents,0);
      assert.equal(ok(await call('cleanupB4')).state,'CLOSED');
    });
  }finally{if(server)await closeServer(server);}
  console.log('V365I-B4 SIMULATION OK : '+n+' groupes HTTP, 10 verrous, stockage simule.');
}
if(require.main===module)(process.argv[2]==='--self-test'?selfTest():main()).catch(e=>{
  console.error('V365I-B4 ECHEC : '+safeError(e)+' | PHASE='+phase);process.exitCode=1;
});



