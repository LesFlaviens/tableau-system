'use strict';
// iCHEF TIME TRUST V365I-B8A : administration des badges, DEMONSTRATION STAGING.
// Le registre et son journal vivent seulement dans la memoire de l'onglet.
// Identifiants, collaborateurs et etablissements fictifs ; aucune lecture NFC.
// Pas de MongoDB, aucune cle, aucun pointage, aucune route HTTP d'ecriture.
// La selection de l'etablissement simule un contexte : ce n'est pas une authentification.
const http = require('node:http');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const VERSION = 'V365I-B8A';
const SERVICE = 'tableau-system-staging';
const BRANCH = 'time-trust-staging';
const HOST = SERVICE + '.onrender.com';
function allowedEnvironment(env) {
  return env.RENDER === 'true' && env.RENDER_SERVICE_NAME === SERVICE &&
    env.RENDER_GIT_BRANCH === BRANCH && env.RENDER_EXTERNAL_HOSTNAME === HOST;
}

const HTML = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>iCHEF Time Trust · Gestion des badges</title>
<link rel="stylesheet" href="/b8a.css"><script src="/b8a.js" defer></script>
</head>
<body>
<main>
<header><div><p class="brand">iCHEF · TIME TRUST</p><h1>Gestion des badges</h1></div>
<div class="scope"><label for="site">Établissement fictif</label><select id="site"></select></div></header>
<aside class="notice">STAGING · Simulation locale — aucun badge réel, aucune donnée RH. Les modifications disparaissent en rechargeant la page.</aside>
<section aria-label="État du registre" class="metrics">
<div><span>Disponibles</span><strong id="free">—</strong></div>
<div><span>Actifs</span><strong id="active">—</strong></div>
<div><span>Suspendus</span><strong id="suspended">—</strong></div>
<div><span>Révoqués</span><strong id="revoked">—</strong></div>
</section>
<div class="columns">
<section class="card"><div class="heading"><h2>Registre des badges</h2><span id="total" class="small"></span></div>
<div class="table-wrap"><table><thead><tr><th>Badge fictif</th><th>Collaborateur</th><th>État</th><th><span class="sr-only">Action</span></th></tr></thead><tbody id="badges"></tbody></table></div>
<p class="hint">Un seul badge actif ou suspendu par collaborateur. Un badge révoqué ne peut jamais être réactivé.</p></section>
<section class="card action"><h2>Gérer un badge</h2>
<label for="badge">Badge</label><select id="badge"></select>
<div id="selected" class="selected"></div>
<label for="action">Opération</label><select id="action"></select>
<div id="target-wrap" hidden><label id="target-label" for="target">Collaborateur</label><select id="target"></select></div>
<div id="reason-wrap" hidden><label for="reason">Motif</label><select id="reason"></select></div>
<p id="effect" class="hint"></p>
<label id="confirm-wrap" class="confirm" hidden><input id="confirm" type="checkbox"> Je confirme la révocation définitive de l’ancien badge.</label>
<button id="apply" disabled>Appliquer en simulation</button>
<p id="result" class="result" role="status" aria-live="polite"></p>
</section>
</div>
<section class="card journal"><div class="heading"><h2>Historique de simulation</h2><span id="audit-count" class="small"></span></div>
<div id="journal" class="journal-list" role="log" aria-label="Historique local"></div></section>
<footer>V365I-B8A · Les identifiants de démonstration ne sont pas des UID NFC. Le registre ne prouve pas l'authenticité d'une puce.</footer>
</main>
</body></html>`;

const CSS = `*{box-sizing:border-box}html{background:#edf2f3;color:#173a43;font-family:system-ui,-apple-system,sans-serif;font-size:15px}body{margin:0}
main{max-width:1240px;margin:auto;padding:24px 24px 18px;display:flex;flex-direction:column;gap:15px}
header{display:flex;align-items:flex-end;justify-content:space-between;gap:18px;flex-wrap:wrap}.brand{font-size:12px;font-weight:800;letter-spacing:.13em;margin:0 0 5px}
h1{font-size:clamp(29px,4vw,41px);line-height:1.08;letter-spacing:-.035em;margin:0}h2{font-size:18px;letter-spacing:-.02em;line-height:1.25;margin:0}
label{display:block;font-size:13px;font-weight:700;color:#385960;margin:10px 0 5px}select,button{font:inherit;border-radius:8px;min-height:40px}
select{width:100%;border:1px solid #bfced1;background:white;color:#173a43;padding:7px 10px}select:focus-visible,button:focus-visible{outline:3px solid #477e87;outline-offset:2px}
.scope{min-width:210px}.scope label{margin:0 0 5px}.notice{font-size:13px;line-height:1.45;padding:11px 13px;color:#765218;background:#fff4dc;border:1px solid #e7d0a5;border-radius:8px}
.metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.metrics>div{background:#fff;border:1px solid #d1dde0;border-radius:11px;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:6px}.metrics span{font-size:13px;color:#49636a}.metrics strong{font-size:28px;line-height:1;font-variant-numeric:tabular-nums}
.columns{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(270px,1fr);gap:14px;align-items:start}
.card{padding:18px 20px;background:#fff;border:1px solid #d1dde0;border-radius:13px;min-width:0}.heading{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}.small,.hint{font-size:12px;color:#526b72}.hint{line-height:1.45;margin:12px 0 0}
.table-wrap{overflow-x:auto}table{border-collapse:collapse;width:100%;text-align:left;font-size:13px}
td,th{padding:12px 8px;border-bottom:1px solid #e3eaeb;vertical-align:middle}th{font-size:11px;color:#567078;font-weight:750;white-space:nowrap}td:first-child{font-weight:760;white-space:nowrap}tr.selected-row{background:#f1f6f7}
.chip{display:inline-block;font-size:11px;border-radius:6px;padding:5px 7px;white-space:nowrap;font-weight:720;color:#45646b;background:#edf3f4}.chip.ACTIF{background:#e4f3e9;color:#17623b}.chip.SUSPENDU{background:#fff1d8;color:#7f571b}.chip.REVOQUE{background:#fae9eb;color:#962f3b}
button{border:1px solid transparent;background:#19414b;color:#fff;font-weight:730;cursor:pointer;padding:7px 12px}button:disabled{opacity:.43;cursor:default}.manage{background:white;border-color:#bdcfd3;color:#1b4650;font-size:12px;min-height:32px;padding:5px 9px}
.selected{margin-top:10px;padding:10px;border-radius:8px;background:#f0f5f6;font-size:13px;line-height:1.45;min-height:40px}.confirm{display:flex;align-items:flex-start;gap:8px;padding:8px;background:#fff4dc;border-radius:7px;font-weight:600}.confirm input{width:17px;height:17px;flex:0 0 auto;accent-color:#19414b;margin:2px 0 0}.action #apply{width:100%;min-height:44px;margin-top:14px}.result{margin:10px 0 0;font-size:13px;min-height:18px;line-height:1.4;color:#1c6243}.result[data-error=true]{color:#9b3342}
.journal{padding-bottom:12px}.journal-list{max-height:160px;overflow:auto}.event{display:grid;grid-template-columns:100px minmax(0,1fr);gap:10px;padding:8px 0;border-top:1px solid #e3eaeb;font-size:13px;line-height:1.4}.event time{color:#596f75;font-variant-numeric:tabular-nums}.empty{color:#587078;font-size:13px;margin:4px 0 12px}
footer{font-size:12px;line-height:1.4;color:#546b73}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0)}
[hidden]{display:none!important}
@media(max-width:780px){main{padding:18px 14px;gap:13px}.columns{grid-template-columns:1fr}.metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.scope{width:100%}.card{padding:15px}.metrics>div{padding:12px}td,th{padding:10px 6px}.event{grid-template-columns:75px minmax(0,1fr)}}
`;

const JS = `'use strict';
const STATES=['LIBRE','ACTIF','SUSPENDU','REVOQUE'];
const ACTIONS={
  assign:'Attribuer',suspend:'Suspendre',activate:'Réactiver',revoke:'Révoquer',replace:'Remplacer'
};
const REASONS={
  assign:['Attribution initiale'],suspend:['Indisponibilité temporaire','Contrôle du badge'],
  activate:['Reprise de service','Contrôle terminé'],
  revoke:['Perte','Vol','Départ du collaborateur','Badge défectueux'],
  replace:['Perte','Vol','Badge défectueux']
};
const LABEL={LIBRE:'Disponible',ACTIF:'Actif',SUSPENDU:'Suspendu',REVOQUE:'Révoqué'};
const live=b=>b.status==='ACTIF'||b.status==='SUSPENDU';
const clone=x=>JSON.parse(JSON.stringify(x));
const block=code=>{throw new Error(code);};
function fixtures(){
  return ['A','B'].map(k=>({
    id:'DEMO-'+k,label:'Établissement démo '+k,next:1,
    staff:[1,2,3].map(n=>({id:k+'-C'+n,name:'Collaborateur '+k+n+' (fictif)'})),
    badges:[
      {id:k+'-001',status:'ACTIF',staff:k+'-C1'},
      {id:k+'-002',status:'SUSPENDU',staff:k+'-C2'},
      {id:k+'-003',status:'LIBRE',staff:null},
      {id:k+'-004',status:'LIBRE',staff:null},
      {id:k+'-005',status:'REVOQUE',staff:k+'-C3'}
    ],audit:[]
  }));
}
function validateRegister(t){
  if(new Set(t.badges.map(b=>b.id)).size!==t.badges.length)block('INVARIANT');
  const assigned=new Set();
  for(const b of t.badges){
    if(!STATES.includes(b.status))block('INVARIANT');
    if(b.status==='LIBRE'){if(b.staff!==null)block('INVARIANT');}
    else if(!t.staff.some(s=>s.id===b.staff))block('INVARIANT');
    if(live(b)){if(assigned.has(b.staff))block('INVARIANT');assigned.add(b.staff);}
  }
  if(t.next!==t.audit.length+1)block('INVARIANT');
}
function createRegistry(clock=()=>Date.now()){
  let data=fixtures();data.forEach(validateRegister);
  const tenant=id=>data.find(t=>t.id===id)||block('ETABLISSEMENT_INCONNU');
  const view=id=>clone(tenant(id));
  const eligible=(id,badge)=>tenant(id).badges.some(b=>b.id===badge&&b.status==='ACTIF');
  function execute(id,request){
    const original=tenant(id);
    if(!request||Object.keys(request).some(k=>!['action','badge','target','reason'].includes(k)))block('REQUETE_INVALIDE');
    const {action,badge,target,reason}=request;
    if(!Object.hasOwn(ACTIONS,action)||!REASONS[action].includes(reason))block('REQUETE_INVALIDE');
    if(['assign','replace'].includes(action)?typeof target!=='string':target!==undefined)block('REQUETE_INVALIDE');
    const next=clone(original),b=next.badges.find(x=>x.id===badge);
    if(!b)block('BADGE_INCONNU');
    const before=clone(b),related=[];
    if(action==='assign'){
      if(b.status!=='LIBRE')block('ETAT_INCOMPATIBLE');
      if(!next.staff.some(s=>s.id===target))block('COLLABORATEUR_INCONNU');
      if(next.badges.some(x=>live(x)&&x.staff===target))block('COLLABORATEUR_DEJA_EQUIPE');
      b.status='ACTIF';b.staff=target;
    }else if(action==='suspend'){
      if(b.status!=='ACTIF')block('ETAT_INCOMPATIBLE');b.status='SUSPENDU';
    }else if(action==='activate'){
      if(b.status!=='SUSPENDU')block('ETAT_INCOMPATIBLE');b.status='ACTIF';
    }else if(action==='revoke'){
      if(!live(b))block('ETAT_INCOMPATIBLE');b.status='REVOQUE';
    }else if(action==='replace'){
      if(!live(b))block('ETAT_INCOMPATIBLE');
      const fresh=next.badges.find(x=>x.id===target);
      if(!fresh)block('BADGE_INCONNU');
      if(fresh.status!=='LIBRE')block('REMPLACEMENT_NON_DISPONIBLE');
      const oldFresh=clone(fresh);
      // Un seul engagement en memoire : ancien revoque et nouveau actif ensemble.
      fresh.staff=b.staff;fresh.status='ACTIF';b.status='REVOQUE';
      related.push({before:oldFresh,after:clone(fresh)});
    }
    const at=clock();
    if(!Number.isFinite(at)||!Number.isFinite(new Date(at).getTime()))block('HORLOGE_INVALIDE');
    const event={id:next.next++,at,actor:'Responsable fictif',action,reason,before,after:clone(b),related};
    next.audit.push(event);validateRegister(next);
    data=data.map(t=>t.id===id?next:t);
    return clone(event);
  }
  return {sites:()=>data.map(t=>({id:t.id,label:t.label})),view,eligible,execute};
}

if(typeof document!=='undefined'){
  const $=id=>document.getElementById(id);
  const reg=createRegistry(),site=$('site'),badge=$('badge'),action=$('action'),target=$('target'),reason=$('reason');
  function opt(select,value,label){
    const o=document.createElement('option');o.value=value;o.textContent=label;select.append(o);
  }
  function replaceOptions(select,items,preferred){
    select.replaceChildren();
    if(items.length===0)opt(select,'','Aucun choix disponible');
    else items.forEach(x=>opt(select,x.id,x.label));
    if(items.some(x=>x.id===preferred))select.value=preferred;
    select.disabled=items.length===0;
  }
  const names=(t,id)=>t.staff.find(s=>s.id===id)?.name||'—';
  const choices=b=>!b?[]:b.status==='LIBRE'?['assign']:b.status==='ACTIF'?['suspend','revoke','replace']:
    b.status==='SUSPENDU'?['activate','revoke','replace']:[];
  const hint={
    assign:'Attribue ce badge disponible au collaborateur choisi.',
    suspend:'Interdit son usage tout en réservant le badge au même collaborateur.',
    activate:'Rétablit l’usage du badge suspendu.',
    revoke:'Interdit définitivement ce badge. Son historique est conservé.',
    replace:'Révoque l’ancien badge et active le nouveau pour le même collaborateur, en une opération.'
  };
  const messages={
    COLLABORATEUR_DEJA_EQUIPE:'Ce collaborateur possède déjà un badge actif ou suspendu.',
    ETAT_INCOMPATIBLE:'Cette opération est interdite dans l’état actuel.',
    REMPLACEMENT_NON_DISPONIBLE:'Le nouveau badge doit être disponible.',
    BADGE_INCONNU:'Badge inconnu dans cet établissement.',
    COLLABORATEUR_INCONNU:'Collaborateur inconnu dans cet établissement.'
  };
  function feedback(text='',error=false){$('result').textContent=text;$('result').dataset.error=String(error);}
  function renderAction(keep){
    const t=reg.view(site.value),b=t.badges.find(x=>x.id===badge.value),a0=action.value;
    $('selected').textContent=b?LABEL[b.status]+' · '+names(t,b.staff):'Aucun badge';
    const allowed=choices(b);
    replaceOptions(action,allowed.map(x=>({id:x,label:ACTIONS[x]})),keep?a0:undefined);
    syncFields();
  }
  function syncFields(){
    const t=reg.view(site.value),a=action.value;
    const need=a==='assign'||a==='replace';
    $('target-wrap').hidden=!need;$('reason-wrap').hidden=!a;
    if(a==='assign'){
      $('target-label').textContent='Collaborateur disponible';
      replaceOptions(target,t.staff.filter(s=>!t.badges.some(b=>live(b)&&b.staff===s.id)).map(s=>({id:s.id,label:s.name})));
    }else if(a==='replace'){
      $('target-label').textContent='Nouveau badge disponible';
      replaceOptions(target,t.badges.filter(b=>b.status==='LIBRE').map(b=>({id:b.id,label:b.id})));
    }else replaceOptions(target,[]);
    replaceOptions(reason,(REASONS[a]||[]).map(s=>({id:s,label:s})));
    $('effect').textContent=hint[a]||'Ce badge ne permet plus aucune opération.';
    $('confirm-wrap').hidden=!['revoke','replace'].includes(a);$('confirm').checked=false;
    syncButton();
  }
  function syncButton(){
    const a=action.value,need=a==='assign'||a==='replace',permanent=a==='revoke'||a==='replace';
    $('apply').disabled=!a||(need&&!target.value)||!reason.value||(permanent&&!$('confirm').checked);
  }
  function drawRows(t){
    $('badges').replaceChildren();
    for(const b of t.badges){
      const tr=document.createElement('tr');
      if(b.id===badge.value)tr.className='selected-row';
      for(const value of [b.id,(b.status==='REVOQUE'?'Ancien : ':'')+names(t,b.staff)]){
        const td=document.createElement('td');td.textContent=value;tr.append(td);
      }
      const td=document.createElement('td'),chip=document.createElement('span');
      chip.className='chip '+b.status;chip.textContent=LABEL[b.status];td.append(chip);tr.append(td);
      const td2=document.createElement('td'),btn=document.createElement('button');btn.type='button';btn.className='manage';
      btn.textContent='Gérer';btn.setAttribute('aria-label','Gérer badge '+b.id);
      btn.addEventListener('click',()=>{badge.value=b.id;renderAction(false);drawRows(t);feedback();});
      td2.append(btn);tr.append(td2);$('badges').append(tr);
    }
  }
  function drawAudit(t){
    const list=$('journal');list.replaceChildren();
    $('audit-count').textContent=t.audit.length+' opération'+(t.audit.length===1?'':'s');
    if(!t.audit.length){const p=document.createElement('p');p.className='empty';p.textContent='Aucune opération dans cette session.';list.append(p);return;}
    const fmt=new Intl.DateTimeFormat('fr-FR',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
    for(const e of [...t.audit].reverse()){
      const row=document.createElement('div');row.className='event';
      const tm=document.createElement('time');tm.dateTime=new Date(e.at).toISOString();tm.textContent=fmt.format(new Date(e.at));row.append(tm);
      const p=document.createElement('span');
      p.textContent=ACTIONS[e.action]+' · '+e.before.id+(e.related.length?' → '+e.related[0].after.id:'')+
        ' · '+names(t,e.after.staff)+' · '+e.reason+' · '+e.actor;
      row.append(p);list.append(row);
    }
  }
  function render(preferred){
    const t=reg.view(site.value);
    for(const [id,status] of [['free','LIBRE'],['active','ACTIF'],['suspended','SUSPENDU'],['revoked','REVOQUE']]){
      $(id).textContent=String(t.badges.filter(b=>b.status===status).length);
    }
    $('total').textContent=t.badges.length+' badges fictifs';
    replaceOptions(badge,t.badges.map(b=>({id:b.id,label:b.id+' · '+LABEL[b.status]})),preferred||badge.value);
    renderAction(false);drawRows(t);drawAudit(t);
  }
  replaceOptions(site,reg.sites());
  site.addEventListener('change',()=>{render();feedback();});
  badge.addEventListener('change',()=>{renderAction(false);drawRows(reg.view(site.value));feedback();});
  action.addEventListener('change',()=>{syncFields();feedback();});
  $('confirm').addEventListener('change',syncButton);
  target.addEventListener('change',syncButton);reason.addEventListener('change',syncButton);
  $('apply').addEventListener('click',()=>{
    if($('apply').disabled)return;
    try{
      const a=action.value,request={action:a,badge:badge.value,reason:reason.value};
      if(a==='assign'||a==='replace')request.target=target.value;
      const event=reg.execute(site.value,request);
      render(a==='replace'?event.related[0].after.id:event.after.id);
      feedback('Opération simulée réussie. Historique mis à jour.');
    }catch(e){feedback(messages[e.message]||'Opération refusée. Aucun changement appliqué.',true);}
  });
  render();
}
`;

const CSP = "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'";
const routes=new Map([
  ['/',['text/html; charset=utf-8',HTML]],['/b8a.css',['text/css; charset=utf-8',CSS]],
  ['/b8a.js',['text/javascript; charset=utf-8',JS]],
  ['/healthz',['application/json; charset=utf-8',JSON.stringify({ok:true,version:VERSION,mode:'badge-admin-local-demo'})]]
]);
function server(){
  return http.createServer({maxHeaderSize:8192},(req,res)=>{
    const headers={'Cache-Control':'no-store','Content-Security-Policy':CSP,'X-Content-Type-Options':'nosniff',
      'Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Permissions-Policy':'nfc=(),camera=(),microphone=()'};
    const methodOK=req.method==='GET'||req.method==='HEAD',route=methodOK&&routes.get(req.url);
    const code=!methodOK?405:route?200:404;
    const [type,body]=route||['text/plain; charset=utf-8','Non disponible'];
    res.writeHead(code,{...headers,'Content-Type':type,'Content-Length':Buffer.byteLength(body),
      ...(code===405?{Allow:'GET, HEAD'}:{})});
    res.end(req.method==='HEAD'?undefined:body);
  });
}
function listen(s,port,host){
  return new Promise((resolve,reject)=>{s.once('error',reject);s.listen(port,host,()=>{s.removeListener('error',reject);resolve(s.address().port);});});
}
async function selfTest(){
  const ctx=vm.createContext({});vm.runInContext(JS,ctx);
  const make=vm.runInContext('createRegistry',ctx),r=make(()=>1700000000000),a='DEMO-A',b='DEMO-B';
  const json=x=>JSON.stringify(x),initialB=json(r.view(b));
  let checks=0;
  const pass=(msg,fn)=>{fn();checks++;console.log(VERSION+' OK : '+msg);};
  const req=(action,badge,reason,target)=>({action,badge,reason,...(target===undefined?{}:{target})});
  function refuse(site,request,code){
    const va=json(r.view(a)),vb=json(r.view(b));
    assert.throws(()=>r.execute(site,request),e=>e.message===code);
    assert.equal(json(r.view(a)),va);assert.equal(json(r.view(b)),vb);
  }
  pass('lecture isolee et copie non modifiable du registre',()=>{
    const v=r.view(a);v.badges[0].status='REVOQUE';assert(r.eligible(a,'A-001'));assert(!r.eligible(b,'A-001'));
    assert(!r.eligible(a,'A-002'));assert(!r.eligible(a,'A-005'));
  });
  pass('attribution refusee a un collaborateur deja equipe actif',()=>refuse(a,req('assign','A-003','Attribution initiale','A-C1'),'COLLABORATEUR_DEJA_EQUIPE'));
  pass('attribution refusee a un collaborateur deja equipe suspendu',()=>refuse(a,req('assign','A-003','Attribution initiale','A-C2'),'COLLABORATEUR_DEJA_EQUIPE'));
  pass('attribution fictive unique',()=>{r.execute(a,req('assign','A-003','Attribution initiale','A-C3'));assert(r.eligible(a,'A-003'));});
  pass('seconde attribution du meme badge refusee',()=>refuse(a,req('assign','A-003','Attribution initiale','A-C3'),'ETAT_INCOMPATIBLE'));
  pass('badge d un autre etablissement refuse',()=>refuse(a,req('suspend','B-001','Contrôle du badge'),'BADGE_INCONNU'));
  pass('collaborateur d un autre etablissement refuse',()=>refuse(a,req('assign','A-004','Attribution initiale','B-C3'),'COLLABORATEUR_INCONNU'));
  pass('suspension interdite au pointage fictif',()=>{r.execute(a,req('suspend','A-001','Indisponibilité temporaire'));assert(!r.eligible(a,'A-001'));});
  pass('reactivation apres suspension',()=>{r.execute(a,req('activate','A-001','Reprise de service'));assert(r.eligible(a,'A-001'));});
  pass('remplacement vers badge actif refuse sans changement',()=>refuse(a,req('replace','A-001','Perte','A-003'),'REMPLACEMENT_NON_DISPONIBLE'));
  pass('remplacement vers un autre etablissement refuse sans changement',()=>refuse(a,req('replace','A-001','Perte','B-003'),'BADGE_INCONNU'));
  pass('remplacement atomique en memoire et historique unique',()=>{
    const n=r.view(a).audit.length,e=r.execute(a,req('replace','A-001','Perte','A-004'));
    assert(!r.eligible(a,'A-001'));assert(r.eligible(a,'A-004'));assert.equal(e.related[0].after.staff,'A-C1');assert.equal(r.view(a).audit.length,n+1);
  });
  pass('reactivation d un badge revoque refusee',()=>refuse(a,req('activate','A-001','Reprise de service'),'ETAT_INCOMPATIBLE'));
  pass('reutilisation d un badge revoque refusee',()=>refuse(a,req('assign','A-001','Attribution initiale','A-C1'),'ETAT_INCOMPATIBLE'));
  pass('revocation definitive d un badge suspendu',()=>{r.execute(a,req('revoke','A-002','Vol'));assert(!r.eligible(a,'A-002'));});
  pass('motif obligatoire et champs inattendus refuses',()=>{
    refuse(a,req('revoke','A-004',''),'REQUETE_INVALIDE');
    refuse(a,{...req('revoke','A-004','Vol'),actor:'inconnu'},'REQUETE_INVALIDE');
  });
  pass('etablissement inconnu refuse',()=>refuse('main',req('revoke','A-004','Vol'),'ETABLISSEMENT_INCONNU'));
  pass('horloge invalide annule l operation',()=>{
    const bad=make(()=>NaN),v=json(bad.view(a));assert.throws(()=>bad.execute(a,req('revoke','A-001','Vol')),e=>e.message==='HORLOGE_INVALIDE');assert.equal(json(bad.view(a)),v);
  });
  pass('separation stricte des donnees fictives et du journal',()=>{assert.equal(json(r.view(b)),initialB);assert.equal(r.view(a).audit.length,5);});
  pass('nouvelle session repart de zero',()=>{assert.equal(make().view(a).audit.length,0);assert(make().eligible(a,'A-001'));});
  pass('verrou environnement STAGING',()=>{
    const env={RENDER:'true',RENDER_SERVICE_NAME:SERVICE,RENDER_GIT_BRANCH:BRANCH,RENDER_EXTERNAL_HOSTNAME:HOST};
    assert(allowedEnvironment(env));assert(!allowedEnvironment({}));
    for(const k of Object.keys(env))assert(!allowedEnvironment({...env,[k]:'incorrect'}));
  });
  const s=server(),port=await listen(s,0,'127.0.0.1'),url='http://127.0.0.1:'+port;
  try{
    for(const p of ['/','/b8a.js','/b8a.css','/healthz']){
      const res=await fetch(url+p);assert.equal(res.status,200);assert(res.headers.get('content-security-policy').includes("connect-src 'none'"));await res.text();
    }
    const h=await(await fetch(url+'/healthz')).json();assert.equal(h.version,VERSION);
    assert.equal((await fetch(url+'/api/rh/punch',{method:'POST',body:'test'})).status,405);
    assert.equal((await fetch(url+'/api/rh/punch')).status,404);
    assert.equal((await fetch(url+'/',{method:'POST',body:'test'})).status,405);
    const head=await fetch(url+'/healthz',{method:'HEAD'});assert.equal(head.status,200);assert.equal(await head.text(),'');
    checks++;console.log(VERSION+' OK : HTTP lecture seule ; aucun endpoint de modification.');
  }finally{await new Promise(resolve=>s.close(resolve));}
  console.log(VERSION+' SELF-TEST OK : '+checks+' controles ; registre simule en memoire, aucune base de donnees.');
}
async function main(){
  const args=process.argv.slice(2);
  if(args.length===1&&args[0]==='--self-test')return selfTest();
  if(args.length||!allowedEnvironment(process.env))throw new Error('REFUS_ENVIRONNEMENT');
  const port=Number(process.env.PORT);
  if(!Number.isSafeInteger(port)||port<1||port>65535)throw new Error('REFUS_PORT');
  await listen(server(),port,'0.0.0.0');
  console.log(VERSION+' STAGING PRET : administration fictive locale ; aucune ecriture serveur, aucun NFC reel.');
}
main().catch(e=>{console.error(VERSION+' ECHEC : '+(['REFUS_ENVIRONNEMENT','REFUS_PORT'].includes(e.message)?e.message:'CONTROLE_NON_VALIDE'));process.exitCode=1;});
