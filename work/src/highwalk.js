// Nine stretches form a circuit. The gatehouse joins the two western walks.
// Each gateway is paired with the one on the far side of the same tower.
const highWalks=[],courtDoors=[];
let gateLadder,gateHatch;
function outerWalks(){
 const spans=[
  ['The West Walk',120,75.01,120,44.74,56.055,-1],
  ['The Mews Walk',125.44,30,163.48,30,56.055,0],
  ['The North Walk',181.8,30,241.03,30,64.055,2],
  ['The Raven Walk',251,44.36,251,81.71,64.055,3],
  ['The Sea Walk',251,102.33,251,139.66,64.055,4],
  ['The Queen’s Walk',238.81,152,184.63,152,64.055,5],
  ['The Sunset Walk',163.16,152,125.63,152,56.055,6],
  ['The Lantern Walk',120,136.66,120,109.14,56.055,1],
  ['The Red Gatehouse',120.08,96.113,120.08,87.888,60.117,-1]
 ];
 for(let [name,x,z,X,Z,y,tower] of spans){
  let len=hypot(X-x,Z-z),u=(X-x)/len,v=(Z-z)/len,a=atan2(u,v),i=highWalks.length;
  let walk={name,x,y,z,u,v,len,a,tower,i,ends:[]};
  highWalks.push(walk);
  for(let j=0;j<2;j++){
   let k=1-2*j,b=a+j*PI,X1=j?X:x,Z1=j?Z:z;
   let end={x:X1,z:Z1,y,b,k,j,walk,dx:k*u,dz:k*v};
   walk.ends.push(end);courtDoors.push(end)
  }
 }
 for(let q of courtDoors){
  let {walk:w,x,y,z,b,dx,dz,j,k}=q;
  let n=highWalks[(w.i-k+9)%9].ends[1-j];
  q.peer=n;q.tower=j?n.walk.tower:w.tower;
  tile(x,z);
  at(x,y,z,b,()=>{
   if(w.i!==8){
    box(0,-.09,-.694,2.93,3.52,1.65,roseStone,RED);
    box(0,3.38,-.679,3.23,.25,1.94,paleRose,STONE)
   }else{
    box(0,-.12,-.6,5.89,3.42,1.55,roseStone,RED);
    box(0,3.27,-.576,6.12,.25,1.81,paleRose,STONE)
   }
   solid(0,0,-.468,w.i===8?5.81:2.51,3.46,1.23);
   smallDoor(0,.132,0,0x86262b);
   box(0,.019,.575,1.796,.038,.886,redLight,STONE);
   for(let k of [-1,1])box(.766*k,.058,.596,.054,.021,.862,brass,GILT);
   let label=q.tower<0?'Cross to '+n.walk.name:'Through '+towerDecks[q.tower].name;
   way(0,1.36,.583,label,n.x+n.dx*2.118,n.y,n.z+n.dz*2.118,(PI-n.b)/DEG,n.walk.name);
   q.link=links.at(-1);q.link.corner=q
  })
 }
 for(let [i,t] of towerDecks.entries()){
  let [x,y,z]=t.groundPos;
  let lower=links.find(l=>l.label==='Climb '+t.name),upper=links.find(l=>l.label==='Descend to '+t.name);
  lower.tower=i;upper.tower=i;t.lower=lower;t.upper=upper;
  lower.label=t.name+'  ·  Stairs';upper.label=t.name+'  ·  Stairs';
  const a=highWalks.find(w=>w.tower===i);
  t.clockwise=a.ends[0];t.counter=a.ends[0].peer
 }
 tile(120,92);
 floorslab(120.08,60.117,92,6.71,9.121,roseStone,FLAGS,.305);
 box(122.88,60.117,92,.51,.914,9.235,roseStone,RED);
 box(122.88,61.028,92,.62,.141,9.223,cream,STONE);
 for(let x of [117.39,122.88])solid(x,60.117,92,.612,1.3,9.17);
 for(let k of [-1,1]){fireBowl(118.095,60.119,92+k*2.461,.709,false);light(118.095,61.33,92+k*2.461,4.19,[1.05,.504,.119])}
 at(121.72,60.117,92,-PI/2,()=>{
  box(0,0,0,1.83,.038,1.302,0x73442d,OAK);
  for(let k of [-1,1])box(k*.672,.042,0,.131,.059,1.37,iron);
  box(0,.041,0,1.73,.052,.096,bronze);
  torus(0,.162,0,.123,.027,brass,12,GILT);
  way(0,.88,0,'Down to the court',125.689,44.078,85.85,95);
  gateHatch=links.at(-1);gateHatch.parapet=true
 });
 at(123.46,44.075,85.85,PI/2,()=>{
  smallDoor(0,0,0,0x803023);
  way(0,1.26,.43,'Climb to the gatehouse',120.551,60.117,92,-90,'Use the doors at either end of the walk to cross the towers.');
  gateLadder=links.at(-1);gateLadder.parapet=true
 })
}
function outerWalkAt(x,y,z){
 if(x<117||x>253||z<28||z>154||y<55)return null;
 for(let w of highWalks){
  if(abs(w.y-y)>1.19)continue;
  let u=x-w.x,v=z-w.z,d=u*w.u+v*w.v;
  if(d>-.34&&d<w.len+.34&&abs(u*w.v-v*w.u)<(w.i===8?3.48:1.61))return w
 }
 return null
}
function walkSites(){
 let entries=[
  'A lookout over the castle gate. Three floors separate the courtyard from the roof.',
  'The watch light above the river. The lens in the gallery turns a single wick into a column of light.',
  'The bellfounder works on the first landing above the court. The largest bells hang on the third.',
  'Find Dennet in the roost, three turns up the stair above the godswood.',
  '',
  'The Round Room, the cloaks’ quarters and the White Book occupy three floors above the river.',
  'Wine casks on the first floor. A clear view of the river from the observatory on the second.'
 ];
 for(let [i,t] of towerDecks.entries()){
  if(i===4){bySite(t.name).drum=i;continue}
  let [x,y,z]=t.groundPos;
  const s=site(t.name,x,z,-t.a/DEG,entries[i],'keep',y+.05,1);
  s.drum=i
 }
 let a=site('The Red Gatehouse',120.24,92,-90,'Stand over the great arch. Enter a door to walk the whole outer wall of the castle. The hatch returns to the court.','keep',60.117,-8);
 a.wallTop=true
}
function turnDoor(l){
 resumeGame();
 posAt(l.tx,l.ty,l.tz,l.yaw,0);chime(.61);
 if(l.tip)notify(l.label,l.tip)
}
function innerStair(l){
 setMode('story');
 let corner=l.corner,i=corner?corner.tower:l.tower,t=towerDecks[i],s=spirals[i];
 let floor=([x,y,z],yaw,name,pitch=0)=>()=>{
  resumeGame();posAt(x,y,z,yaw,pitch);chime(.61);notify(name,t.name);
 };
 const enter=q=>()=>turnDoor(q.peer.link);
 const out=['Stay here',resumeGame];
 const top=['Up to the roof',floor(t.topPos,PI-t.a,'The battlements',-.147)];
 const low=['Down to the court',floor(t.groundPos,PI-t.a,'The round chamber')];
 const levels=['Choose a floor',()=>{
  const choices=towerChapters[i].map((name,j)=>{
   let r=s.inner+.934;
   let A=[t.x+r*sin(s.a),t.y+.05+(j+1)*s.rise,t.z+r*cos(s.a)];
   return [name,floor(A,-t.a,name,-.083)]
  });
  choices.push(['Back',()=>innerStair(l)]);
  storyPanel('The spiral stair',t.name,'The landings open onto the same winding stair.',choices)
 }];
 const actions=corner?[['Across to '+corner.peer.walk.name,()=>turnDoor(l)],low,top,levels,out]:
  [l===t.upper?low:top,levels,['Out to '+t.clockwise.walk.name,enter(t.clockwise)],['Out to '+t.counter.walk.name,enter(t.counter)],out];
 storyPanel('Red Keep   ·   '+(corner?'Wall passage':'Spiral stair'),t.name,
  corner?'A short passage crosses the tower. Halfway through, a stair climbs to the roof.':
  'The hinges on the two outer doors shine from the hands of the watch.',actions)
}
function wallLine(A,B,task){
 let d=hypot(B.x-A.x,B.z-A.z),pts=[],n=max(1,ceil(d*1.432));
 for(let j=0;j<=n;j++)pts.push({x:mix(A.x,B.x,j/n),y:mix(A.y,B.y,j/n),z:mix(A.z,B.z,j/n),left:d*(1-j/n)});
 return {pts,task}
}
function patrolPath(P,s,w,to){
 if(w){
  if(w===to)return wallLine(P,s,'');
  if(!to&&w.i===8)return wallLine(P,{x:121.596,y:w.y,z:92},gateHatch.label);
  let D=to?to.i:8;
  const goal=Number.isInteger(s.drum)?towerDecks[s.drum]:null;
  if(goal)D=goal.clockwise.walk.i;
  const arc=(D-w.i+9)%9;
  let dir=goal?((arc>0&&arc<=5)?1:0):(arc<=4?1:0);
  const q=w.ends[dir];
  return wallLine(P,{x:q.x+q.dx*1.1,y:w.y,z:q.z+q.dz*1.1},q.tower===s.drum?'Enter '+s.name:q.link.label)
 }
 const leg=ordinaryLeg(P,{x:124.848,y:44.074,z:85.821,name:'The gate stair'});
 if(leg&&!leg.task)leg.task=gateLadder.label;
 return leg
}
