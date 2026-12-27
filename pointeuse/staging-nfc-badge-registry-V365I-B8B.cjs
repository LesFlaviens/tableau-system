'use strict';
// iCHEF TIME TRUST V365I-B8B : banc transactionnel du registre fictif de badges.
// STAGING exclusivement. Aucune donnee RH, aucun UID NFC, aucune cle de badge.
// Ne charge ni server.js ni dotenv. Collection dediee, nettoyage par execution.
// API de test sur 127.0.0.1 uniquement, jetons ephemeres jamais affiches.
// Apres les tests : statut public en lecture seule. Aucun endpoint admin public.
// --self-test : stockage simule en memoire, sans MongoDB ni reseau externe.
const http=require('node:http');
const path=require('node:path');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');
const VERSION='V365I-B8B';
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
const COLLECTION='tt_v365i_b8b_probe';
const MARK='ICHEF_STAGING_SYNTHETIC_V365I_B8B';
const TX={readPreference:'primary',readConcern:{level:'snapshot'},writeConcern:{w:'majority'},maxCommitTimeMS:10000};
const STATES=['LIBRE','ACTIF','SUSPENDU','REVOQUE'];
const REASONS={
  assign:['Attribution initiale'],suspend:['Indisponibilite temporaire','Controle du badge'],
  activate:['Reprise de service','Controle termine'],
  revoke:['Perte','Vol','Depart du collaborateur','Badge defectueux'],
  replace:['Perte','Vol','Badge defectueux']
};
const SITES=['DEMO-A','DEMO-B'];
const live=b=>b.status==='ACTIF'||b.status==='SUSPENDU';
const copy=v=>structuredClone(v);
const exact=(v,keys)=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&
  Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const token=()=>crypto.randomBytes(24).toString('hex');
const same=(a,b)=>typeof a==='string'&&typeof b==='string'&&a.length===b.length&&
  Buffer.byteLength(a)===Buffer.byteLength(b)&&crypto.timingSafeEqual(Buffer.from(a),Buffer.from(b));
function fixture(site){
  const k=site.slice(-1);
  return {site,revision:0,staff:[1,2,3].map(n=>k+'-C'+n),badges:[
    {id:k+'-001',status:'ACTIF',staff:k+'-C1'},
    {id:k+'-002',status:'SUSPENDU',staff:k+'-C2'},
    {id:k+'-003',status:'LIBRE',staff:null},
    {id:k+'-004',status:'LIBRE',staff:null},
    {id:k+'-005',status:'REVOQUE',staff:k+'-C3'}
  ]};
}
function invariant(state){
  if(!SITES.includes(state.site)||!Number.isSafeInteger(state.revision)||state.revision<0||
    !Array.isArray(state.staff)||!Array.isArray(state.badges)||state.badges.length!==5||
    !assertSameList(state.staff,fixture(state.site).staff)||
    !assertSameList(state.badges.map(b=>b.id),fixture(state.site).badges.map(b=>b.id)))fail('INVARIANT');
  const seen=new Set();
  for(const b of state.badges){
    if(!STATES.includes(b.status))fail('INVARIANT');
    if(b.status==='LIBRE'?b.staff!==null:!state.staff.includes(b.staff))fail('INVARIANT');
    if(live(b)){if(seen.has(b.staff))fail('INVARIANT');seen.add(b.staff);}
  }
}
function assertSameList(a,b){return JSON.stringify(a)===JSON.stringify(b);}
function validateAction(q){
  if(!q||typeof q!=='object'||typeof q.action!=='string'||!Object.hasOwn(REASONS,q.action))fail('REQUETE_INVALIDE');
  const target=['assign','replace'].includes(q.action),confirm=['replace','revoke'].includes(q.action);
  if(!exact(q,['site','op','requestId','revision','action','badge','reason',...(target?['target']:[]),...(confirm?['confirmed']:[])])||
    typeof q.requestId!=='string'||!/^[a-f0-9]{32}$/.test(q.requestId)||
    !Number.isSafeInteger(q.revision)||q.revision<0||
    typeof q.badge!=='string'||!/^([AB])-00[1-5]$/.test(q.badge)||
    !REASONS[q.action].includes(q.reason)||
    (target&&(typeof q.target!=='string'||q.target.length>12))||
    (confirm&&q.confirmed!==true))fail('REQUETE_INVALIDE');
}
function transition(current,q,actor,at){
  invariant(current);
  if(current.revision!==q.revision)fail('REVISION_OBSOLETE');
  if(!Number.isSafeInteger(at)||at<=0)fail('HORLOGE_INVALIDE');
  const next=copy(current),b=next.badges.find(x=>x.id===q.badge);
  if(!b)fail('BADGE_INCONNU');
  const before=copy(b),related=[];
  if(q.action==='assign'){
    if(b.status!=='LIBRE')fail('ETAT_INCOMPATIBLE');
    if(!next.staff.includes(q.target))fail('COLLABORATEUR_INCONNU');
    if(next.badges.some(x=>live(x)&&x.staff===q.target))fail('COLLABORATEUR_DEJA_EQUIPE');
    b.staff=q.target;b.status='ACTIF';
  }else if(q.action==='suspend'){
    if(b.status!=='ACTIF')fail('ETAT_INCOMPATIBLE');b.status='SUSPENDU';
  }else if(q.action==='activate'){
    if(b.status!=='SUSPENDU')fail('ETAT_INCOMPATIBLE');b.status='ACTIF';
  }else if(q.action==='revoke'){
    if(!live(b))fail('ETAT_INCOMPATIBLE');b.status='REVOQUE';
  }else if(q.action==='replace'){
    if(!live(b))fail('ETAT_INCOMPATIBLE');
    const fresh=next.badges.find(x=>x.id===q.target);
    if(!fresh)fail('BADGE_INCONNU');
    if(fresh.status!=='LIBRE')fail('REMPLACEMENT_NON_DISPONIBLE');
    const old=copy(fresh);
    fresh.staff=b.staff;fresh.status='ACTIF';b.status='REVOQUE';
    related.push({before:old,after:copy(fresh)});
  }
  next.revision++;
  invariant(next);
  return {next,event:{seq:next.revision,requestId:q.requestId,actor,at,action:q.action,reason:q.reason,before,after:copy(b),related}};
}
function newRun(){
  const runId=crypto.randomBytes(16).toString('hex'),marks={runId,marker:MARK},prefix='tt-b8b:'+runId+':';
  const principals=[
    {id:'ADMIN-A1',site:'DEMO-A',role:'ADMIN',token:token()},
    {id:'ADMIN-A2',site:'DEMO-A',role:'ADMIN',token:token()},
    {id:'LECTEUR-A',site:'DEMO-A',role:'LECTEUR',token:token()},
    {id:'ADMIN-B1',site:'DEMO-B',role:'ADMIN',token:token()}
  ];
  const key=(site,kind,id)=>prefix+site+':'+kind+':'+id;
  const filter=(site,kind,id)=>({...marks,site,kind,_id:key(site,kind,id)});
  const scope={...marks,site:{$in:SITES},kind:{$in:['REGISTRY','AUDIT']},_id:{$regex:'^'+prefix}};
  const doc=(site,kind,id,value)=>({...filter(site,kind,id),value});
  return {principals,filter,scope,doc,marks,prefix};
}
// Mongo : une seule revision par etablissement, registre et audit en transaction.
// Tous les changements se disputent le meme document de cet etablissement.
// Pas de mise a jour d'un badge sans modification du registre ET ajout d'un audit.
// Les identifiants d'operation sont indexes via _id, uniques par execution/site.
function mongoStore(client,col,run){
  return {
    async seed(){await col.insertMany(SITES.map(site=>run.doc(site,'REGISTRY','state',fixture(site))),{writeConcern:{w:'majority'}});},
    async transaction(fn){
      const session=client.startSession();
      try{return await session.withTransaction(async()=>{
        const o={session};
        return fn({
          async registry(site){return (await col.findOne(run.filter(site,'REGISTRY','state'),o))?.value;},
          async receipt(site,id){return (await col.findOne(run.filter(site,'AUDIT',id),o))?.value;},
          async journal(site){
            const rows=await col.find({...run.marks,site,kind:'AUDIT',_id:{$regex:'^'+run.prefix+site+':AUDIT:'}},o).sort({'value.event.seq':1}).toArray();
            return rows.map(d=>d.value.event);
          },
          async write(site,prev,next){
            const r=await col.updateOne({...run.filter(site,'REGISTRY','state'),'value.revision':prev},{$set:{value:next}},o);
            if(r.matchedCount!==1)fail('REVISION_OBSOLETE');
          },
          async append(site,id,value){await col.insertOne(run.doc(site,'AUDIT',id,value),o);}
        });
      },TX);}finally{await session.endSession();}
    },
    async count(){return col.countDocuments(run.scope);},
    async clean(){await col.deleteMany(run.scope,{writeConcern:{w:'majority'}});if(await col.countDocuments(run.scope)!==0)fail('NETTOYAGE_INCOMPLET');}
  };
}
// Simulation locale de la meme interface de stockage, pas un test du driver.
function memoryStore(run,shared={data:new Map(),tail:Promise.resolve()}){
  const key=(site,kind,id)=>run.filter(site,kind,id)._id;
  const clone=v=>v===undefined?undefined:copy(v);
  return {
    async seed(){for(const site of SITES){const k=key(site,'REGISTRY','state');assert(!shared.data.has(k));shared.data.set(k,fixture(site));}},
    async transaction(fn){
      const prior=shared.tail;let release;
      shared.tail=new Promise(resolve=>release=resolve);await prior;
      const staged=copy(shared.data);
      try{
        const result=await fn({
          async registry(s){return clone(staged.get(key(s,'REGISTRY','state')));},
          async receipt(s,id){return clone(staged.get(key(s,'AUDIT',id)));},
          async journal(s){return [...staged].filter(([k])=>k.startsWith(run.prefix+s+':AUDIT:')).map(([,v])=>copy(v.event)).sort((a,b)=>a.seq-b.seq);},
          async write(s,prev,next){const k=key(s,'REGISTRY','state');if(staged.get(k)?.revision!==prev)fail('REVISION_OBSOLETE');staged.set(k,copy(next));},
          async append(s,id,value){const k=key(s,'AUDIT',id);if(staged.has(k))fail('CONFLIT_ID');staged.set(k,copy(value));}
        });
        shared.data=staged;return result;
      }finally{release();}
    },
    async count(){return [...shared.data.keys()].filter(k=>k.startsWith(run.prefix)).length;},
    async clean(){for(const k of shared.data.keys())if(k.startsWith(run.prefix))shared.data.delete(k);},
    reopen(){return memoryStore(run,shared);}
  };
}
function actorFor(run,header,site){
  const match=typeof header==='string'&&/^Bearer ([a-f0-9]{48})$/.exec(header);
  const principal=match&&run.principals.find(p=>same(p.token,match[1]));
  if(!principal)fail('AUTH_REFUSEE');
  if(principal.site!==site||!SITES.includes(site))fail('ETABLISSEMENT_REFUSE');
  return principal;
}
async function readRegistry(store,site){
  return store.transaction(async tx=>{
    const registry=await tx.registry(site);if(!registry)fail('INVARIANT');invariant(registry);
    const audit=await tx.journal(site);
    if(audit.length!==registry.revision||audit.some((e,i)=>e.seq!==i+1))fail('INVARIANT');
    return {registry,audit};
  });
}
function intent(q){return JSON.stringify([q.site,q.revision,q.action,q.badge,q.reason,q.target??null,q.confirmed??null]);}
async function execute(store,principal,q,at,fault){
  if(principal.role!=='ADMIN')fail('ROLE_REFUSE');
  validateAction(q);
  const hash=crypto.createHash('sha256').update(intent(q)).digest('hex');
  return store.transaction(async tx=>{
    const old=await tx.receipt(principal.site,q.requestId);
    // Meme ID + meme demande + meme acteur : restituer l'audit original.
    if(old){
      if(old.actor!==principal.id||old.hash!==hash)fail('ID_OPERATION_REFUSE');
      return old.result;
    }
    const state=await tx.registry(principal.site);if(!state)fail('INVARIANT');
    const {next,event}=transition(state,q,principal.id,at);
    await tx.write(principal.site,state.revision,next);
    if(fault==='AFTER_STATE')fail('PANNE_TEST');
    const result={ok:true,revision:next.revision,event};
    await tx.append(principal.site,q.requestId,{actor:principal.id,hash,event,result});
    if(fault==='AFTER_AUDIT')fail('PANNE_TEST');
    return result;
  });
}

// Banc HTTP prive. Aucune commande ou panne pilotable par la requete.
const API='/__staging/b8b';
const MAX_BODY=2048;
function json(res,status,value,head=false){
  if(res.destroyed)return;
  const body=JSON.stringify(value);
  res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Content-Length':Buffer.byteLength(body),
    'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'});
  res.end(head?undefined:body);
}
const refuse=(res,status,code)=>json(res,status,{ok:false,code});
function readJSON(req){
  return new Promise((resolve,reject)=>{
    let size=0,parts=[],large=false;
    req.on('data',p=>{size+=p.length;if(size>MAX_BODY){large=true;parts=[];}else if(!large)parts.push(p);});
    req.on('error',reject);req.on('aborted',()=>reject(Error('ABORT')));
    req.on('end',()=>{
      if(large){try{fail('BODY_TOO_LARGE');}catch(e){reject(e);}return;}
      try{resolve(JSON.parse(Buffer.concat(parts).toString('utf8')));}
      catch(_){try{fail('JSON_INVALIDE');}catch(e){reject(e);}}
    });
  });
}
const STATUS={
  AUTH_REFUSEE:401,ETABLISSEMENT_REFUSE:403,ROLE_REFUSE:403,REQUETE_INVALIDE:400,
  BADGE_INCONNU:404,COLLABORATEUR_INCONNU:404,REVISION_OBSOLETE:409,ETAT_INCOMPATIBLE:409,
  COLLABORATEUR_DEJA_EQUIPE:409,REMPLACEMENT_NON_DISPONIBLE:409,ID_OPERATION_REFUSE:409
};
function privateApi(store,run,controls){
  const active=new Set();
  const handle=async(req,res)=>{
    if(req.socket.remoteAddress!=='127.0.0.1')return refuse(res,403,'ACCES_INTERDIT');
    if(req.url!==API)return refuse(res,404,'ROUTE_INCONNUE');
    if(req.method!=='POST')return refuse(res,405,'METHODE_REFUSEE');
    if(req.headers.origin!==undefined||req.headers['x-forwarded-for']!==undefined)return refuse(res,403,'ORIGINE_REFUSEE');
    if(!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(req.headers['content-type']||'')||
       req.headers['content-encoding']!==undefined)return refuse(res,415,'FORMAT_REFUSE');
    if(Number(req.headers['content-length']||0)>MAX_BODY)return refuse(res,413,'REQUETE_TROP_LONGUE');
    let q;
    try{q=await readJSON(req);}catch(e){return refuse(res,e.safeCode==='BODY_TOO_LARGE'?413:400,e.safeCode==='BODY_TOO_LARGE'?'REQUETE_TROP_LONGUE':'JSON_INVALIDE');}
    try{
      if(!q||typeof q!=='object'||Array.isArray(q))fail('REQUETE_INVALIDE');
      const principal=actorFor(run,req.headers.authorization,q.site);
      if(q.op==='read'){
        if(!exact(q,['site','op']))fail('REQUETE_INVALIDE');
        return json(res,200,{ok:true,...await readRegistry(store,principal.site)});
      }
      if(q.op!=='execute')fail('REQUETE_INVALIDE');
      if(principal.role!=='ADMIN')fail('ROLE_REFUSE');
      validateAction(q);
      // Uniquement le code du banc peut injecter une panne.
      const fault=controls.fault;controls.fault=null;
      const result=await execute(store,principal,q,Date.now(),fault);
      if(fault==='DROP_REPLY'){req.socket.destroy();return;}
      return json(res,200,result);
    }catch(e){
      if(Object.hasOwn(STATUS,e?.safeCode))return refuse(res,STATUS[e.safeCode],e.safeCode);
      // Une erreur reseau/commit ne signifie pas que l'ecriture a echoue.
      return refuse(res,503,'OPERATION_NON_CONFIRMEE');
    }
  };
  const server=http.createServer({maxHeaderSize:8192},(req,res)=>{
    const p=handle(req,res).catch(()=>refuse(res,503,'OPERATION_NON_CONFIRMEE'));
    active.add(p);p.then(()=>active.delete(p),()=>active.delete(p));
  });
  server.requestTimeout=15000;server.headersTimeout=10000;server.keepAliveTimeout=1000;
  return {server,drain:async()=>{while(active.size)await Promise.allSettled([...active]);}};
}
function listen(server,port,host){
  return new Promise((resolve,reject)=>{
    server.once('error',reject);
    server.listen(port,host,()=>{server.removeListener('error',reject);resolve(server.address().port);});
  });
}
async function close(server){
  if(!server.listening)return;
  await new Promise((resolve,reject)=>{server.close(e=>e?reject(e):resolve());server.closeIdleConnections?.();});
}
function request(port,principal,payload,opts={}){
  const raw=opts.raw===undefined?JSON.stringify(payload):opts.raw;
  const body=Buffer.from(raw||'');
  return new Promise((resolve,reject)=>{
    const req=http.request({hostname:'127.0.0.1',port,path:opts.path||API,method:opts.method||'POST',agent:false,
      headers:{'Content-Type':'application/json','Content-Length':body.length,
        ...(principal?{Authorization:'Bearer '+principal.token}:{}),...opts.headers}},res=>{
      let parts=[],size=0;
      res.on('data',p=>{size+=p.length;if(size>131072){res.destroy();reject(Error('REPLY_TOO_LARGE'));}else parts.push(p);});
      res.on('error',reject);res.on('aborted',()=>reject(Error('REPLY_ABORTED')));
      res.on('end',()=>{try{resolve({status:res.statusCode,body:parts.length?JSON.parse(Buffer.concat(parts).toString()):null});}catch(e){reject(e);}});
    });
    req.on('error',reject);req.setTimeout(60000,()=>req.destroy(Error('REQUEST_TIMEOUT')));req.end(body);
  });
}
const id=()=>crypto.randomBytes(16).toString('hex');
async function suite(store,run,reopen,log=console.log){
  const [a,a2,reader,b]=run.principals,A=a.site,B=b.site,controls={fault:null};
  let api,port,n=0,originalError;
  const send=(p,q,o)=>request(port,p,q,o);
  const read=(p,site=p.site)=>({site,op:'read'});
  const action=(p,revision,act,badge,reason,target,requestId=id())=>({
    site:p.site,op:'execute',requestId,revision,action:act,badge,reason,
    ...(target===undefined?{}:{target}),...(['replace','revoke'].includes(act)?{confirmed:true}:{})
  });
  const get=async p=>{const r=await send(p,read(p));assert.equal(r.status,200);assert.equal(r.body.ok,true);return r.body;};
  const pair=async()=>[await get(a),await get(b),await store.count()];
  const expect=(r,status,code)=>{assert.equal(r.status,status);if(code)assert.equal(r.body.code,code);return r.body;};
  const denied=async(p,q,status,code,opts)=>{
    const before=await pair();expect(await send(p,q,opts),status,code);assert.deepEqual(await pair(),before);
  };
  const check=async(label,fn)=>{try{await fn();}catch(e){log(VERSION+' CONTROLE ECHEC : '+label);throw e;}n++;log(VERSION+' OK : '+label);};
  const state=(r,badge,status,staff)=>{
    assert.deepEqual(r.registry.badges.find(x=>x.id===badge),{id:badge,status,staff});
  };
  try{
    await store.seed();assert.equal(await store.count(),2);
    api=privateApi(store,run,controls);port=await listen(api.server,0,'127.0.0.1');
    let initialB,first,replace,revokedReceipt;
    await check('deux registres et journaux disjoints, lecture autorisee',async()=>{
      const ra=await get(a),rb=await get(b);initialB=rb;
      assert.deepEqual(ra.registry,fixture(A));assert.deepEqual(rb.registry,fixture(B));
      assert.deepEqual(ra.audit,[]);assert.deepEqual(rb.audit,[]);assert.deepEqual(await get(reader),ra);
    });
    await check('jeton absent ou inconnu : lecture refusee sans fuite',async()=>{
      await denied(null,read(a),401,'AUTH_REFUSEE');
      await denied({token:token()},read(a),401,'AUTH_REFUSEE');
    });
    await check('role lecture seule : modification refusee sans ecriture',async()=>{
      await denied(reader,action(a,0,'suspend','A-001','Controle du badge'),403,'ROLE_REFUSE');
    });
    await check('jeton A vers B et inversement : lecture et ecriture refusees',async()=>{
      await denied(a,read(b),403,'ETABLISSEMENT_REFUSE');
      await denied(b,read(a),403,'ETABLISSEMENT_REFUSE');
      await denied(a,action(b,0,'suspend','B-001','Controle du badge'),403,'ETABLISSEMENT_REFUSE');
      await denied(b,action(a,0,'suspend','A-001','Controle du badge'),403,'ETABLISSEMENT_REFUSE');
      await denied(a,{site:'production',op:'read'},403,'ETABLISSEMENT_REFUSE');
    });
    await check('identite, horloge, role et injection de panne client refuses',async()=>{
      const q=action(a,0,'suspend','A-001','Controle du badge');
      for(const extra of [{actor:'ADMIN-B1'},{now:1},{fault:'AFTER_AUDIT'},{role:'ADMIN'},{token:token()}])
        await denied(a,{...q,...extra},400,'REQUETE_INVALIDE');
      await denied(a,{...read(a),actor:'ADMIN-B1'},400,'REQUETE_INVALIDE');
    });
    await check('route, methode, origine et type de contenu verrouilles',async()=>{
      const q=read(a);
      await denied(a,q,404,'ROUTE_INCONNUE',{path:'/api/rh'});
      await denied(a,q,405,'METHODE_REFUSEE',{method:'PUT'});
      await denied(a,q,403,'ORIGINE_REFUSEE',{headers:{Origin:'https://example.com'}});
      await denied(a,q,403,'ORIGINE_REFUSEE',{headers:{'X-Forwarded-For':'1.2.3.4'}});
      await denied(a,q,415,'FORMAT_REFUSE',{headers:{'Content-Type':'text/plain'}});
    });
    await check('JSON invalide et corps trop long refuses',async()=>{
      await denied(a,null,400,'JSON_INVALIDE',{raw:'{'});
      await denied(a,null,413,'REQUETE_TROP_LONGUE',{raw:'x'.repeat(2200)});
    });
    await check('motif, identifiant et confirmation obligatoires',async()=>{
      const q=action(a,0,'revoke','A-001','Perte');
      await denied(a,{...q,confirmed:false},400,'REQUETE_INVALIDE');
      await denied(a,{...q,reason:''},400,'REQUETE_INVALIDE');
      await denied(a,{...q,requestId:'invalide'},400,'REQUETE_INVALIDE');
      await denied(a,{...q,revision:-1},400,'REQUETE_INVALIDE');
    });
    await check('collaborateur deja equipe actif ou suspendu refuse',async()=>{
      for(const staff of ['A-C1','A-C2'])await denied(a,action(a,0,'assign','A-003','Attribution initiale',staff),409,'COLLABORATEUR_DEJA_EQUIPE');
    });
    await check('badge ou collaborateur etranger refuse',async()=>{
      await denied(a,action(a,0,'suspend','B-001','Controle du badge'),404,'BADGE_INCONNU');
      await denied(a,action(a,0,'assign','A-003','Attribution initiale','B-C3'),404,'COLLABORATEUR_INCONNU');
    });
    await check('attribution : registre et audit uniques, acteur et heure serveur',async()=>{
      first=action(a,0,'assign','A-004','Attribution initiale','A-C3');
      const t=Date.now(),r=expect(await send(a,first),200),v=await get(a);
      state(v,'A-004','ACTIF','A-C3');assert.equal(v.registry.revision,1);
      assert.equal(r.event.actor,a.id);assert(r.event.at>=t&&r.event.at<=Date.now());
      assert.deepEqual(v.audit,[r.event]);assert.equal(await store.count(),3);
    });
    await check('meme demande : restitution exacte sans nouvelle ecriture',async()=>{
      const pre=await pair(),one=expect(await send(a,first),200),two=expect(await send(a,first),200);
      assert.deepEqual(one,two);assert.deepEqual(one.event,pre[0].audit[0]);assert.deepEqual(await pair(),pre);
    });
    await check('identifiant reutilise avec un autre contenu ou autre responsable refuse',async()=>{
      await denied(a,{...first,target:'A-C2'},409,'ID_OPERATION_REFUSE');
      await denied(a2,first,409,'ID_OPERATION_REFUSE');
    });
    await check('revision obsolete et seconde attribution refuses',async()=>{
      await denied(a,action(a,0,'suspend','A-001','Controle du badge'),409,'REVISION_OBSOLETE');
      await denied(a,action(a,1,'assign','A-004','Attribution initiale','A-C3'),409,'ETAT_INCOMPATIBLE');
    });
    await check('suspension conserve le collaborateur et le journal',async()=>{
      expect(await send(a,action(a,1,'suspend','A-001','Indisponibilite temporaire')),200);
      const v=await get(a);state(v,'A-001','SUSPENDU','A-C1');assert.equal(v.audit.length,2);
      await denied(a,action(a,2,'assign','A-003','Attribution initiale','A-C1'),409,'COLLABORATEUR_DEJA_EQUIPE');
    });
    await check('remplacement cible active ou etrangere refuse',async()=>{
      await denied(a,action(a,2,'replace','A-001','Perte','A-004'),409,'REMPLACEMENT_NON_DISPONIBLE');
      await denied(a,action(a,2,'replace','A-001','Perte','B-003'),404,'BADGE_INCONNU');
    });
    await check('panne apres ecriture registre : aucune modification ni audit',async()=>{
      replace=action(a,2,'replace','A-001','Perte','A-003');
      controls.fault='AFTER_STATE';await denied(a,replace,503,'OPERATION_NON_CONFIRMEE');
    });
    await check('panne apres ecriture audit : transaction annulee integralement',async()=>{
      controls.fault='AFTER_AUDIT';await denied(a,replace,503,'OPERATION_NON_CONFIRMEE');
    });
    await check('coupure TCP apres commit : remplacement atomique et recu original',async()=>{
      controls.fault='DROP_REPLY';
      await assert.rejects(send(a,replace));
      const v=await get(a);state(v,'A-001','REVOQUE','A-C1');state(v,'A-003','ACTIF','A-C1');
      assert.equal(v.audit.length,3);assert.equal(v.audit[2].related[0].after.id,'A-003');
      const pre=await pair(),r=expect(await send(a,replace),200);
      assert.deepEqual(r.event,v.audit[2]);assert.deepEqual(await pair(),pre);revokedReceipt=r;
    });
    await check('reutilisation et reactivation de badge revoque interdites',async()=>{
      await denied(a,action(a,3,'activate','A-001','Reprise de service'),409,'ETAT_INCOMPATIBLE');
      await denied(a,action(a,3,'assign','A-001','Attribution initiale','A-C1'),409,'ETAT_INCOMPATIBLE');
    });
    await check('reactivation du badge suspendu et etablissement B inchange',async()=>{
      expect(await send(a2,action(a2,3,'activate','A-002','Reprise de service')),200);
      const v=await get(a);state(v,'A-002','ACTIF','A-C2');assert.equal(v.audit[3].actor,a2.id);
      assert.deepEqual(await get(b),initialB);
    });
    await check('concurrence : deux badges pour le meme collaborateur, un seul gagne',async()=>{
      const q1=action(b,0,'assign','B-003','Attribution initiale','B-C3'),q2=action(b,0,'assign','B-004','Attribution initiale','B-C3');
      const rs=await Promise.all([send(b,q1),send(b,q2)]);
      assert.deepEqual(rs.map(r=>r.status).sort(),[200,409]);
      const v=await get(b);assert.equal(v.audit.length,1);
      assert.equal(v.registry.badges.filter(x=>live(x)&&x.staff==='B-C3').length,1);
      const loser=rs[0].status===409?q1:q2;
      await denied(b,{...loser,revision:1},409,'COLLABORATEUR_DEJA_EQUIPE');
    });
    await check('concurrence : meme identifiant, un seul audit et deux confirmations identiques',async()=>{
      const q=action(b,1,'suspend','B-001','Controle du badge');
      const rs=await Promise.all([send(b,q),send(b,q)]);
      assert.equal(rs[0].status,200);assert.equal(rs[1].status,200);assert.deepEqual(rs[0],rs[1]);
      const v=await get(b);state(v,'B-001','SUSPENDU','B-C1');assert.equal(v.audit.length,2);
    });
    await check('concurrence sur deux etablissements : deux operations independantes',async()=>{
      const [ra,rb]=await Promise.all([
        send(a,action(a,4,'suspend','A-004','Controle du badge')),
        send(b,action(b,2,'activate','B-002','Reprise de service'))
      ]);
      assert.equal(ra.status,200);assert.equal(rb.status,200);
      state(await get(a),'A-004','SUSPENDU','A-C3');state(await get(b),'B-002','ACTIF','B-C2');
    });
    await check('revocation definitive avec confirmation et audit',async()=>{
      expect(await send(a,action(a,5,'revoke','A-004','Vol')),200);
      const v=await get(a);state(v,'A-004','REVOQUE','A-C3');assert.equal(v.audit.length,6);
      await denied(a,action(a,6,'activate','A-004','Reprise de service'),409,'ETAT_INCOMPATIBLE');
    });
    await check('nouvelle connexion au stockage : registre, audit et recu conserves',async()=>{
      const v=await pair();
      await reopen(async other=>{
        for(const [i,site] of [A,B].entries()){
          const readback=await readRegistry(other,site);assert.deepEqual({ok:true,...readback},v[i]);
        }
        const r=await execute(other,a,replace,Date.now(),null);assert.deepEqual(r,revokedReceipt);
      });
      assert.deepEqual(await pair(),v);
    });
    await check('coherence finale : 2 registres, 9 audits, aucune attribution double',async()=>{
      const [ra,rb,total]=await pair();
      assert.equal(ra.registry.revision,6);assert.equal(rb.registry.revision,3);
      assert.equal(ra.audit.length+rb.audit.length,9);assert.equal(total,11);
      invariant(ra.registry);invariant(rb.registry);
    });
  }catch(e){originalError=e;throw e;}
  finally{
    try{if(api){await close(api.server);await api.drain();}}
    finally{
      try{await store.clean();assert.equal(await store.count(),0);log(VERSION+' NETTOYAGE OK : uniquement les documents fictifs de cette execution.');}
      catch(e){log(VERSION+' NETTOYAGE NON CONFIRME : collection de test uniquement.');if(!originalError)throw e;}
    }
  }
  return n;
}
function publicStatus(){
  return http.createServer((req,res)=>{
    if(!['GET','HEAD'].includes(req.method)||!['/','/healthz'].includes(req.url))return refuse(res,404,'ROUTE_INCONNUE');
    json(res,200,{service:'iCHEF TIME TRUST STAGING',version:VERSION,status:'OK',mode:'REGISTRE_SYNTHETIQUE',apiPublique:false},req.method==='HEAD');
  });
}
async function checkPublic(){
  const s=publicStatus(),p=await listen(s,0,'127.0.0.1');
  try{
    const h=await request(p,null,null,{path:'/healthz',method:'GET',raw:''});
    assert.equal(h.status,200);assert.equal(h.body.apiPublique,false);assert.equal(h.body.version,VERSION);
    assert.equal((await request(p,null,null)).status,404);
    assert.equal((await request(p,null,{}, {path:'/healthz'})).status,404);
    assert.equal((await request(p,null,null,{path:'/healthz',method:'HEAD',raw:''})).body,null);
  }finally{await close(s);}
}
async function selfTest(){
  const env={RENDER:'true',RENDER_SERVICE_NAME:SERVICE,RENDER_EXTERNAL_HOSTNAME:SERVICE+'.onrender.com',RENDER_GIT_BRANCH:BRANCH,
    MONGO_URI:'mongodb+srv://user:fake%40p@fixture.mongodb.net/'+DB+'?authSource=admin&retryWrites=true&w=majority'};
  const fp=fingerprint('user','fixture.mongodb.net');
  assert.ok(validate(env,fp));
  const patches=[{RENDER:'false'},{RENDER_GIT_BRANCH:'main'},{RENDER_SERVICE_NAME:'tableau-system'},
    {RENDER_EXTERNAL_HOSTNAME:'tableau-system.onrender.com'},{MONGO_URI:env.MONGO_URI.replace(DB,'production')},
    {MONGO_URI:env.MONGO_URI.replace('fixture.mongodb.net','different.mongodb.net')},
    {MONGO_URI:env.MONGO_URI+'&tls=false'},{MONGO_URI:env.MONGO_URI+'&authSource=admin'},
    {MONGO_URI:env.MONGO_URI.replace('mongodb+srv:','mongodb:')}];
  for(const patch of patches)assert.throws(()=>validate({...env,...patch},fp));
  assert.throws(()=>validate(env));
  console.log(VERSION+' OK : 10 refus de configuration et verrou Atlas.');
  const run=newRun(),store=memoryStore(run);
  const n=await suite(store,run,async f=>f(store.reopen()));
  await checkPublic();
  console.log(VERSION+' SELF-TEST OK : '+n+' controles HTTP/registre + 10 refus environnement + statut public ; MongoDB simule.');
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
  const args=process.argv.slice(2);
  if(args.length===1&&args[0]==='--self-test'){phase='SELF_TEST';return selfTest();}
  if(args.length)fail('REFUS_ENVIRONNEMENT');
  const uri=validate(process.env),port=Number(process.env.PORT||10000);
  if(!Number.isInteger(port)||port<1||port>65535)fail('REFUS_ENVIRONNEMENT');
  phase='CONNEXION';
  const {MongoClient}=require(path.join(__dirname,'.tt-v365i-deps','node_modules','mongodb'));
  const createClient=()=>new MongoClient(uri,{tls:true,tlsAllowInvalidCertificates:false,tlsAllowInvalidHostnames:false,
    serverSelectionTimeoutMS:15000,connectTimeoutMS:10000,socketTimeoutMS:20000,maxPoolSize:4,minPoolSize:0,retryReads:true});
  const client=createClient();let n;
  try{
    await client.connect();const db=client.db(DB);
    phase='PING';if((await db.command({ping:1}))?.ok!==1)fail('PING_REFUSE');
    phase='METADONNEES';if(!(await db.listCollections({name:'staging_setup'},{nameOnly:true,maxTimeMS:5000}).toArray()).some(c=>c.name==='staging_setup'))fail('COLLECTION_TEST_ABSENTE');
    const run=newRun(),store=mongoStore(client,db.collection(COLLECTION),run);
    phase='API_HTTP_TRANSACTIONNELLE';
    n=await suite(store,run,async f=>{
      const second=createClient();
      try{await second.connect();return await f(mongoStore(second,second.db(DB).collection(COLLECTION),run));}
      finally{await second.close();}
    });
  }finally{await client.close();}
  phase='STATUT_PUBLIC';await checkPublic();
  console.log(VERSION+' REGISTRE TRANSACTIONS STAGING OK : '+n+' controles ; donnees fictives uniquement.');
  await listen(publicStatus(),port,'0.0.0.0');
  console.log(VERSION+' HTTP STATUT PRET : API privee fermee, aucune ecriture publique.');
}
main().catch(e=>{console.error(VERSION+' ECHEC : '+safeError(e)+' | PHASE='+phase);process.exitCode=1;});
