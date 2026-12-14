function legs(name,pts,double=true,sz=.128){
 let p={},trouble=[],Y=[];
 for(let i=0;i<pts.length;i++){
  let [X,Y0,Z]=pts[i],state=[p.x,p.y,p.z];
  if(!i){p={x:X,y:Y0??floorAt(X,Z),z:Z,ground:true,vy:0};continue}
  let n=ceil(hypot(X-p.x,Z-p.z)/sz),dx=(X-p.x)/n,dz=(Z-p.z)/n;
  for(let j=0;j<n;j++){
   moveStep(p,dx,dz,sz/7.81);
   if(hypot(p.x-(state[0]+dx*(j+1)),p.z-(state[2]+dz*(j+1)))>.15){trouble.push(['pt',i,'at',state,'stuck',p.x,p.y,p.z]);p.x=X;p.z=Z;p.y=Y0??floorAt(X,Z);break}
  }
  Y.push(round(p.y*100)/100);
  if(Y0!=null&&abs(p.y-Y0)>.26)trouble.push(['pt',i,'want',Y0,'got',p.y])
 }
 if(typeof expect==='function')expect(!trouble.length,name+' '+JSON.stringify(trouble));else console.log(name,trouble.length?trouble:Y);
 if(double)legs(name+'↩',pts.slice().reverse(),false,sz)
}
causeway(0,0,()=>legs("toll",[
 [-5.953,3,-13.22],[-5.953,11.183,-27.6],[-3,11.183,-27.6],[-1.45,11.183,-27.33],[1.3,11.183,-27.33],[2.56,11.183,-26.14],[3,11.183,-24.704],[5.953,11.183,-24.704],[5.953,pavingLevel(5.953,33.117),-33.117]
].map(p=>point(...p))));
for(let i of [0,1]){
 let route=arterial[i].slice();
 route[0]=i?[-3.337,4.324]:[2,149];
 legs(i?'King’s Way':'Hook',route.map(([x,z])=>[x,floorAt(x,z),z]))
}
causeway(0,1,()=>{
 let [L,R,A,B]=heightsSouk;
 let p=arr=>arr.map(([x,u,y])=>point(x,y,-u));
 legs("rope",p([[-3.178,39.173,pavingLevel(-3.178,39.173)],[-3.178,30.622,A],[-2.013,29.641,A],[3.401,24.39,B],[6.98,24.201,B]]));
 legs("ramp",p([[-7.384,30.94,A],[-3.171,30.94,A],[-3.178,28.956,A],[-3.178,14.371,L],[-3.178,12.349,L],[.361,12.349,L],[4.012,12.349,R],[7.07,12.349,R]]));
 legs("door",p([[-3.178,12.39,L],[-6.623,12.39,L]]));
})
for(let X of [70,96]){
 for(let d of [-1.129,0,1.23]){
  let x=X+d,p=[[x,land(x,-36),-36],[x,stairBase(X,x,48.673),-48.673],[x,stairBase(X,x,58.824),-58.824],[x,landingBase,-70.143],[X+d*.45,waterLevel(X+d*.45,79.61),-79.61]];
  legs('stairs '+x,p)
 }
}
legs('water route',[[70,poolWalk,-80],[86,poolWalk,-80],[86,poolWalk,-85.36]]);
for(let u of [70,96])for(let [a,b] of [[u-3,u+3]])legs('street over '+u,[[a,land(a,-50),-50],[b,land(b,-50),-50]]);

{
 // The sunken bell is solid below full height. Try each intermediate state.
 let old={...unlocks},now=time,cost=cash();
 posAt(86,poolWalk,-84,0,0,false,true);
 expect(obstructed(86,poolFloor,bellZ,.28),"submerged bell");
 windHoist(waterWheels[0]);time+=3;tickDrowned();
 expect(raisedLip===1.97&&obstructed(86,poolFloor,bellZ,.28),"half lift");
 windHoist(waterWheels[1]);time+=3;tickDrowned();
 expect(raisedLip===3.94&&!obstructed(86,poolFloor,bellZ,.28),"clear clapper");
 legs("through the bell",[[86,poolWalk,-84],[86,poolFloor,-89.1],[86,poolFloor,-93],[86,poolWalk,-96.423],[86,poolWalk,-102]]);
 wakeCistern();time+=4;wakeCistern();expect(unlocks.sluice===7&&cash()===cost+3,"single payment");
 posAt(83.12,poolWalk,-101.718,0,-.366,false,true);
 buildPennyRoute();
 pocket={x:5.113,z:1.434,a:-PI*.5,v:0,list:0,return:player.last.slice(),auto:true,lit:new Map(),at:time,look:{...cam},dist:0,cruise:0};
 activeRoute=null;targetSite=null;player.yaw=-PI*.5;player.pitch=.021;
 let faults=0,checks=0;
 for(;checks<3550;checks++){
  time+=1/60;advancePenny(1/60);
  if(!roomForPenny(pocket.x,pocket.z)||!Number.isFinite(cam.yaw))faults++;
  if(!pocket.auto)break
 }
 expect(!pocket.auto&&!faults&&pocket.lit.size===7&&cash()===cost+10,'miniature voyage');
 let life=cleanLife(currentLife(),true);
 expect(life?.unlocks.penny&&life.pos[0]===83.12&&life.pos[1]===poolWalk,'penny save');
 pocket.a=player.yaw=-PI/2;
 keys.add('KeyW');
 for(let t=0;t<300;t++){time+=1/60;advancePenny(1/60)}
 keys.clear();expect(pocket.x<2.58&&roomForPenny(pocket.x,pocket.z),'tiller');
 leavePenny();expect(player.x===83.12&&player.z===-101.718,'penny exit');
 console.log('Drowned Bell & Sevenpenny Sea',checks+1,'helm positions,',faults,'contacts');
 Object.keys(unlocks).forEach(k=>delete unlocks[k]);Object.assign(unlocks,old);time=now;tickDrowned(true)
}
