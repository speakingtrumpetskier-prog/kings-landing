// Launch the standalone worker from a file: URL, wait for its real response,
// and compare the transferred geometry with the in-thread implementation.
if(i===0){
 let cycles=0;
 const marker=setInterval(()=>{cycles++;ctx.fillStyle='#ebb';ctx.font='20px Georgia';ctx.fillText(String(fitters.completed),19+fitters.completed*22,50)},4);
 beginFitting();
 if(!fitters.on)throw Error('Mesh workers unavailable');
 const chairs=fitters.crew.slice();
 await Promise.all(chairs.map(async (hand,index)=>{
  const clients=['Lysa','Tansy','Ralf of the Steps','Una Lye',173,'Pella','Mella','Pate'];
  for(let n=index;n<clients.length;n+=chairs.length){
   const o=people.find(p=>p.id===clients[n]||p.name===clients[n]);
   for(let lod=0;lod<=1;lod++){
    const k=o.id*3+lod;
    const a=costume(o,lod);rigCache.delete(k);
    const cb=hand.worker.onmessage;
    let b=await new Promise((resolve,reject)=>{
     hand.worker.onmessage=e=>{cb(e);resolve(rigCache.get(k))};
     hand.worker.onerror=e=>reject(Error('worker '+e.message+' at '+e.lineno));
     askFitting(o,lod,1);
     const j=fitters.pending.get(k);
     if(!j)throw Error('Lost assembly');
     fitters.pending.delete(k);j.state=clothingState(o);hand.job=j;
     hand.worker.postMessage({o:{id:o.id,seed:o.seed,name:o.name,role:o.role,look:o.look},key:k,lod,signal:!!unlocks.seaLetters})
    });
    hand.worker.onmessage=cb;
    for(let part of ['body','head','legs','boots','sleeves','lower','shoe']){
     let p=a[part],q=b[part];
     if(!p&&!q)continue;
     if(!q||p.n!==q.n||p.t!==q.t)throw Error(o.name+' '+part+' size mismatch');
     for(let j=0;j<p.n*28;j++)if(p.b[j]!==q.b[j])throw Error(o.name+' '+part+' vertex '+j+' mismatch');
     for(let j=0;j<p.t;j++)if(p.i[j]!==q.i[j])throw Error(o.name+' '+part+' index mismatch')
    }
   }
  }
 }));
 if(fitters.completed!==16)throw Error('Invalid result count '+fitters.completed);
 clearInterval(marker);stopFitting()
}