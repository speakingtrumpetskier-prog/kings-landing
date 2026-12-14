// A separate, elevated footpath along the walls. The spaces between patrol rooms follow the hill contours.
const sentries=[],wallNodes=[],wallCourse=[],cressets=[];
function paradeFloor(x,y,z,w,d,dy=0){
 const b=walkPlane(x,y,z,w,d,dy,1);b.tenement=b.highWalk=true;return b
}
function isWallWalk(p){
 return floorGrid.at(p.x,p.z).some(b=>b.highWalk&&inside(b,p.x,p.z,.27)&&abs(floorAt(p.x,p.z,p.y)-p.y)<.84&&p.y>min(b.y,b.y+b.dh)-.72)
}
function wardTower(n){
 let {x,z,y,r,gate}=n,low=land(x,z),H=gate?3.98:n.cone?3.47:1.16;
 tile(x,z);
 const c=pick([0xf1d4ae,0xecd7b9,0xe1c2a6,0xcdb295]);
 const entry=[n.prev,n.next].filter(Boolean).map(a=>atan2(a.x-x,a.z-z));
 const nearDoor=a=>entry.some(q=>abs(angular(q-a))<.418);
 at(x,y,z,0,()=>{
  let bottom=low-y-9;
  lathe(0,0,0,[[bottom,r*1.08],[bottom+10,r*1.05],[bottom+10.52,r],[-1.71,r],[-1.23,r*1.08],[-1,r*1.11],[-.81,r*1.1,ivory],[-.12,r*1.092]],20,c,STONE);
  roundSolid(0,bottom,0,r,-bottom-.004);
  drum(0,-.125,0,r*1.101,.125,20,0xffdfbb,FLAGS);
  paradeFloor(0,0,0,r*2.21,r*2.21).roundWalk=r*1.088;
  let closed=gate||n.cone;
  around(0,0,0,r,20,(i,a)=>{
   const w=r*.338;
   if(nearDoor(a)){
    if(closed){box(0,2.66,0,w+.012,H-2.62,.56,c,STONE);box(0,2.57,0,w+.013,.173,.68,cream,STONE)}
   }else if(closed){
    const win=i%3===0;
    if(win){
     box(0,-.04,0,w,1.02,.48,c,STONE);box(0,.92,0,w+.06,.146,.64,ivory,STONE);
     box(0,2.46,0,w,H-2.44,.49,c,STONE);
     eachSide(s=>box(s*w*.426,.92,0,.18*w,1.57,.48,cream,STONE))
    }else box(0,-.09,0,w,H+.09,.49,c,STONE);
    solid(0,-.021,0,w,H,.51)
   }else{
    box(0,-.048,0,w,.59,.56,c,STONE);solid(0,-.1,0,w,1.04,.48);
    if(i%2===0){box(0,.51,0,w*.85,.85,.56,c,STONE);box(0,1.34,0,w*.94,.145,.78,ivory,STONE)}
   }
   if(i%3===0){panel(0,-4.89,.056,.24,1.87,ink);box(0,-5,.14,.43,.16,.31,cream,STONE)}
  });
  if(closed){
   drum(0,H-.23,0,r*1.17,.23,20,cream,STONE);
   lathe(0,H,0,[[0,r*1.197],[.25,r*1.21],[r*.645,r*.581],[r*1.24,.147],[r*1.32,.038,brass,GILT]],20,0xcd9b7d,TILE);
   mast(0,H+r*1.286,0,3.7,0xffbd43,2.53);
   detail(2,()=>{for(let j=-1;j<=1;j++)box(j*1.62,H-.36,0,.21,.14,r*1.94,oak,OAK)})
  }else if(odds(.75)&&!nearDoor(0))mast(0,.54,r-.35,4.3,0xfbba31,2.45);
  detail(2,()=>{
   let a=gate?gate.a:(entry[0]||0)+PI/2;
   at(0,0,0,a,()=>{
    if(gate&&n.s<0){
     // Vertical stair access is exposed as one action at both landings.
     let [u,_,v]=point(0,0,r+1.34),b=land(u,v),k=b-y;
     archFill(0,k,r+.095,1.96,2.85,0x573a29,OAK,9,1.22);
     arch(0,k,r+.12,1.92,2.78,.244,.31,cream,STONE,9,1.21);
     for(let h of [.32,1.75])box(0,k+h,r+.136,1.79,.126,.118,iron);
     torus(.42,k+1.13,r+.267,.155,.041,brass,12,GILT);
     lamp(1.46,k+2.08,r+.19,.98,true);
     let off=point(-.61,0,1.46);
     way(0,k+1.28,r+.417,'Walk the city wall',...off,90-gate.a/DEG,'Light the fire above each gate. The hatch behind you leads back down.');
     gate.climb=links.at(-1);gate.climb.rampart=1;
     way(0,.72,r-1.21,'Return to '+gate.name,u,b,v,180-gate.a/DEG);
     gate.down=links.at(-1);gate.down.rampart=-1;
     box(0,.013,r-1.3,1.74,.061,1.98,0x965832,OAK);
     for(let c of [-1,1])box(0,.079,r-1.34+c*.64,1.82,.037,.11,iron);
     torus(.4,.144,r-1.81,.123,.027,brass,9,GILT);
     for(let c of [-1,1])box(c*.51,.08,r-1.16,.071,1.02,.078,oak,OAK);
     box(0,1.067,r-1.16,1.11,.074,.08,oak,OAK)
    }else if(!nearDoor(a)&&closed){
     table(0,.011,r-1.23,2.42,.96,.823);candle(-.7,.84,r-1.23,.43,true);
     box(.08,.842,r-1.18,.68,.025,.47,cream);box(.61,.84,r-1.21,.19,.21,.178,bronze);
     barrel(-1.69,0,r-1.89,1,true);
     chair(-.08,.011,r-2.24,0,false,true)
    }
    if(!nearDoor(a+PI)){
     crate(-.47,0,-r+1.23,.87,true);barrel(.59,0,-r+1.19,1,true);
     lamp(-.47,.82,-r+1.26,.91,true)
    }
   })
  })
 })
}
function watchRoad(A,B){
 const gate=A.gate&&A.gate===B.gate;
 segment([A.x,A.z],[B.x,B.z],len=>{
  let a=-len/2,b=len/2;
  if(gate){
   paradeFloor(0,A.y,0,len,4.24);
   for(let s of [-1,1])solid(0,A.y,s*2.22,11.78,1.12,.55);
   return
  }
  let l=a+A.r*1.047,h=b-B.r*1.047,w=h-l,f=A.y,t=B.y,d=t-f;
  let steps=ceil(max(w/1.81,abs(d)/.19)),step=w/steps;
  let count=ceil(w/8.95);
  paradeFloor((l+h)*.5,f,0,w+.06,3.55,d);
  // A continuous walking surface lies just over the treads, for a steady view on hills.
  for(let i=0;i<count;i++){
   let u=l+(i+.5)*w/count,[x,_,z]=point(u),q=w/count;
   tile(x,z);
   let m=f+d*(i+.5)/count,top=m-abs(d)/count*.5;
   box(u,top-17.9,0,q+.012,17.75,3.56,0xecceaa,STONE,.61,32);
   solid(u,top-17.9,0,q+.01,17.86,3.55);
   eachSide(s=>{
    box(u,top-1.13,s*1.75,q+.011,.31,.38,0xe6d3b6,STONE);
    box(u,top-12,s*1.82,.92,10.85,.71,0xe8d1b2,STONE);
    detail(1,()=>at(u,top,0,s>0?0:PI,()=>{
     eachSide(k=>{panel(k*q*.29,-5.24,1.791,.26,1.97,ink);box(k*q*.29,-5.39,1.83,.454,.15,.18,cream,STONE)})
    }))
   })
  }
  let crest=ceil(w/1.87);
  for(let i=0;i<steps;i++){
   let u=l+(i+.5)*step,[x,_,z]=point(u);tile(x,z);
   let Y=f+d*(i+.5)/steps;
   box(u,Y-3.97,0,step+.007,3.97,3.584,0xeecfb3,STONE,.89,32);
   box(u,Y-.107,0,step+.009,.111,2.468,0xf3dabc,FLAGS,.98,32)
  }
  for(let j=0;j<crest;j++){
   let u=l+(j+.5)*w/crest,q=w/crest,[x,_,z]=point(u);tile(x,z);
   let Y=f+d*(j+.5)/crest;
   for(let s of [-1,1]){
    box(u,Y-.88,s*1.516,q+.014,1.21,.646,cream,STONE);
    solid(u,Y-.53,s*1.52,q+.02,1.72,.56);
    box(u,Y+.301,s*1.516,q*.535,.957,.51,cream,STONE,1,32);
    box(u,Y+1.251,s*1.516,q*.581,.116,.638,0xffe4c7,STONE,1,32)
   }
  }
  if(len>27){
   const P=[point(l+1.73),point(h-1.73)].map(p=>[p[0],p[2]]);
   sentries.push({P,y:f+d*.5})
  }
 })
}
function newCircuit(){
 // Begin below the southern terrace and end at the eastern cliff below the ravenry.
 function node(j,x,z,r,cone,gate=null,s=0){
  const y=gate?land(gate.x,gate.z)+12.51:land(x,z)+9.18;
  const p={j,x,z,y,r,cone,gate,s};
  if(wallNodes.length){p.prev=wallNodes.at(-1);p.prev.next=p}
  wallNodes.push(p);if(gate&&s===-1)gate.head=p
 }
 fixed(8914,()=>{
  for(let k=0;k<15;k++){
   let j=(11+k)%16,A=wallPlan[j],B=wallPlan[(j+1)%16],g=gates.find(g=>g.w===j);
   let L=hypot(B[0]-A[0],B[1]-A[1]);
   let place=(u,r,c,gate,s)=>node(j,mix(A[0],B[0],u/L),mix(A[1],B[1],u/L),r,c,gate,s);
   let b=j===11?41:0,end=j===9?L-15:L;
   place(b,j===11?3.98:4.99,odds(.54));
   for(let [l,r] of (g?[[b,L*g.k-9.88],[L*g.k+9.88,end]]:[[b,end]])){
    const count=round((r-l)/45);
    for(let i=1;i<count;i++)place(l+(r-l)*i/count,4.17,odds(.42));
    if(g&&l===b){for(let s of [-1,1])place(L*g.k+s*9.88,4.57,true,g,s)}
   }
   if(j===9)place(end,4.1,false)
  }
  let total=0;
  for(let a of wallNodes){
   a.start=total;
   wardTower(a);const b=a.next;
   if(!b)break;
   watchRoad(a,b);
   let l=hypot(b.x-a.x,b.z-a.z),N=ceil(l/.45);
   a.step=wallCourse.length;
   for(let j=0;j<N;j++){
    let u=j/N,ratio=clamp((u*l-a.r*1.047)/(l-(a.r+b.r)*1.047));
    wallCourse.push({x:mix(a.x,b.x,u),z:mix(a.z,b.z,u),y:mix(a.y,b.y,ratio),s:total+l*u})
   }
   total+=l
  }
  let end=wallNodes.at(-1);wallCourse.push({x:end.x,z:end.z,y:end.y,s:total})
 });
 for(let g of gates){cityGate(g);makeBeacon(g)}
}

function wallPatrols(){
 fixed(1467,()=>{
  for(let q of sentries){
   walkRoute('The City Wall',q.P,1,['Gold cloak']);
   let o=people.at(-1);o.route.watch=true;o.lane*=.52;
   o.lines=pick(['There’s a hatch on the city side, just inside the gate tower. That one goes down to the street.','I like this shift. I watch three streets wake up and I know where the first rolls come out of the oven.','You can walk all the way round to the castle from here. Make a little time for the gate fires, if you would.']);
   updateWalker(o,0,true)
  }
 })
}
const watchOrder=[5,6,0,1,2,3,4];
function hasSignal(name){return unlocks.gatefires?.includes(name)}
function makeBeacon(g){
 let y=land(g.x,g.z)+12.51;
 tile(g.x,g.z);
 at(g.x,y,g.z,g.a,()=>{
  const x=.02,z=-1.398;
  lathe(x,0,z,[[0,.48],[.17,.48],[.25,.28],[.68,.19],[.76,.33,brass,GILT],[.82,.33],[1.23,.596],[1.32,.603,brass,GILT]],12,iron);
  for(let i=0;i<6;i++){
   let a=TAU*i/6;
   rod([x+.49*cos(a),1.21,z+.49*sin(a)],[x-.46*cos(a+.27),1.34,z-.46*sin(a+.27)],.09,0x342622,7,.078,OAK)
  }
  roundSolid(x,0,z,.45,1.38);
  light(x,1.93,z,12,[4.73,1.69,.31]);lamps.at(-1).signal=g.name;
  let line=[
   'The baker who lives closest to the gate uses the fire to tell the hour. Her first loaves go in when she sees the glow above her roof.',
   'Five little clay horses sit in a line on the parapet. The watchmen move them round the wall to keep track of their friends.',
   'A guard has written a name for every pigeon that roosts here. The list is three feet long.',
   'The soldiers on this wall can see the first wagons on the Kingsroad long before anyone in the yard hears a wheel.',
   'A bundle of letters is wedged under the bowl. The oldest bears a customs seal from a city across the sea.',
   'On a clear night the fishermen line up this light with the beacon at the head of the pier.',
   'The watch has scratched a reckoning of races into the stone. A mare named Goose has seven victories.'
  ][gates.indexOf(g)];
  exhibit(x,1.56,z,g.name+' fire',line,'beacon');let t=treasures.at(-1);
  t.gate=g.name;cressets.push(t);
  g.signal={name:'Above the '+g.name,wallGate:g.name,local:true,place:g.name,x:g.x,y,z:g.z,kind:'gate',yaw:-g.a,pitch:-.095,desc:'Climb the gate tower from the city side and light the iron bowl on top of the arch.'}
 })
}
function drawSignals(){
 for(let t of cressets){
  if(!hasSignal(t.gate))continue;
  let d=dd(t.x,t.z,cam.x,cam.z);
  const x=t.x,y=t.y-.229,z=t.z;
  drum(x,y,z,.517,.13,9,0xff6718,FIRE);
  for(let j=0;j<9;j++){
   let a=j*2.39,b=.312*sin(j),h=.72+.976*abs(cos(a+time*3.5)),u=x+sin(a)*b,v=z+cos(a)*b;
   rod([u,y+.06,v],[u+.28+.18*sin(a+time*3),y+h,v+.16*cos(a+time*2)],.266,j%3===0?0xff7220:0xffb71e,6,.013,FLAME)
  }
  if(d<52**2)for(let j=0;j<11;j++){
   let t=fract(j*.717+time*.62);
   ball(x+.71*t+sin(14*t+j)*.364,y+.45+2.79*t,z+.43*sin(j*2.3+12*t),.023,.054,.014,0xffbc3a,4,3,FIRE)
  }
 }
}
function nextSignal(){
 const choice=watchOrder.map(j=>gates[j]).find(g=>!hasSignal(g.name));
 if(choice)mapTarget(choice.signal);else mapTarget(bySite('Sea Tower'));
 resumeGame()
}
function visitSignal(t){
 let lit=hasSignal(t.gate);
 storyPanel('The City Wall',t.title,t.text,[
  lit?['Find the next fire',nextSignal]:['Light the gate fire',()=>{
   (unlocks.gatefires??=[]).push(t.gate);let n=unlocks.gatefires.length;
   if(n===7){unlocks.purse=cash()+10;record('The night watch','The seven fires burn above the gates. A guard has left ten coppers in your purse.','River Gate');peal()}else chime(1.14);
   storyPanel('The night watch   ·   '+n+' / 7',t.gate,n===7?'The sky over the gates is red. A long peal from the castle answers the last fire. The watch pays you ten coppers.':'The wood catches. You can follow the wall to the next gate or climb down through the hatch in the tower.',[[n===7?'Mark the highest lookout':'Mark the next fire',nextSignal],['Keep walking',resumeGame]])
  }],['Return',resumeGame]])
}
function wallEntry(entry){
 let n=unlocks.gatefires?.length||0;
 entry('The night watch',n===7?'All seven gate fires are lit. For a view of the city by night, climb Sea Tower.':n+' of 7 fires lit. Facing a gate from inside the city, look for the oak door in its left tower. You can walk the wall from one gate to the next.',n===7?'Mark Sea Tower':'Mark a gate fire',nextSignal)
}
function closestWall(x,z){
 let best=1e8,k=0;
 for(let j=0;j<wallCourse.length;j++){let p=wallCourse[j],d=dd(x,z,p.x,p.z);if(d<best){best=d;k=j}}
 return k
}
function highRoute(P,s){
 const first=closestWall(P.x,P.z),point=wallCourse[first];
 let best=Infinity,G=null;
 for(let g of gates){
  let k=abs(g.head.start-point.s)+.58*hypot(s.x-g.x,s.z-g.z);
  if(k<best){G=g;best=k}
 }
 let last=s.wallGate?closestWall(s.x,s.z):G.head.step,dir=first<last?1:-1,pts=[];
 for(let j=first;;j+=dir){
  let p=wallCourse[j];pts.push({...p,left:abs(p.s-wallCourse[last].s)});
  if(j===last)break
 }
 if(!s.wallGate){
  let l=G.down;pts.push({x:l.x,y:G.head.y,z:l.z,left:0})
 }
 return {pts,task:s.wallGate?'Light the gate fire':G.down.label}
}
