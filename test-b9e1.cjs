'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto');
const {spawn}=require('node:child_process'),{once}=require('node:events');
const assert=require('node:assert/strict'),express=require('express'),mongoose=require('mongoose');
const stage=require('./b9e1-staging.cjs'),api=require('./b9e1.cjs');
const root=path.resolve(process.argv[2]||__dirname),temp=fs.mkdtempSync(path.join(os.tmpdir(),'ichef-test-'));
const dbPath=path.join(temp,'db'),log=path.join(temp,'mongod.log');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let mongo,http;
async function run(){
 stage.buildRuntime(root,temp);
 const s=fs.readFileSync(path.join(temp,'server.js'),'utf8').replaceAll('\r','');
 function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i+1);assert(i>=0&&j>i,a);return s.slice(i,j)}
 fs.mkdirSync(dbPath);
 const port=crypto.randomInt(32000,49000);
 async function startDB(){
 if(fs.existsSync(log))fs.unlinkSync(log);
 mongo=spawn(process.argv[3]||'mongod',['--nounixsocket','--bind_ip','127.0.0.1','--port',String(port),'--dbpath',dbPath,'--logpath',log,'--wiredTigerCacheSizeGB','0.25'],{stdio:'ignore'});
 await once(mongo,'spawn');
 for(let i=0;i<150;i++){
  assert(mongo.exitCode===null,'MongoDB arrêté');
  if(fs.existsSync(log)&&fs.readFileSync(log,'utf8').includes('Waiting for connections'))break;
  await sleep(100);assert(i<149,'MongoDB indisponible');
 }
 }
 await startDB();
 const uri='mongodb://127.0.0.1:'+port+'/ichef_time_trust_b9c_test';
 const connect=()=>mongoose.connect(uri,{serverSelectionTimeoutMS:4000});
 await connect();
 const {state,tenant}=stage.fixtureDocuments();
 const app=express(),events=[],io={to:()=>({emit:k=>events.push(k)})};
 const gate=stage.makeGate(crypto.randomBytes(32).toString('hex'),()=>true);
 app.use(gate.middleware,express.json({limit:'64kb'}),gate.tenantMiddleware);
 const Tenant=mongoose.model('Tenant',new mongoose.Schema({tenantID:String},{strict:false}));
 const AuditLog=mongoose.model('AuditLog',new mongoose.Schema({timestamp:{type:Date,default:Date.now}},{strict:false}));
 // Charger les définitions du serveur vérifié sans démarrer ses autres services.
 const load=new Function('app','mongoose','Tenant','AuditLog','io','require','nodeCrypto',
  part('const cleanString =',';')+';\n'+part('const AppState = mongoose.model(', "app.post('/api/security/bootstrap'")+
  part('function ichefTerminalAccessKey(', 'function ichefStaffIsRhPrivileged(')+
  part('async function ichefAuthorizePin(', 'const ichefFullStateEmitTimers')+
  part('function ichefRhDateParts(', "app.get(\n'/api/rh/health'")+
  'const ichefHistoryEntryFromSealedAudit=()=>({}),ichefMirrorCentralHistoryToState=async()=>{};\n'+
  part('const ichefAuditWriteQueues =',"app.get('/api/export-preuves-legales'")+
  part('// B9E1 START','// B9E1 END')+'return {AppState,rebuild:ichefRhBuildWorkedTimesheets}');
 const {AppState,rebuild}=load(app,mongoose,Tenant,AuditLog,io,id=>{assert.equal(id,'../b9e1.cjs');return api},crypto);
 const orders=state.activeOrders,staffId='B9C-BRUNO',date='2026-12-09';
 const shifts=[{start:'08:00',end:'16:00'}],paid={start:'12:00',end:'12:30',paid:true};
 const pause={start:'14:15',end:'14:45',paid:false};
 const punches=orders.PUNCHES_MASTER.data;
 for(const [time,type] of [['08:00','ENTRÉE'],['12:00','SORTIE'],['12:30','ENTRÉE'],['16:00','SORTIE']]){
  punches.push({staffId,type,timestamp:Date.parse(date+'T'+time+':00Z'),id:'test-'+time});
 }
 const month=orders.RH_TIMESHEET_REAL.data.months['2026-12'];
 month.staff[staffId].days['09']={date,workedHours:8,rawWorkedHours:7.5};
 await Tenant.collection.insertOne(tenant);await AppState.collection.insertOne(state);
 http=app.listen(0,'127.0.0.1');await once(http,'listening');
 const request={tenantID:tenant.tenantID,managerPin:tenant.pin,staffId,date,reason:'Correction pause oubliée',services:shifts,breaks:[paid,pause],mode:'preview'};
 async function post(fields={},cookie=true){
  const res=await fetch('http://127.0.0.1:'+http.address().port+api.route,{method:'POST',
   headers:{'content-type':'application/json',origin:'https://ichef-time-trust-b9c-staging.onrender.com',cookie:cookie?'__Host-ichef_b9c_gate='+gate.newCookie():''},
   body:JSON.stringify({...request,...fields})});
  const body=await res.text();return {status:res.status,...(body.startsWith('{')?JSON.parse(body):{})};
 }
 assert.equal((await post({},false)).status,403);
 assert.equal((await post({tenantID:'other'})).status,403);
 assert.equal((await post({managerPin:orders.STAFF_ACCESS.data[0].pin})).status,403);
 assert.equal((await post({reason:''})).status,422);
 console.log('OK accès, établissement, rôle, motif');
 for(const [start,end,error] of [['','10:00','sans début'],['','14:45','successives'],['12:15','12:45','15 min'],['15:00','14:00','antérieure'],['12:00','12:45','double'],['16:30','17:30','en dehors']]){
  const r=await post({breaks:[paid,{...pause,start,end}],manualMinutes:300});
  assert.equal(r.status,422);assert(r.error.includes(error),r.error);
 }
 console.log('OK six anomalies bloquées, y compris en mode manuel');
 const preview=await post({workedHours:23});assert.equal(preview.status,200,preview.error);
 assert.equal(preview.proposal.workedHours,7.5);assert.equal(preview.before,8);
 assert.deepEqual(preview.proposal.seconds,{presence:28800,work:25200,paid:1800,unpaid:1800,retained:27000});
 assert.equal((await post({manualMinutes:393})).proposal.workedHours,6.55);
 assert.equal((await post({mode:'read'})).history.length,0);
 const save={revision:preview.revision,mode:'confirm'};
 assert.equal((await post({...save,reason:'Autre motif'})).status,409);
 const pair=await Promise.all([post(save),post(save)]);
 assert.deepEqual(pair.map(x=>x.status).sort(),[200,409]);
 const success=pair.find(x=>x.persisted);assert(success.sealed&&success.notified);
 assert.equal(await AuditLog.countDocuments(),1);assert.equal(events.length,2);
 console.log('OK aperçu sans écriture, total serveur, confirmation concurrente, audit');
 await mongoose.disconnect();
 const stopped=once(mongo,'exit');mongo.kill();await stopped;await startDB();await connect();
 const read=await post({mode:'read'});assert.equal(read.workedHours,7.5);assert.equal(read.history.length,1);
 const db=AppState.collection;
 const loadState=async()=>(await db.findOne({tenantID:tenant.tenantID})).activeOrders;
 const actual=await loadState();
 assert.deepEqual(actual.PUNCHES_MASTER.data,punches);
 const ts=actual.RH_TIMESHEET_REAL.data;
 assert.deepEqual(ts.months['2026-12'].staff['B9C-ALICE'],month.staff['B9C-ALICE']);
 assert.equal(ts.months['2026-12'].staff[staffId].totals.workedHours,13);
 const rebuilt=rebuild(punches,ts).months['2026-12'].staff[staffId].days['09'];
 assert.equal(rebuilt.workedHours,7.5);assert.deepEqual(rebuilt.correction.b9e1,preview.proposal);
 console.log('OK redémarrage complet MongoDB, originaux, autre salarié, total mensuel et reconstruction');
 for(const [breaks,expected] of [[[paid,{...pause,end:'15:45'}],6.5],[[paid,{...pause,end:'15:45',paid:true}],8],[[paid],8]]){
  const r=await post({breaks});assert.equal(r.proposal.workedHours,expected);
  assert.equal((await post({breaks,mode:'confirm',revision:r.revision})).status,200);
 }
 assert.equal((await post({mode:'read'})).history.length,4);
 const fresh=await post();
 await db.updateOne({_id:state._id},{$set:{'activeOrders.PUNCHES_MASTER.updatedAt':new Date().toISOString()}});
 assert.equal((await post({mode:'confirm',revision:fresh.revision})).status,409);
 assert.equal((await post({mode:'read'})).history.length,4);
 assert.equal((await post({date:'2026-02-30'})).status,422);
 assert.equal((await post({breaks:[{...paid,paid:'false'}]})).status,422);
 assert.equal((await post({services:[{start:'08:00',end:'12:15'},{start:'12:45',end:'16:00'}]})).status,422);
 console.log('OK aperçu périmé, date, rémunération et coupure');
 await db.updateOne({_id:state._id},{$set:{'activeOrders.RH_TIMESHEET_REAL.data.months.2026-12.status':'LOCKED'}});
 assert.equal((await post()).status,409);
 console.log('OK 6 h 30, 8 h, retrait, historique et mois verrouillé');
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{
 http?.close();await mongoose.disconnect();
 if(mongo?.pid&&mongo.exitCode===null){const done=once(mongo,'exit');mongo.kill();await done}
 fs.rmSync(temp,{recursive:true,force:true});
});
