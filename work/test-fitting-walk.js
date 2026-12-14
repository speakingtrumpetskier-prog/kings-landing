// Exercise the actual priority queue through a normal walk scene.
if(!i)beginFitting();
if(!fitters.on)throw Error('Worker fallback');
if(i===1){
 // Simulate a changed costume while the worker is busy in a fitting.
 let o=people.find(o=>o.name==='Una Lye');
 let k=o.id*3;rigCache.delete(k);
 askFitting(o,0,-1);sendFittings();o.look.revision=9
}
streamRooms(cam.x,cam.y,cam.z);
render();
const wanted=fitters.sent;
for(let run=0;run<2;run++){
 await new Promise((resolve,reject)=>{
  let n=0;
  const h=setInterval(()=>{
   n++;
   if(!fitters.on||n>45000){clearInterval(h);reject(Error('Queue timeout '+fitters.sent+'/'+fitters.completed));return}
   if(!fitters.crew.some(w=>w.job)&&!fitters.pending.size){clearInterval(h);resolve()}
  },4)
 });
 render()
}
if(i===1&&fitters.obsolete<1)throw Error('Stale model retained');
if(!fitters.completed)throw Error('No background fits');
if(i===qlist.length-1)stopFitting()