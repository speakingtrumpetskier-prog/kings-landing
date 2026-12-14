{
 for(let y of [flyStall,flyRoof]){
  legs('arcade '+y,[[218,y,78.85],[218,y,76.987],[218,y,74.21],[218,y,70.899],[225.922,y,70.899]]);
 }
 legs('ground',[[218,52,70.899],[228.86,52,70.899]]);
 let g=wings.at(-1);for(let a of [skyGallery,skyNorth])for(let b of [skyNorth,skyGallery]){
  let path=(g.plan||(g.plan=floorPlan(g)))(a,b);console.log('via gallery',path?.length)
 }
}
{
 let P=yearWalk;
 for(let r of [-1.15,0,1.15]){
  let line=Array.from({length:289},(_,i)=>turnPoint(i*.5,r));
  legs('Ivory Stair '+r,[[223.357-r,74.7,66.411],...line,[223.357-r,arborTop,42]]);
 }
 let Q=arborTop;
 legs('nursery',[ [223.43,Q,44.967],[213.361,Q,44.967],[206.499,Q,44.967],[206.5,Q,70.893],[225.822,Q,70.893] ]);
 legs('walk to sea',[turnPoint(72),[267.567,yearHeights[72],54.26]]);
 legs('ramp start',[[218,74.7,71.134],[223.357,74.7,71.134],[223.357,74.7,59.53]]);
}
{
 for(let z of [42.094,43.021,44.013,44.967]){
  legs('nursery east-west lane '+z, [[223.471,arborTop,z],[202.978,arborTop,z]]);
 }
 for(let r of [-1.044,0,1.044]){
  legs('pergola '+r,[[206.49+r,arborTop,43.27],[206.49+r,arborTop,70.427]]);
  legs('nursery entrance '+r,[[223.36+r,arborTop,53.069],[223.36+r,arborTop,43.21]]);
 }
}
{
 const rideP={x:cageX,y:52,z:cageZ,ground:true,vy:0,flight:false};
 let rides=0,frames=0,zoneFailures=0;
 const check=(flag,name)=>{if(!flag&&++zoneFailures<6)expect(false,'carrier '+name)};
 for(let i of [3,0,1,3,2,0,2,3,1,2,1,0]){
  let y=stopsY[arbor.index],last=arbor.index;
  legs('Roll on '+last,[[225.661,y,cageZ],[cageX,y,cageZ]],true);
  check(carrierStart(i,rideP),'dispatch to '+i);
  let f=0;
  while(arbor.moving&&f++<920){
   let dt=[1/31,1/57,1/100,1/44][f%4];
   rideArbor(dt,rideP,false);
   moveStep(rideP,0,0,dt);frames++;
   check(abs(rideP.y-arbor.y)<.001,'elevation '+rideP.y);
   check(!obstructed(rideP.x,rideP.y,rideP.z,.39),'occupancy '+rideP.y);
   if(arbor.moving){
    check(obstructed(doorX,stopsY[last],cageZ,.1),'shut '+last);
    let save=carryHome(rideP);
    check(save&&!!nearStable(save[0],save[2],save[1],1,.331),'save fallback');
   }
  }
  rides++;
  check(!arbor.moving&&arbor.index===i&&abs(rideP.y-stopsY[i])<.001,'land '+i);
  check(!obstructed(doorX,stopsY[i],cageZ,.36),'open '+i);
 }
 console.log('The Arbor',rides,'rides',frames,'steps',zoneFailures,'issues');
}
{
 const gardener={x:215.3,y:52.04,z:64.6},X=bySite('The Rain House');
 let p=firstLeg(gardener,X),who={x:cageX,y:52,z:cageZ,ground:true,vy:0};
 expect(p&&p.task==='Choose The Rain House'&&firstLeg(who,X)?.task===p.task,'gardener route with lift waiting');
 carrierStart(3,who);
 for(let f=0;arbor.moving&&f<800;f++)rideArbor(.024,who,false);
 let r=firstLeg(who,X);
 expect(firstLeg(gardener,X)?.task==='Call the garden lift'&&r&&r.pts.length>3&&!r.task,'directions when lift is at the top');
 carrierStart(0,who);for(let f=0;arbor.moving&&f<800;f++)rideArbor(.024,who,false);
}