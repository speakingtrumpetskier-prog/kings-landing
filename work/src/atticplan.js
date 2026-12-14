// Stacked roofs and bridges. Keep walking height and horizontal position independent.
// Build lazily, once. Every sample is checked by the same collider as the player.
let skyRouteCache=null;
const skyCourt={x:183.9,y:52,z:114.58,name:'Kitchen yard'},skyGallery={x:202,y:60.61,z:105.52,name:'Glaziers’ door'};
function skyFloor(o,x,z){
 let u=o.axis?((x-o.x)*o.c-(z-o.z)*o.s)/o.w:((x-o.x)*o.s+(z-o.z)*o.c)/o.d;
 return o.y+o.dh*clamp(.5+.5*u)
}
function skySection(x,y,z){
 if(y<51.8||x<145||x>278||z<26||z>142)return '';
 let best=.69,zone='';
 for(const o of loftSurfaces){
  if(!inside(o,x,z,.021))continue;
  let diff=abs(skyFloor(o,x,z)-y);
  if(diff<best){best=diff;zone=o.loftSection}
 }
 return zone
}
function skyName(x,y,z){
 const zone=skySection(x,y,z);
 if(!zone)return '';
 if(zone==='roof'||zone==='ribs')return y>=76.89?'The Whale’s Spine':x<185.3?'The West Rose':x>234?'The East Rose':'The High Loft';
 if(zone==='throat'&&z<92)return 'The Garden Arcade';
 if(zone==='throat'||zone==='lace')return 'The Glaziers’ Stair';
 return zone
}
const skyNorth={x:218,y:60.61,z:78.619,name:'North threshold'};
function skySites(){
 function deck(name,x,y,z,a,e,desc){
  let s=site(name,x,z,a,desc,'keep',y,e);s.lofty=s.rafters=true;
  loftStops.push(s);return s
 }
 deck('The Glaziers’ Stair',202,flyStall,110.834,90,17,'Find the stair in the yard outside the kitchens. The green arches lead up past the windows of the Great Hall.');
 deck('The High Loft',201.48,flyRoof,103.387,-9,9,'Pull the levers on the cabinet to your left. Watch the roof above the throne room.');
 deck('The Whale’s Spine',210,flyBridge,92,90,11,'The narrow walk crosses high above the petitioners. Look down between the ribs.');
 deck('The West Rose',184.516,flyRoof,92,-90,35,'The glaziers left a strip of plain glass for the city on the other side.')
 deck('The Garden Arcade',218,flyStall,71.041,90,2,'Step out of the north gallery above the throne. Look for the lift under the striped arch.');
 deck('The Ivory Stair',223.354,flyRoof,59.241,9,12,'A rising circle of stone. Stay by the outer rail to reach the lookout.');
 deck('The Swallow’s Beak',258.518,yearHeights[72],54.26,90,-9,'On a clear day you can follow a ship from the black rocks to the edge of the world.');
 deck('The Summer Nursery',223.427,arborTop,43.326,-90,1,'Cross the high orchards above the Godswood. The southern bridge leads to the Rain House.');
 deck('The Rain House',211.417,arborTop,70.381,90,4,'Walk east to find Pella with a moth on her hand. The brass valves feed six copper lilies. The lift stands just beyond them.')
}
function stackedWalk(){
 const cells=new Map(),nodes=[],k=.43;
 const key=(i,j)=>i+j*2048;
 const ones=(i,j)=>cells.get(key(i,j));
 const near=(i,j,y)=>{
  let a=ones(i,j);
  if(a)for(const p of a)if(abs(y-p.y)<.36)return p
 };
 function insert(i,j,x,y,z){
  if(near(i,j,y))return;
  let height=floorAt(x,z,y);
  if(abs(y-height)>.111||obstructed(x,height,z,.357))return;
  let p={x,y:height,z,idx:nodes.length,i,j,adj:[]};
  nodes.push(p);let a=ones(i,j);
  if(!a)cells.set(key(i,j),a=[]);
  a.push(p)
 }
 for(let o of loftSurfaces){
  let w=abs(o.w*o.c)+abs(o.d*o.s),d=abs(o.d*o.c)+abs(o.w*o.s);
  for(let i=ceil((o.x-w)/k);i<=(o.x+w)/k;i++)for(let j=ceil((o.z-d)/k);j<=(o.z+d)/k;j++){
   let x=i*k,z=j*k;
   if(inside(o,x,z,-.005))insert(i,j,x,skyFloor(o,x,z),z)
  }
 }
 // Overlap the foot and each threshold with its courtyard or interior plan.
 for(const pt of [skyCourt,skyGallery,skyNorth,...loftDoors]){
  for(let i=round(pt.x/k)-4;i<=round(pt.x/k)+4;i++)for(let j=round(pt.z/k)-4;j<=round(pt.z/k)+4;j++)insert(i,j,i*k,pt.y,j*k)
 }
 for(const p of nodes){
  let {i,j,y}=p;
  for(let a of [-1,1]){
   const E=near(i+a,j,y),N=near(i,j+a,y);
   if(E)for(let b of [1,-1]){
    let r=near(i+a,j+b,y);
    if(r&&near(i,j+b,y))p.adj.push(r.idx)
   }
   if(E)p.adj.push(E.idx);
   if(N)p.adj.push(N.idx)
  }
 }
 let prev=new Int32Array(nodes.length),queue=new Int32Array(nodes.length);
 function closest(a){
  let X=round(a.x/k),Z=round(a.z/k),y=targetFloor(a),d=2.26,q;
  for(let i=X-3;i<=X+3;i++)for(let j=Z-3;j<=Z+3;j++)for(let p of ones(i,j)||[]){
   let t=dd(p.x,p.z,a.x,a.z)+(y-p.y)**2;
   if(t<d&&abs(p.y-y)<.8){d=t;q=p}
  }
  return q
 }
 return (a,b)=>{
  let first=closest(a),last=closest(b);if(!first||!last)return null;
  prev.fill(-1);prev[first.idx]=first.idx;
  let head=0,tail=1;queue[0]=first.idx;
  while(head<tail&&prev[last.idx]<0){
   let i=queue[head++];
   for(let j of nodes[i].adj){
    if(prev[j]!==-1)continue;
    prev[j]=i;queue[tail++]=j
   }
  }
  if(prev[last.idx]===-1)return null;
  let path=[];
  for(let i=last.idx;;i=prev[i]){
   const {x,y,z}=nodes[i];path.push({x,y,z});
   if(i===first.idx)break
  }
  return path.reverse()
 }
}
function joinTrips(...arr){
 let task='',pts=[];
 for(let a of arr){
  if(!a)return null;
  pts.push(...(a.pts||a));if(a.task){task=a.task;break}
 }
 let left=0;
 for(let i=pts.length;i--;){
  let a=pts[i],b=pts[i+1];
  if(b)left+=hypot(a.x-b.x,a.y-b.y,a.z-b.z);
  pts[i]={...a,left}
 }
 return {pts,task}
}
function carrierTrip(P,s){
 if(P.flight||P.x<197||P.x>241||P.z<33||P.z>76.85||P.y<51.71)return null;
 let e=targetFloor(s),mid=s.y===flyStall&&s.z<77||wingAt(s.x,e,s.z)?.gallery;
 let dest=mid?1:s.rafters||skySection(s.x,e,s.z)?(e>=85.97?3:2):0;
 if(s.name==='The Glaziers’ Stair')dest=2;
 // The moving cage is its own small navigation region.
 if(byCarrier(P.x,P.y,P.z)){
  if(arbor.moving)return {pts:[{x:P.x,y:P.y,z:P.z,left:0}],task:'Riding to '+stopNames[arbor.dest]};
  let p=arborSide(arbor.index);
  return dest===arbor.index?joinTrips([{x:P.x,y:P.y,z:P.z},p],loftTrip(p,s)):
   {pts:[{x:cageX,y:arbor.y,z:cageZ,left:0}],task:'Choose '+stopNames[dest]}
 }
 let i=stopsY.findIndex(y=>abs(P.y-y)<.519);if(i<0||i===dest)return null;
 if(i===0){
  if(!dest||P.z<34||P.y>52.61)return null
 }else if(P.x<221.31||P.x>doorX||abs(P.z-cageZ)>1.726)return null;
 const p=arborSide(i);
 let way=i?joinTrips((skyRouteCache||(skyRouteCache=stackedWalk()))(P,p)):palaceLeg(P,p);
 if(!way||way.task)return way;
 let level=arbor.index,wait=arbor.moving;
 if(!wait&&level===i)return joinTrips(way,[p,{x:cageX,y:p.y,z:p.z}],{pts:[],task:'Choose '+stopNames[dest]});
 return joinTrips(way,{pts:[p],task:wait?'Wait by the gate':'Call the garden lift'})
}
function firstLeg(P,s){
 return needleJourney(P,s)||carrierTrip(P,s)||loftTrip(P,s)
}
function loftTrip(P,s){
 const u=skySection(P.x,P.y,P.z),v=skySection(s.x,targetFloor(s),s.z);
 if(!u&&!v)return palaceLeg(P,s);
 const sky=skyRouteCache||(skyRouteCache=stackedWalk());
 if(u&&v){
  const direct=sky(P,s);
  if(direct)return joinTrips(direct);
  const wing=wings.find(o=>o.gallery),room=wing.plan||(wing.plan=floorPlan(wing));
  const [a,b]=sky(P,skyNorth)?[skyNorth,skyGallery]:[skyGallery,skyNorth];
  return joinTrips(sky(P,a),room(a,b),sky(b,s))
 }
 const other=u?s:P,wing=wingAt(other.x,targetFloor(other),other.z);
 if(wing?.gallery){
  const room=wing.plan||(wing.plan=floorPlan(wing));
  const entry=sky(u?P:s,skyNorth)?skyNorth:skyGallery;
  return u?joinTrips(sky(P,entry),room(entry,s)):joinTrips(room(P,entry),sky(entry,s))
 }
 let run=sky(u?P:s,skyCourt);
 if(!run){
  let g=wings.find(o=>o.gallery),room=g.plan||(g.plan=floorPlan(g));
  const via=u?joinTrips(sky(P,skyNorth),room(skyNorth,skyGallery),sky(skyGallery,skyCourt)):
   joinTrips(sky(skyCourt,skyGallery),room(skyGallery,skyNorth),sky(skyNorth,s));
  return u?joinTrips(via,palaceLeg(skyCourt,s)):joinTrips(palaceLeg(P,skyCourt),via)
 }
 return u?joinTrips(run,palaceLeg(skyCourt,s)):joinTrips(palaceLeg(P,skyCourt),run.reverse())
}