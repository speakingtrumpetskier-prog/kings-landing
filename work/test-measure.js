{
 let heart=castMeasure();
 expect(heart.dancers.length===6,'Six people in the room');
 let near=100,head=100,rate=0,sceneCount=0,count=0;
 for(let lead of [-1,1])for(let extra of [false,true])for(let steady of [false,true]){
  let q=quadrille=castMeasure();q.extra=extra;q.steady=steady;q.lead=lead;
  let n=steady?30:60;sceneCount++;
  for(let k=0;k<n*stepFinish;k++){
   let t=k/n;q.t=t;let last={...cam};traceFloor(q,t);count++;
   let p=[...q.dancers,q.guest];
   if(![cam.x,cam.y,cam.z,cam.yaw,cam.pitch,cam.fov].every(Number.isFinite))throw Error('Camera non-finite');
   if(k>0)rate=max(rate,n*abs(angular(cam.yaw-last.yaw)));
   if(obstructed(cam.x,cam.y,cam.z,.091))throw Error('ballroom view '+t);
   for(let i=0;i<p.length;i++){
    let a=p[i];if(i!==5&&obstructed(a.x,54.8,a.z,.181))throw Error('room '+i+' '+t);
    for(let j=0;j<i;j++){let b=p[j],d=sqrt(dd(a.x,a.z,b.x,b.z));near=min(near,d)}
    if(a!==q.guest)head=min(head,sqrt(dd(a.x,a.z,cam.x,cam.z)))
   }
  }
  releaseMeasure(q);
  expect(!quadrille&&q.dancers.every((o,i)=>!o.inSet&&!o.stepHold&&o.x===heart.before[i].x&&o.z===heart.before[i].z),'left the floor as found')
 }
 expect(near>.845&&head>.641&&rate<1.871,'ballroom spacing and angular speed');
 console.log('The wrong bow',sceneCount,'figures',count,'frames, spacing',near.toFixed(3),'camera',head.toFixed(3),'angular speed',rate.toFixed(2))
}