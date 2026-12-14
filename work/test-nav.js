const start=performance.now();
function stop(label){console.log(label,((performance.now()-start)*.001).toFixed(3)+'s')}
let problems=0;
const expect=(ok,name)=>{if(!ok){problems++;console.log('FAIL',name)}};
layout();planHouses();stop('layout');
buildCastle();buildMonuments();buildHarbour();buildCity();stop('landmarks');
for(let o of homes)fixed(o.seed,()=>homeBody(o));
populate();cityIndex();stop('geometry');
console.log({homes:homes.length,residents:people.length,walkers:people.filter(p=>p.route).length,sites:sites.length,portals:links.length,objects:treasures.length,lights:lamps.length,streets:paths.length});
expect(homes.length>800&&people.length>500&&gates.length===7&&towerDecks.length===7,'content');
for(let o of scene){
 expect(o.t%3===0&&o.lo.concat(o.hi).every(Number.isFinite),'bounds');
 for(let j=0;j<o.n*7;j+=7)if(![o.f[j],o.f[j+1],o.f[j+2],o.f[j+3],o.f[j+4]].every(Number.isFinite)){expect(false,'invalid mesh');break}
}
let blocked=people.filter(o=>obstructed(o.x,o.y,o.z,.12));
console.log('occupants inside obstacles',blocked.map(o=>[o.name||o.role,round(o.x),round(o.z)]).slice(0,15));
for(let s of sites){
 let y=s.y??floorAt(s.x,s.z),pt=nearStable(s.x,s.z,y,3);
 expect(pt&&dd(pt[0],pt[2],s.x,s.z)<.25,'landing '+s.name)
}
for(let l of links){
 let h=l.ty??land(l.tx,l.tz),p=nearStable(l.tx,l.tz,h,3);
 expect(p&&dd(l.tx,l.tz,p[0],p[2])<.24,'arrival '+l.label);
 if(args.includes('details'))console.log(l.label,[l.x,l.y,l.z].map(round),p?.map(round))
}
const acceleration=4.63,gravity=19.2;console.log('Jump rise, run (m)',acceleration**2/(2*gravity),2*acceleration/gravity*7.82,'required jumps: 0');
function go(x,z,X,Z,y=floorAt(x,z),size=.105){
 let p={x,z,y,vy:0,ground:true};let distance=hypot(X-x,Z-z),N=ceil(distance/size);
 for(let i=0;i<N;i++)moveStep(p,(X-x)/N,(Z-z)/N,1/60);
 expect(hypot(p.x-X,p.z-Z)<.31,'Walk '+[x,z]+' to '+[X,Z]+' stopped '+[p.x,p.z,p.y])
}
go(104,92,229,92);go(229,92,104,92,54.74);
go(-15,205,-15,160);
go(-164,.3,-164,-24);go(33,-100,33,-144);
go(140,78,140,62);go(141,109,141,119);go(175,120,197,120,44.12);
go(160,120.25,198,120.25,44.13);go(183,73,183,61,52.05);
go(-15,207,-15,235);go(-15,236.65,-5.41,236.65,1.66);
for(let g of gates){go(...g.outer,...g.inner);go(...g.inner,...g.outer)}
let npc=people.map(o=>[o.x,o.z]);
for(let i=0;i<1080;i++)tickPeople(1/30);
expect(people.every(o=>Number.isFinite(o.x+o.z+o.y)),'crowd finite');
let moved=people.filter((o,i)=>o.route&&dd(o.x,o.z,...npc[i])>.5).length;
console.log(moved,'residents displaced after 36s');
stop('walk');
if(args.includes('grid')){
 // Flood all connected ground planes at half-metre spacing, without flight, teleport or jumping.
 const step=.5,W=1289,H=1215,N=W*H,fromX=-335,fromZ=-334;
 const getIndex=(x,z)=>round((z-fromZ)/step)*W+round((x-fromX)/step);
 const elev=new Float32Array(N),seen=new Uint8Array(N);
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  let x=fromX+i*step,z=fromZ+j*step,k=j*W+i,y=floorAt(x,z);
  if(x>110&&z>22&&z<165&&y>56)y=floorAt(x,z,x<164?44.2:52.2);
  if(y<.14||obstructed(x,y,z,.291))seen[k]=255;
  elev[k]=y
 }
 const Q=new Uint32Array(N);let first=0,last=0;
 function add(k){seen[k]=1;Q[last++]=k}
 add(getIndex(-15,171));
 while(first<last){
  let i=Q[first++];for(let j of [i-1,i+1,i-W,i+W]){
   if(seen[j]===0&&abs(elev[i]-elev[j])<=.53&&!(i%W===0&&j===i-1)&&!((i+1)%W===0&&j===i+1))add(j)
  }
 }
 function walkNear(x,z,r=1){
  for(let j=-r;j<=r;j+=step)for(let i=-r;i<=r;i+=step)if(seen[getIndex(x+i,z+j)]===1)return true;
  return false
 }
 console.log('Reachable ground area',last*step*step);
 for(let s of sites)if(!s.below&&!s.lofty&&!['The Black Cells','The Postern','Sea Tower'].includes(s.name))expect(walkNear(s.x,s.z,1.5),'connectivity '+s.name);
 for(let g of gates)expect(walkNear(...g.outer,1.5),'exterior '+g.name);
 for(let t of towerDecks)expect(walkNear(t.groundPos[0],t.groundPos[2],2),'tower '+t.name);
 for(let o of treasures)if(!underground(o.x,o.y,o.z)&&!walkNear(o.x,o.z,2.5))console.log('possible issue at',o.title);
 let unreachable=homes.filter(o=>!walkNear(o.x,o.z,1.15));
 expect(unreachable.length===0,'all house ground floors');
 console.log('Home centres disconnected',unreachable.length,unreachable.slice(0,16).map(o=>[o.idx,round(o.x),round(o.z)]));
 if(args.includes('details'))console.log('disconnected',unreachable.map(o=>o.idx));
 stop('grid')
}
if(args.includes('full')){
 document.querySelector=()=>null;
 {
function traceWall(sign){let p={...(sign>0?wallCourse[0]:wallCourse.at(-1)),ground:true,vy:0},hits=[],worst=0;
for(let w of sign>0?wallCourse:wallCourse.slice().reverse()){
 let n=5;for(let i=n;i>0;i--)moveStep(p,(w.x-p.x)/i,(w.z-p.z)/i,.0167);
 let error=hypot(w.x-p.x,w.z-p.z,w.y-p.y);worst=max(worst,error);
 if(error>.251){let obs=solidGrid.at(w.x,w.z).filter(o=>o.y<=w.y+1.73&&o.top>w.y+.29&&(o.circle?dd(o.x,o.z,w.x,w.z)<(o.w+.3)**2:inside(o,w.x,w.z,.29)));hits.push([round(w.s),[w.x,w.y,w.z].map(n=>n.toFixed(2)),[p.x,p.y,p.z].map(n=>n.toFixed(2)),obs.map(o=>[o.w,o.d,o.y,o.top])]);Object.assign(p,w)}
}return {sign,hits:hits.length,worst,examples:hits.slice(0,6)}
}
 for(let sign of [-1,1]){let stats=traceWall(sign);expect(!stats.hits,'walls '+JSON.stringify(stats))}
 expect(wallCourse.every(isWallWalk),'city patrol floors');
 for(let g of gates)expect(firstLeg({...sites[7],y:3},g.signal)?.pts?.length>1,'route to '+g.name);
 console.log('Walked city walls in both directions',round(wallCourse.at(-1).s),'m',wallNodes.length,'watchtowers')
 }
 {
 function walkSpiral(t,sign=1){
 let R=t.inner+1.01,a=t.a+sign*.03,base=t.y+.05;
 let p={x:t.x+R*sin(a),z:t.z+R*cos(a),ground:true,vy:0,y:base+(sign===1?0:t.h-.035)},m=ceil(TAU*R/.088);
 let worst=0,diff=0,fail=null;
 for(let j=1;j<=m*t.turns;j++){
  let k=(sign>0?j:t.turns*m-j)/m,u=t.a+k*TAU,X=t.x+sin(u)*R,Z=t.z+cos(u)*R;
  let Y=base+t.rise*(floor(k)+clamp((fract(k)*TAU-t.gap)/(TAU-2*t.gap)));
  moveStep(p,X-p.x,Z-p.z,.0167);
  let d=hypot(p.x-X,p.z-Z);
  worst=max(worst,d);diff=max(diff,abs(p.y-Y));
  if(!fail&&(abs(p.y-Y)>.3||d>.2)){fail={j,k,X,Z,Y,p:{...p},hits:solidGrid.at(X,Z).filter(o=>o.y<Y+1.73&&o.top>Y+.29&&(o.circle?dd(o.x,o.z,X,Z)<(o.w+.3)**2:inside(o,X,Z,.3))).map(o=>[o.x,o.z,o.w,o.d,o.y,o.top])};break}
 }
 return fail||[t.index,sign,p.y,worst,diff]
}

 for(let t of spirals)for(let s of [-1,1])expect(Array.isArray(walkSpiral(t,s)),'tower winding stair '+t.index+' '+s)
 }
 {
 function traverse(start,end,verbose=false){
 let P={x:start.x,z:start.z,y:targetFloor(start),ground:true,vy:0},r=firstLeg(P,end);
 if(!r)return {fail:'no path',start:start.name,end:end.name};
 for(let t of r.pts){
  let a=t.x-P.x,b=t.z-P.z,n=max(1,ceil(hypot(a,b)/.096));
  for(let j=0;j<n;j++)moveStep(P,a/n,b/n,1/60);
  if(dd(P.x,P.z,t.x,t.z)>.25**2||abs(P.y-t.y)>.52)return {start:start.name,end:end.name,fail:'hit',pt:[t.x,t.y,t.z],at:[P.x,P.y,P.z]}
 }
 if(!r.task&&dd(P.x,P.z,end.x,end.z)>1)return {fail:'short',start:start.name,end:end.name};
 return null
}
placeIndex();
expect(byHouse.size===homes.length&&byRoad.size===paths.length,'house and street directory');
{
 for(let [text,place] of wardNews())expect(text.length>10&&bySite(place),'news about '+place);
 const tales=new Set();let introductions=0;
 for(let p of households.concat(offShift)){
  const friends=nearDoors(p);
  expect(friends.length===3&&new Set(friends.map(o=>o.shop.use)).size===3,'neighbours at '+p.id);
  for(let q of friends){
   expect(q.id!==p.id&&q.name!==p.name&&byHouse.has(q.shop)&&doorstep(q)?.length===3,'local connection at '+p.id);
   introductions++;tales.add(doorstep(q)[0])
  }
 }
 console.log('Neighbour introductions',introductions,'stories',tales.size);expect(tales.size===24,'neighbours')
}
let trouble=[];
for(let {site:s} of gazetteer){
 if(!s.local)continue;
 if(s.house)expect(roomAt(s.x,s.z)===s.house&&readParcel(s.house.x,s.house.z)===s,'house address '+s.name);
 let pt=nearStable(s.x,s.z,s.y,1,.34);
 expect(pt&&!obstructed(s.x,s.y,s.z,.325),'clear doorway '+s.name);
 if(!args.includes('directory'))continue;
 const hit=traverse(sites[7],s);
 if(hit)trouble.push([s.house?.idx,s.place,s.x,s.y,s.z,hit])
}
if(args.includes('directory')){
 console.log('Door and street walks',gazetteer.length-sites.length,'issues',trouble.length);
 expect(!trouble.length,'directory '+JSON.stringify(trouble.slice(0,10)))
}
let fails=[];
for(let s of sites){for(let [a,b] of [[sites[7],s],[s,sites[7]]]){let p=traverse(a,b);if(p)fails.push(p)}}

 {
  let hits=[];
  for(let a of townRooms)for(let b of townRooms){
   for(let [from,to] of [[a.site,b.site],[a.site,sites[7]],[sites[7],a.site]]){
    let q=traverse(from,to);if(q)hits.push(q)
   }
  }
  expect(!hits.length,'loft approaches '+JSON.stringify(hits.slice(0,4)))
 }
 let rooms=sites.filter(o=>o.lofty),upFail=[];
 for(let a of rooms)for(let b of rooms){
  let f=traverse(a,b);if(f)upFail.push(f)
 }
 for(let v of wings)for(let s of rooms.filter(o=>wingAt(o.x,o.y,o.z)===v)){
  const [x,y,z]=v.stairHead,a={x,y,z,name:'top landing'};
  for(let bad of [traverse(a,s),traverse(s,a)])if(bad)upFail.push(bad)
 }
 console.log('Upper floors',rooms.length,'approaches',rooms.length**2+2*rooms.length);
 expect(!upFail.length,'upper rooms '+JSON.stringify(upFail));
 let fleetFails=[];
 for(let s of harboured){
  const cabin={x:s.x,z:s.z+7.407*s.s,y:2.47*s.s,name:s.name};
  const base={x:s.down.tx,y:s.down.ty,z:s.down.tz,name:'mast'+s.i};
  for(let [a,b] of [[sites[18],cabin],[cabin,sites[18]],[base,cabin],[cabin,base]]){
   const bad=traverse(a,b);if(bad)fleetFails.push(bad)
  }
  const {tx:x,ty:y,tz:z}=s.up;
  Object.assign(cam,{x,z,y:y+1.659});Object.assign(player,{x,y,z});view={d:[0,0,-1]};
  expect(focusedItem()?.it===s.down,'descend '+s.name)
 }
 expect(!fleetFails.length,'ships '+JSON.stringify(fleetFails));
 console.log('Ship routes',harboured.length*4-fleetFails.length);
 for(let k of [1,2,3,0]){
  unlocks.knots=k;placePilot();
  let pos=meetingSpot(rym),P=traverse(sites[7],pos);
  expect(!P&&!obstructed(rym.x,rym.y,rym.z,.32)&&abs(floorAt(rym.x,rym.z,rym.y)-rym.y)<.06,'find the pilot '+k+' '+JSON.stringify(P))
 }
 let vaultsFailed=[];
 for(let a of vaultRooms)for(let b of vaultRooms){let r=traverse(a.site,b.site);if(r)vaultsFailed.push(r)}
 expect(!vaultsFailed.length,'vault walks '+JSON.stringify(vaultsFailed.slice(0,4)));
 for(let q of cryptPortals)expect(belowPath.seek(q.up,vaultRooms[5].site),'stairs '+q.room);
 let denWalks=0,failed=[];
 const denSpot=(i,r)=>{let [x,z]=denPoint(i,r);return {x,y:lairDepth,z,name:'Vault '+i,den:true}};
 for(let i=0;i<40;i++){
  const a=denSpot(i,71.61),b=denSpot((i+1)%40,71.61);
  for(let [p,q] of [[sites[60],a],[a,sites[60]],[a,b],[b,a]]){
   let r=traverse(p,q);if(r)failed.push(r);else denWalks++
  }
 }
 for(let {up,down} of lairPortals){
  let a={x:up.tx,y:up.ty,z:up.tz,name:'sand'},b={x:down.tx,y:down.ty,z:down.tz,den:true,name:'cellar'};
  expect(!traverse(a,sites[22])&&!traverse(sites[22],a),'reach grates');
  expect(!traverse(b,sites[61])&&!traverse(sites[61],b),'reach stairs')
 }
 console.log('Dragonpit lair walks',denWalks,failed.length,failed.slice(0,2));expect(!failed.length,'den walks');
 console.log('Passage pairs walked',vaultRooms.length**2-vaultsFailed.length);
 expect(!fails.length,'atlas walks '+JSON.stringify(fails));console.log('Atlas walks',sites.length*2-fails.length);
 }
 {
 function closeTarget(t,type){
 let x=t.x,z=t.z,y=t.y+(type==='person'?1.47*t.look.size:0);
 for(let r of [1.66,2.38,2.78,1.05,.5,3.09])for(let i=0;i<24;i++){
  let a=TAU*i/24,X=x+sin(a)*r,Z=z+cos(a)*r,H=floorAt(X,Z,y-.27);
  if(obstructed(X,H,Z,.316)||H<.18&&H!==lairDepth||abs(H+.96-y)>1.85||type==='person'&&H>t.y+.66)continue;
  Object.assign(cam,{x:X,y:H+1.66,z:Z});Object.assign(player,{x:X,y:H,z:Z});
  view={d:unit([x-X,y-cam.y,z-Z])};
  if(focusedItem()?.it===t)return [X,H,Z,atan2(x-X,Z-z)/DEG,Math.asin(view.d[1])/DEG]
 }
 return null
}
for(let [a,b] of [[treasures,'item'],[links,'way'],[stationary,'person']]){
 let failures=[];
 for(let t of a){
  let focus=closeTarget(t,b);if(!focus)failures.push([t.name||t.title||t.label,round(t.x),round(t.z),t.y]);

 }
 expect(!failures.length,"Interact with "+b);
 console.log(b,'total',a.length,'failed',failures.length,failures.slice(0,24));
}
 }
 {
 function pierStair(a,b,c,d){let p={x:a,z:b,y:floorAt(a,b),vy:0,ground:true},x=p.x,z=p.z,n=ceil(hypot(c-x,d-z)/.1);for(let j=0;j<n;j++){moveStep(p,(c-x)/n,(d-z)/n,.01666);if(hypot(p.x-(a+(c-a)*(j+1)/n),p.z-(b+(d-b)*(j+1)/n))>.184)return [p.x,p.y,p.z,'stopped',c,d]}return null}
let pts=[[296,84.51],[288,84.51],[288,105.48],[285,105.49],[285,84.51],[282,84.51],[282,105.49],[279,105.49],[279,84.51],[276,84.51],[276,105.49],[273,105.49],[273,84.51],[261.14,84.51]];
for(let j=0;j<pts.length-1;j++){for(let [a,b] of [[pts[j],pts[j+1]],[pts[j+1],pts[j]]]){let p=pierStair(...a,...b);expect(!p,'sea stair '+a+' to '+b)}}

 for(let o of wharves){
 startSailing(o);chartCourse();
 let i=0;
 while(sailing.auto&&i<3650){i++;advanceSkiff(1/30)}
 let q=sailing,m=dockNear(q.x,q.z,6.21,true);
 expect(!q.auto&&m?.idx===(o.post?5:wharves.find(w=>w.post).idx)&&sailUse()?.type==='land','sailing course '+o.idx);
 sailing=null
}
 console.log('Sea stair and docking approaches',wharves.length)
 }
 {
 let bad=[],levels=0;
 for(let o of homes){
  const sizeBefore=scene.length;furnish(o);
  expect(scene.length===sizeBefore+1&&scene.at(-1)===o.mesh,'no leaking room geometry '+o.idx);
  scene.pop();o.mesh=null;
  for(let i=0;i<o.floors;i++){
   if(i){buildLoft(o,i);scene.pop();o.lofts[i]=null}
   let [x,y,z]=ladderLanding(o,i),h=floorAt(x,z,y);levels++;
   if(obstructed(x,h,z,.291)||abs(y-h)>.21)bad.push([o.idx,i])
  }
 }
 expect(!bad.length,'all ladder landings '+JSON.stringify(bad));
 console.log('Furnished rooms checked',levels);
 let roofed=0,miss=[];
for(let o of homes){
 if(!o.terrace)continue;
 roofed++;
 for(let j=0;j<o.levels.length;j++){
  let [x,y,z]=ladderLanding(o,j),r=nearStable(x,z,y);
  if(!r||dd(x,z,r[0],r[2])>.02||abs(r[1]-y)>.051||obstructed(x,y,z,.31)||houseLevel(o,y)!==j||roomAt(x,z)!==o)miss.push(['landing',o.idx,j,x,z,r?.[1]]);
  Object.assign(player,{x,y,z});Object.assign(cam,{x,y:y+1.67,z});
  let pt=housePoint(o,o.lx,j,o.lz);view={d:j?[-sin(o.a),-.041,-cos(o.a)]:unit([pt[0]-x,-.32,pt[2]-z])};if(focusedItem()?.it!==o)miss.push(['ladder',o.idx,j,focusedItem()?.label]);
 }
}
console.log(roofed,'roofs',miss.length,'errors',miss.slice(0,8))
 expect(!miss.length&&roofed>70,'Terrace ladder prompts')
 for(day of [0,1,2,3,0]){
  changeShift();
  for(let p of households.concat(offShift))if(!p.route)expect(!obstructed(p.x,p.y,p.z,.32)&&abs(floorAt(p.x,p.z,p.y)-p.y)<.11,'shift '+day+' resident '+p.id);
  console.log('Watch',day,people.filter(p=>p.off).length,'at home',people.filter(p=>p.route).length,'on routes')
 }
 }
 {
 document.querySelector=()=>null;mode='walk';startRun();let turns=0,verified=0,ticks=0,faults=[],recordPos={};
keys.add('ShiftLeft');
for(let id of gateOrder){let r=activeRoute?.pts;if(!r){faults.push('no path to '+id);break}
 let current=gateRun.k;
 for(let i=0;i<r.length;i++){
  let w=r[i],n=0;
  while(dd(w.x,w.z,player.x,player.z)>.194**2&&n++<20&&gateRun?.k===current){
   let a=atan2(w.x-player.x,player.z-w.z);player.yaw=a;time+=1/90;canter(1/90,1,0);ticks++;
  }
  if(gateRun?.k!==current){verified++;break}
  if(n>=20){faults.push(['stuck',id,w.x,w.z,player.x,player.z]);break}
 }
 if(faults.length)break;
}
keys.clear();console.log('ride complete',verified,round(ticks/90),unlocks.rideBest,'errors',JSON.stringify(faults));
 expect(!faults.length&&verified===7&&unlocks.rideBest>0,'seven-gate ride');
 stepDown(true);mode='start';
 }
 {
 document.querySelector=()=>null;mode='walk';const c=mousers[0];unlocks.friend=0;
function followFromTo(start,end){
 posAt(sites[start].x,sites[start].y,sites[start].z,0,0,false,true);fetchCat(true);
 let r=firstLeg(player,sites[end]),maxR=0,t=0,pl=0,stuck=0,buried=0,tele=0;
 function tick(){
  let x=c.x,z=c.z;time+=.033;Object.assign(cam,player);walkCats(.033);let d=hypot(c.x-player.x,c.z-player.z);t++;if(d>3.05)stuck++;maxR=max(d,maxR);
  if(obstructed(c.x,c.y,c.z,.125))buried++;
  if(dd(c.x,c.z,x,z)>1.4**2)tele++
 }
 if(!r)throw Error('no cat route');
 for(let pt of r.pts){
  let a=pt.x-player.x,b=pt.z-player.z,N=max(1,ceil(hypot(a,b)/.132));
  for(let i=0;i<N;i++){moveStep(player,a/N,b/N,.033);tick()}
 }
 for(let j=0;j<60;j++)tick();
 expect(!tele&&!buried&&maxR<4.7&&dd(c.x,c.z,player.x,player.z)<1.63**2,'cat route '+start+' to '+end);
}
for(let [a,b] of [[7,18],[7,25],[23,28],[27,31],[48,49],[50,51],[41,47],[18,19],[17,12],[30,25]])followFromTo(a,b);
 console.log("Followed ten paths on foot");
 unlocks.friend=null;mode="start"
 }
{
 let N=0,m=0;
 for(let d of courtDoors){
   const l=d.link,t=d.peer.walk,e=t.ends[d.j];
   let p={x:l.tx,y:l.ty,z:l.tz,ground:true,vy:0};
   let pt=nearStable(p.x,p.z,p.y,2);
   expect(pt&&dd(p.x,p.z,pt[0],pt[2])<.154&&outerWalkAt(p.x,p.y,p.z)===t,"earliest landing "+t.name);
   let x=e.x+e.dx*1.21,z=e.z+e.dz*1.21,u=x-p.x,v=z-p.z,b=hypot(u,v),n=ceil(b/.093);
   for(let i=0;i<n;i++)moveStep(p,u/n,v/n,.021);
   expect(abs(p.y-t.y)<.1&&dd(x,z,p.x,p.z)<.16**2,"outer walk "+t.name+" "+[p.x,p.y,p.z]);
   Object.assign(cam,{x:p.x,y:p.y+1.659,z:p.z});Object.assign(player,p);
   view={d:unit([e.link.x-p.x,e.link.y-cam.y,e.link.z-p.z])};
   expect(focusedItem()?.it===e.link,'door on '+t.name+' '+e.link.label);
   m+=b;N++
 }
 let landings=0;
 for(let t of spirals)for(let j=0;j<t.turns-1;j++){
   let r=t.inner+.934,x=t.x+sin(t.a)*r,z=t.z+cos(t.a)*r,y=t.y+.05+t.rise*(j+1),pt=nearStable(x,z,y,3);
   expect(pt&&dd(pt[0],pt[2],x,z)<.072&&abs(pt[1]-y)<.08,'stair landing '+t.rooms[j]);
   landings++
 }
 console.log("Outer curtain wall",N,"walks",round(m),"m total and",landings,"spiral landings")
}
{
 const before=document.querySelector;
 document.querySelector=()=>({style:{}});
 followingRaven={sec:0,angle:0,home:{...cam},cue:-1};
 let nearFly=new Map(),cell=(x,y,z)=>x*1048576+y*1024+z;
 function sampleBird(x,y,z,r,k,t){
  for(let i=floor((x-r)/4);i<=floor((x+r)/4);i++)
  for(let j=floor((y-r)/4);j<=floor((y+r)/4);j++)
  for(let l=floor((z-r)/4);l<=floor((z+r)/4);l++){
   let index=cell(i,j,l);
   if(!nearFly.has(index))nearFly.set(index,[]);
   nearFly.get(index).push({x,y,z,r,k,t})
  }
 }
 for(let i=0;i<859;i++){
  showBirdFlight(1/30);
  let [x,y,z]=followingRaven.body,t=followingRaven.sec;
  sampleBird(x,y,z,1.07,0,t);
  sampleBird(cam.x,cam.y,cam.z,.62,1,t);
  for(let j=1;j<5;j++)sampleBird(mix(x,cam.x,j/5),mix(y,cam.y,j/5),mix(z,cam.z,j/5),.54,2,t)
 }
 const clips=[];
 for(let o of scene){
  if(o.hi[1]<14||o.lo[2]>285||o.hi[0]<-32)continue;
  const f=o.f;
  for(let i=0;i<o.t;i+=3){
   let a=o.i[i]*7,b=o.i[i+1]*7,c=o.i[i+2]*7,H=max(f[a+1],f[b+1],f[c+1]);
   if(H<14)continue;
   let x=min(f[a],f[b],f[c]),X=max(f[a],f[b],f[c]),y=min(f[a+1],f[b+1],f[c+1]),z=min(f[a+2],f[b+2],f[c+2]),Z=max(f[a+2],f[b+2],f[c+2]);
   for(let l=floor(x/4);l<=floor(X/4);l++)
   for(let j=floor(y/4);j<=floor(H/4);j++)
   for(let k=floor(z/4);k<=floor(Z/4);k++){
    let q=nearFly.get(cell(l,j,k));if(!q)continue;
    for(let p of q){
     if(p.x+p.r<x||p.x-p.r>X||p.y+p.r<y||p.y-p.r>H||p.z+p.r<z||p.z-p.r>Z)continue;
     if(clips.length<10000)clips.push([p.t.toFixed(2),p.k,round(x),round(y),round(z),round(X),round(H),round(Z)])
    }
   }
  }
 }
 expect(!clips.length,"flight clipping "+JSON.stringify(clips.slice(0,2)));
 console.log("Raven flight",859,"positions",clips.length,"contacts",JSON.stringify(clips.slice(-2)));
 followingRaven=null;
 // Sample the moving camera, the path through the aisle, and every guest.
 const oldBody=document.body;document.body={dataset:{}};
 beginVows();
 let badAisle=0,blockedEye=0;
 for(let a of ceremony.guests.concat(ceremony.gerold)){
  expect(!obstructed(a.x,a.y,a.z,.215),'wedding guest at '+a.x+', '+a.z)
 }
 for(let i=0;i<1094;i++){
  showVows(1/30);
  if(![cam.x,cam.y,cam.z,cam.yaw,cam.pitch,cam.fov].every(Number.isFinite)||obstructed(cam.x,cam.y,cam.z,.068))blockedEye++;
  for(let o of ceremony.pair)if(obstructed(o.x,o.y,o.z,.215))badAisle++
 }
 expect(!badAisle&&!blockedEye,'procession '+badAisle+' eye '+blockedEye);
 console.log("Procession: 1094 camera positions, 2188 footsteps checked");
 ceremony=null;mode='walk';document.body=oldBody;
 document.querySelector=before;
}
 {
  for(let o of scene)airGrid(o);
  let anchor=sites[60];posAt(anchor.x,anchor.y,anchor.z,0,0,false,true);
  rideDream();
  let n=0,m=0,best=999,high=0,low=300;
  function overhead(x,z,y){
   let i=clamp(floor(x/8)+64,0,127),j=clamp(floor(z/8)+64,0,127);
   best=min(best,y-flightRoof[i+128*j]);high=max(high,player.y);low=min(low,player.y);m++
  }
  for(let i=0;i<3940;i++){
   advance(1/30);n++;overhead(cam.x,cam.z,cam.y);
   for(let r of [0,8,14])for(let j=0;j<16;j++)overhead(player.x+sin(j*PI/8)*r,player.z+cos(j*PI/8)*r,player.y-10.77)
  }
  keys.add('KeyC');keys.add('ShiftLeft');keys.add('KeyW');
  for(let j=0;j<2490;j++){
   if(j%150===0)player.yaw+=j%600===0?.794:1.293;
   advance(1/30);n++;overhead(cam.x,cam.z,cam.y);
   for(let i=0;i<10;i++)overhead(player.x+sin(i*TAU/10)*13.71,player.z+cos(i*TAU/10)*13.71,player.y-10.77)
  }
  keys.clear();
  expect(!dream.auto&&best>0&&high>101,'glider clearance '+best);
  console.log('Dragon flight',n,'positions',m,'roof checks, minimum margin',best.toFixed(2),'m, altitude range',round(low),round(high));closeDream(true)
 }
 {
  let checks=0,bad=0;
  for(let i=0;i<carpLength;i+=.119){
   paradePos=i;tickParade(0);
   for(let p of bearers){
    if(obstructed(p.x,p.y,p.z,.31))bad++;
    if(p.holding&&(obstructed(p.x,p.y+2.091,p.z,.81)||obstructed(p.x,p.y+2.772,p.z,.951)))bad++;
    checks++
   }
  }
  expect(!bad,'troupe clearance '+bad);
  console.log("Gilt Carp",round(carpLength),"m,",checks,"performer positions");
 }
 stop('full')
}
if(problems)throw Error(problems+' regression(s)');console.log('Passed');
