'use strict';
// iCHEF TIME TRUST V365I-B8C : banc d'integration SDM + registre + pointage fictif.
// STAGING exclusivement : aucun badge reel, aucune cle reelle, aucune donnee RH.
// Un registre par etablissement, une revision administrative et un serial commun.
// Les ecritures admin et pointage passent par le meme document transactionnel.
// API de test loopback, jetons et cles aleatoires ephemeres, aucun secret dans Mongo.
// Nettoyage limite aux documents de cette execution. Statut public lecture seule.
// --self-test : stockage simule et HTTP local, sans MongoDB ni reseau externe.
const http=require('node:http');
const path=require('node:path');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');
const VERSION='V365I-B8C';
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
const COLLECTION='tt_v365i_b8c_probe';
const MARK='ICHEF_STAGING_SYNTHETIC_V365I_B8C';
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
  return {site,revision:0,serial:0,punchSeq:0,staff:[1,2,3].map(n=>k+'-C'+n),badges:[
    {id:k+'-001',status:'ACTIF',staff:k+'-C1',counter:0},
    {id:k+'-002',status:'SUSPENDU',staff:k+'-C2',counter:0},
    {id:k+'-003',status:'LIBRE',staff:null,counter:0},
    {id:k+'-004',status:'LIBRE',staff:null,counter:0},
    {id:k+'-005',status:'REVOQUE',staff:k+'-C3',counter:0}
  ],presence:[1,2,3].map(n=>({staff:k+'-C'+n,onDuty:false,lastAt:null}))};
}
function invariant(state){
  if(!SITES.includes(state.site)||!Number.isSafeInteger(state.revision)||state.revision<0||
    !Array.isArray(state.staff)||!Array.isArray(state.badges)||state.badges.length!==5||
    !assertSameList(state.staff,fixture(state.site).staff)||
    !assertSameList(state.badges.map(b=>b.id),fixture(state.site).badges.map(b=>b.id)))fail('INVARIANT');
  if(!Number.isSafeInteger(state.serial)||state.serial<state.revision||
    !Number.isSafeInteger(state.punchSeq)||state.punchSeq<0||state.serial<state.revision+state.punchSeq||
    !Array.isArray(state.presence)||!assertSameList(state.presence.map(x=>x.staff),state.staff))fail('INVARIANT');
  for(const x of state.presence)if(typeof x.onDuty!=='boolean'||(x.lastAt!==null&&(!Number.isSafeInteger(x.lastAt)||x.lastAt<=0))||
    (x.lastAt===null&&x.onDuty))fail('INVARIANT');
  const seen=new Set();
  for(const b of state.badges){
    if(!STATES.includes(b.status)||!Number.isSafeInteger(b.counter)||b.counter<0||b.counter>=0xffffff)fail('INVARIANT');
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
  next.revision++;next.serial++;
  invariant(next);
  return {next,event:{seq:next.revision,serial:next.serial,requestId:q.requestId,actor,at,action:q.action,reason:q.reason,before,after:copy(b),related}};
}
// Moteur AES-CMAC / SDM repris de B6 (vecteurs publics NXP AN12196).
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

const KINDS=['REGISTRY','AUDIT','PUNCH_RECEIPT','ARCHIVE','PUNCH_AUDIT'];
const COOLDOWN_MS=60000; // delai serveur B6, distinct de l'anti-double-lecture UI 8 s.
function newRun(){
  const runId=crypto.randomBytes(16).toString('hex'),marks={runId,marker:MARK},prefix='tt-b8c:'+runId+':';
  const principals=[];
  for(const site of SITES){
    const k=site.slice(-1);
    for(const [name,role] of [['ADMIN','ADMIN'],['LECTEUR','LECTEUR'],['BORNE1','BORNE'],['BORNE2','BORNE']])
      principals.push({id:k+'-'+name,site,role,token:token()});
  }
  const material=SITES.map(site=>({site,meta:crypto.randomBytes(16),badges:fixture(site).badges.map(b=>({
    id:b.id,uid:crypto.randomBytes(7).toString('hex').toUpperCase(),key:crypto.randomBytes(16)
  }))}));
  assert.equal(new Set(material.flatMap(x=>x.badges.map(b=>b.uid))).size,10);
  const key=(site,kind,id)=>prefix+site+':'+kind+':'+id;
  const filter=(site,kind,id)=>({...marks,site,kind,_id:key(site,kind,id)});
  const scope={...marks,site:{$in:SITES},kind:{$in:KINDS},_id:{$regex:'^'+prefix}};
  const doc=(site,kind,id,value)=>({...filter(site,kind,id),value});
  const cache=new Map();
  // Generateur strictement prive : preuves synthetiques uniquement, pas de cles reelles.
  function proof(site,id,counter){
    const m=material.find(x=>x.site===site),b=m.badges.find(x=>x.id===id);
    const k=site+':'+id+':'+counter;
    if(!cache.has(k))cache.set(k,{picc:syntheticPICC(m.meta,b.uid,counter),
      mac:expectedMac(b.key,b.uid,counter).toString('hex').toUpperCase()});
    return copy(cache.get(k));
  }
  function verified(site,p){
    if(!exact(p,['picc','mac'])||typeof p.mac!=='string'||!/^[A-F0-9]{16}$/.test(p.mac))fail('PREUVE_REFUSEE');
    const m=material.find(x=>x.site===site);
    if(!m)fail('PREUVE_REFUSEE');
    const {uid,counter}=decodePICC(m.meta,p.picc);
    const b=m.badges.find(x=>x.uid===uid);
    if(!b||counter<1||counter>=0xffffff||
      !crypto.timingSafeEqual(expectedMac(b.key,uid,counter),Buffer.from(p.mac,'hex')))fail('PREUVE_REFUSEE');
    return {badge:b.id,counter,digest:createHash('sha256').update(p.picc+':'+p.mac).digest('hex')};
  }
  return {principals,filter,scope,doc,marks,prefix,proof,verified};
}
// Mongo : un serial commun admin + pointage. Toute transaction d'ecriture
// modifie le meme document de son etablissement, ce qui arbitre les conflits.
// Les preuves, cles, jetons et UID ne sont jamais exposes par le statut public.
function mongoStore(client,col,run){
  return {
    async seed(){await col.insertMany(SITES.map(site=>run.doc(site,'REGISTRY','state',fixture(site))),{writeConcern:{w:'majority'}});},
    async transaction(fn){
      const session=client.startSession();
      try{return await session.withTransaction(async()=>{
        const o={session};
        return fn({
          async registry(site){return (await col.findOne(run.filter(site,'REGISTRY','state'),o))?.value;},
          async get(site,kind,id){return (await col.findOne(run.filter(site,kind,id),o))?.value;},
          async snapshot(site){
            return col.find({...run.marks,site,kind:{$in:KINDS},_id:{$regex:'^'+run.prefix+site+':'}},o).toArray();
          },
          async write(site,prev,next){
            const r=await col.updateOne({...run.filter(site,'REGISTRY','state'),'value.serial':prev},{$set:{value:next}},o);
            if(r.matchedCount!==1)fail('REVISION_OBSOLETE');
          },
          async append(site,kind,id,value){await col.insertOne(run.doc(site,kind,id,value),o);}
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
          async get(s,kind,id){return clone(staged.get(key(s,kind,id)));},
          async snapshot(s){
            return [...staged].filter(([k])=>k.startsWith(run.prefix+s+':')).map(([k,v])=>({kind:k.slice((run.prefix+s+':').length).split(':')[0],value:copy(v)}));
          },
          async write(s,prev,next){const k=key(s,'REGISTRY','state');if(staged.get(k)?.serial!==prev)fail('REVISION_OBSOLETE');staged.set(k,copy(next));},
          async append(s,kind,id,value){const k=key(s,kind,id);if(staged.has(k))fail('CONFLIT_ID');staged.set(k,copy(value));}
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
    const rows=await tx.snapshot(site);
    const values=kind=>rows.filter(x=>x.kind===kind).map(x=>x.value).sort((a,b)=>(a.serial??a.event.serial)-(b.serial??b.event.serial));
    const regs=values('REGISTRY');if(regs.length!==1)fail('INVARIANT');
    const registry=regs[0];invariant(registry);
    const audit=values('AUDIT').map(x=>x.event),receipts=values('PUNCH_RECEIPT');
    const archives=values('ARCHIVE'),punchAudit=values('PUNCH_AUDIT');
    if(audit.length!==registry.revision||audit.some((e,i)=>e.seq!==i+1)||
      archives.length!==registry.punchSeq||punchAudit.length!==archives.length||
      receipts.length+audit.length!==registry.serial)fail('INVARIANT');
    const accepted=receipts.filter(x=>x.result.ok);
    if(accepted.length!==archives.length||archives.some((x,i)=>x.event.seq!==i+1)||
      !assertSameList(archives.map(x=>x.event),punchAudit.map(x=>x.event))||
      !assertSameList(archives.map(x=>x.event),accepted.map(x=>x.result.event)))fail('INVARIANT');
    const serials=[...audit.map(x=>x.serial),...receipts.map(x=>x.serial)].sort((a,b)=>a-b);
    if(serials.some((x,i)=>x!==i+1))fail('INVARIANT');
    return {registry,audit,archives,punchAudit,receipts};
  });
}
function intent(q){return JSON.stringify([q.site,q.revision,q.action,q.badge,q.reason,q.target??null,q.confirmed??null]);}
async function execute(store,principal,q,at,fault){
  if(principal.role!=='ADMIN')fail('ROLE_REFUSE');
  validateAction(q);
  const hash=crypto.createHash('sha256').update(intent(q)).digest('hex');
  return store.transaction(async tx=>{
    const old=await tx.get(principal.site,'AUDIT',q.requestId);
    // Meme ID + meme demande + meme acteur : restituer l'audit original.
    if(old){
      if(old.actor!==principal.id||old.hash!==hash)fail('ID_OPERATION_REFUSE');
      return old.result;
    }
    const state=await tx.registry(principal.site);if(!state)fail('INVARIANT');
    const {next,event}=transition(state,q,principal.id,at);
    await tx.write(principal.site,state.serial,next);
    if(fault==='AFTER_STATE')fail('PANNE_TEST');
    const result={ok:true,revision:next.revision,event};
    await tx.append(principal.site,'AUDIT',q.requestId,{actor:principal.id,hash,event,result});
    if(fault==='AFTER_AUDIT')fail('PANNE_TEST');
    return result;
  });
}


async function commitPunch(store,run,principal,q,now,fault){
  if(principal.role!=='BORNE')fail('ROLE_REFUSE');
  if(!exact(q,['site','op','proof'])||!Number.isSafeInteger(now)||now<=0)fail('REQUETE_INVALIDE');
  const {badge,counter,digest}=run.verified(principal.site,q.proof);
  const site=principal.site,key=badge+':'+counter;
  return store.transaction(async tx=>{
    const state=await tx.registry(site);if(!state)fail('INVARIANT');invariant(state);
    const b=state.badges.find(x=>x.id===badge);
    if(!b||b.status==='REVOQUE')fail('BADGE_INELIGIBLE');
    const prior=await tx.get(site,'PUNCH_RECEIPT',key);
    if(prior){
      if(b.status!=='ACTIF')fail('BADGE_INELIGIBLE');
      if(prior.actor!==principal.id||prior.digest!==digest)fail('REJEU_REFUSE');
      // Un badge revoque est refuse avant restitution; un badge suspendu ne restitue rien.
      // Meme preuve, meme borne, badge actif : resultat original, y compris refus.
      return prior.result;
    }
    if(counter<=b.counter)fail('COMPTEUR_REJOUE');
    const next=copy(state),fresh=next.badges.find(x=>x.id===badge);
    fresh.counter=counter;next.serial++;
    let result,event;
    // Une preuve valide d'un badge libre/suspendu, presentee a sa borne autorisee,
    // est consommee sans pointage pour eviter sa reutilisation apres activation.
    // Une preuve jamais presentee au serveur n'a pas de timestamp cryptographique.
    if(fresh.status!=='ACTIF')result={ok:false,code:'BADGE_INELIGIBLE'};
    else{
      const person=next.presence.find(x=>x.staff===fresh.staff);
      if(!person)fail('INVARIANT');
      if(person.lastAt!==null&&now-person.lastAt<COOLDOWN_MS)result={ok:false,code:'POINTAGE_RECENT'};
      else{
        person.onDuty=!person.onDuty;person.lastAt=now;next.punchSeq++;
        event={seq:next.punchSeq,serial:next.serial,site,badge,staff:person.staff,
          type:person.onDuty?'ENTREE':'SORTIE',at:now,actor:principal.id};
        result={ok:true,event};
      }
    }
    invariant(next);
    await tx.write(site,state.serial,next);
    if(fault==='AFTER_STATE')fail('PANNE_TEST');
    if(event){
      await tx.append(site,'ARCHIVE',key,{serial:next.serial,event});
      await tx.append(site,'PUNCH_AUDIT',key,{serial:next.serial,event});
    }
    await tx.append(site,'PUNCH_RECEIPT',key,{serial:next.serial,actor:principal.id,proofCounter:counter,badge,digest,result});
    if(fault==='AFTER_AUDIT')fail('PANNE_TEST');
    return result;
  });
}
// Banc HTTP prive. Aucune commande ou panne pilotable par la requete.
const API='/__staging/b8c';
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
  PREUVE_REFUSEE:403,BADGE_INELIGIBLE:403,REJEU_REFUSE:409,COMPTEUR_REJOUE:409,AUTH_REFUSEE:401,ETABLISSEMENT_REFUSE:403,ROLE_REFUSE:403,REQUETE_INVALIDE:400,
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
        if(!['ADMIN','LECTEUR'].includes(principal.role))fail('ROLE_REFUSE');
        if(!exact(q,['site','op']))fail('REQUETE_INVALIDE');
        return json(res,200,{ok:true,...await readRegistry(store,principal.site)});
      }
      if(q.op==='execute'){
        if(principal.role!=='ADMIN')fail('ROLE_REFUSE');
        validateAction(q);
      }else if(q.op==='punch'){
        if(principal.role!=='BORNE')fail('ROLE_REFUSE');
        if(!exact(q,['site','op','proof']))fail('REQUETE_INVALIDE');
      }else fail('REQUETE_INVALIDE');
      // Horloge et pannes virtuelles controlees par le banc, jamais par HTTP.
      const fault=controls.fault;controls.fault=null;
      const result=q.op==='execute'?await execute(store,principal,q,controls.now,fault):
        await commitPunch(store,run,principal,q,controls.now,fault);
      if(fault==='DROP_REPLY'){req.socket.destroy();return;}
      return json(res,result.ok?200:result.code==='BADGE_INELIGIBLE'?403:409,result);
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
  const A='DEMO-A',B='DEMO-B',pr=(site,role,name)=>run.principals.find(x=>x.site===site&&x.role===role&&(!name||x.id.endsWith(name)));
  const a=pr(A,'ADMIN'),b=pr(B,'ADMIN'),reader=pr(A,'LECTEUR'),t=pr(A,'BORNE','1'),t2=pr(A,'BORNE','2'),u=pr(B,'BORNE','1');
  const base=Date.UTC(2026,0,1,9),controls={now:base,fault:null};
  let api,port,n=0,originalError;
  const send=(p,q,o)=>request(port,p,q,o);
  const read=p=>({site:p.site,op:'read'});
  const act=(p,revision,action,badge,reason,target)=>({
    site:p.site,op:'execute',requestId:id(),revision,action,badge,reason,
    ...(target===undefined?{}:{target}),...(['replace','revoke'].includes(action)?{confirmed:true}:{})
  });
  const punch=(p,badge,counter)=>({site:p.site,op:'punch',proof:run.proof(p.site,badge,counter)});
  const get=async p=>{const r=await send(p,read(p));assert.equal(r.status,200);assert.equal(r.body.ok,true);return r.body;};
  const snap=()=>Promise.all([get(a),get(b)]);
  const expect=(r,status,code)=>{assert.equal(r.status,status);if(code)assert.equal(r.body.code,code);return r.body;};
  const denied=async(p,q,status,code,opts)=>{
    const before=await snap();expect(await send(p,q,opts),status,code);assert.deepEqual(await snap(),before);
  };
  const check=async(label,fn)=>{try{await fn();}catch(e){log(VERSION+' CONTROLE ECHEC : '+label);throw e;}n++;log(VERSION+' OK : '+label);};
  const badge=(v,id)=>v.registry.badges.find(x=>x.id===id);
  const person=(v,id)=>v.registry.presence.find(x=>x.staff===id);
  const confirmed=(r,kind,staff,badgeId)=>{
    const v=expect(r,200);assert.equal(v.ok,true);assert.equal(v.event.type,kind);
    assert.equal(v.event.staff,staff);assert.equal(v.event.badge,badgeId);return v;
  };
  async function consumeRefusal(p,q,code,status,admin){
    const before=await get(admin);
    expect(await send(p,q),status,code);
    const after=await get(admin);
    assert.equal(after.registry.serial,before.registry.serial+1);
    assert.equal(after.registry.punchSeq,before.registry.punchSeq);
    assert.deepEqual(after.registry.presence,before.registry.presence);
    assert.deepEqual(after.audit,before.audit);assert.deepEqual(after.archives,before.archives);
    assert.deepEqual(after.punchAudit,before.punchAudit);assert.equal(after.receipts.length,before.receipts.length+1);
    assert.equal(after.receipts.at(-1).result.code,code);
    expect(await send(p,q),status,code);assert.deepEqual(await get(admin),after);
  }
  try{
    await store.seed();assert.equal(await store.count(),2);
    api=privateApi(store,run,controls);port=await listen(api.server,0,'127.0.0.1');
    let initialB,first,firstResult,suspendedProof,freeProof,replacement,replaceResult,freshProof,freshResult,retryProof,retryResult;
    await check('registres et pointages initialement disjoints ; lecteur autorise',async()=>{
      assert.deepEqual((await get(a)).registry,fixture(A));initialB=await get(b);
      assert.deepEqual(initialB.registry,fixture(B));assert.equal(initialB.archives.length,0);
      assert.deepEqual(await get(reader),await get(a));
    });
    await check('droits serveur : borne sans administration, admin sans pointage, lecture seule',async()=>{
      await denied(t,read(a),403,'ROLE_REFUSE');
      await denied(t,act(a,0,'suspend','A-001','Controle du badge'),403,'ROLE_REFUSE');
      await denied(a,punch(t,'A-001',1),403,'ROLE_REFUSE');
      await denied(reader,act(a,0,'suspend','A-001','Controle du badge'),403,'ROLE_REFUSE');
    });
    await check('jeton inconnu, mauvais etablissement et preuve etrangere refuses sans ecriture',async()=>{
      const q=punch(t,'A-001',1);
      await denied(null,q,401,'AUTH_REFUSEE');
      await denied(u,q,403,'ETABLISSEMENT_REFUSE');
      await denied(t,{site:A,op:'punch',proof:run.proof(B,'B-001',1)},403,'PREUVE_REFUSEE');
      await denied(a,read(b),403,'ETABLISSEMENT_REFUSE');
    });
    await check('preuve alteree ou compteur limite refuse, sans consommation',async()=>{
      const q=punch(t,'A-001',1),flip=x=>(x[0]==='A'?'B':'A')+x.slice(1);
      await denied(t,{...q,proof:{...q.proof,mac:flip(q.proof.mac)}},403,'PREUVE_REFUSEE');
      await denied(t,{...q,proof:{...q.proof,picc:'00'}},403,'PREUVE_REFUSEE');
      await denied(t,punch(t,'A-001',0),403,'PREUVE_REFUSEE');
      await denied(t,punch(t,'A-001',0xffffff),403,'PREUVE_REFUSEE');
    });
    await check('aucun choix client de collaborateur, heure, operation RH ou panne',async()=>{
      const q=punch(t,'A-001',1);
      for(const extra of [{staff:'A-C2'},{now:1},{type:'SORTIE'},{fault:'AFTER_AUDIT'}])
        await denied(t,{...q,...extra},400,'REQUETE_INVALIDE');
      await denied(t,q,403,'ORIGINE_REFUSEE',{headers:{Origin:'https://example.com'}});
      await denied(t,q,404,'ROUTE_INCONNUE',{path:'/api/rh'});
      await denied(t,null,400,'JSON_INVALIDE',{raw:'{'});
    });
    await check('badge libre et badge suspendu : preuve consommee sans pointage ni archive RH',async()=>{
      freeProof=punch(t,'A-003',1);suspendedProof=punch(t,'A-002',1);
      await consumeRefusal(t,freeProof,'BADGE_INELIGIBLE',403,a);
      await consumeRefusal(t,suspendedProof,'BADGE_INELIGIBLE',403,a);
      const v=await get(a);assert.equal(badge(v,'A-003').counter,1);assert.equal(badge(v,'A-002').counter,1);
      await denied(t,punch(t,'A-005',1),403,'BADGE_INELIGIBLE');
    });
    await check('badge actif et preuve valide : entree et archivage atomiques',async()=>{
      first=punch(t,'A-001',1);
      firstResult=confirmed(await send(t,first),'ENTREE','A-C1','A-001');
      const v=await get(a);assert.equal(person(v,'A-C1').onDuty,true);
      assert.equal(v.archives.length,1);assert.deepEqual(v.archives[0].event,firstResult.event);
      assert.equal(person(v,'A-C1').lastAt,base);assert.equal(badge(v,'A-001').counter,1);
    });
    await check('rejeu meme borne : recu original ; autre borne : aucun recu',async()=>{
      const before=await snap();assert.deepEqual(expect(await send(t,first),200),firstResult);
      await denied(t2,first,409,'REJEU_REFUSE');assert.deepEqual(await snap(),before);
    });
    await check('suspension apres pointage : ancien recu non divulgue, presence conservee',async()=>{
      expect(await send(a,act(a,0,'suspend','A-001','Controle du badge')),200);
      await denied(t,first,403,'BADGE_INELIGIBLE');
      await consumeRefusal(t,punch(t,'A-001',2),'BADGE_INELIGIBLE',403,a);
      const v=await get(a);assert.equal(person(v,'A-C1').onDuty,true);assert.equal(v.archives.length,1);
    });
    await check('reactivation : preuve refusee pendant suspension reste refusee',async()=>{
      expect(await send(a,act(a,1,'activate','A-002','Reprise de service')),200);
      await denied(t,suspendedProof,403,'BADGE_INELIGIBLE');
      const r=confirmed(await send(t,punch(t,'A-002',2)),'ENTREE','A-C2','A-002');
      assert.equal(r.event.at,base);
    });
    await check('attribution double et remplacement etranger interdits',async()=>{
      await denied(a,act(a,2,'assign','A-003','Attribution initiale','A-C2'),409,'COLLABORATEUR_DEJA_EQUIPE');
      await denied(a,act(a,2,'replace','A-001','Perte','B-003'),404,'BADGE_INCONNU');
      await denied(a,act(a,2,'replace','A-001','Perte','A-002'),409,'REMPLACEMENT_NON_DISPONIBLE');
    });
    await check('panne admin apres ecriture du registre : aucune modification ni pointage',async()=>{
      replacement=act(a,2,'replace','A-001','Perte','A-003');
      controls.fault='AFTER_STATE';await denied(a,replacement,503,'OPERATION_NON_CONFIRMEE');
    });
    await check('remplacement perdu : ancien revoque, nouveau actif, meme presence',async()=>{
      controls.fault='DROP_REPLY';await assert.rejects(send(a,replacement));
      const v=await get(a);assert.equal(badge(v,'A-001').status,'REVOQUE');
      assert.equal(badge(v,'A-003').status,'ACTIF');assert.equal(badge(v,'A-003').staff,'A-C1');
      assert.equal(person(v,'A-C1').onDuty,true);assert.equal(v.archives.length,2);
      replaceResult=expect(await send(a,replacement),200);assert.deepEqual(replaceResult.event,v.audit.at(-1));
      assert.deepEqual(await get(a),v);
    });
    await check('badge revoque : ni lecture nouvelle ni recu ancien ni reactivation',async()=>{
      await denied(t,first,403,'BADGE_INELIGIBLE');
      await denied(t,punch(t,'A-001',3),403,'BADGE_INELIGIBLE');
      await denied(a,act(a,3,'activate','A-001','Reprise de service'),409,'ETAT_INCOMPATIBLE');
    });
    await check('badge nouvellement attribue : preuve libre refusee reste refusee',async()=>{
      await denied(t,freeProof,403,'BADGE_INELIGIBLE');
      await consumeRefusal(t,punch(t,'A-003',2),'POINTAGE_RECENT',409,a);
      assert.equal(person(await get(a),'A-C1').onDuty,true);
    });
    await check('nouveau badge preserve entree anterieure : sortie apres delai serveur',async()=>{
      controls.now=base+COOLDOWN_MS+1;
      // Une preuve refusee par delai ne devient pas valide une minute plus tard.
      await denied(t,punch(t,'A-003',2),409,'POINTAGE_RECENT');
      freshProof=punch(t,'A-003',4);
      freshResult=confirmed(await send(t,freshProof),'SORTIE','A-C1','A-003');
      await denied(t,punch(t,'A-003',3),409,'COMPTEUR_REJOUE');
      assert.equal(person(await get(a),'A-C1').onDuty,false);
    });
    await check('panne avant commit pointage : compteur, presence, archives et audit annules',async()=>{
      controls.now+=COOLDOWN_MS+1;retryProof=punch(t,'A-003',5);
      controls.fault='AFTER_STATE';await denied(t,retryProof,503,'OPERATION_NON_CONFIRMEE');
      controls.fault='AFTER_AUDIT';await denied(t,retryProof,503,'OPERATION_NON_CONFIRMEE');
    });
    await check('coupure TCP apres commit : nouvelle entree unique, recu et heure intacts',async()=>{
      controls.fault='DROP_REPLY';await assert.rejects(send(t,retryProof));
      const v=await get(a);assert.equal(v.archives.length,4);
      retryResult=confirmed(await send(t,retryProof),'ENTREE','A-C1','A-003');
      assert.deepEqual(retryResult.event,v.archives.at(-1).event);assert.deepEqual(await get(a),v);
    });
    await check('concurrence meme preuve : un seul passage et deux recus identiques',async()=>{
      controls.now+=COOLDOWN_MS+1;
      const q=punch(t,'A-003',6),rs=await Promise.all([send(t,q),send(t,q)]);
      confirmed(rs[0],'SORTIE','A-C1','A-003');assert.deepEqual(rs[0],rs[1]);
      assert.equal((await get(a)).archives.length,5);
    });
    await check('etablissement B intact avant son premier passage',async()=>assert.deepEqual(await get(b),initialB));
    await check('concurrence suspension / pointage : ordre transactionnel commun',async()=>{
      const q=punch(u,'B-001',1),op=act(b,0,'suspend','B-001','Controle du badge');
      const [ra,rp]=await Promise.all([send(b,op),send(u,q)]);
      const adminEvent=expect(ra,200).event,v=await get(b);
      assert.equal(badge(v,'B-001').status,'SUSPENDU');assert.equal(v.audit.length,1);
      const receipt=v.receipts.find(x=>x.badge==='B-001'&&x.proofCounter===1);assert(receipt);
      if(rp.status===200){
        confirmed(rp,'ENTREE','B-C1','B-001');assert(receipt.serial<adminEvent.serial);assert.equal(v.archives.length,1);
      }else{
        expect(rp,403,'BADGE_INELIGIBLE');assert(receipt.serial>adminEvent.serial);assert.equal(v.archives.length,0);
      }
      await denied(u,q,403,'BADGE_INELIGIBLE');
      await consumeRefusal(u,punch(u,'B-001',2),'BADGE_INELIGIBLE',403,b);
    });
    await check('concurrence remplacement / pointage : ancien badge refuse apres remplacement',async()=>{
      const op=act(b,1,'replace','B-001','Perte','B-003'),q=punch(u,'B-001',3);
      const [ra,rp]=await Promise.all([send(b,op),send(u,q)]);
      const adminEvent=expect(ra,200).event,v=await get(b);
      expect(rp,403,'BADGE_INELIGIBLE');assert.equal(badge(v,'B-001').status,'REVOQUE');
      const receipt=v.receipts.find(x=>x.badge==='B-001'&&x.proofCounter===3);
      if(receipt)assert(receipt.serial<adminEvent.serial); // refus si suspension gagnante, aucun recu si remplacement gagnant.
      assert.equal(badge(v,'B-003').status,'ACTIF');assert.equal(badge(v,'B-003').staff,'B-C1');
      await denied(u,q,403,'BADGE_INELIGIBLE');
    });
    await check('pointages simultanes sur deux etablissements, compteurs et journaux independants',async()=>{
      controls.now+=COOLDOWN_MS+1;
      const vb=await get(b),kindB=person(vb,'B-C1').onDuty?'SORTIE':'ENTREE';
      const [ra,rb]=await Promise.all([send(t,punch(t,'A-003',7)),send(u,punch(u,'B-003',1))]);
      confirmed(ra,'ENTREE','A-C1','A-003');confirmed(rb,kindB,'B-C1','B-003');
      assert.equal((await get(a)).archives.length,6);
      assert.equal((await get(b)).archives.length,vb.archives.length+1);
    });
    await check('concurrence remplacement d un badge ACTIF / pointage : aucun passage apres revocation',async()=>{
      const before=await get(b);controls.now+=COOLDOWN_MS+1;
      const q=punch(u,'B-003',2),op=act(b,2,'replace','B-003','Perte','B-004');
      const [ra,rp]=await Promise.all([send(b,op),send(u,q)]);
      const adminEvent=expect(ra,200).event,v=await get(b);
      assert.equal(badge(v,'B-003').status,'REVOQUE');assert.equal(badge(v,'B-004').status,'ACTIF');
      assert.equal(badge(v,'B-004').staff,'B-C1');
      const receipt=v.receipts.find(x=>x.badge==='B-003'&&x.proofCounter===2);
      if(rp.status===200){
        const kind=person(before,'B-C1').onDuty?'SORTIE':'ENTREE';
        const accepted=confirmed(rp,kind,'B-C1','B-003');
        assert(receipt&&accepted.event.serial===receipt.serial&&receipt.serial<adminEvent.serial);
        assert.equal(v.archives.length,before.archives.length+1);
        assert.equal(person(v,'B-C1').onDuty,!person(before,'B-C1').onDuty);
      }else{
        expect(rp,403,'BADGE_INELIGIBLE');assert.equal(receipt,undefined);
        assert.deepEqual(v.archives,before.archives);assert.deepEqual(v.registry.presence,before.registry.presence);
      }
      await denied(u,q,403,'BADGE_INELIGIBLE');
      // Le nouveau badge poursuit la meme presence, sans recreer le collaborateur.
      controls.now+=COOLDOWN_MS+1;
      const kind=person(v,'B-C1').onDuty?'SORTIE':'ENTREE';
      confirmed(await send(u,punch(u,'B-004',1)),kind,'B-C1','B-004');
    });
    await check('nouvelle connexion Mongo : registre, presence, audit et recu accessibles en test',async()=>{
      const v=await snap();
      await reopen(async other=>{
        for(const [i,site] of [A,B].entries())assert.deepEqual({ok:true,...await readRegistry(other,site)},v[i]);
        assert.deepEqual(await execute(other,a,replacement,controls.now,null),replaceResult);
        assert.deepEqual(await commitPunch(other,run,t,retryProof,controls.now,null),retryResult);
        assert.deepEqual(await commitPunch(other,run,t,freshProof,controls.now,null),freshResult);
      });
      assert.deepEqual(await snap(),v);
    });
    await check('coherence finale : chaque pointage a son archive, audit et recu ; serie commune',async()=>{
      const [ra,rb]=await snap();
      assert.equal(ra.audit.length,3);assert.equal(rb.audit.length,3);
      assert.equal(ra.archives.length,6);assert(rb.archives.length>=2&&rb.archives.length<=4);
      for(const v of [ra,rb]){
        invariant(v.registry);
        assert.equal(v.registry.punchSeq,v.archives.length);
        assert.equal(v.registry.serial,v.audit.length+v.receipts.length);
      }
      assert.equal(await store.count(),2+[ra,rb].reduce((n,v)=>n+v.audit.length+v.archives.length*2+v.receipts.length,0));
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
    json(res,200,{service:'iCHEF TIME TRUST STAGING',version:VERSION,status:'OK',mode:'INTEGRATION_SDM_REGISTRE_SYNTHETIQUE',apiPublique:false},req.method==='HEAD');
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
  checkPublishedVector();console.log(VERSION+' CRYPTO NXP OK : vecteur public valide.');
  const run=newRun(),store=memoryStore(run);
  const n=await suite(store,run,async f=>f(store.reopen()));
  await checkPublic();
  console.log(VERSION+' SELF-TEST OK : '+n+' controles HTTP/SDM/registre/pointage + 10 refus environnement + vecteur NXP + statut public ; MongoDB simule.');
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
  phase='VECTEUR_PUBLIC';checkPublishedVector();console.log(VERSION+' CRYPTO NXP OK : vecteur public valide.');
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
  console.log(VERSION+' INTEGRATION SDM REGISTRE POINTAGE STAGING OK : '+n+' controles ; donnees fictives uniquement.');
  await listen(publicStatus(),port,'0.0.0.0');
  console.log(VERSION+' HTTP STATUT PRET : API privee fermee, aucune ecriture publique.');
}
main().catch(e=>{console.error(VERSION+' ECHEC : '+safeError(e)+' | PHASE='+phase);process.exitCode=1;});
