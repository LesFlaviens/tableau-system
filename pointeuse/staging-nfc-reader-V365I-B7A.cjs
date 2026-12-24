'use strict';
// iCHEF TIME TRUST V365I-B7A — diagnostic NFC NDEF, STAGING uniquement.
// Aucun acces MongoDB, aucun pointage, aucun UID collecte, aucune ecriture NFC.
// Tout le traitement du tag est local au navigateur. Aucun endpoint d'ecriture.
// Le texte public de test n'est ni un identifiant authentifie ni un secret.
const http = require('node:http');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const VERSION = 'V365I-B7A';
const SERVICE = 'tableau-system-staging';
const BRANCH = 'time-trust-staging';
const HOST = SERVICE + '.onrender.com';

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
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>iCHEF Time Trust — Diagnostic NFC</title>
<link rel="stylesheet" href="/b7a.css">
<script src="/b7a.js" defer></script>
</head>
<body>
<main>
<header><p class="brand">iCHEF · TIME TRUST</p><h1>Diagnostic NFC</h1>
<p class="sub">V365I-B7A · STAGING</p></header>
<section class="card" aria-labelledby="titre">
<h2 id="titre">Lecture de la puce de test</h2>
<div id="state" class="state" role="status" aria-live="polite">
<strong id="title">Prêt à activer le lecteur</strong>
<p id="detail">Ouvre cette page dans Chrome sur ton Android NFC.</p>
</div>
<button id="start" disabled>Activer la lecture NFC</button>
<button id="stop" class="secondary" disabled>Arrêter la lecture</button>
<p class="label">Valeur attendue</p><code>ICHEF-TT-B7A-TEST-001</code>
<p id="count" class="small" aria-live="polite">Lectures de test reconnues : 0</p>
</section>
<section class="note"><strong>Mode test uniquement</strong>
<p>Aucun pointage RH, aucun enregistrement sur le serveur. Un texte NFC peut être copié ; il ne prouve pas l'identité du badge.</p></section>
</main>
</body>
</html>`;

const CSS = `*{box-sizing:border-box}body{margin:0;background:#edf2f3;color:#16343b;font-family:system-ui,-apple-system,sans-serif;line-height:1.5}
main{max-width:660px;margin:auto;padding:32px 20px 40px}header{margin-bottom:24px}.brand{font-size:14px;letter-spacing:.11em;font-weight:800;margin:0 0 10px}
h1{font-size:clamp(30px,7vw,43px);line-height:1.12;margin:0 0 9px}.sub{color:#50676f;margin:0;font-size:15px}
.card{background:#fff;border:1px solid #cedadc;border-radius:18px;padding:22px;box-shadow:0 10px 28px #16343b0a}h2{font-size:19px;margin:0 0 16px}
.state{background:#edf2f3;border:1px solid #d6e0e0;border-radius:12px;padding:18px;margin-bottom:18px;min-height:114px}
.state strong{font-size:21px;line-height:1.25;display:block}.state p{margin:8px 0 0;font-size:15px}
.state[data-tone=ok]{color:#175a38;background:#e7f5eb;border-color:#9ac6a9}
.state[data-tone=no]{color:#942f36;background:#fbecee;border-color:#e4a8b0}
button{width:100%;border:0;border-radius:10px;background:#193b44;color:#fff;font:inherit;font-weight:750;min-height:54px;padding:12px 16px;cursor:pointer}
button:disabled{opacity:.45;cursor:default}button:focus-visible{outline:3px solid #407a87;outline-offset:3px}
.secondary{margin-top:10px;background:#edf2f3;border:1px solid #cedadc;color:#193b44}
.label{font-size:12px;color:#50676f;margin:22px 0 5px}code{font-size:14px;overflow-wrap:anywhere}
.small{font-size:13px;color:#50676f;margin-bottom:0}.note{margin-top:20px;padding:0 4px;font-size:14px;color:#50676f}.note p{margin:4px 0 0}
@media(min-width:720px){main{padding-top:60px}.card{padding:28px}}`;

const JS = `'use strict';
// Aucune communication reseau depuis le navigateur. Ne lit pas le numero de serie.
const EXPECTED = 'ICHEF-TT-B7A-TEST-001';
function isTestMessage(message) {
  try {
    const records = message.records;
    if (records.length !== 1) return false;
    const r = records[0];
    if (r.recordType !== 'text' || !r.data || r.data.byteLength > 128) return false;
    const encoding = r.encoding || 'utf-8';
    if (!['utf-8','utf-16','utf-16be','utf-16le'].includes(encoding.toLowerCase())) return false;
    return new TextDecoder(encoding, {fatal:true}).decode(r.data) === EXPECTED;
  } catch (_) { return false; }
}
if (typeof document !== 'undefined') {
  const $ = id => document.getElementById(id);
  const state = (title, detail, tone = 'neutral') => {
    $('title').textContent = title;
    $('detail').textContent = detail;
    $('state').dataset.tone = tone;
  };
  const start = $('start'), stop = $('stop');
  let current = null, count = 0, last = -Infinity;
  const ready = () => { start.disabled = false; stop.disabled = true; };
  function end() {
    if (current) { current.abort(); current = null; }
    ready();
    state('Lecture arrêtée', 'Réactive le lecteur pour continuer.');
  }
  if (!window.isSecureContext || window.top !== window.self || !('NDEFReader' in window)) {
    state('Lecture NFC non disponible',
      'Utilise Chrome sur Android, en HTTPS, dans un onglet normal et avec le NFC activé.', 'no');
  } else {
    ready();
    start.addEventListener('click', async () => {
      if (current) return;
      const controller = new AbortController();
      current = controller;
      start.disabled = true;
      stop.disabled = false;
      state('Activation du lecteur', 'Autorise le NFC si Chrome le demande.');
      try {
        const ndef = new NDEFReader();
        ndef.addEventListener('readingerror', () => {
          if (current === controller) state('Lecture impossible', 'Éloigne la puce puis approche-la à nouveau.', 'no');
        }, {signal:controller.signal});
        ndef.addEventListener('reading', event => {
          if (current !== controller) return;
          if (!isTestMessage(event.message)) {
            state('Puce non reconnue', 'Un seul texte de test exact est attendu.', 'no'); return;
          }
          const now = performance.now();
          if (now - last < 2000) {
            state('Lecture rapprochée ignorée', 'Éloigne la puce avant un nouvel essai.'); return;
          }
          last = now; count++;
          $('count').textContent = 'Lectures de test reconnues : ' + count;
          state('PUCE DE TEST RECONNUE', 'Lecture NDEF valide. Aucun pointage effectué.', 'ok');
        }, {signal:controller.signal});
        await ndef.scan({signal:controller.signal});
        if (current === controller) state('Approche la puce', 'Garde cet onglet visible et le téléphone déverrouillé.');
      } catch (e) {
        if (current !== controller) return;
        controller.abort(); current = null; ready();
        state('Activation impossible',
          e && e.name === 'NotAllowedError' ? 'Vérifie les autorisations NFC de Chrome.' :
          'Vérifie que le NFC est activé et que ce téléphone est compatible.', 'no');
      }
    });
    stop.addEventListener('click', end);
    window.addEventListener('pagehide', () => { if (current) { current.abort(); current = null; } });
  }
}
`;

const CSP = "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'";
const routes = new Map([
  ['/', ['text/html; charset=utf-8', HTML]],
  ['/b7a.css', ['text/css; charset=utf-8', CSS]],
  ['/b7a.js', ['text/javascript; charset=utf-8', JS]],
  ['/healthz', ['application/json; charset=utf-8', JSON.stringify({version:VERSION,mode:'read-only-local-nfc',ok:true})]]
]);
function server() {
  return http.createServer({maxHeaderSize:8192}, (req,res) => {
    const headers = {'Cache-Control':'no-store','Content-Security-Policy':CSP,
      'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
      'X-Frame-Options':'DENY','Permissions-Policy':'nfc=(self)'};
    const methodOK = req.method === 'GET' || req.method === 'HEAD';
    const route = methodOK && routes.get(req.url);
    const code = !methodOK ? 405 : route ? 200 : 404;
    const [type,body] = route || ['text/plain; charset=utf-8','Non disponible'];
    res.writeHead(code,{...headers,'Content-Type':type,'Content-Length':Buffer.byteLength(body),
      ...(code===405?{Allow:'GET, HEAD'}:{})});
    res.end(req.method==='HEAD' ? undefined : body);
  });
}
function listen(s,port,host) {
  return new Promise((resolve,reject)=>{s.once('error',reject);s.listen(port,host,()=>{s.removeListener('error',reject);resolve(s.address().port);});});
}
async function selfTest() {
  const expected = 'ICHEF-TT-B7A-TEST-001';
  const context=vm.createContext({TextDecoder});
  vm.runInContext(JS,context);
  const accept=vm.runInContext('isTestMessage',context);
  const record=(text,recordType='text')=>({recordType,encoding:'utf-8',data:new DataView(Uint8Array.from(Buffer.from(text)).buffer)});
  assert(accept({records:[record(expected)]}));
  for (const records of [[],[record(expected),record(expected)],[record(expected+expected)],
    [record(expected+' ')],[record(expected,'url')],[record('autre')],[record('x'.repeat(129))],
    [{recordType:'text',encoding:'utf-8',data:new DataView(Uint8Array.from([0xff]).buffer)}]]) {
    assert(!accept({records}));
  }
  console.log(VERSION+' OK : texte exact accepte ; 8 formats incorrects refuses.');
  const env={RENDER:'true',RENDER_SERVICE_NAME:SERVICE,RENDER_GIT_BRANCH:BRANCH,RENDER_EXTERNAL_HOSTNAME:HOST};
  assert(allowedEnvironment(env)); assert(!allowedEnvironment({}));
  for (const k of Object.keys(env)) assert(!allowedEnvironment({...env,[k]:'incorrect'}));
  console.log(VERSION+' OK : environnement STAGING verrouille.');
  const s=server(), port=await listen(s,0,'127.0.0.1');
  const u='http://127.0.0.1:'+port;
  try {
    for(const p of ['/','/b7a.js','/b7a.css','/healthz']){
      const r=await fetch(u+p);assert.equal(r.status,200);assert(r.headers.get('content-security-policy').includes("connect-src 'none'"));await r.text();
    }
    const h=await fetch(u+'/healthz',{method:'HEAD'});assert.equal(h.status,200);assert.equal(await h.text(),'');
    assert.equal((await fetch(u+'/',{method:'POST',body:'test'})).status,405);
    assert.equal((await fetch(u+'/api/rh/punch',{method:'POST',body:'test'})).status,405);
    assert.equal((await fetch(u+'/api/rh/punch')).status,404);
    assert.equal((await fetch(u+'/?uid=not-collected')).status,404);
    console.log(VERSION+' OK : HTTP lecture seule ; CSP bloque les connexions sortantes du navigateur.');
  } finally { await new Promise(resolve=>s.close(resolve)); }
  console.log(VERSION+' SELF-TEST OK : lecture NDEF simulee ; aucun NFC reel, aucune base de donnees.');
}
async function main() {
  const args=process.argv.slice(2);
  if(args.length===1 && args[0]==='--self-test') return selfTest();
  if(args.length || !allowedEnvironment(process.env)) throw new Error('REFUS_ENVIRONNEMENT');
  const port=Number(process.env.PORT);
  if(!Number.isSafeInteger(port)||port<1||port>65535) throw new Error('REFUS_PORT');
  await listen(server(),port,'0.0.0.0');
  console.log(VERSION+' STAGING PRET : diagnostic NFC local, aucune ecriture, aucun pointage.');
}
main().catch(e=>{console.error(VERSION+' ECHEC : '+(e.message==='REFUS_ENVIRONNEMENT'||e.message==='REFUS_PORT'?e.message:'CONTROLE_NON_VALIDE'));process.exitCode=1;});
