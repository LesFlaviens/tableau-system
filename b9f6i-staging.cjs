"use strict";
/*
 * iCHEF TIME TRUST B9C - banc de recette isole.
 * Nouveau fichier uniquement. Ne pas placer dans main ni demarrer un service existant.
 * Le code metier original reste inchange sur disque. Un runtime local est construit
 * a partir des empreintes validees du ZIP B9C. Aucun secret n'est inscrit dans ce fichier.
 */
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const os = require("node:os");
const assert = require("node:assert/strict");
const ROOT = __dirname;
const ORIGIN = "https://chablais.ichef.ch";
const RENDER_SERVICE = "https://ichef-time-trust-b9c-staging.onrender.com";
const HOST = new URL(ORIGIN).hostname;
const DB = "ichef_time_trust_b9c_test";
const OTHER_DB = "ichef_time_trust_test";
const USER = "ichef_timetrust_b9c";
const CLUSTER = "cluster0.edm0hy3.mongodb.net";
const SHARDS = new Set([0,1,2].map(n => "ac-0s7rpwk-shard-00-0"+n+".edm0hy3.mongodb.net"));
const COOKIE = "__Host-ichef_b9c_gate";
const PIN_NAME = "ICHEF_B9E1A_DIRECTION_PIN";
const signatureName=(process.env.ICHEF_B9E6_NAME||'').trim(),signatureSecret=process.env.ICHEF_B9E6_SECRET||'';
const ALLOWED_ENV = new Set([PIN_NAME,'ICHEF_B9F_PUSH','ICHEF_B9F_STUN_URL','ICHEF_B9F_TURN_URL','ICHEF_B9F_TURN_SECRET','ICHEF_B9E6_NAME','ICHEF_B9E6_SECRET',"ICHEF_B9C_STAGE_PASSWORD","ICHEF_B9C_STAGE_GATE_SECRET"]);
const HASHES = {
  "Planning-RH-Premium.js": "cb047729908b2dd1d4b1798de4b50fdf709e9ce55aafd8f4ad1f572bb05ff876",
  "ichef-control-v320.js": "54f3ecd9bbecf870cbe7171c74b9fec74d500fb353bc3c412323b6c884eaa85f",
  "ichef-staff-192.png": "92da62a3449abb7b2520fd772b5dc76db0bc300196ddcb4494c04f3a87cda364",
  "ichef-staff-512.png": "9df1990c43f6584e7694f32dd0a876c66980960d676df9779af5846a34b7cafe",
  "ichef-staff-maskable-512.png": "9df1990c43f6584e7694f32dd0a876c66980960d676df9779af5846a34b7cafe",
  "ichef-staff.png": "5c07851cfb92552c78ac7bc1c75437d07e027c0ff65cda7716dc4de0d2e40c54",
  "icheflogo1.png": "b05039480821fd00168e6dc94a21d253513e5213f1a9db7a69a0ec71e3195034",
  "iichef-continuity-v333.js": "5d7fcb141b3d6be6c6e2932c0ec3f0ea9f9cfd739e085b833bfe7eb0bc90f20e",
  "logo-ichef.png": "7ca4603066a60cc3c6dc7d7bb92a08c1d7046b396e9c10609baeeca88fad7d25",
  "package.json": "7b12f6d86dc3028ca1c663375eb348bf3f4a1520c54bfed1e619aea80720f84b",
  "planning-rh/app.js": "a21eb75c7f758a9e167b8129bd1e72cf6c7770e8acc88a96dc38c35734b22bee",
  "planning-rh/icon-192.png": "fd57be92ec19502024a0b419e8ca2f0e8fd0e976dcb199445a12d7d8f9d1c238",
  "planning-rh/icon-512.png": "2f39c2742c696afaa94986836d604b1e898e75596cb21825eeb4850a55b6f18e",
  "planning-rh/index.html": "e413be414b68d0b047201d3d5ab315842e2dc4f1332a8c1ac65acd75b2dea3e0",
  "planning-rh/manifest.webmanifest": "f0a7f1d13a3245b653be75c8b2f4e0ae0a46357fc98acd480fc21c98e91e2054",
  "planning-rh/sw.js": "3d8e6b8ae724ae5c7b132d7e8e32fae48a0c2acb470d6f7d7f0cc3ba3709b0ef",
  "rh-assets-v264/rh-js-000-000-a90a0465287f.js": "a90a0465287f415e0883eb1b2502be44d96d8ff6a63c757faa3de924b8a88e54",
  "rh-assets-v264/rh-js-001-001-8ac8f21b3c28.js": "8ac8f21b3c285e4c9f6b1779051107ac470c53cc5bef8b73f6357249a84015e8",
  "rh-assets-v264/rh-js-002-002-f12e68067ab2.js": "f12e68067ab215178f1becea96065285f12fa87215355fd5dbb668609d4272c6",
  "rh-assets-v264/rh-js-004-005-8aba199ef937.js": "8aba199ef9372658d3b1f788bec216d2c1627f08d6e71d82fa612e7a0ccbfb7f",
  "rh-assets-v264/rh-js-007-009-253e1b68a8f6.js": "253e1b68a8f6a2ae3c189527305804d814054eaaed3c284a663a3a294a6cd82d",
  "rh-assets-v264/rh-js-010-010-c3a323ae8005.js": "c3a323ae8005d65353f401bef3d4b8af19e90207bffb3bb93938d10bb5aa759a",
  "rh-assets-v264/rh-js-011-025-e94cfa39e99f.js": "e94cfa39e99fc7759ad1b9a1a18d3b2f3648218826af42564b042f764958c814",
  "rh-assets-v264/rh-js-026-028-ea44becf749a.js": "ea44becf749abc504353bcb029ed1b1c8e821180133fd66773c0f85959ae1276",
  "rh-assets-v264/rh-js-029-105-d269a6a0ccb9.js": "d269a6a0ccb9a66d95df9db5e160b7b56824323372b0cd7613f040bb3d536e7a",
  "rh-assets-v264/rh-js-106-107-cc7b08dcefe4.js": "cc7b08dcefe4f52db14e31bd861a0a55559a9157ffbcc6de51a861b6a8430eac",
  "rh-assets-v264/rh-js-108-153-3793a60aef5c.js": "3793a60aef5c40390877d6dcdd7786a5d277143f693a849e1fb965e2e9777169",
  "rh-assets-v264/rh-js-154-154-51d8f3fded68.js": "51d8f3fded68050d74bfc56b4a4bb6468ab40a045a0c543765d446cc7e3d9869",
  "rh-assets-v264/rh-js-155-159-ceb2a5e2a86c.js": "ceb2a5e2a86cc827bc4762757dc26e8cab5d5e1d6cd6550ed027e2adef96257b",
  "rh-assets-v264/rh-js-160-160-17ccb904c42c.js": "17ccb904c42c223a163a234fffac8406f7a1bb81a8fab49c4e30a9828074c6a1",
  "rh-assets-v264/rh-js-161-161-aed655f169b4.js": "aed655f169b41763c66b317b39c3aaf874acb7c946360379fcabb7a85c16a38e",
  "rh-assets-v264/rh-js-162-162-9c1dfdaaebfa.js": "9c1dfdaaebfa7be6a57d6482081ec9bd7372ec0d0bd6be9320108faaf9f77fa3",
  "rh-assets-v264/rh-js-163-163-358a14fc0b73.js": "358a14fc0b73216e3639d72d14e9ba6cc399f7333c83fe2c7496f3fc8c9d9da7",
  "rh-assets-v264/rh-js-164-165-7dd91f0c63b5.js": "7dd91f0c63b5fdeabfc8f959d8bc684778426e5053f143b2c65ffb7bc84bd19f",
  "rh-assets-v264/rh-js-166-166-60a3cf120dcb.js": "60a3cf120dcb7ed7f6412fdf5d08bc0bf2dd81fc2ac58f9fa2f0132cc5555949",
  "rh-assets-v264/rh-js-167-167-755db9b18ed3.js": "755db9b18ed32265559c6739d5160b726db580ef1c74c0f5c7b9b531fb6074aa",
  "rh-assets-v264/rh-js-168-168-ae0e464b9e10.js": "ae0e464b9e1006a33fba2a81fd45b58c36d8e95375429e7d20ced2ec7506c88e",
  "rh-assets-v264/rh-style-01-09-77a9cf169c31.css": "77a9cf169c3109894c7150836288345f3d14ba7303e10ae817c139985e0a0a19",
  "rh-assets-v264/rh-style-10-10-5fe652635192.css": "5fe652635192c407f4d9c59521fe26e739d0c1fb40f03f9b86203615428ecbcd",
  "rh-assets-v264/rh-style-11-14-a15ab2fe1fe8.css": "a15ab2fe1fe862b25090868c9a498230c9ffd7b1c9a1dbd822f1bf81d2d6d969",
  "rh-assets-v264/rh-style-15-15-6003b38cda12.css": "6003b38cda126db4f0baddb1ba6b819c2a63ef7ecb09ef0076676e4caf5bd22a",
  "rh-assets-v264/rh-style-16-16-5a3044bcfcda.css": "5a3044bcfcdab85655549d4f78425cc80c8081db2a9a04639e72307a8fc2cc6d",
  "rh-assets-v264/rh-style-17-17-8fcc6987806b.css": "8fcc6987806b014ffd55950a3669ad0f905634f41589fd07bcb0e55287e0acd3",
  "rh-assets-v264/rh-style-18-18-7766e94cd4bc.css": "7766e94cd4bc4f347e7c57f4b72e4f3dd260043f7612d083588c5e60fa1f8f62",
  "rh-assets-v264/rh-style-19-19-0fc2eef088b4.css": "0fc2eef088b4acebe7d2da83b0246d9ced45c65b13e7c449a6c32fc51b59422e",
  "rh-assets-v264/rh-style-20-20-a9c33eeb4cbc.css": "a9c33eeb4cbcf88b812d572e525f08ab7370a2dd7d044821de6619529b601b64",
  "rh-assets-v264/rh-style-21-22-6d7e9a4560a7.css": "6d7e9a4560a79ce5c0ba2f847edc9e916d75c64b1a44c4bbfe9f0d9e33fcca3a",
  "rh-assets-v264/rh-style-23-23-b81673ec7fe4.css": "b81673ec7fe4cb178511e09bc8707bf306cf3970d06473e1ef2e90329a50b2b5",
  "rh-core.js": "ed7813337ea9a31c957a21a22fc99e3b6b61229819a5f8031eff8de6bf359e75",
  "rh-modules.js": "b6eaeee7174e12001cd97de117b0230335a86eb5ec1f5dae07021f2963521da4",
  "rh-payroll.js": "ee5e3432a5fe5676272899c97d1ad85bd51c66b82943224d873bdd7c0fe2e00b",
  "rh-premium-bridge.js": "1c949578a99275749fc6f5eec2f7eca67dd9ff77d0e064025f1a3499cbdb5402",
  "rh.css": "f75533fcc6fc1d3ea0a3dcfba58da5b3ea3006998d918b94d91d99f2d8ebc612",
  "rh.html": "dc2a2caccefb2ba19b49b1eb9f30dfb5011f13a45d1895705a5b87a4cd10ee2f",
  "server.js": "4fa0903bdba9d2cf31a1958152b2517eb0fe122e0c7f08f35c66edada613166e",
  "staff/installer-staff.html": "19910d6f860cd941559376e84ed82de88b6ea94b966c01ac1b766c51a1b8be8d",
  "staff/manifest-staff.json": "25020d0cdd7a1906f99548c6a9262b012d0d8a7d6776a7a858d0feb2c1cc09a9",
  "staff/portail-staff.html": "7ea562e1138ad7682750eec5e6dcfdd4fcb75400036fd5dfcef164c3626cd836",
  "staff/sw-staff.js": "e2a75cc2dc82a5bbba61e3bf552196ea23e61e0ab06c2a590246d1f94ab25f36",
  "sw-rh.js": "61c74aee5b896fffa7be34d5df18e536825391232af832237428cb5ccc667478"
};
// Legacy file with .js extension contains HTML and is not referenced by RH/Staff.
const EXCLUDED = new Set(["package.json","Planning-RH-Premium.js"]);
const FILES = new Set(Object.keys(HASHES).filter(p => p!=="server.js"&&!EXCLUDED.has(p)));
const sha = bytes => crypto.createHash("sha256").update(bytes).digest("hex");
function must(ok, message) { if (!ok) { const e=new Error(message);e.b9cSafeMessage=message;throw e; } }
function same(a,b) { const aa=Buffer.from(String(a)); const bb=Buffer.from(String(b)); return aa.length===bb.length&&crypto.timingSafeEqual(aa,bb); }
function verifySource(root) {
  for (const [file,expected] of Object.entries(HASHES)) {
    const p=path.join(root,file);
    must(fs.lstatSync(p).isFile(),"Source manquante ou non ordinaire: "+file);
    must(sha(fs.readFileSync(p))===expected,"Source B9C differente: "+file);
  }
}
function replaceOnce(s,from,to,label){
  must(s.split(from).length===2,"Ancre B9C inattendue: "+label);
  return s.replace(from,to);
}
const PROD_URL=/https?:\/\/(?:tableau-system\.onrender\.com|(?:os\.|staff\.|www\.)?ichef\.ch)(?![a-z0-9.-])/gi;
const PROD_HOST=/(['"])(?:tableau-system\.onrender\.com|(?:os\.|staff\.|www\.)?ichef\.ch)\1/gi;
const PROD_SOCKET=/wss?:\/\/(?:tableau-system\.onrender\.com|(?:os\.|staff\.|www\.)?ichef\.ch)(?![a-z0-9.-])/gi;
function rewrite(text) {
  return text.replace(PROD_URL,ORIGIN).replace(PROD_SOCKET,"wss://"+HOST)
    .replace(PROD_HOST,(_,q)=>q+HOST+q)
    .replace(/https:\/\/cdn\.socket\.io\/4\.7\.2\/socket\.io\.min\.js/g,"/socket.io/socket.io.js")
    ;
}
const NETWORK_ONLY_SW = `"use strict";\n// B9C: aucun cache, aucune notification systeme, aucun mode hors ligne.\nself.addEventListener("install", e=>e.waitUntil(self.skipWaiting()));\nself.addEventListener("activate", e=>e.waitUntil(self.clients.claim()));\nself.addEventListener("fetch", e=>{if(new URL(e.request.url).origin===self.location.origin)e.respondWith(fetch(e.request,{cache:"no-store"}));});\n`;
// Only injected into the verified, disposable B9C Staff copy.
// Browser installation requires a genuine click and native confirmation.
function b9cStaffInstallSupport(){
  let pending=null,busy=false,installed=false,accepted=false;
  const get=id=>document.getElementById(id);
  function refresh(){
    const button=get("staffPwaRequiredInstall");
    if(!button)return;
    button.disabled=busy||installed||accepted;
    button.textContent=installed?"APPLICATION B9C INSTALLÉE":accepted?"INSTALLATION ACCEPTÉE":busy?"INSTALLATION…":"INSTALLER iCHEF STAFF B9C";
  }
  function report(text,help=false){
    const box=get("staffPwaInstallActionV227");
    if(box){box.textContent=text;box.hidden=false;}
    const guide=get("staffPwaManualInstructionsV227");
    if(guide)guide.hidden=!help;
  }
  const fallback="Le navigateur ne propose pas encore l’installation directe. Utilisez les indications ci-dessous ou ouvrez la page d’installation B9C dans Chrome ou Edge normal.";
  window.addEventListener("beforeinstallprompt",event=>{
    event.preventDefault();
    if(!installed&&!accepted){pending=event;refresh();}
  });
  window.addEventListener("appinstalled",()=>{
    installed=true;pending=null;
    report("iCHEF Staff B9C est installé. Ouvrez son icône dédiée pour vous connecter.");
    refresh();
  });
  document.addEventListener("DOMContentLoaded",refresh,{once:true});
  window.__b9cInstallStaff=async function(){
    if(busy||installed||accepted)return;
    if(!pending){report(fallback,true);return;}
    const event=pending;pending=null;busy=true;refresh();
    try{
      // Must occur synchronously in the click handler, before any awaited work.
      const result=await event.prompt();
      const choice=result?.outcome?result:await event.userChoice;
      if(installed)return;
      if(choice?.outcome==="accepted"){
        accepted=true;
        report("Installation acceptée. Ouvrez l’icône iCHEF Staff B9C lorsque le navigateur a terminé.");
      }else{
        report("Installation non confirmée. Réessayez si le navigateur le permet, ou utilisez le menu du navigateur.",true);
      }
    }catch(_){
      if(!installed)report(fallback,true);
    }finally{busy=false;refresh();}
  };
}

function transform(rel,bytes) {
  if (!/\.(?:html|js|json|css|webmanifest)$/i.test(rel)) return bytes;
  let s=rewrite(bytes.toString("utf8"));
  if (rel==="server.js") {
    // Exact anchors on the verified original source. Both Express and Engine.IO are gated.
    const newline=s.includes("\r\n")?"\r\n":"\n";
    s=s.replace(/\r\n/g,"\n");
    // B9F.1: fail closed on inconsistent private/RH channels.
    s=replaceOnce(s,"function ichefStaffChatCanAccess(channel, self) {\n    if (!channel || channel.archived === true || !self?.id) return false;\n    if (channel.type === 'ALL') return true;\n    if (channel.type === 'DEPARTMENT') return Boolean(self.deptKey && String(channel.deptKey || '') === self.deptKey);\n    return Array.isArray(channel.participantIds) && channel.participantIds.map(String).includes(String(self.id));\n}","function ichefStaffChatCanAccess(channel, self) {\n    if (!channel || channel.archived === true || !self?.id) return false;\n    const id = String(channel.channelId || '');\n    const members = Array.isArray(channel.participantIds) ? channel.participantIds.map(String) : [];\n    const member = members.includes(String(self.id));\n    if (String(self.id) === '__RH__') return false;\n    if (id.startsWith('rh:')) return channel.type === 'CUSTOM' && !channel.groupKind && members.length === 2 && members.includes('__RH__') && id === 'rh:' + self.id && member;\n    if (members.includes('__RH__')) return false;\n    if (channel.groupKind === 'PRIVATE' || id.startsWith('group:')) return channel.type === 'CUSTOM' && ['PRIVATE','OFFICIAL'].includes(channel.groupKind) && member;\n    if (channel.type === 'DIRECT' || channel.type === 'CUSTOM') return member;\n    if (channel.type === 'ALL') return id === 'all';\n    if (channel.type === 'DEPARTMENT') return Boolean(self.deptKey && String(channel.deptKey || '') === self.deptKey && id === 'dept:' + self.deptKey.toLowerCase());\n    return false;\n}","B9F.1 access 0");
    s=replaceOnce(s,"const rows = await StaffChatChannel.find(query).sort({ lastMessageAt:-1, updatedAt:-1 }).lean();","const rows = (await StaffChatChannel.find(query).sort({ lastMessageAt:-1, updatedAt:-1 }).lean()).filter(row => ichefStaffChatCanAccess(row,self));","B9F.1 access 1");
    s=replaceOnce(s,"channel.type === 'CUSTOM' &&\n        String(channel.channelId || '').startsWith('rh:') &&\n        participants.length === 2 &&\n        participants.includes(ICHEF_RH_CHAT_MEMBER_ID)","channel.type === 'CUSTOM' && !channel.groupKind &&\n        participants.length === 2 && participants.includes(ICHEF_RH_CHAT_MEMBER_ID) &&\n        participants.some(id => id !== ICHEF_RH_CHAT_MEMBER_ID && String(channel.channelId || '') === 'rh:' + id)","B9F.1 access 2");
    s=replaceOnce(s,"const allowed=existing.groupKind==='OFFICIAL'\n            ?manager:String(existing.createdBy)===self.id;","const allowed=existing.groupKind==='OFFICIAL'\n            ?manager:(String(existing.createdBy)===self.id && ichefStaffChatCanAccess(existing,self));","B9F.1 access 3");

    s=replaceOnce(s,"        const self = access.self;\n        const now = new Date();\n        const messageId = ","        const self = access.self;\n        const now = new Date();\n        // B9E.12 — after the regular device, session and channel checks.\n        if (!incomingAttachment && channelId.startsWith('rh:') && req.body?.clientId) {\n            const tenantID=access.tenantID,client=String(req.body.clientId),members=access.channel.participantIds;\n            if(tenantID!=='testenfc'||channelId!=='rh:'+self.id||access.channel.type!=='CUSTOM'||\n               !Array.isArray(members)||members.length!==2||!members.includes(self.id)||!members.includes('__RH__'))\n                return res.status(403).json({success:false,error:'Conversation RH inaccessible.'});\n            if(!/^[a-f0-9]{32}$/.test(client))return res.status(400).json({success:false,error:'Identifiant d’envoi invalide.'});\n            const mid='MSG_RH_'+self.id+'_'+client;\n            const _id=nodeCrypto.createHash('sha256').update(tenantID+'|'+mid).digest('hex').slice(0,24);\n            let saved;\n            try{\n                saved=await StaffChatMessage.create({_id,tenantID,channelId,messageId:mid,senderStaffId:self.id,\n                  senderName:self.name,senderRole:self.role,senderDept:self.dept,text,readBy:[self.id],createdAt:now});\n            }catch(e){\n                if(e.code!==11000)throw e;\n                const prev=await StaffChatMessage.findOne({_id,tenantID,channelId,messageId:mid,senderStaffId:self.id,deletedAt:null}).lean();\n                if(!prev||prev.text!==text)return res.status(409).json({success:false,error:'Envoi déjà utilisé. Consultez le fil.'});\n                return res.json({success:true,message:ichefStaffChatPublicMessage(prev)});\n            }\n            const record=saved.toObject();\n            res.json({success:true,message:ichefStaffChatPublicMessage(record)});\n            setImmediate(async()=>{\n                const tasks=await Promise.allSettled([\n                  StaffChatChannel.updateOne({tenantID,channelId},{$max:{lastMessageAt:now,updatedAt:now}}).maxTimeMS(4000),\n                  ichefStaffChatEmit(access,access.channel,record)\n                ]);\n                if(tasks.some(t=>t.status==='rejected'))console.warn('B9E.12 Chat RH : synchronisation différée');\n            });\n            return;\n        }\n        const messageId = ","B9E.12");
    s=replaceOnce(s,"const server = http.createServer(app);","const server = http.createServer(app);\nconst __b9cStage = require('../b9f6i-staging.cjs').runtime;\nif (!__b9cStage) throw new Error('B9C GUARD REQUIRED');\napp.use(__b9cStage.middleware);","HTTP");
    s=replaceOnce(s,"app.post('/api/rh/timesheet/correct', async (req, res) => {","// B9E1 START\nrequire('../b9f6i-staging.cjs').api.mount({\n app,AppState,access:("+access4.toString()+")(),staffSession:async req=>{if(!ttB9cEnabled(cleanString(req.headers?.['x-ichef-tenant'])))return null;  const a=await ichefLoadActiveStaffSession(req);const id=ttB9cId(a?.claims?.staffId);\n  if(!a?.ok||!ttB9cEnabled(a.tenantID)||!id||id!==ttB9cId(a.staff?.id)||a.claims?.accessChannel!=='STAFF_PWA'||a.claims?.deviceTrusted!==true||!a.claims?.deviceId)return null;\n  const device=await IchefStaffTrustedDevice.findOne({tenantID:a.tenantID,staffId:id,deviceHash:ichefStaffDeviceHash(a.claims.deviceId),revokedAt:null},{_id:1}).lean();\n  const o=a.state?.activeOrders||{};if(!device||!ttB9cPrimary(o,id))return null;\nconst hash3=ichefStaffDeviceHash(a.claims.deviceId);req.pushDevice3={key:hash3,trusted:()=>IchefStaffTrustedDevice.exists({tenantID:'testenfc',staffId:id,deviceHash:hash3,revokedAt:null})};\nreturn id;},authorize:ichefAuthorizePin,seal:scellerOperation,\n notify:async(tenantID,entry)=>{\n  const state=await AppState.findOne({tenantID}).lean();\n  const timesheets=state.activeOrders.RH_TIMESHEET_REAL.data;\n  const updatedAt=entry.timestamp;\n  io.to(tenantID).emit('rhTimesheetUpdated',timesheets);\n  io.to(tenantID).emit('rhHistoryUpdated',{tenantID,entry,updatedAt});\n }\n});\n// B9E1 END\napp.post('/api/rh/timesheet/correct', async (req, res) => {","B9E1");
    const start=s.indexOf("function ichefCorsOriginAllowed(origin) {");
    const end=s.indexOf("const corsOptions = {",start);
    must(start>=0&&end>start,"Ancre CORS introuvable");
    s=s.slice(0,start)+"function ichefCorsOriginAllowed(origin) { return !origin || origin === "+JSON.stringify(ORIGIN)+"; }\n"+s.slice(end);
    s=replaceOnce(s,"const io = new Server(server, {","const io = new Server(server, {\nallowRequest: __b9cStage.allowSocketRequest,","Socket.IO");
    s=replaceOnce(s,"io.engine.on('connection_error',","io.engine.use(__b9cStage.engineMiddleware);\nio.use(__b9cStage.socketTenantMiddleware);\nio.engine.on('connection_error',","Engine.IO");
    s=replaceOnce(s,"skipMiddlewares: true","skipMiddlewares: false","recovery");
    // Prevent any Mongoose DB-name fallback: the URI is built by the runtime.
    s=replaceOnce(s,"await mongoose.connect(\nmongoURI,\n{","await mongoose.connect(\nmongoURI,\n{\ndbName: "+JSON.stringify(DB)+",\ntls: true,","MongoDB");
    s=replaceOnce(s,"app.use(express.urlencoded({ extended: true, limit: ICHEF_HTTP_BODY_LIMIT }));","app.use(express.urlencoded({ extended: true, limit: ICHEF_HTTP_BODY_LIMIT }));\napp.use(__b9cStage.tenantMiddleware);","tenant");
    { const a=s.indexOf("async function ichefStaffCreatePinResetCode("),b=s.indexOf("app.post('/api/staff/pin-reset/request'",a);must(a>0&&b>a,"B9F.1A");let part=s.slice(a,b);
      part=replaceOnce(part,"const mail=\n        ichefStaffResetMailer();","if(tenantID!==\"testenfc\"||staffId!==\"B9C-BRUNO\"||email!==\"bruno.b9c@example.invalid\"||!recoveryBindingV352)return {ok:false,code:\"RECETTE_REFUSEE\"};\n    const mail=__b9cStage.recoveryMailer;","B9F.1A");
      part=replaceOnce(part,"try { const sent=await mail.transporter.sendMail({","try { const transportF=mail(tenantID,staffId,email,resetId,code,expiresAt);\n    const sent=await transportF.transporter.sendMail({","B9F.1A");
      part=replaceOnce(part,"        from:`iCHEF OS <${mail.user}>","        from:`iCHEF OS <${transportF.user}>","B9F.1A");
      s=s.slice(0,a)+part+s.slice(b); }
    { const a=s.indexOf("app.post('/api/staff/pin-reset/code/request'"),b=s.indexOf("app.post('/api/staff/pin-reset/admin/request'",a);must(a>0&&b>a,"B9F.1A");let part=s.slice(a,b);
      part=replaceOnce(part,"if(!ichefStaffResetMailer()){","if(!recovery||staffId!==\"bruno.b9c@example.invalid\"||!__b9cStage.recoveryMailer){","B9F.1A");
      part=replaceOnce(part,"tenantID=cleanString(profile.tenant.tenantID);","tenantID=cleanString(profile.tenant.tenantID);\n        const fixtureF={tenantID:\"testenfc\",staffId:\"B9C-BRUNO\"};\n        if(tenantID!==fixtureF.tenantID||ichefStaffResetCanonicalId(profile)!==fixtureF.staffId||ichefStaffProfileEmail(profile)!==staffId)return generic(priorOrFake());\n        const inviteF=await IchefStaffActivation.findOne({...fixtureF,revokedAt:null}).lean();\n        if(!inviteF?.usedAt||!__b9cStage.fixtureActivation(inviteF,staffId)||!await IchefStaffPasswordV307.exists(fixtureF))\n          return res.status(409).json({success:false,error:\"V\u00e9rifiez le statut de Bruno dans la bo\u00eete de recette.\"});","B9F.1A");
      part=replaceOnce(part,"audit('SMTP_ACCEPTE')","audit('RECETTE_LOCALE_OK')","B9F.1A");
      s=s.slice(0,a)+part+s.slice(b); }
    { const a=s.indexOf("app.post('/api/staff/pin-reset/confirm'"),b=s.indexOf("app.post('/api/staff/pin-reset/complete'",a);must(a>0&&b>a,"B9F.1A");let part=s.slice(a,b);
      part=replaceOnce(part,"const validFilter={","if(!recovery||!passwordRequestedV307)return res.status(403).end();\n        const fixtureF={tenantID:\"testenfc\",staffId:\"B9C-BRUNO\"};\n        const inviteF=await IchefStaffActivation.findOne({...fixtureF,revokedAt:null}).lean();\n        if(!inviteF?.usedAt||!__b9cStage.fixtureActivation(inviteF,\"bruno.b9c@example.invalid\")||!await IchefStaffPasswordV307.exists(fixtureF))return res.status(403).end();\n        const validFilter={...fixtureF,","B9F.1A");
      part=replaceOnce(part,"if(!current||","if(!current||ichefStaffProfileEmail(current)!==\"bruno.b9c@example.invalid\"||ichefStaffResetCanonicalId(current)!==\"B9C-BRUNO\"||","B9F.1A");
      part=replaceOnce(part,"// Le profil doit","__b9cStage.clearReset(challengeId);\n        // Le profil doit","B9F.1A");
      s=s.slice(0,a)+part+s.slice(b); }
    // Preserve the verified identity and OTP checks. Only replace this activation's transport.
    const smartStart=s.indexOf("async function ichefStaffSmartCredentialV351(");
    const smartEnd=s.indexOf("async function ichefStaffResolveUniqueEmailV336(",smartStart);
    must(smartStart>=0&&smartEnd>smartStart,"Ancre identite activation B9C absente");
    let smart=s.slice(smartStart,smartEnd);
    smart=replaceOnce(smart,"    return {ok:true,row,profile};","    if(!__b9cStage.fixtureActivation(row,email))return null;\n    return {ok:true,row,profile};","identite fictive stricte");
    s=s.slice(0,smartStart)+smart+s.slice(smartEnd);
    { const a=s.indexOf("async function ichefStaffAutoInviteV216("),b=s.indexOf("// L'exp\u00e9diteur construit lui-m\u00eame",a);must(a>0&&b>a,"B9F.1B");let part=s.slice(a,b);
      part=replaceOnce(part,"actor=null,smart=false","actor=null,smart=false,phoneF=''","B9F.1B 0");
      part=replaceOnce(part,"if(!ichefStaffActivationEmailConfigured())return {status:'SMTP_NOT_CONFIGURED'};","if(!smart||origin!=='AUTO_PIN'||!phoneF||safeTenant!=='testenfc'||safeStaff!=='B9C-ALICE'||email!=='alice.b9c@example.invalid'||!ichefStaffRequestIsPwa(req))return {status:'UNAVAILABLE'};\n    const whoF={tenantID:safeTenant,staffId:safeStaff};\n    const initialF=await IchefStaffActivation.findOne({...whoF,createdById:'B9C-FIXTURE-V1',revokedAt:null}).lean();\n    if(!initialF?.usedAt||!__b9cStage.fixtureActivation(initialF,email)||!await IchefStaffPasswordV307.exists(whoF))return {status:'UNAVAILABLE'};\n    const bindingF=ichefStaffDeviceHash(phoneF);\n    if(await IchefStaffTrustedDevice.exists({...whoF,deviceHash:bindingF,revokedAt:{$ne:null}}))return {status:'UNAVAILABLE'};","B9F.1B 1");
      part=replaceOnce(part,"const duplicate=await IchefStaffActivation.findOne({","const duplicate=await IchefStaffActivation.findOne({createdById:'B9F1B-DEVICE',activatedDeviceHash:bindingF,","B9F.1B 2");
      part=replaceOnce(part,"if(smart&&await IchefStaffActivation.exists({","if(smart&&await IchefStaffActivation.exists({createdById:'B9F1B-DEVICE',activatedDeviceHash:bindingF,","B9F.1B 3");
      part=replaceOnce(part,"const activationId=nodeCrypto","const activationId='b9f1b-'+nodeCrypto","B9F.1B 4");
      part=replaceOnce(part,"24*3600000","15*60000","B9F.1B 5");
      part=replaceOnce(part,"createdById:actor?.actorId||(origin==='AUTO_RH'?'RH_MANAGER':'PIN_VERIFIED'),","createdById:'B9F1B-DEVICE',activatedDeviceHash:bindingF,","B9F.1B 6");
      s=s.slice(0,a)+part+s.slice(b); }
    { const a=s.indexOf("async function ichefStaffSmartCredentialV351("),b=s.indexOf("async function ichefStaffResolveUniqueEmailV336(",a);must(a>0&&b>a,"B9F.1B");let part=s.slice(a,b);
      part=replaceOnce(part,"row=await IchefStaffActivation.findOne({tenantID:cleanString(profile.tenant.tenantID)","row=await IchefStaffActivation.findOne({$or:[{createdById:'B9C-FIXTURE-V1'},{createdById:'B9F1B-DEVICE',activatedDeviceHash:ichefStaffDeviceHash(deviceId)}],tenantID:cleanString(profile.tenant.tenantID)","B9F.1B 0");
      part=replaceOnce(part,"return {ok:true,row,profile};","if(row.createdById==='B9F1B-DEVICE'&&row.activatedDeviceHash!==ichefStaffDeviceHash(deviceId))return null;\n    return {ok:true,row,profile};","B9F.1B 1");
      s=s.slice(0,a)+part+s.slice(b); }
    { const a=s.indexOf("app.post('/api/staff/activation/complete'"),b=s.indexOf("        await lockedRow.save();",a);must(a>0&&b>a,"B9F.1B");let part=s.slice(a,b);
      part=replaceOnce(part,"const identityMode=smartMode?","const pairingF=credential.row.createdById==='B9F1B-DEVICE';\n        if(pairingF){\n            const whoF={tenantID:'testenfc',staffId:'B9C-ALICE'};\n            const prevF=await IchefStaffPasswordV307.findOne(whoF).select('+salt +hash').lean();\n            if(!smartMode||!passwordRequestedV307||!await ichefStaffPasswordCheckV307(newPasswordV307,prevF)){\n                await IchefStaffActivation.updateOne({_id:credential.row._id,usedAt:null,emailOtpCodeHash:expectedCodeHash},{$inc:{emailOtpFailures:1}});\n                return res.status(401).json({success:false,error:'Saisissez le PIN actuel d’Alice dans les deux champs.'});\n            }\n            if(await IchefStaffTrustedDevice.exists({...whoF,deviceHash:expectedDeviceHash,revokedAt:{$ne:null}}))return res.status(403).end();\n        }\n        const identityMode=smartMode?","B9F.1B 0");
      part=replaceOnce(part,"const pinUpdated=\n            await","const pinUpdated=pairingF ||\n            await","B9F.1B 1");
      part=replaceOnce(part,"if(passwordModeForActivationV307){","if(passwordModeForActivationV307&&!pairingF){","B9F.1B 2");
      s=s.slice(0,a)+part+s.slice(b); }
    s=replaceOnce(s,"origin:'AUTO_PIN',req,smart:req.body?.smartLogin===true","origin:'AUTO_PIN',req,phoneF:deviceId,smart:req.body?.smartLogin===true","mobile login");
    s=replaceOnce(s,"Autorisez cet appareil avec le code de vérification envoyé à votre e-mail RH.","B9F.1C · Touchez Recevoir un code. Ouvrez la boîte B9C, puis saisissez votre PIN actuel deux fois.","mobile notice");
    s=replaceOnce(s,"socket.on('staff-video-signal', async (payload = {}) => {","socket.on('staff-video-signal', async (payload = {}) => {return;","disable legacy signalling");
    s=replaceOnce(s,"async function ichefVideoDeliverPendingV130(socket) {","async function ichefVideoDeliverPendingV130(socket) {return;","disable legacy invites");
    const mailStart=s.indexOf("app.post('/api/staff/activation/email/request'");
    const mailEnd=s.indexOf("app.post('/api/staff/activation/whatsapp/request'",mailStart);
    must(mailStart>=0&&mailEnd>mailStart,"Ancre transport activation B9C absente");
    let mail=s.slice(mailStart,mailEnd);
    mail=replaceOnce(mail,"const mail=ichefStaffResetMailer();","const mail=__b9cStage.activationMailer(credential.row,email);","transport fictif local");
    mail=replaceOnce(mail,"        locked=null;\n        console.info('[iCHEF STAFF ACTIVATION V344] SMTP_ACCEPTE');","        mail.confirm(code,expiresAt);\n        locked=null;\n        console.info('B9C OTP RECETTE ENREGISTRE');","publication apres enregistrement OTP");
    mail=replaceOnce(mail,"console.info('B9C OTP RECETTE ENREGISTRE');\n        if(smart)return generic();","console.info('B9C OTP RECETTE ENREGISTRE');\n        if(smart)return res.json({success:true,smartChallenge:smartTicket,deliveredB9C:true,maskedEmail:ichefStaffMaskEmail(email),expiresAt});","B9F.1C confirmation");
    s=s.slice(0,mailStart)+mail+s.slice(mailEnd);
    s=replaceOnce(s,"        await lockedRow.save();","        await lockedRow.save();\n        __b9cStage.consumeActivationMail(lockedRow,verifiedEmail);","consommation OTP fichier de recette");
    s=replaceOnce(s,"function ichefNotifBackgroundV308(args){","function ichefNotifBackgroundV308(args){\n    require('../b9f6i-staging.cjs').push3.rh(args);","RH alerts");
    s=replaceOnce(s,"if(ichefNotifAllowedV308(auth.tenantID)){","if(auth.tenantID==='testenfc'||ichefNotifAllowedV308(auth.tenantID)){","planning alerts");
    s=replaceOnce(s,"if(ichefNotifAllowedV308(access.tenantID)) {","require('../b9f6i-staging.cjs').push3.chat(access.tenantID,access.channel,String(self.id),/^\\[URGENT\\]/i.test(String(row.text||'')),messageId);\n        if(ichefNotifAllowedV308(access.tenantID)) {","chat alerts");
    s=replaceOnce(s,"  alerts.sort((a,b)=>a.days-b.days);","  if(auth.tenantID==='testenfc')require('../b9f6i-staging.cjs').push3.dlc(staffId,alerts);\n  alerts.sort((a,b)=>a.days-b.days);","DLC alerts");
    s=replaceOnce(s,"app.use(__b9cStage.tenantMiddleware);","app.use(__b9cStage.tenantMiddleware);\nfunction remote5(){\n const tenantID='testenfc';\n const service=require('../b9f6i-staging.cjs').push3;\n app.use('/api/staff',async(req,res,next)=>{\n  try{\n   const claims=ichefVerifySignedSession(ichefBearerToken(req),{tenantID,scope:'STAFF'});\n   if(claims?.accessChannel==='STAFF_PWA'&&await blocked5(claims))\n    return res.status(401).json({success:false,code:'STAFF_SIGNED_OUT',error:'Session fermée sur cet appareil.'});\n   return next();\n  }catch{return res.status(503).json({success:false,error:'Vérification temporairement indisponible.'})}\n });\n app.post('/api/staff/b9f5/disconnect',async(req,res)=>{\n  try{\n   const a=await ichefLoadActiveStaffSession(req);\n   if(!a.ok||a.tenantID!==tenantID||a.claims?.accessChannel!=='STAFF_PWA'||!a.claims.deviceTrusted||\n      !a.claims.deviceId||!['B9C-ALICE','B9C-BRUNO'].includes(a.claims.staffId)||\n      !/^[0-9a-f]{24}$/i.test(String(req.body?.device||'')))return res.sendStatus(403);\n   const id=a.claims.staffId;\n   const row=await IchefStaffTrustedDevice.findOneAndUpdate({_id:String(req.body.device),tenantID,staffId:id,\n    deviceHash:{$ne:ichefStaffDeviceHash(a.claims.deviceId)},revokedAt:null},\n    {$max:{logoutBefore5:Math.floor(Date.now()/1000)}},{new:true}).lean();\n   if(!row)return res.sendStatus(404);\n   await evict5(row);\n   res.json({success:true});\n  }catch{res.status(503).json({success:false,error:'Déconnexion non confirmée.'})}\n });\n async function evict5(row){\n  for(const sock of io.sockets.sockets.values()){\n   const d=sock.data||{};\n   if(d.staffRealtimeTenantID===tenantID&&d.staffRealtimeStaffId===row.staffId&&d.staffRealtimeDeviceId&&\n      ichefStaffDeviceHash(d.staffRealtimeDeviceId)===row.deviceHash)sock.disconnect(true);\n  }\n  await service.drop(row.staffId,row.deviceHash);\n }\n return evict5;\n}\nasync function blocked5(c){\n if(c?.accessChannel!=='STAFF_PWA')return false;\n if(!c.deviceId||!c.deviceTrusted||!Number.isFinite(c.iat))return true;\n const row=await IchefStaffTrustedDevice.findOne({tenantID:c.tenantID,staffId:c.staffId,deviceHash:ichefStaffDeviceHash(c.deviceId),revokedAt:null},{logoutBefore5:1}).lean();\n return !row||c.iat<=Number(row.logoutBefore5||0);\n}\n\nconst evictStaff5=remote5();","B9F.6I");
    s=replaceOnce(s,"const ichefStaffTrustedDeviceSchema = new mongoose.Schema({","const ichefStaffTrustedDeviceSchema = new mongoose.Schema({\n    logoutBefore5:{type:Number,default:0},","B9F.6I");
    s=replaceOnce(s,"const expectedDevice = String(claims.deviceId || '').trim();","if(await blocked5(claims))return {ok:false,error:'Session fermée.'};\nconst expectedDevice = String(claims.deviceId || '').trim();","B9F.6I");
    s=replaceOnce(s,"        row.revokedAt=new Date();\n        row.revokedBy=String(auth.claims.staffId||'');\n        await row.save();","        if(row.deviceHash===ichefStaffDeviceHash(auth.claims.deviceId))return res.sendStatus(403);\n        row.revokedAt=new Date();\n        row.revokedBy=String(auth.claims.staffId||'');\n        await row.save();\n        await evictStaff5(row);","B9F.6I");
    s=replaceOnce(s,"socket.data.staffRealtimeDeviceId = validated.deviceId;","socket.data.staffRealtimeDeviceId = validated.deviceId;\nif(await blocked5(validated.claims))return socket.disconnect(true);","B9F.6I");
    {const a=s.indexOf("function ichefStaffChatCanAccess(channel, self) {"),b=s.indexOf("async function ichefStaffChatLoadChannel",a+1);must(a>0&&b>a,"Bloc de confidentialite 6");s=s.slice(0,a)+"function validChannel6(c){\n if(c?.tenantID!=='testenfc'||c.archived===true||typeof c.channelId!=='string')return false;\n const id=c.channelId,m=c.participantIds||[],staff=['B9C-ALICE','B9C-BRUNO'];\n if(!Array.isArray(m)||new Set(m).size!==m.length)return false;\n if(id.startsWith('rh:'))return c.type==='CUSTOM'&&!c.groupKind&&m.length===2&&m.includes('__RH__')&&staff.some(x=>id==='rh:'+x&&m.includes(x));\n if(m.some(x=>!staff.includes(x)))return false;\n if(c.type==='DIRECT')return !c.groupKind&&m.length===2&&id==='direct:'+nodeCrypto.createHash('sha256').update(c.tenantID+'|'+m.slice().sort().join('|')).digest('hex').slice(0,24);\n if(c.type==='CUSTOM')return /^group:[a-f0-9]{36}$/.test(id)&&['PRIVATE','OFFICIAL'].includes(c.groupKind)&&m.length>=2&&m.includes(c.createdBy);\n if(c.groupKind||m.length)return false;\n if(c.type==='ALL')return id==='all';\n return c.type==='DEPARTMENT'&&!!c.deptKey&&id==='dept:'+String(c.deptKey).toLowerCase();\n}\nfunction ichefStaffChatCanAccess(channel,self){\n if(!['B9C-ALICE','B9C-BRUNO'].includes(self?.id)||!validChannel6(channel))return false;\n if(channel.type==='ALL')return true;\n if(channel.type==='DEPARTMENT')return !!self.deptKey&&channel.deptKey===self.deptKey;\n return channel.participantIds.includes(self.id);\n}\n"+s.slice(b);}
    {const a=s.indexOf("    // La signature + l'appareil sont vérifiés à chaque requête."),b=s.indexOf("    if (!self?.id || !ichefStaffChatCanAccess(channel,self))",a+1);must(a>0&&b>a,"Bloc de confidentialite 6");s=s.slice(0,a)+"    const fullAuth=await ichefLoadActiveStaffChatSession(req);\n    if(!fullAuth.ok)return {...fullAuth,status:fullAuth.status||401};\n    const self=ichefStaffChatSelf(fullAuth);\n"+s.slice(b);}
    s=replaceOnce(s,"    const staffAccess = ichefStaffPortalArray(state?.activeOrders?.STAFF_ACCESS);\n    let staff = staffAccess.find(item =>","    if(auth.tenantID!=='testenfc'||!['B9C-ALICE','B9C-BRUNO'].includes(auth.claims.staffId)||\n       auth.claims.accessChannel!=='STAFF_PWA'||auth.claims.deviceTrusted!==true||!auth.claims.deviceId||\n       !ttB9cPrimary(state?.activeOrders||{},auth.claims.staffId))return {ok:false,status:403,error:'Accès Staff indisponible.'};\n    const staffAccess = ichefStaffPortalArray(state?.activeOrders?.STAFF_ACCESS);\n    let staff = staffAccess.find(item =>","Confidentialite 6");
    {const a=s.indexOf("function ichefRhChatIsChannel(channel) {"),b=s.indexOf("function ichefRhChatStaffId(channel)",a+1);must(a>0&&b>a,"Bloc de confidentialite 6");s=s.slice(0,a)+"function ichefRhChatIsChannel(channel) {\n return validChannel6(channel)&&channel.channelId.startsWith('rh:');\n}\n"+s.slice(b);}
    s=replaceOnce(s,"        if (channel) {\n            channel = await StaffChatChannel.findOneAndUpdate(","        if(channel&&!ichefStaffChatCanAccess(channel,self))return res.status(403).json({success:false,error:'Conversation indisponible.'});\n        if (channel) {\n            channel = await StaffChatChannel.findOneAndUpdate(","Confidentialite 6");
    s=replaceOnce(s,"        if (!channel?.channelId) {\n            throw new Error('CHAT_CHANNEL_CREATE_EMPTY');","        if (!channel?.channelId||!ichefStaffChatCanAccess(channel,self)) {\n            throw new Error('CHAT_CHANNEL_CREATE_EMPTY');","Confidentialite 6");
    s=replaceOnce(s,"        if(!existing)return res.status(404).json({success:false,error:'Groupe introuvable.'});","        if(!validChannel6(existing))return res.status(404).json({success:false,error:'Groupe introuvable.'});","Confidentialite 6");
    s=replaceOnce(s,"            archived:{$ne:true},groupKind:existing.groupKind","            archived:{$ne:true},groupKind:existing.groupKind,createdBy:existing.createdBy,participantIds:existing.participantIds,updatedAt:existing.updatedAt","Confidentialite 6");
    {const a="            'attachments.attachmentId':attachmentId,\n            deletedAt:null";must(s.split(a).length===3,"Liens documents");s=s.split(a).join("            messageId:String(file.metadata?.messageId||''),\n            'attachments.attachmentId':attachmentId,\n            deletedAt:null");}
    s=replaceOnce(s,"        message: ichefStaffChatPublicMessage(message),\n        timestamp: new Date().toISOString()","        syncOnly:true,\n        timestamp: new Date().toISOString()","Confidentialite 6");
    s=replaceOnce(s,"        message:ichefStaffChatPublicMessage(message),\n        timestamp:new Date().toISOString()","        syncOnly:true,\n        timestamp:new Date().toISOString()","Confidentialite 6");
    s=replaceOnce(s,"    // Le collaborateur concerné reçoit le message complet dans sa salle privée.","    // Seul un signal est transmis. Le portail recharge le fil après authentification.","Confidentialite 6");
    s=replaceOnce(s,"    if (channel.type === 'ALL') {\n        const room = ichefStaffRealtimeRoom(auth.tenantID);","    if(!validChannel6(channel)||channel.tenantID!==auth.tenantID)return;\n    if (channel.type === 'ALL') {\n        const room = ichefStaffRealtimeRoom(auth.tenantID);","Confidentialite 6");
    s=replaceOnce(s,"    const packet = ichefRhChatPacket(tenantID,channel,message);","    if(!ichefRhChatIsChannel(channel)||tenantID!==channel.tenantID)return;\n    const packet = ichefRhChatPacket(tenantID,channel,message);","Confidentialite 6");
if(rel==='server.js'){
s=replaceOnce(s,"app.post('/api/staff/chat/message', async (req,res) => {","function packet6B(bytes){\n const n=bytes.subarray(0,24577).indexOf(10);\n if(n<1||n>24576||n===bytes.length-1)throw Error('Fichier incomplet.');\n let meta;try{meta=JSON.parse(bytes.subarray(0,n).toString('utf8'))}catch{throw Error('Fichier illisible.')}\n if(typeof meta?.channelId!=='string'||typeof meta.text!=='string'||typeof meta.mime!=='string'||typeof meta.name!=='string'||meta.size!==bytes.length-n-1)throw Error('Taille de fichier incorrecte.');\n return {channelId:meta.channelId,text:meta.text,attachment:{name:meta.name,mime:meta.mime,size:meta.size},bytes:bytes.subarray(n+1)};\n}\napp.post('/api/staff/chat/message', express.raw({type:'application/octet-stream',limit:12*1024*1024+24577,inflate:false}),async (req,res) => {","Médias 6B");
s=replaceOnce(s,"const incomingAttachment = req.body?.attachment ? ichefStaffChatDecodeAttachment(req.body.attachment) : null;","const incomingAttachment = req.body?.attachment ? ichefStaffChatDecodeAttachment(req.body.attachment,media6B?.bytes) : null;","Médias 6B");
{const i=s.indexOf("    let storedAttachment = null;"),j=s.indexOf("        const incomingAttachment = req.body?.attachment",i+1);must(i>0&&j>i,"Média 6B");s=s.slice(0,i)+"    let storedAttachment = null;\n    try {\n        const media6B=Buffer.isBuffer(req.body)?packet6B(req.body):null;\n        if(media6B)req.body={channelId:media6B.channelId,text:media6B.text,attachment:media6B.attachment};\n        const channelId = String(req.body?.channelId || '').trim().slice(0,160);\n        const text = String(req.body?.text || '').trim().slice(0,3000);\n"+s.slice(j);}
s=replaceOnce(s,"function ichefStaffChatDecodeAttachment(raw = null)","function ichefStaffChatDecodeAttachment(raw = null,bytes6B)","Médias 6B");
s=replaceOnce(s,"    const base64 = String(raw.dataBase64 || '').replace(/^data:[^;]+;base64,/i,'').replace(/\\s+/g,'');","    let buffer=bytes6B; if(!buffer){const base64=String(raw.dataBase64||'').replace(/^data:[^;]+;base64,/i,'').replace(/\\s+/g,'');","Médias 6B");
s=replaceOnce(s,"    let buffer;\n    try { buffer = Buffer.from(base64,'base64'); }","    try { buffer = Buffer.from(base64,'base64'); }","Médias 6B");
s=replaceOnce(s,"    if (!buffer.length || buffer.length > rule.max)","    }\n    if (!buffer.length || buffer.length > rule.max)","Médias 6B");
}
    s=replaceOnce(s,"const ichefStaffTrustedDeviceSchema = new mongoose.Schema({","const ichefStaffTrustedDeviceSchema = new mongoose.Schema({\n    pass6f:{type:mongoose.Schema.Types.Mixed,select:false},","Appareil 6F");
    s=replaceOnce(s,"app.post('/api/staff/security/app-challenge',","(function passkey6F(){\n const origin="+JSON.stringify(ORIGIN)+",rpID=new URL(origin).hostname;\n const pending=new Map(),ttl=120000;\n let web;\n try{\n  web=require(require.resolve('@simplewebauthn/server',{paths:[path.resolve(__dirname,'../.b9f6f'),path.resolve(__dirname,'../.b9f3'),__dirname]}));\n  console.info('[B9F.6I] PASSKEY_READY')\n }catch{console.warn('[B9F.6I] PASSKEY_MODULE_MISSING')}\n app.post('/api/staff/security/passkey',async(req,res)=>{\n  res.setHeader('Cache-Control','no-store');\n  const fail=(error='Cl\u00e9 non v\u00e9rifi\u00e9e. Utilisez votre PIN.',status=403)=>res.status(status).json({success:false,error});\n  try{\n   if(req.headers.origin!==origin||req.headers['x-ichef-pwa']!=='standalone')return fail('Ouvrez l\u2019application iCHEF Staff install\u00e9e.');\n   const {op,staffId,deviceId,requestId,response}=req.body||{},tenantID='testenfc';\n   if(!['B9C-ALICE','B9C-BRUNO'].includes(staffId)||cleanString(req.headers['x-ichef-tenant'])!==tenantID||\n     typeof deviceId!=='string'||deviceId.length<8||deviceId.length>180||deviceId!==req.headers['x-ichef-device']||!['add','login','delete','status'].includes(op))return fail();\n   const match={tenantID,staffId,deviceHash:ichefStaffDeviceHash(deviceId),revokedAt:null};\n   let session='';\n   if(op!=='login'){\n    const a=await ichefLoadActiveStaffChatSession(req);\n    if(!a.ok||a.claims.staffId!==staffId||a.claims.deviceId!==deviceId||await blocked5(a.claims))return fail();\n    session=a.claims.jti;\n    if(op==='add'&&(!session||Date.now()/1000-a.claims.iat>600))return fail('Reconnectez-vous avec votre PIN avant de cr\u00e9er une cl\u00e9.');\n   }\n   const device=await IchefStaffTrustedDevice.findOne(match).select('+pass6f').lean();\n   if(!device)return fail();\n   const ref={...match,_id:device._id,lastVerifiedAt:device.lastVerifiedAt,logoutBefore5:device.logoutBefore5||{$in:[0,null]}};\n   const k=device.pass6f,enabled=!!k&&k.rpID===rpID&&k.stamp===Number(device.lastVerifiedAt);\n   if(op==='status')return res.json({success:true,enabled,ready:!!web});\n   if(op==='delete'){\n    const result=await IchefStaffTrustedDevice.updateOne(ref,{$unset:{pass6f:1}});\n    if(!result.matchedCount)return fail();\n    for(const [key,item] of pending)if(item.device===String(device._id))pending.delete(key);\n    return res.json({success:true,enabled:false})\n   }\n   if(!web)return fail('Cl\u00e9s indisponibles sur ce serveur. Utilisez votre PIN.',503);\n   if(op==='login'&&!enabled)return fail();\n   if(op==='add'&&enabled)return fail('Une cl\u00e9 est d\u00e9j\u00e0 activ\u00e9e sur cet appareil.');\n   const now=Date.now();\n   for(const [key,item] of pending)if(item.until<=now)pending.delete(key);\n   if(!requestId){\n    if(pending.size>=80||Array.from(pending.values()).filter(p=>p.device===String(device._id)&&p.op===op).length>=8)return fail('Attendez deux minutes puis r\u00e9essayez.',429);\n    const user=nodeCrypto.randomBytes(32);\n    const options=op==='add'?await web.generateRegistrationOptions({\n     rpName:'iCHEF Staff · Chablais (test)',rpID,userID:user,userName:staffId,userDisplayName:staffId,attestationType:'none',timeout:90000,\n     authenticatorSelection:{authenticatorAttachment:'platform',residentKey:'preferred',userVerification:'required'}\n    }):await web.generateAuthenticationOptions({rpID,timeout:90000,userVerification:'required',allowCredentials:[{id:k.id,transports:['internal']}]});\n    const id=nodeCrypto.randomUUID();\n    pending.set(id,{device:String(device._id),staffId,session,op,challenge:options.challenge,user:user.toString('base64url'),until:now+ttl,credential:k?.id,stamp:Number(device.lastVerifiedAt),logout:device.logoutBefore5||0});\n    return res.json({success:true,requestId:id,options})\n   }\n   const item=pending.get(requestId);pending.delete(requestId);\n   if(!item||item.until<=Date.now()||item.device!==String(device._id)||item.staffId!==staffId||item.op!==op||item.session!==session||item.credential!==k?.id||item.stamp!==Number(device.lastVerifiedAt)||item.logout!==(device.logoutBefore5||0)||!response||JSON.stringify(response).length>65536)return fail();\n   const base={response,expectedChallenge:item.challenge,expectedOrigin:origin,expectedRPID:rpID,requireUserVerification:true};\n   if(op==='add'){\n    const v=await web.verifyRegistrationResponse(base);\n    if(!v.verified||!v.registrationInfo?.userVerified)return fail();\n    const c=v.registrationInfo.credential;\n    const data={rpID,id:c.id,publicKey:Buffer.from(c.publicKey).toString('base64url'),counter:c.counter,user:item.user,stamp:item.stamp};\n    const saved=await IchefStaffTrustedDevice.updateOne({...ref,'pass6f.id':k?.id||null},{$set:{pass6f:data}});\n    return saved.modifiedCount===1?res.json({success:true,enabled:true}):fail()\n   }\n   if(response.id!==k.id||(response.response?.userHandle&&response.response.userHandle!==k.user))return fail();\n   const v=await web.verifyAuthenticationResponse({...base,credential:{id:k.id,publicKey:Buffer.from(k.publicKey,'base64url'),counter:k.counter}});\n   if(!v.verified||!v.authenticationInfo?.userVerified)return fail();\n   const profile=await ichefStaffFindActiveSecurityProfile(tenantID,staffId);\n   if(!profile||profile.member?.id!==staffId||!ttB9cPrimary(profile.state?.activeOrders||{},staffId)||!ichefStaffTenantEligibleV326(profile.tenant))return fail();\n   const saved=await IchefStaffTrustedDevice.updateOne({...ref,'pass6f.id':k.id,'pass6f.counter':k.counter},{$set:{lastUsedAt:new Date(),'pass6f.counter':v.authenticationInfo.newCounter}});\n   if(saved.matchedCount!==1)return fail();\n   return res.json(ichefStaffBuildLoginPayload({tenantID,member:profile.member,directoryEntry:profile.directoryEntry,deviceId,loginIdentifier:staffId,deviceTrusted:true,identityMode:'PASSKEY'}))\n  }catch{return fail()}\n })\n})();\n"+"app.post('/api/staff/security/app-challenge',","Clé 6F");
    return Buffer.from(s.replace(/\n/g,newline));
  }
  if(rel==='staff/sw-staff.js')return Buffer.from(NETWORK_ONLY_SW+'('+worker3.toString()+')();');
  if (["sw-rh.js" ,"planning-rh/sw.js"].includes(rel)) return Buffer.from(NETWORK_ONLY_SW);
  if (rel==="staff/manifest-staff.json"||rel==="planning-rh/manifest.webmanifest"){
    const m=JSON.parse(s);m.id=rel.startsWith("staff")?"/staff/b9c-staging":"/planning-rh/b9c-staging";m.name=rel.startsWith("staff")?"iCHEF Staff · Chablais (test)":"iCHEF Planning · Chablais (test)";m.short_name="Chablais Test";m.description="Recette privee - donnees fictives";if(rel==="staff/manifest-staff.json")m.start_url="/staff/portail-staff.html?tenantID=testenfc&source=pwa&v=341-b9c3";return Buffer.from(JSON.stringify(m,null,2));
  }
  if (rel==="staff/portail-staff.html"||rel==="staff/installer-staff.html") {
    // The root gate protects the manifest, so fetch it with same-origin session credentials.
    s=replaceOnce(s,'<link rel="manifest" href="/staff/manifest-staff.json?v=341">','<link rel="manifest" href="/staff/manifest-staff.json?v=341-b9c3" crossorigin="use-credentials">',"manifest prive");
  }
  if (rel==="staff/portail-staff.html") {

    const vd='<script id="ichef-staff-video-call-v131-js">',va=s.indexOf(vd),vb=s.indexOf('</script>',va);
    must(va>=0&&vb>va&&s.split(vd).length===2,'B9F.1D interface absente');
    s=s.slice(0,va+vd.length)+'('+staffVisioD.toString()+')();'+s.slice(vb);
    s=replaceOnce(s,"function clearStaffAuth(){","function clearStaffAuth(){window.dispatchEvent(new Event('ichef:logoutD'));","logout D");
    s=replaceOnce(s,'<small>VISIOCONFÉRENCE iCHEF</small>','<small>iCHEF VISIO · B9F.6I</small>',"visio");
    s=replaceOnce(s,'<div class="staff-video-incoming-actions"',"<style>\n#staff-video-call-modal{z-index:2147483646}\n#staff-video-call-modal [hidden]{display:none!important}\n#staff-video-call-modal .staff-video-card{height:min(85dvh,700px)}\n#staff-video-call-modal .staff-video-stage{height:auto;flex:1;min-height:0}\n#staff-video-choices{display:flex;justify-content:center;gap:16px;padding:12px;background:#162126;color:white}\n#staff-video-choices label{display:flex;align-items:center;gap:8px;min-height:44px;font:600 16px system-ui}\n#staff-video-choices input{width:22px;height:22px;accent-color:#d4af37}\n#staff-video-call-modal button{min-height:44px;white-space:normal}\n#staff-video-controls{flex-wrap:wrap;padding:8px;gap:5px}\n#staff-video-controls button{font-size:13px;padding:9px}\n</style>\n<div id=\"staff-video-choices\"><label><input type=\"checkbox\" id=\"staff-video-audio\">Micro</label><label><input type=\"checkbox\" id=\"staff-video-video\">Cam\u00e9ra</label></div>\n<div class=\"staff-video-incoming-actions\"","choices");
    s=replaceOnce(s,'<button type="button" id="staff-video-mute"','<button type="button" id="staff-video-listen" hidden>Activer le son</button><button type="button" id="staff-video-mute"',"listen");

    s=replaceOnce(s,'<div class="staff-activation-kicker">PREMIÈRE ACTIVATION</div>','<div class="staff-activation-kicker">B9F.1C · ACTIVER OU AJOUTER UN APPAREIL</div>',"mobile");
    s=replaceOnce(s,'<label>Nouveau PIN ou mot de passe personnel</label>','<label>Appareil supplémentaire · saisissez votre PIN actuel. Première activation · choisissez un PIN.</label>',"mobile PIN");
    s=replaceOnce(s,'<h1>Activez votre accès Staff</h1>','<h1>Autorisez cet appareil</h1>',"mobile");
    s=replaceOnce(s,"      <p>Votre responsable doit avoir autorisé votre accès dans RH. Indiquez votre établissement et votre identifiant RH (ou votre e-mail RH), puis demandez votre code à 6 chiffres.</p>","      <p>Utilisez votre adresse e-mail RH. Vous pouvez aussi indiquer votre établissement et votre identifiant RH.</p>","email 0");
    s=replaceOnce(s,"      <label>Établissement (obligatoire avec un identifiant RH)</label>\n      <input id=\"staffActivationTenant\" type=\"text\" maxlength=\"80\" autocomplete=\"organization\" placeholder=\"Identifiant établissement\">\n      <label>Identifiant RH ou e-mail du collaborateur</label>\n      <input id=\"staffActivationStaffId\" type=\"text\" maxlength=\"160\" autocomplete=\"username\" placeholder=\"Identifiant RH ou adresse e-mail\">\n","      <label for=\"staffActivationStaffId\">Adresse e-mail ou identifiant RH</label>\n      <input id=\"staffActivationStaffId\" type=\"text\" maxlength=\"160\" inputmode=\"email\" autocapitalize=\"none\" spellcheck=\"false\" autocomplete=\"username\" placeholder=\"Votre adresse e-mail RH\">\n      <div id=\"tenantWrapF\">\n        <label for=\"staffActivationTenant\">Établissement pour la connexion par identifiant RH</label>\n        <input id=\"staffActivationTenant\" type=\"text\" maxlength=\"80\" autocomplete=\"organization\" placeholder=\"Identifiant établissement\">\n      </div>\n","email 1");
    s=replaceOnce(s,"  ICHEF_STAFF_ACTIVATION_CONTEXT={\n    token,\n    tenantID:String(prefill.tenantID||tenant?.value||'').trim().toUpperCase(),","  if(staffId){\n    const lookupF={'B9C-ALICE':'alice.b9c@example.invalid','B9C-BRUNO':'bruno.b9c@example.invalid'};\n    if(Object.hasOwn(lookupF,staffId.value))staffId.value=lookupF[staffId.value];\n    staffId.oninput=()=>{document.getElementById('tenantWrapF').hidden=staffId.value.includes('@')};\n    staffId.oninput();\n  }\n  ICHEF_STAFF_ACTIVATION_CONTEXT={\n    token,\n    tenantID:String(prefill.tenantID||tenant?.value||'').trim().toUpperCase(),","email 2");
    s=replaceOnce(s,"      if(!id||(!credential.tenantID&&!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(id)))throw new Error('Indiquez votre établissement et identifiant RH, ou votre e-mail RH.');","      if(id.includes('@')?!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(id):(!id||!credential.tenantID))throw new Error('Indiquez votre e-mail RH ou votre établissement et votre identifiant RH.');","email 3");
    s=replaceOnce(s,"      document.getElementById('staffActivationPhone').textContent='Si votre accès RH est autorisé, vérifiez votre boîte e-mail.';","      document.getElementById('staffActivationPhone').textContent='Consultez la boîte de recette B9C sur votre ordinateur.';\n      document.getElementById('staffActivationEmailSend').textContent='RENVOYER LE CODE';","email 4");
    s=replaceOnce(s,"      setStaffActivationEmailFeedback('loading','Demande enregistrée. Utilisez le dernier code reçu (10 minutes). Si aucun code ne vous parvient, contactez RH.');","      deliveryF(data);","email 5");
    s=replaceOnce(s,"      setStaffActivationEmailFeedback('loading','Demande enregistrée. Gardez le dernier code reçu ; un nouvel envoi est limité à une fois par minute.');","      deliveryF(data);","email 6");
    s=replaceOnce(s,"function setStaffActivationEmailFeedback(state,message){","function deliveryF(data){\n  if(data.deliveredB9C===true){\n    const date=new Date(data.expiresAt);\n    const time=Number.isFinite(+date)?' Valable jusqu’à '+date.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit',second:'2-digit'})+'.':'';\n    setStaffActivationEmailFeedback('success','✓ Code disponible dans la boîte de test B9C pour '+data.maskedEmail+'.'+time);\n  }else{\n    setStaffActivationEmailFeedback('error','Aucun nouvel envoi confirmé. Vérifiez le dernier code dans la boîte B9C. Si elle est vide, attendez une minute puis réessayez.');\n  }\n}\nfunction setStaffActivationEmailFeedback(state,message){","email 7");
    s=replaceOnce(s,"      `✕ E-MAIL NON ENVOYÉ — ${e?.message||'Envoi e-mail impossible. Veuillez réessayer.'}`);","      'Envoi non confirmé. Vérifiez la boîte B9C avant de réessayer.');","email 8");
    s=replaceOnce(s,"      error.textContent=e.message||'Vérification impossible. Réessayez.';","      error.textContent=e.status?e.message:'Envoi non confirmé. Vérifiez la boîte B9C avant de réessayer.';","email 9");
    s=replaceOnce(s,"if(activationNotice){","if(activationNotice){\n        activationNotice.style.color='#e5c886';","email 10");
    s=replaceOnce(s,"if(verified)verified.hidden=true;\n  if(error)error.textContent='';\n  if(token)ichefSavePendingActivation(token);","if(verified)verified.hidden=true;\n  if(error){error.textContent='';error.style.color=''}\n  if(token)ichefSavePendingActivation(token);","email 11");
    s=replaceOnce(s,"if(button)button.disabled=true;\n\n  try{\n    const credential=activationCredentialPayload();","if(button)button.disabled=true;\n  if(error)error.style.color='';\n\n  try{\n    const credential=activationCredentialPayload();","email 12");
    s=replaceOnce(s,"function statusLabel(status){","function b9cLabel(value){\n const key=String(value||'').trim().toUpperCase().replace(/ /g,'_');\n const labels={TO_VERIFY:'À vérifier',VERIFIED:'Vérifié',VALIDATED:'Validé',LOCKED:'Verrouillé',OPEN:'Ouvert',CLOSED:'Clôturé',PENDING:'En attente',CREATED:'Créée',ACCEPTED:'Acceptée',REFUSED:'Refusée',REJECTED:'Refusée',CANCELLED:'Annulée',UPDATED:'Modifiée',DECISION:'Décision',PUNCH:'Pointage',REQUEST:'Demande',RH_CORRECTION:'Rectification RH',EMAIL_ACTIVATION_VERIFIED:'Activation par e-mail vérifiée',TRUSTED_DEVICE:'Appareil de confiance'};\n return labels[key]||String(value||'').replaceAll('_',' ');\n}\nfunction statusLabel(status){","Staff B9C.1");
    s=replaceOnce(s,"String(hours.monthStatus||'TO_VERIFY').replaceAll('_',' ')","b9cLabel(hours.monthStatus||'TO_VERIFY')","Staff B9C.1");
    s=replaceOnce(s,"String(row.status||'TO_VERIFY').replaceAll('_',' ')","b9cLabel(row.status||'TO_VERIFY')","Staff B9C.1");
    s=replaceOnce(s,"String(sessionStorage.getItem('ichef_staff_identity_mode')||'Session signée').replaceAll('_',' ')","b9cLabel(sessionStorage.getItem('ichef_staff_identity_mode')||'Session signée')","Staff B9C.1");
    s=replaceOnce(s,"safeText(event.action,'Événement')","b9cLabel(safeText(event.action,'Événement'))","Staff B9C.1");
    s=replaceOnce(s,"safeText(event.type,'RH')","b9cLabel(safeText(event.type,'RH'))","Staff B9C.1");
    s=replaceOnce(s,"class=\"staff-punch-type\">${escapeHtml(type)}","class=\"staff-punch-type\">${escapeHtml(b9cLabel(type))}","Staff B9C.1");
    s=replaceOnce(s,"safeText(request.decidedBy,'—')","safeText(String(request.decidedBy||'').trim() || (request.decidedAt?'Responsable non renseigné':'En attente'))","Staff B9C.1");
    s=replaceOnce(s,"safeText(request.startDate)","safeText(request.startDate).replace(/^(\\d{4})-(\\d{2})-(\\d{2})$/,(_,y,m,d)=>[d,m,y].join('/'))","Staff B9C.1");
    s=replaceOnce(s,"safeText(request.endDate)","safeText(request.endDate).replace(/^(\\d{4})-(\\d{2})-(\\d{2})$/,(_,y,m,d)=>[d,m,y].join('/'))","Staff B9C.1");
    s=replaceOnce(s,"const boot=()=>{wireInternalNav();setTimeout(()=>Promise.all([loadTasks(),loadDeliveries()]),350)};\nif(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();\nwindow.addEventListener('pageshow',()=>setTimeout(()=>Promise.all([loadTasks(),loadDeliveries()]),180));\n","// B9C.1 : les routes /api/ops restent hors du périmètre de recette.\nfor(const id of ['staff-ops-task-new','staff-ops-deliveries-refresh']){\n const el=$o(id);if(el){el.disabled=true;el.style.display='none'}\n}\nfor(const [kind,label] of [['tasks','Tâches'],['deliveries','Livraisons']]){\n const root=$o('staff-ops-'+kind+'-preview');\n if(root)root.textContent=label+' hors périmètre du test B9C.';\n}\n","Staff B9C.1");
    s=replaceOnce(s,"function focusStaffSection(id){","// Synchroniser le menu lorsque les deux panneaux voisins sont consultés directement.\nfunction b9cSelectSection(id){\n document.querySelectorAll('.side-nav .nav-item[href^=\"#\"],.bottom-nav .bottom-item[href^=\"#\"]').forEach(link=>{\n  const on=link.getAttribute('href')==='#'+id;\n  link.classList.toggle('active',on);\n  if(on)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');\n });\n}\ndocument.addEventListener('click',event=>{\n const panel=event.target.closest?.('#historique,#documents');\n if(panel)b9cSelectSection(panel.id);\n},true);\nfunction focusStaffSection(id){","Staff B9C.1");
    s=replaceOnce(s,"  document.querySelectorAll('.side-nav .nav-item[href^=\"#\"],.bottom-nav .bottom-item[href^=\"#\"]')\n    .forEach(link => {\n      const active = link.getAttribute('href') === `#${id}` ||\n        (id === 'accueil' && link.getAttribute('href') === '#accueil');\n      link.classList.toggle('active', active);\n    });","  b9cSelectSection(id);","Staff B9C.1");
    s=replaceOnce(s,"          <button class=\"link staff-chat-new\" id=\"staff-chat-group-btn\" type=\"button\" aria-label=\"Créer un groupe\">＋ Groupe</button>\n          <button class=\"link staff-chat-new\" id=\"staff-chat-new-btn\" type=\"button\" aria-label=\"Nouvelle discussion\"><span aria-hidden=\"true\">＋</span><span>Nouvelle discussion</span></button>","","Discussions B9C.2");
    s=replaceOnce(s,"<div class=\"staff-chat-sidebar-top\">","<div class=\"staff-chat-sidebar-top\">\n              <div class=\"b9c-actions\">\n                <button type=\"button\" id=\"staff-chat-new-btn\" title=\"Écrire à un collègue\">＋ Message privé</button>\n                <button type=\"button\" id=\"staff-chat-group-btn\" title=\"Créer un groupe\">＋ Groupe</button>\n              </div>","Discussions B9C.2");
    s=replaceOnce(s,"if(isRh)return 'D/';","if(isRh)return 'RH';","Discussions B9C.2");
    s=replaceOnce(s," ? 'D/' :"," ? 'RH' :","Discussions B9C.2");
    s=replaceOnce(s,"if(ch.groupKind==='OFFICIAL' || isRh || ch.type==='ALL'","if(isRh)return 'RH';\n  if(ch.groupKind==='OFFICIAL' || ch.type==='ALL'","Discussions B9C.2");
    s=replaceOnce(s,"section('GROUPES OFFICIELS / ÉQUIPE','♟',team)","section('Accès confidentiel','',STAFF_CHAT.channels.filter(ch=>staffChatChannelGroup(ch)==='RH')) +\n    section('Équipe et groupes officiels','',team)","Discussions B9C.2");
    s=replaceOnce(s,"section('MES GROUPES','👥',groups)","section('Groupes privés','',groups)","Discussions B9C.2");
    s=replaceOnce(s,"section('MESSAGES PRIVÉS','●',privates)","section('Messages privés','',privates)","Discussions B9C.2");
    s=replaceOnce(s,"const time=staffChatTime(ch.lastAt);","const time=ch.lastAt && new Date(ch.lastAt).getTime()>0 ? staffChatTime(ch.lastAt) : '';","Discussions B9C.2");
    s=replaceOnce(s,"if(metaEl) metaEl.textContent=","const composer=document.getElementById('staff-chat-input');\n  if(composer)composer.placeholder=ch?.type==='ALL'?'Écrire à toute l’équipe…':ch?.type==='CUSTOM' && String(ch.id).startsWith('rh:')?'Écrire à la Direction / RH…':'Écrire à '+(ch?.name||'ce destinataire')+'…';\n  if(metaEl) metaEl.textContent=","Discussions B9C.2");
    s=replaceOnce(s,"el.textContent=label || (mode==='connected'?'TEMPS RÉEL CONNECTÉ':mode==='error'?'MESSAGERIE NON CONNECTÉE':'API CONNECTÉE · SYNCHRO');","el.title=label; el.textContent=mode==='connected'?'En ligne':mode==='error'?'Hors ligne':'Synchronisation…';","Discussions B9C.2");
    s=replaceOnce(s,"btn.hidden=Boolean(q && !hay.includes(q));\n    });","btn.hidden=Boolean(q && !hay.includes(q));\n    });\n    root.querySelectorAll('.staff-chat-channel-group').forEach(g=>{\n      g.hidden=!g.querySelector('[data-chat-channel]:not([hidden])');\n    });\n    let msg=root.querySelector('.b9c-no-match');\n    if(!msg){msg=document.createElement('p');msg.className='b9c-no-match';msg.textContent='Aucune discussion trouvée.';root.appendChild(msg)}\n    msg.hidden=!q||!!root.querySelector('[data-chat-channel]:not([hidden])');","Discussions B9C.2");
    s=replaceOnce(s,"btn.dataset.chatChannel)));","btn.dataset.chatChannel)));\n  const search=document.getElementById('staff-chat-channel-search');\n  if(search?.value)search.dispatchEvent(new Event('input'));","Discussions B9C.2");
    s=replaceOnce(s,"<small>${rows.length} conversation${rows.length>1?'s':''}</small>","","Discussions B9C.2");
    s=replaceOnce(s,"<span class=\"ichef-action-icon\" aria-hidden=\"true\">➤</span><span class=\"ichef-action-label\">Envoyer</span>","➤","Discussions B9C.2");
    s=replaceOnce(s,"\n</body>","<style id=\"b9c-discussions\">\n#messages.staff-chat-card .staff-chat-live::after{content:none!important}\n#messages.staff-chat-card #staff-chat-live{font:600 12px/1.3 system-ui!important;text-transform:none!important;letter-spacing:normal!important}\n#messages.staff-chat-card .staff-chat-subtitle{display:none!important}\n#messages.staff-chat-card .staff-chat-sidebar-top{display:block!important;height:auto!important;flex:0 0 auto!important;padding:10px!important}\n#messages .b9c-actions{display:grid;grid-template-columns:1.35fr 1fr;gap:6px;margin-bottom:10px}\n#messages .b9c-actions :is(#staff-chat-new-btn,#staff-chat-group-btn){display:flex!important;align-items:center!important;justify-content:center!important;min-width:0!important;width:100%!important;min-height:44px!important;height:auto!important;padding:6px 3px!important;color:#f5d390!important;background:#30291d!important;border:1px solid #75603d!important;border-radius:10px!important;white-space:normal!important;letter-spacing:0!important;font:600 13px/1.2 system-ui!important;cursor:pointer}\n#messages .staff-chat-channel-group-head i,#messages #staff-chat-channels [hidden]{display:none!important}\n#messages #staff-chat-channels .staff-chat-channel-group-head>span{font:650 12px/1.4 system-ui!important;letter-spacing:.04em!important;color:#c4cbd0!important}\n#messages .b9c-no-match{padding:15px;color:#ccd3d6}\n#messages #staff-chat-channels .staff-chat-confidential{color:#93d7c2!important}\n#messages #staff-chat-channels button.active{box-shadow:inset 3px 0 #ebbb63!important}\n#messages #staff-chat-form{container-type:inline-size;min-width:0!important;padding:8px!important}\n#messages #staff-chat-form .staff-chat-compose-row{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:4px!important;min-width:0!important;width:100%!important;padding:0!important}\n#messages #staff-chat-form .staff-chat-compose-row>button{position:static!important;transform:none!important;flex:0 0 44px!important;width:44px!important;min-width:44px!important;height:44px!important;margin:0!important;padding:0!important;display:grid!important;place-items:center!important;font-size:19px!important;letter-spacing:0!important}\n#messages #staff-chat-form #staff-chat-input{flex:1 1 0%!important;width:0!important;min-width:0!important;max-width:none!important;margin:0!important;padding:12px 8px!important;font:400 15px/20px system-ui!important;min-height:44px!important}\n#messages #staff-chat-form #staff-chat-send{border-radius:50%!important;background:#f1c36a!important;color:#171510!important}\n#messages #staff-chat-form #staff-chat-video .ichef-action-label{display:none!important}\n#messages #staff-chat-form #staff-chat-video .ichef-action-icon{display:block!important}\n@container (max-width:480px){\n #messages #staff-chat-form .staff-chat-compose-row{flex-wrap:wrap!important}\n #messages #staff-chat-form #staff-chat-input{order:-1!important;flex:1 0 100%!important;width:100%!important}\n #messages #staff-chat-form #staff-chat-send{margin-left:auto!important}\n}\n</style></body>","Discussions B9C.2");
    // The gate cookie must accompany local fetches, while the server strips it before business handlers.
    // same-origin never sends the cookie to external domains; the real Bearer/identity headers stay intact.
    const omitted=(s.match(/credentials:\s*'omit'/g)||[]).length;
    must(omitted===36,"Ancres credentials Staff B9C inattendues");
    s=s.replace(/credentials:\s*'omit'/g,"credentials:'same-origin'");
    s=s.replace(/\r\n/g,"\n");
    s=replaceOnce(s,"window.addEventListener('beforeinstallprompt',event=>event.preventDefault());","("+b9cStaffInstallSupport.toString()+")();","capture installation B9C");
    s=replaceOnce(s,"ALLER À LA PAGE D’INSTALLATION","INSTALLER iCHEF STAFF B9C","bouton installation B9C");
    s=replaceOnce(s,",#staffPwaManualInstructionsV227,#staffPwaInstallActionV227","", "aide installation visible");
    s=replaceOnce(s,"<small>Une PWA s'installe depuis le navigateur : aucun fichier APK n'est téléchargé. Si l'application est déjà installée, ouvrez son icône.</small>",
      '<small>La version B9C est séparée de la production. Aucun APK n’est nécessaire.</small><a style="text-decoration:underline;color:#f0cf8b" href="/staff/installer-staff.html?tenantID=testenfc">Ouvrir la page d’installation B9C</a>',"aide B9C");
    s=replaceOnce(s,"Invitation reçue. Utilisez la page officielle d’installation, puis ouvrez iCHEF Staff depuis son icône pour activer votre compte.","Invitation reçue. Installez iCHEF Staff B9C, puis ouvrez son icône dédiée pour activer votre compte.","invite B9C");
    s=replaceOnce(s,"Ouvrez iCHEF Staff depuis son icône. Si nécessaire, rendez-vous sur la page officielle d’installation.","Installez l’application de test B9C. Si elle est déjà installée, ouvrez son icône dédiée.","notice B9C");
    const n3=s.indexOf('<script id="ichef-staff-notifications-v308-js">'),a3=s.indexOf("  const $=id=>document.getElementById(id), badge=b.querySelector('b');",n3),b3=s.indexOf("</script>",a3);
    must(n3>0&&a3>n3&&b3>a3,'Cloche Staff introuvable');
    s=s.slice(0,a3)+'('+mobile3.toString()+')();})();'+s.slice(b3);
    s=s.replace('sw-staff.js?v=359F','sw-staff.js?v=b9f6i');
    s=replaceOnce(s,"data-revoke-device=\"${d.id}\">RÉVOQUER</button>","data-revoke-device=\"${d.id}\">RÉVOQUER</button><button type=\"button\" data-disconnect5=\"${d.id}\">DÉCONNECTER</button>","B9F.6I");
    s=replaceOnce(s,"document.getElementById('staff-security-devices')?.addEventListener('click',async e=>{","document.getElementById('staff-security-devices')?.addEventListener('click',async e=>{\n const b=e.target.closest('[data-disconnect5]');\n if(!b||b.disabled||!confirm('Fermer la session sur cet autre appareil et arrêter ses alertes ? Il pourra se reconnecter.'))return;\n b.disabled=true;\n try{\n  await staffChatApi('/api/staff/b9f5/disconnect',{method:'POST',body:JSON.stringify({tenantID:'testenfc',device:b.dataset.disconnect5})});\n  b.textContent='Session fermée';\n }catch{b.disabled=false;alert('Déconnexion non confirmée. Actualisez la liste des appareils.')}\n});\ndocument.getElementById('staff-security-devices')?.addEventListener('click',async e=>{","B9F.6I");
    s=replaceOnce(s,"Révoquer cet appareil ? Il devra être revérifié par WhatsApp.","Retirer l’autorisation de cet appareil ? Une nouvelle autorisation pourra nécessiter l’aide du responsable.","B9F.6I");
    s=replaceOnce(s,"      const error=new Error(data?.error||`Erreur chat (${response.status})`);","      if(data?.code==='STAFF_SIGNED_OUT'&&requireStaffSession()&&authHeaders().Authorization===headers.Authorization)logout();\n      const error=new Error(data?.error||`Erreur chat (${response.status})`);","B9F.6I");
    const from="document.getElementById('staffPwaRequiredInstall')?.addEventListener('click',()=>{";
    const end="location.assign(url.href);\n});";
    const start=s.indexOf(from),finish=s.indexOf(end,start);
    must(start>=0&&finish>start&&s.lastIndexOf(from)===start,"Ancre clic installation absente");
    const original=s.slice(start,finish+end.length);
    must(original.includes("new URL('/staff/installer-staff.html',location.href)"),"Ancre clic installation inattendue");
    s=s.slice(0,start)+"document.getElementById('staffPwaRequiredInstall')?.addEventListener('click',()=>window.__b9cInstallStaff());"+s.slice(finish+end.length);
  }
  if(rel==="staff/installer-staff.html"){
    s=replaceOnce(s,'<details class="install-help" id="native-apk-details">','<details class="install-help" id="native-apk-details" style="display:none!important" hidden>',"APK hors banc");
    s=replaceOnce(s,"<title>Installer iCHEF Collaborateur · iCHEF OS</title>","<title>Installer iCHEF Staff · Chablais (test)</title>","titre installation B9C");
  }
  if(rel==="rh.html"){
    // B9E.12 : masquer uniquement le point décoratif de la marque RH.
    s=replaceOnce(s,"</head>",'<style id="b9e4-rh-brand">#rh-v226-brand .brand-main::before{content:none!important;display:none!important}</style></head>',"marque RH");
    const anchor='<button class="btn-nav" onclick="refreshRhStaffFromServer().then(renderRealTimesheets)">ACTUALISER</button>';
    s=replaceOnce(s,anchor,'<button type="button" class="btn-nav" id="openB9E2" style="background:#116957!important;color:white!important">Rectifier les horaires</button>'+anchor,'Heures B9E.12');
    s=s.replace('</body>',()=>'<script>('+editor.toString()+')();</script></body>');
  }
  if (rel==="rh.html"||rel==="staff/portail-staff.html"||rel==="staff/installer-staff.html") {
    // Keep visual workflow, visibly identify staging; never redirect to original production.
    s=s.replace(/<body\b([^>]*)>/i,(_,attrs)=>'<body'+attrs+'><div style="position:fixed;z-index:2147483647;top:0;right:0;background:#f9c74f;color:#151515;padding:3px 8px;font:700 11px system-ui;pointer-events:none">B9C TEST - DONNEES FICTIVES</div>');
  }
  if(rel==="rh-core.js"){
    const crlf=s.includes("\r\n"); s=s.replace(/\r\n/g,"\n");
    s=replaceOnce(s,"    const totals =\n        rows.reduce(\n            (\n                acc,\n                row\n            ) => {\n                acc.planned +=\n                    Number(\n                        row.stats.totalDone ||\n                        0\n                    );\n                acc.worked +=\n                    Number(\n                        row.actual.total ||\n                        0\n                    );\n                acc.balance +=\n                    Number(\n                        row.balance ||\n                        0\n                    );\n                acc.anomalies +=\n                    Number(\n                        row.anomalies ||\n                        0\n                    );\n                if (\n                    String(\n                        row.sheet?.status ||\n                        ''\n                    ).toUpperCase() ===\n                    'VALIDATED'\n                ) {\n                    acc.validated++;\n                }\n                if (\n                    String(\n                        row.sheet?.status ||\n                        ''\n                    ).toUpperCase() ===\n                    'LOCKED'\n                ) {\n                    acc.locked++;\n                }\n                return acc;\n            },\n            {\n                planned: 0,\n                worked: 0,\n                balance: 0,\n                anomalies: 0,\n                validated: 0,\n                locked: 0\n            }\n        );\n","    const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());\n    const current=today.slice(0,7);\n    const elapsed=monthStr<current?daysInMonth:monthStr===current?Number(today.slice(8)):0;\n    const mins=h=>Math.round(Number(h||0)*60);\n    function fmt(n,signed=false){\n        if(n==null)return '—';\n        const sign=n<0?'−':signed&&n>0?'+':'';\n        const m=Math.abs(n);\n        return sign+(m>0&&m<60?m+' min':Math.floor(m/60)+' h '+String(m%60).padStart(2,'0'));\n    }\n    const totals={planned:0,worked:0,gap:0,month:0,now:elapsed?0:null,anomalies:0,validated:0,locked:0};\n    for(const row of rows){\n        const planned=mins(row.stats.totalDone),worked=mins(row.actual.total),goal=mins(row.stats.adjustedTarget);\n        const through=elapsed===daysInMonth?worked:mins(Object.entries(row.actual.byDay||{}).reduce((sum,[d,h])=>sum+(Number(d)>0&&Number(d)<=elapsed?Number(h||0):0),0));\n        row.display={planned,worked,goal,gap:worked-planned,month:worked-goal,now:elapsed?through-Math.round(goal*elapsed/daysInMonth):null};\n        for(const k of ['planned','worked','gap','month','now'])if(row.display[k]!=null)totals[k]+=row.display[k];\n        totals.anomalies+=Number(row.anomalies||0);\n        const state=String(row.sheet?.status||'').toUpperCase();\n        if(state==='VALIDATED')totals.validated++;\n        if(state==='LOCKED')totals.locked++;\n    }\n","B9E.12 rh-core.js 0");
    s=replaceOnce(s,"summary.innerHTML =\n            [\n                [\n                    'Planifié',\n                    `${totals.planned.toFixed(1)} h`\n                ],\n                [\n                    'Effectué',\n                    `${totals.worked.toFixed(1)} h`\n                ],\n                [\n                    'Solde réel',\n                    formatRhSignedHours(\n                        totals.balance\n                    )\n                ],\n                [\n                    'Anomalies',\n                    String(\n                        totals.anomalies\n                    )\n                ],\n                [\n                    'Feuilles validées',\n                    `${totals.validated}/${rows.length}`\n                ],\n                [\n                    'Feuilles clôturées',\n                    `${totals.locked}/${rows.length}`\n                ]\n            ]\n                ","summary.innerHTML = [\n                ['Planifié',fmt(totals.planned)],['Retenu RH',fmt(totals.worked)],\n                ['Écart au planning',fmt(totals.gap,true)],['Solde contrat du mois',fmt(totals.month,true)],\n                ['À ce jour · estimé',fmt(totals.now,true)],['Anomalies',String(totals.anomalies)],\n                ['Feuilles validées',totals.validated+'/'+rows.length],['Feuilles clôturées',totals.locked+'/'+rows.length]\n            ]","B9E.12 rh-core.js 1");
    s=replaceOnce(s,"<td>\n                            ${Number(\n                                row.staff.contract ||\n                                0\n                            ).toFixed(1)} h/sem\n                        </td>\n\n\n                        <td>\n                            ${Number(\n                                row.stats.adjustedTarget ||\n                                0\n                            ).toFixed(1)} h\n                        </td>\n\n\n                        <td>\n                            ${Number(\n                                row.stats.totalDone ||\n                                0\n                            ).toFixed(1)} h\n                        </td>\n\n\n                        <td>\n                            ${Number(\n                                row.actual.total ||\n                                0\n                            ).toFixed(1)} h\n                        </td>\n\n\n                        <td\n                            class=\"${rhBalanceClass(\n                                row.balance\n                            )}\"\n                            style=\"font-weight:900;\"\n                        >\n                            ${formatRhSignedHours(\n                                row.balance\n                            )}\n                        </td>\n\n\n                        ","<td>${fmt(mins(row.staff.contract))}/sem</td>\n                        <td>${fmt(row.display.goal)}</td>\n                        <td>${fmt(row.display.planned)}</td>\n                        <td><strong>${fmt(row.display.worked)}</strong></td>\n                        ${['gap','month','now'].map(k=>`<td style=\"font-weight:800\" class=\"${rhBalanceClass((row.display[k]||0)/60)}\">${fmt(row.display[k],true)}</td>`).join('')}\n                        ","B9E.12 rh-core.js 2");
    s=replaceOnce(s,"'<td colspan=\"9\" style=\"text-align:center;padding:24px;color:var(--text-muted);\">' +\n                    'Aucun collaborateur actif.'","'<td colspan=\"11\" style=\"text-align:center;padding:24px;color:var(--text-muted);\">' +\n                    'Aucun collaborateur actif.'","B9E.12 rh-core.js 3");
    s=replaceOnce(s,"rhDirectionAuthPin = enteredPin;","rhDirectionAuthPin = enteredPin; setTimeout(()=>document.dispatchEvent(new Event(\"ichef:b9e3-ready\")),0);","B9E.12 rh-core.js 4");
    s=replaceOnce(s,"function fullLogout() {\n            loggedInStaffId = null;","function fullLogout() {\n            loggedInStaffId = null; document.dispatchEvent(new Event(\"ichef:b9e3-exit\"));","B9E.12 rh-core.js 5");
    if(crlf)s=s.replace(/\n/g,"\r\n");
  }
  if(rel==="rh.html"){
    const crlf=s.includes("\r\n"); s=s.replace(/\r\n/g,"\n");
    s=replaceOnce(s,"<th>EFFECTUÉ</th>\n<th>SOLDE RÉEL</th>","<th>RETENU RH</th>\n<th>ÉCART AU PLANNING</th>\n<th>SOLDE DU MOIS</th>\n<th>À CE JOUR*</th>","B9E.12 rh.html 0");
    s=replaceOnce(s,"<div id=\"real-timesheet-summary\" class=\"rh-detail-grid\"></div>","<div id=\"real-timesheet-summary\" class=\"rh-detail-grid\"></div>\n<style>\n#timesheets-interface #real-timesheet-summary{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important}\n#real-timesheet-summary .rh-detail-stat{padding:9px 12px!important;font-variant-numeric:tabular-nums}\n#real-timesheet-summary .rh-detail-stat:nth-child(3){background:#e3f5ef!important;color:#105e52!important}\n#real-timesheet-summary .val{font-size:1.1rem!important}\n#timesheets-interface .data-table:is(:has(#real-timesheet-body)) :is(td,th){padding:9px 7px!important;font-variant-numeric:tabular-nums}\n#real-timesheet-body td:nth-child(-n+8){white-space:nowrap}\n#timesheets-interface>.header{padding:26px 18px 8px!important}\n#timesheets-interface>.header .btn-nav{font-size:12px!important;padding:8px!important}\n@media(max-width:740px){#timesheets-interface #real-timesheet-summary{grid-template-columns:repeat(2,minmax(0,1fr))!important}}\n</style>\n<div style=\"font-size:13px;line-height:1.45;color:inherit\"><b>Écart au planning</b> = retenu RH − planifié. <b>Solde du mois</b> = retenu RH − objectif contractuel ajusté du mois entier.<br>\n<b>* À ce jour</b> = heures retenues jusqu’à aujourd’hui inclus − objectif ajusté au prorata des jours calendaires écoulés (heure de Paris). Estimation indicative, sans incidence sur la paie. Pour un mois futur, la valeur reste vide.</div>","B9E.12 rh.html 1");
    s=replaceOnce(s,"    document.addEventListener('ichef:premium:rh-synced',()=>void load(true));","    document.addEventListener('ichef:premium:rh-synced',()=>void load(true));\n    document.addEventListener('ichef:b9e3-ready',()=>void load(true));\n    document.addEventListener('ichef:b9e3-exit',()=>{\n      ++requestSerial;lastSignature='';lastResult=null;lastAt=0;rerun=false;\n      try{sessionStorage.removeItem(AUTH)}catch(_){}\n      if(host)message('Connexion Direction/RH requise.');\n    });","B9E.12 rh.html 2");
    s=replaceOnce(s,"    let a=auth();\n    if(!a){","    if(typeof getRhDirectionAuthPin!=='function'||!getRhDirectionAuthPin()){\n      message('En attente de la connexion Direction/RH.');return;\n    }\n    const generation=requestSerial;\n    let a=auth();\n    if(!a){","B9E.12 rh.html 3");
    s=replaceOnce(s,"        await connector.refresh();","        await connector.refresh();\n        if(generation!==requestSerial||!getRhDirectionAuthPin())return;","B9E.12 rh.html 4");
    s=replaceOnce(s,"          if(!response.ok||data.success===false)throw new Error(data.error||'HTTP '+response.status);","          if(response.status===401&&auth()?.token===a.token){\n            try{sessionStorage.removeItem(AUTH)}catch(_){}\n            throw Error('Session expirée. Cliquez sur ↻ pour renouveler l’accès.');\n          }\n          if(!response.ok||data.success===false)throw new Error(data.error||'HTTP '+response.status);","B9E.12 rh.html 5");
    s=replaceOnce(s,"rh-core.js?v=320","rh-core.js?v=320b9e3","B9E.12 rh.html 6");
    s=replaceOnce(s,"rh-modules.js?v=340","rh-modules.js?v=340b9e3","B9E.12 rh.html 7");
    if(crlf)s=s.replace(/\n/g,"\r\n");
  }
  if(rel==="rh-modules.js"){
    const crlf=s.includes("\r\n"); s=s.replace(/\r\n/g,"\n");
    s=replaceOnce(s,"rhDirectionAuthPin = pin;","rhDirectionAuthPin = pin; setTimeout(()=>document.dispatchEvent(new Event(\"ichef:b9e3-ready\")),0);","B9E.12 rh-modules.js 0");
    if(crlf)s=s.replace(/\n/g,"\r\n");
  }
  if(rel==='rh.html'||rel==='staff/portail-staff.html'){
   const staff=rel!=='rh.html';
   if(staff){
    s=replaceOnce(s,"function staffChatUpdateBadges(){","function isRH11(id){\n return !!id&&id==='rh:'+readProfile()?.id&&STAFF_CHAT.channels.some(c=>c.id===id&&c.type==='CUSTOM');\n}\nfunction reading11(){\n const box=document.getElementById('staff-chat-messages'),r=box?.getBoundingClientRect();\n if(document.hidden||!r?.width||!r.height||document.querySelector('dialog[open]'))return false;\n const top=Math.max(0,r.top),bottom=Math.min(innerHeight,r.bottom);\n return bottom-top>=Math.min(60,r.height)&&box.contains(document.elementFromPoint(r.left+r.width/2,(top+bottom)/2));\n}\nfunction staffChatUpdateBadges(){","Chat B9E.12");
    s=replaceOnce(s,"if(channelId && channelId===String(STAFF_CHAT.currentChannelId||'') && incoming){","if(channelId && channelId===String(STAFF_CHAT.currentChannelId||'') && incoming && (!channelId.startsWith('rh:')||reading11())){","Chat B9E.12");
    s=replaceOnce(s,"refreshStaffChatChannels({openFirst:true});","refreshStaffChatChannels({openFirst:false});","Chat B9E.12");
    s=replaceOnce(s,"  STAFF_CHAT.currentChannelId=id;","  if(STAFF_CHAT.currentChannelId&&STAFF_CHAT.currentChannelId!==id&&(id.startsWith('rh:')||STAFF_CHAT.currentChannelId.startsWith('rh:'))&&\n    (document.getElementById('staff-chat-input')?.value.trim()||STAFF_CHAT.pendingAttachment||document.getElementById('staff-chat-send')?.disabled)){\n   staffChatNotice('Terminez ou retirez votre brouillon avant de changer de conversation.','error');return false;\n  }\n  STAFF_CHAT.currentChannelId=id;\n  window.topicUI11?.(id);","Chat B9E.12");
    s=replaceOnce(s,"    staffChatApi(\n      '/api/staff/chat/read',","    if(id.startsWith('rh:')&&!reading11())return true;\n    staffChatApi(\n      '/api/staff/chat/read',","Chat B9E.12");
    s=replaceOnce(s,"  const text=prefix+rawText;","  if(button?.disabled)return;\n  if(channelId.startsWith('rh:')&&!isRH11(channelId))return staffChatNotice('Conversation RH indisponible.','error');\n  const text=prefix+(window.tag11?.(channelId)||'')+rawText;\n  if(text.length>3000)return staffChatNotice('Raccourcissez le message, sujet compris (3 000 caract\u00e8res).','error');","Chat B9E.12");
    s=replaceOnce(s,"    if(input)input.value=''; clearStaffChatAttachment();","    if(STAFF_CHAT.currentChannelId!==channelId)return;\n    if(input&&input.value.trim()===rawText){input.value='';window.topicUI11?.(channelId,'')}\n    clearStaffChatAttachment();","Chat B9E.12");
       s=replaceOnce(s,"function renderStaffChatMessages(){","let sending12=null;\nfunction pending12(root){\n const job=sending12;\n if(!job||job.channelId!==STAFF_CHAT.currentChannelId||job.sid!==staffChatSelfId())return;\n if(STAFF_CHAT.messages.some(m=>m.id===job.mid)){sending12=null;return}\n root.querySelector('.staff-chat-first-message')?.remove();\n const row=document.createElement('div');row.className='staff-chat-message mine';row.id='pending12';\n const bubble=document.createElement('div');bubble.className='staff-chat-bubble';\n const body=document.createElement('div');body.className='staff-chat-message-text';body.textContent=job.text;\n const status=document.createElement('div');status.setAttribute('role','status');status.textContent=job.status;\n status.style.cssText='font-size:13px;margin-top:6px;font-weight:700';\n bubble.append(body,status);row.append(bubble);root.append(row);root.scrollTop=root.scrollHeight;\n}\nasync function send12(channelId,text,input,button,rawText){\n const sid=staffChatSelfId(), tag=window.tag11?.(channelId),user=authHeaders().Authorization;\n const current=()=>STAFF_CHAT.currentChannelId===channelId&&staffChatSelfId()===sid&&authHeaders().Authorization===user;\n const clientId=sending12?.text===text&&sending12.channelId===channelId&&sending12.sid===sid?sending12.clientId:\n   Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');\n const job=sending12={text,clientId,sid,channelId,mid:'MSG_RH_'+sid+'_'+clientId,status:'Envoi en cours…'};\n const confirmed=m=>m&&m.id===job.mid&&m.channelId===channelId&&m.senderStaffId===sid&&!m.deleted;\n const choice=document.getElementById('rh-topic11')?.shadowRoot.querySelector('select');\n button.disabled=true;button.textContent='…';input.readOnly=true;if(choice)choice.disabled=true;\n try{\n  renderStaffChatMessages();\n  let msg;\n  try{\n   const data=await staffChatApi('/api/staff/chat/message',{method:'POST',body:JSON.stringify({channelId,text,clientId}),timeoutMs:12000});\n   msg=data.message;if(!confirmed(msg))throw Error('Confirmation manquante');\n  }catch(e){\n   if(!current())return;\n   if(e.status>=400&&e.status<500)throw e;\n   job.status='Vérification de l’enregistrement…';renderStaffChatMessages();\n   const d=await staffChatApi('/api/staff/chat/messages?channelId='+encodeURIComponent(channelId)+'&limit=80',{timeoutMs:5000});\n   msg=d.messages?.find(confirmed);if(!msg)throw e;\n  }\n  if(!current())return;\n  if(!STAFF_CHAT.messages.some(confirmed))STAFF_CHAT.messages.push(msg);\n  sending12=null;\n  if(input.value.trim()===rawText&&window.tag11?.(channelId)===tag){input.value='';window.topicUI11?.(channelId,'')}\n  STAFF_CHAT.pendingPriority='';staffConnectUpdatePriorityChip();\n  renderStaffChatMessages();void refreshStaffChatChannels();\n }catch(e){\n  if(!current())return;\n  if(STAFF_CHAT.messages.some(confirmed)){sending12=null;if(input.value.trim()===rawText)input.value=''}\n  else job.status=e.status===401||e.status===403?'Accès refusé. Vérifiez la session Staff.':\n   e.status===429?'Trop de demandes. Réessayez plus tard.':\n   'Envoi non confirmé'+(e.status?' (HTTP '+e.status+')':'')+' · Brouillon conservé. Cliquez sur la flèche pour réessayer.';\n  renderStaffChatMessages();\n }finally{\n  button.disabled=false;button.textContent='➤';input.readOnly=false;if(choice)choice.disabled=false;\n }\n}\nfunction renderStaffChatMessages(){","B9E.12");
    s=replaceOnce(s,"Commencez la conversation.</span></div>';","Commencez la conversation.</span></div>';pending12(root);","B9E.12");
    s=replaceOnce(s,"  root.innerHTML=rows.join('');\n  hydrateStaffChatAttachments","  root.innerHTML=rows.join('');pending12(root);\n  hydrateStaffChatAttachments","B9E.12");
    s=replaceOnce(s,"  if(button){button.disabled=true;button.textContent='…';} if(attachButton)attachButton.disabled=true;","  if(!file&&isRH11(channelId))return send12(channelId,text,input,button,rawText);\n  if(button){button.disabled=true;button.textContent='…';} if(attachButton)attachButton.disabled=true;","B9E.12");
   }
   const end=s.lastIndexOf('</body>');
   must(end>0,'Fin de page B9E.12 absente');
   const contrast=staff?'':`<style>
   #rh-staff-history-v138#rh-staff-history-v138 .v138-panel :is(.v138-title,.v138-retention,.v138-content,.v138-event,.v138-empty),
   #rh-staff-history-v138#rh-staff-history-v138 .v138-panel :is(.v138-title,.v138-content,.v138-event) :not(button,input){
    color:#f1f6fa!important;-webkit-text-fill-color:currentColor!important;background-color:#112129!important;opacity:1!important
   }
   #rh-staff-history-v138#rh-staff-history-v138 .v138-tabs button.active{background:#116954!important;color:white!important;-webkit-text-fill-color:white!important}
   </style>`;
   s=s.slice(0,end)+contrast+'<script>('+inbox6.toString()+')('+staff+');</script>'+s.slice(end);
  }
  if(rel==='staff/portail-staff.html'){
    {const a=s.indexOf("  socket.on('staff-chat-message',packet=>{"),b=s.indexOf("  socket.on('ichef-auth-error',",a+1);must(a>0&&b>a,"Bloc de confidentialite 6");s=s.slice(0,a)+"  let revision6=0;\n  async function refreshVisible6(packet={tenantID,channelId:STAFF_CHAT.currentChannelId}){\n    if(String(packet?.tenantID||'').toLowerCase()!==String(tenantID).toLowerCase()||!requireStaffSession())return;\n    const channelId=STAFF_CHAT.currentChannelId,token=authHeaders().Authorization;\n    void refreshStaffChatChannels();\n    if(!channelId||packet.channelId!==channelId||document.hidden)return;\n    const rev=++revision6;\n    const current=()=>rev===revision6&&requireStaffSession()&&channelId===STAFF_CHAT.currentChannelId&&authHeaders().Authorization===token;\n    const before=STAFF_CHAT.messages.map(x=>x.id).join(',');\n    try{\n      const d=await staffChatApi('/api/staff/chat/messages?channelId='+encodeURIComponent(channelId)+'&limit=80');\n      if(!current()||!Array.isArray(d.messages)||d.channel?.id!==channelId)return;\n      const ids=new Set(d.messages.map(x=>x.id));\n      if(before!==STAFF_CHAT.messages.map(x=>x.id).join(',')&&STAFF_CHAT.messages.some(x=>!ids.has(x.id)))return;\n      const box=document.getElementById('staff-chat-messages');\n      const y=box.scrollTop,end=box.scrollHeight-y-box.clientHeight<60;\n      STAFF_CHAT.messages=d.messages;renderStaffChatMessages();\n      if(!end)box.scrollTop=y;\n      if(reading11()&&current()){\n       await staffChatApi('/api/staff/chat/read',{method:'POST',body:JSON.stringify({channelId})});\n       if(current())void refreshStaffChatChannels();\n      }\n    }catch(e){\n     if(current()&&[401,403,404].includes(e.status))clearThread6();\n    }\n  }\n  socket.on('staff-chat-message',refreshVisible6);\n  document.addEventListener('visibilitychange',()=>{\n    if(!document.hidden&&STAFF_SYNC.socket===socket&&requireStaffSession()&&STAFF_CHAT.currentChannelId)void refreshVisible6();\n  });\n"+s.slice(b);}
    s=replaceOnce(s,"async function refreshStaffChatChannels({openFirst=false}={}){","function clearThread6(){\n STAFF_CHAT.messages=[];STAFF_CHAT.currentChannelId='';\n document.getElementById('staff-chat-messages')?.replaceChildren();\n const thread=document.getElementById('staff-chat-thread');if(thread)thread.hidden=true;\n const empty=document.getElementById('staff-chat-empty');if(empty)empty.hidden=false;\n const entry=document.getElementById('staff-chat-input');if(entry)entry.value='';\n STAFF_CHAT.pendingAttachment=null;STAFF_CHAT.pendingPriority='';\n window.staffVideoUpdateCallButton?.();\n}\nwindow.addEventListener('ichef:logoutD',()=>{clearThread6();STAFF_CHAT.channels=[];document.getElementById('staff-chat-channels')?.replaceChildren()});\nasync function refreshStaffChatChannels({openFirst=false}={}){","Confidentialite 6");
    s=replaceOnce(s,"    const data=await staffChatApi('/api/staff/chat/channels');\n    STAFF_CHAT.channels=Array.isArray(data.channels)?data.channels:[];","    const owner6=authHeaders().Authorization,initialChannel6=STAFF_CHAT.currentChannelId;\n    const data=await staffChatApi('/api/staff/chat/channels');\n    if(!requireStaffSession()||authHeaders().Authorization!==owner6)return;\n    STAFF_CHAT.channels=Array.isArray(data.channels)?data.channels:[];\n    if(initialChannel6===STAFF_CHAT.currentChannelId&&STAFF_CHAT.currentChannelId&&!STAFF_CHAT.channels.some(c=>c.id===STAFF_CHAT.currentChannelId))clearThread6();","Confidentialite 6");
    s=replaceOnce(s,"async function openStaffChatChannel(channelId){","async function openStaffChatChannel(channelId){ const token6=authHeaders().Authorization;","Confidentialite 6");
    s=replaceOnce(s,"if(STAFF_CHAT.currentChannelId!==id) return true;","if(STAFF_CHAT.currentChannelId!==id||authHeaders().Authorization!==token6||!requireStaffSession()) return true;","Confidentialite 6");
    s=replaceOnce(s,"Activer les notifications du téléphone","Activer sur cet appareil","Confidentialite 6");
  }
  if(rel==='staff/portail-staff.html'){
   s=s.replace('<title>iCHEF OS — Mon espace collaborateur</title>','<title>iCHEF Staff · Chablais (test)</title>')
      .replace('CONNEXION PERSONNELLE COLLABORATEUR · V359F','CHABLAIS · CONNEXION PERSONNELLE')
      .replace('id="staffLoginTenant" type="text"','id="staffLoginTenant" value="testenfc" type="text"');
  }
  if(rel==='staff/portail-staff.html')s=s.replace(/<\/body>(?=\s*<\/html>\s*$)/i,()=>"<style id=\"chat-mobile-6a\">@media(max-width:767px){\n#messages.chat-open #staff-chat-thread{grid-template-rows:auto minmax(0,1fr) auto!important;overflow:visible!important}\n#messages #staff-chat-thread .staff-chat-thread-head{display:flex!important;gap:4px!important;padding:calc(24px + env(safe-area-inset-top,0px)) 8px 7px!important;height:auto!important;min-height:0!important;overflow:visible!important;align-items:center!important}\n#messages #staff-chat-thread .staff-chat-thread-head>button:not([hidden]){position:static!important;flex:0 0 44px!important;width:44px!important;min-width:44px!important;height:44px!important;padding:0!important;order:0!important}\n#messages #staff-chat-thread #staff-chat-head-avatar{display:none!important}\n#messages #staff-chat-thread .staff-chat-thread-title{flex:1 1 auto!important;min-width:0!important;order:0!important;width:auto!important;max-width:none!important}\n#messages #staff-chat-thread #staff-chat-title{font:700 16px/1.26 system-ui!important;color:#fff!important;white-space:normal!important;overflow-wrap:anywhere;display:-webkit-box!important;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden!important}\n#messages #staff-chat-thread #staff-chat-meta{font:400 12px/1.4 system-ui!important;color:#becbd3!important}\n#messages #staff-chat-thread #staff-chat-group-manage-btn:not([hidden]){flex-basis:73px!important;font:600 12px/1.15 system-ui!important;white-space:normal!important}\n#messages #staff-chat-messages{padding:12px 10px!important;display:flex!important;flex-direction:column!important;gap:9px!important;overflow:auto!important}\n#messages #staff-chat-messages>*{flex-shrink:0!important}\n#messages #staff-chat-messages .staff-chat-message{display:flex!important;flex-flow:row nowrap!important;width:fit-content!important;max-width:95%!important;gap:7px!important;margin:0!important;align-items:flex-end!important;align-self:flex-start!important}\n#messages #staff-chat-messages .staff-chat-message.mine{align-self:flex-end!important}\n#messages #staff-chat-messages .staff-chat-message-avatar{width:30px!important;height:30px!important;flex:none!important}\n#messages #staff-chat-messages .staff-chat-bubble{display:flex!important;flex-wrap:wrap!important;gap:4px 12px!important;align-items:flex-end!important;white-space:normal!important;height:auto!important;min-height:0!important;padding:9px 12px!important;min-width:0!important;max-width:100%!important}\n#messages #staff-chat-messages .staff-chat-message-text{font:400 16px/1.4 system-ui!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;max-width:100%!important;min-width:0!important}\n#messages #staff-chat-messages .staff-chat-message-time{position:static!important;white-space:nowrap!important;margin:0 0 1px auto!important;font:500 11px/1.45 system-ui!important;color:#c7d4da!important}\n#messages #staff-chat-messages .mine .staff-chat-message-time{color:#ffebbe!important}\n#messages #staff-chat-messages :is(.staff-chat-attachments,.staff-chat-attachment-media,audio,video,img){max-width:100%!important;min-width:0!important}\n#messages #staff-chat-thread #staff-chat-form{position:relative!important;overflow:visible!important;contain:none!important;container-type:normal!important;z-index:6!important;padding:8px 8px calc(8px + env(safe-area-inset-bottom,0px))!important}\n#messages #staff-chat-form .staff-chat-compose-row{flex-wrap:wrap!important;overflow:visible!important;gap:6px!important}\n#messages #staff-chat-form #staff-chat-input{order:-1!important;flex:1 0 100%!important;width:100%!important;font-size:16px!important;padding:11px 14px!important;color:white!important}\n#messages #staff-chat-form #staff-chat-send{margin-left:auto!important}\n#messages #staff-chat-form :is(#staff-chat-quick-menu,#staff-chat-emoji-menu):not([hidden]){position:absolute!important;inset:auto auto calc(100% + 4px) 8px!important;width:min(310px,calc(100% - 16px))!important;max-height:min(65dvh,calc(100dvh - 206px))!important;overflow-y:auto!important;overscroll-behavior:contain;background:#142028!important;border:1px solid #38454e!important;z-index:10!important}\n#messages #staff-chat-form #staff-chat-quick-menu{gap:2px!important;padding:6px!important}\n#messages #staff-chat-form #staff-chat-quick-menu .staff-connect-menu-separator{margin:2px 6px!important}\n#messages #staff-chat-form #staff-chat-quick-menu button{font:600 14px/1.3 system-ui!important;min-height:44px!important}\n}\n</style></body>");
if(rel==='staff/portail-staff.html'){
{const i=s.indexOf("let STAFF_CHAT_RECORDER_STREAM=null;"),j=s.indexOf("function staffConnectUpdatePriorityChip()",i+1);must(i>0&&j>i,"Média 6B");s=s.slice(0,i)+"let mediaDialog6=null;\nfunction mediaStatus6(text,bad=false){\n const form=document.getElementById('staff-chat-form');\n if(!form)return;\n let out=document.getElementById('media-status6');\n if(!out){out=document.createElement('div');out.id='media-status6';out.role='status';out.style.cssText='grid-column:1/-1;width:100%;font:600 14px/1.4 system-ui;padding:6px 8px;overflow-wrap:anywhere';form.prepend(out)}\n out.hidden=!text;out.style.color=bad?'#ffa8a0':'#90ebcd';out.textContent=text;\n}\nfunction mediaWindow6(title){\n mediaDialog6?.remove6();\n const d=document.createElement('dialog');d.setAttribute('aria-label',title);\n d.style.cssText='position:fixed;inset:0;margin:auto;background:#10191e;color:white;padding:16px;border:1px solid #685738;border-radius:20px;width:min(92vw,520px);max-height:90dvh;overflow:auto;box-sizing:border-box;font:16px/1.5 system-ui';\n const wrap=document.createElement('div');wrap.style.cssText='display:grid;gap:14px;grid-template-columns:minmax(0,1fr)';d.append(wrap);\n const head=document.createElement('div');head.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:10px';wrap.append(head);\n const h=document.createElement('strong');h.textContent=title;head.append(h);\n const button=(parent,text,fn,gold=false)=>{\n  const el=document.createElement('button');el.type='button';el.textContent=text;el.onclick=fn;\n  el.style.cssText='min-height:44px;padding:10px 15px;font:650 15px system-ui;cursor:pointer;border:1px solid #52626a;border-radius:12px;background:'+(gold?'#f5c76c;color:#151718':'#1c2a33;color:white');parent.append(el);return el;\n };\n function remove6(){if(mediaDialog6!==api)return;mediaDialog6=null;api.cleanup?.();d.close();d.remove()}\n const api={d,wrap,button,remove6};mediaDialog6=api;\n button(head,'Fermer',remove6);\n d.oncancel=e=>{e.preventDefault();remove6()};d.onclick=e=>{if(e.target===d)remove6()};\n document.body.append(d);d.showModal();return api\n}\nfunction photo6(img){\n if(!img.src.startsWith('blob:'))return;\n const {d,wrap,button}=mediaWindow6('Photo');d.style.width='min(96vw,1250px)';\n const frame=document.createElement('div');frame.style.cssText='overflow:auto;max-height:65dvh;text-align:center;touch-action:pan-x pan-y pinch-zoom';\n const big=new Image();big.src=img.src;big.alt=img.alt;frame.append(big);wrap.append(frame);\n let zoom=false;\n const toggle=()=>{big.style.cssText='display:block!important;object-fit:contain!important;margin:auto!important;height:auto!important;max-width:none!important;'+(zoom?'width:200%!important;max-height:none!important;cursor:zoom-out':'width:100%!important;max-height:65dvh!important;cursor:zoom-in');btn.textContent=zoom?'Ajuster à l’écran':'Agrandir'};\n const btn=button(wrap,'Agrandir',()=>{zoom=!zoom;toggle()});big.onclick=()=>btn.click();toggle()\n}\nfunction mediaReset6(){\n mediaDialog6?.remove6();mediaStatus6('');\n for(const url of STAFF_CHAT.attachmentBlobUrls.values())URL.revokeObjectURL(url);\n STAFF_CHAT.attachmentBlobUrls.clear();clearStaffChatAttachment()\n}\nwindow.addEventListener('pagehide',()=>mediaDialog6?.remove6());\nfunction openStaffChatRecorder(){record6(true)}\nfunction staffConnectOpenVoice(){record6(false)}\nfunction closeStaffChatRecorder(){mediaDialog6?.remove6()}\nfunction staffConnectCloseVoice(){mediaDialog6?.remove6()}\nfunction toggleStaffChatRecorder(){openStaffChatRecorder()}\nfunction staffConnectToggleVoice(){staffConnectOpenVoice()}\nfunction record6(video){\n const channel=STAFF_CHAT.currentChannelId,token=authHeaders().Authorization;\n if(!channel)return;\n const ui=mediaWindow6(video?'Message vidéo':'Message vocal'),{wrap,button,remove6}=ui;\n const player=document.createElement(video?'video':'audio');player.playsInline=true;player.hidden=true;\n player.style.cssText='width:100%;max-height:43dvh;border-radius:12px;background:black';wrap.append(player);\n const info=document.createElement('div');info.role='status';wrap.append(info);\n let stream,rec,timer,url,file,ready=false;\n const live=()=>mediaDialog6===ui&&STAFF_CHAT.currentChannelId===channel&&token===authHeaders().Authorization;\n function release(){clearInterval(timer);stream?.getTracks().forEach(t=>t.stop());player.srcObject=null}\n ui.cleanup=()=>{if(rec?.state==='recording')rec.stop();release();if(url)URL.revokeObjectURL(url)};\n const main=button(wrap,'Enregistrer',start,true);\n const browse=button(wrap,video?'Choisir une vidéo':'Choisir un fichier audio',()=>{\n  if(!live())return remove6();\n  const input=document.getElementById(video?'staff-chat-video-file':'staff-chat-audio-file');\n  remove6();input.removeAttribute('capture');input.click()\n });\n const retry=button(wrap,'Réessayer',prepare);\n function fail(e){\n  if(!live())return remove6();\n  release();main.hidden=true;retry.hidden=false;browse.hidden=false;player.hidden=true;\n  info.textContent=({NotAllowedError:'Accès refusé. Autorisez le micro'+(video?' et la caméra':'')+' dans les paramètres du site.',NotFoundError:'Aucun périphérique compatible détecté.',NotReadableError:'Périphérique occupé. Fermez les autres appels puis réessayez.',NotSupportedError:'Enregistrement non pris en charge dans ce navigateur.'})[e?.name]||'Enregistrement impossible. Réessayez ou choisissez un fichier.';\n }\n async function prepare(){\n  retry.hidden=true;main.hidden=true;info.textContent=video?'Ouverture de la caméra et du micro…':'Ouverture du micro…';\n  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return fail({name:'NotSupportedError'});\n  try{\n   const s=await navigator.mediaDevices.getUserMedia({audio:true,video:video?{width:{ideal:960},height:{ideal:540},facingMode:{ideal:'environment'}}:false});\n   if(!live()){s.getTracks().forEach(t=>t.stop());return remove6()}\n   stream=s;if(video){player.hidden=false;player.muted=true;player.srcObject=s;player.play().catch(()=>{})}\n   main.hidden=false;info.textContent=(video?'Caméra prête · 12 Mo':'Micro prêt · 8 Mo')+' maximum';\n  }catch(e){fail(e)}\n }\n function start(){\n  if(!live())return remove6();\n  if(ready){remove6();selectStaffChatAttachment(file);mediaStatus6('Fichier prêt. Appuyez sur Envoyer.');return}\n  if(rec?.state==='recording'){main.disabled=true;rec.stop();return}\n  try{\n   const types=video?['video/webm;codecs=vp8,opus','video/mp4','video/webm']:['audio/webm;codecs=opus','audio/mp4','audio/webm','audio/ogg;codecs=opus'];\n   const mime=types.find(x=>MediaRecorder.isTypeSupported?.(x));\n   const options=video?{videoBitsPerSecond:1100000,audioBitsPerSecond:64000}:{audioBitsPerSecond:64000};\n   if(mime)options.mimeType=mime;\n   const r=rec=new MediaRecorder(stream,options),parts=[],since=Date.now(),max=(video?12:8)*1048576;\n   let bytes=0,failed=false;\n   r.onerror=e=>{failed=true;fail(e.error)};\n   r.ondataavailable=e=>{if(e.data.size){parts.push(e.data);bytes+=e.data.size;if(bytes>=max*.9&&r.state==='recording')r.stop()}};\n   r.onstop=()=>{\n    if(failed)return;if(!live())return remove6();\n    release();main.disabled=false;\n    if(!bytes||bytes>max){fail();info.textContent=bytes?'Fichier trop volumineux, enregistrez un extrait plus court.':'Aucun son ou aucune image enregistré. Réessayez.';return}\n    const type=(r.mimeType||parts[0].type||mime).split(';')[0].toLowerCase();\n    const ext=type.includes('mp4')?(video?'mp4':'m4a'):type.includes('ogg')?'ogg':'webm';\n    file=new File(parts,(video?'video-':'vocal-')+since+'.'+ext,{type});\n    player.muted=false;player.controls=true;player.hidden=false;player.src=url=URL.createObjectURL(file);\n    ready=true;main.textContent='Joindre au message';info.textContent='Aperçu · '+staffChatFormatBytes(bytes);\n   };\n   r.start(500);browse.hidden=true;main.textContent='Arrêter';info.textContent='Enregistrement…';\n   timer=setInterval(()=>{info.textContent='Enregistrement · '+Math.floor((Date.now()-since)/1000)+' s · '+staffChatFormatBytes(bytes)},500)\n  }catch(e){fail(e)}\n }\n prepare()\n}\n"+s.slice(j);}
{const i=s.indexOf("let STAFF_CONNECT_VOICE_STREAM=null;"),j=s.indexOf("// V222 — gestion des groupes",i+1);must(i>0&&j>i,"Média 6B");s=s.slice(0,i)+""+s.slice(j);}
s=replaceOnce(s,"function clearThread6(){","function clearThread6(){mediaReset6();","Médias 6B");
s=replaceOnce(s,"  STAFF_CHAT.currentChannelId=id;","  if(STAFF_CHAT.currentChannelId!==id){\n    if(STAFF_CHAT.pendingAttachment||document.getElementById('staff-chat-send')?.disabled){staffChatNotice('Terminez ou retirez votre pièce jointe avant de changer de conversation.','error');return false}\n    mediaReset6();\n  }\n  STAFF_CHAT.currentChannelId=id;","Médias 6B");
s=replaceOnce(s,"function staffChatNotice(message,type='info'){","function staffChatNotice(message,type='info'){if(type==='error')mediaStatus6(message,true);","Médias 6B");
s=replaceOnce(s,"function clearStaffChatAttachment(){","function clearStaffChatAttachment(){mediaStatus6('');","Médias 6B");
s=replaceOnce(s,"  STAFF_CHAT.pendingAttachment=file;","  mediaStatus6('');STAFF_CHAT.pendingAttachment=file;","Médias 6B");
s=replaceOnce(s,"  const response=await fetch(`${SERVER_URL}${url}`,{headers:authHeaders(),credentials:'same-origin',cache:'no-store'});","  const token=authHeaders().Authorization,channel=STAFF_CHAT.currentChannelId;\n  const response=await fetch(`${SERVER_URL}${url}`,{headers:authHeaders(),credentials:'same-origin',cache:'no-store'});","Médias 6B");
s=replaceOnce(s,"  const objectUrl=URL.createObjectURL(blob);","  if(token!==authHeaders().Authorization||channel!==STAFF_CHAT.currentChannelId)throw Error('Conversation fermée.');\n  if(STAFF_CHAT.attachmentBlobUrls.has(id))return STAFF_CHAT.attachmentBlobUrls.get(id);\n  const objectUrl=URL.createObjectURL(blob);","Médias 6B");
s=replaceOnce(s,"    if(node.dataset.loaded==='1')continue;","    if(!node.isConnected||node.dataset.loaded==='1')continue;","Médias 6B");
s=replaceOnce(s,"    }catch(error){node.innerHTML=`<div class=\"staff-chat-attachment-status\">","      if(kind==='IMAGE'){\n        const img=node.querySelector('img');img.tabIndex=0;img.role='button';img.title='Ouvrir la photo';img.style.cursor='zoom-in';img.style.pointerEvents='auto';\n        img.onclick=e=>{e.stopPropagation();photo6(img)};\n        img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}}\n      }else{\n        const player=node.querySelector('audio,video');\n        player.onerror=()=>{if(!node.isConnected||node.querySelector('a'))return;\n         const a=document.createElement('a');a.href=blobUrl;a.download=attachment.name||'media';a.textContent='Lecture indisponible · Télécharger';a.style.color='#ffe0a1';node.append(a)};\n      }\n    }catch(error){node.innerHTML=`<div class=\"staff-chat-attachment-status\">","Médias 6B");
{const i=s.indexOf("    if(file)payload.attachment=await staffChatFileToPayload(file);"),j=s.indexOf("    if(input&&input.value.trim()===rawText)",i+1);must(i>0&&j>i,"Média 6B");s=s.slice(0,i)+"    const owner=authHeaders().Authorization;\n    const binary=file&&['AUDIO','VIDEO'].includes(staffChatAttachmentKindFromFile(file));\n    if(file)mediaStatus6('Envoi en cours · '+staffChatFormatBytes(file.size));\n    let options;\n    if(binary){\n      const meta={channelId,text,name:file.name,mime:staffChatMimeForFile(file),size:file.size};\n      options={method:'POST',headers:{'Content-Type':'application/octet-stream'},body:new Blob([JSON.stringify(meta)+'\\n',file]),timeoutMs:120000};\n    }else{\n      if(file)payload.attachment=await staffChatFileToPayload(file);\n      options={method:'POST',body:JSON.stringify(payload),timeoutMs:file?120000:15000}\n    }\n    if(owner!==authHeaders().Authorization||channelId!==STAFF_CHAT.currentChannelId)return;\n    const data=await staffChatApi('/api/staff/chat/message',options);\n    if(owner!==authHeaders().Authorization||STAFF_CHAT.currentChannelId!==channelId)return;\n    if(!data.message?.id)throw Error('Envoi non confirmé. Consultez la conversation avant de réessayer.');\n"+s.slice(j);}
s=replaceOnce(s,"    clearStaffChatAttachment(); STAFF_CHAT.pendingPriority=''; staffConnectUpdatePriorityChip();","    if(STAFF_CHAT.pendingAttachment===file)clearStaffChatAttachment(); STAFF_CHAT.pendingPriority=''; staffConnectUpdatePriorityChip();","Médias 6B");
s=replaceOnce(s,"}catch(error){staffChatNotice(error?.message||'Message non envoyé.','error');}","}catch(error){\n    if(STAFF_CHAT.currentChannelId===channelId){\n     const why=error.code==='CHAT_TIMEOUT'?'Délai dépassé. Vérifiez le fil avant de réessayer.':error.status===413?'Fichier trop volumineux pour le serveur.':error.message||'Envoi non confirmé.';\n     staffChatNotice(why+(error.status?' (HTTP '+error.status+')':''),'error');\n    }\n  }","Médias 6B");
s=replaceOnce(s,"  const normalized=mime.split(';')[0];","  const normalized=staffChatMimeForFile(file);","Médias 6B");
s=replaceOnce(s,"function staffChatAttachmentKindFromFile(file){\n  const mime=String(file?.type||'').toLowerCase();","function staffChatAttachmentKindFromFile(file){\n  const mime=staffChatMimeForFile(file);","Médias 6B");
s=replaceOnce(s,"  if(current&&current!=='application/octet-stream')return current.split(';')[0];","  if(current&&current!=='application/octet-stream'){const type=current.split(';')[0].trim();return ({'audio/x-m4a':'audio/mp4','audio/x-wav':'audio/wav','audio/mp3':'audio/mpeg','video/x-m4v':'video/mp4'})[type]||type}","Médias 6B");
}
  if(rel==='staff/portail-staff.html')s=replaceOnce(s,'  STAFF_SYNC.socket=socket;',"  STAFF_SYNC.socket=socket;\n  for(const name of ['ichef-bell6','staff-chat-message','ichef-staff-notification-v308'])socket.on(name,()=>{if(STAFF_SYNC.socket===socket)window.dispatchEvent(new Event('ichef:bell6'))});",'Cloche 6C');
  if(rel==='staff/portail-staff.html')s=s.replace(/<\/body>(?=\s*<\/html>\s*$)/i,()=>"<style id=\"mobile-keyboard6f\">\nhtml body #messages#messages.chat-open.fit6f,html body #messages#messages.chat-open.fit6f .staff-chat-conversation{\n position:fixed!important;inset:var(--y6f) 0 auto 0!important;height:var(--h6f)!important;min-height:0!important;max-height:var(--h6f)!important;margin:0!important\n}\nhtml body #messages#messages.chat-open.fit6f .staff-chat-layout,html body #messages#messages.chat-open.fit6f #staff-chat-thread:not([hidden]){\n height:var(--h6f)!important;min-height:0!important;max-height:var(--h6f)!important\n}\n#messages.chat-open.fit6f #staff-chat-thread:not([hidden]){display:grid!important;grid-template-rows:auto minmax(0,1fr) auto!important}\n#messages.chat-open.fit6f #staff-chat-messages{overflow-y:auto!important;overscroll-behavior:contain;min-height:0!important;height:auto!important;scroll-behavior:auto!important;overflow-anchor:none}\n#messages.chat-open.typing6f #staff-chat-form .staff-chat-compose-row{flex-wrap:nowrap!important;gap:3px!important}\n#messages.chat-open.typing6f #staff-chat-form #staff-chat-input{order:0!important;flex:1 1 0%!important;width:0!important;max-height:min(88px,calc(var(--h6f)*.24))!important;padding:10px 7px!important}\n#messages.chat-open.typing6f #staff-chat-form{padding:5px 4px!important}\n#messages.chat-open.typing6f #staff-chat-form :is(#staff-chat-quick-menu,#staff-chat-emoji-menu):not([hidden]){max-height:max(85px,calc(var(--h6f) - 140px))!important}\n#messages.chat-open.small6f #staff-chat-thread:not([hidden]){grid-template-rows:minmax(0,1fr) auto!important}\n#messages.chat-open.small6f #staff-chat-thread .staff-chat-thread-head{display:none!important}\n</style>\n<script id=\"keyboard6f\">\n(()=>{\n const card=document.getElementById('messages'),input=document.getElementById('staff-chat-input'),box=document.getElementById('staff-chat-messages'),v=window.visualViewport;\n if(!card||!box||!input)return;\n let frame,pinned=true,focusUntil=0;\n function bottom(){return box.scrollHeight-box.scrollTop-box.clientHeight<62}\n function fit(){\n  frame=0;\n  const use=card.classList.contains('chat-open')&&innerWidth<=767&&(!v||Math.abs(v.scale-1)<.03);\n  card.classList.toggle('fit6f',use);\n  const h=Math.round(v?.height||innerHeight),typing=use&&(document.activeElement===input||innerHeight-h>110);\n  card.classList.toggle('typing6f',typing);\n  card.classList.toggle('small6f',typing&&h<290);\n  if(!use)return;\n  card.style.setProperty('--h6f',h+'px');\n  card.style.setProperty('--y6f',Math.max(0,Math.round(v?.offsetTop||0))+'px');\n  if(pinned||performance.now()<focusUntil)box.scrollTop=box.scrollHeight;\n }\n function schedule(){if(!frame)frame=requestAnimationFrame(fit)}\n box.addEventListener('scroll',()=>{if(performance.now()>=focusUntil)pinned=bottom()},{passive:true});\n box.addEventListener('touchstart',()=>{focusUntil=0},{passive:true});\n input.addEventListener('focus',()=>{pinned=true;focusUntil=performance.now()+650;schedule();setTimeout(schedule,400)});\n for(const e of ['input','blur'])input.addEventListener(e,schedule);\n for(const e of ['resize','scroll'])v?.addEventListener(e,schedule);\n window.addEventListener('resize',schedule);\n new MutationObserver(schedule).observe(card,{attributes:true,attributeFilter:['class']});\n if(window.ResizeObserver)new ResizeObserver(schedule).observe(box);\n box.addEventListener('load',schedule,true);schedule()\n})();\n</script>\n<script id=\"pass6f\">\n(()=>{\n const card=document.getElementById('staff-security-devices'),pin=document.getElementById('staffLoginButton');\n if(!card||!pin)return;\n const create=(tag,txt)=>{const el=document.createElement(tag);el.textContent=txt;return el};\n const box=create('div',''),login=create('button',''),setup=create('button','Activer ma cl\u00e9 d\u2019acc\u00e8s'),hint=create('p',''),err=create('div','');\n box.style.cssText='padding:14px;background:#102028;border:1px solid #38515b;border-radius:15px;margin:12px 0;color:white';\n for(const btn of [login,setup]){\n  btn.type='button';btn.style.cssText='width:100%;min-height:48px;margin:8px 0;padding:10px;border-radius:12px;background:#122932;border:1px solid #dcb86b;color:#ffe4a6;font:650 15px/1.35 system-ui;cursor:pointer'\n }\n hint.role=err.role='status';err.style.color='#ffd995';hint.style.font='14px/1.45 system-ui';\n box.append(create('strong','Cl\u00e9 d\u2019acc\u00e8s personnelle'),hint,setup);card.before(box);pin.after(login,err);\n const valid=id=>['B9C-ALICE','B9C-BRUNO'].includes(id);\n const cap=window.PublicKeyCredential,ok=!!(window.isSecureContext&&navigator.credentials&&cap?.parseCreationOptionsFromJSON&&cap?.parseRequestOptionsFromJSON&&cap?.prototype?.toJSON);\n const last=()=>localStorage.getItem('ichef_staff_last_login_id');\n const flag=id=>'ichef_testenfc_key6f_'+id;\n const who=()=>{try{return requireStaffSession()?staffChatSelfId():''}catch{return ''}};\n let owner='',busy=false,enabled=false;\n async function post(op,staffId,extra={}){\n  const deviceId=staffDeviceId();\n  const r=await fetch('/api/staff/security/passkey',{method:'POST',headers:{...authHeaders(),'X-iCHEF-Tenant':'testenfc','X-iCHEF-Device':deviceId,'Content-Type':'application/json'},body:JSON.stringify({op,staffId,deviceId,...extra}),credentials:'same-origin',cache:'no-store'});\n  const data=await r.json();if(!r.ok||!data.success)throw Error(data.error||'Action non confirm\u00e9e.');return data\n }\n function refresh(){\n  const id=last(),visible=ok&&valid(id)&&localStorage.getItem(flag(id))==='1'&&ichefIsStandalonePwa();\n  login.style.setProperty('display',visible?'block':'none','important');\n  login.textContent='Se connecter avec ma cl\u00e9 \u00b7 '+(id==='B9C-ALICE'?'Alice':'Bruno');\n }\n function paint(id,on){\n  enabled=on;\n  if(on)localStorage.setItem(flag(id),'1');else localStorage.removeItem(flag(id));\n  hint.style.color=on?'#73edb8':'#dbe6ea';\n  hint.textContent=on?'\u2713 Cl\u00e9 d\u2019acc\u00e8s activ\u00e9e sur cet appareil':'Sur votre appareil personnel, utilisez le verrouillage propos\u00e9 par Android. Votre PIN iCHEF reste disponible.';\n  setup.textContent=on?'D\u00e9sactiver cette cl\u00e9 dans iCHEF':'Activer ma cl\u00e9 d\u2019acc\u00e8s';setup.disabled=false;refresh()\n }\n async function sync(){\n  refresh();const id=who();if(owner===id||busy)return;owner=id;err.textContent='';\n  if(!valid(id))return;\n  setup.disabled=true;hint.style.color='#dbe6ea';\n  if(!ok||!ichefIsStandalonePwa()){hint.textContent='Utilisez une version r\u00e9cente de Chrome et ouvrez iCHEF Staff install\u00e9. Votre PIN reste disponible.';return}\n  hint.textContent='V\u00e9rification\u2026';\n  try{\n   const s=await post('status',id);if(who()!==id)return;\n   paint(id,s.enabled);\n   if(!s.ready&&!s.enabled){hint.textContent='Cl\u00e9s indisponibles sur le serveur. Connexion par PIN disponible.';setup.disabled=true}\n  }catch{if(id===who()){hint.textContent='\u00c9tat de la cl\u00e9 indisponible. Rouvrez cette rubrique.';setup.disabled=false;setup.textContent='Actualiser';}}\n }\n async function invoke(op){\n  if(busy)return;\n  const entry=op==='login',id=entry?last():who(),out=entry?err:hint;\n  if(!valid(id))return;\n  if(op==='delete'&&!confirm('D\u00e9sactiver cette cl\u00e9 dans iCHEF ? Votre PIN restera disponible.'))return;\n  busy=login.disabled=setup.disabled=true;out.textContent='V\u00e9rification\u2026';out.style.color='#ffd995';\n  const current=()=>entry?!who()&&id===last():who()===id;\n  try{\n   const first=await post(op,id);if(!current())return;\n   if(op==='delete'){paint(id,false);return}\n   const publicKey=entry?cap.parseRequestOptionsFromJSON(first.options):cap.parseCreationOptionsFromJSON(first.options);\n   const c=await navigator.credentials[entry?'get':'create']({publicKey});if(!current()||!c)return;\n   const data=await post(op,id,{requestId:first.requestId,response:c.toJSON()});if(!current())return;\n   if(entry){err.textContent='';await finishStaffLogin(data,id)}\n   else paint(id,data.enabled===true)\n  }catch(e){if(current())out.textContent=e.name==='NotAllowedError'?'Validation annul\u00e9e ou indisponible. Vous pouvez utiliser le PIN.':e.name==='Error'?e.message:'Cl\u00e9 indisponible. Utilisez le PIN.'}\n  finally{busy=login.disabled=setup.disabled=false;void sync()}\n }\n setup.onclick=()=>{if(setup.textContent==='Actualiser'){owner='';void sync()}else void invoke(enabled?'delete':'add')};\n login.onclick=()=>invoke('login');sync();setInterval(sync,1800);\n})();\n</script>\n</body>");
  return Buffer.from(s);
}
function buildRuntime(root, dest){
  verifySource(root);
  for (const file of Object.keys(HASHES)) {
    if (EXCLUDED.has(file)) continue;
    const target=path.join(dest,file);
    fs.mkdirSync(path.dirname(target),{recursive:true});
    const result=transform(file,fs.readFileSync(path.join(root,file)));
    fs.writeFileSync(target,result,{flag:"wx"});
  }
}
function checkEnv(env){
  must(env.RENDER_EXTERNAL_URL===RENDER_SERVICE,"URL Render B9C inattendue (service neuf uniquement)");
  for(const [k,v] of Object.entries(env)){
    if(!v||ALLOWED_ENV.has(k))continue;
    must(!/^(?:ICHEF_|MONGO_|EMAIL_|GMAIL_|SMTP_|TWILIO_|STRIPE_|GEMINI_|MASTER_KEY$|ADMIN_PASS$|FRONTEND_URL$|PUBLIC_BASE_URL$)/.test(k),"Variable legacy interdite: "+k);
  }
  const password=env.ICHEF_B9C_STAGE_PASSWORD;
  const gate=env.ICHEF_B9C_STAGE_GATE_SECRET;
  must(typeof password==="string"&&password.length>=16,"Mot de passe B9C absent ou trop court");
  must(typeof gate==="string"&&gate.length>=32,"Secret prive d'acces absent ou trop court");
  must(!same(password,gate),"Secrets B9C et acces doivent etre differents");
  const port=Number(env.PORT||10000);
  must(Number.isInteger(port)&&port>0&&port<65536,"Port invalide");
  return {password,gate,port,directionPin:readDirectionPin(env)};
}
function mongoUri(password) {
  return "mongodb+srv://"+USER+":"+encodeURIComponent(password)+"@"+CLUSTER+"/"+DB+"?authSource=admin&tls=true";
}
function derived(gate,label) { return crypto.createHmac("sha256",gate).update("ichef-b9c-stage:"+label).digest("hex"); }
function setupEnv(config) {
  // No production env group, credentials or integration keys accepted.
  const e=process.env;
  e.MONGO_URI=mongoUri(config.password);
  e.PORT=String(config.port);
  for (const name of ["ICHEF_PUBLIC_API_URL","ICHEF_PUBLIC_OS_URL","ICHEF_FRONTEND_URL","FRONTEND_URL","PUBLIC_BASE_URL","ICHEF_INSPECTION_PUBLIC_ORIGIN","ICHEF_ALLOWED_ORIGINS"]) e[name]=ORIGIN;
  for (const name of ["ICHEF_SESSION_SECRET","ICHEF_SECURITY_HASH_SALT","ICHEF_PDF_SECRET","ICHEF_SUPERADMIN_MODULE_SECRET","MASTER_KEY","ADMIN_PASS"]) e[name]=derived(config.gate,name);
  for (const name of ["ICHEF_STAFF_IDENTITY_STRICT","ICHEF_STAFF_ACTIVATION_REQUIRED","ICHEF_STAFF_ACTIVATION_WHATSAPP_REQUIRED","ICHEF_STAFF_PWA_REQUIRED","ICHEF_STAFF_HISTORY_V365I_B9C"]) e[name]="true";
  for (const name of ["ICHEF_STAFF_NOTIFICATIONS_ENABLED","ICHEF_HACCP_V224_ENABLED","ICHEF_NFC_V357_PILOT","ICHEF_NFC_SDM_V359D","ICHEF_ONE_TOUCH_V360","ICHEF_ONE_TOUCH_MULTI_V362E","ICHEF_V355B_PILOT","ICHEF_V358_BRIGADE_PILOT","ICHEF_TIME_TRUST_DIST_V364_ENABLED","ICHEF_TIME_TRUST_INSTALLER_V362_ENABLED","ICHEF_TIME_TRUST_RH_UPDATE_V365F"]) e[name]="false";
  e.ICHEF_DEMO_MASTER_TENANT_ID="__b9c_no_demo_master__";
}
function safeRequestPath(url) {
  const raw=String(url||"").split("?")[0];
  if (!/^\/[A-Za-z0-9._/-]*$/.test(raw)||raw.includes("//")||raw.split("/").some(v=>v==="."||v==="..")) return null;
  return raw;
}
const resetRequestF="/api/staff/pin-reset/code/request",resetConfirmF="/api/staff/pin-reset/confirm";
const brunoF={tenantID:"testenfc",staffId:"B9C-BRUNO"}, addressF="bruno.b9c@example.invalid";
let statusF="État à vérifier";
function allowedRoute(method,p){
  if(p==='/api/staff/b9f3'||p==='/api/staff/video/pair')return method==='POST';
  if(["GET","HEAD"].includes(method)&&FILES.has(p.slice(1)))return true;
  if (["GET","HEAD"].includes(method)&&p==="/manifest-staff.json")return true;
  if(!["GET","HEAD","POST","PUT","PATCH","DELETE","OPTIONS"].includes(method))return false;
  // No master/admin, payments, webhook, messaging outside Staff, AI or public business endpoints.
  if([resetRequestF,resetConfirmF,ACTIVATION_REQUEST,ACTIVATION_COMPLETE].includes(p))return method==="POST";
  if(p==="/get-current-state")return method==="GET";
  if(p==="/api/module-access/check"||p==="/api/verify-pin"||p==="/verify-pin")return ["GET","POST"].includes(method);
  if(p==="/api/ichef/control/v320"||p==="/api/ichef/control/v320/events")return ["GET","POST"].includes(method);
  if(/^\/api\/(staff|rh)\//.test(p)){
    // Activation/reset delivery, video, notifications, physical NFC and financial flows not tested here.
    if(/\/(?:email|whatsapp|activation|pin-reset|notifications|video|nfc|payroll|salary|payments?)(?:\/|$)/i.test(p))return false;
    return true;
  }
  return false;
}
function protectedHeaders(res){
  const csp="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self' wss://"+HOST+"; object-src 'none'; frame-src 'self' blob:; worker-src 'self' blob:; base-uri 'self'; form-action 'self'; frame-ancestors 'none'";
  const set=res.setHeader.bind(res);
  const forced={"content-security-policy":csp,"cache-control":"no-store, private","referrer-policy":"same-origin","x-content-type-options":"nosniff","x-frame-options":"DENY"};
  res.setHeader=function(k,v){const n=String(k).toLowerCase();return set(k,Object.hasOwn(forced,n)?forced[n]:v);};
  for(const [k,v] of Object.entries(forced))set(k,v);
}
function isTestTenant(v){return typeof v==="string"&&v.trim().toLowerCase()==="testenfc";}
function tenantOk(value){
  if(!value||typeof value!=="object")return true;
  return Object.entries(value).every(([k,v])=>!["tenantid","tenant_id"].includes(k.toLowerCase())||isTestTenant(v));
}
function makeGate(gate,ready,mailbox=makeFixtureMailbox()){
  const key=derived(gate,"cookie:"+HOST);
  let attempts=[];
  function sign(v){return crypto.createHmac("sha256",key).update(v).digest("base64url");}
  function newCookie(now=Date.now()){const data=String(now+8*3600000)+"."+crypto.randomBytes(18).toString("base64url");return data+"."+sign(data);}
  function cookieOk(req,now=Date.now()){
    const raw=String(req.headers.cookie||"");
    const item=raw.split(";").map(x=>x.trim()).find(x=>x.startsWith(COOKIE+"="));
    if(!item)return false;
    const v=item.slice(COOKIE.length+1), parts=v.split(".");
    if(parts.length!==3||!/^\d{13}$/.test(parts[0])||!(/^[\w-]{24}$/.test(parts[1]))||!(/^[\w-]{43}$/.test(parts[2])))return false;
    return Number(parts[0])>now&&Number(parts[0])<=now+8*3600000&&same(parts[2],sign(parts[0]+"."+parts[1]));
  }
  const ownHost=req=>[HOST,HOST+":443"].includes(String(req.headers.host||"").toLowerCase());
  function sameOrigin(req,write=false){
    if(!ownHost(req))return false;
    const origin=req.headers.origin;
    const site=req.headers["sec-fetch-site"];
    if(site&&site!=="same-origin"&&site!=="none")return false;
    if(origin!==undefined&&origin!==ORIGIN)return false;
    return !write||origin===ORIGIN;
  }
  function stripCookie(req) {
    if(req.headers.cookie)req.headers.cookie=String(req.headers.cookie).split(";").filter(x=>!x.trim().startsWith(COOKIE+"=")).join(";");
  }
  const send=(res,status,msg,type="text/plain; charset=utf-8")=>{res.statusCode=status;res.setHeader("Content-Type",type);res.end(msg);};
  function page(res,status=200,notice="",inside=false,staff=false){
    const logo=path.join(ROOT,"logo-ichef.png");
    let brand='<strong style="font-size:32px">iCHEF</strong>';
    if(fs.existsSync(logo)){
      const bytes=fs.readFileSync(logo);
      if(sha(bytes)===HASHES["logo-ichef.png"])brand='<img width="140" height="48" alt="iCHEF" src="data:image/png;base64,'+bytes.toString("base64")+'">';
    }
    const links=`<nav>
      <a class="main" href="/staff/portail-staff.html?tenantID=testenfc">Espace collaborateur →</a>
      <a href="/staff/installer-staff.html?tenantID=testenfc">Installer iCHEF Staff</a>
      <a href="/rh.html?tenantID=testenfc">Direction et RH</a>
      <a href="/__b9c/mailbox">Boîte e-mail de test</a>
      </nav><form method="post" action="/__b9c/logout"><button class="exit">Fermer l’accès de test</button></form>`;
    const form=`<form method="post" action="${staff?"/staff/__b9c/login":"/__b9c/login"}">
      <label for="gate">Code d’accès au site de test</label>
      <input id="gate" name="gate" type="password" required maxlength="2048" autocomplete="current-password" aria-describedby="hint">
      <small id="hint">Ton identifiant et ton PIN personnel seront demandés dans l’espace collaborateur.</small>
      ${notice?'<p role="alert">Code de test incorrect. Vérifie ta saisie.</p>':''}
      <button class="main" name="area" value="staff">Accéder à mon espace →</button>
      <button name="area" value="menu">Installation, RH et outils de test</button>
      </form>`;
    return send(res,status,`<!doctype html><html lang="fr"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1"><title>Chablais · iCHEF Staff · Test</title>
    <style>
    *{box-sizing:border-box}body{margin:0;min-height:100vh;min-height:100dvh;display:grid;place-items:center;background:radial-gradient(ellipse at top,#183839,#091417 67%);color:#f4faf8;font:16px/1.45 system-ui;padding:16px;color-scheme:dark}
    main{width:min(100%,430px);background:#0e1e22;border:1px solid #314549;border-radius:22px;padding:clamp(19px,5vw,34px);box-shadow:0 24px 70px #0004}
    header{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}img{object-fit:contain}
    header span{color:#ffdb92;background:#332d21;padding:5px 10px;border-radius:24px;font-size:12px}
    h1{font-size:32px;letter-spacing:-1px;line-height:1.15;margin:22px 0 6px}
    p,small,footer{color:#b5c9cc}p{margin:0 0 22px}small{display:block;margin:9px 0 18px}label{font-weight:600;font-size:14px}
    input,button,a{display:block;width:100%;font:inherit;border-radius:11px;border:1px solid #496165;padding:13px;margin-top:10px;background:#091518;color:inherit}
    button,a{cursor:pointer;background:transparent;text-align:center;font-weight:600;text-decoration:none;font-size:15px}
    .main{background:#8de4c7;color:#08271f;border-color:transparent}.exit{border:0;color:#b5c9cc}
    :focus-visible{outline:3px solid #ffdb92;outline-offset:3px}button:hover,a:hover{border-color:#8de4c7;filter:brightness(1.08)}
    [role=alert]{color:#ffb6ac}footer{border-top:1px solid #304245;padding-top:14px;margin-top:22px;text-align:center;font-size:13px}
    </style></head><body><main><header>${brand}<span>Mode test</span></header>
    <h1>Chablais</h1><p>${inside?'Choisis ton espace':'Portail collaborateur'}</p>
    ${inside?links:form}<footer>Accès privé · Données fictives uniquement</footer></main></body></html>`,"text/html; charset=utf-8");
  }
  function middleware(req,res,next){
    protectedHeaders(res);
    const p=safeRequestPath(req.url);
    if(!p)return send(res,404,"Not found");
    if(req.method==="GET"&&p==="/__b9c/health")return send(res,ready()?200:503,ready()?"B9C READY":"B9C NOT READY");
    if(!ownHost(req)){
      if(["GET","HEAD"].includes(req.method)&&[new URL(RENDER_SERVICE).host,new URL(RENDER_SERVICE).host+":443"].includes(req.headers.host)&&
         (p==="/"||p==="/__b9c/login"||p.endsWith(".html"))){
        res.statusCode=302;res.setHeader("Location",ORIGIN+"/");return res.end();
      }
      return send(res,403,"Utilisez chablais.ichef.ch");
    }
    const staffGate=p==="/staff/__b9c/login";
    if(req.method==="GET"&&(staffGate||p==="/__b9c/login"))return page(res,200,"",false,staffGate);
    if(req.method==="POST"&&(staffGate||p==="/__b9c/login")){
      if(!sameOrigin(req,true)||!String(req.headers["content-type"]||"").startsWith("application/x-www-form-urlencoded"))return send(res,403,"Forbidden");
      const now=Date.now();attempts=attempts.filter(t=>now-t<600000);
      if(attempts.length>=20)return send(res,429,"Reessayer plus tard");
      attempts.push(now);
      let body="",over=false;
      req.on("data",chunk=>{if(over)return;body+=chunk.toString();if(Buffer.byteLength(body)>2048){over=true;send(res,413,"Too large");req.destroy();}});
      req.on("end",()=>{if(over)return;const fields=new URLSearchParams(body),value=fields.get("gate")||"";if(!same(value,gate))return page(res,403,"Acces refuse.",false,staffGate);res.setHeader("Set-Cookie",COOKIE+"="+newCookie()+"; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800");res.statusCode=303;res.setHeader("Location",fields.get("area")==="staff"?"/staff/portail-staff.html?tenantID=testenfc":"/");res.end();});
      return;
    }
    if(!cookieOk(req)||!sameOrigin(req,!["GET","HEAD","OPTIONS"].includes(req.method))){
      if(req.method==="GET"&&(p==="/"||p.endsWith(".html"))){res.statusCode=303;res.setHeader("Location",p.startsWith("/staff/")?"/staff/__b9c/login":"/__b9c/login");return res.end();}
      return send(res,403,"B9C access required");
    }
    if(!ready())return send(res,503,"B9C database not ready");
    if(req.method==="GET"&&p==="/__b9c/mailbox")return send(res,200,mailbox.html(),"text/html; charset=utf-8");
    if(p==="/"){
      return page(res,200,"",true);
    }
    if(req.method==="POST"&&p==="/__b9c/logout"){
      res.setHeader("Set-Cookie",COOKIE+"=; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=0");res.statusCode=303;res.setHeader("Location","/__b9c/login");return res.end();
    }
    if(!allowedRoute(req.method,p))return send(res,404,"Hors perimetre B9C");
    const u=new URL(req.url,ORIGIN);
    if([...u.searchParams].some(([k,v])=>["tenantid","tenant_id"].includes(k.toLowerCase())&&!isTestTenant(v))||(req.headers["x-ichef-tenant"]&&!isTestTenant(req.headers["x-ichef-tenant"])))return send(res,403,"Tenant de recette uniquement");
    stripCookie(req);next();
  }
  function allowSocketRequest(req,callback){callback(null,Boolean(cookieOk(req)&&sameOrigin(req)&&ready()));}
  function engineMiddleware(req,res,next){
    if(!cookieOk(req)||!sameOrigin(req)||!ready())return next(new Error("B9C access required"));
    next();
  }
  function tenantMiddleware(req,res,next){
    // Resolve only the two test accounts, before applying the original strict guards.
    if(safeRequestPath(req.originalUrl||req.url)===ACTIVATION_REQUEST && !req.body?.smartChallenge && typeof req.body?.staffId==='string'){
      const b=req.body, email=b.staffId.trim().toLowerCase();
      if(email.includes('@')&&(b.tenantID==null||b.tenantID===''||isTestTenant(b.tenantID))){
        const person=FIXTURE_PEOPLE.find(p=>p.email===email);
        if(!person)return send(res,400,JSON.stringify({success:false,error:"Vérifiez l’adresse e-mail de test."}),"application/json");
        b.tenantID=FIXTURE_TENANT;b.staffId=person.id;
      }
    }
    if(!tenantOk(req.body)||!tenantOk(req.query))return send(res,403,"Tenant de recette uniquement");
    if(!activationBodyAllowed(req,safeRequestPath(req.originalUrl||req.url)))return send(res,403,"Activation fictive depuis Staff installe uniquement");
    next();
  }
  function socketTenantMiddleware(socket,next){
    if(!tenantOk(socket.handshake?.auth)||!tenantOk(socket.handshake?.query))return next(new Error("Tenant de recette uniquement"));
    socket.use((packet,done)=>packet.slice(1).every(tenantOk)?done():done(new Error("Tenant de recette uniquement")));
    next();
  }
  return {middleware,allowSocketRequest,engineMiddleware,tenantMiddleware,socketTenantMiddleware,newCookie,cookieOk,fixtureActivation,recoveryMailer:mailbox.recoveryMailer,clearReset:mailbox.clearReset,activationMailer:mailbox.activationMailer,consumeActivationMail:mailbox.consumeActivationMail};
}
// Default deny. Only scoped Staff push POSTs to approved hosts on 443 when explicitly enabled.
// MongoDB can use only the three known Atlas shard hostnames on 27017.
function socketTarget(args) {
  let a=args[0];
  if(Array.isArray(a))a=a[0];
  if(a&&typeof a==="object")return {host:String(a.host||"").toLowerCase(),port:Number(a.port),path:a.path};
  if(typeof a==="number"&&typeof args[1]==="string")return {host:args[1].toLowerCase(),port:a};
  return {};
}
function allowedSocket(args){const t=socketTarget(args);return !t.path&&t.port===27017&&SHARDS.has(t.host);}
function installEgressGuard(){
  const blocked=()=>{const e=new Error("B9C EXTERNAL INTEGRATION BLOCKED");e.code="B9C_EGRESS_BLOCKED";throw e;};
  const net=require("node:net"), old=net.Socket.prototype.connect;
  net.Socket.prototype.connect=function(...args){if(!allowedSocket(args)&&!push3.allowed(args))return blocked();return old.apply(this,args);};
  for(const mod of ["node:http","node:https"]){const m=require(mod);m.request=blocked;m.get=blocked;}
  const cp=require("node:child_process");for(const v of ["exec","execFile","execSync","execFileSync","spawn","spawnSync","fork"])cp[v]=blocked;
  require("node:dgram").createSocket=blocked;
  globalThis.fetch=async()=>blocked();
}
function deniedRead(e,name){
  const msg=String(e.errmsg||e.message||"");const a="user is not allowed to do action [find] on ["+OTHER_DB+"."+name;
  return e.code===13||(e.code===8000&&e.codeName==="AtlasError"&&(msg===a||msg===a+"]"));
}
// Fixed fixture for the private B9C acceptance environment only.
// No existing document is changed, no delivery, no account activation.
const FIXTURE_ID="ichef-b9c-fixture-v1";
const FIXTURE_TENANT="testenfc";
const FIXTURE_NAME="Restaurant B9C - FICTIF";
const FIXTURE_PEOPLE=Object.freeze([
  {id:"B9C-ALICE",firstName:"Alice",lastName:"Recette",email:"alice.b9c@example.invalid"},
  {id:"B9C-BRUNO",firstName:"Bruno",lastName:"Recette",email:"bruno.b9c@example.invalid"}
]);
const FIXTURE_MODULES=Object.freeze(["admin.html","administration.html","anti-rush.html","assistant-ia.html","bar.html","caissetactile.html","chef-bar.html","chef-patissier.html","chef.html","economat.html","haccp.html","pack-eco.html","portail-client.html","portail-staff.html","pointeuse.html","reservation.html","rh.html","roadmap.html","runner-pass1.html","taches.html","fournisseurs.html","commandes-fournisseurs.html","livraisons-staff.html"]);
function fixtureDocuments() {
  const moduleAccess=Object.fromEntries(FIXTURE_MODULES.map(k=>[k,k==="rh.html"||k==="portail-staff.html"]));
  const tenant={tenantID:FIXTURE_TENANT,__b9cFixture:FIXTURE_ID,clientName:FIXTURE_NAME,
    email:"direction.b9c@example.invalid",phone:"",status:"ACTIF",plan:"BUSINESS",specialite:"cuisine",
    pin:String(crypto.randomInt(100000000,1000000000)),maxScreens:5,maxStaff:2,registeredDevices:[],
    archivedAt:null,isDemoMaster:false,moduleAccess,paymentConfig:{enabled:false,terminals:[]}};
  const directory=FIXTURE_PEOPLE.map(p=>({...p,name:p.firstName+" "+p.lastName,active:true,role:"STAFF",matricule:p.id}));
  // Generate undisclosed internal PINs, no password, trusted device or session.
  const usedPins=new Set();
  const access=directory.map(p=>{let pin;do{pin=String(crypto.randomInt(100000000000,1000000000000));}while(usedPins.has(pin));usedPins.add(pin);return {...p,pin};});
  const [a,b]=FIXTURE_PEOPLE.map(p=>p.id),month="2026-12",date="2026-12-08";
  const node=data=>({data});
  const state={tenantID:FIXTURE_TENANT,__b9cFixture:FIXTURE_ID,activeOrders:{
    SETTINGS_MASTER:node({name:FIXTURE_NAME,currency:"EUR"}),
    STAFF_ACCESS:node(access),DIRECTORY_MASTER:node(directory),
    TIMESHEETS_MASTER:node({[month]:{
      [a]:{"1":{status:"conge"},"8":{status:"present",s1:"08:00-16:00",pause:30}},
      [b]:{"8":{status:"present",s1:"09:00-15:00",pause:30}}}}),
    PLANNING_PUBLICATIONS_MASTER:node({[month]:{status:"published"}}),
    RH_TIMESHEET_REAL:node({months:{[month]:{staff:{
      [a]:{days:{"08":{date,rawWorkedHours:7,workedHours:7.5,correction:{correctedAt:"2026-12-10T12:00:00Z",previousWorkedHours:7,correctedWorkedHours:7.5,reason:"Correction fictive Alice",correctedBy:"RH Recette"}}}},
      [b]:{days:{"08":{date,rawWorkedHours:5.5,workedHours:5.5}}}
    }}}}),
    PUNCHES_MASTER:node([
      {id:"B9C-A-IN",staffId:a,type:"ENTRÉE",timestamp:Date.parse("2026-12-08T07:00:00Z")},
      {id:"B9C-A-OUT",staffId:a,type:"SORTIE",timestamp:Date.parse("2026-12-08T14:30:00Z")},
      {id:"B9C-B-IN",staffId:b,type:"ENTRÉE",timestamp:Date.parse("2026-12-08T08:00:00Z")},
      {id:"B9C-B-OUT",staffId:b,type:"SORTIE",timestamp:Date.parse("2026-12-08T14:00:00Z")}
    ]),
    RH_CHANGE_HISTORY:node([{id:"B9C-A-CORR",staffId:a,type:"TIMESHEET_CORRECTION",date,timestamp:"2026-12-10T12:00:00Z",previousWorkedHours:7,correctedWorkedHours:7.5,reason:"Correction fictive Alice",actor:"RH Recette"}]),
    STAFF_REQUESTS:node([{id:"B9C-A-REQ",staffId:a,type:"conge",startDate:"2026-12-01",endDate:"2026-12-01",status:"ACCEPTED",createdAt:"2026-11-27T10:00:00Z",decidedAt:"2026-11-28T10:00:00Z"}]),
    REQUESTS_MASTER:node([]),PLANNING_VERSIONS_MASTER:node([])
  }};
  return {tenant,state};
}
async function fixtureExisting(collection) {
  const rows=await collection.find({tenantID:FIXTURE_TENANT}).limit(2).toArray();
  must(rows.length<=1,"Doublon tenant B9C - intervention requise");
  if(rows.length)must(rows[0].__b9cFixture===FIXTURE_ID,"Document testenfc non marque - aucune modification");
  return rows[0]||null;
}
async function ensureFixture(db,ObjectId) {
  must(db.databaseName===DB,"Initialisation B9C refusee hors base de test");
  const tenants=db.collection("tenants"), states=db.collection("appstates");
  // Check both collections before writing anything. Refuse an existing unmarked tenant/state.
  const oldTenant=await fixtureExisting(tenants),oldState=await fixtureExisting(states);
  const checkTenant=t=>must(t&&t.clientName===FIXTURE_NAME&&t.email==="direction.b9c@example.invalid"&&t.isDemoMaster===false,"Tenant B9C non conforme - aucune modification");
  const checkState=s=>must(s&&s.activeOrders&&Array.isArray(s.activeOrders.STAFF_ACCESS?.data)&&Array.isArray(s.activeOrders.DIRECTORY_MASTER?.data)&&s.activeOrders.STAFF_ACCESS.data.length===FIXTURE_PEOPLE.length&&s.activeOrders.DIRECTORY_MASTER.data.length===FIXTURE_PEOPLE.length&&FIXTURE_PEOPLE.every(p=>["STAFF_ACCESS","DIRECTORY_MASTER"].every(k=>s.activeOrders[k].data.some(r=>r.id===p.id&&r.email===p.email))),"Identites B9C non conformes - aucune modification");
  if(oldTenant)checkTenant(oldTenant);
  if(oldState)checkState(oldState);
  const {tenant,state}=fixtureDocuments();
  // Fixed _id prevents concurrent bootstrap inserts even before unique tenantID indexes exist.
  const insertIfMissing=async(collection,existing,doc,check,id)=>{
    if(existing)return;
    try{await collection.insertOne({_id:id,...doc});}
    catch(e){if(e?.code!==11000)throw e;const recovered=await fixtureExisting(collection);must(recovered,"Conflit initialisation B9C");check(recovered);}
  };
  const ids=["b9c-fixture-v1-appstate","b9c-fixture-v1-tenant"].map(s=>crypto.createHash("sha256").update(s).digest("hex").slice(0,24));
  // No upsert of unknown data; state precedes tenant. A partially completed seed can be resumed.
  await insertIfMissing(states,oldState,state,checkState,new ObjectId(ids[0]));
  await insertIfMissing(tenants,oldTenant,tenant,checkTenant,new ObjectId(ids[1]));
  checkState(await fixtureExisting(states));
  checkTenant(await fixtureExisting(tenants));
}

// The only simulated component is transport of the real, device-bound OTP.
// Never send to an external service; the private mailbox is in process memory.
const INVITE_ACTOR="B9C-FIXTURE-V1";
const INVITE_RE=/^b9c-fixture-[A-Za-z0-9_-]{24}$/;
const ACTIVATION_REQUEST="/api/staff/activation/email/request";
const ACTIVATION_COMPLETE="/api/staff/activation/complete";
function fixtureActivation(row,email){
  if(row?.createdById==='B9F1B-DEVICE')return row.tenantID==='testenfc'&&row.staffId==='B9C-ALICE'&&email==='alice.b9c@example.invalid'&&
    /^b9f1b-[A-Za-z0-9_-]{24}$/.test(row.activationId)&&/^[a-f0-9]{64}$/.test(row.activatedDeviceHash);
  return row?.tenantID===FIXTURE_TENANT&&row.createdById===INVITE_ACTOR&&
    typeof row.activationId==="string"&&INVITE_RE.test(row.activationId)&&
    FIXTURE_PEOPLE.some(p=>p.id===row.staffId&&p.email===email);
}
function activationBodyAllowed(req,p){
  if([resetRequestF,resetConfirmF].includes(p)){
    const b=req.body||{};
    return req.method==='POST'&&req.headers?.['x-ichef-pwa']==='standalone'&&
      b.recoveryV352===true&&!!b.deviceId&&b.deviceId===req.headers['x-ichef-device']&&
      !!b.publicKeyJwk&&!b.newPin&&(p===resetRequestF?b.email===addressF:typeof b.newPassword==='string');
  }
  if(![ACTIVATION_REQUEST,ACTIVATION_COMPLETE].includes(p))return true;
  const b=req.body||{};
  if(req.method!=="POST"||req.headers?.["x-ichef-pwa"]!=="standalone"||b.smart!==true||
     typeof b.deviceId!=="string"||!b.deviceId||b.deviceId.length>180||
     req.headers?.["x-ichef-device"]!==b.deviceId||
     b.token||b.activationCode||b.newPin)return false;
  if(b.smartChallenge!==undefined){
    if(typeof b.smartChallenge!=="string"||!/^smart1\.[A-Za-z0-9_-]{16,80}\.[a-f0-9]{64}$/.test(b.smartChallenge))return false;
    if(b.tenantID!==undefined||b.staffId!==undefined)return false;
    return p===ACTIVATION_REQUEST||typeof b.newPassword==="string";
  }
  return p===ACTIVATION_REQUEST&&isTestTenant(b.tenantID)&&FIXTURE_PEOPLE.some(person=>person.id===b.staffId);
}
function fixtureMailIdentity(row,email){
  // Explicitly validate the immutable fields from an invitation selected by real business logic.
  return fixtureActivation(row,email)?{staffId:row.staffId,activationId:row.activationId,email}:null;
}
function makeFixtureMailbox(clock=()=>Date.now()){
  const delivered=new Map();
  const sender="recette.b9c@example.invalid";
  function activationMailer(row,email){
    const id=fixtureMailIdentity(row,email);
    if(!id)return null;
    let pending=null;
    return {user:sender,transporter:{async sendMail(msg){
      const match=String(msg?.text||"").match(/^Votre code de vérification iCHEF Staff : ([0-9]{6})$/m);
      must(msg?.to===id.email&&msg.from==="iCHEF Staff <"+sender+">"&&msg.subject==="iCHEF Staff — Code de vérification"&&match&&!pending,"Transport de recette refuse");
      pending=match[1];
      return {accepted:[id.email],rejected:[]};
    }},confirm(code,expiresAt){
      const until=new Date(expiresAt).getTime(),now=clock();
      must(pending!==null&&same(pending,code)&&Number.isFinite(until)&&until>now&&until<=now+600000,"Confirmation OTP recette refusee");
      delivered.set(id.staffId,{...id,code:pending,until});pending=null;
    }};
  }
  function consumeActivationMail(row,email){
    const id=fixtureMailIdentity(row,email);
    if(id&&delivered.get(id.staffId)?.activationId===id.activationId)delivered.delete(id.staffId);
    if(id?.staffId===brunoF.staffId)statusF="Compte activé · Mot de passe oublié avec "+addressF;
  }
  function entries(){
    const now=clock();
    for(const [id,item] of delivered)if(item.until<=now)delivered.delete(id);
    return FIXTURE_PEOPLE.map(p=>({id:p.id,email:p.email,code:delivered.get(p.id)?.code||null}));
  }
  function html(){
    return '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Boîte de recette B9C</title><body style="font:16px system-ui;background:#101820;color:#fff;max-width:650px;margin:8vh auto;padding:24px"><h1>Boîte e-mail de recette B9C</h1><p>Transport simulé. Aucun e-mail réel. Codes temporaires des deux comptes fictifs uniquement.</p><p>B9F.1A · Bruno au démarrage · '+statusF+'</p>'+entries().map(p=>'<section style="border:1px solid #53616b;padding:20px;margin:16px 0"><strong>'+p.id+'</strong><p>'+p.email+'</p><p style="font-size:24px;letter-spacing:3px">'+(p.code||'Aucun code actif')+'</p></section>').join('')+'<p><a style="color:#c7e9ff" href="/__b9c/mailbox">Actualiser la boîte</a></p><p><a style="color:#c7e9ff" href="/">Retour au banc</a></p></body></html>';
  }
  function recoveryMailer(tenantID,staffId,email,resetId,code,expiresAt){
    must(tenantID===brunoF.tenantID&&staffId===brunoF.staffId&&email===addressF&&/^[0-9]{6}$/.test(code),"Destinataire de recette invalide");
    const until=+expiresAt;
    return {user:sender,transporter:{async sendMail(msg){
      must(msg.to===addressF&&msg.text.includes("Votre code iCHEF Staff est : "+code+"\n")&&until>clock()&&until<=clock()+600000,"Transport local refusé");
      delivered.set(staffId,{id:staffId,resetId,code,until});
      return {accepted:[addressF],rejected:[]};
    }}};
  }
  function clearReset(id){if(delivered.get(brunoF.staffId)?.resetId===id)delivered.delete(brunoF.staffId);}
  return {activationMailer,consumeActivationMail,entries,html,recoveryMailer,clearReset};
}
function inviteHmac(secret,value){
  return crypto.createHmac("sha256",secret).update("ICHEF_STAFF_ACTIVATION_V1|"+value).digest("hex");
}
function makeFixtureInvitation(person,ObjectId,secret,now=new Date()){
  const activationId="b9c-fixture-"+crypto.randomBytes(18).toString("base64url");
  const id=sha("b9c-fixture-v1-invite-"+person.id).slice(0,24);
  const expiresAt=new Date(now.getTime()+7*86400000);
  const code=crypto.randomBytes(8).toString("hex").toUpperCase();
  return {_id:new ObjectId(id),activationId,tenantID:FIXTURE_TENANT,staffId:person.id,
    tokenHash:inviteHmac(secret,activationId+"|"+crypto.randomBytes(32).toString("base64url")),
    shortCodeHash:inviteHmac(secret,FIXTURE_TENANT+"|"+person.id+"|"+code),
    createdById:INVITE_ACTOR,createdByName:"RH Recette B9C",createdByRole:"MANAGER",
    createdAt:now,expiresAt,cleanupAt:new Date(expiresAt.getTime()+90*86400000),
    usedAt:null,revokedAt:null,lockedAt:null,lockedBy:"",lastWhatsappSentAt:null,lastEmailSentAt:null,
    emailOtpCodeHash:"",emailOtpSentCount:0,emailOtpSentAt:null,emailOtpExpiresAt:null,
    emailOtpDeviceHash:"",emailOtpAddressHash:"",emailOtpFailures:0,emailOtpLockAt:null,emailOtpLockBy:"",
    emailSentCount:0,lastEmailHash:"",emailSendLockedAt:null,emailSendLockedBy:"",emailVerifiedAt:null,
    activatedDeviceHash:"",whatsappVerifiedAt:null};
}
async function ensureFixtureInvitations(db,ObjectId,secret,names){
  must(db.databaseName===DB,"Invitations refusees hors base de test");
  const col=db.collection(names.activation);
  const lookup=p=>({tenantID:FIXTURE_TENANT,staffId:p.id});
  const validate=(row,p)=>must(fixtureActivation(row,p.email)&&/^[a-f0-9]{64}$/.test(row.tokenHash)&&/^[a-f0-9]{64}$/.test(row.shortCodeHash),"Invitation de recette non marquee ou divergente");
  const rows=await Promise.all(FIXTURE_PEOPLE.map(p=>col.find({...lookup(p),createdById:{$ne:"B9F1B-DEVICE"}}).limit(2).toArray()));
  for(let i=0;i<rows.length;i++){
    must(rows[i].length<=1,"Invitations de recette multiples");
    if(rows[i][0])validate(rows[i][0],FIXTURE_PEOPLE[i]);
    else{
      // A removed invite must not re-open an already activated identity.
      const p=FIXTURE_PEOPLE[i];
      const [password,device]=await Promise.all([db.collection(names.password).findOne(lookup(p)),db.collection(names.device).findOne(lookup(p))]);
      must(!password&&!device,"Identite deja activee sans invitation marquee");
    }
  }
  for(let i=0;i<rows.length;i++){
    if(rows[i].length)continue;
    const p=FIXTURE_PEOPLE[i];
    try{await col.insertOne(makeFixtureInvitation(p,ObjectId,secret));}
    catch(e){if(e?.code!==11000)throw e;const found=await col.find({...lookup(p),createdById:{$ne:"B9F1B-DEVICE"}}).limit(2).toArray();must(found.length===1,"Conflit invitation B9C");validate(found[0],p);}
  }
}

// B9E.1A • Configuration privée au démarrage uniquement, sans route de réinitialisation.
function readDirectionPin(env){
  if(!Object.hasOwn(env,PIN_NAME))return undefined;
  const value=env[PIN_NAME];
  must(typeof value==="string"&&/^[1-9][0-9]{8}$/.test(value)&&!/^([0-9])\1{8}$/.test(value)
       &&value!=="123456789"&&value!=="987654321","PIN Direction de recette invalide. Utiliser neuf chiffres aleatoires sans zero initial.");
  return value;
}
async function configureDirection(db,value){
  must(db.databaseName===DB,"Base de recette B9C requise");
  if(value===undefined)return "non configure - acces existant conserve";
  readDirectionPin({[PIN_NAME]:value});
  const tenants=db.collection("tenants");
  const t=await fixtureExisting(tenants);
  const state=await fixtureExisting(db.collection("appstates"));
  const identity={tenantID:FIXTURE_TENANT,__b9cFixture:FIXTURE_ID,clientName:FIXTURE_NAME,
    email:"direction.b9c@example.invalid",isDemoMaster:false,status:"ACTIF"};
  must(t&&t._id&&Object.entries(identity).every(([k,v])=>t[k]===v)&&typeof t.pin==="string","Etablissement fictif non conforme");
  const staff=state?.activeOrders?.STAFF_ACCESS?.data;
  must(Array.isArray(staff)&&staff.length===2&&FIXTURE_PEOPLE.every(p=>staff.some(m=>m.id===p.id&&m.email===p.email)),
       "Comptes de recette non conformes");
  must(!staff.some(m=>String(m.pin||"").trim()===value),"Choisir un autre PIN Direction de recette");
  if(same(t.pin,value))return "deja configure";
  const result=await tenants.updateOne({...identity,_id:t._id,pin:t.pin},{$set:{pin:value}},
    {upsert:false,writeConcern:{w:"majority"}});
  must(result.matchedCount===1&&result.modifiedCount===1,"Configuration Direction interrompue. Verifier la concurrence.");
  return "mis a jour";
}
async function preflight(mongoose,uri,directionPin) {
  const srv=await require("node:dns").promises.resolveSrv("_mongodb._tcp."+CLUSTER);
  must(srv.length===3&&new Set(srv.map(x=>x.name.toLowerCase())).size===3&&srv.every(x=>x.port===27017&&SHARDS.has(x.name.toLowerCase())),"Atlas SRV inattendu");
  const c=new mongoose.mongo.MongoClient(uri,{tls:true,serverSelectionTimeoutMS:20000});
  const name="__b9c_preflight_"+crypto.randomUUID().replaceAll("-","");
  try{
    await c.connect();
    await c.db(DB).collection(name).findOne({_id:name});
    let denied=false;
    try{await c.db(OTHER_DB).collection(name).findOne({_id:name});}catch(e){if(!deniedRead(e,name))throw e;denied=true;}
    must(denied,"Isolation B9B non confirmee");
    console.log("B9E.12 RH - interface et API de recette");
    console.log("B9C PREFLIGHT ATLAS OK - lecture B9C, lecture B9B refusee");
    await ensureFixture(c.db(DB),mongoose.mongo.ObjectId);
    console.log("B9C FIXTURE OK - etablissement et identites fictifs, historique decembre 2026");
    const plural=mongoose.pluralize();
    must(typeof plural==="function","Pluralisation mongoose inattendue");
    await ensureFixtureInvitations(c.db(DB),mongoose.mongo.ObjectId,process.env.ICHEF_SESSION_SECRET,{
      activation:plural("IchefStaffActivation"),password:plural("IchefStaffPasswordV307"),device:plural("IchefStaffTrustedDevice")
    });
    const database=c.db(DB);
    const inv=await database.collection(plural("IchefStaffActivation")).findOne(brunoF);
    const pass=await database.collection(plural("IchefStaffPasswordV307")).findOne(brunoF,{projection:{_id:1}});
    statusF=!fixtureActivation(inv,addressF)||inv.revokedAt?'Invitation indisponible':
      inv.usedAt&&pass?'Compte activé · Mot de passe oublié avec '+addressF:
      pass||inv.usedAt?'État incohérent · vérifier avec RH':
      new Date(inv.expiresAt)<=new Date()?'Invitation expirée · renouvellement nécessaire':
      inv.emailOtpSentCount>=8?'Limite d’envoi atteinte':'Première connexion · testenfc / B9C-BRUNO';
    console.log("B9F.1A • Diagnostic de recette disponible dans la boîte");
    console.log("B9C INVITATIONS RECETTE OK - Alice et Bruno, invitations non reinitialisees");
    console.log("B9E.1A Direction TEST - "+await configureDirection(c.db(DB),directionPin));
  }finally{await c.close();}
}
function configurePush3(enabled,load=require){
  if(!enabled){
    console.info('[B9F.6I] PUSH_OFF');
    return 'PUSH_OFF';
  }
  let issue='PUSH_MODULE_MISSING';
  for(const entry of ['./.b9f3/node_modules/web-push','./node_modules/web-push','web-push']){
    try{
      const lib=load(entry);
      if(typeof lib?.generateRequestDetails!=='function'||typeof lib?.generateVAPIDKeys!=='function'){
        issue='PUSH_MODULE_INVALID';continue;
      }
      push3.start(lib,require('node:https').request);
      console.info('[B9F.6I] PUSH_READY');
      return 'PUSH_READY';
    }catch(e){
      if(e?.code!=='MODULE_NOT_FOUND')issue='PUSH_INIT_FAILED';
    }
  }
  push3.unavailable(issue);
  console.warn('[B9F.6I] '+issue+' | Portail maintenu sans Web Push');
  return issue;
}
async function main(){
  const cfg=checkEnv(process.env);iceConfigF();
  delete process.env[PIN_NAME];delete process.env.ICHEF_B9E6_NAME;delete process.env.ICHEF_B9E6_SECRET;
  verifySource(ROOT);
  const dest=fs.mkdtempSync(path.join(ROOT,".b9c-runtime-"));
  buildRuntime(ROOT,dest);
  setupEnv(cfg);
  configurePush3(process.env.ICHEF_B9F_PUSH==='TEST'||process.argv.includes('--push-test'));
  installEgressGuard();
  // Load actual dependency only after egress restrictions.
  const mongoose=require("mongoose");
  await preflight(mongoose,process.env.MONGO_URI,cfg.directionPin);
  delete cfg.directionPin;
  module.exports.runtime=makeGate(cfg.gate,()=>mongoose.connection.readyState===1&&mongoose.connection.name===DB);
  require(path.join(dest,"server.js"));
}
async function selftest(){
  const root=process.argv[3]?path.resolve(process.argv[3]):ROOT;
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"b9c-runtime-test-"));
  let n=0;function test(label,f){f();n++;console.log("OK",label);}
  try{
    test("60 empreintes sources",()=>verifySource(root));
    test("copie isolee",()=>buildRuntime(root,tmp));
    const staff1=fs.readFileSync(path.join(tmp,'staff/portail-staff.html'),'utf8');
    test("B9C.1 libelles RH",()=>{
      const label=require('node:vm').runInNewContext('('+staff1.match(/function b9cLabel[^]*?\n}/)[0]+')');
      assert.equal(label('TO_VERIFY'),'À vérifier');assert.equal(label('CREATED'),'Créée');assert.equal(label('ACCEPTED'),'Acceptée');
    });
    test("B9C.1 operations isolees",()=>{
      for(const url of ['/api/ops/tasks','/api/ops/deliveries'])for(const method of ['GET','POST','PUT'])assert(!allowedRoute(method,url));
      assert(staff1.includes('hors périmètre du test B9C.'));assert(!staff1.includes('const boot=()=>{wireInternalNav()'));
    });
    test("B9C.1 onglet RH actif",()=>{
      let selected=[];const links=['documents','historique'].map(id=>({getAttribute:()=>('#'+id),classList:{toggle:(k,on)=>{if(on)selected.push(id)}},setAttribute(){},removeAttribute(){}}));
      require('node:vm').runInNewContext('('+staff1.match(/function b9cSelectSection[^]*?\n}/)[0]+')',{document:{querySelectorAll:()=>links}})('historique');assert.deepEqual(selected,['historique']);
    });
    test("B9C.2 Discussions : sections distinctes",()=>{
      const group=require('node:vm').runInNewContext('('+staff1.match(/function staffChatChannelGroup[^]*?\n}/)[0]+')');
      assert.deepEqual([{type:'CUSTOM',id:'rh:demo'},{type:'ALL'},{type:'DEPARTMENT'},{groupKind:'OFFICIAL'},{groupKind:'PRIVATE'},{type:'DIRECT'}].map(group),['RH','TEAM','TEAM','TEAM','GROUP','PRIVATE']);
    });
    test("B9C.2 Discussions : commandes uniques",()=>{
      for(const id of ['new-btn','group-btn','more','input','send','emoji','video'])assert.equal(staff1.split('id="staff-chat-'+id+'"').length,2);
    });
    test("sources originales inchangées",()=>verifySource(root));
    test("aucune URL de production dans la copie active",()=>{
      for(const file of Object.keys(HASHES).filter(x=>!EXCLUDED.has(x)&&/\.(?:html|js|json|css|webmanifest)$/.test(x))){
        const s=fs.readFileSync(path.join(tmp,file),"utf8");
        assert(!/https?:\/\/(?:tableau-system\.onrender\.com|(?:os\.|staff\.|www\.)?ichef\.ch)(?![a-z0-9.-])/i.test(s),file);
      }
    });
    test("syntaxe serveur original transforme",()=>{const out=require("node:child_process").spawnSync(process.execPath,["--check",path.join(tmp,"server.js")],{encoding:"utf8"});assert.equal(out.status,0,out.stderr);});
    test("variables legacy refusees",()=>assert.throws(()=>checkEnv({RENDER_EXTERNAL_URL:RENDER_SERVICE,ICHEF_B9C_STAGE_PASSWORD:"test-only-123456789",ICHEF_B9C_STAGE_GATE_SECRET:"test-only-012345678901234567890123456789",MONGO_URI:"prohibited"})));
    test("adresse service non-probe",()=>assert.throws(()=>checkEnv({RENDER_EXTERNAL_URL:"https://tableau-system.onrender.com"})));
    test("mot de passe encode et DB fixe",()=>{const u=mongoUri("fake!@/#?password");assert(u.includes("fake!%40%2F%23%3Fpassword@"+CLUSTER+"/"+DB));});
    test("chemins et endpoints sensibles bloques",()=>{for(const p of ["/server.js","/database.json","/package.json","/api/master/clients/create","/api/staff/activation/email/request","/api/rh/nfc/v357","/api/staff/notifications/v308/config","/api/payments/config/read"])assert(!allowedRoute("GET",p),p);for(const p of ["/../server.js","/%2e%2e/server.js","//server.js"])assert.equal(safeRequestPath(p),null);});
    test("historique et RH accessibles apres garde",()=>{assert(allowedRoute("GET","/api/staff/personal-history/v365i-b9c"));assert(allowedRoute("GET","/rh.html"));assert(allowedRoute("GET","/staff/portail-staff.html"));});
    const gate=makeGate("fake-secret-for-local-test-0123456789",()=>true);
    test("Chablais : portail, installation, domaine et ancien lien",()=>{
      const legacy=new URL(RENDER_SERVICE).host;
      assert.equal(mockHttp("GET","/",{host:legacy}).res.headers.location,ORIGIN+"/");
      assert.equal(mockHttp("GET","/staff/portail-staff.html",{}).res.headers.location,"/staff/__b9c/login");
      assert(mockHttp("GET","/staff/__b9c/login",{}).res.body.includes('action="/staff/__b9c/login"'));
      assert.equal(mockHttp("GET","/",{host:"ichef.ch"}).res.statusCode,403);
      const form={origin:ORIGIN,"content-type":"application/x-www-form-urlencoded"};
      const data="gate=fake-secret-for-local-test-0123456789&area=staff";
      assert.equal(mockHttp("POST","/__b9c/login",{...form,host:legacy},data).res.statusCode,403);
      assert.equal(mockHttp("POST","/__b9c/login",{...form,origin:RENDER_SERVICE},data).res.statusCode,403);
      const result=mockHttp("POST","/staff/__b9c/login",form,data).res;
      assert.equal(result.headers.location,"/staff/portail-staff.html?tenantID=testenfc");
      const cookie=result.headers["set-cookie"].split(";")[0];
      assert(mockHttp("GET",result.headers.location,{cookie}).next);
      assert(mockHttp("GET","/",{cookie}).res.body.includes("Installer iCHEF Staff"));
      assert(mockHttp("GET","/staff/installer-staff.html?tenantID=testenfc",{cookie}).next);
      assert(staff1.includes("CHABLAIS · CONNEXION PERSONNELLE"));
      assert(fs.readFileSync(path.join(tmp,"server.js"),"utf8").includes('const origin="'+ORIGIN+'",rpID='));
    });
    test("cookie signe, absent, modifie et expire",()=>{const v=gate.newCookie();const req=(x)=>({headers:{cookie:COOKIE+"="+x}});assert(gate.cookieOk(req(v)));assert(!gate.cookieOk({headers:{}}));assert(!gate.cookieOk(req(v+"x")));assert(!gate.cookieOk(req(gate.newCookie(Date.now()-9*3600000))));});
    function mockHttp(method,url,headers,body,handler=gate.middleware) {
      const EventEmitter=require("node:events");
      const req=Object.assign(new EventEmitter(),{method,url,headers:{host:HOST,...headers},destroy(){}});
      const res={statusCode:200,headers:{},body:"",setHeader(k,v){this.headers[k.toLowerCase()]=v;},end(v=""){this.body=String(v);this.ended=true;}};
      let next=false;
      handler(req,res,()=>next=true);
      if(body!==undefined){req.emit("data",Buffer.from(body));req.emit("end");}
      return {req,res,next};
    }
    test("HTTP garde, API interdite, tenant et origine",()=>{
      const v=gate.newCookie(), headers={cookie:COOKIE+"="+v};
      assert.equal(mockHttp("GET","/rh.html",{}).res.statusCode,303);
      assert.equal(mockHttp("GET","/api/staff/personal-history/v365i-b9c",{}).res.statusCode,403);
      assert.equal(mockHttp("GET","/api/master/clients/create",headers).res.statusCode,404);
      assert.equal(mockHttp("GET","/rh.html?tenantID=autre",headers).res.statusCode,403);
      assert.equal(mockHttp("GET","/api/staff/personal-history/v365i-b9c",headers).next,true);
      assert.equal(mockHttp("POST","/api/staff/login",{...headers,origin:"https://tableau-system.onrender.com"}).res.statusCode,403);
      assert.equal(mockHttp("POST","/api/staff/login",{...headers,origin:ORIGIN}).next,true);
      assert(!mockHttp("GET","/rh.html",headers).req.headers.cookie.includes(COOKIE));
      assert.equal(mockHttp("GET","/__b9c/health",{}).res.body,"B9C READY");
    });
    test("login du banc, cookie securise, secret non retourne",()=>{
      const login={"origin":ORIGIN,"content-type":"application/x-www-form-urlencoded"};
      const secret="fake-secret-for-local-test-0123456789";
      const r=mockHttp("POST","/__b9c/login",login,"gate="+encodeURIComponent(secret)).res;
      assert.equal(r.statusCode,303);assert(r.headers["set-cookie"].includes("Secure; HttpOnly; SameSite=Strict"));
      assert(!r.headers["set-cookie"].includes(secret));assert(!r.body.includes(secret));
      assert.equal(mockHttp("POST","/__b9c/login",login,"gate=mauvais").res.statusCode,403);
      assert.equal(mockHttp("POST","/__b9c/login",{...login,origin:"https://other.invalid"},"gate="+secret).res.statusCode,403);
    });
    test("formulaires navigateur : origine locale et logout, origine externe ou nulle refusee",()=>{
      const secret="fake-secret-for-local-test-0123456789";
      const form={origin:ORIGIN,"sec-fetch-site":"same-origin","content-type":"application/x-www-form-urlencoded"};
      const loginPage=mockHttp("GET","/__b9c/login",{}).res;
      assert.equal(loginPage.headers["referrer-policy"],"same-origin");
      const login=mockHttp("POST","/__b9c/login",form,"gate="+encodeURIComponent(secret)).res;
      assert.equal(login.statusCode,303);
      const cookie=login.headers["set-cookie"].split(";")[0];
      assert.equal(mockHttp("GET","/",{cookie}).res.headers["referrer-policy"],"same-origin");
      const logout=mockHttp("POST","/__b9c/logout",{...form,cookie}).res;
      assert.equal(logout.statusCode,303);assert(logout.headers["set-cookie"].includes("Max-Age=0"));
      for(const origin of ["null","https://other.invalid",undefined])assert.equal(mockHttp("POST","/__b9c/login",{...form,origin},"gate="+secret).res.statusCode,403);
      assert.equal(mockHttp("POST","/__b9c/login",{...form,"sec-fetch-site":"cross-site"},"gate="+secret).res.statusCode,403);
    });
    test("tenant JSON bloque sans modifier auth metier",()=>{const req={body:{tenantID:"autre"},query:{}};let code;const res={setHeader(){},end(){code=this.statusCode}};gate.tenantMiddleware(req,res,()=>{throw Error("bypass")});assert.equal(code,403);assert(tenantOk({tenantID:"testenfc"}));assert(tenantOk({tenantID:"TESTENFC"}));assert(!tenantOk({tenantID:["testenfc","autre"]}));});
    test("Socket.IO exige le cookie et une origine valide",()=>{const v=gate.newCookie();let x;gate.allowSocketRequest({headers:{}},(_,a)=>x=a);assert.equal(x,false);gate.allowSocketRequest({headers:{host:HOST,cookie:COOKIE+"="+v,origin:ORIGIN}},(_,a)=>x=a);assert.equal(x,true);gate.allowSocketRequest({headers:{host:HOST,cookie:COOKIE+"="+v,origin:"https://tableau-system.onrender.com"}},(_,a)=>x=a);assert.equal(x,false);});
    test("egress port et hote exacts",()=>{assert(allowedSocket([{host:[...SHARDS][0],port:27017}]));assert(allowedSocket([[{host:[...SHARDS][1],port:27017}]]));assert(!allowedSocket([{host:"api.stripe.com",port:443}]));assert(!allowedSocket([{host:[...SHARDS][0],port:443}]));assert(!allowedSocket([{host:"127.0.0.1",port:27017}]));});
    test("Atlas 8000 non generique",()=>{const name="__test";assert(deniedRead({code:13},name));assert(deniedRead({code:8000,codeName:"AtlasError",errmsg:"user is not allowed to do action [find] on ["+OTHER_DB+"."+name+"]"},name));assert(!deniedRead({code:8000,codeName:"AtlasError",errmsg:"other error"},name));});
    test("service workers sans cache, alertes Staff uniquement",()=>{for(const file of ["staff/sw-staff.js","sw-rh.js","planning-rh/sw.js"]){const s=fs.readFileSync(path.join(tmp,file),"utf8");assert(!s.includes("caches."));assert.equal(s.includes("showNotification"),file==="staff/sw-staff.js");assert(s.includes('cache:"no-store"'));}});
    test("fixture : noms, adresses reservees et aucun droit externe",()=>{
      const {tenant,state}=fixtureDocuments();
      assert.equal(tenant.tenantID,FIXTURE_TENANT);
      assert.equal(tenant.paymentConfig.enabled,false);
      assert.deepEqual(Object.keys(tenant.moduleAccess).filter(k=>tenant.moduleAccess[k]).sort(),["portail-staff.html","rh.html"]);
      assert.equal(state.activeOrders.DIRECTORY_MASTER.data.length,2);
      for(const p of state.activeOrders.STAFF_ACCESS.data){assert(p.email.endsWith("@example.invalid"));assert(/^\d{12}$/.test(p.pin));assert.equal(p.password,undefined);assert.equal(p.trustedDevice,undefined);}
      assert.equal(new Set(state.activeOrders.STAFF_ACCESS.data.map(p=>p.pin)).size,2);
      assert(!state.activeOrders.DIRECTORY_MASTER.data.some(p=>p.pin));
      assert.equal(state.activeOrders.TIMESHEETS_MASTER.data["2026-12"]["B9C-ALICE"]["8"].s1,"08:00-16:00");
      assert.equal(state.activeOrders.RH_TIMESHEET_REAL.data.months["2026-12"].staff["B9C-BRUNO"].days["08"].workedHours,5.5);
      assert(allowedRoute("POST",ACTIVATION_REQUEST));
      assert(allowedRoute("POST",ACTIVATION_COMPLETE));
      assert(!allowedRoute("POST","/api/staff/activation/whatsapp/request"));
    });
    test("projection de l'historique fictif avec le vrai code B9C",()=>{
      const src=fs.readFileSync(path.join(root,"server.js"),"utf8").replace(/\r\n/g,"\n");
      const extract=name=>{const m=src.match(new RegExp("function "+name+"\\([^]*?\\n\\}"));assert(m,name);return m[0];};
      const block=src.match(/\/\/ B9C BEGIN\n([^]*?)\/\/ B9C END/);assert(block);
      const ctx=require("node:vm").createContext({Date,Intl,console,app:{get(){}},cleanString:v=>String(v||"").trim().toLowerCase()});
      require("node:vm").runInContext(["ichefStaffRhParseTime","ichefStaffRhPlanningHours"].map(extract).join("\n")+"\n"+block[1]+"\nthis.project=ttB9cProject;",ctx);
      const {state}=fixtureDocuments();
      const project=id=>JSON.parse(JSON.stringify(ctx.project(state.activeOrders,id,"2026-12",[],Date.parse("2026-12-29T12:00:00Z"))));
      const a=project("B9C-ALICE"), b=project("B9C-BRUNO");
      assert.deepEqual(a.totals,{planned:7.5,raw:7,retained:7.5});
      assert.deepEqual(b.totals,{planned:5.5,raw:5.5,retained:5.5});
      assert.equal(a.punches.length,2);assert.equal(b.punches.length,2);
      assert.equal(a.corrections.length,1);assert.equal(b.corrections.length,0);
      assert(!JSON.stringify(b).includes("Correction fictive Alice"));
    });
    test("PWA : manifeste authentifie, origine et identite B9C fixes",()=>{
      const read=rel=>fs.readFileSync(path.join(tmp,rel),"utf8");
      const manifest=JSON.parse(read("staff/manifest-staff.json"));
      assert.equal(manifest.id,"/staff/b9c-staging");
      assert.equal(manifest.name,"iCHEF Staff · Chablais (test)");
      const start=new URL(manifest.start_url,ORIGIN);
      assert.equal(start.origin,ORIGIN);assert(start.pathname.startsWith(manifest.scope));
      assert.equal(start.searchParams.get("tenantID"),FIXTURE_TENANT);assert.equal(start.searchParams.get("source"),"pwa");
      for(const file of ["staff/portail-staff.html","staff/installer-staff.html"]){
        const html=read(file);
        assert(html.includes('<link rel="manifest" href="/staff/manifest-staff.json?v=341-b9c3" crossorigin="use-credentials">'));
        assert(html.includes("B9C TEST - DONNEES FICTIVES"));
      }
      for(const icon of manifest.icons){const u=new URL(icon.src,ORIGIN);assert.equal(u.origin,ORIGIN);assert(allowedRoute("GET",u.pathname));assert(fs.existsSync(path.join(tmp,u.pathname.slice(1))));}
      assert.equal(mockHttp("GET","/staff/manifest-staff.json",{}).res.statusCode,403);
      assert.equal(mockHttp("GET","/staff/manifest-staff.json",{cookie:COOKIE+"="+gate.newCookie()}).next,true);
      assert(!allowedRoute("GET","/iCHEF-Staff.apk"));
      const portal=read("staff/portail-staff.html");
      assert(portal.includes("("+b9cStaffInstallSupport.toString()+")();"));
      const original=fs.readFileSync(path.join(root,"staff/portail-staff.html"),"utf8").replace(/\r\n/g,"\n");
      for(const name of ["ichefIsStandalonePwa","ichefStandaloneRequiredForThisDevice","ichefPwaHeaders"]){
        const m=original.match(new RegExp("function "+name+"\\([^]*?\\n\\}"));assert(m);assert(portal.includes(m[0]),name);
      }
      assert(portal.includes("window.__b9cInstallStaff()"));
    });
    function mockInstall(){
      const events={},handlers={},elements=Object.fromEntries(["staffPwaRequiredInstall","staffPwaInstallActionV227","staffPwaManualInstructionsV227"].map(id=>[id,{hidden:true,addEventListener(n,fn){handlers[n]=fn;}}]));
      const window={addEventListener(n,fn){events[n]=fn;}};
      const document={getElementById:id=>elements[id],addEventListener(n,fn){events[n]=fn;}};
      const ctx=require("node:vm").createContext({window,document});
      const portal=fs.readFileSync(path.join(tmp,"staff/portail-staff.html"),"utf8");
      require("node:vm").runInContext("("+b9cStaffInstallSupport.toString()+")();",ctx);
      const click=portal.match(/document\.getElementById\('staffPwaRequiredInstall'\)\?\.addEventListener\('click',\(\)=>window\.__b9cInstallStaff\(\)\);/);
      assert(click);require("node:vm").runInContext(click[0],ctx);events.DOMContentLoaded();
      return {events,elements,click:()=>handlers.click()};
    }
    async function asyncUiTest(label,f){await f();n++;console.log("OK",label);}
    await asyncUiTest("installation native declenchee exactement au clic, confirmation respectee",async()=>{
      const m=mockInstall();let prevented=0,prompts=0;
      m.events.beforeinstallprompt({preventDefault(){prevented++;},prompt(){prompts++;return Promise.resolve({outcome:"accepted"});}});
      assert.equal(prevented,1);assert.equal(prompts,0);
      assert.equal(m.elements.staffPwaRequiredInstall.textContent,"INSTALLER iCHEF STAFF B9C");
      await m.click();assert.equal(prompts,1);assert(m.elements.staffPwaRequiredInstall.disabled);
      assert(m.elements.staffPwaInstallActionV227.textContent.includes("Installation acceptée"));
      await m.click();assert.equal(prompts,1);m.events.appinstalled();
      assert.equal(m.elements.staffPwaRequiredInstall.textContent,"APPLICATION B9C INSTALLÉE");
    });
    await asyncUiTest("sans invite native : aide locale, pas de faux succes",async()=>{
      const m=mockInstall();await m.click();
      assert(!m.elements.staffPwaManualInstructionsV227.hidden);
      assert(m.elements.staffPwaInstallActionV227.textContent.includes("ne propose pas encore"));
      assert(!m.elements.staffPwaRequiredInstall.disabled);
    });
    await asyncUiTest("refus de l'utilisateur : aucun nouveau prompt automatique, nouvel evenement possible",async()=>{
      const m=mockInstall();let prompts=0;
      m.events.beforeinstallprompt({preventDefault(){},prompt(){prompts++;return Promise.resolve(undefined);},userChoice:Promise.resolve({outcome:"dismissed"})});
      await m.click();assert.equal(prompts,1);assert(!m.elements.staffPwaRequiredInstall.disabled);assert(!m.elements.staffPwaManualInstructionsV227.hidden);
      await m.click();assert.equal(prompts,1);
      m.events.beforeinstallprompt({preventDefault(){},prompt(){prompts++;return Promise.resolve({outcome:"accepted"});}});
      await m.click();assert.equal(prompts,2);
    });
    await asyncUiTest("double clic et erreur du navigateur : protection et aide",async()=>{
      const m=mockInstall();let prompts=0,fail;
      m.events.beforeinstallprompt({preventDefault(){},prompt(){prompts++;return new Promise((_,reject)=>fail=reject);}});
      const first=m.click();await m.click();assert.equal(prompts,1);
      fail(new Error("mock browser refusal"));await first;
      assert(!m.elements.staffPwaRequiredInstall.disabled);assert(!m.elements.staffPwaManualInstructionsV227.hidden);
    });
    // Simulate exact Mongo operations, no network / mongoose load during build.
    class TestObjectId{constructor(id){assert(/^[a-f0-9]{24}$/.test(id));this.id=id;}}
    const mockDb=(databaseName=DB,initial={})=>{
      const docs={tenants:[],appstates:[],...initial},writes=[];
      return {databaseName,docs,writes,collection(name){
        assert(["tenants","appstates"].includes(name));
        return {find(q){assert.deepEqual(q,{tenantID:FIXTURE_TENANT});return {limit(n){assert.equal(n,2);return {async toArray(){return docs[name].filter(d=>d.tenantID===q.tenantID).slice(0,n);}};}};},
          async insertOne(doc){assert.equal(doc.tenantID,FIXTURE_TENANT);assert.equal(doc.__b9cFixture,FIXTURE_ID);assert(!docs[name].some(x=>x.tenantID===doc.tenantID));docs[name].push(doc);writes.push(name);}
        };
      }};
    };
    async function asyncTest(label,f){await f();n++;console.log("OK",label);}
    await asyncTest("initialisation strictement B9C, reprise sans modification",async()=>{
      const db=mockDb();await ensureFixture(db,TestObjectId);assert.deepEqual(db.writes,["appstates","tenants"]);
      const snapshot=JSON.stringify(db.docs);await ensureFixture(db,TestObjectId);assert.equal(JSON.stringify(db.docs),snapshot);assert.equal(db.writes.length,2);
    });
    await asyncTest("aucune ecriture sur B9B ou autre base",async()=>{
      for(const name of [OTHER_DB,"admin","production"]){const db=mockDb(name);await assert.rejects(ensureFixture(db,TestObjectId));assert.equal(db.writes.length,0);}
    });
    await asyncTest("document existant non marque : echec avant toute ecriture",async()=>{
      for(const name of ["tenants","appstates"]){const db=mockDb(DB,{[name]:[{tenantID:FIXTURE_TENANT,unknown:true}]});await assert.rejects(ensureFixture(db,TestObjectId));assert.equal(db.writes.length,0);}
    });
    await asyncTest("doublon et fixture modifiee : refus sans ecrire",async()=>{
      const {tenant,state}=fixtureDocuments();
      const db1=mockDb(DB,{tenants:[tenant,{...tenant}]});
      await assert.rejects(ensureFixture(db1,TestObjectId));assert.equal(db1.writes.length,0);
      const db2=mockDb(DB,{appstates:[{...state,activeOrders:{}}]});
      await assert.rejects(ensureFixture(db2,TestObjectId));assert.equal(db2.writes.length,0);
    });
    await asyncTest("reprise apres insertion partielle",async()=>{
      const {state}=fixtureDocuments();const db=mockDb(DB,{appstates:[state]});
      const snapshot=JSON.stringify(state);await ensureFixture(db,TestObjectId);
      assert.deepEqual(db.writes,["tenants"]);assert.equal(JSON.stringify(db.docs.appstates[0]),snapshot);
    });
    test("activation : deux POST seulement, PWA et identites strictes",()=>{
      for(const path of [ACTIVATION_REQUEST,ACTIVATION_COMPLETE]){
        for(const method of ["GET","HEAD","PUT","PATCH","DELETE","OPTIONS"])assert(!allowedRoute(method,path));
        assert(allowedRoute("POST",path));
      }
      for(const path of ["/api/staff/activation/inspect","/api/staff/activation/whatsapp/request","/api/staff/activation/create","/api/staff/pin-reset/request"])assert(!allowedRoute("POST",path));
      const req={method:"POST",headers:{"x-ichef-pwa":"standalone","x-ichef-device":"device-local"},body:{smart:true,deviceId:"device-local",tenantID:"TESTENFC",staffId:"B9C-ALICE"}};
      assert(activationBodyAllowed(req,ACTIVATION_REQUEST));
      for(const change of [{tenantID:"production"},{staffId:"UNKNOWN"},{staffId:"alice.b9c@example.invalid"},{smart:false},{token:"token"},{activationCode:"code"},{deviceId:"different"}])assert(!activationBodyAllowed({...req,body:{...req.body,...change}},ACTIVATION_REQUEST));
      assert(!activationBodyAllowed({...req,headers:{...req.headers,"x-ichef-pwa":"browser"}},ACTIVATION_REQUEST));
      assert(!activationBodyAllowed(req,ACTIVATION_COMPLETE));
      const ticket="smart1.b9c-fixture-"+ "a".repeat(24)+"."+"b".repeat(64);
      const completion={...req,body:{smart:true,smartChallenge:ticket,deviceId:"device-local",newPassword:"not-real-X!"}};
      assert(activationBodyAllowed(completion,ACTIVATION_COMPLETE));
      assert(!activationBodyAllowed({...completion,body:{...completion.body,staffId:"B9C-ALICE"}},ACTIVATION_COMPLETE));
      // The shape check is not authorization: the original route verifies the signature and OTP.
    });
    test("transport seul transforme, controles reels conserves et cookie local",()=>{
      const original=fs.readFileSync(path.join(root,"server.js"),"utf8").replace(/\r\n/g,"\n");
      const transformed=fs.readFileSync(path.join(tmp,"server.js"),"utf8").replace(/\r\n/g,"\n");
      const start="app.post('/api/staff/activation/complete'";
      const end="        await lockedRow.save();";
      const exact=original.slice(original.indexOf(start),original.indexOf(end,original.indexOf(start))+end.length);
      assert(exact.includes("ichefStaffActivationSafeEqual(expectedCodeHash,credential.row.emailOtpCodeHash)"));
      assert(exact.includes("ichefStaffPasswordWriteV307"));
      assert(exact.includes("IchefStaffTrustedDevice"));
      assert(exact.includes("ichefStaffRequestIsPwa(req)"));
      assert(transformed.includes(rewrite(exact.slice(0,exact.indexOf('const identityMode=smartMode?')))));
      assert(transformed.includes('if(passwordModeForActivationV307&&!pairingF){'));
      assert(transformed.includes('const pinUpdated=pairingF ||'));
      assert(transformed.includes('!await ichefStaffPasswordCheckV307(newPasswordV307,prevF)'));
      assert(transformed.includes("mail.confirm(code,expiresAt);"));
      assert(transformed.indexOf("mail.confirm(code,expiresAt);")>transformed.indexOf("Invitation expirée pendant l’envoi."));
      assert(transformed.includes("await lockedRow.save();\n        __b9cStage.consumeActivationMail(lockedRow,verifiedEmail);"));
      assert(transformed.includes("if(!__b9cStage.fixtureActivation(row,email))return null;"));
      const portal=fs.readFileSync(path.join(tmp,"staff/portail-staff.html"),"utf8");
      assert(!/credentials:\s*'omit'/.test(portal));
      assert(portal.match(/async function staffActivationApi\([^]*?\n\}/)[0].includes("credentials:'same-origin'"));
      assert(portal.includes("Authorization"));
    });
    test("boite OTP authentifiee, pas de cache et pas d'acces externe",()=>{
      assert.equal(mockHttp("GET","/__b9c/mailbox",{}).res.statusCode,403);
      const headers={cookie:COOKIE+"="+gate.newCookie()};
      const r=mockHttp("GET","/__b9c/mailbox",headers).res;
      assert.equal(r.statusCode,200);
      assert(r.body.includes("B9C-ALICE"));
      assert(r.body.includes("Aucun code actif"));
      assert.equal(r.headers["cache-control"],"no-store, private");
      assert.equal(mockHttp("GET","/__b9c/mailbox",{...headers,origin:"https://elsewhere.invalid"}).res.statusCode,403);
      assert.equal(mockHttp("POST","/__b9c/mailbox",{...headers,origin:ORIGIN}).res.statusCode,404);
    });
    await asyncTest("OTP fictif : publication apres confirmation, destinataire exact, expiration, consommation",async()=>{
      let now=Date.now();
      const mail=makeFixtureMailbox(()=>now);
      const a=makeFixtureInvitation(FIXTURE_PEOPLE[0],TestObjectId,"local-test",new Date(now));
      const b=makeFixtureInvitation(FIXTURE_PEOPLE[1],TestObjectId,"local-test",new Date(now));
      const email=FIXTURE_PEOPLE[0].email;
      assert.equal(mail.activationMailer(a,"real@example.com"),null);
      assert.equal(mail.activationMailer({...a,tenantID:OTHER_DB},email),null);
      assert.equal(mail.activationMailer({...a,createdById:"other"},email),null);
      assert.equal(mail.activationMailer(b,email),null);
      const m=mail.activationMailer(a,email);
      const msg={to:email,from:"iCHEF Staff <"+m.user+">",subject:"iCHEF Staff — Code de vérification",text:"Bonjour Alice,\n\nVotre code de vérification iCHEF Staff : 012345\n\nFICTIF"};
      await assert.rejects(m.transporter.sendMail({...msg,to:"real@example.com"}));
      await assert.rejects(m.transporter.sendMail({...msg,text:"un message arbitraire"}));
      assert.deepEqual(await m.transporter.sendMail(msg),{accepted:[email],rejected:[]});
      assert(!mail.html().includes("012345"));
      assert.throws(()=>m.confirm("999999",new Date(now+600000)));
      assert.throws(()=>m.confirm("012345",new Date(now+600001)));
      m.confirm("012345",new Date(now+600000));
      assert.equal(mail.entries()[0].code,"012345");
      assert.equal(mail.entries()[1].code,null);
      mail.consumeActivationMail(b,FIXTURE_PEOPLE[1].email);
      assert.equal(mail.entries()[0].code,"012345");
      mail.consumeActivationMail(a,email);
      assert.equal(mail.entries()[0].code,null);
      const m2=mail.activationMailer(a,email);
      await m2.transporter.sendMail(msg);m2.confirm("012345",new Date(now+600000));
      now+=600001;
      assert.equal(mail.entries()[0].code,null);
    });
    const names={activation:"activation",password:"password",device:"device"};
    function invitationDb(databaseName=DB,docs={activation:[],password:[],device:[]}){
      const writes=[];
      return {databaseName,writes,docs,collection(name){
        assert(Object.hasOwn(docs,name),name);
        const matching=q=>docs[name].filter(row=>row.tenantID===q.tenantID&&row.staffId===q.staffId);
        return {find(q){return {limit(n){return {async toArray(){return matching(q).slice(0,n);}};}};},
          async findOne(q){return matching(q)[0]||null;},
          async insertOne(row){assert.equal(name,names.activation);assert.equal(row.tenantID,FIXTURE_TENANT);assert(!matching(row).length);docs[name].push(row);writes.push(row.staffId);}
        };
      }};
    }
    await asyncTest("invitations de recette : deux insertions marquees, aucun reset ou secret retourne",async()=>{
      const db=invitationDb();
      await ensureFixtureInvitations(db,TestObjectId,"local-secret",names);
      assert.deepEqual(db.writes,["B9C-ALICE","B9C-BRUNO"]);
      for(const row of db.docs.activation){assert(INVITE_RE.test(row.activationId));assert.equal(row.expiresAt-row.createdAt,7*86400000);assert.equal(row.emailOtpCodeHash,"");assert.equal(row.usedAt,null);assert(/^[a-f0-9]{64}$/.test(row.tokenHash));assert(!JSON.stringify(row).includes("local-secret"));}
      db.docs.activation[0].usedAt=new Date();db.docs.activation[1].expiresAt=new Date(0);
      const snapshot=JSON.stringify(db.docs);
      await ensureFixtureInvitations(db,TestObjectId,"local-secret",names);
      assert.equal(JSON.stringify(db.docs),snapshot);assert.equal(db.writes.length,2);
    });
    await asyncTest("invitations : aucune ecriture sur autre base, document inconnu ou identite deja activee",async()=>{
      const db=invitationDb(OTHER_DB);await assert.rejects(ensureFixtureInvitations(db,TestObjectId,"local-secret",names));assert(!db.writes.length);
      for(const name of ["activation","password","device"]){
        const bad=invitationDb();bad.docs[name].push({tenantID:FIXTURE_TENANT,staffId:"B9C-BRUNO"});
        await assert.rejects(ensureFixtureInvitations(bad,TestObjectId,"local-secret",names));assert(!bad.writes.length);
      }
    });

    console.log("B9C STAGING SELF-TEST OK : "+n+" controles hors ligne; pas de connexion Atlas ni demarrage iCHEF.");
  }finally{fs.rmSync(tmp,{recursive:true,force:true});}
}
const push3=makePush3();
module.exports={push3,api:makeApi(),runtime:null,buildRuntime,fixtureDocuments,makeGate};
if(require.main===module){
  if(process.argv[2]==="--self-test")selftest().catch(e=>{console.error("B9C SELF-TEST REFUSED:",e.b9cSafeMessage||e.name,e.code||"");process.exit(1);});
  else main().catch(e=>{console.error("B9C START REFUSED:",e.b9cSafeMessage||e.name,e.code||"");process.exit(1);});
}

// One in-memory room, two fixture accounts, no persistent signalling.
// Optional staging-only STUN and coturn REST. Never send the signing secret to a browser.
function iceConfigF(env=process.env){
 const stun=env.ICHEF_B9F_STUN_URL,turn=env.ICHEF_B9F_TURN_URL,secret=env.ICHEF_B9F_TURN_SECRET;
 const servers=[];
 if(stun){
  must(/^stun:[a-z0-9.-]+:\d{1,5}$/i.test(stun),'Adresse STUN B9F invalide');
  servers.push({urls:stun});
 }
 if(turn||secret){
  must(/^turns?:[a-z0-9.-]+:\d{1,5}(\?transport=(udp|tcp))?$/i.test(turn||'')&&secret?.length>=32,'Configuration TURN B9F incomplète');
  const username=(Math.floor(Date.now()/1000)+2100)+':'+crypto.randomUUID();
  servers.push({urls:turn,username,credential:crypto.createHmac('sha1',secret).update(username).digest('base64')});
 }
 return servers;
}
function mountVideoD(app,AppState,staffSession) {
 const ids=['B9C-ALICE','B9C-BRUNO'],tenantID='testenfc';
 const channelId='direct:'+sha(tenantID+'|'+ids.join('|')).slice(0,24);
 let room=null;
 const missed=new Map(ids.map(id=>[id,[]]));
 function finish(){
  if(room&&!room.b){
   const log=missed.get(ids.find(id=>id!==room.a.me));
   push3.fire(tenantID,ids.filter(x=>x!==room.a.me),'MISSED',room.id);
   log.unshift({at:Date.now(),from:room.a.me});
   log.length=Math.min(20,log.length);
  }
  room=null;
 }
 function prune(){
  for(const log of missed.values())while(log.length&&Date.now()-log.at(-1).at>86400000)log.pop();
  const t=Date.now();
  if(room&&(t>room.expires||t-room.a.last>23000||(room.b&&t-room.b.last>23000)))finish();
 }
 setInterval(prune,3000).unref();
 app.post('/api/staff/video/pair',async(req,res)=>{
  res.set('Cache-Control','no-store');
  const deny=(status=403)=>res.status(status).json({success:false,error:'Visio indisponible pour cette session.'});
  const reply=data=>res.json({success:true,...data});
  try{
   const {op,tab,id,sdp}=req.body||{};
   if(AppState.db.name!==DB||req.body?.tenantID!==tenantID||(!['listen','history','clear'].includes(op)&&req.body.channelId!==channelId)||
     !/^[0-9a-f-]{36}$/.test(tab)||typeof tab!=='string'||!['history','clear','listen','shown','sync','invite','accept','end','offer','answer'].includes(op))return deny();
   const me=await staffSession(req);
   if(!ids.includes(me))return deny();
   prune();
   if(op==='listen'&&(!room||room.b||room.a.me===me))return reply({state:'ready'});
   const ch=await AppState.db.collection('staffchatchannels').findOne({tenantID,channelId,type:'DIRECT',groupKind:{$in:['',null]},archived:{$ne:true}},{projection:{participantIds:1}});
   if(!Array.isArray(ch?.participantIds)||ch.participantIds.length!==2||!ids.every(x=>ch.participantIds.includes(x)))return deny();
   if(op==='clear')missed.set(me,[]);
   if(op==='history'||op==='clear')return reply({missed:missed.get(me)});
   const key=sha(JSON.stringify([me,req.headers['x-ichef-device'],req.headers.authorization,tab]));
   prune();
   const now=Date.now(),seat={me,key,last:now};
   if(op==='listen'){
    if(!room||room.b||room.a.me===me)return reply({state:'ready'});
    return reply({state:'ring',silent:push3.silent(me,'CALL'),id:room.id,channelId,from:room.a.me});
   }
   if(op==='invite'){
    if(room)return reply({state:'busy'});
    room={id:crypto.randomUUID(),a:seat,b:null,expires:now+35000};
    push3.fire(tenantID,ids.filter(x=>x!==me),'CALL',room.id);
   }
   if(!room||(op!=='invite'&&room.id!==id))return reply({state:'gone'});
   const r=room,caller=r.a.key===key;
   if(!caller&&!r.b&&r.a.me!==me){
    if(op==='sync')return reply({state:'ring',id:r.id});
    if(id!==r.id)return deny();
    if(op==='shown'){r.shown=true;return reply({state:'notified'});}
    if(op==='accept'){r.b=seat;r.expires=now+30*60*1000;}
    else if(op==='end'){room=null;return reply({state:'gone'});}
    else return deny();
   }
   if(!caller&&r.b?.key!==key)return op==='sync'?reply({state:'gone'}):deny();
   if(!['sync','invite'].includes(op)&&r.id!==id)return deny();
   if(op==='end'){finish();return reply({state:'gone'});}
   if(op==='offer'||op==='answer'){
    if(!r.b||caller!==(op==='offer')||r[op]||(!caller&&!r.offer)||typeof sdp!=='string'||!sdp.startsWith('v=0')||sdp.length>100000)return deny();
    r[op]=sdp;
   }
   const mine=caller?r.a:r.b,other=caller?r.b:r.a;
   mine.last=now;
   if(op==='sync'&&r.b&&req.body.ice!==undefined){
    const list=req.body.ice;
    if(id!==r.id||!Array.isArray(list)||list.length>48||list.some(x=>!x||typeof x.candidate!=='string'||!/^candidate:[^\r\n]{1,1000}$/.test(x.candidate)||
     !(x.sdpMid===null||typeof x.sdpMid==='string'&&x.sdpMid.length<=32)||!Number.isInteger(x.sdpMLineIndex)||x.sdpMLineIndex<0||x.sdpMLineIndex>1))return deny();
    mine.ice=list.map(({candidate,sdpMid,sdpMLineIndex})=>({candidate,sdpMid,sdpMLineIndex}));
   }
   const extra=r.b&&op==='sync'?{count:mine.ice?.length||0,ice:other.ice||[],iceServers:req.body.setup===true?iceConfigF():undefined}:{};
   return reply({...extra,state:r.b?'paired':'waiting',shown:!!r.shown,id:r.id,remote:req.body.received===true?undefined:(caller?r.answer:r.offer)});
  }catch(_){return deny(503);}
 });
}

function staffVisioD(){
 const el=k=>document.getElementById('staff-video-'+k), tab=crypto.randomUUID();
 let call=null,busy=false,timer,ctx,ring,serial=0,paused=false,alertTimer;
 const badge=document.createElement('button');
 badge.id='visioE';badge.type='button';badge.hidden=true;
 badge.style.cssText='position:fixed;bottom:calc(76px + env(safe-area-inset-bottom));right:12px;z-index:2147483600;max-width:90vw;white-space:normal;background:#132928;color:#a2f5d8;border:1px solid #548779;padding:10px 14px;border-radius:14px;font:600 13px system-ui;cursor:pointer';
 document.body.appendChild(badge);
 let ready=false;
 function badgeText(text,ms=0){
  clearTimeout(alertTimer);badge.textContent=text;badge.hidden=!!call||!text;
  if(ms)alertTimer=setTimeout(()=>{badge.hidden=true},ms);
 }
 function button(id,label,parent,fn){
  const b=document.createElement('button');
  b.type='button';b.id='staff-video-'+id;b.textContent=label;b.onclick=fn;
  b.style.cssText='background:#162426;color:#f6faf9;border:1px solid #435453;border-radius:12px;padding:9px 12px;font:600 13px system-ui;cursor:pointer;min-height:44px';
  parent.append(b);return b;
 }
 const dialog=document.createElement('dialog');
 dialog.style.cssText='background:#10181a;color:white;border:1px solid #384f50;border-radius:20px;width:min(88vw,400px);font:15px system-ui;max-height:75dvh;padding:18px;box-sizing:border-box';
 dialog.innerHTML='<strong>Appels manqués</strong><p>24 dernières heures · 20 appels maximum. Effacés au redémarrage du serveur.</p><div></div>';
 document.body.append(dialog);
 const logBox=dialog.querySelector('div');
 const clearLog=()=>{logBox.replaceChildren();if(dialog.open)dialog.close()};
 dialog.onclose=()=>logBox.replaceChildren();
 let logSerial=0;
 async function history(op){
  const me=staffChatSelfId(),n=++logSerial;
  if(!requireStaffSession()||call)return;
  logBox.textContent='Chargement…';
  if(!dialog.open)dialog.showModal();
  try{
   const d=await request({},op);
   if(n!==logSerial||!dialog.open||!requireStaffSession()||staffChatSelfId()!==me)return;
   logBox.textContent=d.missed.length?'':'Aucun appel manqué.';
   for(const x of d.missed){
    const row=document.createElement('p');
    row.textContent=(x.from==='B9C-ALICE'?'Alice Recette':'Bruno Recette')+' · '+new Date(x.at).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'});
    logBox.append(row);
   }
  }catch{if(n===logSerial)logBox.textContent='Historique indisponible.'}
 }
 button('clear','Effacer',dialog,()=>{if(confirm('Effacer vos appels manqués ?'))history('clear')});
 button('done','Fermer',dialog,clearLog);
 const alerts=el('enable-alerts');
 const tools=document.createElement('div');
 tools.style.cssText='display:flex;flex-wrap:wrap;gap:6px;align-items:center';
 alerts.after(tools);
 button('history','Appels manqués',tools,()=>history('history'));
 button('notify','Notifications',tools,()=>document.getElementById('ichef-notif-v308-btn')?.click());
 async function alertIncoming(c){
  if(!document.hidden||window.Notification?.permission!=='granted')return;
  try{const alerts=await staffChatApi('/api/staff/b9f3',{method:'POST',body:JSON.stringify({tenantID:'testenfc',op:'count'})});if(alerts.muted?.includes('CALL')||alerts.active)return;}catch{return;}
  try{
   const reg=await navigator.serviceWorker?.getRegistration();
   if(reg?.active&&call===c&&c.phase==='choose'&&document.hidden)
    await reg.showNotification('iCHEF Staff · Chablais (test)',{body:'Appel entrant · Ouvrez iCHEF pour répondre.',tag:'ichef3-CALL'});
  }catch{}
 }
 function closeAlert(){
  navigator.serviceWorker?.getRegistration().then(async r=>{if(r)for(const n of await r.getNotifications({tag:'ichef3-CALL'}))if(n.data?.kind!=='MISSED')n.close()}).catch(()=>{});
 }
 el('remote').style.cssText='object-fit:contain;height:100%;min-height:0;position:absolute;inset:0';
 const info=document.createElement('div');
 info.style.cssText='text-align:center;font:13px system-ui;color:#a6e7dc;background:#102121;padding:6px;overflow-wrap:anywhere';
 el('controls').before(info);
 const flip=button('flip','Retourner caméra',el('controls'),()=>changeSource(false));
 const share=button('share','Partager écran',el('controls'),()=>changeSource(true));
 el('controls').append(el('hangup'));
 function refresh(c){
  if(c!==call)return;
  const live=(c.connected||c.screen)&&c.cam;
  flip.hidden=!live||!!c.screen;
  share.hidden=!live||!navigator.mediaDevices?.getDisplayMedia;
  share.textContent=c.screen?'Arrêter le partage':'Partager écran';
  flip.disabled=share.disabled=!!c.changing;
  el('camera').disabled=!!c.screen||!!c.changing;
  info.textContent=[c.screen?'Écran partagé · caméra remplacée':'',c.note,c.detail].filter(Boolean).join(' · ');
  info.hidden=!info.textContent;
 }
 async function stats(c){
  if(c!==call||!c.connected||c.reading)return;
  c.reading=true;
  try{
   const report=await c.pc.getStats();
   const ts=[...report.values()].filter(x=>x.type==='transport');
   const pair=report.get(ts[0]?.selectedCandidatePairId);
   const relay=pair&&[pair.localCandidateId,pair.remoteCandidateId].some(id=>report.get(id)?.candidateType==='relay');
   c.detail=(ts.length&&ts.every(t=>t.dtlsState==='connected')?'Transport DTLS connecté':'Transport en vérification')+(pair?(relay?' · relais TURN':' · direct'):'');
   refresh(c);
  }catch{}finally{c.reading=false}
 }
 async function changeSource(screen){
  const c=call;
  if(!c||!c.cam||c.changing||(!c.connected&&!c.screen)||(!screen&&c.screen))return;
  const sender=c.pc.getSenders().find(s=>s.track?.kind==='video');
  if(!sender)return;
  c.changing=true;c.note='';refresh(c);
  let stream;
  try{
   if(c.screen){
    const old=c.screen;
    await sender.replaceTrack(c.cam);
    old.stop();c.screen=null;
    if(call===c)el('local').srcObject=c.stream;
    return;
   }
   const back=c.cam.getSettings().facingMode!=='environment';
   stream=screen?await navigator.mediaDevices.getDisplayMedia({video:{width:{ideal:1280},frameRate:{ideal:15}},audio:false}):
    await navigator.mediaDevices.getUserMedia({video:{facingMode:{exact:back?'environment':'user'},width:{ideal:640}},audio:false});
   const next=stream.getVideoTracks()[0];
   if(call!==c||!next)return;
   if(!screen)next.enabled=c.cam.enabled;
   await sender.replaceTrack(next);
   if(call!==c)return;
   if(screen){
    c.screen=next;
    next.onended=()=>{if(call===c&&c.screen===next)changeSource(true)};
    el('local').srcObject=stream;
    if(next.readyState==='ended')queueMicrotask(next.onended);
   }else{
    c.stream.removeTrack(c.cam);c.cam.stop();c.cam=next;c.stream.addTrack(next);
    el('local').srcObject=c.stream;
   }
   stream=null;
  }catch(e){
   if(c.screen&&c.screen.readyState==='ended')return reset(true,'Partage terminé. Caméra indisponible.');
   c.note=screen?'Partage annulé ou indisponible':'Autre caméra indisponible';
  }finally{
   stream?.getTracks().forEach(t=>t.stop());c.changing=false;refresh(c);
  }
 }
 function received(c){
  if(call!==c||c.caller||document.hidden||c.ack||c.sendingAck||!el('call-modal').getClientRects().length)return;
  c.sendingAck=true;
  request(c,'shown').then(d=>{c.ack=d.state==='notified'}).catch(()=>{}).finally(()=>{c.sendingAck=false});
 }
 badge.onclick=()=>{arm();if(ready)cue();else wake();};
 function wake(){if(!paused&&!busy){clearTimeout(timer);loop();}}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){call?.dismiss?.();if(call)received(call);wake();}});
 function peer(){
  const c=window.STAFF_CHAT, ch=c?.channels?.find(x=>x.id===c.currentChannelId);
  const me=staffChatSelfId();
  if(ch?.type!=='DIRECT'||ch.participants?.length!==2||!ch.participants.includes(me)||!['B9C-ALICE','B9C-BRUNO'].every(id=>ch.participants.includes(id)))return null;
  return {channelId:ch.id,name:ch.name,me};
 }
 function update(){const b=el('call-btn');if(b){b.hidden=!peer();b.disabled=!!call;}}
 window.staffVideoUpdateCallButton=update;
 function arm(){
  try{ctx??=new AudioContext();ctx.resume().then(()=>{
    if(ctx.state!=='running')return;
    el('enable-alerts').textContent='Sonnerie activée';
    if(!call&&ready)badgeText('Visio B9F.6I · Sonnerie activée',3500);
  }).catch(()=>{});}catch{}
 }
 function cue(){
  if(ctx?.state!=='running')return;
  const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=680;g.gain.value=.06;
  o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.2);
 }
 function status(s){el('call-status').textContent=s;}
 function request(c,op,sdp){
  return staffChatApi('/api/staff/video/pair',{method:'POST',timeoutMs:7000,body:JSON.stringify({op,tab,setup:!c.pc,ice:op==='sync'&&c.pc&&c.sent!==c.ice.length?c.ice:undefined,received:!!c.pc?.remoteDescription,id:c.id,channelId:c.channelId,tenantID:'testenfc',sdp})});
 }
 function reset(notify=true,msg=''){
  const c=call;if(!c)return;
  c.dismiss?.();c.screen?.stop();info.hidden=true;call=null;serial++;clearInterval(ring);c.restore?.();clearTimeout(c.timeout);
  if(notify&&c.id&&c.me===staffChatSelfId())request(c,'end').catch(()=>{});
  c.stream?.getTracks().forEach(t=>t.stop());c.pc?.close();el('remote').onplaying=null;
  for(const k of ['local','remote'])el(k).srcObject=null;
  el('call-modal').classList.remove('open');el('call-modal').setAttribute('aria-hidden','true');update();
  if(msg)badgeText(msg,6000);
 }
 function open(p,id){
  const c=call={...p,id,caller:!id,phase:'choose'};
  clearLog();info.hidden=flip.hidden=share.hidden=true;badgeText('');serial++;update();el('call-title').textContent=id?p.name+' vous appelle':'Appeler '+p.name;
  status('B9F.6I · Appel individuel');
  el('call-modal').classList.add('open');el('call-modal').setAttribute('aria-hidden','false');
  el('controls').hidden=true;el('incoming-actions').hidden=false;el('choices').hidden=false;
  el('audio').checked=el('video').checked=false;
  el('accept').textContent=id?'Accepter':'Appeler';el('reject').textContent=id?'Refuser':'Annuler';
  el('remote-placeholder').style.display='flex';el('remote-placeholder').textContent='Choisissez le micro ou la caméra avant de continuer.';
  el('local').hidden=true;el('listen').hidden=true;
  if(id){
    const previous=document.title;
    document.title='📹 Appel entrant · iCHEF';
    c.restore=()=>{if(document.title==='📹 Appel entrant · iCHEF')document.title=previous};
    c.dismiss=closeAlert;if(!c.silent){alertIncoming(c);cue();ring=setInterval(cue,2200)}else status('Appel entrant · mode silencieux');
    requestAnimationFrame(()=>received(c));
  }
  c.timeout=setTimeout(()=>{if(call===c&&!c.connected)reset(true,'Appel sans réponse ou connexion impossible.')},60000);
 }
 async function join(){
  const c=call;if(!c||c.phase!=='choose')return;
  const audio=el('audio').checked,video=el('video').checked;
  if(!audio&&!video){status('Sélectionnez au moins le micro ou la caméra.');return;}
  c.dismiss?.();clearInterval(ring);c.restore?.();c.phase='permission';arm();
  el('choices').hidden=true;el('incoming-actions').hidden=true;el('controls').hidden=false;
  el('mute').hidden=!audio;el('camera').hidden=!video;
  for(const k of ['mute','camera']){el(k).disabled=true;el(k).textContent=k==='mute'?'Couper micro':'Couper caméra';}
  status('Autorisez les appareils sélectionnés…');
  try{
   const stream=await navigator.mediaDevices.getUserMedia({audio,video:video?{facingMode:'user',width:{ideal:640},height:{ideal:480}}:false});
   if(call!==c){stream.getTracks().forEach(t=>t.stop());return;}
   c.cam=stream.getVideoTracks()[0];c.stream=stream;el('local').hidden=!video;el('local').srcObject=stream;
   el('mute').disabled=el('camera').disabled=false;
   el('remote-placeholder').textContent='En attente du correspondant…';
   const d=await request(c,c.caller?'invite':'accept');
   if(c!==call){if(d.id&&d.state!=='busy')request({...c,id:d.id},'end').catch(()=>{});return;}
   if(!d.id||d.state==='gone'||d.state==='busy')return reset(false,'Appel terminé ou correspondant occupé.');
   c.id=d.id;c.phase='live';status(c.caller?'Invitation envoyée · en attente de réception…':'Connexion…');
  }catch(e){if(c===call)reset(true,e.name==='NotAllowedError'?'Accès au micro ou à la caméra refusé.':e.message||'Appel impossible.');}
 }
 async function playRemote(c,sound){
  const v=el('remote');
  if(!c||call!==c||!v.srcObject)return;
  v.muted=!sound;
  try{await v.play();}
  catch(e){
   if(call!==c)return;
   v.muted=true;
   el('listen').hidden=false;
   try{await v.play();}catch{if(call===c)status('Touchez Activer le son pour lancer la lecture.');}
  }
  if(call===c)el('listen').hidden=!v.muted||!v.srcObject.getAudioTracks().length&&!v.paused;
 }
 function progress(c){
  if(call!==c)return;
  const pc=c.pc,v=el('remote');
  if(!pc)return;
  const counts=' · pistes réseau '+c.ice.length+' locales / '+c.seen.size+' distantes'+(c.ice.some(x=>x.candidate.includes(' typ relay'))?' · relais disponible':c.relay?' · relais demandé':' · sans relais');
  if(pc.connectionState==='failed'||pc.iceConnectionState==='failed')return status('Échec réseau'+counts);
  if(pc.connectionState==='disconnected')return status('Connexion interrompue…'+counts);
  if(!c.connected)return status((pc.remoteDescription?'Connexion réseau':'Attente de la réponse technique')+counts);
  const video=v.srcObject?.getVideoTracks()[0];
  const visible=video&&!video.muted&&v.videoWidth>0&&!v.paused&&v.readyState>=2;
  el('remote-placeholder').style.display=visible?'none':'flex';
  el('remote-placeholder').textContent=video?'En attente de la première image…':'Appel audio';
  status(visible?'Vidéo reçue':video?'Réseau connecté · attente vidéo':'Réseau connecté · audio');
 }
 async function describe(c,offer,iceServers=[]){
  c.ice=[];c.seen=new Set();c.relay=iceServers.some(x=>x.username);
  const pc=c.pc=new RTCPeerConnection({iceServers,bundlePolicy:'max-bundle'});
  pc.onicecandidate=({candidate:x})=>{
   if(call===c&&x?.candidate&&c.ice.length<48)c.ice.push({candidate:x.candidate,sdpMid:x.sdpMid,sdpMLineIndex:x.sdpMLineIndex??0});
  };
  const remote=new MediaStream(),v=el('remote');
  pc.ontrack=e=>{
   if(c!==call)return;
   remote.addTrack(e.track);
   e.track.onunmute=()=>progress(c);
   if(v.srcObject!==remote){
    v.onplaying=()=>progress(c);
    v.srcObject=remote;
    playRemote(c,true);
   }
  };
  pc.onconnectionstatechange=()=>{
   if(call!==c)return;
   c.connected=pc.connectionState==='connected';
   refresh(c);progress(c);stats(c);
  };
  if(offer)await pc.setRemoteDescription({type:'offer',sdp:offer});
  for(const kind of ['audio','video']){
   const t=c.stream.getTracks().find(x=>x.kind===kind);
   if(t)pc.addTrack(t,c.stream);
   else if(!offer)pc.addTransceiver(kind,{direction:'recvonly'});
  }
  const type=offer?'answer':'offer';
  await pc.setLocalDescription(offer?await pc.createAnswer():await pc.createOffer());
  if(c===call)await request(c,type,pc.localDescription.sdp);
 }
 async function receiveIce(c,list){
  if(!c.pc?.remoteDescription)return;
  for(const x of list||[]){
   if(call!==c)return;
   const key=x.sdpMid+'|'+x.candidate;
   if(c.seen.has(key))continue;
   if(!c.pc.remoteDescription.sdp.includes('a='+x.candidate)){
    try{await c.pc.addIceCandidate(x);}catch{continue;}
   }
   c.seen.add(key);
  }
 }
 async function sync(){
  if(busy)return;
  const c=call, n=serial;
  try{
   const me=staffChatSelfId();
   if(!requireStaffSession()||!['B9C-ALICE','B9C-BRUNO'].includes(me)||c&&me!==c.me){
    if(c)reset(false);ready=false;badgeText('');return;
   }
   if(!c){
    busy=true;
    const d=await request({},'listen');
    if(serial!==n||!requireStaffSession()||me!==staffChatSelfId())return;
    if(!ready){
      ready=true;
      if(ctx?.state==='running')badgeText('Visio B9F.6I · Réception active',4500);
      else badgeText('Visio B9F.6I · Activer la sonnerie');
    }
    if(d.state==='ring'&&d.from!==me&&['B9C-ALICE','B9C-BRUNO'].includes(d.from)){
      open({me,silent:d.silent,channelId:d.channelId,name:d.from==='B9C-ALICE'?'Alice Recette':'Bruno Recette'},d.id);
    }
    return;
   }
   if(c.phase!=='live'&&!(c.phase==='choose'&&!c.caller))return;
   busy=true;const d=await request(c,'sync');
   if(serial!==n||me!==staffChatSelfId())return;
   if(!c.caller&&d.state==='ring')received(c);
   if(c.caller&&d.state==='waiting'&&d.shown)status('Appel affiché chez '+c.name+' · en attente de réponse');
   if(d.state==='gone')return reset(false,'Appel terminé, refusé ou expiré.');
   if(d.state!=='paired'||c.phase!=='live')return;
   if(!c.pc&&(c.caller||d.remote)){status('Connexion…');await describe(c,c.caller?null:d.remote,d.iceServers);}
   else if(c.caller&&d.remote&&!c.pc.remoteDescription)await c.pc.setRemoteDescription({type:'answer',sdp:d.remote});
   if(call===c){c.sent=d.count;await receiveIce(c,d.ice);progress(c);stats(c);}
  }catch(e){
    if(n!==serial)return;
    if(c&&c===call)reset(true,e.message||'Connexion interrompue.');
    else if(!c&&requireStaffSession()){ready=false;badgeText('Réception visio indisponible · '+(e.status?'HTTP '+e.status:'réseau')+' · Réessayer');}
  }
  finally{busy=false;}
 }
 function loop(){if(paused||busy)return;sync().finally(()=>{clearTimeout(timer);if(!paused)timer=setTimeout(loop,call?850:ready?2400:4000)});}
 function toggle(kind,k,label){
  const t=call?.stream?.getTracks().find(t=>t.kind===kind);if(!t)return;
  t.enabled=!t.enabled;el(k).textContent=(t.enabled?'Couper ':'Activer ')+label;
 }
 el('call-btn').onclick=()=>{const p=peer();if(p&&!call){arm();open(p,null);}};
 el('accept').onclick=join;el('enable-alerts').onclick=arm;
 el('listen').onclick=()=>playRemote(call,true);
 for(const k of ['reject','hangup','close'])el(k).onclick=()=>reset();
 el('mute').onclick=()=>toggle('audio','mute','micro');el('camera').onclick=()=>toggle('video','camera','caméra');
 document.addEventListener('pointerdown',arm,{once:true});
 window.addEventListener('pagehide',()=>{paused=true;reset();clearTimeout(timer);});
 window.addEventListener('pageshow',e=>{if(e.persisted){paused=false;wake();}});
 window.addEventListener('ichef:logoutD',()=>{clearLog();reset();serial++;ready=false;badgeText('');});
 update();loop();
}

function makeApi(){
'use strict';
// Serveur de recette B9C exclusivement. Horaires civils d'une même journée.
const {randomUUID,createHash}=require('node:crypto');
const route='/api/rh/timesheet/b9e1';
const database='ichef_time_trust_b9c_test';
const fixture='ichef-b9c-fixture-v1';
const decimalHours=seconds=>Math.round(seconds/36)/100;
function check(ok,error,status=422){
 if(!ok)throw Object.assign(new Error(error),{publicStatus:status});
}
function seconds(t){
 check(typeof t==='string' && /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(t),'Heure attendue au format HH:MM ou HH:MM:SS.');
 const [h,m,s=0]=t.split(':').map(Number);return h*3600+m*60+s;
}
function calculate({services,breaks=[],manualMinutes=null}){
 check(Array.isArray(services)&&services.length>0&&services.length<=24,'Renseignez les services de la journée.');
 check(Array.isArray(breaks)&&breaks.length<=64,'Liste de pauses invalide.');
 const seen=new Set();
 function interval(row,pause){
  check(row&&typeof row==='object','Ligne incomplète.');
  const {start,end,paid}=row;
  if(pause&&!start&&end){
   const t=seconds(end);
   const prior=breaks.flatMap(b=>b&&b!==row?[[b.start,false],[b.end,true]]:[])
    .filter(([v])=>v&&seconds(v)<t).sort((a,b)=>seconds(b[0])-seconds(a[0]))[0];
   check(false,prior?.[1]?'Deux fins de pause successives.':'Fin de pause sans début de pause.');
  }
  check(start&&end,pause?'Pause incomplète. Indiquez la reprise.':'Service incomplet.');
  const a=seconds(start),b=seconds(end);
  check(a!==b&&!seen.has(a)&&!seen.has(b),'Pointage en double.');
  check(a<b,pause?'Fin de pause antérieure au début.':'Fin de service antérieure au début.');
  if(pause)check(typeof paid==='boolean','Indiquez si la pause est rémunérée.');
  seen.add(a);seen.add(b);
  return {start,end,...(pause?{paid}:{}),a,b};
 }
 function sorted(list,pause){
  const rows=list.map(r=>interval(r,pause)).sort((x,y)=>x.a-y.a);
  for(let i=1;i<rows.length;i++){
   const overlap=Math.min(rows[i-1].b,rows[i].b)-rows[i].a;
   check(overlap<=0,(pause?'Deux pauses':'Deux services')+' se chevauchent pendant '+(overlap%60?overlap+' s':overlap/60+' min')+'.');
  }
  return rows;
 }
 const shifts=sorted(services,false),rests=sorted(breaks,true);
 for(const r of rests)check(shifts.some(s=>s.a<r.a&&r.b<s.b),'Pause en dehors des heures de service.');
 const duration=rows=>rows.reduce((n,r)=>n+r.b-r.a,0);
 const presence=duration(shifts),work=presence-duration(rests),paid=duration(rests.filter(r=>r.paid));
 check(manualMinutes===null||(Number.isInteger(manualMinutes)&&manualMinutes>=0&&manualMinutes<=1440),'Total manuel invalide.');
 const retained=manualMinutes===null?work+paid:manualMinutes*60;
 const clean=({a,b,...r})=>r;
 return {services:shifts.map(clean),breaks:rests.map(clean),manualMinutes,
  seconds:{presence,work,paid,unpaid:presence-work-paid,retained},workedHours:decimalHours(retained)};
}
// Les responsables individuels sont identifiés par le serveur, jamais par le formulaire.
function signer(auth,body){
 const named=auth.staff&&auth.staff.id&&(auth.staff.name||auth.staff.nom);
 if(named)return {actor:String(named),account:{kind:'manager',role:String(auth.role||''),staffId:String(auth.staff.id)}};
 if(signatureName||signatureSecret){
  check(signatureName&&signatureName.length<=80&&signatureSecret.length>=16&&signatureSecret!==body.managerPin,'Configuration de signature RH incomplète.',409);
  check(typeof body.signature==='string'&&same(body.signature,signatureSecret),'Signature personnelle RH requise ou incorrecte.',403);
  return {actor:signatureName,account:{kind:'manager',role:'Direction · recette'}};
 }
 return {actor:auth.name||auth.role,account:{kind:'direction',role:String(auth.role||'')}};
}
function exchanges(app,AppState,authorize,staffSession){
 for(const staffSide of [true,false])app.post(staffSide?'/api/staff/b9e6':'/api/rh/b9e6',async(req,res)=>{
  res.set('Cache-Control','private, no-store');
  try{
   const b=req.body||{},tenantID='testenfc';
   check(AppState.db.name===database&&b.tenantID===tenantID,'Recette uniquement.',403);
   check((!staffSide&&b.op==='pending')||['list','send','seen','count9','center9','read9'].includes(b.op),'Action inconnue.');
   let id,author;
   if(staffSide){
    id=await staffSession(req);
    check(['B9C-ALICE','B9C-BRUNO'].includes(id),'Session Staff ou appareil non autorisé.',403);
    check(b.staffId===undefined,'Identité imposée par la session.',403);
    author='Collaborateur';
   }else{
    check(typeof b.managerPin==='string','Connexion RH requise.',401);
    const auth=await authorize(tenantID,b.managerPin,{managerOnly:true});
    check(auth.ok&&auth.isManager,'Accès Direction requis.',403);
    if(b.op==='send'){
     const a=signer(auth,b);
     author=a.account.kind==='direction'?'Direction (accès partagé)':a.actor;
    }
   }
   if(['center9','count9','read9'].includes(b.op)){
    const db=AppState.db,tenantID='testenfc',scope={tenantID,__b9cFixture:fixture};
    const staffIds=staffSide?[id]:['B9C-ALICE','B9C-BRUNO'];
    const state=await AppState.collection.findOne(scope,{projection:Object.fromEntries(['STAFF_REQUESTS','REQUESTS_MASTER','DIRECTORY_MASTER','RH_CHANGE_HISTORY'].map(x=>['activeOrders.'+x+'.data',1]))});
    check(state,'Recette inaccessible.',403);
    const array=k=>Array.isArray(state.activeOrders?.[k]?.data)?state.activeOrders[k].data:[];
    const name=s=>String(array('DIRECTORY_MASTER').find(x=>x.id===s)?.name||s);
    const items=[],countOnly=b.op==='count9';
    const read=db.collection('b9e9_receipts');
    const receipts=staffSide?new Set((await read.find({tenantID,staffId:id},{projection:{_id:1}}).toArray()).map(x=>x._id)):new Set();
    function decision(kind,sid,r,label,body,month){
     const status=String(r.status||'pending').toLowerCase();
     const pending=['pending','en attente','waiting'].includes(status);
     const done=/^(accepted|approved|validated|refused|rejected|denied)$/.test(status);
     if(!pending&&!done)return;
     const at=r.decidedAt||r.processedAt||r.updatedAt||r.createdAt;
     const key=JSON.stringify([tenantID,sid,kind,r.id,month,status,at]);
     items.push({kind,key,sid,name:name(sid),id:r.id,month,at,label,body,active:staffSide?done&&!receipts.has(key):pending,
      status:pending?'En attente':/^(accepted|approved|validated)$/.test(status)?'Acceptée':'Refusée',done});
    }
    const unique=new Map(),time=r=>Math.max(...[r.updatedAt,r.createdAt,r.processedAt,r.decidedAt].map(x=>Date.parse(x)||0));
    for(const r of [...array('STAFF_REQUESTS'),...array('REQUESTS_MASTER')]){
     if(!r?.id||!staffIds.includes(r.staffId)||(r.technicalStaffId&&r.staffId!==r.technicalStaffId)||(r.tenantID&&String(r.tenantID).toLowerCase()!==tenantID))continue;
     const key=r.staffId+'|'+r.id,old=unique.get(key);
     if(!old||time(r)>time(old)||(time(r)===time(old)&&String(r.status).toLowerCase()!=='pending'))unique.set(key,r);
    }
    const fr=v=>String(v||'').split('-').reverse().join('/');
    for(const r of unique.values()){
     const type=String(r.requestType||r.type||'').toUpperCase();
     const label=/VAC|CONG/.test(type)?'Congé':/OFF|REPOS/.test(type)?'Jour de repos':/RECUP/.test(type)?'Récupération':/PLAN/.test(type)?'Planning':'Absence ou demande RH';
     decision('request',r.staffId,r,label,[fr(r.startDate||r.start)+' – '+fr(r.endDate||r.end),r.note||r.comment,r.decisionReason].filter(Boolean).join('\n'));
    }
    const punch=await db.collection('ichefstaffpunchrequests').find({tenantID,staffId:{$in:staffIds}}).toArray();
    for(const g of punch)for(const r of g.requests||[])decision('punch',g.staffId,r,'Oubli de pointage',
     [fr(r.date)+' · '+r.kind+' · '+r.time,r.reason,r.decisionReason].filter(Boolean).join('\n'),g.month);
    if(!staffSide){
     const keys=new Set(array('RH_CHANGE_HISTORY').filter(x=>x.type==='TIMESHEET_CORRECTION'&&staffIds.includes(x.staffId)).map(x=>tenantID+':'+x.staffId+':'+x.id));
     const threads=await db.collection('b9e6_threads').find({tenantID,staffId:{$in:staffIds},version:{$gt:0}},{projection:{messages:{$slice:-1},staffId:1,version:1,rhRead:1}}).toArray();
     for(const t of threads)if(keys.has(t._id)){
      const prefix=tenantID+':'+t.staffId+':';if(!t._id.startsWith(prefix))continue;
      const active=(t.rhRead||0)<t.version+1;
      items.push({kind:'dispute',label:'Désaccord RH',id:t._id.slice(prefix.length),name:name(t.staffId),active,at:t.messages?.[0]?.at,status:active?'En attente des RH':'Réponse RH'});
     }
    }
    const reader=staffSide?id:'__RH__',chat=db.collection('staffchatmessages');
    const channels=await db.collection('staffchatchannels').find({tenantID,type:'CUSTOM',archived:{$ne:true},channelId:{$in:staffIds.map(s=>'rh:'+s)}}).toArray();
    for(const c of channels){
     if(c.groupKind)continue;const sid=c.channelId.slice(3),p=c.participantIds;
     if(!Array.isArray(p)||p.length!==2||!p.includes('__RH__')||!p.includes(sid))continue;
     const match={tenantID,channelId:c.channelId,deletedAt:null,senderStaffId:{$in:[sid,'__RH__']}};
     if(countOnly){match.senderStaffId=staffSide?'__RH__':sid;match.readBy={$ne:reader}}
     const messages=await chat.find(match,{projection:{messageId:1,senderStaffId:1,createdAt:1,text:1,attachments:1,readBy:1}}).sort({createdAt:-1}).toArray();
     for(const m of messages){
      const files=(m.attachments||[]).map(f=>({id:f.attachmentId,name:f.name}));
      const active=m.senderStaffId!==reader&&!(m.readBy||[]).includes(reader);
      const subject=String(m.text||'').replace(/^\[(?:urgent|important)\]\s*/i,'').match(/^\[(planning|absence|congés|pointage|document)\]/i)?.[1]?.toLowerCase();
      const kind=({planning:'planning',absence:'absence','congés':'leaveChat',pointage:'timeChat',document:'document'})[subject]||(files.length?'document':'message');
      items.push({kind,channel:c.channelId,sid,id:m.messageId,name:name(sid),active,at:m.createdAt,body:m.text,files,
       label:({document:'Documents et justificatifs',leaveChat:'Congés et repos · Message',timeChat:'Pointage · Message',message:'Message',planning:'Planning',absence:'Absence'})[kind],
       status:m.senderStaffId===reader?'Envoyé':active?'À lire':'Lu',from:m.senderStaffId==='__RH__'?'Direction / RH':name(sid)});
     }
    }
    if(b.op==='read9'){
     const x=items.find(x=>x.active&&(x.channel?x.channel===b.channel&&x.id===b.id:staffSide&&x.done&&x.key===b.key));
     check(x,'Notification déjà traitée ou inaccessible.',409);
     if(x.channel)await chat.updateOne({tenantID,channelId:x.channel,messageId:x.id,senderStaffId:staffSide?'__RH__':x.sid,deletedAt:null},{$addToSet:{readBy:reader}});
     else await read.updateOne({_id:x.key},{$setOnInsert:{tenantID,staffId:id,at:new Date()}},{upsert:true});
     return res.json({success:true});
    }
    const counts={};
    for(const x of items)if(x.active)counts[x.kind]=(counts[x.kind]||0)+1;
    return res.json({success:true,counts,...(countOnly?{}:{items:items.sort((a,b)=>(Date.parse(b.at)||0)-(Date.parse(a.at)||0))})});
   }
   const state=await AppState.collection.findOne({tenantID,__b9cFixture:fixture},{projection:{'activeOrders.RH_CHANGE_HISTORY.data':1}});
   const hist=state?.activeOrders?.RH_CHANGE_HISTORY?.data;
   check(Array.isArray(hist),'Journal indisponible.',409);
   const rows=hist.filter(h=>h.type==='TIMESHEET_CORRECTION'&&typeof h.id==='string'&&h.id&&['B9C-ALICE','B9C-BRUNO'].includes(h.staffId)&&(!staffSide||h.staffId===id));
   const db=AppState.db.collection('b9e6_threads');
   const key=h=>tenantID+':'+h.staffId+':'+h.id;
   const meta=staffSide?'staffRead':'rhRead';
   if(b.op==='pending'){
    const count=await db.countDocuments({tenantID,_id:{$in:rows.map(key)},version:{$gt:0},
     $expr:{$lt:[{$ifNull:['$rhRead',0]},{$add:['$version',1]}]}});
    return res.json({success:true,count});
   }
   if(b.op!=='list'){
    const h=rows.find(x=>x.id===b.id);
    check(h,'Rectification inaccessible.',404);
    const _id=key(h);
    const old=await db.findOne({_id});
    const n=old?.version||0;
    check(b.version===n,'Nouvelle réponse reçue. Actualisez le journal.',409);
    const change={$set:{[meta]:n+1}};
    if(b.op==='send'){
     check(typeof b.text==='string'&&b.text.trim().length>=3&&b.text.length<=600,'Saisissez entre 3 et 600 caractères.');
     check(staffSide||n>0,'Aucun désaccord à traiter.',409);
     const event={at:new Date().toISOString(),side:staffSide?'staff':'rh',author,text:b.text.trim()};
     change.$push={messages:event};change.$inc={version:1};change.$set[meta]=n+2;
    }else check(staffSide,'Accès refusé.',403);
    if(!old)change.$setOnInsert={tenantID,staffId:h.staffId,...(b.op==='seen'?{version:0}:{})};
    const saved=await db.updateOne({_id,version:n},change,{upsert:!old,writeConcern:{w:'majority'}});
    check(saved.matchedCount||saved.upsertedCount,'Actualisez le journal.',409);
    return res.json({success:true});
   }
   const docs=await db.find({tenantID,...(staffSide?{staffId:id}:{}),_id:{$in:rows.map(key)}}).toArray();
   const index=new Map(docs.map(d=>[d._id,d]));
   function details(x){
    if(!Array.isArray(x?.services)||!Array.isArray(x.breaks))return null;
    return {services:x.services.map(r=>[r.start,r.end]),breaks:x.breaks.map(r=>[r.start,r.end,r.paid===true]),manual:x.manualMinutes!=null};
   }
   const items=rows.map(h=>{
    const t=index.get(key(h)),messages=t?.messages||[],version=t?.version||0;
    return {id:h.id,date:h.date,at:h.timestamp,version,messages,unread:(t?.[meta]||0)<version+1,
     before:h.previousWorkedHours,after:h.correctedWorkedHours,prior:details(h.previous),current:details(h.b9e1),
     ...(!staffSide?{name:h.staffName||h.staffId}:{})};
   }).filter(x=>staffSide||x.version).sort((a,b)=>Date.parse(b.messages.at(-1)?.at||b.at)-Date.parse(a.messages.at(-1)?.at||a.at));
   return res.json({success:true,items,signatureRequired:!staffSide&&!!(signatureName||signatureSecret)});
  }catch(e){res.status(e.publicStatus||409).json({success:false,error:e.publicStatus?e.message:'Échange indisponible. Actualisez avant de réessayer.'})}
 });
}
function mount({app,AppState,authorize,seal,notify,staffSession,access}){
 mountVideoD(app,AppState,staffSession);
 push3.mount(app,AppState,staffSession,access);
 exchanges(app,AppState,authorize,staffSession);
 app.post(route,async(req,res)=>{
  res.set('Cache-Control','no-store');
  try{
   const body=req.body||{}, {tenantID,staffId,date,reason,mode}=body;
   check(AppState.db.name===database&&tenantID==='testenfc','Recette B9C uniquement.',403);
   check(typeof body.managerPin==='string','Authentification requise.',401);
   const auth=await authorize(tenantID,body.managerPin,{managerOnly:true});
   check(auth.ok&&auth.isManager,'Accès Direction requis.',403);
   check(['B9C-ALICE','B9C-BRUNO'].includes(staffId),'Collaborateur de recette inconnu.',404);
   check(['preview','confirm','read'].includes(mode),'Action inconnue.',400);
   check(typeof date==='string'&&/^20\d\d-\d\d-\d\d$/.test(date)&&Number.isFinite(Date.parse(date))&&new Date(date).toISOString().startsWith(date),'Date invalide.');
   const store=AppState.collection,scope={tenantID,__b9cFixture:fixture};
   const state=await store.findOne(scope,{projection:{'activeOrders.RH_TIMESHEET_REAL':1,'activeOrders.PUNCHES_MASTER':1,'activeOrders.RH_CHANGE_HISTORY':1,'activeOrders.DIRECTORY_MASTER':1}});
   const o=state?.activeOrders;
   const person=o?.DIRECTORY_MASTER?.data?.find(p=>p.id===staffId&&p.active!==false);
   check(person,'Collaborateur absent ou inactif.',404);
   const data=o.RH_TIMESHEET_REAL?.data,history=o.RH_CHANGE_HISTORY?.data;
   check(data?.months&&Array.isArray(history)&&Array.isArray(o.PUNCHES_MASTER?.data),'Données de recette incomplètes.',409);
   const month=date.slice(0,7),day=date.slice(-2);
   const m=data.months[month]??{month,status:'TO_VERIFY',staff:{}};
   const staff=m.staff[staffId]??{staffId,staffName:person.name,days:{}};
   const old=staff.days[day]??{date,rawWorkedHours:0,sessions:[],punches:[],anomalies:[]};
   const before=old.workedHours??old.rawWorkedHours??0;
   const previous=old.correction?.b9e1||null;
   const snapshot=createHash('sha256').update(JSON.stringify([staffId,date,o])).digest('hex');
   const paris=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
   if(mode==='read'){
    const punches=o.PUNCHES_MASTER.data.filter(p=>p.staffId===staffId&&Number.isFinite(+p.timestamp))
     .sort((a,b)=>a.timestamp-b.timestamp).map(p=>({local:paris.format(+p.timestamp),type:String(p.type)}))
     .filter(p=>p.local.startsWith(date)).map(p=>({time:p.local.slice(-8),type:p.type}));
    return res.json({success:true,staffId,date,signatureRequired:!!(signatureName||signatureSecret)&&!auth.staff,snapshot,punches,workedHours:before,previous,
     locked:[m,staff,old].some(n=>n.status==='LOCKED'),hasCorrection:!!old.correction,
    history:history.filter(x=>x.staffId===staffId&&x.date===date&&x.type==='TIMESHEET_CORRECTION')});
   }
   if(body.snapshot!==undefined)check(body.snapshot===snapshot,'Feuille modifiée depuis la lecture. Rechargez la journée.',409);
   check(![m,staff,old].some(n=>n.status==='LOCKED'),'Feuille verrouillée. Réouverture préalable requise.',409);
   check(typeof reason==='string'&&reason.trim().length>=3&&reason.length<=300&&!/[<>]/.test(reason),'Motif obligatoire de 3 à 300 caractères.');
   const proposal=calculate(body),{actor,account}=signer(auth,body);
   check(JSON.stringify(previous)!==JSON.stringify(proposal),'Aucune modification à enregistrer.',409);

   const revision=createHash('sha256').update(JSON.stringify([tenantID,staffId,date,actor,account,reason.trim(),proposal,o])).digest('hex');
   const result={success:true,staffId,date,before,proposal,reason:reason.trim(),signedBy:account.kind==='manager'?actor:'Direction (accès partagé)'};
   if(mode==='preview')return res.json({...result,persisted:false,revision});
   check(revision===body.revision,'La proposition ou les données ont changé. Vérifiez à nouveau.',409);
   const timestamp=new Date().toISOString(),after=proposal.workedHours;
   const entry={id:'rhcorr_'+randomUUID(),type:'TIMESHEET_CORRECTION',date,staffId,staffName:person.name,
    timestamp,actor,account,reason:reason.trim(),previousWorkedHours:before,correctedWorkedHours:after,
    message:'Rectification RH '+date+' · '+before+' h → '+after+' h',previous,b9e1:proposal};
   // Copie indépendante afin de conserver les valeurs lues pour le contrôle de concurrence.
   const updated=structuredClone(staff);
   updated.days[day]={...old,status:'TO_VERIFY',workedHours:after,manualWorkedHours:after,
    correction:{reason:entry.reason,previousWorkedHours:before,correctedWorkedHours:after,
     correctedAt:timestamp,correctedBy:actor,id:entry.id,b9e1:proposal}};
   Object.assign(updated,{status:'TO_VERIFY',validatedAt:null,validatedBy:null});
   const days=Object.values(updated.days);
   const sum=k=>Math.round(days.reduce((a,d)=>a+Number(d[k]??0),0)*100)/100;
   updated.totals={...staff.totals,workedHours:sum('workedHours'),rawWorkedHours:sum('rawWorkedHours'),
    daysWithPunches:days.length,validatedDays:days.filter(d=>['VALIDATED','LOCKED'].includes(d.status)).length,
    anomalyCount:days.reduce((a,d)=>a+(d.correction?0:d.anomalies?.length||0),0)};
   const filter={...scope,_id:state._id};
   for(const [k,v] of Object.entries(o))filter['activeOrders.'+k]={$eq:v};
   const root='activeOrders.RH_TIMESHEET_REAL';
   const write=await store.updateOne(filter,{$set:{
    [root+'.data.months.'+month]:{...m,status:'TO_VERIFY',validatedAt:null,validatedBy:null,staff:{...m.staff,[staffId]:updated}},
    [root+'.updatedAt']:timestamp,[root+'.data.generatedAt']:timestamp,
    'activeOrders.RH_CHANGE_HISTORY.updatedAt':timestamp},
    $push:{'activeOrders.RH_CHANGE_HISTORY.data':entry}},{writeConcern:{w:'majority'}});
   check(write.modifiedCount===1,'Modification concurrente. Vérifiez à nouveau.',409);
   let sealed=false,notified=false;
   try{sealed=!!await seal(tenantID,'CORRECT','RH_TIMESHEET',staffId+':'+date,actor,{id:entry.id,workedHours:after,reason:entry.reason})}catch{}
   try{await notify(tenantID,entry);notified=true}catch{}
   return res.json({...result,persisted:true,sealed,notified,historyEntry:entry});
  }catch(e){
   return res.status(e.publicStatus||500).json({success:false,error:e.publicStatus?e.message:'État incertain. Relisez la feuille avant de réessayer.'});
  }
 });
}
return {mount,calculate,route};

}
function editor(){
 const open=document.getElementById('openB9E2');
 if(!open)return;
 const dlg=document.createElement('dialog');
 dlg.style.cssText='padding:0;border:none;border-radius:18px;width:min(840px,96vw);max-height:94dvh;overflow:auto;background:white;margin:auto;color:#182932';
 document.body.append(dlg);
 const host=document.createElement('div');dlg.append(host);
 const ui=host.attachShadow({mode:'open'});
 ui.innerHTML=`<style>
 *{box-sizing:border-box}main{font:14px/1.4 system-ui;color:#172b34;padding:22px}h2{margin:0;font-size:22px}small{color:#48646a}header,.actions,.choose,.line{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
 header{justify-content:space-between}button,input,select{font:inherit;border:1px solid #b9ccce;border-radius:9px;padding:9px;color:inherit;background:white;min-height:42px;min-width:0}
 button{cursor:pointer;font-weight:600}button:hover{border-color:#116957}button:disabled{opacity:.5;cursor:default}
 .primary{background:#116957;color:white;border-color:#116957}.choose{background:#eff5f5;border-radius:12px;padding:12px;margin:14px 0;align-items:end}
 .choose label{flex:1 1 155px}label{display:block;font-weight:600;font-size:13px}label>input:not([type=checkbox]),select{width:100%;display:block;margin-top:4px;font-weight:400;font-size:15px}
 .line{padding:7px 0;border-bottom:1px solid #dae5e5}.line b{flex:0 0 82px}.line label{flex:1 1 110px}
 .line .pay{flex:0 0 118px}input[type=checkbox]{min-height:auto;width:19px;height:19px;vertical-align:middle;accent-color:#116957}
 .line.bad{background:#fff2ec}.line.bad input[type=time]{border:2px solid #be4630}.line button{width:83px;color:#95392f;font-size:13px}.actions{margin:10px 0}details{margin:10px 0;color:#455c63}summary{cursor:pointer;font-weight:600}
 #message:not(:empty),#review:not(:empty){padding:12px;background:#e4f5ee;color:#145344;border-radius:10px;margin:12px 0;font-weight:600;white-space:pre-line}
 #message.error{background:#fff0ea;color:#a03326}#history,#raw{white-space:pre-line;overflow-wrap:anywhere}p{margin:6px 0}
 fieldset{border:0;padding:0;margin:0;min-width:0}fieldset:disabled{opacity:.8}[hidden]{display:none!important}
 @media(max-width:640px){main{padding:12px}.line b{flex-basis:100%}.line label{flex:1 1 42%}.line .pay{flex:1 1 130px}}
 main{padding:14px 18px}h2{font-size:19px}.choose,.actions,details{margin:6px 0}.choose{padding:8px}.line{padding:4px 0}
 #estimate{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:7px 0}
 #estimate div{background:#eff5f5;border-radius:8px;padding:6px 9px;font-size:12px}
 #estimate b{display:block;font-size:16px;font-variant-numeric:tabular-nums}
 #estimate div:last-child{background:#d9f4eb;color:#10594e}
 #message:not(:empty),#review:not(:empty){padding:8px;margin:7px 0}
 @media(max-width:640px){#estimate{grid-template-columns:repeat(2,1fr)}main{padding:10px}.line span{display:none}}
 #journal{border-block:1px solid #dce7e5;padding:8px 0}
 #journalLabel{color:#135c51}
 #history{font-size:13px;color:#233c43}
 #history details{margin:8px 0 0;background:#f4f8f8;border:1px solid #d6e3e2;border-radius:10px;padding:10px;color:inherit}
 #history summary{font-variant-numeric:tabular-nums}
 #history .comparison{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 #history section{background:white;border-radius:7px;padding:9px;border:1px solid #d6e3e2}
 #history section:last-child{background:#e4f5ee;color:#124d43}
 #history strong{display:block;font-size:15px}#history p{margin:4px 0}
 #history small{display:block;margin:5px 0}
 @media(max-width:540px){#history .comparison{grid-template-columns:1fr}}
 </style><main>
 <header><div><small>iCHEF · TIME TRUST · B9E.12 · TEST</small><h2>Rectifier les horaires</h2></div><button id="close">Fermer</button></header>
 <div class="choose"><label>Collaborateur<select id="staff"><option value="B9C-BRUNO">Bruno Recette</option><option value="B9C-ALICE">Alice Recette</option></select></label><label>Journée<input type="date" id="date"></label><button id="read">Charger la journée</button></div>
 <div id="content" hidden><b id="total"></b><div id="estimate" aria-live="polite"></div>
 <details open><summary>Pointages d’origine · heure de Paris</summary><p id="raw"></p></details>
 <details id="journal"><summary id="journalLabel">Historique des rectifications</summary><div id="history"></div></details>
 <fieldset id="fields"><div id="rows"></div>
 <div class="actions"><button id="pause">+ Ajouter une pause</button><button id="service">+ Ajouter un service</button></div>
 <label><input type="checkbox" id="manual"> Fixer le total RH manuellement</label>
 <label id="minutesBox" hidden>Total retenu en minutes<input type="number" min="0" max="1440" id="minutes"></label>
 <label id="signBox" hidden>Signature personnelle RH<input type="password" autocomplete="off" id="signature"></label><label>Motif obligatoire<input id="reason" maxlength="300" placeholder="Ex. Pause oubliée après le déjeuner"></label></fieldset>
 </div><div role="status" id="message"></div><div id="review"></div>
 <div class="actions"><button class="primary" id="check" hidden>Vérifier la rectification</button><button id="back" hidden>Modifier</button><button id="confirm" class="primary" hidden>Confirmer et enregistrer</button></div>
 </main>`;
 const $=id=>ui.getElementById(id);
 let busy=false,loaded=null,draft=null,dirty=false;
 function message(t,error=false){$('message').textContent=t;$('message').className=error?'error':''}
 const duration=s=>Math.floor(s/3600)+' h '+String(Math.floor(s/60)%60).padStart(2,'0')+(s%60?' '+s%60+' s':'');
 const hours=n=>duration(Math.round(n*60)*60);
 function mode(){
  for(const id of ['date','staff','read','close','check','back','confirm'])$(id).disabled=busy;
  $('fields').disabled=busy||!!draft||!!loaded?.locked;
  $('check').hidden=!loaded||!!draft||loaded.locked;
  $('back').hidden=$('confirm').hidden=!draft;
  $('minutesBox').hidden=!$('manual').checked;
  if(!draft)$('review').textContent='';
 }
 async function api(args){
  const managerPin=window.getRhDirectionAuthPin?.();
  if(!managerPin||String(tenantID_JS)!=='testenfc')throw Error('Reconnectez-vous en Direction sur le site de test.');
  const r=await fetch('/api/rh/timesheet/b9e1',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({tenantID:'testenfc',managerPin,signature:$('signature').value,staffId:$('staff').value,date:$('date').value,...args})});
  const data=await r.json().catch(()=>null);
  if(!r.ok||!data?.success)throw Error(data?.error||'Session expirée ou serveur indisponible. Rechargez la journée.');
  return data;
 }
 function add(kind,row={}){
  const line=document.createElement('div');line.className='line';line.dataset.kind=kind;
  line.innerHTML='<b></b><label>Début<input type="time" step="60"></label><label>Fin<input type="time" step="60"></label>'+(kind==='pause'?'<label class="pay"><input type="checkbox"> Rémunérée</label>':'<span style="width:118px"></span>')+'<button>Retirer</button>';
  const [a,b,c]=line.querySelectorAll('input');for(const [field,time] of [[a,row.start],[b,row.end]]){field.dataset.original=time||'';field.value=field.dataset.original.slice(0,5)}if(c)c.checked=!!row.paid;
  line.querySelector('button').onclick=()=>{line.remove();dirty=true;number();highlight();message('')};
  if(kind==='service')$('rows').insertBefore(line,$('rows').querySelector('[data-kind=pause]'));else $('rows').append(line);
  number();return a;
 }
 function number(){
  let i=0,j=0;
  for(const el of $('rows').children){
   const service=el.dataset.kind==='service';
   el.firstChild.textContent=service?'Service '+(++i):'Pause '+(++j);
   el.lastChild.hidden=service&&$('rows').querySelectorAll('[data-kind=service]').length===1;
  }
 }
 function clock(field){
  const raw=field.dataset.original||'';
  return field.value===raw.slice(0,5)?raw:field.value;
 }
 function highlight(){
  const lines=[...$('rows').children];
  const seen=new Map(),rests=[],shifts=[];
  const bad=line=>line.classList.add('bad');
  const seconds=v=>{const [h,m,s=0]=v.split(':').map(Number);return h*3600+m*60+s};
  for(const el of lines){
   el.classList.remove('bad');
   const [a,b]=Array.from(el.querySelectorAll('input[type=time]'),clock);
   if(!a||!b){bad(el);continue}
   const start=seconds(a),end=seconds(b);
   if(start>=end)bad(el);
   for(const t of [start,end]){if(seen.has(t)){bad(el);bad(seen.get(t))}seen.set(t,el)}
   const list=el.dataset.kind==='service'?shifts:rests;
   for(const r of list)if(r.start<end&&start<r.end){bad(r.el);bad(el)}
   list.push({el,start,end});
  }
  for(const r of rests)if(!shifts.some(s=>s.start<r.start&&r.end<s.end))bad(r.el);
  const valid=shifts.length&&!lines.some(el=>el.classList.contains('bad'));
  const sum=list=>list.reduce((n,r)=>n+r.end-r.start,0);
  const paid=sum(rests.filter(r=>r.el.querySelector('input[type=checkbox]').checked));
  const unpaid=sum(rests)-paid,work=sum(shifts)-paid-unpaid;
  const manual=$('manual').checked;
  const retained=manual?($('minutes').value&&$('minutes').checkValidity()?Number($('minutes').value)*60:null):work+paid;
  $('estimate').innerHTML=[['Travail',work],['Pause payée',paid],['Pause non payée',unpaid],[manual?'Total manuel':'Total proposé',retained]].map(([label,v])=>'<div>'+label+'<b>'+(valid&&v!==null?duration(v):'—')+'</b></div>').join('');

 }
 function renderHistory(entries){
  const box=$('history');
  box.replaceChildren();
  $('journalLabel').textContent='Historique des rectifications ('+entries.length+')';
  function node(parent,tag,label){
   const e=document.createElement(tag);
   if(label!=null)e.textContent=label;
   parent.append(e);return e;
  }
  if(!entries.length){node(box,'p','Aucune rectification pour cette journée.');return}
  const paris=new Intl.DateTimeFormat('fr-FR',{dateStyle:'short',timeStyle:'medium',timeZone:'Europe/Paris'});
  const stamp=h=>Date.parse(h.timestamp)||0;
  const total=n=>Number.isFinite(n)&&n>=0?hours(n):'Non renseigné';
  const time=t=>typeof t==='string'&&t.length===8&&t.endsWith(':00')?t.slice(0,5):t||'—';
  function column(parent,title,n,data){
   const panel=node(parent,'section');
   node(panel,'strong',title+' · '+total(n));
   if(!Array.isArray(data?.services)||!Array.isArray(data?.breaks)){
    node(panel,'p','Détail des horaires non archivé.');return;
   }
   node(panel,'small',data.manualMinutes==null?'Total calculé':'Total fixé manuellement');
   const interval=r=>time(r.start)+' – '+time(r.end);
   data.services.forEach((r,i)=>node(panel,'p','Service '+(i+1)+' · '+interval(r)));
   data.breaks.forEach((r,i)=>node(panel,'p','Pause '+(i+1)+' · '+interval(r)+(r.paid?' · rémunérée':' · non rémunérée')));
   if(!data.breaks.length)node(panel,'p','Aucune pause saisie');
   const sec=data.seconds;
   if(sec&&[sec.work,sec.paid,sec.unpaid].every(Number.isFinite))
    node(panel,'small','Travail '+duration(sec.work)+' · Pause payée '+duration(sec.paid)+' · Non payée '+duration(sec.unpaid));
  }
  node(box,'small','Heure de Paris · Les pointages d’origine figurent au-dessus du journal. Les totaux ci-dessous sont ceux de la feuille RH.');
  entries.slice().reverse().sort((a,b)=>stamp(b)-stamp(a)).forEach((h,i)=>{
   const card=node(box,'details');card.open=i===0;
   const when=stamp(h)?paris.format(stamp(h)):'Date non renseignée';
   node(card,'summary',when+' · '+total(h.previousWorkedHours)+' → '+total(h.correctedWorkedHours));
   const who=h.actor||'Non renseigné';
   const label=h.account?.kind==='direction'?'Compte Direction · '+who+' (accès non nominatif)':h.account?.kind==='manager'?'Responsable · '+who+(h.account.role?' · '+h.account.role:''):'Compte enregistré · '+who;
   node(card,'p',label);
   node(card,'p','Motif · '+(h.reason||'Non renseigné'));
   const compare=node(card,'div');compare.className='comparison';
   column(compare,'Avant',h.previousWorkedHours,h.previous);
   column(compare,'Après',h.correctedWorkedHours,h.b9e1);
  });
 }
 function reset(){
  $('journal').open=false;$('history').replaceChildren();
  $('signature').value='';loaded=draft=null;dirty=false;$('content').hidden=true;$('rows').replaceChildren();$('manual').checked=false;$('reason').value=$('minutes').value='';message('');mode();
 }
 async function read(){
  reset();const d=await api({mode:'read'});loaded=d;$('signBox').hidden=!d.signatureRequired;
  $('content').hidden=false;$('total').textContent='Total RH actuel · '+hours(d.workedHours);
  $('raw').textContent=d.punches.map(p=>p.type+' '+p.time).join('   ·   ')||'Aucun pointage pour cette journée.';
  renderHistory(d.history);
  if(d.previous){
   d.previous.services.forEach(r=>add('service',r));d.previous.breaks.forEach(r=>add('pause',r));
   if(d.previous.manualMinutes!=null){$('manual').checked=true;$('minutes').value=d.previous.manualMinutes}
  }else{
   const p=d.punches;
   if(!d.hasCorrection&&p.length===2&&p[0].type==='ENTRÉE'&&p[1].type==='SORTIE'){
    add('service',{start:p[0].time,end:p[1].time});
    message('Vérifiez les pauses réelles avant validation. Les deux pointages donnent uniquement les bornes du service.');
   }else{add('service');message('Renseignez la journée complète, y compris les pauses. Aucune heure manquante n’est déduite automatiquement.')}
  }
  highlight();
  if(d.locked)message('Feuille verrouillée. Consultation uniquement.',true);
 }
 function action(fn){
  return async()=>{
   if(busy)return;
   busy=true;mode();
   try{await fn()}catch(e){message(e.message,true)}
   finally{busy=false;mode();if($('message').textContent||draft)dlg.scrollTop=dlg.scrollHeight}
  };
 }
 $('read').onclick=action(async()=>{if(!dirty||confirm('Abandonner les modifications en cours ?'))await read()});
 for(const id of ['staff','date'])$(id).onchange=()=>{
  if(dirty&&!confirm('Abandonner les modifications en cours ?')){$('date').value=loaded.date;$('staff').value=loaded.staffId;return}
  reset()
 };
 for(const kind of ['service','pause'])$(kind).onclick=()=>{dirty=true;message('');add(kind).focus();highlight()};
 $('fields').oninput=()=>{dirty=true;message('');highlight();mode()};
 $('check').onclick=action(async()=>{
  const payload={snapshot:loaded.snapshot,services:[],breaks:[],reason:$('reason').value.trim(),manualMinutes:$('manual').checked?Number($('minutes').value):null};
  if($('manual').checked&&!$('minutes').value)throw Error('Renseignez le total manuel.');
  for(const el of $('rows').children){
   const [a,b,c]=el.querySelectorAll('input'),r={start:clock(a),end:clock(b)};
   if(c)payload.breaks.push({...r,paid:c.checked});else payload.services.push(r);
  }
  highlight();const r=await api({...payload,mode:'preview'}),s=r.proposal.seconds;
  draft={...payload,revision:r.revision};message('');
  $('review').textContent='Total RH · '+hours(r.before)+' → '+duration(s.retained)+(payload.manualMinutes===null?' (calculé)':' (manuel)')+'\nTravail '+duration(s.work)+' · Pauses payées '+duration(s.paid)+' · Non payées '+duration(s.unpaid)+'\nMotif · '+r.reason+'\nCompte · '+r.signedBy;
 });
 $('back').onclick=()=>{draft=null;mode();message('')};
 $('confirm').onclick=action(async()=>{
  const final=draft;draft=null;
  try{
   const r=await api({...final,mode:'confirm'});
   dirty=false;
   try{await window.refreshRhStaffFromServer?.();window.renderRealTimesheets?.();await read()}
   catch{reset();message('Enregistrement confirmé. Rechargez la feuille pour vérifier son affichage.',true);return}
   message('Rectification enregistrée · '+hours(r.proposal.workedHours)+(r.sealed&&r.notified?'':' · Vérifiez le journal et la synchronisation.'),!r.sealed||!r.notified);
  }catch(e){reset();message(e.message+' Relisez la journée avant de recommencer.',true)}
 });
 dlg.oncancel=e=>{if(busy||(dirty&&!confirm('Abandonner les modifications ?')))e.preventDefault()};
 $('close').onclick=()=>{if(!dirty||confirm('Abandonner les modifications ?'))dlg.close()};
 dlg.onclose=reset;
 open.onclick=action(async()=>{
  reset();$('date').value=(document.getElementById('real-timesheet-month').value||'2026-12')+'-08';
  dlg.showModal();await read()
 });
}

function inbox6(staff){
 const anchor=document.querySelector(staff?'#tt-b9c h3':'#openB9E2');
 if(!anchor)return;
 function add(parent,tag,text){
  const el=document.createElement(tag);if(text!=null)el.textContent=text;
  if(tag==='button')el.type='button';parent.append(el);return el;
 }
 const btn=document.createElement('button');btn.type='button';btn.id='b9e6-open';
 if(!staff)btn.className='btn-nav';
 anchor.after(btn);
 const nav=staff&&document.querySelector('a[href="#historique"]');
 const counter=nav&&add(nav,'strong');
 let lastAlert='',alertTimer;
 const alertButton=staff&&add(document.body,'button');
 if(alertButton){
  alertButton.hidden=true;alertButton.type='button';
  alertButton.style.cssText='position:fixed;z-index:2147483000;top:calc(14px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);width:min(90vw,380px);background:#105b50;color:white;border-radius:14px;padding:14px;border:none;box-shadow:0 4px 18px #0003;font:600 15px system-ui;cursor:pointer';
  alertButton.onclick=()=>{alertButton.hidden=true;btn.click()};
 }
 const title=staff?'Mes rectifications':'Désaccords RH';
 const dlg=add(document.body,'dialog');dlg.id='b9e6-dialog';
 dlg.style.cssText='border:none;border-radius:16px;background:white;color:#19343b;padding:0;margin:auto;width:min(720px,94vw);max-height:90dvh;overflow:auto';
 const ui=add(dlg,'div').attachShadow({mode:'open'});
 add(ui,'style',`
 *{box-sizing:border-box}main{font:14px/1.45 system-ui;padding:16px;overflow-wrap:anywhere}
 header{display:flex;align-items:center;gap:8px;flex-wrap:wrap}h2{flex:1;margin:0;font-size:20px}
 button,input,textarea{border:1px solid #a9c5c1;color:inherit;background:white;border-radius:9px;font:inherit;padding:9px;min-height:42px}
 button{cursor:pointer;font-weight:650}button.send{background:#106554;color:white}button:disabled{opacity:.6}
 details{border:1px solid #c8dad8;border-radius:10px;padding:10px;margin:10px 0}
 summary{cursor:pointer;font-weight:700}small{color:#45606a}p{margin:6px 0;white-space:pre-wrap}
 .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(215px,100%),1fr));gap:6px;margin:8px 0}
 section,article{padding:10px;background:#eff4f5;border-radius:9px;margin:5px 0}
 section:last-child,article.rh{background:#e1f5ed}
 textarea,input{display:block;width:100%;margin:5px 0}textarea{min-height:70px}
 [role=status]{color:#884222}label{display:block;font-weight:600;margin:8px 0}`);
 const main=add(ui,'main'),head=add(main,'header');add(head,'h2',title);
 const refresh=add(head,'button','Actualiser'),close=add(head,'button','Fermer');
 const info=add(main,'p');info.setAttribute('role','status');
 const list=add(main,'div');
 let who='',gen=0,last=0;
 function identity(){
  try{
   if(staff){
    if(document.body.classList.contains('staff-login-open')||!requireStaffSession()||String(currentTenant()).trim().toLowerCase()!=='testenfc')return '';
    const h=authHeaders();return h.Authorization?JSON.stringify([h.Authorization,h['X-iCHEF-Device'],readProfile()?.id]):'';
   }
   return typeof tenantID_JS!=='undefined'&&tenantID_JS==='testenfc'?window.getRhDirectionAuthPin?.()||'':'';
  }catch{return ''}
 }
 const box9=add(document.body,'dialog');box9.id='b9e9-center';
 box9.style.cssText='width:min(760px,95vw);max-height:90dvh;overflow:auto;background:white;color:#143431;border:none;padding:0;border-radius:18px;margin:auto;box-shadow:0 24px 80px #0003';
 const pane=add(box9,'div').attachShadow({mode:'open'});
 add(pane,'style',`
 *{box-sizing:border-box}main{padding:0 18px 15px;font:15px/1.45 system-ui;overflow-wrap:anywhere}
 header{position:sticky;top:0;padding:14px 0;background:white;z-index:1;border-bottom:1px solid #dae4e0}
 nav{display:flex;gap:7px;align-items:center;flex-wrap:wrap}h2{font-size:20px;flex:1;margin:0}
 button,select,textarea{font:inherit;color:#133c35;background:white;border:1px solid #b6ccc5;border-radius:10px;min-height:42px;padding:8px 12px;max-width:100%}
 button{font-weight:600;cursor:pointer}button:hover{background:#ecf8f5}button:disabled{opacity:.5}
 button.on{background:#106554;color:white;border-color:#106554}
 article{margin-top:12px;border:1px solid #d2dfda;border-radius:12px;padding:14px}small{color:#465e59}
 p{margin:7px 0;white-space:pre-wrap}strong{display:block;font-size:16px}textarea{width:100%;margin:6px 0;min-height:74px}
 [role=status]{color:#75400c}nav+nav{margin-top:10px}
 @media(max-width:520px){main{font-size:14px;padding:0 10px 12px}h2{flex-basis:100%}button{padding:7px 9px}article{padding:10px}}`);
 const wrap9=add(pane,'main'),top9=add(wrap9,'header'),bar9=add(top9,'nav');
 add(bar9,'h2',staff?'Mes échanges RH':'Notifications Staff');
 const reload9=add(bar9,'button','Actualiser'),quit9=add(bar9,'button','Fermer'),tabs9=add(top9,'nav');
 const now9=add(tabs9,'button',staff?'À lire':'À traiter'),all9=add(tabs9,'button','Historique'),filter9=add(tabs9,'select');
 filter9.setAttribute('aria-label','Catégorie');
 const types9={dispute:'Désaccords',request:'Demandes',punch:'Pointages',absence:'Absences',planning:'Planning',message:'Messages',document:'Documents et justificatifs',leaveChat:'Congés et repos',timeChat:'Pointage · Messages'};
 for(const [k,v] of Object.entries({all:'Toutes les catégories',...types9}))if(!(staff&&k==='dispute'))add(filter9,'option',v).value=k;
 const hint9=add(wrap9,'p');hint9.setAttribute('role','status');
 const rows9=add(wrap9,'div');
 let archive9=false,data9=[],serial9=0,ref9=0,tick9=0,counts9={},notice9,bell9,barStaff9,fail9=false;
 function reset9(){
  serial9++;ref9++;tick9=0;counts9={};data9=[];fail9=false;
  for(const el of [notice9,bell9,barStaff9])el?.remove();
  box9.close();rows9.replaceChildren();hint9.textContent='';
 }
 function barButton9(parent,where,wide){
  const holder=document.createElement('div');holder.id=wide?'b9e9-notice':'b9e9-bell';
  const root=holder.attachShadow({mode:'open'});
  add(root,'style',`
  :host{display:block;min-width:0}
  button{font:600 14px/1.4 system-ui;cursor:pointer;display:flex;align-items:center;gap:10px;color:#633401;background:#fff4e3;border:1px solid #e6b982;padding:9px 15px;min-height:48px;width:100%;text-align:left;border-radius:13px;margin:0 0 10px}
  button:hover{border-color:#0b735b}b{padding:4px 9px;background:#9a390e;color:white;border-radius:20px}
  strong{margin-left:auto;color:#095849;white-space:nowrap}
  button.empty{background:#eff6f4;color:#18493c;border-color:#cde0da}
  button.mini{width:auto;min-height:34px;gap:3px;margin:0;background:white;color:#15453b;padding:3px 5px;border-color:#d1ded9}
  .mini b{font-size:12px;padding:2px 6px}
  @media(max-width:620px){button{font-size:13px;padding:9px;gap:6px}strong{white-space:normal}}`);
  const b=add(root,'button');b.onclick=open9;
  if(wide){add(b,'b');add(b,'span').setAttribute('role','status');add(b,'strong','Ouvrir →')}
  else{b.className='mini';b.title='Notifications Staff';add(b,'span','🔔');add(b,'b')}
  parent[where](holder);return holder;
 }
 function renderBars9(){
  if(!who)return;
  const total=Object.values(counts9).reduce((a,b)=>a+b,0);
  const text=fail9?'Actualisation indisponible · Réessayer':total?
   Object.entries(types9).filter(([k])=>counts9[k]).map(([k,v])=>v+' ('+counts9[k]+')').join(' · '):
   staff?'Mes échanges RH':'Notifications Staff · Tout est traité';
  const target=document.querySelector(staff?'#accueil .grid, #staff-mobile-home-shortcuts':'#rh-v226-kpis');
  if(target){
   if(!notice9?.isConnected||notice9.parentElement!==target.parentElement)notice9=barButton9(target,'before',true);
   const root=notice9.shadowRoot;
   const label=(staff?'RH · ':'Staff · ')+text;
   if(root.querySelector('span').textContent!==label){
    root.querySelector('span').textContent=label;root.querySelector('b').textContent=fail9?'!':total;
    root.querySelector('button').classList.toggle('empty',!total&&!fail9);
   }
   notice9.style.display=!total&&!fail9&&(staff||window.innerWidth>1000)?'none':'block';
  }
  const bell=document.querySelector('#rh-v226-bell');
  if(!staff&&bell){
   if(!bell9?.isConnected)bell9=barButton9(bell,'before',false);
   const root=bell9.shadowRoot,b=root.querySelector('b'),v=fail9?'!':String(total);
   if(b.textContent!==v){b.textContent=v;root.querySelector('button').setAttribute('aria-label','Notifications Staff · '+v)}
   if(notice9&&!bell9.getClientRects().length)notice9.style.display='block';
  }
  if(staff&&!barStaff9?.isConnected){
   barStaff9=document.createElement('button');barStaff9.type='button';btn.after(barStaff9);barStaff9.onclick=open9;
  }
  if(staff){const label='Mes échanges RH'+(total?' · '+total+' à lire':'');if(barStaff9.textContent!==label)barStaff9.textContent=label}
 }
 function apply9(d){counts9=d.counts;fail9=false;renderBars9();if(!staff)badge(counts9.dispute||0)}
 async function poll9(){
  const t=++ref9;tick9=Date.now();
  try{const d=await call({op:'count9'});if(t===ref9){apply9(d);if(staff&&typeof refreshStaffChatChannels==='function')void refreshStaffChatChannels()}}
  catch{if(t===ref9){fail9=true;renderBars9()}}
 }
 function open9(){
  if(!who||identity()!==who)return;
  archive9=false;filter9.value='all';box9.showModal();load9();
 }
 async function load9(){next10=Date.now()+5000;
  const t=++serial9;ref9++;rows9.replaceChildren();hint9.textContent='Chargement…';data9=[];
  try{
   const d=await call({op:'center9'});if(t!==serial9||!box9.open)return;
   apply9(d);data9=d.items;paint9();
  }catch(e){if(t===serial9)hint9.textContent=e.message}
 }
 quit9.onclick=()=>box9.close();reload9.onclick=()=>void check10(true);
 box9.onclose=()=>{serial9++;data9=[];rows9.replaceChildren();tick9=0};
 now9.onclick=()=>{archive9=false;paint9()};all9.onclick=()=>{archive9=true;paint9()};filter9.onchange=paint9;
 async function manager9(area,path,body,file=false){
  const user=identity(),tenantID='testenfc',deviceId=String(RH_DEVICE_ID);
  if(!user||staff||who!==user)throw Error('Session Direction requise.');
  const headers={'Content-Type':'application/json','X-iCHEF-Tenant':tenantID,'X-iCHEF-Device':deviceId};
  const session=await fetch('/api/rh/'+area+'/session',{method:'POST',headers,body:JSON.stringify({tenantID,pin:user,deviceId}),cache:'no-store'});
  const d=await session.json();
  if(!d.success||!d.accessToken||identity()!==user||!box9.open)throw Error('Connexion RH à vérifier.');
  headers.Authorization='Bearer '+d.accessToken;
  const r=await fetch('/api/rh/'+path,{headers,cache:'no-store',...(body?{method:'POST',body:JSON.stringify({...body,tenantID})}:{})});
  if(identity()!==user)throw Error('Session modifiée.');
  if(file&&r.ok)return r.blob();
  const v=await r.json().catch(()=>({}));if(!r.ok||!v.success)throw Error(v.error||'Action non confirmée.');
 }
 function paint9(){
  rows9.replaceChildren();now9.classList.toggle('on',!archive9);all9.classList.toggle('on',archive9);
  const items=data9.filter(x=>(archive9||x.active)&&(filter9.value==='all'||filter9.value===x.kind));
  hint9.textContent=items.length?items.length+' élément(s) · Heure de Paris':archive9?'Aucun élément dans cette catégorie.':staff?'Aucune nouvelle réponse.':'Rien à traiter dans cette sélection.';
  function action(parent,label,handler,primary=false){
   const b=add(parent,'button',label);if(primary)b.className='on';
   b.onclick=async()=>{
    if(identity()!==who||!who)return;
    b.disabled=true;
    try{await handler()}catch(e){hint9.textContent=e.message;hint9.scrollIntoView({block:'nearest'})}finally{b.disabled=false}
   };return b;
  }
  if(staff){
   const shortcuts=add(rows9,'nav');
   for(const kind of ['Planning','Absence','Message']){
    action(shortcuts,kind==='Message'?'Écrire aux RH':kind,async()=>{
     const sid=readProfile().id,channelId='rh:'+sid;
     const input=document.querySelector('#staff-chat-input');
     if(!input||input.value.trim()||STAFF_CHAT.pendingAttachment)throw Error('Terminez votre brouillon dans Messages avant de changer de conversation.');
     await refreshStaffChatChannels();
     if(!box9.open||identity()!==who||!STAFF_CHAT.channels.some(c=>c.id===channelId))throw Error('Conversation Direction / RH indisponible.');
     await openStaffChatChannel(channelId);
     if(!box9.open||identity()!==who||STAFF_CHAT.currentChannelId!==channelId)return;
     box9.close();staffConnectOpenSection('messages');document.getElementById('messages').classList.add('chat-open');
     window.topicUI11(channelId,kind==='Message'?'':kind);
     input.focus();input.scrollIntoView({block:'center'});
    });
   }
   add(rows9,'small','Pour une demande de congé ou de repos, utilisez Mes demandes. Les messages ne changent pas le planning.');
  }
  for(const x of items){
   const card=add(rows9,'article');card.dataset.thread=threadKey(x);
   add(card,'small',stamp(x.at)+' · '+x.status);
   add(card,'strong',x.label+' · '+(x.from||x.name));
   if(x.body)add(card,'p',x.body);
   const buttons=add(card,'nav');
   if(x.kind==='dispute'){
    action(buttons,'Voir et répondre',()=>{box9.close();dlg.showModal();void load(true,x.id)},true);continue;
   }
   if(x.channel){
    for(const f of x.files){
     action(buttons,'Télécharger · '+f.name,async()=>{
      if(!/^[a-f\d]{24}$/i.test(f.id))throw Error('Fichier indisponible.');
      let blob;
      if(staff){
       const r=await fetch('/api/staff/chat/attachment/'+f.id,{headers:authHeaders(),cache:'no-store'});
       if(!r.ok)throw Error('Fichier indisponible.');blob=await r.blob();
      }else blob=await manager9('documents','chat/attachment/'+f.id,null,true);
      if(!box9.open||identity()!==who)return;
      const a=add(card,'a');a.href=URL.createObjectURL(blob);a.download=f.name||'document';a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
     });
    }
    if(staff)action(buttons,'Ouvrir le chat RH',async()=>{
     if(!isRH11(x.channel))await refreshStaffChatChannels();
     if(!isRH11(x.channel)||!box9.open||identity()!==who)throw Error('Discussion indisponible.');
     if(!await openStaffChatChannel(x.channel))throw Error('Vérifiez votre brouillon dans Messages.');
     if(identity()!==who||STAFF_CHAT.currentChannelId!==x.channel)return;
     box9.close();staffConnectOpenSection('messages');document.getElementById('messages').classList.add('chat-open');
    },true);
    if(x.active)action(buttons,'Marquer comme lu',async()=>{await call({op:'read9',channel:x.channel,id:x.id});await load9()});
    if(!staff){
     const field=add(card,'textarea');field.placeholder='Répondre à '+x.name;field.maxLength=3000;
     action(card,'Envoyer la réponse',async()=>{
      if(!field.value.trim())throw Error('Saisissez une réponse.');
      const subject=({planning:'Planning',absence:'Absence',timeChat:'Pointage',leaveChat:'Congés',document:'Document'})[x.kind];
      const text=(subject?'['+subject+'] ':'')+field.value.trim();
      if(text.length>3000)throw Error('Raccourcissez la réponse (3 000 caractères avec le sujet).');
      await manager9('documents','chat/message',{channelId:x.channel,text,replyToMessageId:x.id});
      field.value='';
      if(x.active)await call({op:'read9',channel:x.channel,id:x.id}).catch(()=>{});
      await load9();hint9.textContent='Réponse envoyée à '+x.name+'.';
     },true);
    }
   }else if(staff&&x.active){
    action(buttons,'Marquer comme lu',async()=>{await call({op:'read9',key:x.key});await load9()});
   }else if(!staff&&x.active&&x.kind==='punch'){
    for(const [decision,label] of [['accepted','Accepter pour régularisation'],['refused','Refuser']]){
     action(buttons,label,async()=>{
      const reason=prompt(label+' · Motif obligatoire (3 à 500 caractères)');
      if(reason===null)return;
      if(reason.trim().length<3||reason.length>500)throw Error('Vérifiez le motif.');
      await manager9('planning','punch-requests/v350/decision',{staffId:x.sid,id:x.id,month:x.month,decision,reason:reason.trim()});await load9();
     });
    }
   }else if(!staff&&x.active&&x.kind==='request'){
    action(buttons,'Ouvrir pour accepter ou refuser',()=>{
     box9.close();openInterface('requests');
     const row=[...document.querySelectorAll('#requests-dir-body tr')].find(r=>[...r.querySelectorAll('button[onclick]')].some(b=>b.getAttribute('onclick').includes("'"+x.id+"'")));
     if(row){row.scrollIntoView({block:'center'});row.animate([{backgroundColor:'#ffe0aa'},{backgroundColor:'transparent'}],3500);row.querySelector('button')?.focus({preventScroll:true})}
    },true);
   }
  }
 }
 function badge(n){

  btn.textContent=title+(n?' · '+n+' à lire':'');
  if(counter)counter.textContent=n?' ('+n+')':'';
 }
 function clear(){
  if(staff&&typeof sending12!=='undefined')sending12=null;gen++;reset9();snapshot10='';composing10=false;who='';last=0;lastAlert='';if(alertButton)alertButton.hidden=true;badge(0);list.replaceChildren();info.textContent='';if(dlg.open)dlg.close();
 }
 async function call(data,signal){
  const user=identity();if(!user||user!==who)throw Error('Reconnectez-vous.');
  const r=await fetch(staff?'/api/staff/b9e6':'/api/rh/b9e6',{signal,method:'POST',cache:'no-store',credentials:'same-origin',
   headers:{...(staff?{...authHeaders(),'X-iCHEF-Tenant':'testenfc'}:{}),'Content-Type':'application/json'},
   body:JSON.stringify({...data,tenantID:'testenfc',...(!staff?{managerPin:user}:{})})});
  const d=await r.json().catch(()=>null);
  if(identity()!==user||who!==user)throw Error('Session modifiée.');
  if(!r.ok||!d?.success)throw Error(d?.error||'Accès indisponible. Reconnectez-vous.');
  return d;
 }
 const date=new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris',dateStyle:'short',timeStyle:'short'});
 const stamp=v=>Date.parse(v)?date.format(new Date(v)):'Date non précisée';
 function hours(v){if(!Number.isFinite(v))return '—';const n=Math.round(v*60);return Math.floor(n/60)+' h '+String(n%60).padStart(2,'0')}
 function side(grid,label,n,x){
  const box=add(grid,'section');add(box,'strong',label+' · '+hours(n));
  if(!x){add(box,'p','Détail non archivé');return}
  for(const [start,end] of x.services)add(box,'p','Service · '+start+' – '+end);
  for(const [start,end,paid] of x.breaks)add(box,'p','Pause · '+start+' – '+end+(paid?' · payée':' · non payée'));
  if(x.manual)add(box,'small','Total fixé manuellement');
 }
 let snapshot10='',next10=0,checking10=false,composing10=false;
 const threadKey=x=>JSON.stringify([x.kind,x.channel,x.id]);
 for(const root of [ui,pane]){
  root.addEventListener('compositionstart',()=>composing10=true);
  root.addEventListener('compositionend',()=>composing10=false);
 }
 function keep10(dialog,root,container,items){
  const scroll=dialog.scrollTop,old=new Map(),valid=new Set(items.map(threadKey));
  for(const card of container.children){
   if(!card.dataset.thread)continue;
   const fields=[...card.querySelectorAll('textarea,input')];
   if(!valid.has(card.dataset.thread)&&fields.some(f=>f.value))return null;
   old.set(card.dataset.thread,{open:card.open,fields});
  }
  const focus=root.activeElement;
  return ()=>{
   for(const card of container.children){
    const prev=old.get(card.dataset.thread);if(!prev)continue;
    if(prev.open)card.open=true;
    card.querySelectorAll('textarea,input').forEach((field,i)=>{
     const f=prev.fields[i];if(!f||f.type!==field.type)return;
     field.value=f.value;
     if(f===focus){field.focus({preventScroll:true});field.setSelectionRange(f.selectionStart,f.selectionEnd,f.selectionDirection)}
     field.scrollTop=f.scrollTop;
    });
   }
   dialog.scrollTop=scroll;
  };
 }
 async function load(show,focusId,fresh){
  const token=++gen;last=Date.now();if(show)next10=last+5000;
  if(show&&!fresh){snapshot10='';info.textContent='Chargement…';list.replaceChildren()}
  try{
   const d=fresh||await call({op:'list'});if(token!==gen)return;
   if(show)snapshot10=JSON.stringify([d.items,d.signatureRequired]);
   if(!fresh&&!staff&&show&&!focusId)focusId=d.items.find(x=>x.unread)?.id;
   badge(d.items.filter(x=>x.unread).length);
   if(staff&&!show){
    const pending=d.items.filter(x=>x.unread);
    const k=pending.map(x=>x.id+'-'+x.version).join(',');
    if(k&&k!==lastAlert&&!document.hidden){
     alertButton.textContent='Rectifications RH · '+pending.length+' à lire →';
     alertButton.hidden=false;clearTimeout(alertTimer);alertTimer=setTimeout(()=>alertButton.hidden=true,8000);
    }
    lastAlert=k;
   }
   if(!show||!dlg.open)return;
   info.textContent=d.items.length?'Heure de Paris · Les messages ne modifient pas les heures.':staff?'Aucune rectification.':'Aucun désaccord signalé.';
   for(const x of d.items){
    const card=add(list,'details');card.dataset.thread=threadKey(x);
    const state=x.messages.length?(x.messages.at(-1).side==='staff'?'En attente des RH':'Réponse RH'):'Rectification';
    const label=(staff?'':x.name+' · ')+x.date.split('-').reverse().join('/')+' · '+hours(x.before)+' → '+hours(x.after)+' · '+state;
    const caption=add(card,'summary',(x.unread?'● ':'')+label);
    add(card,'small','Correction enregistrée le '+stamp(x.at));
    const grid=add(card,'div');grid.className='grid';side(grid,'Avant',x.before,x.prior);side(grid,'Après',x.after,x.current);
    for(const m of x.messages){
     const row=add(card,'article');row.className=m.side;
     add(row,'strong',m.author+' · '+stamp(m.at));add(row,'p',m.text);
    }
    const error=add(card,'p');error.setAttribute('role','status');
    if(staff&&x.unread){
     const seen=add(card,'button','Marquer comme lu');
     seen.onclick=async()=>{
      seen.disabled=true;
      try{await call({op:'seen',id:x.id,version:x.version});if(token!==gen)return;
       x.unread=false;caption.textContent=label;seen.remove();badge(d.items.filter(v=>v.unread).length)}
      catch(e){error.textContent=e.message;seen.disabled=false}
     };
    }
    const lab=add(card,'label',x.version?'Votre réponse':'Expliquez votre désaccord');
    const input=add(lab,'textarea');input.maxLength=600;input.placeholder='3 à 600 caractères';
    const sig=!staff&&d.signatureRequired?add(add(card,'label','Signature personnelle RH'),'input'):null;
    if(sig){sig.type='password';sig.autocomplete='off'}
    const send=add(card,'button',x.version?'Envoyer la réponse':'Signaler un désaccord');send.className='send';
    send.onclick=async()=>{
     if(input.value.trim().length<3){error.textContent='Écrivez au moins 3 caractères.';return}
     send.disabled=true;
     try{
      await call({op:'send',id:x.id,version:x.version,text:input.value.trim(),signature:sig?.value});
      if(token===gen){await load(true,x.id);if(!staff)void poll9()}
     }catch(e){error.textContent=e.message;send.disabled=false}
    };
    if(x.id===focusId){card.open=true;if(!staff)requestAnimationFrame(()=>{if(token===gen&&dlg.open)caption.scrollIntoView({block:'nearest'})})}
   }
  }catch(e){if(token!==gen)return;if(show)info.textContent=e.message}
 }
 const auto10=add(head,'small','Actualisation automatique');
 const autoCenter10=add(top9,'small','Actualisation automatique');
 function busy10(root){return composing10||root.querySelector('button:disabled')||root.activeElement?.tagName==='SELECT'}
 async function check10(force=false){
  if(checking10||!who||document.hidden||(!force&&Date.now()<next10))return;
  const center=box9.open,dialog=center?box9:dlg,root=center?pane:ui,status=center?autoCenter10:auto10;
  if(!dialog.open||busy10(root))return;
  const serial=center?serial9:gen;
  const current=()=>dialog.open&&serial===(center?serial9:gen)&&who&&identity()===who;
  checking10=true;next10=Date.now()+5000;
  try{
   const d=await call({op:center?'center9':'list'},AbortSignal.timeout(12000));
   if(!current()||document.hidden||busy10(root))return;
   status.textContent='Actualisation automatique';
   if(center){
    apply9(d);
    if(JSON.stringify(d.items)===JSON.stringify(data9))return;
   }else if(snapshot10===JSON.stringify([d.items,d.signatureRequired]))return;
   const visible=center?d.items.filter(x=>(archive9||x.active)&&(filter9.value==='all'||filter9.value===x.kind)):d.items;
   const restore=keep10(dialog,root,center?rows9:list,visible);
   if(!restore){status.textContent='Mise à jour en attente · Terminez votre brouillon';return}
   if(center){data9=d.items;paint9()}
   else {list.replaceChildren();void load(true,null,d)}
   restore();
  }catch{if(current())status.textContent='Connexion interrompue · Nouvelle tentative automatique'}
  finally{checking10=false}
 }
 function sync(){
  const id=identity();if(id!==who){clear();who=id}
  if(!id||document.hidden)return;
  renderBars9();
  if(box9.open||dlg.open)void check10();
  if(!box9.open&&Date.now()-tick9>=10000)void poll9();
  if(staff&&!dlg.open&&Date.now()-last>=10000)void load(false);
 }
 btn.onclick=()=>{if(alertButton)alertButton.hidden=true;sync();if(!who){list.replaceChildren();info.textContent='Session indisponible. Reconnectez-vous au site de test.';dlg.showModal();return}dlg.showModal();void load(true)};
 close.onclick=()=>dlg.close();refresh.onclick=()=>void check10(true);
 dlg.onclose=()=>{gen++;tick9=0;list.replaceChildren();info.textContent='';last=0};
 window.addEventListener('pagehide',clear);document.addEventListener('ichef:b9e3-exit',clear);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){last=tick9=next10=0;sync()}});
 if(staff&&document.getElementById('staff-chat-form')){
  const form=document.getElementById('staff-chat-form');
  const host=document.createElement('div');host.id='rh-topic11';
  form.prepend(host);
  const position12=()=>{
   const bell=document.getElementById('ichef-notif-v308-btn');
   if(!bell)return;
   const r=form.getBoundingClientRect();
   const overlap=r.width>0&&r.right>innerWidth-85&&r.bottom>innerHeight-180&&r.top<innerHeight-70;
   bell.style.setProperty('visibility',overlap&&innerWidth<768?'hidden':'visible','important');
   if(overlap&&innerWidth>=768)bell.style.bottom=Math.min(innerHeight-90,innerHeight-r.top+15)+'px';else bell.style.removeProperty('bottom');
  };
  document.addEventListener('scroll',position12,true);window.addEventListener('resize',position12);
  new ResizeObserver(position12).observe(form);position12();
  const root=host.attachShadow({mode:'open'});
  add(root,'style',`
  nav{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:7px;font:14px system-ui;color:#fff}
  select,button{box-sizing:border-box;max-width:100%;min-height:40px;border:1px solid #526960;border-radius:10px;background:#142727;color:#fff;font:600 14px system-ui;padding:7px 10px;cursor:pointer}
  select{flex:1;min-width:140px;color:#ffe1a0}button:hover{background:#21514a}button[hidden]{display:none}
  `);
  const line=add(root,'nav'),topic=add(line,'select');
  topic.setAttribute('aria-label','Sujet du message RH');
  for(const [k,label] of [['','Message général'],['Planning','Planning'],['Congés','Congés et repos'],['Absence','Absence'],['Pointage','Pointage et rectification'],['Document','Documents et justificatifs']]){
   add(topic,'option',label).value=k;
  }
  const go=add(line,'button'),history=add(line,'button','Suivi RH');
  history.onclick=()=>open9();
  const input=document.getElementById('staff-chat-input');
  function update(){
   const k=topic.value;
   go.hidden=!k;
   go.textContent=({Planning:'Voir le planning','Congés':'Faire une demande',Absence:'Déclarer une absence',Pointage:'Déclarer un oubli',Document:'Joindre un fichier'})[k]||'';
   const rect=root.querySelector('#rect11');rect.hidden=k!=='Pointage';
   input.placeholder=k?'Direction / RH · '+k+'…':'Écrire à la Direction / RH…';
  }
  const rect=add(line,'button','Rectifications');rect.id='rect11';rect.onclick=()=>btn.click();
  go.onclick=()=>{
   if(!isRH11(STAFF_CHAT.currentChannelId))return;
   switch(topic.value){
    case 'Planning':staffConnectOpenSection('planning');break;
    case 'Congés':case 'Absence':staffConnectOpenSection('demandes');if(typeof openStaffRequestModal==='function')openStaffRequestModal();break;
    case 'Pointage':document.getElementById('pr350-open')?.click();break;
    case 'Document':document.getElementById('staff-chat-attach')?.click();break;
   }
  };
  topic.onchange=update;
  window.topicUI11=(id,k)=>{
   const rh=isRH11(id);
   host.style.setProperty('display',rh?'block':'none','important');
   if(!rh||k!=null)topic.value=k||'';
   if(rh)update();
  };
  window.tag11=id=>isRH11(id)&&topic.value?'['+topic.value+'] ':'';
  window.topicUI11(STAFF_CHAT.currentChannelId);
  let pending11=false,next11=0;
  async function follow11(){
   const id=STAFF_CHAT.currentChannelId,user=identity();
   if(document.getElementById('staff-chat-send')?.disabled||pending11||!user||!isRH11(id)||!reading11()||Date.now()<next11)return;
   pending11=true;next11=Date.now()+5000;
   const current=()=>identity()===user&&STAFF_CHAT.currentChannelId===id&&reading11();
   try{
    const before=STAFF_CHAT.messages.map(m=>m.id).join(',');
    const d=await staffChatApi('/api/staff/chat/messages?channelId='+encodeURIComponent(id)+'&limit=80',{timeoutMs:9000});
    if(document.getElementById('staff-chat-send')?.disabled||!current()||!Array.isArray(d.messages)||before!==STAFF_CHAT.messages.map(m=>m.id).join(','))return;
    const changed=before!==d.messages.map(m=>m.id).join(',');
    if(changed){
     const box=document.getElementById('staff-chat-messages'),y=box.scrollTop,end=box.scrollHeight-y-box.clientHeight<60;
     STAFF_CHAT.messages=d.messages;renderStaffChatMessages();
     if(!end)box.scrollTop=y;
    }
    if(current()&&(changed||STAFF_CHAT.channels.find(c=>c.id===id)?.unread||Object.keys(counts9).some(k=>['message','planning','absence','document','leaveChat','timeChat'].includes(k)&&counts9[k]))){
     await staffChatApi('/api/staff/chat/read',{method:'POST',body:JSON.stringify({channelId:id})});
     if(current()){tick9=0;void refreshStaffChatChannels()}
    }
   }catch{}finally{pending11=false}
  }
  setInterval(()=>{if(who&&!document.hidden)void follow11()},1000);
 }
 badge(0);sync();setInterval(sync,1000);
}

// Explicit opt-in. B9C-only notification center.
function makePush3(){
 const scope=new (require('node:async_hooks').AsyncLocalStorage)();
 const devices=new Map(), people=['B9C-ALICE','B9C-BRUNO'];
 const kinds=['CALL','MISSED','MESSAGE','URGENT','DOCUMENT','PLANNING','RH','TEST','TASK','TASK_URGENT','PLAN_URGENT','REMINDER','LEAVE','REPLACE','POINTAGE','DELIVERY','HACCP'];
 const defaults={pause:false,enabled:false,from:'22:00',to:'07:00',zone:'Europe/Paris',urgent:false};
 function validQuiet(q){
  if(!q||!['pause','enabled','urgent'].every(k=>typeof q[k]==='boolean')||
     ![q.from,q.to].every(t=>typeof t==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(t))||q.from===q.to||
     typeof q.zone!=='string'||q.zone.length>60)return false;
  try{new Intl.DateTimeFormat('fr',{timeZone:q.zone});return true}catch{return false}
 }
 function silent(id,kind,now=Date.now()){
  const profile=profiles.get(id);
  if(!profile||profile.muted.includes(kind))return true;
  const q=profile.quiet||defaults;
  if(q.urgent&&['URGENT','PLAN_URGENT','TASK_URGENT'].includes(kind))return false;
  if(q.pause)return true;
  if(!q.enabled)return false;
  const t=new Intl.DateTimeFormat('en-GB',{timeZone:q.zone,hourCycle:'h23',hour:'2-digit',minute:'2-digit'}).format(now);
  return q.from<q.to?t>=q.from&&t<q.to:t>=q.from||t<q.to;
 }
 async function drop(id,key){
  await ready;
  const d=devices.get(key);
  if(d?.id===id)await forget(d);
 }
 const profiles=new Map(people.map(id=>[id,{items:[],muted:[],seen:{}}]));
 let storage,master,ready=Promise.resolve(),writes=Promise.resolve(),checking=false;
 function pack(key,value){
  const iv=crypto.randomBytes(12),cipher=crypto.createCipheriv('aes-256-gcm',master,iv);
  cipher.setAAD(Buffer.from(key));
  const body=Buffer.concat([cipher.update(JSON.stringify(value),'utf8'),cipher.final()]);
  return Buffer.concat([iv,cipher.getAuthTag(),body]).toString('base64');
 }
 function unpack(key,text){
  const b=Buffer.from(text,'base64'),dec=crypto.createDecipheriv('aes-256-gcm',master,b.subarray(0,12));
  dec.setAAD(Buffer.from(key));dec.setAuthTag(b.subarray(12,28));
  return JSON.parse(Buffer.concat([dec.update(b.subarray(28)),dec.final()]).toString());
 }
 function persist(key,value){
  if(!storage)return Promise.resolve();
  const data=value?pack(key,value):null;
  const job=writes.then(()=>data?storage.updateOne({_id:key},{$set:{data}},{upsert:true}):storage.deleteOne({_id:key}));
  writes=job.catch(()=>console.warn('[B9F.6I] STORE_WRITE_FAILED'));
  return job;
 }
 function deviceKey(key){return 'device:'+sha(String(key))}
 function forget(d){
  if(devices.get(d.key)!==d)return Promise.resolve();
  devices.delete(d.key);return persist(deviceKey(d.key),null);
 }
 async function restore(state,access){
  if(state.db.readyState!==1)await new Promise(resolve=>state.db.once('connected',resolve));
  if(state.db.name!==DB)throw Error('scope');
  storage=state.db.collection('b9f4_mobile');
  master=crypto.createHmac('sha256',process.env.ICHEF_B9C_STAGE_PASSWORD).update('b9f4/testenfc/mobile/v1').digest();
  if(provider){
   await storage.updateOne({_id:'vapid'},{$setOnInsert:{data:pack('vapid',vapid)}},{upsert:true});
   const row=await storage.findOne({_id:'vapid'});
   vapid={...unpack('vapid',row.data),subject:ORIGIN};
  }
  for(const id of people){
   const row=await storage.findOne({_id:id});
   if(row)profiles.set(id,unpack(id,row.data));
  }
  if(provider)for(const row of await storage.find({_id:/^device:/}).limit(40).toArray()){
   const d=unpack(row._id,row.data);
   if(!people.includes(d.id)||!endpoint(d.sub?.endpoint)||row._id!==deviceKey(d.key)||d.until<=Date.now()){
    await storage.deleteOne({_id:row._id});continue;
   }
   if(d.origin!==ORIGIN)continue; // Leave previous subscriptions dormant for rollback.
   devices.set(d.key,{...d,last:{},trusted:()=>access.trusted(d.id,d.key)});
  }
  console.info('[B9F.6I] STORE_READY');
  const tick=async()=>{
   if(checking)return;
   checking=true;
   try{
    for(const [id,p] of profiles){
     const n=p.items.length;p.items=p.items.filter(x=>x.at>Date.now()-30*86400000);
     if(n!==p.items.length)await persist(id,p);
    }
    await access.scan(people,observe)}catch{console.warn('[B9F.6I] SCAN_FAILED')}finally{checking=false}
  };
  setInterval(tick,60000).unref();void tick();
 }
 let wake6;
 function signal6(id){try{wake6?.(id)}catch{}}
 function record(id,kind,eventId){
  const p=profiles.get(id);
  if(!p||!kinds.includes(kind)||kind==='TEST')return;
  if(eventId){
   const key=sha(kind+'|'+String(eventId));
   p.processed=(p.processed||[]).filter(x=>x.at>Date.now()-30*86400000);
   if(p.processed.some(x=>x.key===key))return;
   p.processed.unshift({key,at:Date.now()});p.processed.length=Math.min(500,p.processed.length);
  }
  p.items.unshift({id:crypto.randomUUID(),kind,at:Date.now(),read:false});
  p.items=p.items.filter(x=>x.at>Date.now()-30*86400000).slice(0,100);
  void persist(id,p).catch(()=>{});
  signal6(id);
  if(!silent(id,kind))for(const d of devices.values())if(d.id===id)void deliver(d,kind);
 }
 function observe(id,source,rows){
  const p=profiles.get(id);if(!p)return;
  const old=p.seen[source],next={},notify=new Set();
  for(const [key,version,kind] of rows){
   const k=sha(String(key)),v=sha(String(version));next[k]=v;
   if(kind&&((old&&old[k]!==v)||(!old&&['HACCP','REMINDER'].includes(kind))))notify.add(kind);
  }
  if(JSON.stringify(old)===JSON.stringify(next))return;
  p.seen[source]=next;
  for(const kind of notify)record(id,kind);
  void persist(id,p).catch(()=>{});
 }
 function dlc(id,alerts){
  if(!people.includes(id))return;
  void ready.then(()=>observe(id,'dlc',alerts.map(x=>[JSON.stringify([x.sector,x.lot,x.name,x.dlc]),x.level,'HACCP']))).catch(()=>{});
 }
 let provider,vapid,post;
 let reason='Web Push désactivé. Ajoutez --push-test à la commande de démarrage.';
 function unavailable(issue){
  reason=issue==='PUSH_MODULE_MISSING'?'Module web-push introuvable. Vérifiez la commande de compilation Render.':'Initialisation Web Push impossible. Consultez les journaux Render.';
 }
 function start(lib,transport){
  const keys=lib.generateVAPIDKeys();
  if(!keys?.publicKey||!keys?.privateKey||typeof transport!=='function')throw new Error('Push initialization');
  vapid={subject:ORIGIN,...keys};post=transport;provider=lib;
 }
 function endpoint(s){
  if(typeof s!=='string'||s.length>2048)return false;
  return /^https:\/\/(?:fcm\.googleapis\.com\/(?:fcm\/send|wp)\/|(?:[a-z0-9-]+\.)?push\.apple\.com\/|updates\.push\.services\.mozilla\.com\/wpush\/v[12]\/)[a-zA-Z0-9_:.=-]{12,1900}$/.test(s);
 }
 function allowed(args){
  const t=socketTarget(args),host=scope.getStore();
  return !!host&&!t.path&&t.host===host&&t.port===443;
 }
 function sendHttps(url,details){
  const u=new URL(url);
  return scope.run(u.hostname,()=>new Promise((resolve,reject)=>{
   const q=post(url,{method:'POST',agent:false,headers:details.headers,timeout:6000},r=>{r.resume();resolve(r.statusCode)});
   q.once('timeout',()=>q.destroy(new Error('timeout')));q.once('error',reject);q.end(details.body);
  }));
 }
 async function deliver(d,kind,trialId){
  if(!provider||!kinds.includes(kind)||!endpoint(d.sub.endpoint)||devices.get(d.key)!==d)return false;
  try{
   if(Date.now()>=d.until||!await d.trusted()){
    if(devices.get(d.key)===d)await forget(d);return false;
   }
   if(devices.get(d.key)!==d||(kind!=='TEST'&&silent(d.id,kind)))return false;
   const now=Date.now();
   if(kind==='TEST'&&now-(d.last[kind]||0)<5000)return false;
   d.last[kind]=now;
   const details=provider.generateRequestDetails(d.sub,JSON.stringify({kind,at:now,trialId}),{
    vapidDetails:vapid,TTL:kind==='CALL'?25:900,urgency:['CALL','URGENT','TASK_URGENT','PLAN_URGENT'].includes(kind)?'high':'normal',
    contentEncoding:'aes128gcm',topic:kind==='MISSED'?'CALL':kind
   });
   const code=await sendHttps(d.sub.endpoint,details);
   if(kind==='TEST'||code<200||code>=300)console.info('[B9F.6I] PUSH_HTTP',kind,code);
   if([404,410].includes(code)&&devices.get(d.key)===d)await forget(d);
   return code>=200&&code<300;
  }catch(e){
   const code=['ETIMEDOUT','ECONNRESET','ENOTFOUND','EAI_AGAIN'].includes(e?.code)?e.code:'FAILED';
   console.warn('[B9F.6I] PUSH_SEND_ERROR',kind,code);return false;
  }
 }
 function fire(tenant,ids,kind,eventId){
  if(tenant!=='testenfc'||!Array.isArray(ids)||!kinds.includes(kind))return;
  for(const id of people)if(ids.includes(id))void ready.then(()=>record(id,kind,eventId)).catch(()=>{});
 }
 function chat(tenant,ch,self,urgent,eventId){
  const m=ch?.participantIds;
  if(ch?.type!=='DIRECT'||!Array.isArray(m)||m.length!==2||!people.includes(self)||!people.every(id=>m.includes(id)))return;
  fire(tenant,m.filter(x=>x!==self),urgent?'URGENT':'MESSAGE',eventId);
 }
 function rh({tenantID,staffIds,category,eventId}){
  if(category==='MESSAGE'&&String(eventId).startsWith('rh-chat-'))fire(tenantID,staffIds,'RH',eventId);
  if(['DOCUMENT','PLANNING','POINTAGE','URGENT'].includes(category))fire(tenantID,staffIds,category==='URGENT'?'PLAN_URGENT':category,eventId);
 }
 function mount(app,state,auth,access){
  wake6=access?.wake;
  if(access){
   ready=restore(state,access);
   ready.catch(()=>console.warn('[B9F.6I] STORE_UNAVAILABLE'));
  }
  app.post('/api/staff/b9f3',async(req,res)=>{
   res.set('Cache-Control','no-store');
   const fail=(msg='Accès indisponible.',n=403)=>res.status(n).json({success:false,error:msg});
   const ok=data=>res.json({success:true,...data});
   try{
    if(state.db.name!==DB||req.body?.tenantID!=='testenfc')return fail();
    const id=await auth(req);
    if(!people.includes(id)||!req.pushDevice3)return fail();
    try{await ready}catch{return fail('Stockage des notifications indisponible. Vérifiez STORE_UNAVAILABLE sur Render.',503)}
    const key=req.pushDevice3.key,op=req.body.op;
    if(['count','feed','read','prefs','quiet','remove'].includes(op)){
     const p=profiles.get(id);
     p.items=p.items.filter(x=>x.at>Date.now()-30*86400000);
     if(op==='quiet'){
      const q=req.body.quiet;
      if(!validQuiet(q))return fail('Plage horaire invalide.',400);
      p.quiet=Object.fromEntries(Object.keys(defaults).map(k=>[k,q[k]]));
      await persist(id,p);
     }
     if(op==='remove'){
      if(typeof req.body.item!=='string')return fail();
      p.items=p.items.filter(x=>x.id!==req.body.item);
      await persist(id,p);
     }
     if(op==='read'){
      const changed=p.items.filter(row=>!row.read&&(req.body.item==='all'||req.body.item===row.id));
      if(changed.length){
       for(const row of changed)row.read=true;
       try{await persist(id,p)}catch(e){for(const row of changed)row.read=false;throw e}
       signal6(id);
      }
     }
     if(op==='prefs'){
      const {values,enabled}=req.body;
      if(typeof enabled!=='boolean'||!Array.isArray(values)||values.length>kinds.length||!values.every(x=>kinds.includes(x)&&x!=='TEST'))return fail();
      p.muted=enabled?p.muted.filter(x=>!values.includes(x)):[...new Set([...p.muted,...values])];
      await persist(id,p);
     }
     const newest=p.items[0];
     const latest=newest?{id:newest.id,kind:newest.kind,read:newest.read,alert:!silent(id,newest.kind)}:null;
     return ok({latest,active:devices.get(key)?.id===id&&devices.get(key)?.until>Date.now(),quiet:p.quiet||defaults,quietNow:silent(id,'INFO'),items:op==='count'?[]:p.items,muted:p.muted,unread:p.items.filter(x=>!x.read).length});
    }
    const d=devices.get(key);
    if(op==='off'){if(d?.id===id)await forget(d);return ok({});}
    if(!provider)return fail(reason,503);
    if(op==='config')return ok({publicKey:vapid.publicKey,active:d?.id===id&&d.until>Date.now()&&(!Object.hasOwn(req.body,'currentEndpoint')||req.body.currentEndpoint===d.sub.endpoint)});
    if(op==='test'){
     if(d?.id!==id)return fail('Activez les alertes sur cet appareil.',400);
     return await deliver(d,'TEST',typeof req.body.trialId==='string'&&/^[a-f0-9]{24}$/.test(req.body.trialId)?req.body.trialId:undefined)?ok({}):fail('Test non envoyé. Attendez 5 secondes ou réactivez les alertes.',409);
    }
    const sub=req.body.subscription;
    if(op!=='on'||req.body.publicKey!==vapid.publicKey||!endpoint(sub?.endpoint)||
       typeof sub.keys?.auth!=='string'||!/^[\w-]{22}$/.test(sub.keys.auth)||
       typeof sub.keys.p256dh!=='string'||!/^[\w-]{87}$/.test(sub.keys.p256dh))return fail('Abonnement incompatible.',400);
    for(const [k,v] of devices)if(v.until<Date.now()||v.sub.endpoint===sub.endpoint)await forget(v);
    if(devices.size>=20&&!devices.has(key))return fail('Limite du banc atteinte.',429);
    const stored={key,id,origin:ORIGIN,until:Date.now()+30*86400000,
      sub:{endpoint:sub.endpoint,keys:{auth:sub.keys.auth,p256dh:sub.keys.p256dh}}};
    await persist(deviceKey(key),stored);
    devices.set(key,{...stored,trusted:access?()=>access.trusted(id,key):req.pushDevice3.trusted,last:{}});
    return ok({});
   }catch{return fail();}
  });
 }
 setInterval(()=>{for(const [k,d] of devices)if(d.until<Date.now())void forget(d).catch(()=>{})},60000).unref();
 return {mount,fire,chat,rh,dlc,start,allowed,unavailable,drop,silent};
}
function worker3(){
 const route='/staff/portail-staff.html';
 self.addEventListener('push',e=>{
  let msg={};try{msg=e.data.json()}catch{}
  const kind=msg.kind==='CALL'&&Date.now()-msg.at>30000?'MISSED':msg.kind;
  const labels=new Map(Object.entries({CALL:'Appel entrant · Ouvrez iCHEF pour répondre.',MISSED:'Appel manqué · Ouvrez iCHEF pour rappeler.',MESSAGE:'Nouveau message privé.',URGENT:'Alerte urgente.',DOCUMENT:'Nouveau document RH.',RH:'Nouvelle communication RH.',PLANNING:'Votre planning a changé.',TEST:'Test réussi sur cet appareil.',TASK:'Mise à jour des tâches.',TASK_URGENT:'Tâche urgente.',PLAN_URGENT:'Alerte planning urgente.',REMINDER:'Échéance proche.',LEAVE:'Réponse disponible.',REPLACE:'Demande de remplacement.',POINTAGE:'Mise à jour du pointage.',DELIVERY:'Mise à jour des livraisons.',HACCP:'Alerte HACCP.'}));
  e.waitUntil((async()=>{
   await self.registration.showNotification('iCHEF Staff · Chablais (test)',{body:labels.get(kind)||'Ouvrez iCHEF Staff.',tag:'ichef3-'+(kind==='MISSED'?'CALL':labels.has(kind)?kind:'INFO'),renotify:true,data:{kind:labels.has(kind)?kind:'INFO'}});
   if(self.clients?.matchAll)for(const tab of await self.clients.matchAll({type:'window',includeUncontrolled:true})){
    if(new URL(tab.url).pathname===route)tab.postMessage({type:'received6',kind,trialId:msg.trialId})
   }
  })());
 });
 self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil((async()=>{
   const pages=await self.clients.matchAll({type:'window',includeUncontrolled:true});
   const tab=pages.find(c=>new URL(c.url).pathname===route);
   const kind=e.notification.data?.kind||'INFO';
   if(tab){tab.postMessage({type:'jump4',kind});return tab.focus()}
   return self.clients.openWindow(route+'?alert4='+encodeURIComponent(kind));
  })());
 });
}

function mobile3(){
 const $=s=>document.getElementById('ichef-notif-v308-'+s);
 const bell=$('btn'),panel=$('panel'),on=$('enable'),off=$('disable'),test=$('refresh'),msg=$('message');
 const ua=navigator.userAgent,apple=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
 const android=/Android/.test(ua),win=/Windows NT/.test(ua),computer6=!apple&&!android;
 const installH=apple&&!navigator.standalone&&!window.matchMedia('(display-mode: standalone)').matches;
 const platformH=apple?'iPhone et iPad':android?'Android':win?'Windows':'Ordinateur';
 on.textContent=computer6?'Activer sur cet ordinateur':'Activer sur cet appareil';
 test.textContent=computer6?'Tester le serveur':'Tester sur cet appareil';
 const help6=computer6?'Dans les paramètres du site, autorisez les notifications. Vérifiez aussi les notifications du navigateur ou d’iCHEF dans les réglages de votre ordinateur.':'Autorisez les notifications dans les réglages du téléphone.';
 msg.setAttribute('role','status');
 const supported='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
 const account=()=>{try{return requireStaffSession()&&['B9C-ALICE','B9C-BRUNO'].includes(staffChatSelfId())?staffChatSelfId():''}catch{return ''}};
 let owner='',busy=false,active=false;
 const api=(op,extra={})=>staffChatApi('/api/staff/b9f3',{method:'POST',timeoutMs:10000,body:JSON.stringify({op,tenantID:'testenfc',...extra})});
 const indicator=document.createElement('div');
 indicator.id='ichef-notif-state6e';indicator.setAttribute('role','status');indicator.setAttribute('aria-live','polite');
 on.parentElement.before(indicator);
 function mark6e(key){
  const [icon,label,color,bg]=({
   yes:['✓',computer6?'Notifications activées sur cet ordinateur':'Notifications activées sur cet appareil','#73edb8','#10362c'],
   install:['↓','Ajoutez iCHEF à l’écran d’accueil','#ffdc91','#302817'],
   unsupported:['!','Notifications Web indisponibles','#ffdc91','#302817'],
   no:['○','Notifications désactivées','#c2ced5','#18232a'],
   wait:['…','Vérification en cours…','#ffdc91','#302817'],
   blocked:['!','Autorisation bloquée','#ffaca7','#391e21'],
   missing:['○','Autorisation à confirmer','#ffdc91','#302817'],
   error:['!','Activation non confirmée','#ffaca7','#391e21']
  })[key];
  guideH(key);indicator.dataset.state=key;
  indicator.style.cssText='display:flex;align-items:center;gap:10px;border-radius:12px;padding:11px 12px;margin:12px 0;color:'+color+';background:'+bg+';font:650 14px/1.35 system-ui';
  const symbol=document.createElement('span');symbol.setAttribute('aria-hidden','true');symbol.textContent=icon;
  symbol.style.cssText='display:grid;place-items:center;border:1.5px solid currentColor;border-radius:50%;width:24px;height:24px;flex-shrink:0;font:800 17px/1 system-ui';
  indicator.replaceChildren(symbol,document.createTextNode(label));
 }
 const paint=value=>{ 
  mark6e(value?'yes':'no');
  active=value;on.hidden=value;off.hidden=!value;test.hidden=!value;
  on.style.display=value?'none':'';off.style.display=test.style.display=value?'':'none';
 };
 const badge=bell.querySelector('b'),list=$('list');
 const groups=[
  ['Appels',['CALL','MISSED']],['Messages privés',['MESSAGE','URGENT']],['Planning',['PLANNING','PLAN_URGENT']],
  ['RH et documents',['RH','DOCUMENT','LEAVE','REPLACE']],['Pointages',['POINTAGE']],
  ['Tâches',['TASK','TASK_URGENT','REMINDER']],['Livraisons',['DELIVERY']],['HACCP',['HACCP']]
 ];
 const labels={CALL:'Appel entrant',MISSED:'Appel manqué',MESSAGE:'Message privé',URGENT:'Message urgent',RH:'Communication RH',DOCUMENT:'Document RH',PLANNING:'Planning modifié',PLAN_URGENT:'Planning urgent',REMINDER:'Tâche à échéance dans l’heure',TASK:'Tâche attribuée ou modifiée',TASK_URGENT:'Tâche urgente',LEAVE:'Décision de congé',REPLACE:'Demande de remplacement',DELIVERY:'Livraison à vérifier',HACCP:'Alerte HACCP',POINTAGE:'Pointage à vérifier'};
 const sections={CALL:'messages',MISSED:'messages',MESSAGE:'messages',URGENT:'messages',RH:'messages',DOCUMENT:'documents',PLANNING:'planning',PLAN_URGENT:'planning',POINTAGE:'pointages',LEAVE:'demandes',REPLACE:'demandes',TASK:'staff-ops-tasks-card',TASK_URGENT:'staff-ops-tasks-card',REMINDER:'staff-ops-tasks-card',DELIVERY:'staff-ops-delivery-card',HACCP:'ichef-v223-staff-haccp'};
 function jump(kind){
  if(!account()||!Object.hasOwn(sections,kind))return;
  panel.classList.remove('open');focusStaffSection(sections[kind]);
  if(['MESSAGE','URGENT','RH'].includes(kind)){
   const id=account();
   void (async()=>{
    if(!window.STAFF_CHAT?.channels?.length)await refreshStaffChatChannels({openFirst:false});
    if(id!==account())return;
    const ch=window.STAFF_CHAT?.channels?.find(c=>kind==='RH'?c.type==='CUSTOM'&&c.id==='rh:'+id:c.type==='DIRECT'&&c.participants?.length===2&&['B9C-ALICE','B9C-BRUNO'].every(p=>c.participants.includes(p)));
    if(ch)await openStaffChatChannel(ch.id);
   })().catch(()=>{});
  }
  if(kind==='MISSED')document.getElementById('staff-video-history')?.click();
 }
 const nav=kind=>{if(account())jump(kind)};
 navigator.serviceWorker?.addEventListener?.('message',e=>{if(e.data?.type==='jump4')nav(e.data.kind)});
 let seq=0,pending=new URLSearchParams(location.search).get('alert4');
 function node(parent,tag,text){
  const n=document.createElement(tag);n.textContent=text;parent.append(n);
  if(tag==='button')n.type='button';return n;
 }
 const local6=node(on.parentElement,'button',win?'Tester Windows':'Test local');
 local6.id='ichef-test-windows';local6.hidden=!computer6;
 if(!computer6)local6.style.display='none';
 const state6=node(panel,'p','');panel.insertBefore(state6,msg);
 state6.setAttribute('role','status');state6.style.cssText='color:#c7e9df;font:500 14px/1.4 system-ui';
 function status6(text){state6.textContent=text}
 const guide=node(panel,'details','');guide.id='guide6h';indicator.after(guide);
 const heading=node(guide,'summary','Guide · '+platformH);
 const steps=node(guide,'ol','');
 const site=node(guide,'code',location.origin);
 const copy=node(guide,'button','Copier l’adresse du site');
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(location.origin);copy.textContent='Adresse copiée'}catch{const range=document.createRange();range.selectNodeContents(site);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);copy.textContent='Copiez le texte sélectionné'}};
 const check=node(guide,'button','Vérifier à nouveau');check.onclick=()=>run('config');
 const notice=node(bell,'span','!');notice.id='notice6h';notice.hidden=true;
 const css=node(panel,'style','');
 css.textContent=`
 #guide6h{border:1px solid #355453;border-radius:12px;margin:8px 0;padding:0 12px;background:#102429;color:#e5f3f4;font:14px/1.45 system-ui}
 #guide6h summary{min-height:24px;color:#9ce4ca}
 #guide6h ol{padding-left:22px;margin:2px 0 10px}
 #guide6h li{margin-bottom:6px}
 #guide6h code{display:block;overflow-wrap:anywhere;color:#ffdc91;margin-bottom:8px;user-select:all}
 #guide6h [hidden],#notice6h[hidden],#ichef-notif-v308-panel button[hidden]{display:none!important}
 #guide6h button,#ichef-notif-v308-panel button:not(#ichef-notif-v308-close){min-height:44px;white-space:normal}
 #guide6h button{margin:0 5px 10px 0;padding:8px}
 #notice6h{position:absolute;left:-5px;top:-5px;border-radius:50%;background:#ffce78;color:#251808;width:19px;height:19px;font:800 15px/19px system-ui;text-align:center}
 `;
 on.parentElement.style.flexWrap='wrap';
 let trialH=null,deadlineH,seenH='',lastH='';
 function resetH(){clearTimeout(deadlineH);trialH=null;status6('');state6.style.color='#c7e9df'}
 function guideH(key){
  const denied=key==='blocked',unavailable=installH||!supported;
  notice.hidden=!account()||key==='yes'||key==='wait';
  bell.title=notice.hidden?'Notifications':'Notifications à configurer';
  if(key==='wait')return;
  const expanded=denied||unavailable||key==='error';
  if(lastH!==key)guide.open=expanded||key==='missing';
  lastH=key;
  heading.textContent=(installH?'Installer iCHEF':denied?'Débloquer les alertes':key==='yes'?'Pas de bannière ?':'Configurer les alertes')+' · '+platformH;
  const instructions=installH?['Dans Safari, ouvrez le menu Partager et choisissez Sur l’écran d’accueil.','Ajoutez iCHEF puis ouvrez son icône depuis l’écran d’accueil (iOS ou iPadOS 16.4 minimum).','Ouvrez la cloche et appuyez sur Activer.']:
   !supported?['Ouvrez iCHEF dans un navigateur récent compatible avec les notifications Web. La cloche reste accessible.']:
   apple?['Dans Réglages → Notifications → iCHEF, autorisez les notifications et les bannières.','Vérifiez le mode Concentration.']:
   android?['Dans Chrome, ouvrez les paramètres du site iCHEF depuis l’icône près de l’adresse. Dans Autorisations, autorisez les notifications.','Dans Android, vérifiez Paramètres → Applications → Chrome ou iCHEF → Notifications.']:
   [win&&/Chrome\//.test(ua)&&!/Edg\//.test(ua)?'Dans Chrome, ouvrez chrome://settings/content/notifications. Sous « Autorisés à envoyer des notifications », ajoutez l’adresse ci-dessous.': 'Dans les autorisations du site, réglez Notifications sur Autoriser.',
    win?'Dans Windows, ouvrez Paramètres → Système → Notifications. Vérifiez les bannières du navigateur ou d’iCHEF et le mode Ne pas déranger.':'Vérifiez les alertes du navigateur dans les réglages du système.'];
  if(!unavailable)instructions.push(key==='yes'?'Lancez le test serveur et vérifiez le centre de notifications.':'Revenez ici, vérifiez à nouveau puis appuyez sur Activer et choisissez Autoriser.');
  steps.replaceChildren();for(const line of instructions)node(steps,'li',line);
  site.hidden=copy.hidden=!computer6||unavailable;
  check.hidden=unavailable;
  if(denied||unavailable){on.hidden=local6.hidden=true;on.style.display=local6.style.display='none'}
  else{local6.hidden=!computer6;local6.style.display=computer6?'':'none'}
  if(key!=='yes')resetH();
  if(key==='missing')local6.style.display='none';
 }
 function permissionH(){return window.Notification?.permission||'unsupported'}
 function refreshH(){
  if(!account()||busy||document.hidden)return;
  if(seenH!==permissionH()||panel.classList.contains('open'))void run('config')
 }
 window.addEventListener('focus',refreshH);
 document.addEventListener('visibilitychange',refreshH);
 async function display6(kind,trial=false,valid=()=>true){
  const options={body:trial?'Test local sur cet ordinateur.':labels[kind]||'Nouvelle alerte',tag:trial?'ichef-local-test':'ichef3-'+kind,data:{kind},renotify:trial};
  const reg=await Promise.resolve(ichefStaffRegistrationV341()).catch(()=>null);
  if(!valid())return;
  if(reg?.showNotification){
   if(!trial&&reg.getNotifications){
    const existing=await reg.getNotifications({tag:options.tag});
    if(!valid()||existing.some(n=>n.timestamp>Date.now()-6000))return;
   }
   await reg.showNotification('iCHEF Staff',options);
  }else{
   const n=new Notification('iCHEF Staff',options);
   n.onclick=()=>{window.focus();n.close();if(!trial&&valid())jump(kind)};
   n.onerror=()=>status6('Notification locale refusée par le navigateur.');
  }
 }
 local6.onclick=async()=>{
  const id=account();if(!id)return;
  local6.disabled=true;
  try{
   if(!('Notification' in window))throw Error('Navigateur incompatible.');
   if(Notification.permission!=='granted'&&await Notification.requestPermission()!=='granted'){status6(help6);return}
   await display6('TEST',true,()=>account()===id);
   if(account()===id)status6('Test local transmis au navigateur. Aucune bannière ? Vérifiez le centre de notifications et le mode Ne pas déranger.');
  }catch(e){status6('Test local impossible · '+(e.name||'Erreur')+'. '+help6)}
  finally{local6.disabled=false}
 };
 const received6=new Map();
 navigator.serviceWorker?.addEventListener?.('message',e=>{
  if(e.data?.type==='received6'){
   received6.set(e.data.kind,Date.now());
   if(e.data.kind==='TEST'&&trialH&&trialH.id===account()&&e.data.trialId===trialH.token){
    resetH();state6.style.color='#73edb8';status6('✓ Test reçu par le navigateur. Vérifiez la bannière sur cet appareil.');
   }
  }
 });
 function relay6(x,d){
  if(!computer6||!d.active||!x.alert||x.read||!['granted'].includes(window.Notification?.permission)||['CALL','MISSED'].includes(x.kind))return;
  const id=account(),since=Date.now()-2500;
  const valid=()=>account()===id&&last6===x.id&&Notification.permission==='granted'&&(received6.get(x.kind)||0)<since;
  setTimeout(async()=>{
   if(!valid())return;
   try{
    const current=await api('count');
    if(current.active&&current.latest?.id===x.id&&current.latest.alert&&!current.latest.read&&valid())await display6(x.kind,false,valid)
   }catch{}
  },2400)
 }
 const privacy=node(list,'small','30 jours maximum · Les alertes affichent leur catégorie sans nom ni contenu. Les services de notification du navigateur assurent la livraison.');
 const prefs=node(list,'details','');node(prefs,'summary','Choisir mes alertes');
 const options=node(prefs,'div',''),all=node(list,'button','Tout marquer comme lu'),rows=node(list,'div','');
 const style6=document.createElement('style');
 style6.textContent='#ichef-notif-v308-panel input[type=checkbox]{appearance:none!important;width:46px!important;height:27px!important;flex:none;border-radius:18px!important;padding:3px!important;border:1px solid #738486!important;background:#384347!important;cursor:pointer}#ichef-notif-v308-panel input[type=checkbox]:before{content:"";display:block;background:white;border-radius:50%;height:19px;width:19px}#ichef-notif-v308-panel input[type=checkbox]:checked{background:#16775f!important}#ichef-notif-v308-panel input[type=checkbox]:checked:before{transform:translateX(19px)}#ichef-notif-v308-panel input:focus-visible{outline:2px solid #ffdb82;outline-offset:3px}#ichef-notif-v308-panel summary{padding:10px 0;cursor:pointer;font-weight:650}#ichef-notif-v308-panel{max-height:calc(100dvh - 130px);overscroll-behavior:contain}';
 panel.append(style6);
 const pausePanel=node(list,'details','');
 list.insertBefore(pausePanel,prefs);
 const caption=node(pausePanel,'summary','Ne pas déranger');
 const form=node(pausePanel,'div','');
 form.style.cssText='display:grid;gap:10px;padding:12px 0;color:#e3eeee';
 function control(name,type){
  const line=node(form,'label',name);
  line.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px';
  const field=node(line,'input','');field.type=type;if(type==='checkbox')field.setAttribute('role','switch');
  field.style.cssText=type==='checkbox'?'width:22px;height:22px;accent-color:#e4c57e':'width:122px;color-scheme:dark;padding:8px;border-radius:8px';
  return field;
 }
 const pause=control('Silence jusqu’à désactivation','checkbox'),enabled=control('Plage quotidienne','checkbox'),
 from=control('Début','time'),to=control('Fin','time'),urgent=control('Autoriser les alertes urgentes','checkbox');
 const zone=node(form,'select','');
 zone.setAttribute('aria-label','Fuseau horaire');
 zone.style.cssText='padding:10px;background:#102327;color:white;border-radius:8px;width:100%';
 function addZone(z){if(![...zone.options].some(o=>o.value===z))node(zone,'option',z).value=z}
 for(const z of ['Europe/Paris','Europe/Zurich',Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC','UTC'])addZone(z);
 node(form,'small','Les appels restent visibles sans sonnerie. Les alertes restent dans la cloche. Une catégorie désactivée reste silencieuse même en cas d’urgence.');
 const save=node(form,'button','Enregistrer'),feedback=node(form,'span','');
 feedback.setAttribute('role','status');
 save.onclick=async()=>{
  if(!from.value||!to.value||from.value===to.value){feedback.textContent='Choisissez deux heures différentes.';return}
  save.disabled=true;
  const ok=await feed('quiet',{quiet:{pause:pause.checked,enabled:enabled.checked,from:from.value,to:to.value,urgent:urgent.checked,zone:zone.value}});
  save.disabled=false;feedback.style.color=ok?'#73edb8':'#ffaca7';feedback.textContent=ok?'✓ Réglages enregistrés.':'Échec de l’enregistrement.';
 };
 function securityNav6g(){
  const card=document.getElementById('staff-security-card');
  if(!card||card.querySelector('[data-nav6g]'))return;
  const bar=node(card,'div','');bar.dataset.nav6g='1';card.prepend(bar);
  bar.style.cssText='display:flex;flex-wrap:wrap;gap:8px;position:sticky;top:0;background:#091719;padding:6px;z-index:5;grid-column:1/-1';
  for(const [label,target] of [['− Réduire','messages'],['× Fermer','accueil']]){
   const b=node(bar,'button',label);
   b.style.cssText='flex:1;min-height:44px;border-radius:10px;background:#163135;color:#fff;border:1px solid #547476;font:600 14px system-ui';
   b.title=target==='messages'?'Retour aux messages':'Retour à l’accueil';
   b.onclick=()=>{if(account())focusStaffSection(target)};
  }
 }
 securityNav6g();
 const manage=node(list,'button','Mes appareils');
 list.insertBefore(manage,all);
 manage.onclick=()=>{panel.classList.remove('open');securityNav6g();focusStaffSection('staff-security-card');void loadStaffSecurityDevices()};
 const setBadge=n=>{badge.hidden=!n;badge.style.display=n?'':'none';badge.textContent=n>99?'99+':n?String(n):'';bell.setAttribute('aria-label',n?'Notifications iCHEF · '+n+' non lues':'Notifications iCHEF')};
 let last6=null,polling6=false,again6=false,timer6,mutations6=0;
 const toast6=document.createElement('button');
 toast6.type='button';toast6.hidden=true;toast6.setAttribute('aria-live','polite');
 toast6.style.cssText='position:fixed;right:18px;top:35px;z-index:6500;max-width:calc(100vw - 36px);background:#112328;color:#fff;border:1px solid #d7ad5c;border-radius:14px;padding:16px 20px;box-shadow:0 10px 34px #0008;cursor:pointer;text-align:left;font:600 15px/1.45 system-ui';
 document.body.append(toast6);
 function hide6(){clearTimeout(timer6);toast6.hidden=true;toast6.style.display='none';toast6.textContent=''}
 toast6.onclick=()=>{hide6();if(!panel.classList.contains('open'))bell.click()};
 function update6(d){
  if(active&&!busy&&(d.active===false||window.Notification?.permission!=='granted')){
   paint(false);
   if(window.Notification?.permission==='denied'){mark6e('blocked');msg.textContent=help6}
   else msg.textContent='Réactivez les alertes sur cet appareil.';
  }
  const x=d.latest||null,prev=last6;
  if(!d.unread)hide6();
  last6=x?.id||'';
  setBadge(d.unread);
  if(prev===null||!x||prev===x.id||!x.alert||x.read||!computer6)return;
  relay6(x,d);
  if(document.hidden)return;
  if(panel.classList.contains('open')){status6('Nouvelle alerte · '+(labels[x.kind]||'Notification'));return}
  hide6();toast6.textContent='iCHEF  ·  '+(labels[x.kind]||'Nouvelle notification')+'  ›';
  toast6.hidden=false;toast6.style.display='block';timer6=setTimeout(hide6,7500)
 }
 async function poll6(){
  if(!account()||(document.hidden&&!computer6))return;
  if(polling6||mutations6){again6=true;return}
  const id=account(),serial=seq;
  polling6=true;
  try{
   const data=await api('count');
   if(id===account()&&serial===seq&&!mutations6)update6(data);
  }catch{}finally{polling6=false;flush6()}
 }
 function flush6(){if(again6&&!polling6&&!mutations6){again6=false;void poll6()}}
 window.addEventListener('ichef:bell6',poll6);
 window.addEventListener('focus',poll6);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)void poll6();else hide6()});
 setInterval(()=>{if(!document.hidden)void poll6()},computer6?9000:20000);
 const clearBox=()=>{seq++;hide6();last6=null;received6.clear();status6('');pausePanel.open=false;feedback.textContent='';rows.replaceChildren();options.replaceChildren();setBadge(0);prefs.open=false};
 async function feed(op='feed',extra={}){
  const id=account(),serial=++seq;if(!id)return;mutations6++;
  try{
   const d=await api(op,extra);
   if(serial!==seq||id!==account()||!Array.isArray(d.items))return;
   update6(d);if(op==='count')return;all.hidden=!d.unread;options.replaceChildren();
   for(const [text,values] of groups){
    const l=node(options,'label','');l.style.cssText='display:flex;align-items:center;gap:12px;min-height:44px;color:white';
    const input=node(l,'input','');input.type='checkbox';input.setAttribute('role','switch');input.style.cssText='width:21px;height:21px;accent-color:#e4c57e';
    input.checked=!d.muted.includes(values[0]);l.append(text);
    const tick=node(l,'span',input.checked?'✓':'');tick.style.cssText='color:#73edb8;font:800 18px system-ui';tick.setAttribute('aria-hidden','true');
    input.onchange=async()=>{
     const id=account(),enabled=input.checked;tick.textContent='…';
     for(const t of options.querySelectorAll('input'))t.disabled=true;
     const saved=await feed('prefs',{values,enabled});
     if(id!==account())return;
     if(!saved&&l.isConnected){input.checked=!enabled;tick.textContent=input.checked?'✓':'';status6('Modification non confirmée. Rouvrez la cloche.')}
    };
   }
   if(d.quiet){
    const q=d.quiet;
    if(!pausePanel.open||op==='quiet'){
     pause.checked=q.pause;enabled.checked=q.enabled;urgent.checked=q.urgent;from.value=q.from;to.value=q.to;addZone(q.zone);zone.value=q.zone;
    }
    caption.textContent='Ne pas déranger · '+(d.quietNow?'actif':q.enabled?q.from+' – '+q.to:'désactivé');
   }
   rows.replaceChildren();
   if(!d.items.length)node(rows,'p','Aucune notification pour le moment.');
   for(const x of d.items){
    const line=node(rows,'div','');line.style.cssText='display:flex;align-items:center;gap:6px';
    const b=node(line,'button','');b.className='notif-item'+(x.read?'':' unread');
    b.style.cssText='width:100%;text-align:left;margin:4px 0;min-height:54px';
    node(b,'strong',(x.read?'':'● ')+(labels[x.kind]||'Notification'));
    node(b,'small',new Date(x.at).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'}));
    b.onclick=()=>{void feed('read',{item:x.id});jump(x.kind)};
    const del=node(line,'button','×');del.style.cssText='min-width:44px;font-size:22px';
    del.setAttribute('aria-label','Supprimer cette notification');
    del.onclick=()=>{if(confirm('Retirer cette alerte de la cloche ? Le contenu d’origine sera conservé.'))void feed('remove',{item:x.id})};
   }
   return true;
  }catch{if(serial===seq){feedback.textContent='Historique indisponible. Rouvrez la cloche.';for(const t of options.querySelectorAll('input'))t.disabled=false;again6=true}}
  finally{mutations6--;flush6()}
 }
 all.onclick=()=>feed('read',{item:'all'});

 function sync(){
  const id=account();
  if(id!==owner){clearBox();if(id)void feed()}
  if(id&&pending){const kind=pending;pending=null;const u=new URL(location.href);u.searchParams.delete('alert4');history.replaceState(null,'',u.href);setTimeout(()=>{if(account()===id)jump(kind)},800)}
  if(id!==owner){panel.classList.remove('open');paint(false);owner=id;msg.textContent='';
   if(id)queueMicrotask(()=>{if(account()===id)void run('config')});}
  bell.classList.toggle('show',!!id);
 }
 async function run(op){
  if(!account()||busy)return;
  const id=account();busy=true;
  const guard=()=>{if(account()!==id)throw Error('Session terminée.')};
  msg.textContent='Vérification…';
  if(op!=='test')mark6e('wait');
  on.disabled=off.disabled=test.disabled=true;
  try{
   if(installH||!supported){paint(false);mark6e(installH?'install':'unsupported');msg.textContent='';return}
   if(op==='config'&&Notification.permission!=='granted'){paint(false);mark6e(Notification.permission==='denied'?'blocked':'missing');msg.textContent='';return}

   if(op==='on'&&await Notification.requestPermission()!=='granted')throw Error(help6);
   guard();
   let reg=await ichefStaffRegistrationV341();
   if(!reg&&navigator.serviceWorker.register){
    await navigator.serviceWorker.register('/staff/sw-staff.js?v=b9f6i',{scope:'/staff/',updateViaCache:'none'});
    await Promise.race([navigator.serviceWorker.ready,new Promise(r=>setTimeout(r,4500))]);
    reg=await ichefStaffRegistrationV341();
   }
   guard();
   if(!reg?.pushManager)throw Error('Fermez puis rouvrez iCHEF pour actualiser les notifications.');
   let sub=await reg.pushManager.getSubscription();guard();
   if(op==='off'){
    try{await api('off')}finally{await sub?.unsubscribe();paint(false)}
    msg.textContent='Alertes Push désactivées.';return;
   }
   if(op==='test'){
    if(!sub||Notification.permission!=='granted'){paint(false);throw Error(help6)}
    resetH();
    const token=Array.from(crypto.getRandomValues(new Uint8Array(12)),v=>v.toString(16).padStart(2,'0')).join('');
    trialH={id,token};status6('Envoi du test…');await api('test',{trialId:token});guard();msg.textContent='';
    if(trialH?.token===token){
     status6('Test envoyé. En attente de réception…');
     deadlineH=setTimeout(()=>{if(trialH?.token===token&&account()===id){status6('Réception non confirmée après 15 s. Vérifiez le centre de notifications.');guide.open=true}},15000);
    }
    return
   }
   const cfg=await api('config',{currentEndpoint:sub?.endpoint||''});guard();
   const raw=cfg.publicKey.replace(/-/g,'+').replace(/_/g,'/');
   const key=Uint8Array.from(atob(raw+'='.repeat((4-raw.length%4)%4)),c=>c.charCodeAt(0));
   const previous=new Uint8Array(sub?.options?.applicationServerKey||[]);
   const match=previous.length===key.length&&key.every((x,i)=>x===previous[i]);
   if(op==='config'){
    if(Notification.permission==='granted'&&(!sub||!match||!cfg.active)){
     guard();paint(false);
     msg.textContent='Autorisation accordée, mais '+(!sub?'aucun abonnement local.':!match?'la clé du serveur a changé.':'cet abonnement est absent ou expiré sur le serveur.')+' Appuyez sur Activer. Après une déconnexion, réactivez les alertes sur cet appareil.';
     return;
    }
    guard();paint(Notification.permission==='granted'&&!!sub&&match&&cfg.active);
    if(Notification.permission==='default')mark6e('missing');
    msg.textContent=active?'Utilisez le test serveur pour vérifier la réception.':'Activez les alertes pour recevoir les appels et messages, même portail fermé.';return;
   }
   if(sub&&!match){await sub.unsubscribe();sub=null;}
   guard();
   sub??=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
   guard();await api('on',{subscription:sub.toJSON(),publicKey:cfg.publicKey});guard();
   const confirmed=await reg.pushManager.getSubscription();guard();
   if(!confirmed?.endpoint||confirmed.endpoint!==sub.endpoint||Notification.permission!=='granted')throw Error('Abonnement non confirmé sur cet appareil.');
   const verified=await api('config',{currentEndpoint:confirmed.endpoint});guard();
   if(!verified.active||verified.publicKey!==cfg.publicKey||Notification.permission!=='granted')throw Error('Confirmation du serveur indisponible.');
   paint(true);msg.textContent='Alertes activées. Envoyez un test.';
  }catch(e){
   if(id!==account())return;
   if(op==='test'){
    resetH();status6('Test serveur non confirmé.');
    setTimeout(()=>{if(account()===id&&!busy)void run('config')},3000);
   }
   const permission=window.Notification?.permission;
   if(op!=='test'||permission!=='granted'||!active){
    paint(false);mark6e(permission==='denied'?'blocked':permission==='default'?'missing':'error');
   }
   msg.textContent=permission==='denied'?'':e.name==='NotAllowedError'?help6:e.message||'Activation impossible.';
  }finally{seenH=permissionH();busy=false;on.disabled=off.disabled=test.disabled=false}
 }
 bell.onclick=()=>{
  sync();if(!owner||!panel.classList.toggle('open'))return;
  setBadge(0);hide6();if(!trialH)status6('');all.hidden=true;feedback.textContent='';
  rows.replaceChildren();node(rows,'p','Chargement des notifications…');
  void feed('read',{item:'all'}).then(ok=>{if(!ok&&panel.classList.contains('open')&&rows.textContent==='Chargement des notifications…')rows.textContent='Rouvrez la cloche pour réessayer.'});
  void run('config');
 };
 $('close').onclick=()=>panel.classList.remove('open');
 on.onclick=()=>run('on');off.onclick=()=>run('off');test.onclick=()=>run('test');
 window.addEventListener('ichef:logoutD',()=>{
  owner='';clearBox();paint(false);panel.classList.remove('open');
  if(!supported)return;
  try{fetch('/api/staff/b9f3',{method:'POST',keepalive:true,headers:{...authHeaders(),'Content-Type':'application/json'},body:JSON.stringify({op:'off',tenantID:'testenfc'})}).catch(()=>{})}catch{}
  ichefStaffRegistrationV341().then(async r=>{
   if(!r)return;
   for(const n of await r.getNotifications())n.close();
   await (await r.pushManager.getSubscription())?.unsubscribe();
  }).catch(()=>{});
 });
 if(navigator.permissions?.query)navigator.permissions.query({name:'notifications'}).then(p=>{
  p.onchange=refreshH
 }).catch(()=>{});
 sync();setInterval(sync,2000);
}

function access4(){
 return {
  wake(id){const room=ichefStaffUserRoom('testenfc',id);if(room)io.to(room).emit('ichef-bell6')},

  async trusted(id,key){
   const found=await IchefStaffTrustedDevice.exists({tenantID:'testenfc',staffId:id,deviceHash:key,revokedAt:null});
   if(!found)return false;
   const state=await AppState.findOne({tenantID:'testenfc',__b9cFixture:'ichef-b9c-fixture-v1'},{'activeOrders.DIRECTORY_MASTER':1,'activeOrders.STAFF_ACCESS':1}).lean();
   return !!state&&ttB9cPrimary(state.activeOrders,id);
  },
  async scan(ids,observe){
   const tenantID='testenfc';
   const doc=await AppState.findOne({tenantID,__b9cFixture:'ichef-b9c-fixture-v1'},
    {'activeOrders.STAFF_ACCESS':1,'activeOrders.DIRECTORY_MASTER':1,'activeOrders.STAFF_REQUESTS':1,'activeOrders.REQUESTS_MASTER':1}).lean();
   if(!doc)return;
   const o=doc.activeOrders;
   const tasks=await IchefOpsTask.find({tenantID,status:{$in:['TODO','IN_PROGRESS','BLOCKED']}},
    {taskId:1,assignedStaffIds:1,assignedTeamKeys:1,updatedAt:1,sourceType:1,dueAt:1,priority:1}).sort({updatedAt:-1}).limit(500).lean();
   for(const id of ids){
    if(!ttB9cPrimary(o,id))continue;
    const staff=ttB9cArray(o.DIRECTORY_MASTER).find(x=>x.id===id);
    const team=staff&&ichefOpsSelf({staff,claims:{staffId:id}}).deptKey;
    const events=[];
    for(const t of tasks){
     if(!t.assignedStaffIds?.includes(id)&&!(team&&ichefOpsSectorKey(team)&&t.assignedTeamKeys?.some(x=>ichefOpsSectorKey(x)===ichefOpsSectorKey(team))))continue;
     const delivery=t.sourceType==='PURCHASE_ORDER';
     const due=Date.parse(t.dueAt)-Date.now();
     events.push([t.taskId,t.updatedAt,delivery?'DELIVERY':t.priority==='URGENT'?'TASK_URGENT':'TASK']);
     if(due>0&&due<=3600000)events.push(['due:'+t.taskId,t.dueAt,delivery?'DELIVERY':'REMINDER']);
    }
    observe(id,'tasks',events);
    const rows=new Map();
    for(const r of [...ttB9cArray(o.STAFF_REQUESTS),...ttB9cArray(o.REQUESTS_MASTER)]){
     if(!r?.id||!ttB9cOwner(r,id)||(r.technicalStaffId&&r.technicalStaffId!==id)||(r.tenantID&&r.tenantID!==tenantID))continue;
     const at=Math.max(...[r.updatedAt,r.decidedAt,r.processedAt,r.createdAt].map(d=>Date.parse(d)||0));
     if((rows.get(r.id)?.at||0)>at)continue;
     const type=String(r.requestType||r.type||'').toUpperCase(),status=ttB9cStatus(r.status);
     const kind=/REMPLAC|SWAP|REPLACE/.test(type)?'REPLACE':/VAC|CONG|LEAVE/.test(type)&&['Acceptée','Refusée','Annulée'].includes(status)?'LEAVE':null;
     rows.set(r.id,{at,status,kind});
    }
    observe(id,'requests',[...rows].map(([key,v])=>[key,v.status,v.kind]));
   }
  }
 };
}
