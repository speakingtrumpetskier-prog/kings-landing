{
const bridgeJourney=[[-66.66,11.942,96.842]];
for(let i=0;i<8;i++){
 let y=gantryBase+i*gantryRise,s=i%2?-1:1;
 if(i)bridgeJourney.push([gantryX+s*.957,y,gantryZ+s*3.176]);
 if(i<7){
 bridgeJourney.push([gantryX-s*.957,y,gantryZ+s*3.176]);
 bridgeJourney.push([gantryX-s*.957,y,gantryZ+s*2.432]);
 bridgeJourney.push([gantryX-s*.957,y+gantryRise,gantryZ-s*2.433])
 }
}
bridgeJourney.push([passStart[0],palmFloor,passStart[1]],[passEnd[0],palmFloor,passEnd[1]],copperPoint(2.051,palmHeight,8.876),copperPoint(2.042,palmHeight+.041,9.722),copperPoint(2.197,palmHeight+.311,10.704));
 for(let pace of [.033,.128,.232,.284])legs('Sail loft '+pace,bridgeJourney,true,pace);
 let from=bySite('The Sailmaker'),to=bySite('The Open Palm');
 let p=firstLeg({x:from.x,z:from.z,y:targetFloor(from)},to);
 expect(p&&p.pts.length>123,'Sailmaker stair directions');
 let selected=0;
 for(let x of p.pts.filter((a,i)=>i%3===0)){
  let i=yardIndex(x);
  if(i<0)continue;
  for(let q of [to,from]){
   let path=firstLeg(x,q);
   expect(path?.pts?.length>0,'landing to '+q.name);selected++
  }
 }
 let closest=1e5,under=0;
 for(let z of [83.34,84,84.66])for(let x=-76;x<=-63;x+=.114){
  let h=floorAt(x,z);
  expect(h<13.2&&!obstructed(x,h,z,.748),'Horse under open palm');
  for(let b of solidGrid.at(x,z)){
   if(inside(b,x,z,.421)&&b.y>h+.42)closest=min(closest,b.y-h)
  }
  under++
 }
 expect(closest>3.05,'room on horseback');
 let nf=0;
 for(let i=0;i<7;i++){
  let s=i%2?-1:1,y=gantryBase+i*gantryRise;
  for(let x of [-.361,0,.361]){
   let px=gantryX-s*.964+x;
   for(let t=0;t<=1;t+=.014){
    let z=gantryZ+s*(2.43-4.86*t),h=floorAt(px,z,y+gantryRise*t);
    expect(abs(h-(y+gantryRise*t))<.136,'lower tread '+i);
    expect(!obstructed(px,h,z,.294),'headroom and handrails '+i);nf++
   }
  }
 }
 let prevQuality=quality,oldMesh=mesh,oldMode=mode;
 mode='walk';
 for(let q=0;q<4;q++){
  quality=q;visitSite(to,true);expect(onCopper(),'landed on fingers');
  interact();expect(stitch!==null,'whistled');
  for(let j=0;j<132;j++)advance(1/60);
  interact();expect(stitch.out>=0,'thread accepted');
  mesh=new Mesh(0,5000);
  for(let j=0;j<12*60;j++){
   advance(1/60);time+=1/60;
   if(j%125===64||j===532||j===578){
    mesh.clear();showSailBird();
    expect(mesh.n>40&&mesh.t>90,'flight rendered '+q+' '+j);
    for(let k=0;k<mesh.n*7;k+=7)if(!Number.isFinite(mesh.f[k]+mesh.f[k+1]+mesh.f[k+2])){expect(false,'bird mesh');break}
   }
  }
  expect(unlocks.thread,'journal');
  for(let j=0;j<131;j++)advance(1/60);
  expect(!stitch&&onCopper(),'unlocked camera');
  interact();keys.add('KeyW');advance(.016);keys.delete('KeyW');expect(!stitch,'walk away from bird');
  mesh=oldMesh
 }
 let life=cleanLife(currentLife(),true);
 expect(life.unlocks.thread&&life.historyLog.some(r=>r.title==='A sewing lesson'),'starling backup');
 quality=prevQuality;mode=oldMode;
 console.log('Casting yard',selected,'directions,',nf,'tread positions,',under,'mounted clearances. Lowest solid overhead',closest.toFixed(2),'m. Four starling sequences and interruptions')
}