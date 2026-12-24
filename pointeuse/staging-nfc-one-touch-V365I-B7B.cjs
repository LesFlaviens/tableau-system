'use strict';
// iCHEF TIME TRUST V365I-B7B — borne de demonstration STAGING.
// Lecture NDEF du texte B7A. Identite, entree, sortie et heure FICTIVES.
// Aucun MongoDB, aucun compte RH, aucun UID ni preuve NFC transmis.
// Le seul appel du navigateur est GET /healthz, sans identifiant ni corps.
// Le simulateur alterne entree/sortie uniquement en memoire dans cet onglet.
const http = require('node:http');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const VERSION = 'V365I-B7B';
const SERVICE = 'tableau-system-staging';
const BRANCH = 'time-trust-staging';
const HOST = SERVICE + '.onrender.com';
const MODE = 'one-touch-demo-no-writes';

function allowedEnvironment(env) {
  return env.RENDER === 'true' &&
    env.RENDER_SERVICE_NAME === SERVICE &&
    env.RENDER_GIT_BRANCH === BRANCH &&
    env.RENDER_EXTERNAL_HOSTNAME === HOST;
}

const HTML = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>iCHEF Time Trust · One Touch</title>
<link rel="stylesheet" href="/b7b.css">
<script src="/b7b.js" defer></script>
</head>
<body>
<main class="terminal">
<header>
<div><div class="brand">iCHEF · TIME TRUST</div><h1>One Touch</h1></div>
<span class="mode">STAGING · SIMULATION</span>
</header>
<section class="panel" aria-label="Borne de démonstration">
<div class="panel-top"><div><time id="clock">--:--</time><div id="date" class="date"></div></div>
<div id="reader" class="reader">Lecteur arrêté</div></div>
<div id="screen" class="screen" data-tone="idle" role="status" aria-live="polite" aria-atomic="true">
<div id="symbol" class="symbol" aria-hidden="true"><span></span></div>
<h2 id="title">Active le lecteur NFC</h2>
<p id="detail">Initialisation de la borne de test.</p>
<p id="stamp" class="stamp" hidden></p>
</div>
<div class="summary"><span id="presence">État fictif : absent</span><span id="count">0 passage simulé</span></div>
<div class="controls">
<button id="start" disabled>Activer le lecteur</button>
<button id="stop" class="secondary" disabled>Arrêter</button>
</div>
</section>
<footer>V365I-B7B · Aucun pointage RH. Collaborateur et heure simulés ; état temporaire dans cet onglet.</footer>
</main>
</body>
</html>`;

const CSS = `*{box-sizing:border-box}html{color:#153a43;background:#edf2f3;font-family:system-ui,-apple-system,BlinkMacSystemFont,sans-serif;font-size:16px}
body{margin:0;min-height:100dvh}button{font:inherit;cursor:pointer}.terminal{max-width:920px;margin:0 auto;padding:24px 18px 18px;min-height:100dvh;display:flex;flex-direction:column;gap:20px;justify-content:center}
header{display:flex;justify-content:space-between;align-items:flex-end;gap:10px;flex-wrap:wrap}.brand{font-weight:800;font-size:13px;letter-spacing:.13em}
h1{font-size:clamp(30px,5.8vw,48px);margin:3px 0 0;line-height:1.04;letter-spacing:-.04em}.mode{font-size:11px;font-weight:800;color:#6b4b16;background:#f8edd3;border:1px solid #e3d2ac;border-radius:7px;padding:6px 9px;white-space:nowrap}
.panel{border:1px solid #d0dadd;border-radius:22px;overflow:hidden;background:#fff;box-shadow:0 15px 46px #23424f0b}
.panel-top{padding:18px 22px;display:flex;align-items:center;justify-content:space-between;gap:12px}
#clock{font-size:clamp(29px,6vw,52px);font-weight:780;font-variant-numeric:tabular-nums;letter-spacing:-.04em;line-height:1}.date{margin-top:5px;color:#506971;font-size:13px}
.reader{font-size:13px;font-weight:680;border:1px solid #bccdd0;border-radius:8px;padding:8px 11px;text-align:center;white-space:nowrap}.reader[data-active=true]{color:#176242;background:#edf8f0;border-color:#b0cdb7}
.screen{margin:0 18px;min-height:clamp(230px,38vh,390px);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;border:1px solid #cbd9db;border-radius:16px;background:#f0f5f6;padding:24px 14px;gap:12px}
.symbol{width:64px;height:64px;border:2px solid currentColor;border-radius:50%;display:grid;place-items:center;flex:0 0 auto;font-size:34px;font-weight:750;line-height:1}
.symbol span{width:25px;height:25px;border:2px solid currentColor;border-radius:50%;position:relative}.symbol span:after{content:"";position:absolute;inset:5px;border-radius:50%;background:currentColor}
.symbol[data-glyph]{border:none;background:#ffffff67}.symbol[data-glyph] span{border:none;width:auto;height:auto}.symbol[data-glyph] span:after{display:none}
h2{font-size:clamp(25px,5vw,42px);font-weight:800;letter-spacing:-.025em;line-height:1.12;margin:0}
#detail{max-width:490px;line-height:1.4;font-size:clamp(15px,2.5vw,21px);margin:0}
.stamp{font-size:clamp(26px,5vw,38px);font-weight:780;letter-spacing:-.03em;margin:1px 0 0;font-variant-numeric:tabular-nums}
.screen[data-tone=entry]{background:#e1f4e8;border-color:#9ccaab;color:#155831}
.screen[data-tone=exit]{background:#e7effb;border-color:#a7c5e9;color:#204e83}
.screen[data-tone=reject]{background:#fcecef;border-color:#e9b0b9;color:#923341}
.screen[data-tone=offline],.screen[data-tone=wait]{background:#fff2d9;border-color:#e7c886;color:#785018}
.summary{padding:12px 22px;color:#54717a;font-size:13px;border-bottom:1px solid #e7edef;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}
.controls{display:flex;gap:10px;padding:14px 18px 18px}.controls button{min-height:48px;border-radius:9px;border:1px solid transparent;background:#1a404a;color:white;font-weight:720;padding:10px 12px;flex:1}
.controls .secondary{background:white;border-color:#c3d2d5;color:#1a404a;flex:0 0 28%}
.controls button:disabled{opacity:.42;cursor:default}.controls button:focus-visible{outline:3px solid #508e98;outline-offset:3px}footer{color:#506971;font-size:12px;text-align:center;line-height:1.45}
@media(max-height:600px) and (orientation:landscape){.terminal{padding:10px 18px;gap:9px}.panel-top{padding:8px 18px}.screen{min-height:160px;padding:8px;gap:5px}.symbol{width:40px;height:40px;font-size:24px}.controls{padding:7px 12px}.summary{padding:6px 18px}.controls button{min-height:40px}}
`;

const JS = `'use strict';
const EXPECTED = 'ICHEF-TT-B7A-TEST-001';
const SIM_VERSION = 'V365I-B7B';
const SIM_MODE = 'one-touch-demo-no-writes';
const COOLDOWN_MS = 8000;
const DISPLAY_MS = 4000;
function isTestMessage(message) {
  try {
    const records = message.records;
    if (records.length !== 1) return false;
    const r = records[0];
    if (r.recordType !== 'text' || !r.data || r.data.byteLength > 128) return false;
    const enc = r.encoding || 'utf-8';
    if (!['utf-8','utf-16','utf-16be','utf-16le'].includes(enc.toLowerCase())) return false;
    return new TextDecoder(enc,{fatal:true}).decode(r.data) === EXPECTED;
  } catch (_) { return false; }
}
// Moteur de demonstration. Ces resultats ne constituent jamais des pointages.
function createDemo({now,clock,probe,online,emit}) {
  let active=false, generation=0, pending=false, present=false, count=0, last=-Infinity;
  const snapshot=()=>({active,pending,present,count});
  const notice=(kind,extra={})=>emit({kind,...snapshot(),...extra});
  function start() { if(active)return; active=true; generation++; notice('ready'); }
  function stop() { active=false; pending=false; generation++; notice('stopped'); }
  async function handle(message) {
    if(!active||pending)return 'ignored';
    if(!isTestMessage(message)){notice('reject');return 'reject';}
    if(now()-last<COOLDOWN_MS){notice('cooldown');return 'cooldown';}
    if(!online()){notice('offline');return 'offline';}
    const ticket=generation;
    pending=true; notice('checking');
    let reachable=false;
    try{reachable=(await probe())===true;}catch(_){}
    if(!active||ticket!==generation)return 'cancelled';
    pending=false;
    if(!reachable||!online()){notice('offline');return 'offline';}
    present=!present; count++; last=now();
    notice(present?'entry':'exit',{at:clock()});return present?'entry':'exit';
  }
  return {start,stop,handle,snapshot};
}

if(typeof document!=='undefined') {
  const $=id=>document.getElementById(id);
  const startButton=$('start'),stopButton=$('stop'),screen=$('screen');
  const clockFormat=new Intl.DateTimeFormat('fr-FR',{hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
  const dateFormat=new Intl.DateTimeFormat('fr-FR',{weekday:'long',day:'numeric',month:'long'});
  function tick(){const t=new Date();$('clock').textContent=clockFormat.format(t);$('clock').dateTime=t.toISOString();$('date').textContent=dateFormat.format(t);}
  tick();setInterval(tick,1000);
  let scan=null,timer=null;
  function clear(){clearTimeout(timer);timer=null;}
  function show(tone,title,detail,stamp='',glyph=''){
    clear(); screen.dataset.tone=tone;$('title').textContent=title;$('detail').textContent=detail;
    $('stamp').hidden=!stamp;$('stamp').textContent=stamp;
    const symbol=$('symbol'),span=symbol.querySelector('span');
    if(glyph){symbol.dataset.glyph='yes';span.textContent=glyph;}else{delete symbol.dataset.glyph;span.textContent='';}
  }
  function status(active,pending=false) {
    $('reader').dataset.active=String(active);
    $('reader').textContent=pending?'Vérification…':active?'Lecteur actif':'Lecteur arrêté';
  }
  function readyScreen(){
    if(!scan||!demo.snapshot().active||demo.snapshot().pending)return;
    if(!navigator.onLine){show('offline','Connexion indisponible','Aucun passage simulé. Réessaie après le retour du réseau.','','!');return;}
    show('idle','Approchez votre badge','Présentez la puce de test derrière le téléphone.');
  }
  function resetLater(){timer=setTimeout(readyScreen,DISPLAY_MS);}
  function render(event){
    status(event.active,event.pending);
    $('presence').textContent='État fictif : '+(event.present?'présent':'absent');
    $('count').textContent=event.count+' passage'+(event.count>1?'s':'')+' simulé'+(event.count>1?'s':'');
    switch(event.kind){
      case 'ready':readyScreen();break;
      case 'stopped':show('idle','Lecteur arrêté','Active le lecteur pour reprendre la simulation.');break;
      case 'checking':show('idle','Vérification de connexion','Attends la réponse du service de test.');break;
      case 'entry':show('entry','ENTRÉE SIMULÉE','Collaborateur fictif B7B',clockFormat.format(new Date(event.at)),'✓');resetLater();break;
      case 'exit':show('exit','SORTIE SIMULÉE','Collaborateur fictif B7B',clockFormat.format(new Date(event.at)),'✓');resetLater();break;
      case 'reject':show('reject','Badge non reconnu','Aucun passage simulé. Présente la puce de test.','','×');resetLater();break;
      case 'cooldown':show('wait','Lecture rapprochée ignorée','Éloigne le badge et attends quelques secondes.','','!');resetLater();break;
      case 'offline':show('offline','Connexion indisponible','Aucun passage simulé. Réessaie après le retour du réseau.','','!');resetLater();break;
    }
  }
  async function probe(){
    const ctl=new AbortController(), deadline=setTimeout(()=>ctl.abort(),4500);
    try{
      const r=await fetch('/healthz',{method:'GET',cache:'no-store',credentials:'omit',
        redirect:'error',referrerPolicy:'no-referrer',signal:ctl.signal});
      if(!r.ok)return false;
      const j=await r.json();
      return j.ok===true&&j.version===SIM_VERSION&&j.mode===SIM_MODE;
    }catch(_){return false;}finally{clearTimeout(deadline);}
  }
  const demo=createDemo({now:()=>performance.now(),clock:()=>Date.now(),probe,online:()=>navigator.onLine,emit:render});
  function stopScan(){
    if(scan){scan.abort();scan=null;}
    demo.stop();startButton.disabled=false;stopButton.disabled=true;
  }
  if(!window.isSecureContext||window.top!==window.self||!('NDEFReader' in window)){
    show('reject','NFC non disponible','Utilise Chrome sur Android, dans un onglet HTTPS avec le NFC activé.','','×');
  } else {
    startButton.disabled=false;
    startButton.addEventListener('click',async()=>{
      if(scan)return;
      const ctl=new AbortController();scan=ctl;startButton.disabled=true;stopButton.disabled=false;
      show('idle','Activation du lecteur','Autorise le NFC si le navigateur le demande.');
      try{
        const ndef=new NDEFReader();
        ndef.addEventListener('reading',e=>{if(scan===ctl)void demo.handle(e.message);},{signal:ctl.signal});
        ndef.addEventListener('readingerror',()=>{
          if(scan!==ctl||!demo.snapshot().active||demo.snapshot().pending)return;
          show('reject','Lecture impossible','Éloigne la puce et représente-la.','','×');resetLater();
        },{signal:ctl.signal});
        await ndef.scan({signal:ctl.signal});
        if(scan===ctl)demo.start();
      }catch(e){
        if(scan!==ctl)return;
        stopScan();show('reject','Activation impossible',e&&e.name==='NotAllowedError'?
          'Vérifie les autorisations NFC du navigateur.':'Vérifie que le NFC est activé et disponible.','','×');
      }
    });
    stopButton.addEventListener('click',stopScan);
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&scan)stopScan();});
    window.addEventListener('pagehide',()=>{if(scan)stopScan();});
    window.addEventListener('online',()=>{if(scan&&!demo.snapshot().pending)readyScreen();});
    window.addEventListener('offline',()=>{if(scan&&!demo.snapshot().pending)readyScreen();});
  }
}
`;

const CSP = "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'";
const routes = new Map([
  ['/', ['text/html; charset=utf-8',HTML]],
  ['/b7b.css',['text/css; charset=utf-8',CSS]],
  ['/b7b.js',['text/javascript; charset=utf-8',JS]],
  ['/healthz',['application/json; charset=utf-8',JSON.stringify({ok:true,version:VERSION,mode:MODE})]]
]);
function server(){
  return http.createServer({maxHeaderSize:8192},(req,res)=>{
    const headers={'Cache-Control':'no-store','Content-Security-Policy':CSP,
      'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY',
      'Permissions-Policy':'nfc=(self)'};
    const methodOK=req.method==='GET'||req.method==='HEAD';
    const route=methodOK&&routes.get(req.url);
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
  const context=vm.createContext({TextDecoder});vm.runInContext(JS,context);
  const create=vm.runInContext('createDemo',context);
  const accept=vm.runInContext('isTestMessage',context);
  const expected='ICHEF-TT-B7A-TEST-001';
  const rec=(text,recordType='text')=>({recordType,encoding:'utf-8',data:new DataView(Uint8Array.from(Buffer.from(text)).buffer)});
  const valid={records:[rec(expected)]}, invalid={records:[rec('other')]};
  assert(accept(valid));
  for(const records of [[],[rec(expected),rec(expected)],[rec(expected+expected)],[rec(expected+' ')],
    [rec(expected,'url')],[rec('other')],[rec('x'.repeat(129))],
    [{recordType:'text',encoding:'utf-8',data:new DataView(Uint8Array.from([255]).buffer)}]])assert(!accept({records}));
  console.log(VERSION+' OK : texte exact, 8 formats incorrects refuses.');
  let t=100, online=true, probe=async()=>true, calls=0, events=[];
  const d=create({now:()=>t,clock:()=>1234567890,online:()=>online,probe:()=>{calls++;return probe();},emit:e=>events.push(e)});
  const check=(count,present)=>{assert.equal(d.snapshot().count,count);assert.equal(d.snapshot().present,present);};
  assert.equal(await d.handle(valid),'ignored');d.start();
  assert.equal(await d.handle(invalid),'reject');check(0,false);assert.equal(calls,0);
  online=false;assert.equal(await d.handle(valid),'offline');check(0,false);assert.equal(calls,0);
  online=true;probe=async()=>false;assert.equal(await d.handle(valid),'offline');check(0,false);
  probe=async()=>{throw Error('offline');};assert.equal(await d.handle(valid),'offline');check(0,false);
  let finish;probe=()=>new Promise(r=>{finish=r;});
  const first=d.handle(valid);assert.equal(d.snapshot().pending,true);
  assert.equal(await d.handle(valid),'ignored');assert.equal(await d.handle(invalid),'ignored');
  finish(true);assert.equal(await first,'entry');check(1,true);assert.equal(events.at(-1).at,1234567890);
  const before=calls;assert.equal(await d.handle(valid),'cooldown');assert.equal(calls,before);check(1,true);
  t+=8000;probe=async()=>true;
  assert.equal(await d.handle(valid),'exit');check(2,false);
  t+=8000;probe=()=>new Promise(r=>{finish=r;});
  const cancelled=d.handle(valid);d.stop();d.start();finish(true);
  assert.equal(await cancelled,'cancelled');check(2,false);
  probe=()=>new Promise(r=>{finish=r;});
  const lost=d.handle(valid);online=false;finish(true);
  assert.equal(await lost,'offline');check(2,false);
  online=true;probe=async()=>true;
  assert.equal(await d.handle(valid),'entry');check(3,true);
  d.stop();assert.equal(await d.handle(valid),'ignored');check(3,true);
  console.log(VERSION+' OK : entree/sortie fictives, refus badge, delai 8 s, panne, concurrence et arret.');
  const env={RENDER:'true',RENDER_SERVICE_NAME:SERVICE,RENDER_GIT_BRANCH:BRANCH,RENDER_EXTERNAL_HOSTNAME:HOST};
  assert(allowedEnvironment(env));assert(!allowedEnvironment({}));
  for(const k of Object.keys(env))assert(!allowedEnvironment({...env,[k]:'incorrect'}));
  console.log(VERSION+' OK : environnement STAGING verrouille.');
  const s=server(),port=await listen(s,0,'127.0.0.1'),url='http://127.0.0.1:'+port;
  try{
    for(const p of ['/','/b7b.js','/b7b.css','/healthz']){
      const r=await fetch(url+p);assert.equal(r.status,200);assert(r.headers.get('content-security-policy').includes("connect-src 'self'"));await r.text();
    }
    const health=await(await fetch(url+'/healthz')).json();assert.equal(health.mode,MODE);assert.equal(health.version,VERSION);
    assert.equal((await fetch(url+'/',{method:'POST',body:'test'})).status,405);
    assert.equal((await fetch(url+'/api/rh/punch',{method:'POST',body:'test'})).status,405);
    assert.equal((await fetch(url+'/api/rh/punch')).status,404);
    assert.equal((await fetch(url+'/healthz?uid=test')).status,404);
    const h=await fetch(url+'/healthz',{method:'HEAD'});assert.equal(h.status,200);assert.equal(await h.text(),'');
    console.log(VERSION+' OK : serveur lecture seule ; healthz sans donnees NFC.');
  }finally{await new Promise(resolve=>s.close(resolve));}
  console.log(VERSION+' SELF-TEST OK : simulation locale ; aucun NFC reel, aucune base de donnees.');
}
async function main(){
  const args=process.argv.slice(2);
  if(args.length===1&&args[0]==='--self-test')return selfTest();
  if(args.length||!allowedEnvironment(process.env))throw new Error('REFUS_ENVIRONNEMENT');
  const port=Number(process.env.PORT);
  if(!Number.isSafeInteger(port)||port<1||port>65535)throw new Error('REFUS_PORT');
  await listen(server(),port,'0.0.0.0');
  console.log(VERSION+' STAGING PRET : ONE TOUCH simulation, aucun pointage RH, aucun acces MongoDB.');
}
main().catch(e=>{console.error(VERSION+' ECHEC : '+(['REFUS_ENVIRONNEMENT','REFUS_PORT'].includes(e.message)?e.message:'CONTROLE_NON_VALIDE'));process.exitCode=1;});
