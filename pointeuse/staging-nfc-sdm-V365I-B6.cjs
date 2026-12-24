'use strict';
// iCHEF TIME TRUST V365I-B6 : essai SDM AES-CMAC et HTTP transactionnel SYNTHETIQUE sur STAGING.
// Profil B5 choisi : PICCData chiffre C7 (UID 7 octets + compteur 3 octets),
// SDMMACInputOffset == SDMMACOffset. NXP AN12196 rev. 2.0, tableaux 4 et 5.
// https://www.nxp.com/docs/en/application-note/AN12196.pdf
// Aucune personnalisation de puce, aucun secret reel, aucune interface de production.
// Ne charge ni server.js, ni dotenv, ni les collections RH.
// Ecrit exclusivement dans tt_v365i_b6_probe de ichef_time_trust_test.
// Aucun pointage reel, aucun endpoint public d'ecriture, aucune cle reelle.
// Route dediee au banc B6; simulation SDM sur 127.0.0.1 seulement.
// Serveur public: statut generique en lecture seule, apres nettoyage.
// --self-test : stockage simule en memoire, sans MongoDB ni reseau externe.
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
const COLLECTION='tt_v365i_b6_probe';
const MARK='ICHEF_STAGING_SYNTHETIC_V365I_B6';
const KINDS=['BADGE','STAFF','RECEIPT','ARCHIVE','AUDIT'];
const TX_OPTIONS={readPreference:'primary',readConcern:{level:'snapshot'},writeConcern:{w:'majority'},maxCommitTimeMS:10000};

// AES-CMAC repris du banc B3 ; verification independante par vecteur NXP public.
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
// Valide un seul profil, sans options ou cles fournies par le client.
function decodePICC(metaKey,picc){
  if(typeof picc!=='string'||!/^[A-F0-9]{32}$/.test(picc))fail('PREUVE_REFUSEE');
  const c=crypto.createDecipheriv('aes-128-cbc',metaKey,Buffer.alloc(16));
  c.setAutoPadding(false);
  const plain=Buffer.concat([c.update(Buffer.from(picc,'hex')),c.final()]);
  if(plain[0]!==0xc7)fail('PREUVE_REFUSEE');
  return {uid:plain.subarray(1,8).toString('hex').toUpperCase(),counter:plain.readUIntLE(8,3)};
}
// Utilise seulement des cles de test generees pour cette execution.
// Ne jamais appeler cette fonction avec des cles de badges reels.
function syntheticPICC(metaKey,uid,counter,tag=0xc7){
  const plain=Buffer.alloc(16);
  plain[0]=tag;Buffer.from(uid,'hex').copy(plain,1);plain.writeUIntLE(counter,8,3);
  crypto.randomBytes(5).copy(plain,11);
  const c=crypto.createCipheriv('aes-128-cbc',metaKey,Buffer.alloc(16));
  c.setAutoPadding(false);
  return Buffer.concat([c.update(plain),c.final()]).toString('hex').toUpperCase();
}
function checkPublishedVector(){
  const z=Buffer.alloc(16); // exclusivement vecteur public NXP
  const {uid,counter}=decodePICC(z,'EF963FF7828658A599F3041510671E88');
  assert.equal(uid,'04DE5F1EACC040');assert.equal(counter,61);
  assert.equal(expectedMac(z,uid,counter).toString('hex').toUpperCase(),'94EED9EE65337086');
  assert.equal(cmac(Buffer.from('2b7e151628aed2a6abf7158809cf4f3c','hex'),Buffer.alloc(0)).toString('hex'),'bb1d6929e95937287fa37d129b756746');
}
function equalText(a,b){
  if(typeof a!=='string'||typeof b!=='string')return false;
  const x=Buffer.from(a),y=Buffer.from(b);
  return x.length===y.length&&crypto.timingSafeEqual(x,y);
}
function newRun(){
  const runId=crypto.randomBytes(16).toString('hex');
  const marks={runId,marker:MARK};
  const prefix='tt-b6:'+runId+':';
  const uid=()=>crypto.randomBytes(7).toString('hex').toUpperCase();
  const metaKey=crypto.randomBytes(16);
  const badges=['A','B'].map(letter=>({letter,uid:uid(),key:crypto.randomBytes(16),staffId:'staff-'+letter}));
  if(badges[0].uid===badges[1].uid)fail('FIXTURE_INVALIDE');
  const tokens=['1','2'].map(letter=>({id:'terminal-'+letter,token:crypto.randomBytes(24).toString('hex')}));
  const doc=(kind,id,fields={})=>({_id:prefix+id,...marks,kind,...fields});
  const filter=(kind,id)=>({_id:prefix+id,...marks,kind});
  const scope={...marks,_id:{$regex:'^'+prefix},kind:{$in:KINDS}};
  const cache=new Map();
  const proof=(badge,counter)=>{
    const id=badge.uid+':'+counter;
    if(!cache.has(id))cache.set(id,{
      picc:syntheticPICC(metaKey,badge.uid,counter),
      mac:expectedMac(badge.key,badge.uid,counter).toString('hex').toUpperCase()
    });
    return {...cache.get(id)}; // retry exact : memes octets, meme compteur.
  };
  return {marks,prefix,badges,tokens,doc,filter,scope,proof,metaKey};
}
function verifiedInput(run,token,proof){
  const terminal=run.tokens.find(x=>equalText(token,x.token));
  if(!terminal)fail('BORNE_REFUSEE');
  if(!proof||typeof proof!=='object'||Array.isArray(proof)||
     Object.keys(proof).length!==2||!Object.hasOwn(proof,'picc')||!Object.hasOwn(proof,'mac')||
     typeof proof.mac!=='string'||!/^[A-F0-9]{16}$/.test(proof.mac))fail('PREUVE_REFUSEE');
  const {uid,counter}=decodePICC(run.metaKey,proof.picc);
  const badge=run.badges.find(x=>x.uid===uid);
  if(!badge||counter<1||counter>=0xffffff||
    !crypto.timingSafeEqual(expectedMac(badge.key,uid,counter),Buffer.from(proof.mac,'hex')))fail('PREUVE_REFUSEE');
  return {terminal,badge,counter};
}
// Moteur B2/B3 reutilise, avec verification SDM du profil B5 avant la transaction.
// Horloge controlee de test + injection de panne. Ne jamais exposer ces arguments a un client.
async function commitPunch(client,col,run,token,proof,now,fault=null){
  const {terminal,badge,counter}=verifiedInput(run,token,proof);
  if(!Number.isSafeInteger(now)||now<1)fail('HORLOGE_TEST_INVALIDE');
  const badgeId='badge-'+badge.uid, staffId=badge.staffId;
  const receiptId='receipt-'+badge.uid+'-'+counter;
  const punchId=run.prefix+'punch-'+badge.uid+'-'+counter;
  const session=client.startSession();
  try {
    return await session.withTransaction(async()=>{
      const opts={session};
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
      const punch={id:punchId,staffId,staffName:staff.name,type:punchType,timestamp:now,pointageMode:'BADGE_SDM_B6_TEST',tenantID:'testenfc-b6'};
      const result={success:true,punchType,punch,onDuty:punchType==='ENTRÉE'};
      const update=await col.updateOne({...run.filter('STAFF',staffId),revision:staff.revision,active:true},
        {$set:{lastAt:now,onDuty:result.onDuty},$inc:{revision:1}},opts);
      if(update.matchedCount!==1)fail('CONFLIT_STAFF');
      await col.insertOne(run.doc('ARCHIVE','archive-'+receiptId,{punch}),opts);
      if(fault==='AFTER_ARCHIVE')fail('PANNE_SIMULEE_AVANT_COMMIT');
      await col.insertOne(run.doc('AUDIT','audit-'+receiptId,{punchId,operation:'CREATE_SYNTHETIC'}),opts);
      await col.insertOne(run.doc('RECEIPT',receiptId,{terminalId:terminal.id,staffId,counter,result}),opts);
      return result;
    },TX_OPTIONS);
  } finally {await session.endSession();}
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
    updateOne:async(f,u,o)=>{const s=store(o),x=[...s.values()].find(d=>matches(d,f));if(!x)return {matchedCount:0};Object.assign(x,copy(u.$set||{}));for(const[k,v]of Object.entries(u.$inc||{}))x[k]+=v;return {matchedCount:1};},
    deleteMany:async f=>{for(const [id,d]of docs)if(matches(d,f))docs.delete(id);},
    countDocuments:async(f,o)=>[...store(o).values()].filter(d=>matches(d,f)).length
  };
  const client={startSession(){const s={view:null,async withTransaction(fn){
    const last=pending;let release;pending=new Promise(r=>release=r);await last;s.view=copy(docs);
    try{const r=await fn();docs=s.view;return r;}finally{s.view=null;release();}
  },async endSession(){}};return s;}};
  return {client,col};
}

// The public Render service and the private test API are DIFFERENT listeners.
// The latter never binds outside loopback, never accepts real credentials,
// and closes before the public listener is started.
const API='/__staging/b6';
const TENANT='testenfc-b6';
const MAX_BODY=2048;
const exact=(v,keys)=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&
  Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const validToken=t=>typeof t==='string'&&/^[a-f0-9]{48}$/.test(t);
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
function privateApi(client,col,run,controls){
  let active=new Set();
  const handler=async(req,res)=>{
    if(req.socket.remoteAddress!=='127.0.0.1')return refusal(res,403,'ACCES_INTERDIT');
    if(req.url!==API)return refusal(res,404,'ROUTE_INCONNUE');
    if(req.method!=='POST')return refusal(res,405,'METHODE_REFUSEE');
    // Banc interne uniquement, aucun appel navigateur ou CORS.
    if(req.headers.origin!==undefined)return refusal(res,403,'ORIGINE_REFUSEE');
    if(!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(req.headers['content-type']||''))return refusal(res,415,'FORMAT_REFUSE');
    if(req.headers['content-encoding']!==undefined)return refusal(res,415,'FORMAT_REFUSE');
    if(Number(req.headers['content-length']||0)>MAX_BODY)return refusal(res,413,'REQUETE_TROP_LONGUE');
    let b;
    try{b=await readJSON(req);}
    catch(e){return refusal(res,e.safeCode==='BODY_TOO_LARGE'?413:400,e.safeCode==='BODY_TOO_LARGE'?'REQUETE_TROP_LONGUE':'JSON_INVALIDE');}
    if(!b||typeof b!=='object'||Array.isArray(b)||b.tenantID!==TENANT)return refusal(res,403,'ETABLISSEMENT_REFUSE');
    const terminalCheck=b.op==='terminalCheck361B';
    if(!(terminalCheck||b.op==='oneTouch360')||
      !exact(b,terminalCheck?['tenantID','op','terminalToken']:['tenantID','op','terminalToken','proof']))
      return refusal(res,400,'REQUETE_REFUSEE');
    if(!validToken(b.terminalToken)||!run.tokens.some(t=>equalText(t.token,b.terminalToken)))
      return refusal(res,403,'BORNE_REFUSEE');
    if(terminalCheck)return json(res,200,{success:true,authorized:true,tenantID:TENANT,protocol:'B6-SDM'});
    try{
      // Virtual clock and fault controls are INTERNAL to this test harness.
      // They are not fields or headers of the API contract.
      const fault=controls.nextFault;
      controls.nextFault=null;
      const result=await commitPunch(client,col,run,b.terminalToken,b.proof,controls.now,
        fault==='ROLLBACK'?'AFTER_ARCHIVE':null);
      if(fault==='DROP_REPLY'){
        // A real socket disconnect AFTER the database driver confirms commit,
        // but BEFORE sending any HTTP confirmation to the test client.
        req.socket.destroy();
        return;
      }
      return json(res,result.success?200:409,result);
    }catch(e){
      const status={
        'PREUVE_REFUSEE':403,'BORNE_REFUSEE':403,'IDENTITE_REFUSEE':403,
        'REJEU_AUTRE_BORNE':409,'COMPTEUR_REJOUÉ':409,
      }[e?.safeCode];
      if(status)return refusal(res,status,e.safeCode);
      // Never claim no write after a connection/commit error.
      return refusal(res,503,'POINTAGE_NON_CONFIRME');
    }
  };
  const server=http.createServer((req,res)=>{
    const p=handler(req,res).catch(()=>refusal(res,503,'POINTAGE_NON_CONFIRME'));
    active.add(p);p.then(()=>active.delete(p),()=>active.delete(p));
  });
  server.requestTimeout=15000;server.headersTimeout=10000;server.keepAliveTimeout=1000;
  server.maxHeadersCount=30;
  return {server,drain:async()=>{while(active.size)await Promise.allSettled([...active]);}};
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
// Tests pass through the real HTTP parser, TCP transport, API and transaction.
// No external network, no proxy, no public request to the staging URI.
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
async function runHttpSuite(client,col,log=console.log){
  const run=newRun(),[a,b]=run.badges,[t1,t2]=run.tokens;
  const clock=Date.UTC(2026,0,1,9),controls={now:clock,nextFault:null};
  const auth=(t=t1)=>({tenantID:TENANT,op:'terminalCheck361B',terminalToken:t.token});
  const punch=(badge,counter,t=t1)=>({tenantID:TENANT,op:'oneTouch360',terminalToken:t.token,proof:run.proof(badge,counter)});
  const badgeDoc=badge=>col.findOne(run.filter('BADGE','badge-'+badge.uid));
  const staffDoc=badge=>col.findOne(run.filter('STAFF',badge.staffId));
  const count=kind=>col.countDocuments({...run.scope,kind});
  const checkNoWrite=async(n=0)=>{assert.equal(await count('ARCHIVE'),n);assert.equal(await count('AUDIT'),n);};
  const expect=(r,status,code)=>{assert.equal(r.status,status);if(code){assert.equal(r.body.success,false);assert.equal(r.body.code,code);}return r.body;};
  let n=0,api,originalError,port;
  const check=async(label,fn)=>{await fn();n++;log('V365I-B6 OK : '+label);};
  const send=(p,opts)=>request(port,p,opts);
  try{
    await col.insertMany(run.badges.flatMap(x=>[
      run.doc('BADGE','badge-'+x.uid,{staffId:x.staffId,counter:0,revoked:false}),
      run.doc('STAFF',x.staffId,{name:'COLLABORATEUR FICTIF '+x.letter,onDuty:false,lastAt:null,active:true,revision:0})
    ]),{ordered:true,writeConcern:{w:'majority'}});
    api=privateApi(client,col,run,controls);
    port=await listen(api.server,0,'127.0.0.1');
    assert.equal(api.server.address().address,'127.0.0.1');
    await check('route privee B6 : borne autorisee sans ecriture',async()=>{
      assert.deepEqual(expect(await send(auth()),200),{success:true,authorized:true,tenantID:TENANT,protocol:'B6-SDM'});
      assert.equal(await count('RECEIPT'),0);await checkNoWrite();
    });
    await check('jeton inconnu : acces refuse',async()=>{
      expect(await send({...auth(),terminalToken:'f'.repeat(48)}),403,'BORNE_REFUSEE');
      expect(await send({...punch(a,1),terminalToken:'0'.repeat(48)}),403,'BORNE_REFUSEE');await checkNoWrite();
    });
    await check('autre etablissement : refus avant toute ecriture',async()=>{
      expect(await send({...punch(a,1),tenantID:'production'}),403,'ETABLISSEMENT_REFUSE');await checkNoWrite();
    });
    await check('champs interdits : identite, horloge et panne non pilotables par HTTP',async()=>{
      for(const extra of [{staffId:'fictif'},{now:clock},{fault:'DROP_REPLY'},{pin:'123456'},{token:'fake'}])
        expect(await send({...punch(a,1),...extra}),400,'REQUETE_REFUSEE');
      expect(await send({...auth(),proof:run.proof(a,1)}),400,'REQUETE_REFUSEE');await checkNoWrite();
    });
    await check('route, methode, origine et type de contenu controles',async()=>{
      expect(await send(auth(),{path:'/api/other'}),404,'ROUTE_INCONNUE');
      expect(await send(auth(),{method:'GET'}),405,'METHODE_REFUSEE');
      expect(await send(auth(),{headers:{Origin:'https://example.invalid'}}),403,'ORIGINE_REFUSEE');
      expect(await send(auth(),{headers:{'Content-Type':'text/plain'}}),415,'FORMAT_REFUSE');await checkNoWrite();
    });
    await check('JSON invalide et requete trop longue refuses',async()=>{
      expect(await send(null,{raw:'{"broken"'}),400,'JSON_INVALIDE');
      expect(await send(null,{raw:'x'.repeat(MAX_BODY+1)}),413,'REQUETE_TROP_LONGUE');await checkNoWrite();
    });
    await check('signature alteree : aucune consommation du compteur',async()=>{
      const p=punch(a,1);p.proof.mac=(p.proof.mac[0]==='0'?'1':'0')+p.proof.mac.slice(1);
      expect(await send(p),403,'PREUVE_REFUSEE');assert.equal((await badgeDoc(a)).counter,0);await checkNoWrite();
    });
    await check('PICCData chiffre altere ou malforme : refus',async()=>{
      const p=punch(a,1);
      const variants=[
        {...p.proof,picc:(p.proof.picc[0]==='0'?'1':'0')+p.proof.picc.slice(1)},
        {...p.proof,picc:p.proof.picc.slice(2)},
        {...p.proof,picc:syntheticPICC(crypto.randomBytes(16),a.uid,1)},
        {...p.proof,picc:syntheticPICC(run.metaKey,a.uid,1,0xc6)}
      ];
      for(const proof of variants)expect(await send({...p,proof}),403,'PREUVE_REFUSEE');
      assert.equal((await badgeDoc(a)).counter,0);await checkNoWrite();
      assert.equal(await count('RECEIPT'),0);
    });
    await check('compteur chiffre modifie sans nouveau MAC : refus',async()=>{
      const p=punch(a,1);
      p.proof.picc=syntheticPICC(run.metaKey,a.uid,2);
      expect(await send(p),403,'PREUVE_REFUSEE');
      assert.equal((await badgeDoc(a)).counter,0);await checkNoWrite();
      assert.equal(await count('RECEIPT'),0);
    });
    await check('preuve d autre badge et identite client refusees',async()=>{
      const p=punch(a,1),q=punch(b,1);
      expect(await send({...p,proof:{picc:p.proof.picc,mac:q.proof.mac}}),403,'PREUVE_REFUSEE');
      expect(await send({...p,proof:{...p.proof,uid:a.uid}}),403,'PREUVE_REFUSEE');
      const outsider={uid:crypto.randomBytes(7).toString('hex').toUpperCase(),key:crypto.randomBytes(16)};
      assert.ok(!run.badges.some(x=>x.uid===outsider.uid));
      expect(await send({...p,proof:run.proof(outsider,1)}),403,'PREUVE_REFUSEE');
      assert.equal((await badgeDoc(a)).counter,0);assert.equal((await badgeDoc(b)).counter,0);
      assert.equal(await count('RECEIPT'),0);await checkNoWrite();
    });
    await check('compteurs limites du profil refuses avant ecriture',async()=>{
      for(const counter of [0,0xffffff])expect(await send(punch(a,counter)),403,'PREUVE_REFUSEE');
      assert.equal((await badgeDoc(a)).counter,0);assert.equal(await count('RECEIPT'),0);await checkNoWrite();
    });
    let first,refused,exit,lost;
    await check('premier passage HTTP : entree + nom + heure + recu',async()=>{
      first=expect(await send(punch(a,1)),200);
      assert.equal(first.success,true);assert.equal(first.punchType,'ENTRÉE');
      assert.equal(first.punch.type,'ENTRÉE');assert.equal(first.punch.staffName,'COLLABORATEUR FICTIF A');
      assert.equal(first.punch.tenantID,TENANT);assert.equal(first.punch.pointageMode,'BADGE_SDM_B6_TEST');
      assert.equal(first.punch.timestamp,clock);assert.equal(first.onDuty,true);
      assert.equal((await staffDoc(a)).onDuty,true);await checkNoWrite(1);
    });
    await check('meme preuve : recu identique, pas de second pointage',async()=>{
      assert.deepEqual(expect(await send(punch(a,1)),200),first);await checkNoWrite(1);
    });
    await check('rejeu depuis une autre borne : recu non divulgue',async()=>{
      expect(await send(punch(a,1,t2)),409,'REJEU_AUTRE_BORNE');await checkNoWrite(1);
    });
    await check('nouvelle lecture trop proche : refus conserve',async()=>{
      controls.now=clock+1000;
      refused=expect(await send(punch(a,2)),409,'POINTAGE_RECENT');
      assert.equal((await badgeDoc(a)).counter,2);assert.equal((await staffDoc(a)).onDuty,true);await checkNoWrite(1);
      controls.now=clock+61000;
      assert.deepEqual(expect(await send(punch(a,2)),409,'POINTAGE_RECENT'),refused);await checkNoWrite(1);
    });
    await check('lecture ulterieure : sortie confirmee',async()=>{
      controls.now=clock+65000;exit=expect(await send(punch(a,3)),200);
      assert.equal(exit.punchType,'SORTIE');assert.equal(exit.onDuty,false);await checkNoWrite(2);
    });
    await check('panne avant commit : HTTP 503 et annulation atomique',async()=>{
      controls.now=clock+70000;controls.nextFault='ROLLBACK';
      expect(await send(punch(b,1)),503,'POINTAGE_NON_CONFIRME');
      assert.equal((await badgeDoc(b)).counter,0);assert.equal((await staffDoc(b)).onDuty,false);
      assert.equal(await count('RECEIPT'),3);await checkNoWrite(2);
    });
    await check('reprise apres panne : meme preuve, entree unique',async()=>{
      const r=expect(await send(punch(b,1)),200);
      assert.equal(r.punchType,'ENTRÉE');assert.equal((await staffDoc(b)).onDuty,true);await checkNoWrite(3);
    });
    await check('vraie coupure TCP apres commit et avant reponse HTTP',async()=>{
      controls.now=clock+135000;controls.nextFault='DROP_REPLY';
      await assert.rejects(send(punch(b,2)),e=>e?.code==='ECONNRESET');
      lost=(await col.findOne(run.filter('RECEIPT','receipt-'+b.uid+'-2'))).result;
      assert.equal(lost.punchType,'SORTIE');assert.equal((await staffDoc(b)).onDuty,false);await checkNoWrite(4);
    });
    await check('reprise de la confirmation perdue : recu original, heure inchangee',async()=>{
      controls.now=clock+136000;const r=expect(await send(punch(b,2)),200);
      assert.deepEqual(r,lost);assert.equal(r.punch.timestamp,clock+135000);await checkNoWrite(4);
    });
    await check('deux requetes HTTP concurrentes : un seul pointage',async()=>{
      controls.now=clock+140000;
      const [x,y]=await Promise.all([send(punch(a,4)),send(punch(a,4))]);
      assert.deepEqual(expect(x,200),expect(y,200));assert.equal(x.body.punchType,'ENTRÉE');await checkNoWrite(5);
    });
    await check('deux collaborateurs simultanes : deux confirmations distinctes',async()=>{
      controls.now=clock+205000;
      const [x,y]=await Promise.all([send(punch(a,5)),send(punch(b,3))]);
      assert.equal(expect(x,200).punchType,'SORTIE');assert.equal(expect(y,200).punchType,'ENTRÉE');
      assert.notEqual(x.body.punch.id,y.body.punch.id);await checkNoWrite(7);
    });
    await check('compteur ancien jamais accepte : refus',async()=>{
      controls.now=clock+270000;assert.equal(expect(await send(punch(a,7)),200).punchType,'ENTRÉE');
      controls.now=clock+340000;expect(await send(punch(a,6)),409,'COMPTEUR_REJOUÉ');await checkNoWrite(8);
    });
    await check('coherence finale : 8 pointages, 8 archives, 8 audits, 9 recus',async()=>{
      assert.equal(await count('RECEIPT'),9);await checkNoWrite(8);
      assert.equal((await staffDoc(a)).revision,5);assert.equal((await staffDoc(b)).revision,3);
      assert.equal((await badgeDoc(a)).counter,7);assert.equal((await badgeDoc(b)).counter,3);
      for(const x of [a,b])assert.equal((await staffDoc(x)).onDuty,true);
    });
    await check('badge revoque : meme un recu ancien ne peut etre restitue',async()=>{
      await col.updateOne(run.filter('BADGE','badge-'+a.uid),{$set:{revoked:true}});
      expect(await send(punch(a,7)),403,'IDENTITE_REFUSEE');
      expect(await send(punch(a,8)),403,'IDENTITE_REFUSEE');await checkNoWrite(8);
    });
  }catch(e){originalError=e;throw e;}
  finally{
    // No API can write after cleanup. Wait for every in-flight transaction.
    try{if(api){await closeServer(api.server);await api.drain();}}
    finally{
      try{
        await col.deleteMany(run.scope,{writeConcern:{w:'majority'}});
        if(await col.countDocuments(run.scope)!==0)fail('NETTOYAGE_INCOMPLET');
        log('V365I-B6 NETTOYAGE OK : donnees fictives de cette execution supprimees.');
      }catch(e){log('V365I-B6 NETTOYAGE NON CONFIRME : collection de test uniquement.');if(!originalError)throw e;}
    }
  }
  return n;
}
function publicStatus(){
  return http.createServer((req,res)=>{
    if(!['GET','HEAD'].includes(req.method)||!['/','/healthz'].includes(req.url))return refusal(res,404,'ROUTE_INCONNUE');
    json(res,200,{service:'iCHEF STAGING ONLY',version:'V365I-B6',status:'OK',mode:'TEST_SYNTHETIQUE',apiPublique:false});
  });
}
function safeError(e){
  if(['REFUS_ENVIRONNEMENT','REFUS_URI','REFUS_OPTIONS_URI','COLLECTION_TEST_ABSENTE','PING_REFUSE','NETTOYAGE_INCOMPLET'].includes(e?.safeCode))return e.safeCode;
  if(e?.code===13)return 'PERMISSIONS_A_VERIFIER';
  if(e?.code===18||e?.code===8000)return 'ATLAS_CONNEXION_OU_PERMISSION_A_VERIFIER';
  if(e?.code==='MODULE_NOT_FOUND')return 'DEPENDANCE_ABSENTE';
  if(e?.name==='MongoServerSelectionError')return 'RESEAU_DNS_TLS_A_VERIFIER';
  if(e?.code===20||e?.code===263)return 'TRANSACTIONS_NON_DISPONIBLES_A_VERIFIER';
  if(e?.code==='ERR_ASSERTION')return 'CONTROLE_NON_VALIDE';
  if(e?.code==='EADDRINUSE')return 'PORT_HTTP_INDISPONIBLE';
  return 'ERREUR_NON_DETAILLEE';
}
let phase='VERROUILLAGE';
async function main(){
  const uri=validate(process.env);
  phase='VECTEUR_PUBLIC';checkPublishedVector();
  console.log('V365I-B6 CRYPTO NXP OK : preuve publique valide, aucune cle reelle.');
  const port=Number(process.env.PORT||10000);
  if(!Number.isInteger(port)||port<1||port>65535)fail('REFUS_ENVIRONNEMENT');
  phase='CONNEXION';
  const {MongoClient}=require(path.join(__dirname,'.tt-v365i-deps','node_modules','mongodb'));
  const client=new MongoClient(uri,{tls:true,tlsAllowInvalidCertificates:false,tlsAllowInvalidHostnames:false,
    serverSelectionTimeoutMS:15000,connectTimeoutMS:10000,socketTimeoutMS:20000,maxPoolSize:4,minPoolSize:0,retryReads:true});
  let n;
  try{
    await client.connect();const db=client.db(DB);
    phase='PING';if((await db.command({ping:1}))?.ok!==1)fail('PING_REFUSE');
    phase='METADONNEES';
    if(!(await db.listCollections({name:'staging_setup'},{nameOnly:true,maxTimeMS:5000}).toArray()).some(c=>c.name==='staging_setup'))fail('COLLECTION_TEST_ABSENTE');
    phase='API_HTTP_TRANSACTIONNELLE';
    n=await runHttpSuite(client,db.collection(COLLECTION));
  }finally{await client.close();}
  console.log('V365I-B6 SDM TRANSACTIONS STAGING OK : '+n+' controles, donnees fictives uniquement.');
  phase='STATUT_PUBLIC';
  const server=publicStatus();
  await listen(server,port,'0.0.0.0');
  console.log('V365I-B6 HTTP statut pret : API privee fermee, aucune ecriture publique.');
}
async function selfTest(){
  const env={RENDER:'true',RENDER_SERVICE_NAME:SERVICE,RENDER_EXTERNAL_HOSTNAME:SERVICE+'.onrender.com',RENDER_GIT_BRANCH:BRANCH,
    MONGO_URI:'mongodb+srv://user:fake%40p@fixture.mongodb.net/'+DB+'?authSource=admin&retryWrites=true&w=majority'};
  const fixture=fingerprint('user','fixture.mongodb.net');
  assert.ok(validate(env,fixture));
  for(const patch of [{RENDER_GIT_BRANCH:'main'},{RENDER_SERVICE_NAME:'tableau-system'},{RENDER_EXTERNAL_HOSTNAME:'tableau-system.onrender.com'},
    {MONGO_URI:env.MONGO_URI.replace(DB,'production')},{MONGO_URI:env.MONGO_URI.replace('fixture.mongodb.net','different.mongodb.net')},
    {MONGO_URI:env.MONGO_URI+'&tls=false'},{MONGO_URI:env.MONGO_URI+'&authSource=admin'}])assert.throws(()=>validate({...env,...patch},fixture));
  assert.throws(()=>validate(env));
  checkPublishedVector();
  console.log('V365I-B6 CRYPTO NXP OK : preuve publique valide, aucune cle reelle.');
  const {client,col}=fakeDatabase();const n=await runHttpSuite(client,col);
  assert.equal(await col.countDocuments({marker:MARK}),0);
  const status=publicStatus();
  try{
    const port=await listen(status,0,'127.0.0.1');
    const health=await request(port,{}, {path:'/healthz',method:'GET'});
    assert.equal(health.status,200);assert.equal(health.body.apiPublique,false);
    assert.equal((await request(port,{tenantID:TENANT})).status,404);
    assert.equal((await request(port,{},{path:'/healthz'})).status,404);
  }finally{await closeServer(status);}
  console.log('V365I-B6 SIMULATION OK : '+n+' tests HTTP + 9 verrous + vecteur NXP + statut public sans ecriture ; MongoDB simule.');
}
if(require.main===module)(process.argv[2]==='--self-test'?selfTest():main()).catch(e=>{
  console.error('V365I-B6 ECHEC : '+safeError(e)+' | PHASE='+phase);process.exitCode=1;
});
