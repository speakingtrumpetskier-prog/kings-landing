{
 const x0=unlocks.pollen||0,total=0;
 let frames=0,close=Infinity,worst=0,nights=0;
 expect(sites[100].name==='The Moth Keeper'&&pella&&pella.id===1158,'gardener');
 for(let [i,o] of [[0,60],[0,30],[0,15],[0,24],[1,30],[6,30],[13,30],[15,30]]){
  time=0;unlocks.pollen=i;
  visitSite(sites[100],true);
  const house=[player.x,player.y,player.z];
  flyAtDusk(true,true);
  let dt=1/o,prev;
  for(let t=0;t<42*o;t++){
   time+=dt;moveSilk(dt);frames++;
   let q=paperWing;
   if(prev){
    let speed=hypot(...sub(q.p,prev))/dt;
    if(speed>worst)worst=speed;
   }
   prev=q.p.slice();
   if(q.done>2)break;
   if(![cam.x,cam.y,cam.z,cam.pitch,cam.yaw,cam.fov,...q.p].every(Number.isFinite))throw Error('camera');
   if(q.t>1.48){
    for(let b of nightFlowers)close=min(close,hypot(cam.x-b.x,cam.y-b.y,cam.z-b.z)/b.k);
    expect(cam.x>199.56&&cam.x<222.071&&cam.z>68.6&&cam.z<72.26,'garden wall');
    expect(!obstructed(cam.x,cam.y,cam.z,.049),'flight view inside solid')
   }
  }
  let copy=cleanLife(currentLife(),true);
  expect(paperWing.seen===15&&copy.unlocks.pollen===15&&paperWing.done>0,'full route '+i);
  expect(house.every((v,k)=>v===copy.pos[k]),'save stays with keeper');
  alightMyrian(true);nights++;
  expect(!paperWing&&cam.x===house[0]&&cam.z===house[2],'leave mount')
 }
 expect(close>1,'lens outside petals '+close);
 expect(worst<6,'max moth speed '+worst);
 // Follow the scent using hand flight controls, once in each direction.
 for(let order of [[0,1,2,3],[3,0,2,1]]){
  visitSite(sites[100],true);unlocks.pollen=0;flyAtDusk(false,true);
  for(let i of order){
   for(let j=0;j<600&&!(paperWing.seen&(1<<i));j++){
    let q=paperWing,v=sub(nightFlowers[i].scent,q.p);
    q.aim=atan2(v[0],-v[2]);q.dive=clamp(atan2(v[1],hypot(v[0],v[2])),-.96,.91);
    keys.add('KeyW');time+=1/30;moveSilk(1/30);keys.clear()
   }
   expect(paperWing.seen&(1<<i),'manual flower '+i)
  }
  expect(unlocks.pollen===15,'night done');visitSite(sites[93],true);expect(!paperWing,'clear on travel')
 }
 let body=0;
 for(let [t,fn] of [['body',()=>myrBody(true)],['outer',()=>myrSilk(1,false,true)],['lower',()=>myrSilk(-1,true,true)],['petal',()=>silkPetal(nightFlowers[0],1,true)]]){
  let o=model(fn);body+=o.n;
  expect(o.n>80&&o.t%3===0,'mesh '+t);
  for(let j=0;j<o.n*7;j+=7)if(![o.f[j],o.f[j+1],o.f[j+2]].every(Number.isFinite))throw Error('nonfinite '+t);
  for(let k=0;k<o.t;k++)if(o.i[k]>=o.n)throw Error('invalid index '+t)
 }
 unlocks.pollen=x0;
 console.log('Night gardener, '+nights+' flights, '+frames+' samples, two manual routes. Min eye gap '+close.toFixed(3)+' flower radii. Top speed '+worst.toFixed(3)+' m/s. Mesh samples '+body)
}