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
function mount({app,AppState,authorize,seal,notify}){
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
   if(mode==='read')return res.json({success:true,staffId,date,workedHours:before,previous,
    history:history.filter(x=>x.staffId===staffId&&x.date===date&&x.type==='TIMESHEET_CORRECTION')});
   check(![m,staff,old].some(n=>n.status==='LOCKED'),'Feuille verrouillée. Réouverture préalable requise.',409);
   check(typeof reason==='string'&&reason.trim().length>=3&&reason.length<=300&&!/[<>]/.test(reason),'Motif obligatoire de 3 à 300 caractères.');
   const proposal=calculate(body),actor=auth.name||auth.role;
   check(JSON.stringify(previous)!==JSON.stringify(proposal),'Aucune modification à enregistrer.',409);
   const revision=createHash('sha256').update(JSON.stringify([tenantID,staffId,date,actor,reason.trim(),proposal,o])).digest('hex');
   const result={success:true,staffId,date,before,proposal,reason:reason.trim()};
   if(mode==='preview')return res.json({...result,persisted:false,revision});
   check(revision===body.revision,'La proposition ou les données ont changé. Vérifiez à nouveau.',409);
   const timestamp=new Date().toISOString(),after=proposal.workedHours;
   const entry={id:'rhcorr_'+randomUUID(),type:'TIMESHEET_CORRECTION',date,staffId,staffName:person.name,
    timestamp,actor,reason:reason.trim(),previousWorkedHours:before,correctedWorkedHours:after,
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
module.exports={mount,calculate,route};
