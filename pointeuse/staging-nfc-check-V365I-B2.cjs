'use strict';
// iCHEF TIME TRUST V365I-B2 : essai transactionnel SYNTHETIQUE sur STAGING.
// Ne charge ni server.js, ni dotenv, ni les collections RH.
// Ecrit exclusivement dans tt_v365i_b2_probe de ichef_time_trust_test.
// Aucun pointage reel, aucun endpoint public d'ecriture, aucune cle reelle.
// --self-test : stockage simule en memoire, sans driver ni reseau.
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
const COLLECTION='tt_v365i_b2_probe';
const MARK='ICHEF_STAGING_SYNTHETIC_V365I_B2';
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
function newRun(){
  const runId=crypto.randomBytes(16).toString('hex');
  const marks={runId,marker:MARK};
  const prefix='tt-b2:'+runId+':';
  const uid=()=>crypto.randomBytes(7).toString('hex').toUpperCase();
  const badges=['A','B'].map(letter=>({letter,uid:uid(),key:crypto.randomBytes(16),staffId:'staff-'+letter}));
  if(badges[0].uid===badges[1].uid)fail('FIXTURE_INVALIDE');
  const tokens=['1','2'].map(letter=>({id:'terminal-'+letter,token:crypto.randomBytes(24).toString('hex')}));
  const doc=(kind,id,fields={})=>({_id:prefix+id,...marks,kind,...fields});
  const filter=(kind,id)=>({_id:prefix+id,...marks,kind});
  const scope={...marks,_id:{$regex:'^'+prefix},kind:{$in:KINDS}};
  const proof=(badge,counter)=>({uid:badge.uid,ctr:counter.toString(16).padStart(6,'0').toUpperCase(),mac:expectedMac(badge.key,badge.uid,counter).toString('hex').toUpperCase()});
  return {marks,prefix,badges,tokens,doc,filter,scope,proof};
}
function verifiedInput(run,token,proof){
  const terminal=run.tokens.find(x=>equalText(token,x.token));
  if(!terminal)fail('BORNE_REFUSEE');
  if(!proof||typeof proof!=='object'||Array.isArray(proof)||Object.keys(proof).length!==3||
     typeof proof.uid!=='string'||typeof proof.ctr!=='string'||typeof proof.mac!=='string'||
     !/^[A-F0-9]{14}$/.test(proof.uid)||!/^[A-F0-9]{6}$/.test(proof.ctr)||!/^[A-F0-9]{16}$/.test(proof.mac))fail('PREUVE_REFUSEE');
  const badge=run.badges.find(x=>x.uid===proof.uid);
  const counter=parseInt(proof.ctr,16);
  if(!badge||counter<1||counter>=0xffffff||
    !crypto.timingSafeEqual(expectedMac(badge.key,proof.uid,counter),Buffer.from(proof.mac,'hex')))fail('PREUVE_REFUSEE');
  return {terminal,badge,counter};
}
// Prototype transactionnel, volontairement inaccessible via HTTP.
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
      const punch={id:punchId,staffId,staffName:staff.name,type:punchType,timestamp:now,pointageMode:'BADGE_SDM360',tenantID:'testenfc'};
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
async function runSuite(client,col,log=console.log){
  const run=newRun(), [a,b]=run.badges, [t1,t2]=run.tokens;
  const clock=Date.UTC(2026,0,1,9); // fake clock; no real attendance timestamps
  const invoke=(badge,counter,offset=0,terminal=t1,fault=null)=>commitPunch(client,col,run,terminal.token,run.proof(badge,counter),clock+offset,fault);
  const readBadge=badge=>col.findOne(run.filter('BADGE','badge-'+badge.uid));
  const readStaff=badge=>col.findOne(run.filter('STAFF',badge.staffId));
  const count=kind=>col.countDocuments({...run.scope,kind});
  const failCode=code=>e=>e?.safeCode===code;
  let n=0, originalError;
  const check=async(label,fn)=>{await fn();n++;log('V365I-B2 OK : '+label);};
  try{
    const docs=run.badges.flatMap(x=>[
      run.doc('BADGE','badge-'+x.uid,{staffId:x.staffId,counter:0,revoked:false}),
      run.doc('STAFF',x.staffId,{name:'COLLABORATEUR FICTIF '+x.letter,onDuty:false,lastAt:null,active:true,revision:0})
    ]);
    await col.insertMany(docs,{ordered:true,writeConcern:{w:'majority'}});
    await check('signature AES-CMAC avec vecteur public',async()=>{
      assert.equal(cmac(Buffer.from('2b7e151628aed2a6abf7158809cf4f3c','hex'),Buffer.alloc(0)).toString('hex'),'bb1d6929e95937287fa37d129b756746');
    });
    await check('premier passage : nom + ENTREE + presence + archive + audit',async()=>{
      const r=await invoke(a,1);
      assert.equal(r.success,true);assert.equal(r.punch.staffName,'COLLABORATEUR FICTIF A');assert.equal(r.punchType,'ENTRÉE');
      assert.equal((await readStaff(a)).onDuty,true);assert.equal(await count('ARCHIVE'),1);assert.equal(await count('AUDIT'),1);
    });
    await check('meme lecture : restitution du recu, aucune double ecriture',async()=>{
      const original=(await col.findOne(run.filter('RECEIPT','receipt-'+a.uid+'-1'))).result;
      const r=await invoke(a,1,500);assert.deepEqual(r,original);assert.equal(await count('ARCHIVE'),1);
    });
    await check('autre borne : rejeu refuse sans divulguer le recu',async()=>{
      await assert.rejects(invoke(a,1,1000,t2),failCode('REJEU_AUTRE_BORNE'));assert.equal(await count('ARCHIVE'),1);
    });
    await check('nouvelle lecture dans les 60 s : refus durable',async()=>{
      const r=await invoke(a,2,1000);assert.equal(r.code,'POINTAGE_RECENT');assert.equal((await readBadge(a)).counter,2);
      assert.deepEqual(await invoke(a,2,61000),r);assert.equal(await count('ARCHIVE'),1);
    });
    await check('lecture legitime ulterieure : SORTIE',async()=>{
      const r=await invoke(a,3,65000);assert.equal(r.punchType,'SORTIE');assert.equal((await readStaff(a)).onDuty,false);assert.equal(await count('ARCHIVE'),2);
    });
    await check('signature alteree : aucune ecriture',async()=>{
      const proof=run.proof(b,1);proof.mac=(proof.mac[0]==='0'?'1':'0')+proof.mac.slice(1);
      await assert.rejects(commitPunch(client,col,run,t1.token,proof,clock),failCode('PREUVE_REFUSEE'));
      assert.equal((await readBadge(b)).counter,0);assert.equal(await count('ARCHIVE'),2);
    });
    await check('panne injectee avant commit : compteur, presence et archive annules',async()=>{
      await assert.rejects(invoke(b,1,0,t1,'AFTER_ARCHIVE'),failCode('PANNE_SIMULEE_AVANT_COMMIT'));
      assert.equal((await readBadge(b)).counter,0);assert.equal((await readStaff(b)).onDuty,false);
      assert.equal(await count('ARCHIVE'),2);assert.equal(await count('AUDIT'),2);
      assert.equal(await count('RECEIPT'),3);
    });
    await check('reprise avec exactement la meme preuve : ENTREE confirmee',async()=>{
      const r=await invoke(b,1,300);assert.equal(r.punchType,'ENTRÉE');assert.equal((await readStaff(b)).onDuty,true);
      assert.equal(await count('ARCHIVE'),3);assert.equal(await count('AUDIT'),3);
    });
    await check('reponse perdue apres commit : meme recu et aucune double bascule',async()=>{
      // Simulate losing the first response by ignoring it; then send the same proof.
      await invoke(b,2,66000);
      const r=await invoke(b,2,67000);
      const stored=(await col.findOne(run.filter('RECEIPT','receipt-'+b.uid+'-2'))).result;
      assert.deepEqual(r,stored);assert.equal(r.punchType,'SORTIE');assert.equal(r.punch.timestamp,clock+66000);
      assert.equal((await readStaff(b)).onDuty,false);assert.equal(await count('ARCHIVE'),4);
    });
    await check('deux requetes concurrentes avec la meme preuve : une seule presence',async()=>{
      // Separate sessions; never parallel operations within one transaction.
      const rs=await Promise.allSettled([invoke(a,4,140000),invoke(a,4,140000)]);
      assert.equal(rs.every(x=>x.status==='fulfilled'),true);
      assert.deepEqual(rs[0].value,rs[1].value);assert.equal(rs[0].value.punchType,'ENTRÉE');assert.equal(await count('ARCHIVE'),5);
    });
    await check('deux collaborateurs distincts quasi simultanement : deux recus distincts',async()=>{
      const rs=await Promise.allSettled([invoke(a,5,205000),invoke(b,3,205000)]);
      assert.equal(rs.every(x=>x.status==='fulfilled'),true);
      const [x,y]=rs.map(x=>x.value);assert.equal(x.punchType,'SORTIE');assert.equal(y.punchType,'ENTRÉE');
      assert.notEqual(x.punch.id,y.punch.id);assert.equal(await count('ARCHIVE'),7);
    });
    await check('coherence finale : 7 pointages, 7 archives, 7 audits, 8 recus dont un refus',async()=>{
      assert.equal(await count('ARCHIVE'),7);assert.equal(await count('AUDIT'),7);assert.equal(await count('RECEIPT'),8);
      assert.equal((await readStaff(a)).revision,4);assert.equal((await readStaff(b)).revision,3);
    });
    await check('jeton de borne inconnu : aucun acces',async()=>{
      await assert.rejects(commitPunch(client,col,run,'inconnu',run.proof(a,6),clock+270000),failCode('BORNE_REFUSEE'));
      assert.equal(await count('ARCHIVE'),7);
    });
    await check('preuve anterieure jamais acceptee : compteur ancien refuse',async()=>{
      // Counter 6 was never accepted; jump to 7 then try the previously unseen 6.
      const r=await invoke(a,7,270000);assert.equal(r.success,true);
      await assert.rejects(invoke(a,6,340000),failCode('COMPTEUR_REJOUÉ'));
      assert.equal(await count('ARCHIVE'),8);
    });
  } catch(e){originalError=e;throw e;} finally {
    // Only documents created by THIS random run, with scope + explicit kind allowlist.
    // No drop, no access to the pre-existing staging_setup or other collections.
    try{
      await col.deleteMany(run.scope,{writeConcern:{w:'majority'}});
      if(await col.countDocuments(run.scope)!==0)fail('NETTOYAGE_INCOMPLET');
      log('V365I-B2 NETTOYAGE OK : donnees fictives de cette execution supprimees.');
    }catch(e){log('V365I-B2 NETTOYAGE NON CONFIRME : collection de test uniquement.');if(!originalError)throw e;}
  }
  return n;
}
function safeError(e,phase){
  const allowed=['REFUS_ENVIRONNEMENT','REFUS_URI','REFUS_OPTIONS_URI','COLLECTION_TEST_ABSENTE','PING_REFUSE','NETTOYAGE_INCOMPLET','PANNE_SIMULEE_AVANT_COMMIT'];
  if(allowed.includes(e?.safeCode))return e.safeCode;
  if(e?.code===13)return 'PERMISSIONS_A_VERIFIER';
  if(e?.code===18||e?.code===8000)return 'ATLAS_CONNEXION_OU_PERMISSION_A_VERIFIER';
  if(e?.code==='MODULE_NOT_FOUND')return 'DEPENDANCE_ABSENTE';
  if(e?.name==='MongoServerSelectionError')return 'RESEAU_DNS_TLS_A_VERIFIER';
  if(e?.code===20||e?.code===263)return 'TRANSACTIONS_NON_DISPONIBLES_A_VERIFIER';
  if(e?.code==='ERR_ASSERTION')return 'CONTROLE_NON_VALIDE';
  return 'ERREUR_NON_DETAILLEE';
}
async function main(){
  // All guards and port validation precede driver loading or any connection.
  const uri=validate(process.env);
  const port=Number(process.env.PORT||10000);
  if(!Number.isInteger(port)||port<1||port>65535)fail('REFUS_ENVIRONNEMENT');
  const {MongoClient}=require(path.join(__dirname,'.tt-v365i-deps','node_modules','mongodb'));
  const client=new MongoClient(uri,{tls:true,tlsAllowInvalidCertificates:false,tlsAllowInvalidHostnames:false,
    serverSelectionTimeoutMS:15000,connectTimeoutMS:10000,socketTimeoutMS:20000,maxPoolSize:4,minPoolSize:0,retryReads:true});
  let phase='CONNEXION', n;
  try{
    await client.connect();const db=client.db(DB);
    phase='PING';if((await db.command({ping:1}))?.ok!==1)fail('PING_REFUSE');
    phase='METADONNEES';const cols=await db.listCollections({name:'staging_setup'},{nameOnly:true,maxTimeMS:5000}).toArray();
    if(!cols.some(x=>x.name==='staging_setup'))fail('COLLECTION_TEST_ABSENTE');
    phase='TRANSACTIONS_SYNTHETIQUES';
    n=await runSuite(client,db.collection(COLLECTION));
  }catch(e){const x=new Error('PROBE_FAILED');x.safeCategory=safeError(e,phase);x.safePhase=phase;throw x;}
  finally{await client.close();}
  console.log('V365I-B2 TRANSACTIONS STAGING OK : '+n+' controles, donnees fictives uniquement.');
  const server=http.createServer((req,res)=>{
    res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','text/plain; charset=utf-8');
    if(!['GET','HEAD'].includes(req.method)||!['/','/healthz'].includes(req.url)){res.statusCode=404;return res.end('Not found');}
    res.end('iCHEF STAGING ONLY');
  });
  server.on('error',()=>{console.error('V365I-B2 ECHEC : PORT_HTTP_INDISPONIBLE');process.exitCode=1;});
  server.listen(port,'0.0.0.0',()=>console.log('V365I-B2 HTTP temporaire pret.'));
}

// Local simulator: transaction snapshots + rollback and serialized transaction callbacks.
// It cannot validate MongoDB isolation, driver retries, wire errors, or Atlas permissions.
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
async function selfTest(){
  const env={RENDER:'true',RENDER_SERVICE_NAME:SERVICE,RENDER_EXTERNAL_HOSTNAME:SERVICE+'.onrender.com',RENDER_GIT_BRANCH:BRANCH,
    MONGO_URI:'mongodb+srv://user:fake%40p@fixture.mongodb.net/'+DB+'?authSource=admin&retryWrites=true&w=majority'};
  const fixture=fingerprint('user','fixture.mongodb.net');
  assert.ok(validate(env,fixture));
  for(const patch of [{RENDER_GIT_BRANCH:'main'},{RENDER_SERVICE_NAME:'tableau-system'},{RENDER_EXTERNAL_HOSTNAME:'tableau-system.onrender.com'},
    {MONGO_URI:env.MONGO_URI.replace(DB,'production')},{MONGO_URI:env.MONGO_URI.replace('fixture.mongodb.net','different.mongodb.net')},
    {MONGO_URI:env.MONGO_URI+'&tls=false'},{MONGO_URI:env.MONGO_URI+'&authSource=admin'}])assert.throws(()=>validate({...env,...patch},fixture));
  assert.throws(()=>validate(env));console.log('V365I-B2 OK : 9 controles de verrouillage environnement/URI.');
  const {client,col}=fakeDatabase();
  const n=await runSuite(client,col);
  assert.equal(await col.countDocuments({marker:MARK}),0);
  console.log('V365I-B2 SIMULATION OK : '+n+' scenarios + 9 verrous ; aucun reseau, aucun Atlas reel.');
}
if(require.main===module)(process.argv[2]==='--self-test'?selfTest():main()).catch(e=>{
  console.error('V365I-B2 ECHEC : '+(e.safeCategory||safeError(e))+(e.safePhase?' | PHASE='+e.safePhase:''));
  process.exitCode=1;
});
