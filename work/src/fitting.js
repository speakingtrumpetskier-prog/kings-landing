// Background sewing. Only the data kernels are available in the two workers.
// No network or importScripts. If a browser forbids blob workers, retain the
// ordinary main-thread path and its per-frame allowance.
let wardrobeScript=typeof document!=='undefined'&&document.currentScript?.textContent||'';
const fitters={on:false,pending:new Map(),crew:[],sent:0,completed:0,obsolete:0};
function fittingSource(src){
 const part=(name,end)=>{
  const mark='// --- '+name+' ---\n',a=src.indexOf(mark);
  const j=a+mark.length,b=src.indexOf(end||'\n// --- ',j);
  if(a<0||b<j)throw Error('Incomplete local source: '+name);
  return src.slice(j,b)
 };
 return ['"use strict";',part('core','const $=s=>document.querySelector'),
  part('mesh'),part('portrait'),part('haircuts'),part('dyers'),part('tailor'),
  part('people','function drawHuman('),amphora.toString(),bridalCape.toString(),
  'let frameNo=0,grinder=null,unlocks={seaLetters:0};',
  'self.onmessage='+fittingRequest.toString()+';'].join('\n')
}
function fittingRequest(e){
 const {o,lod,key,signal}=e.data;
 unlocks.seaLetters=signal;grinder=o.name==='Una Lye'?o:null;
 const outfit=costume(o,lod),buffers=[];
 rigCache.clear();
 for(let p of Object.values(outfit))if(p?.b)buffers.push(p.b.buffer,p.i.buffer);
 self.postMessage({key,outfit},buffers)
}
function stopFitting(){
 fitters.on=false;
 for(let {worker} of fitters.crew)worker.terminate();
 fitters.crew.length=0;fitters.pending.clear()
}
function beginFitting(){
 if(fitters.on||!wardrobeScript||typeof Worker==='undefined')return;
 let url;
 try{
  url=URL.createObjectURL(new Blob([fittingSource(wardrobeScript)],{type:'text/javascript'}));
  for(let j=0;j<(navigator.hardwareConcurrency>=6?2:1);j++){
   const worker=new Worker(url),hand={worker,job:null};
   fitters.crew.push(hand);
   worker.onerror=e=>{e.preventDefault();stopFitting()};
   worker.onmessage=e=>acceptFitting(hand,e.data);
  }
  fitters.on=true
 }catch(ex){stopFitting()}
 finally{if(url)URL.revokeObjectURL(url);wardrobeScript=''}
}
function clothingState(o){
 return JSON.stringify(o.look)+(o.name==='Ralf of the Steps'?Number(!!unlocks.seaLetters):'')
}
function acceptFitting(hand,{key,outfit}){
 let job=hand.job;hand.job=null;
 if(!fitters.on||!job)return;
 if(job.key===key&&job.state===clothingState(job.o)&&!rigCache.has(key)){
  freeRack();outfit.seen=frameNo;rigCache.set(key,outfit);fitters.completed++
 }else fitters.obsolete++;
 sendFittings()
}
function askFitting(o,lod,cost){
 let key=o.id*3+lod;
 if(rigCache.has(key)||fitters.crew.some(g=>g.job?.key===key))return;
 const jobs=fitters.pending,p=jobs.get(key);
 if(p){p.cost=p.frame===frameNo?min(p.cost,cost):cost;p.frame=frameNo}
 else jobs.set(key,{o,lod,key,cost,frame:frameNo})
}
function sendFittings(){
 const jobs=fitters.pending;
 for(let hand of fitters.crew){
  if(hand.job)continue;
  let best=null;
  for(let [k,j] of jobs){
   if(rigCache.has(k)||frameNo-j.frame>3){jobs.delete(k);continue}
   if(!best||j.cost<best.cost)best=j
  }
  if(!best)return;
  const {o,lod,key}=best;
  jobs.delete(key);hand.job=best;
  best.state=clothingState(o);
  let {id,seed,name,role,look}=o;
  try{hand.worker.postMessage({o:{id,seed,name,role,look},lod,key,signal:!!unlocks.seaLetters});fitters.sent++}
  catch(ex){stopFitting();return}
 }
}
