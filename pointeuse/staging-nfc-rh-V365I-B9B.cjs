'use strict';
// iCHEF TIME TRUST V365I-B9B : demonstration integree distante, moteur valide B8C.
// STAGING exclusivement : aucun badge reel, aucune cle reelle, aucune donnee RH.
// Un registre par etablissement, une revision administrative et un serial commun.
// Les ecritures admin et pointage passent par le meme document transactionnel.
// Banc loopback conserve ; interface distante authentifiee, simulation uniquement.
// Nettoyage limite a cette execution ; TTL separe pour les arrets brutaux.
// --self-test : stockage simule et HTTP local, sans MongoDB ni reseau externe.
const http=require('node:http');
const path=require('node:path');
const crypto=require('node:crypto');
const assert=require('node:assert/strict');
const VERSION='V365I-B9B';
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
const COLLECTION='tt_v365i_b9b_demo';
const MARK='ICHEF_STAGING_SYNTHETIC_V365I_B9A';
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
  return {site,revision:0,serial:0,punchSeq:0,rhRevision:0,staff:[1,2,3].map(n=>k+'-C'+n),badges:[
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
    !Number.isSafeInteger(state.rhRevision)||state.rhRevision<0||state.serial<state.revision+state.punchSeq+state.rhRevision||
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

const KINDS=['REGISTRY','AUDIT','PUNCH_RECEIPT','ARCHIVE','PUNCH_AUDIT','RH_CORRECTION'];
const COOLDOWN_MS=60000; // delai serveur B6, distinct de l'anti-double-lecture UI 8 s.
function newRun(){
  const runId=crypto.randomBytes(16).toString('hex'),marks={runId,marker:MARK},prefix='tt-b9b:'+runId+':';
  const expireAt=new Date(Date.now()+24*60*60*1000);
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
  const doc=(site,kind,id,value)=>({...filter(site,kind,id),expireAt,value});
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
    async clean(){await col.deleteMany(run.scope,{writeConcern:{w:'majority'}});if(await col.countDocuments(run.scope)!==0)fail('NETTOYAGE_INCOMPLET');},
    async cleanSite(site){const q={...run.scope,site};await col.deleteMany(q,{writeConcern:{w:'majority'}});if(await col.countDocuments(q)!==0)fail('NETTOYAGE_INCOMPLET');}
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
    async cleanSite(site){for(const k of shared.data.keys())if(k.startsWith(run.prefix+site+':'))shared.data.delete(k);},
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

// Lecture coherente de tous les journaux, dans un seul snapshot transactionnel.
async function registrySnapshot(tx,site){
  const rows=await tx.snapshot(site);
  const values=kind=>rows.filter(x=>x.kind===kind).map(x=>x.value).sort((a,b)=>(a.serial??a.event.serial)-(b.serial??b.event.serial));
  const regs=values('REGISTRY');if(regs.length!==1)fail('INVARIANT');
  const registry=regs[0];invariant(registry);
  const audit=values('AUDIT').map(x=>x.event),receipts=values('PUNCH_RECEIPT');
  const archives=values('ARCHIVE'),punchAudit=values('PUNCH_AUDIT'),corrections=values('RH_CORRECTION').map(x=>x.event);
  if(audit.length!==registry.revision||audit.some((e,i)=>e.seq!==i+1)||
    archives.length!==registry.punchSeq||punchAudit.length!==archives.length||
    corrections.length!==registry.rhRevision||corrections.some((e,i)=>e.seq!==i+1)||
    receipts.length+audit.length+corrections.length!==registry.serial)fail('INVARIANT');
  const accepted=receipts.filter(x=>x.result.ok);
  if(accepted.length!==archives.length||archives.some((x,i)=>x.event.seq!==i+1)||
    !assertSameList(archives.map(x=>x.event),punchAudit.map(x=>x.event))||
    !assertSameList(archives.map(x=>x.event),accepted.map(x=>x.result.event)))fail('INVARIANT');
  const serials=[...audit.map(x=>x.serial),...receipts.map(x=>x.serial),...corrections.map(x=>x.serial)].sort((a,b)=>a-b);
  if(serials.some((x,i)=>x!==i+1))fail('INVARIANT');
  return {registry,audit,archives,punchAudit,receipts,corrections};
}
async function readRegistry(store,site){return store.transaction(tx=>registrySnapshot(tx,site));}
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
const API='/__staging/b9b';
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
async function coreSelfTest(){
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
  console.log(VERSION+' MOTEUR B8C OK : '+n+' controles HTTP/SDM/registre/pointage + 10 refus environnement + vecteur NXP + statut public ; MongoDB simule.');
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

// B9B : projection RH de demonstration. Les archives NFC restent immuables.
// Les rectifications RH n'agissent jamais sur le registre de presence de la borne.
const RH_ZONE='Europe/Paris', DAY_MS=86400000, RH_REASONS=['Oubli de pointage','Erreur de saisie','Pointage en double','Validation du responsable'];
const RH_TYPES=['ENTREE','SORTIE'];
const civilFmt=new Intl.DateTimeFormat('en-CA',{timeZone:RH_ZONE,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function localMinute(ms){
  const p=Object.fromEntries(civilFmt.formatToParts(ms).map(x=>[x.type,x.value]));
  return p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute;
}
const localDay=ms=>localMinute(ms).slice(0,10);
function civilCandidates(s){
  if(typeof s!=='string'||!/^20\d\d-\d\d-\d\dT\d\d:\d\d$/.test(s))return [];
  const naive=Date.parse(s+':00Z');if(!Number.isFinite(naive))return [];
  // Paris (2020-2099 en pratique) : ne jamais choisir arbitrairement une heure
  // ambigue au changement d'heure. Utiliser Intl pour confirmer l'heure locale.
  return [60,120].map(off=>naive-off*60000).filter(t=>localMinute(t)===s);
}
function manualTime(s,now){
  const list=civilCandidates(s);
  if(list.length!==1)fail('HEURE_LOCALE_INVALIDE');
  if(list[0]>now||list[0]<now-31*DAY_MS)fail('DATE_HORS_PLAGE');
  return list[0];
}
function nextMidnight(ms){
  const d=new Date(localDay(ms)+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+1);
  const candidates=civilCandidates(d.toISOString().slice(0,10)+'T00:00');
  if(candidates.length!==1||candidates[0]<=ms)fail('INVARIANT');
  return candidates[0];
}
function effectiveEvents(v){
  const events=new Map();
  for(const {event:e} of v.archives){
    const key='p:'+e.seq;
    events.set(key,{key,staff:e.staff,type:e.type,at:e.at,source:'NFC_FICTIF',badge:e.badge});
  }
  for(const c of v.corrections){
    if(c.target){
      if(!events.has(c.target)||!assertSameList(events.get(c.target),c.before))fail('INVARIANT');
      events.delete(c.target);
    }
    if(c.after){
      if(events.has(c.after.key)||!v.registry.staff.includes(c.after.staff))fail('INVARIANT');
      events.set(c.after.key,c.after);
    }
  }
  return [...events.values()].sort((a,b)=>a.at-b.at||a.key.localeCompare(b.key));
}
function rhReport(v){
  const events=effectiveEvents(v),days=new Map(),issues=[];
  const get=(staff,day)=>{
    const key=staff+'|'+day;if(!days.has(key))days.set(key,{staff,day,workMs:0,gapMs:0,issues:0});
    return days.get(key);
  };
  const flag=(e,code)=>{const day=localDay(e.at);get(e.staff,day).issues++;issues.push({staff:e.staff,key:e.key,at:e.at,day,code});};
  const work=(staff,start,end)=>{
    for(let a=start;a<end;){const b=Math.min(end,nextMidnight(a));get(staff,localDay(a)).workMs+=b-a;a=b;}
  };
  for(const staff of v.registry.staff){
    let open=null,lastEnd=null,openGap=null;
    for(const e of events.filter(x=>x.staff===staff)){
      get(staff,localDay(e.at));
      if(e.type==='ENTREE'){
        if(open){flag(open,'SORTIE_MANQUANTE');lastEnd=null;}
        open=e;openGap=lastEnd!==null&&e.at>lastEnd&&localDay(lastEnd)===localDay(e.at)?{day:localDay(e.at),ms:e.at-lastEnd}:null;
      }else if(!open){flag(e,'ENTREE_MANQUANTE');lastEnd=null;openGap=null;}
      else if(e.at<=open.at){flag(e,'HEURES_CONFLICTUELLES');open=null;lastEnd=null;openGap=null;}
      else{
        work(staff,open.at,e.at);
        if(openGap)get(staff,openGap.day).gapMs+=openGap.ms;
        open=null;lastEnd=e.at;openGap=null;
      }
    }
    if(open)flag(open,'SORTIE_ATTENDUE');
  }
  return {timezone:RH_ZONE,serial:v.registry.serial,events,corrections:v.corrections,
    days:[...days.values()].sort((a,b)=>a.day.localeCompare(b.day)||a.staff.localeCompare(b.staff)),issues};
}
function validateCorrection(q){
  if(!q||typeof q!=='object'||!['add','replace','exclude'].includes(q.action))fail('REQUETE_INVALIDE');
  const keys=['op','runId','action','requestId','serial','reason','confirmed',...(q.action==='add'?['staff','type','localTime']:q.action==='replace'?['target','type','localTime']:['target'])];
  if(!exact(q,keys)||q.confirmed!==true||typeof q.requestId!=='string'||!/^[a-f0-9]{32}$/.test(q.requestId)||
    !Number.isSafeInteger(q.serial)||q.serial<0||!RH_REASONS.includes(q.reason)||
    (q.action==='add'&&(typeof q.staff!=='string'||! /^[AB]-C[1-3]$/.test(q.staff)))||
    (q.action!=='add'&&(typeof q.target!=='string'||! /^(p:[1-9]\d{0,5}|c:[a-f0-9]{32})$/.test(q.target)))||
    (q.action!=='exclude'&&(!RH_TYPES.includes(q.type)||typeof q.localTime!=='string'||q.localTime.length!==16)))fail('REQUETE_INVALIDE');
}
const rhIntent=q=>JSON.stringify([q.action,q.serial,q.reason,q.staff??null,q.target??null,q.type??null,q.localTime??null,q.confirmed]);
async function correctRh(store,actor,q,now,fault=null){
  if(actor.role!=='ADMIN')fail('ROLE_REFUSE');
  validateCorrection(q);
  if(!Number.isSafeInteger(now)||now<=0)fail('HORLOGE_INVALIDE');
  const hash=createHash('sha256').update(rhIntent(q)).digest('hex'),site=actor.site;
  return store.transaction(async tx=>{
    const old=await tx.get(site,'RH_CORRECTION',q.requestId);
    if(old){if(old.hash!==hash||old.actor!==actor.id)fail('ID_OPERATION_REFUSE');return old.result;}
    const v=await registrySnapshot(tx,site),state=v.registry;
    if(q.serial!==state.serial)fail('REVISION_OBSOLETE');
    const events=effectiveEvents(v),before=q.action==='add'?null:events.find(e=>e.key===q.target);
    if(q.action!=='add'&&!before)fail('POINTAGE_INCONNU');
    const staff=q.action==='add'?q.staff:before.staff;
    if(!state.staff.includes(staff))fail('COLLABORATEUR_INCONNU');
    const at=q.action==='exclude'?null:manualTime(q.localTime,now);
    if(at!==null&&events.some(e=>e.staff===staff&&e.at===at&&e.key!==q.target))fail('HEURES_CONFLICTUELLES');
    const after=q.action==='exclude'?null:{key:'c:'+q.requestId,staff,type:q.type,at,source:'CORRECTION_RH',badge:null};
    const next=copy(state);next.rhRevision++;next.serial++;invariant(next);
    const event={site,seq:next.rhRevision,serial:next.serial,requestId:q.requestId,actor:actor.id,at:now,action:q.action,reason:q.reason,target:q.target??null,before,after};
    const result={ok:true,event};
    await tx.write(site,state.serial,next);
    if(fault==='AFTER_STATE')fail('PANNE_TEST');
    await tx.append(site,'RH_CORRECTION',q.requestId,{actor:actor.id,hash,event,result});
    if(fault==='AFTER_AUDIT')fail('PANNE_TEST');
    return result;
  });
}

function checkRhCalendar(){
  assert.equal(civilCandidates('2026-03-29T02:30').length,0); // heure inexistante
  assert.equal(civilCandidates('2026-10-25T02:30').length,2); // heure ambigue
  assert.equal(civilCandidates('2026-02-30T12:00').length,0);
  assert.equal(nextMidnight(Date.parse('2026-03-29T00:00:00+01:00'))-Date.parse('2026-03-29T00:00:00+01:00'),23*3600000);
  assert.equal(nextMidnight(Date.parse('2026-10-25T00:00:00+02:00'))-Date.parse('2026-10-25T00:00:00+02:00'),25*3600000);
  const v={registry:{staff:['A-C1']},corrections:[],archives:[
    {event:{seq:1,staff:'A-C1',type:'ENTREE',at:Date.parse('2026-03-29T00:00:00+01:00')}},
    {event:{seq:2,staff:'A-C1',type:'SORTIE',at:Date.parse('2026-03-30T00:00:00+02:00')}}
  ]};
  assert.equal(rhReport(v).days.reduce((n,d)=>n+d.workMs,0),23*3600000);
  console.log(VERSION+' RH CALENDRIER OK : heures ambigues/inexistantes refusees ; durees reelles et changement d heure.');
}
async function rhSuite(store,run){
  const actors=validateCodes(JSON.stringify(randomCodes()));
  const [a,t,b,u]=actors,origin='https://test.invalid',runId=run.marks.runId;
  let now=Date.parse('2026-12-31T23:50:00+01:00'),n=0,port;
  const demo=demoServer(store,run,actors,origin,()=>now);
  const call=(actor,q,opts={})=>request(port,actor,q,{path:'/api/demo',...opts,headers:{Origin:origin,...opts.headers}});
  const eq=(r,status,code)=>{assert.equal(r.status,status);if(code)assert.equal(r.body.code,code);return r.body;};
  const view=async p=>eq(await call(p,{op:'view',runId}),200);
  const scan=async p=>eq(await call(p,{op:'scan',runId,badge:p.site.endsWith('A')?'A-001':'B-001',requestId:id()}),200);
  const correction=(serial,action,fields)=>({op:'rhCorrect',runId,serial,action,requestId:id(),reason:'Oubli de pointage',confirmed:true,...fields});
  const check=async(label,fn)=>{try{await fn();n++;console.log(VERSION+' RH OK : '+label);}catch(e){console.log(VERSION+' RH ECHEC : '+label);throw e;}};
  let initialB,original,oldCorrection;
  const day=(r,staff,date)=>r.rh.days.find(x=>x.staff===staff&&x.day===date);
  try{
    await store.seed();port=await listen(demo.server,0,'127.0.0.1');initialB=await view(b);
    await check('entree ouverte, aucune heure inventee ; roles interdisent la lecture RH par la borne',async()=>{
      await scan(t);const v=await view(a);
      assert.equal(v.rh.issues[0].code,'SORTIE_ATTENDUE');assert.equal(v.rh.days[0].workMs,0);
      eq(await call(t,{op:'view',runId}),403,'ROLE_REFUSE');
      eq(await call(t,correction(v.rh.serial,'add',{staff:'A-C1',type:'SORTIE',localTime:'2026-12-31T23:50'})),403,'ROLE_REFUSE');
    });
    await check('passage de mois, duree et interruptions exactes ; etablissement B inchange',async()=>{
      now+=20*60000;await scan(t);now+=10*60000;await scan(t);now+=10*60000;await scan(t);
      const v=await view(a);original=v.punches;assert.equal(v.rh.issues.length,0);
      assert.equal(day(v,'A-C1','2026-12-31').workMs,10*60000);
      assert.equal(day(v,'A-C1','2027-01-01').workMs,20*60000);
      assert.equal(day(v,'A-C1','2027-01-01').gapMs,10*60000);
      assert.deepEqual(await view(b),initialB);
    });
    await check('rectification atomique date/heure ; originaux et presence intacts ; recu identique',async()=>{
      const v=await view(a);oldCorrection=correction(v.rh.serial,'replace',{target:'p:2',type:'SORTIE',localTime:'2027-01-01T00:08'});
      const [x,y]=await Promise.all([call(a,oldCorrection),call(a,oldCorrection)]);assert.deepEqual(eq(x,200),eq(y,200));
      const w=await view(a);assert.equal(w.rh.corrections.length,1);assert.deepEqual(w.punches,original);assert.deepEqual(w.registry.presence,v.registry.presence);
      assert.equal(day(w,'A-C1','2027-01-01').workMs,18*60000);assert.equal(day(w,'A-C1','2027-01-01').gapMs,12*60000);
      assert.equal(w.rh.corrections[0].actor,a.id);assert.equal(w.rh.corrections[0].at,now);
      eq(await call(a,{...oldCorrection,reason:'Erreur de saisie'}),409,'ID_OPERATION_REFUSE');
      eq(await call(a,correction(v.rh.serial,'exclude',{target:'p:1'})),409,'REVISION_OBSOLETE');
    });
    await check('roles, collaborateurs et dates refuses ; aucun client ne fixe acteur ou horloge',async()=>{
      const v=await view(a),s=v.rh.serial;
      const base=correction(s,'add',{staff:'A-C2',type:'SORTIE',localTime:'2027-01-01T00:01'});
      eq(await call(a,{...base,staff:'B-C1'}),404,'COLLABORATEUR_INCONNU');
      eq(await call(a,{...base,actor:'FAKE'}),400,'REQUETE_INVALIDE');
      eq(await call(a,{...base,confirmed:false}),400,'REQUETE_INVALIDE');
      eq(await call(a,{...base,requestId:id(),localTime:'2027-01-01T01:00'}),400,'DATE_HORS_PLAGE');
      eq(await call(a,{...base,requestId:id(),localTime:'2026-02-30T00:01'}),400,'HEURE_LOCALE_INVALIDE');
      eq(await call(a,correction(s,'add',{staff:'A-C1',type:'ENTREE',localTime:'2026-12-31T23:50'})),409,'HEURES_CONFLICTUELLES');
      eq(await call(b,correction(initialB.rh.serial,'exclude',{target:'p:1'})),404,'POINTAGE_INCONNU');
      assert.deepEqual(await view(a),v);assert.deepEqual(await view(b),initialB);
    });
    await check('oubli entree detecte ; ajout et annulation traces ; aucun impact borne',async()=>{
      const v=await view(a);const out=correction(v.rh.serial,'add',{staff:'A-C2',type:'SORTIE',localTime:'2027-01-01T00:25'});
      eq(await call(a,out),200);let w=await view(a);assert(w.rh.issues.some(x=>x.staff==='A-C2'&&x.code==='ENTREE_MANQUANTE'));
      const into=correction(w.rh.serial,'add',{staff:'A-C2',type:'ENTREE',localTime:'2027-01-01T00:15'});
      eq(await call(a,into),200);w=await view(a);assert.equal(day(w,'A-C2','2027-01-01').workMs,10*60000);assert(!w.rh.issues.some(x=>x.staff==='A-C2'));
      eq(await call(a,correction(w.rh.serial,'exclude',{target:'c:'+into.requestId})),200);w=await view(a);
      assert.equal(day(w,'A-C2','2027-01-01').workMs,0);assert(w.rh.issues.some(x=>x.staff==='A-C2'));
      assert.deepEqual(w.punches,original);assert.deepEqual(w.registry.presence,v.registry.presence);
    });
    await check('panne apres registre ou journal : annulation complete ; concurrence controlee',async()=>{
      const v=await view(a);
      const q=correction(v.rh.serial,'add',{staff:'A-C3',type:'ENTREE',localTime:'2027-01-01T00:20'});
      for(const fault of ['AFTER_STATE','AFTER_AUDIT']){
        await assert.rejects(correctRh(store,a,q,now,fault),e=>e.safeCode==='PANNE_TEST');assert.deepEqual(await view(a),v);
      }
      const competing=correction(v.rh.serial,'add',{staff:'A-C3',type:'ENTREE',localTime:'2027-01-01T00:21'});
      const settled=await Promise.allSettled([correctRh(store,a,q,now),correctRh(store,a,competing,now)]);
      assert.equal(settled.filter(x=>x.status==='fulfilled').length,1);
      assert.equal(settled.find(x=>x.status==='rejected').reason.safeCode,'REVISION_OBSOLETE');
      const w=await view(a);assert.equal(w.rh.corrections.length,v.rh.corrections.length+1);assert.deepEqual(w.punches,original);
      assert.deepEqual(await correctRh(store,a,oldCorrection,now),{ok:true,event:w.rh.corrections[0]});
    });
    await check('lecture RH persistante, etablissement B independant ; nettoyage A seulement',async()=>{
      assert.deepEqual(await view(b),initialB);
      const va=await view(a),fresh=store.reopen?store.reopen():store;
      assert.deepEqual(rhReport(await readRegistry(fresh,'DEMO-A')),va.rh);
      await scan(u);const vb=await view(b);assert.equal(vb.punches.length,1);assert.equal(vb.rh.corrections.length,0);
      eq(await call(a,{op:'finish',runId,confirmed:true}),200);eq(await call(a,{op:'view',runId}),410,'SESSION_EXPIREE');
      assert.deepEqual(await view(b),vb);
      await store.transaction(async tx=>assert.equal((await tx.snapshot('DEMO-A')).length,0));
    });
    await check('expiration et nettoyage complet y compris corrections RH',async()=>{
      now+=LIFETIME;eq(await call(b,{op:'view',runId}),410,'SESSION_EXPIREE');await demo.expire();assert.equal(await store.count(),0);
    });
  }finally{await close(demo.server);await demo.drain();await store.clean();assert.equal(await store.count(),0);}
  return n;
}

const APP_HTML="<!doctype html><html lang=\"fr\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>iCHEF · Time Trust — B9B</title><link rel=\"stylesheet\" href=\"/app.css\"><script src=\"/app.js\" defer></script></head>\n<body><main><header><div><div class=\"brand\">iCHEF · TIME TRUST</div><h1 id=\"title\">Accès à la démonstration</h1><p id=\"subtitle\">V365I-B9B · STAGING</p></div><button id=\"logout\" class=\"secondary\" hidden>Se déconnecter</button></header>\n<div class=\"banner\">STAGING — Données fictives uniquement. Aucun pointage RH réel. La simulation NFC ne prouve pas l'authenticité d'un badge physique.</div>\n<section id=\"login\" class=\"panel login\"><h2>Connexion de test</h2><form id=\"loginForm\"><label for=\"token\">Code d'accès de démonstration</label><input id=\"token\" type=\"password\" autocomplete=\"off\" spellcheck=\"false\" maxlength=\"48\" required><button type=\"submit\">Se connecter</button></form><p class=\"muted\">Le code détermine l'établissement et le rôle. Il n'est pas conservé après rechargement.</p></section>\n<div id=\"notice\" class=\"notice\" role=\"status\" aria-live=\"polite\" hidden></div><button id=\"retry\" hidden>Réessayer la même opération</button>\n<section id=\"admin\" hidden>\n<nav class=\"tabs\" aria-label=\"Espace responsable\"><button id=\"tabBadges\" type=\"button\" class=\"secondary\" aria-pressed=\"true\">Badges et présence</button><button id=\"tabRh\" type=\"button\" class=\"secondary\" aria-pressed=\"false\">Suivi RH</button><button id=\"refresh\" class=\"secondary\">Actualiser</button></nav>\n<div id=\"badgePage\"><div class=\"toolbar\"><div id=\"counts\" class=\"counts\"></div></div><div class=\"grid\">\n<section class=\"panel\"><h2>Registre des badges</h2><div class=\"tablewrap\"><table><thead><tr><th>Badge fictif</th><th>Collaborateur</th><th>État</th><th>Action</th></tr></thead><tbody id=\"badges\"></tbody></table></div><p class=\"muted\">Un seul badge actif ou suspendu par collaborateur.</p></section>\n<section class=\"panel\"><h2>Gérer un badge</h2><form id=\"manage\"><label for=\"badge\">Badge</label><select id=\"badge\"></select><label for=\"action\">Opération</label><select id=\"action\"></select><div id=\"targetGroup\" hidden><label id=\"targetLabel\" for=\"target\">Cible</label><select id=\"target\"></select></div><label for=\"reason\">Motif</label><select id=\"reason\"></select><button id=\"apply\" type=\"submit\">Appliquer en simulation</button></form></section></div>\n<div class=\"grid equal\"><section class=\"panel\"><h2>Présence de test</h2><ul id=\"presence\"></ul></section><section class=\"panel\"><h2>Derniers pointages</h2><ul id=\"punches\"></ul></section></div>\n<section class=\"panel\"><h2>Historique des opérations</h2><ul id=\"audit\"></ul></section>\n</div>\n<div id=\"rhPage\" hidden>\n<section class=\"panel\">\n<div class=\"rhHead\"><div><h2>Relevé mensuel · simulation</h2><p class=\"muted\">Heures calculées à partir des pointages effectifs. Fuseau Europe/Paris.</p></div><div class=\"monthControl\"><label for=\"rhMonth\">Mois</label><input id=\"rhMonth\" type=\"month\" required><button id=\"rhExport\" type=\"button\" class=\"secondary\">Exporter CSV</button></div></div>\n<div class=\"tablewrap\"><table><thead><tr><th>Collaborateur</th><th>Travail calculé</th><th>Interruptions observées</th><th>À vérifier</th></tr></thead><tbody id=\"rhTotals\"></tbody></table></div>\n<p class=\"muted\">Une interruption entre deux périodes clôturées n'est pas automatiquement une pause légale ou rémunérée. Les périodes ouvertes ne sont pas comptabilisées. Sans planning, une journée sans pointage ne prouve pas une absence. Aucun salaire réel.</p>\n</section>\n<section class=\"panel\"><h2>Détail journalier</h2><div class=\"tablewrap\"><table><thead><tr><th>Jour</th><th>Collaborateur</th><th>Travail calculé</th><th>Interruptions</th><th>À vérifier</th></tr></thead><tbody id=\"rhDays\"></tbody></table></div><p id=\"rhEmpty\" class=\"muted\">Aucun pointage pour ce mois.</p></section>\n<div class=\"grid equal\">\n<section class=\"panel\"><h2>Pointages à vérifier · toute la session</h2><ul id=\"rhIssues\"></ul><p class=\"muted\">Une sortie attendue peut simplement correspondre à une présence en cours.</p><h2 class=\"subheading\">Pointages effectifs</h2><ul id=\"rhEvents\"></ul></section>\n<section class=\"panel\"><h2>Rectifier un pointage</h2>\n<form id=\"rhForm\"><label for=\"rhAction\">Action</label><select id=\"rhAction\"><option value=\"add\">Ajouter un pointage oublié</option><option value=\"replace\">Rectifier un pointage</option><option value=\"exclude\">Écarter du calcul RH</option></select>\n<div id=\"rhStaffGroup\"><label for=\"rhStaff\">Collaborateur fictif</label><select id=\"rhStaff\"></select></div>\n<div id=\"rhTargetGroup\" hidden><label for=\"rhTarget\">Pointage effectif</label><select id=\"rhTarget\"></select></div>\n<div id=\"rhTimeGroup\"><label for=\"rhType\">Type</label><select id=\"rhType\"><option value=\"ENTREE\">Entrée</option><option value=\"SORTIE\">Sortie</option></select><label for=\"rhTime\">Date et heure corrigées (Paris, à la minute)</label><input id=\"rhTime\" type=\"datetime-local\" step=\"60\"></div>\n<label for=\"rhReason\">Motif</label><select id=\"rhReason\"><option>Oubli de pointage</option><option>Erreur de saisie</option><option>Pointage en double</option><option>Validation du responsable</option></select>\n<button id=\"rhApply\" type=\"submit\">Enregistrer la correction fictive</button></form><p class=\"muted\">L'original reste dans l'historique des pointages. Une correction RH ne change ni le badge, ni la présence de la borne. Date passée, dans les 31 derniers jours.</p></section></div>\n<section class=\"panel\"><h2>Journal des corrections RH</h2><ul id=\"rhJournal\"></ul></section>\n</div>\n<section class=\"panel danger\"><h2>Clôturer cette démonstration</h2><p>Supprime uniquement les données fictives de cet établissement pour cette exécution. L'autre établissement reste intact.</p><button id=\"finish\" class=\"secondary\">Clôturer et nettoyer</button></section>\n</section>\n<section id=\"terminal\" hidden class=\"panel terminal\"><h2>Borne One Touch · simulation</h2><div id=\"terminalState\" class=\"state\" role=\"status\" aria-live=\"polite\"><strong>Prêt pour un badge fictif</strong><p>Sélectionne une puce de démonstration.</p></div><form id=\"scanForm\"><label for=\"scanBadge\">Badge à présenter (simulation)</label><select id=\"scanBadge\"></select><button type=\"submit\">Présenter le badge</button></form><p class=\"muted\">Délai serveur : 60 secondes par collaborateur. Le serveur crée la preuve SDM fictive. Aucune puce physique n'est lue.</p></section>\n<footer>Session fictive temporaire : persistance MongoDB pendant l'exécution, même après rechargement. Un redémarrage crée une nouvelle démonstration. Durée maximale : 2 h.</footer></main></body></html>\n";

const APP_CSS=":root{font-family:system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;color:#173c46;background:#edf2f3;line-height:1.45;--line:#d2dfe0;--muted:#516a72;--ink:#173c46}*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0}main{max-width:1320px;margin:auto;padding:34px 28px}header{display:flex;align-items:center;justify-content:space-between;gap:18px;margin-bottom:24px}.brand{font-weight:850;letter-spacing:.12em;font-size:.95rem}h1{font-size:clamp(2rem,4vw,3rem);line-height:1.1;margin:12px 0 6px}h2{font-size:1.2rem;margin:0 0 20px}p{margin:8px 0}#subtitle,footer,.muted{color:var(--muted)}.banner{background:#fff4da;border:1px solid #e4d3a9;padding:15px 18px;border-radius:11px;color:#765416;margin:0 0 20px}.panel{background:white;border:1px solid var(--line);border-radius:17px;padding:23px;margin:0 0 16px;min-width:0}.login,.terminal{max-width:640px;margin:0 auto 20px}.grid{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);gap:16px}.grid.equal{grid-template-columns:1fr 1fr}.toolbar{display:flex;gap:12px;align-items:center;margin-bottom:16px}.counts{flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.metric{background:white;border:1px solid var(--line);border-radius:12px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:5px;color:var(--muted)}.metric strong{font-size:1.65rem;color:var(--ink)}label{display:block;font-weight:650;margin:12px 0 6px}input,select,button{font:inherit;color:inherit;border-radius:9px}input,select{border:1px solid #b6c9cc;background:white;padding:12px;display:block;width:100%;min-height:47px}button{border:1px solid transparent;background:var(--ink);color:white;font-weight:700;padding:12px 18px;cursor:pointer;min-height:44px}form button{width:100%;margin-top:18px}.secondary{border-color:#b9cbcd;background:white;color:var(--ink)}button:disabled,input:disabled,select:disabled{opacity:.55;cursor:not-allowed}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #427d87;outline-offset:2px}.tablewrap{overflow:auto}table{border-collapse:collapse;width:100%;text-align:left}th,td{border-bottom:1px solid #e0e8e9;padding:12px 9px;white-space:nowrap}th{font-size:.82rem;color:var(--muted)}td:first-child{font-weight:700}.pill{display:inline-block;padding:5px 9px;border-radius:7px;font-size:.8rem;font-weight:700;background:#edf2f3}.ACTIF,.green{background:#e4f3e9;color:#196340}.SUSPENDU,.amber{background:#fff0d4;color:#7a581c}.REVOQUE,.red{background:#fbe9ea;color:#9c3448}.notice{padding:14px 18px;border-radius:10px;margin-bottom:12px;background:#e2ebee}.notice.green,.state.green{background:#e4f3e9;color:#196340}.notice.red,.state.red{background:#fbe9ea;color:#9c3448}.notice.amber,.state.amber{background:#fff0d4;color:#7a581c}.state{padding:24px 20px;border-radius:12px;background:#edf2f3;margin-bottom:20px;min-height:120px}.state strong{font-size:1.5rem;display:block}.state p{font-size:1.02rem}ul{list-style:none;margin:0;padding:0}li{border-bottom:1px solid #e0e8e9;padding:11px 0;overflow-wrap:anywhere}li:last-child{border-bottom:0}.danger{border-color:#e5cbca}.danger p{color:#7a4a48}footer{font-size:.84rem;padding:8px 2px}#retry{margin:0 0 18px}@media(max-width:880px){.grid,.grid.equal{grid-template-columns:1fr}.toolbar{flex-direction:column;align-items:stretch}.counts{grid-template-columns:repeat(2,1fr)}}@media(max-width:480px){main{padding:20px 14px}header{align-items:flex-start}.panel{padding:18px}.metric{font-size:.85rem}.terminal .state strong{font-size:1.2rem}th,td{padding:9px 7px}}\n.tabs{display:flex;gap:10px;align-items:center;margin:0 0 18px;flex-wrap:wrap}.tabs button[aria-pressed=true]{background:var(--ink);color:white;border-color:var(--ink)}.tabs #refresh{margin-left:auto}.rhHead{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:12px}.rhHead h2{margin-bottom:4px}.monthControl{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.monthControl label{margin:0}.monthControl input{width:auto;min-width:144px}.subheading{margin-top:24px}.rhIssue{color:#7a581c}#rhEvents,#rhIssues,#rhJournal{max-height:360px;overflow:auto}#rhDays td:first-child{font-weight:600}@media(max-width:740px){.rhHead{flex-direction:column}.tabs #refresh{margin-left:0}.monthControl{width:100%}}\n";

const APP_JS="'use strict';\nconst $=id=>document.getElementById(id),show=(id,on=true)=>{$(id).hidden=!on;};\nconst statuses={LIBRE:'Disponible',ACTIF:'Actif',SUSPENDU:'Suspendu',REVOQUE:'Révoqué'};\nconst actionNames={assign:'Attribuer',suspend:'Suspendre',activate:'Réactiver',replace:'Remplacer',revoke:'Révoquer'};\nconst reasons={assign:['Attribution initiale'],suspend:['Indisponibilite temporaire','Controle du badge'],activate:['Reprise de service','Controle termine'],replace:['Perte','Vol','Badge defectueux'],revoke:['Perte','Vol','Depart du collaborateur','Badge defectueux']};\nconst reasonNames={'Indisponibilite temporaire':'Indisponibilité temporaire','Controle du badge':'Contrôle du badge','Controle termine':'Contrôle terminé','Badge defectueux':'Badge défectueux','Depart du collaborateur':'Départ du collaborateur'};\nconst errorText={AUTH_REFUSEE:'Code d’accès refusé.',ROLE_REFUSE:'Action interdite pour ce rôle.',ETABLISSEMENT_REFUSE:'Établissement non autorisé.',BADGE_INELIGIBLE:'Badge non reconnu ou non autorisé.',BADGE_INCONNU:'Badge non reconnu.',POINTAGE_RECENT:'Lecture rapprochée ignorée (délai serveur : 60 s).',COLLABORATEUR_DEJA_EQUIPE:'Ce collaborateur possède déjà un badge actif ou suspendu.',REVISION_OBSOLETE:'Registre modifié : actualise avant de recommencer.',ETAT_INCOMPATIBLE:'Opération incompatible avec cet état.',REMPLACEMENT_NON_DISPONIBLE:'Badge de remplacement indisponible.',SESSION_EXPIREE:'Démonstration expirée ou clôturée. Aucun nouvel enregistrement.',SESSION_CHANGE:'Le serveur a redémarré : reconnecte-toi et vérifie l’historique de la nouvelle session.',LIMITE_DEMO:'Limite de démonstration atteinte. Clôture la session.',OPERATION_NON_CONFIRMEE:'Résultat non confirmé. Réessaie la même opération sans créer de doublon.',HEURE_LOCALE_INVALIDE:'Heure locale ambiguë ou inexistante. Choisis une autre heure.',DATE_HORS_PLAGE:'La correction doit dater des 31 derniers jours et ne peut pas être future.',POINTAGE_INCONNU:'Pointage déjà corrigé ou introuvable.',HEURES_CONFLICTUELLES:'Deux pointages au même instant ne sont pas autorisés.'};\nlet access='',session=null,data=null,pending=null,busy=false;\nconst fmt=ms=>new Intl.DateTimeFormat('fr-FR',{dateStyle:'short',timeStyle:'medium',timeZone:'Europe/Paris'}).format(ms);\nconst person=x=>x?'Collaborateur '+x+' (fictif)':'—';\nfunction notice(msg,tone=''){const e=$('notice');e.className='notice '+tone;e.textContent=msg;show('notice',Boolean(msg));}\nfunction state(title,detail,tone=''){const e=$('terminalState');e.className='state '+tone;e.replaceChildren();const h=document.createElement('strong'),p=document.createElement('p');h.textContent=title;p.textContent=detail;e.append(h,p);}\nfunction options(el,items,selected){el.replaceChildren();for(const [v,label] of items){const o=document.createElement('option');o.value=v;o.textContent=label;el.append(o);}if(items.some(([v])=>v===selected))el.value=selected;}\nfunction list(id,items){$(id).replaceChildren();for(const text of items.length?items:['Aucune opération.']){const li=document.createElement('li');li.textContent=text;$(id).append(li);}}\nconst randomId=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');\nfunction lock(on){busy=on;for(const el of document.querySelectorAll('form input,form select,form button,#refresh,#finish,#retry,#badges button,#rhExport'))el.disabled=on||Boolean(pending)&&el.id!=='retry';$('logout').disabled=on;updateApply();updateRhApply();}\nfunction updateApply(){const el=$('apply');el.disabled=busy||Boolean(pending)||!$('action').value||(!$('targetGroup').hidden&&!$('target').value);}\nasync function api(q){\n  const r=await fetch('/api/demo',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+access},body:JSON.stringify(q),cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(45000)});\n  const b=await r.json();if(!b||typeof b.ok!=='boolean')throw Error('INVALID_REPLY');\n  return {status:r.status,...b};\n}\nfunction logout(){access='';session=null;data=null;pending=null;busy=false;$('token').value='';$('badges').replaceChildren();$('counts').replaceChildren();for(const n of ['presence','punches','audit','rhTotals','rhDays','rhIssues','rhEvents','rhJournal','rhTarget','rhStaff'])$(n).replaceChildren();selectPage('badge');$('rhMonth').value='';$('rhAction').value='add';$('rhTime').value='';show('login');show('admin',false);show('terminal',false);show('logout',false);show('retry',false);$('title').textContent='Accès à la démonstration';$('subtitle').textContent='V365I-B9B · STAGING';notice('');state('Prêt pour un badge fictif','Sélectionne une puce de démonstration.');lock(false);}\nasync function refresh(){\n  const r=await api({op:'view',runId:session.runId});if(!r.ok){notice(errorText[r.code]||'Lecture indisponible.','red');return false;}data=r;render();return true;\n}\nfunction render(){\n  const previous=$('badge').value;\n  $('counts').replaceChildren();\n  for(const s of Object.keys(statuses)){const e=document.createElement('div'),n=document.createElement('strong');e.className='metric';n.textContent=data.registry.badges.filter(b=>b.status===s).length;e.append(({LIBRE:'Disponibles',ACTIF:'Actifs',SUSPENDU:'Suspendus',REVOQUE:'Révoqués'})[s],n);$('counts').append(e);}\n  $('badges').replaceChildren();for(const b of data.registry.badges){const tr=document.createElement('tr');for(const val of [b.id,b.status==='REVOQUE'?'Ancien : '+person(b.staff):person(b.staff)]){const td=document.createElement('td');td.textContent=val;tr.append(td);}const td=document.createElement('td'),p=document.createElement('span');p.className='pill '+b.status;p.textContent=statuses[b.status];td.append(p);tr.append(td);const a=document.createElement('td'),button=document.createElement('button');button.className='secondary';button.textContent='Gérer';button.type='button';button.disabled=busy||Boolean(pending);button.addEventListener('click',()=>{$('badge').value=b.id;syncBadge();});a.append(button);tr.append(a);$('badges').append(tr);}\n  options($('badge'),data.registry.badges.map(b=>[b.id,b.id+' · '+statuses[b.status]]),previous);syncBadge();\n  list('presence',data.registry.presence.map(p=>person(p.staff)+' · '+(p.onDuty?'Présent':'Absent')+(p.lastAt?' · '+fmt(p.lastAt):'')));\n  list('punches',data.punches.slice().reverse().map(e=>fmt(e.at)+' · '+(e.type==='ENTREE'?'Entrée':'Sortie')+' · '+person(e.staff)+' · '+e.badge));\n  renderRh();\n  list('audit',data.audit.slice().reverse().map(e=>fmt(e.at)+' · '+actionNames[e.action]+' · '+e.before.id+(e.related.length?' → '+e.related[0].after.id:'')+' · '+(reasonNames[e.reason]||e.reason)+' · '+e.actor));\n}\nfunction syncBadge(){if(!data)return;const b=data.registry.badges.find(b=>b.id===$('badge').value);if(!b)return;const acts={LIBRE:['assign'],ACTIF:['suspend','replace','revoke'],SUSPENDU:['activate','replace','revoke'],REVOQUE:[]}[b.status];options($('action'),acts.map(a=>[a,actionNames[a]]));syncAction();}\nfunction syncAction(){if(!data)return;const a=$('action').value;options($('reason'),(reasons[a]||[]).map(r=>[r,reasonNames[r]||r]));show('targetGroup',['assign','replace'].includes(a));if(a==='assign'){$('targetLabel').textContent='Collaborateur';options($('target'),data.registry.staff.filter(s=>!data.registry.badges.some(b=>['ACTIF','SUSPENDU'].includes(b.status)&&b.staff===s)).map(s=>[s,person(s)]));}else if(a==='replace'){$('targetLabel').textContent='Nouveau badge';options($('target'),data.registry.badges.filter(b=>b.status==='LIBRE').map(b=>[b.id,b.id]));}updateApply();}\nasync function sendPending(){\n  if(busy||!pending)return;const q=pending;lock(true);show('retry',false);\n  try{const r=await api(q);if(r.status>=500||r.code==='OCCUPE'){notice('Résultat non confirmé. Réessaie exactement la même opération.','amber');show('retry');if(q.op==='scan')state('Connexion indisponible','Résultat non confirmé. Réessaie la même opération.','amber');return;}\n    pending=null;\n    if(q.op==='rhCorrect'&&r.ok){$('rhAction').value='add';$('rhTime').value='';}\n    if(q.op==='scan'){if(r.ok){const e=r.event;state(e.type==='ENTREE'?'ENTRÉE CONFIRMÉE':'SORTIE CONFIRMÉE',person(e.staff)+' · '+fmt(e.at)+' · Simulation','green');notice('');}else{state(r.code==='POINTAGE_RECENT'?'Lecture rapprochée ignorée':(errorText[r.code]||'Lecture refusée'),r.code==='POINTAGE_RECENT'?'Aucun nouveau pointage. Attends 60 secondes après le dernier pointage.':'Aucun nouveau pointage confirmé.',r.code==='POINTAGE_RECENT'?'amber':'red');}}\n    else if(q.op==='finish'&&r.ok){show('admin',false);notice('Nettoyage confirmé : démonstration clôturée pour cet établissement.','green');}\n    else{notice(r.ok?'Opération confirmée. Historique mis à jour.':errorText[r.code]||'Opération refusée.',r.ok?'green':'red');try{await refresh();}catch{notice('Réponse reçue, mais actualisation indisponible. Clique sur Actualiser.','amber');}}\n  }catch{notice('Connexion indisponible. Le résultat est non confirmé. Réessaie la même opération.','amber');show('retry');if(q.op==='scan')state('Connexion indisponible','Aucun succès affiché sans confirmation serveur.','amber');}\n  finally{lock(false);}\n}\n$('loginForm').addEventListener('submit',async e=>{e.preventDefault();if(busy)return;access=$('token').value.trim();$('token').value='';lock(true);notice('');\n  try{const r=await api({op:'session'});if(!r.ok){access='';notice(errorText[r.code]||'Connexion refusée.','red');return;}session=r;$('subtitle').textContent=r.site+' · '+(r.role==='ADMIN'?'Responsable fictif':'Borne fictive')+' · STAGING';$('title').textContent=r.role==='ADMIN'?'Gestion des badges':'Pointage One Touch';show('login',false);show('logout');if(r.role==='ADMIN'){selectPage('badge');show('admin');await refresh();}else{show('terminal');options($('scanBadge'),[...Array.from({length:5},(_,i)=>[r.site.slice(-1)+'-00'+(i+1),'Badge '+r.site.slice(-1)+'-00'+(i+1)]),['UNKNOWN','Badge inconnu']]);}}\n  catch{logout();notice('Connexion indisponible.','red');}finally{lock(false);}\n});\n$('logout').addEventListener('click',()=>{if(pending&&!confirm('Une opération est non confirmée. En quittant, le bouton de reprise sera perdu. Vérifie ensuite le registre. Quitter ?'))return;logout();});\n$('refresh').addEventListener('click',async()=>{if(busy||pending)return;lock(true);try{if(await refresh())notice('Registre actualisé.','green');}catch{notice('Connexion indisponible.','red');}finally{lock(false);}});\n$('badge').addEventListener('change',syncBadge);$('action').addEventListener('change',syncAction);$('target').addEventListener('change',updateApply);\n$('manage').addEventListener('submit',e=>{e.preventDefault();if(busy||pending||!data)return;const action=$('action').value;if(!action)return;const confirmed=['replace','revoke'].includes(action);if(confirmed&&!confirm('Confirmer cette opération fictive définitive pour l’ancien badge ?'))return;pending={op:'admin',runId:session.runId,revision:data.registry.revision,requestId:randomId(),action,badge:$('badge').value,reason:$('reason').value,...(['assign','replace'].includes(action)?{target:$('target').value}:{}),...(confirmed?{confirmed:true}:{})};sendPending();});\n$('scanForm').addEventListener('submit',e=>{e.preventDefault();if(busy||pending)return;pending={op:'scan',runId:session.runId,badge:$('scanBadge').value,requestId:randomId()};sendPending();});\n$('finish').addEventListener('click',()=>{if(busy||pending||!confirm('Clôturer cette démonstration et supprimer ses seules données fictives ?'))return;pending={op:'finish',runId:session.runId,confirmed:true};sendPending();});\n$('retry').addEventListener('click',sendPending);\n\nconst rhActionNames={add:'Ajout',replace:'Rectification',exclude:'Écarté du calcul'};\nconst issueNames={SORTIE_ATTENDUE:'Sortie attendue / période ouverte',SORTIE_MANQUANTE:'Sortie manquante avant une nouvelle entrée',ENTREE_MANQUANTE:'Entrée manquante',HEURES_CONFLICTUELLES:'Heures incompatibles'};\nconst formatLocal=ms=>{\n  const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(ms).map(x=>[x.type,x.value]));\n  return p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute;\n};\nconst duration=ms=>{const s=Math.floor(ms/1000);return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':');};\nconst rhEventText=e=>(e.type==='ENTREE'?'Entrée':'Sortie')+' · '+fmt(e.at)+' · '+person(e.staff)+' · '+(e.source==='CORRECTION_RH'?'Correction RH':e.badge+' (simulé)');\nfunction selectPage(page){show('badgePage',page==='badge');show('rhPage',page==='rh');$('tabBadges').setAttribute('aria-pressed',String(page==='badge'));$('tabRh').setAttribute('aria-pressed',String(page==='rh'));}\nfunction tableRows(id,rows){const tb=$(id);tb.replaceChildren();for(const row of rows){const tr=document.createElement('tr');for(const value of row){const td=document.createElement('td');td.textContent=value;tr.append(td);}tb.append(tr);}}\nfunction monthly(){\n  if(!data?.rh)return null;\n  const month=$('rhMonth').value;if(!/^20\\d\\d-\\d\\d$/.test(month))return null;\n  const days=data.rh.days.filter(d=>d.day.startsWith(month)),totals=data.registry.staff.map(staff=>{\n    const own=days.filter(d=>d.staff===staff);\n    return {staff,recordedDays:own.length,workMs:own.reduce((n,d)=>n+d.workMs,0),gapMs:own.reduce((n,d)=>n+d.gapMs,0),issues:own.reduce((n,d)=>n+d.issues,0)};\n  });\n  return {month,days,totals};\n}\nfunction renderMonth(){\n  const m=monthly();if(!m){tableRows('rhTotals',[]);tableRows('rhDays',[]);show('rhEmpty');return;}\n  tableRows('rhTotals',m.totals.map(d=>[person(d.staff),d.recordedDays?duration(d.workMs):'—',d.recordedDays?duration(d.gapMs):'—',d.recordedDays?d.issues:'Aucun pointage']));\n  tableRows('rhDays',m.days.map(d=>[d.day,person(d.staff),duration(d.workMs),duration(d.gapMs),d.issues]));\n  show('rhEmpty',!m.days.length);\n}\nfunction renderRh(){\n  if(!data?.rh)return;\n  if(!$('rhMonth').value)$('rhMonth').value=formatLocal(Date.now()).slice(0,7);\n  renderMonth();\n  list('rhIssues',data.rh.issues.map(e=>person(e.staff)+' · '+fmt(e.at)+' · '+issueNames[e.code]));\n  list('rhEvents',data.rh.events.slice().reverse().map(rhEventText));\n  list('rhJournal',data.rh.corrections.slice().reverse().map(e=>fmt(e.at)+' · '+rhActionNames[e.action]+' · '+e.reason+' · '+e.actor+(e.before?' · Avant : '+rhEventText(e.before):'')+(e.after?' · Après : '+rhEventText(e.after):'')));\n  const staff=$('rhStaff').value,target=$('rhTarget').value;\n  options($('rhStaff'),data.registry.staff.map(s=>[s,person(s)]),staff);\n  options($('rhTarget'),data.rh.events.slice().reverse().map(e=>[e.key,rhEventText(e)]),target);\n  if(target!==$('rhTarget').value&&$('rhAction').value==='replace')$('rhTime').value='';\n  syncRh(false);\n}\nfunction updateRhApply(){\n  const a=$('rhAction').value;\n  $('rhApply').disabled=busy||!!pending||!data?.rh||(a!=='add'&&!$('rhTarget').value)||(a!=='exclude'&&!$('rhTime').value);\n}\nfunction syncRh(prefill=true){\n  const a=$('rhAction').value;\n  show('rhStaffGroup',a==='add');show('rhTargetGroup',a!=='add');show('rhTimeGroup',a!=='exclude');\n  if(prefill&&a==='replace'){const e=data?.rh.events.find(e=>e.key===$('rhTarget').value);if(e){$('rhType').value=e.type;$('rhTime').value=formatLocal(e.at);}}\n  if(prefill&&a==='add')$('rhTime').value='';\n  updateRhApply();\n}\n$('tabBadges').addEventListener('click',()=>selectPage('badge'));\n$('tabRh').addEventListener('click',()=>selectPage('rh'));\n$('rhMonth').addEventListener('input',renderMonth);\n$('rhAction').addEventListener('change',()=>syncRh());\n$('rhTarget').addEventListener('change',()=>syncRh());\n$('rhTime').addEventListener('input',updateRhApply);\n$('rhForm').addEventListener('submit',e=>{\n  e.preventDefault();if(busy||pending||!data?.rh||$('rhApply').disabled)return;\n  const action=$('rhAction').value;\n  if(!confirm('Confirmer cette correction RH fictive ? Le pointage original restera conservé.'))return;\n  pending={op:'rhCorrect',runId:session.runId,serial:data.rh.serial,requestId:randomId(),action,reason:$('rhReason').value,confirmed:true,\n    ...(action==='add'?{staff:$('rhStaff').value}:{target:$('rhTarget').value}),\n    ...(action==='exclude'?{}:{type:$('rhType').value,localTime:$('rhTime').value})};\n  sendPending();\n});\n$('rhExport').addEventListener('click',()=>{\n  if(busy||pending||!session||session.role!=='ADMIN')return;\n  const m=monthly();if(!m)return;\n  // Toutes les valeurs proviennent des identifiants fictifs, dates et nombres valides.\n  const rows=[['STAGING FICTIF - pas de paie','Mois '+m.month,'Europe/Paris'],['Collaborateur fictif','Jour','Travail calcule (hh:mm:ss)','Interruptions observees (hh:mm:ss)','A verifier'],\n    ...m.totals.map(d=>[d.staff,'TOTAL',d.recordedDays?duration(d.workMs):'',d.recordedDays?duration(d.gapMs):'',d.recordedDays?d.issues:'Aucun pointage']),\n    ...m.days.map(d=>[d.staff,d.day,duration(d.workMs),duration(d.gapMs),d.issues])];\n  const csv='\\ufeff'+rows.map(r=>r.join(';')).join('\\r\\n')+'\\r\\n';\n  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download='iCHEF-TIME-TRUST-'+session.site+'-'+m.month+'-STAGING.csv';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);\n});\n";


// B9B : codes distincts strictement dedies aux quatre roles de demonstration.
// Les codes ne doivent jamais etre des mots de passe RH ou des cles NFC.
const ACCESS_KEYS=['A_ADMIN','A_BORNE','B_ADMIN','B_BORNE'];
const LIFETIME=2*60*60*1000, MAX_OPERATIONS=120;
function validateCodes(raw){
  let v;try{v=JSON.parse(raw);}catch{fail('CODES_DEMO_INVALIDES');}
  if(!exact(v,ACCESS_KEYS)||ACCESS_KEYS.some(k=>typeof v[k]!=='string'||!/^[a-f0-9]{48}$/.test(v[k])||new Set(v[k]).size<8)||
    new Set(Object.values(v)).size!==4)fail('CODES_DEMO_INVALIDES');
  return ACCESS_KEYS.map(k=>({id:k.replace('_','-'),site:'DEMO-'+k[0],role:k.slice(2),token:v[k]}));
}
const randomCodes=()=>Object.fromEntries(ACCESS_KEYS.map(k=>[k,token()]));
function safeView(v){
  const r=v.registry;
  return {registry:{site:r.site,revision:r.revision,staff:r.staff,badges:r.badges.map(({id,status,staff})=>({id,status,staff})),presence:r.presence},
    punches:v.archives.map(x=>x.event),rh:rhReport(v),
    audit:v.audit.map(e=>({at:e.at,action:e.action,actor:e.actor,reason:e.reason,before:{id:e.before.id},related:e.related.map(x=>({after:{id:x.after.id}}))}))};
}
const HEADERS={
  'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
  'X-Frame-Options':'DENY','Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'; object-src 'none'"
};
function asset(res,req,type,body){
  res.writeHead(200,{...HEADERS,'Content-Type':type,'Content-Length':Buffer.byteLength(body)});
  res.end(req.method==='HEAD'?undefined:body);
}
function demoServer(store,run,principals,origin,clock=Date.now){
  const end=clock()+LIFETIME, runId=run.marks.runId;
  const states=new Map(SITES.map(site=>[site,{tail:Promise.resolve(),depth:0,closed:false,closing:false,ops:new Map(),counter:new Map()}]));
  let stopping=false;
  const stateFor=site=>states.get(site);
  function enqueue(site,fn){
    const st=stateFor(site);st.depth++;
    const p=st.tail.then(fn);st.tail=p.catch(()=>{}).finally(()=>st.depth--);return p;
  }
  function reserve(st,actor,q,details){
    const old=st.ops.get(q.requestId),binding=JSON.stringify([actor.id,details]);
    if(old){if(old.binding!==binding)fail('ID_OPERATION_REFUSE');return old;}
    if(st.ops.size>=MAX_OPERATIONS)fail('LIMITE_DEMO');
    const row={binding};st.ops.set(q.requestId,row);return row;
  }
  async function finishSite(site){
    const st=stateFor(site);
    if(st.closed)return;
    st.closing=true;await store.cleanSite(site);st.closed=true;st.ops.clear();st.counter.clear();
    console.log(VERSION+' NETTOYAGE DEMO OK : '+site+' ; execution courante uniquement.');
  }
  async function dispatch(actor,q){
    const st=stateFor(actor.site);
    if(!q||typeof q!=='object'||Array.isArray(q))fail('REQUETE_INVALIDE');
    if(q.op==='session'){
      if(!exact(q,['op']))fail('REQUETE_INVALIDE');
      if(st.closed||st.closing||stopping||clock()>=end)fail('SESSION_EXPIREE');
      return {ok:true,site:actor.site,role:actor.role,runId,endsAt:end};
    }
    if(q.runId!==runId)fail('SESSION_CHANGE');
    if(q.op==='finish'){
      if(actor.role!=='ADMIN')fail('ROLE_REFUSE');
      if(!exact(q,['op','runId','confirmed'])||q.confirmed!==true)fail('REQUETE_INVALIDE');
      await finishSite(actor.site);return {ok:true,closed:true};
    }
    if(st.closed||st.closing||stopping||clock()>=end)fail('SESSION_EXPIREE');
    if(q.op==='view'){
      if(actor.role!=='ADMIN')fail('ROLE_REFUSE');
      if(!exact(q,['op','runId']))fail('REQUETE_INVALIDE');
      return {ok:true,...safeView(await readRegistry(store,actor.site))};
    }
    if(q.op==='admin'){
      if(actor.role!=='ADMIN')fail('ROLE_REFUSE');
      const target=['assign','replace'].includes(q.action),confirmed=['replace','revoke'].includes(q.action);
      if(!exact(q,['op','runId','action','badge','reason','revision','requestId',...(target?['target']:[]),...(confirmed?['confirmed']:[])]))fail('REQUETE_INVALIDE');
      const {runId:ignored,op,...rest}=q;
      const core={...rest,site:actor.site,op:'execute'};
      validateAction(core);
      reserve(st,actor,q,['admin',intent(core)]);
      return execute(store,actor,core,clock(),null);
    }
    if(q.op==='rhCorrect'){
      if(actor.role!=='ADMIN')fail('ROLE_REFUSE');
      validateCorrection(q);
      reserve(st,actor,q,['rhCorrect',rhIntent(q)]);
      return correctRh(store,actor,q,clock());
    }
    if(q.op==='scan'){
      if(actor.role!=='BORNE')fail('ROLE_REFUSE');
      if(!exact(q,['op','runId','badge','requestId'])||typeof q.requestId!=='string'||!/^[a-f0-9]{32}$/.test(q.requestId)||
        typeof q.badge!=='string'||!(q.badge==='UNKNOWN'||/^[AB]-00[1-5]$/.test(q.badge)))fail('REQUETE_INVALIDE');
      const row=reserve(st,actor,q,['scan',q.badge]);
      if(q.badge==='UNKNOWN'||!fixture(actor.site).badges.some(b=>b.id===q.badge))fail('BADGE_INCONNU');
      // Aucune preuve ni cle entrante. Une nouvelle demande simule une nouvelle lecture.
      // Une demande repetee conserve exactement la meme preuve pour le meme acteur.
      if(!row.proof){
        const counter=(st.counter.get(q.badge)||0)+1;
        st.counter.set(q.badge,counter);row.proof=run.proof(actor.site,q.badge,counter);
      }
      return commitPunch(store,run,actor,{site:actor.site,op:'punch',proof:row.proof},clock(),null);
    }
    fail('REQUETE_INVALIDE');
  }
  const statuses={...STATUS,SESSION_EXPIREE:410,SESSION_CHANGE:409,LIMITE_DEMO:429,OCCUPE:503,HEURE_LOCALE_INVALIDE:400,DATE_HORS_PLAGE:400,POINTAGE_INCONNU:404,HEURES_CONFLICTUELLES:409};
  const active=new Set();
  async function handle(req,res){
    for(const [k,v] of Object.entries(HEADERS))res.setHeader(k,v);
    if(['GET','HEAD'].includes(req.method)){
      if(req.url==='/healthz')return json(res,200,{ok:true,version:VERSION,mode:'DEMONSTRATION_FICTIVE',health:'OK'},req.method==='HEAD');
      if(req.url==='/')return asset(res,req,'text/html; charset=utf-8',APP_HTML);
      if(req.url==='/app.css')return asset(res,req,'text/css; charset=utf-8',APP_CSS);
      if(req.url==='/app.js')return asset(res,req,'application/javascript; charset=utf-8',APP_JS);
      return refuse(res,404,'ROUTE_INCONNUE');
    }
    if(req.url!=='/api/demo')return refuse(res,404,'ROUTE_INCONNUE');
    if(req.method!=='POST')return refuse(res,405,'METHODE_REFUSEE');
    if(req.headers.origin!==origin||(req.headers['sec-fetch-site']!==undefined&&req.headers['sec-fetch-site']!=='same-origin'))return refuse(res,403,'ORIGINE_REFUSEE');
    const auth=typeof req.headers.authorization==='string'&&/^Bearer ([a-f0-9]{48})$/.exec(req.headers.authorization);
    const actor=auth&&principals.find(p=>same(p.token,auth[1]));
    if(!actor)return refuse(res,401,'AUTH_REFUSEE');
    if(!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(req.headers['content-type']||'')||req.headers['content-encoding']!==undefined)return refuse(res,415,'FORMAT_REFUSE');
    if(Number(req.headers['content-length']||0)>MAX_BODY)return refuse(res,413,'REQUETE_TROP_LONGUE');
    if(stateFor(actor.site).depth>=6)return refuse(res,503,'OCCUPE');
    let q;try{q=await readJSON(req);}catch(e){return refuse(res,e.safeCode==='BODY_TOO_LARGE'?413:400,e.safeCode==='BODY_TOO_LARGE'?'REQUETE_TROP_LONGUE':'JSON_INVALIDE');}
    // Limite les requetes en attente, meme si plusieurs corps arrivent ensemble.
    if(stateFor(actor.site).depth>=6)return refuse(res,503,'OCCUPE');
    try{
      const result=await enqueue(actor.site,()=>dispatch(actor,q));
      return json(res,result.ok?200:result.code==='BADGE_INELIGIBLE'?403:409,result);
    }catch(e){
      if(Object.hasOwn(statuses,e?.safeCode))return refuse(res,statuses[e.safeCode],e.safeCode);
      return refuse(res,503,'OPERATION_NON_CONFIRMEE');
    }
  }
  const server=http.createServer({maxHeaderSize:8192},(req,res)=>{
    const p=handle(req,res).catch(()=>refuse(res,503,'OPERATION_NON_CONFIRMEE'));
    active.add(p);p.then(()=>active.delete(p),()=>active.delete(p));
  });
  server.requestTimeout=15000;server.headersTimeout=10000;server.keepAliveTimeout=1000;server.maxConnections=100;
  async function expire(){stopping=true;await Promise.all(SITES.map(site=>enqueue(site,()=>finishSite(site))));}
  return {server,expire,drain:async()=>{while(active.size)await Promise.allSettled([...active]);}};
}
async function demoSuite(store,run){
  const codes=randomCodes(),actors=validateCodes(JSON.stringify(codes));
  const get=k=>actors.find(x=>x.id===k);
  const a=get('A-ADMIN'),b=get('B-ADMIN'),t=get('A-BORNE'),u=get('B-BORNE');
  const origin='https://test.invalid';let now=Date.UTC(2026,0,1,9),n=0;
  const demo=demoServer(store,run,actors,origin,()=>now);
  const runId=run.marks.runId;
  let port;
  const call=(actor,q,opts={})=>request(port,actor,q,{path:'/api/demo',...opts,headers:{Origin:origin,...opts.headers}});
  const view=p=>call(p,{op:'view',runId});
  const scan=(badge,requestId=id())=>({op:'scan',runId,badge,requestId});
  const act=(revision,action,badge,reason,target)=>({op:'admin',runId,revision,requestId:id(),action,badge,reason,
    ...(target===undefined?{}:{target}),...(['replace','revoke'].includes(action)?{confirmed:true}:{})});
  const eq=(r,s,c)=>{assert.equal(r.status,s);if(c)assert.equal(r.body.code,c);return r.body;};
  const check=async(label,fn)=>{try{await fn();n++;console.log(VERSION+' DEMO OK : '+label);}catch(e){console.log(VERSION+' DEMO ECHEC : '+label);throw e;}};
  let beforeB,p1,r1;
  try{
    await store.seed();port=await listen(demo.server,0,'127.0.0.1');
    await check('statut public sans donnees ; jetons absents ou invalides refuses',async()=>{
      const h=eq(await request(port,null,null,{path:'/healthz',raw:'',method:'GET'}),200);
      assert.deepEqual(h,{ok:true,version:VERSION,mode:'DEMONSTRATION_FICTIVE',health:'OK'});
      eq(await call(null,{op:'session'}),401,'AUTH_REFUSEE');
      eq(await call({...a,token:token()},{op:'session'}),401,'AUTH_REFUSEE');
      eq(await call(a,{op:'session'}),200);beforeB=eq(await view(b),200);
      assert(!JSON.stringify(beforeB).includes('counter'));assert(!JSON.stringify(beforeB).includes('digest'));
    });
    await check('origine, champs, session et roles verrouilles',async()=>{
      eq(await call(a,{op:'session'},{headers:{Origin:'https://foreign.invalid'}}),403,'ORIGINE_REFUSEE');
      eq(await call(a,{op:'session',site:'DEMO-B'}),400,'REQUETE_INVALIDE');
      eq(await call(a,{op:'view',runId:'0'.repeat(32)}),409,'SESSION_CHANGE');
      eq(await view(t),403,'ROLE_REFUSE');eq(await call(a,scan('A-001')),403,'ROLE_REFUSE');
      eq(await call(t,act(0,'suspend','A-001','Controle du badge')),403,'ROLE_REFUSE');
      eq(await call(t,{...scan('A-001'),proof:{picc:'x',mac:'x'}}),400,'REQUETE_INVALIDE');
      eq(await call(t,scan('B-001')),404,'BADGE_INCONNU');eq(await call(t,scan('UNKNOWN')),404,'BADGE_INCONNU');
      eq(await call(a,act(0,'suspend','B-001','Controle du badge')),404,'BADGE_INCONNU');
      assert.deepEqual(eq(await view(b),200),beforeB);
    });
    await check('entree fictive unique, recu identique apres repetition',async()=>{
      p1=scan('A-001');r1=eq(await call(t,p1),200);assert.equal(r1.event.type,'ENTREE');
      assert.deepEqual(eq(await call(t,p1),200),r1);
      eq(await call(t,{...p1,badge:'A-002'}),409,'ID_OPERATION_REFUSE');
      assert.equal(eq(await view(a),200).punches.length,1);
    });
    await check('delai serveur, badge suspendu et preuve synthetique consommee',async()=>{
      eq(await call(t,scan('A-001')),409,'POINTAGE_RECENT');
      eq(await call(t,scan('A-002')),403,'BADGE_INELIGIBLE');
      assert.equal(eq(await view(a),200).punches.length,1);
    });
    await check('suspension et remplacement gardent la presence ; ancien badge refuse',async()=>{
      const s=act(0,'suspend','A-001','Controle du badge');const r=eq(await call(a,s),200);
      assert.deepEqual(eq(await call(a,s),200),r);
      eq(await call(t,p1),403,'BADGE_INELIGIBLE');
      eq(await call(a,act(1,'replace','A-001','Perte','A-003')),200);
      eq(await call(t,scan('A-001')),403,'BADGE_INELIGIBLE');
      const v=eq(await view(a),200);assert.equal(v.registry.presence[0].onDuty,true);
      assert.equal(v.registry.badges.find(x=>x.id==='A-003').status,'ACTIF');
    });
    await check('sortie avec nouveau badge apres delai ; historique et isolation',async()=>{
      now+=COOLDOWN_MS;
      const p=eq(await call(t,scan('A-003')),200);assert.equal(p.event.type,'SORTIE');
      const v=eq(await view(a),200);assert.equal(v.punches.length,2);assert.equal(v.audit.length,2);assert.equal(v.registry.presence[0].onDuty,false);
      assert.deepEqual(eq(await view(b),200),beforeB);
      eq(await call(u,scan('B-001')),200);assert.equal(eq(await view(b),200).punches.length,1);
    });
    await check('cloture admin seulement ; nettoyage A sans toucher B',async()=>{
      const q={op:'finish',runId,confirmed:true};
      eq(await call(t,q),403,'ROLE_REFUSE');eq(await call(a,{...q,confirmed:false}),400,'REQUETE_INVALIDE');
      eq(await call(a,q),200);eq(await call(a,q),200);
      eq(await view(a),410,'SESSION_EXPIREE');eq(await call(t,scan('A-003')),410,'SESSION_EXPIREE');
      assert.equal(eq(await view(b),200).punches.length,1);
      await store.transaction(async tx=>assert.equal((await tx.snapshot('DEMO-A')).length,0));
    });
    await check('expiration des sessions et nettoyage final',async()=>{
      now+=LIFETIME;eq(await view(b),410,'SESSION_EXPIREE');
      await demo.expire();assert.equal(await store.count(),0);
    });
  }finally{await close(demo.server);await demo.drain();await store.clean();assert.equal(await store.count(),0);}
  return n;
}
function checkCodes(){
  const v=randomCodes();assert.equal(validateCodes(JSON.stringify(v)).length,4);
  for(const mutant of [undefined,'{}',JSON.stringify({...v,A_ADMIN:v.B_ADMIN}),JSON.stringify({...v,A_ADMIN:'a'.repeat(48)}),JSON.stringify({...v,extra:'x'}),JSON.stringify({...v,A_ADMIN:'123'})])assert.throws(()=>validateCodes(mutant));
  console.log(VERSION+' OK : 6 refus de configuration des codes de demonstration.');
}
let phase='VERROUILLAGE';
async function main(){
  const args=process.argv.slice(2);
  if(args.length===1&&args[0]==='--self-test'){
    phase='SELF_TEST';checkCodes();checkRhCalendar();await coreSelfTest();
    const r=newRun(),n=await demoSuite(memoryStore(r),r);
    const rr=newRun(),m=await rhSuite(memoryStore(rr),rr);
    console.log(VERSION+' SELF-TEST OK : moteur B8C + '+n+' controles demo + '+m+' controles RH ; MongoDB simule.');return;
  }
  if(args.length)fail('REFUS_ENVIRONNEMENT');
  const uri=validate(process.env),port=Number(process.env.PORT||10000);
  if(!Number.isInteger(port)||port<1||port>65535)fail('REFUS_ENVIRONNEMENT');
  const actors=validateCodes(process.env.TT_B9A_DEMO_ACCESS);
  phase='VECTEUR_PUBLIC';checkRhCalendar();checkPublishedVector();console.log(VERSION+' CRYPTO NXP OK : vecteur public valide.');
  phase='CONNEXION';
  const {MongoClient}=require(path.join(__dirname,'.tt-v365i-deps','node_modules','mongodb'));
  const client=new MongoClient(uri,{tls:true,tlsAllowInvalidCertificates:false,tlsAllowInvalidHostnames:false,
    serverSelectionTimeoutMS:15000,connectTimeoutMS:10000,socketTimeoutMS:20000,maxPoolSize:4,minPoolSize:0,retryReads:true});
  let store,demo,timer,closing=false;
  async function stop(){
    if(closing)return;closing=true;clearTimeout(timer);
    try{if(demo){await close(demo.server);await demo.drain();}if(store)await store.clean();}
    catch{console.error(VERSION+' NETTOYAGE DIFFERÉ : expiration TTL des documents de cette collection.');}
    finally{await client.close();}
  }
  try{
    await client.connect();const db=client.db(DB);
    phase='PING';if((await db.command({ping:1}))?.ok!==1)fail('PING_REFUSE');
    phase='METADONNEES';if(!(await db.listCollections({name:'staging_setup'},{nameOnly:true,maxTimeMS:5000}).toArray()).some(c=>c.name==='staging_setup'))fail('COLLECTION_TEST_ABSENTE');
    const col=db.collection(COLLECTION);
    phase='TTL';await col.createIndex({expireAt:1},{name:'tt_b9b_expire_at',expireAfterSeconds:0});
    phase='CONTROLES_MONGO_DEMO';const testRun=newRun();
    const n=await demoSuite(mongoStore(client,col,testRun),testRun);
    console.log(VERSION+' CONTROLES DEMO MONGO STAGING OK : '+n+' ; nettoyage du banc confirme.');
    phase='CONTROLES_MONGO_RH';const rhRun=newRun();
    const m=await rhSuite(mongoStore(client,col,rhRun),rhRun);
    console.log(VERSION+' CONTROLES RH MONGO STAGING OK : '+m+' ; nettoyage du banc confirme.');
    phase='SESSION_DEMO';const run=newRun();store=mongoStore(client,col,run);await store.seed();
    demo=demoServer(store,run,actors,'https://'+SERVICE+'.onrender.com');
    await listen(demo.server,port,'0.0.0.0');
    phase='PRET';console.log(VERSION+' DEMO DISTANTE PRETE : codes requis, 2 etablissements fictifs, aucun badge reel.');
    timer=setTimeout(()=>demo.expire().catch(()=>console.error(VERSION+' NETTOYAGE NON CONFIRME : expiration TTL configuree.')),LIFETIME);
    timer.unref();
    for(const signal of ['SIGTERM','SIGINT'])process.once(signal,()=>{stop().then(()=>process.exit(0),()=>process.exit(1));});
  }catch(e){await stop();throw e;}
}
main().catch(e=>{console.error(VERSION+' ECHEC : '+(e?.safeCode==='CODES_DEMO_INVALIDES'?'CODES_DEMO_INVALIDES':safeError(e))+' | PHASE='+phase);process.exitCode=1;});
