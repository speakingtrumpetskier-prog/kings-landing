// Saves are local to this file in this browser. A downloaded copy can come
// along when the HTML moves. Only plain, known game values are read back.
let restored=false,storageOkay=true,pendingLife=null,backupError='',copies=[];
const format='KL / Three Hills / 1';
function currentLife(){
 let p=player;
 const pos=p.flight||sailing||pocket?p.last||[-15,3,171.36,0,0]:activeSeat?seatedOrigin:carryHome(p)||[p.x,p.y,p.z,p.yaw,p.pitch];
 return {format,saved:Date.now(),name:roomName(...pos),pos,unlocks,discovered:[...discovered],found:[...found],lit:[...litAltars],talked:[...talked],historyLog,walked,day,watchFraction,prefs,quality,copies,lantern,full:clamp(fullUntil-time,0,150)}
}
function cleanLife(d,external=false){
 if(!d||external&&d.format!==format)return;
 const number=(n,a,b,k=0)=>Number.isFinite(n)&&n>=a&&n<=b?n:k;
 const int=(n,b,k=0)=>floor(number(n,0,b,k));
 const str=(s,length=130)=>typeof s==='string'?s.slice(0,length):'';
 const items=(q,n=120)=>Array.isArray(q)?q.slice(0,n):[];
 const labels=(x,n)=>items(x,n).map(k=>str(k)).filter(Boolean);
 function position(p){
  if(!Array.isArray(p)||p.length<4||p.length>5||!p.every(Number.isFinite))return;
  let [x,y,z,yaw,pitch=0]=p;
  if(abs(x)>512||abs(z)>512||y<-.12&&!inLair(x,y,z)||y>321)return;
  return [x,y,z,angular(yaw),clamp(pitch,-1.51,1.51)]
 }
 const pos=position(d.pos);
 if(!pos||!d.unlocks||!d.prefs)return;
 let u=d.unlocks,q=d.prefs;
 let a={dice:int(u.dice,1e6),round:int(u.round,8),glass:int(u.glass,3),purse:int(u.purse,1e6,7),decrees:items(u.decrees,4).map(k=>int(k,2)),gatefires:[...new Set(labels(u.gatefires,7))],horse:str(u.horse,25),rideBest:number(u.rideBest,0,999999)};
 for(let k of ['courier','caseClosed','names','shrine','hoisted','glassTide','arbor','rainHouse','whiteFluke'])a[k]=u[k]===true;
 a.riverCall=int(u.riverCall,4);
 a.tails=int(u.tails,2);a.thread=u.thread===true;a.endKnot=u.endKnot===true;a.sweet=int(u.sweet,4);
 a.familiar=[...new Set(items(u.familiar,180).filter(n=>Number.isInteger(n)&&n>0&&n<2400))];
 a.seaLetters=int(u.seaLetters,2);if(a.seaLetters)a.whiteFluke=true;
 for(let k of ['oats','must','curds'])a[k]=u[k]===true;
 if(Array.isArray(u.intro)&&u.intro.length===2&&u.intro.every(k=>Number.isInteger(k)&&k>=0&&k<2400))a.intro=u.intro.slice();
 a.sluice=int(u.sluice,7);a.penny=u.penny===true;a.shade=int(u.shade,3);a.moth=u.moth===true;a.pollen=int(u.pollen,15);a.carvings=int(u.carvings,31);a.reverence=int(u.reverence,3);a.silk=int(u.silk,a.moth?4:3);proofLibrary(u,a);a.tide=int(u.tide,3);a.rested=u.rested===true;
 a.fish=int(u.fish,2);a.wish=int(u.wish,3);
 a.wedding=u.wedding===true;a.border=int(u.border,3);a.thread=u.thread===true;a.endKnot=u.endKnot===true;a.sweet=int(u.sweet,4);
 a.fed=(a.oats&&a.must&&a.curds)?int(u.fed,3):0;
 a.book=u.book===true;a.songs=int(u.songs,15);a.dream=u.dream===true&&a.songs===15;
 a.knots=int(u.knots,3);a.sent=u.sent===true||!!a.knots;
 a.cats=items(u.cats,32).filter(k=>Number.isInteger(k)&&k>=0&&k<mousers.length);
 a.friend=a.cats.includes(u.friend)?u.friend:null;
 if(u.panes)a.panes=items(u.panes,4).map(k=>int(k,3));
 a.dials=[0,1,2].map(j=>int(u.dials?.[j],3));
 const air=items(u.air,40).filter(p=>Array.isArray(p)).map(p=>[number(p[0],0,20),int(p[1],10)]);
 if(air.length)a.air=air;
 let conf={sense:number(q.sense,.35,2.2,1),volume:number(q.volume,0,1,.52),weather:int(q.weather,2)};
 for(let k of ['ambience','foley','scoreGain'])conf[k]=number(q[k],0,1,prefs[k]);
 for(let k of ['head','auto','invert','cycle','map','audio','music','bearings'])conf[k]=typeof q[k]==='boolean'?q[k]:prefs[k];
 let historyLog=items(d.historyLog,240).filter(row=>row&&row.title).map(row=>({title:str(row.title),body:str(row.body,1100),place:str(row.place)}));
 let copies=items(d.copies,24).filter(c=>c&&position(c.pos)).map(c=>({pos:position(c.pos),title:str(c.title,45),name:str(c.name),day:int(c.day,3),sky:int(c.sky,2),flight:!!c.flight}));
 return {format,saved:number(d.saved,0,1e14),name:str(d.name),pos,unlocks:a,prefs:conf,day:int(d.day,3),watchFraction:number(d.watchFraction,-.5,.5),quality:int(d.quality,3,1),walked:number(d.walked,0,1e9),full:number(d.full,0,150),discovered:labels(d.discovered,180),found:labels(d.found,410),lit:labels(d.lit,7),talked:items(d.talked,2400).filter(k=>Number.isSafeInteger(k)&&k>=0&&k<2400),historyLog,copies,lantern:d.lantern===true}
}
function remember(){
 if(qa||!startEpoch)return;
 try{localStorage.setItem(memoryId,JSON.stringify(currentLife()));storageOkay=true}catch(e){storageOkay=false}
}
function fetchLife(key=memoryId){
 try{let v=localStorage.getItem(key);return v?.length<=1800000?cleanLife(JSON.parse(v)):null}catch(e){storageOkay=false;return null}
}
function recall(restore=false){
 const d=fetchLife();if(!d)return false;
 if(!restore)return true;
 for(let [set,items] of [[discovered,d.discovered],[found,d.found],[litAltars,d.lit],[talked,d.talked]])for(let x of items)set.add(x);
 Object.assign(unlocks,d.unlocks);glassStart=-150;tickDrowned(true);if(unlocks.names)unlocks.raisedAt=-10;
 restoreDecrees();placePilot();dressBride();historyLog.length=0;historyLog.push(...d.historyLog);Object.assign(prefs,d.prefs);day=d.day;
 watchFraction=d.watchFraction;setWeather(prefs.weather,true);changeShift();quality=d.quality;walked=d.walked;lantern=d.lantern;fullUntil=time+d.full;
 copies=d.copies;posAt(...d.pos);restored=true;return true
}
function downloadLocal(blob,title){
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=title;
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
function exportLife(){
 downloadLocal(new Blob([JSON.stringify(currentLife())],{type:'application/json'}),'Kings-Landing-Journey.json')
}
function setLife(d){
 if(!d)return;
 try{
  let now=JSON.stringify(currentLife());localStorage.setItem(memoryId+'-previous',now);
  localStorage.setItem(memoryId,JSON.stringify(d));
  startEpoch=0;location.reload()
 }catch(e){backupError='This browser could not store the save. Your current journey is still open.';openJournal('saves')}
}
function chooseLife(){
 let file=document.createElement('input');file.type='file';file.accept='.json,application/json';
 file.onchange=async()=>{
  const item=file.files?.[0];if(!item)return;
  let d;
  try{d=item.size<1800000?cleanLife(JSON.parse(await item.text()),true):null}catch(e){}
  pendingLife=d;backupError=d?'':'This file could not be opened. Choose a journey downloaded from this game.';
  openJournal('saves')
 };
 file.click()
}
function saveLeaf(entry){
 const last=fetchLife(memoryId+'-previous');
 if(pendingLife){
  const d=pendingLife;
  entry('Return to '+d.name+'?',d.discovered.length+' places and '+d.talked.length+' conversations. The game will reload at the title. Choose Continue. This journey will be kept as the previous copy.','Restore this journey',()=>setLife(d));
  entry('Keep exploring','Leave this save unchanged.','Cancel',()=>{pendingLife=null;openJournal('saves')});return
 }
 if(backupError)entry('Save file',backupError);
 entry(storageOkay?'Your journey is saved here':'Browser storage is unavailable',storageOkay?'This browser remembers the journey for this copy of the game. All starting places keep your progress. Continue also restores your position.':'Download a copy of your journey before closing the file. A browser with local storage is needed to load it.','Download journey',exportLife);
 if(storageOkay)entry('Bring a journey with you','Choose a JSON file you downloaded from King’s Landing. You’ll be able to review it first.','Choose a file',chooseLife);
 if(last)entry('Previous copy',last.name+'    ·    '+last.discovered.length+' places    ·    '+last.talked.length+' conversations','Review previous journey',()=>{pendingLife=last;openJournal('saves')})
}
