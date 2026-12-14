// The skyline rises again in each family of streets. Prominent corner houses
// are habitable to the top. The modest roofs around them preserve the hill profiles.
const cornerPlots=new Map([
 [169,6],[495,6],[166,5],[45,6],[435,6],[129,7],[125,5],[363,6],
 [835,5],[329,5],[671,5],[458,6],[256,6],[474,5],[486,6],[653,7],
 [274,6],[282,5],[141,5],[55,6],[561,7],[553,5],[146,6],[605,6],
 [775,5],[74,5],[40,6],[609,5],[179,6]
]);
function streetscape(){
 for(let o of homes){
  const {idx:i,x,z,floors:f}=o;
  let region=district(x,z),n=f;
  o.campanile=cornerPlots.has(i);
  const h=hash(i,927),rolls=noise(x/43,z/37);
  if(o.campanile)n=cornerPlots.get(i);
  else if(region==='Flea Bottom'&&o.w>2.53)n=3+floor(2.34*h);
  else if(region==='Visenya’s Hill'){
   if(o.y>22)n=max(2,3+floor(3*rolls-1+h*.88));
   else if(h<.68)n=min(4,2+floor(3*rolls))
  }else if(region==='Street of Silk')n=h<.78?3+floor(2.71*rolls):f;
  else if(region==='Street of the Sisters'||region==='The Kingsroad')n=2+floor(h*1.84+rolls*(z< -194?.357:2.1));
  else if(region==='Street of Steel'&&z<137)n=2+floor(1.9*h+rolls*1.99);
  else if(region==='River Row'&&x< -62)n=(x< -86&&x> -131||h<.43)?4:f;
  if(hypot(x,z)<46&&!o.campanile&&z<4)n=max(4,n);
  if(n!==f){
   let interval=clamp((o.ht-3.27)/(f-1),o.campanile?3.161:2.59,3.17);
   o.floors=n;o.ht=3.27+(n-1)*interval
  }
 }
}
// A balcony of carved screens at the roof of each corner plot.
function upperBelts(o,W,D){
 const Y=o.ht,fascia=o.terrace?Y+.012:Y-.218;
 const color=o.rich?cream:0xb48561,mat=o.rich?STONE:OAK,post=o.rich?0xd0a678:0x624531;
 box(0,fascia-.138,0,W+.47,.149,D+.47,color,mat,.83,48);
 box(0,fascia-.753,0,W+.231,.119,D+.231,color,mat,.92,48);
 for(let j=0;j<4;j++)at(0,fascia,0,j*PI*.5,()=>{
  let w=j%2?D:W,z=(j%2?W:D)/2;
  let n=ceil(w/.755);
  for(let i=0;i<=n;i++){
   let x=w*(i/n-.5);
   box(x,-.603,z+.079,.174,.491,.212,post,mat,.7,50);
   box(x,-.328,z+.16,.217,.17,.27,color,mat,.9,2)
  }
 })
}
const nearElevations=new Set();
function houseDetails(o){
 let m=model(()=>fixed(o.seed+74598,()=>at(o.x,o.y,o.z,o.a,()=>workshop(o))),2);
 if(!m.t)return;
 m.airChecked=true;m.upload();o.elevation=m;scene.push(m);nearElevations.add(o)
}
function streamElevations(x,y,z,dead){
 const r=[34,47,61,82][quality];
 for(let o of nearElevations){
  if(dd(x,z,o.x,o.z)>(r+15)**2||abs(o.y+5-y)>r+8){
   dead.add(o.elevation);o.elevation.dispose();o.elevation=null;nearElevations.delete(o)
  }
 }
 if(abs(x)>390||abs(z)>320||y< -8||y>112)return;
 for(let o of homes)if(!o.elevation&&(o.y+6-y)**2+dd(x,z,o.x,o.z)<=r*r)dressingQueue.push({key:(o.y+6-y)**2+dd(x,z,o.x,o.z),house:o})
}
function workshop(o){obliqueWindows(o,true);streetDetail(o);wallFoot(o)}
// Distant trim can take several frames to assemble after a fast trip.
// Prioritise what the visitor can touch. No navigation mesh, click target
// or light is ever deferred by this queue.
const dressingQueue=[];
function putDressing(ms){
 let limit=performance.now()+ms;
 while(dressingQueue.length){
  let j=dressingQueue.at(-1);
  if(j.key>13.6**2&&performance.now()>=limit)return;
  dressingQueue.pop();
  if(j.house){if(!j.house.elevation)houseDetails(j.house);continue}
  let t=j.place;
  if(t.model)continue;
  let q=model(()=>fixed(t.seed,()=>at(t.x,t.y,t.z,t.angle,()=>fineTree(t),t.r)),2);
  if(!q.t)continue;
  q.airChecked=true;q.upload();scene.push(q);t.model=q;foliageNow.add(t)
 }
}
