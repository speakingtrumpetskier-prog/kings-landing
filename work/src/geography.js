// The three hilltops anchor the city. X is east, -Z is north.
const KEEP=44, UPPER=52, SEPT=34, PIT=29, REGION=360;
const wallPlan=[[-258,174],[-270,72],[-275,-44],[-243,-145],[-166,-205],[-56,-228],[66,-231],[164,-200],[229,-134],[247,-50],[252,29],[255,152],[184,163],[102,185],[15,190],[-135,190]];
const gates=[
 {w:0,k:.63,name:'Lion Gate'}, {w:2,k:.62,name:'Gate of the Gods'}, {w:4,k:.42,name:'Old Gate'}, {w:5,k:.65,name:'Dragon Gate'},
 {w:7,k:.61,name:'Iron Gate'}, {w:14,k:.2,name:'River Gate'}, {w:15,k:.58,name:'King’s Gate'}
];
for(let g of gates){
 let [a,b]=wallPlan[g.w],[c,d]=wallPlan[(g.w+1)%wallPlan.length];
 g.x=mix(a,c,g.k);g.z=mix(b,d,g.k);g.a=atan2(b-d,c-a)
}
const squares=[
 [-15,156,24,3,'Fishmonger’s Square'],[-10,0,22,10,'The Great Square'],[-164,-31,35,SEPT,'The Great Sept of Baelor'],[33,-137,40,PIT,'The Dragonpit'],
 [83,-48,15,11,'Flea Bottom'],[-132,118,17,8.5,'Cobbler’s Square'],[-172,-144,13,12,'The Old Market'],
 [-75,-79,17,15,'The Alchemists’ Guild'],[102,91,16,42.8,'King’s Way'],[-81,84,16,13,'Street of Steel'],
 [141,-118,16,12,'Street of Silk'],[4,67,15,13,'The Hook'],[-218,72,13,10,'The Goldroad'],[162,-19,14,27,'Rosby Square']
];
const civic=[],streets=[],paths=[],blocks=[],homes=[],sites=[],people=[],stationary=[],treasures=[],doors=[],sights=[],restricted=[],moored=[];
const signPosts=[],gardens=[],citySpots=[];
const site=(name,x,z,yaw=0,desc='',kind='place',y=null,pitch=0)=>{const s={name,x,z,yaw:yaw*DEG,desc,kind,y,pitch:pitch*DEG};sites.push(s);return s};
function inCity(x,z){
 let hit=false;
 for(let i=0,j=wallPlan.length-1;i<wallPlan.length;j=i++){
  let a=wallPlan[i],b=wallPlan[j];if((a[1]>z)!=(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])hit=!hit
 }return hit
}
function rawLand(x,z){
 let edge=min(216-z,275-x,318-x*.39-z);
 if(edge< -35)return -7;
 let h=6.1+2.9*noise(x*.026+7,z*.024)+1.6*sin(x*.028)*cos(z*.026);
 h+=24*smooth(154,30,hypot(x+164,z+31))+21*smooth(144,35,hypot(x-33,z+137));
 h=mix(h,1.6,smooth(123,187,z));
 const kx=max(115-x,0,x-260),kz=max(25-z,0,z-155),r=hypot(kx,kz);
 let width=mix(145,43,smooth(142,186,z));
 h=mix(h,KEEP,smooth(width,0,r));
 if(z< -215||x< -258)h+=smooth(0,122,max(-215-z,-258-x))*(9+17*noise(.017*x,.019*z));
 for(let a of squares){
  let dx=abs(x-a[0]),dz=abs(z-a[1]),rad=a[2];
  if(dx>rad+34||dz>rad+34)continue;
  h=mix(h,a[3],smooth(rad+(rad>=32?32:rad>=21?24:17),rad,hypot(dx,dz)))
 }
 if(z>182&&x<91)h=mix(h,1.6,smooth(182,191,z));
 if(x>84&&z>157)h=mix(1.55,h,1-smooth(157,214,z));
 if(edge<14)h=mix(-5.5,h,smooth(-6,8,edge));
 return h
}
let terrainField;
function sculpt(){
 const N=361,count=N*N,locked=new Uint8Array(count),a=new Float32Array(count);
 let points=[...squares,[58,108,3,29],[49,48,5,27],[105,0,7,32],[53,-16,4,18],[-90,-17,5,18],[-19,109,5,6],[43,152,3,14],[83,169,3,16],[-12,-71,4,18],[30,137,4,11]];
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  let x=i*2-360,z=j*2-360,k=j*N+i;
  a[k]=farmLevel(x,z,rawLand(x,z));
  if(z>=192||x< -283||z< -259||x>=265||x<92&&z>184||x>=117&&z>=26&&z<=154){locked[k]=1;continue}
  for(let p of points){
   let r=p[2]-(p[2]>30?1:2);
   if(dd(x,z,p[0],p[1])<=r*r){locked[k]=1;a[k]=p[3];break}
  }
 }
 // Relax the ground between fixed terraces and retain a clear saddle between each hill.
 for(let it=0;it<318;it++){
  for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){
   let k=i+j*N;if(locked[k])continue;
   let v=.25*(a[k-1]+a[k+1]+a[k-N]+a[k+N]);
   a[k]+=1.69*(v-a[k])
  }
 }
 for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++)a[j*N+i]=farmLevel(i*2-360,j*2-360,a[j*N+i]);
 terrainField=a
}
function land(x,z){
 if(!terrainField||x<=-360||z<=-360||x>=360||z>=360)return rawLand(x,z);
 let u=(x+360)*.5,v=(z+360)*.5,i=floor(u),j=floor(v),k=j*361+i,t=terrainField;
 u-=i;v-=j;
 return u<v?t[k]+v*(t[k+361]-t[k])+u*(t[k+362]-t[k+361]):t[k]+u*(t[k+1]-t[k])+v*(t[k+362]-t[k+1])
}
function district(x,z,y=land(x,z)){
 if((z< -150||x< -257)&&!inCity(x,z)){let field=estateName(x,y,z);if(field)return field}
 if(x>=116&&z>24&&z<157&&x<259){
  if(y<43)return 'The Black Cells';
  if(x>=179&&x<242&&z>75&&z<109)return 'The Great Hall';
  if(x>=165&&x<196&&z<72)return 'Tower of the Hand';
  if(x>=196&&z<74)return 'The Godswood';
  if(x<155&&z<77)return 'Small Council Chamber';
  if(x<159&&z>109)return 'Maegor’s Holdfast';
  if(x>=164&&z>112)return x<206?'The River Walk':'The Royal Gardens';
  return x<150?'The Red Keep':x<166?'The Serpentine Steps':'The Inner Bailey'
 }
 if(z>189&&x<103)return 'Blackwater Quays';
 if(z>191||x>256)return 'Blackwater Bay';
 if(x< -147&&z>168&&!inCity(x,z))return 'The Tourney Grounds';
 if(!inCity(x,z))return 'The Crownlands';
 if(dd(x,z,-164,-31)<37*37)return 'Great Sept of Baelor';
 if(dd(x,z,33,-137)<44*44)return 'The Dragonpit';
 if(dd(x,z,-15,156)<33**2)return 'Fishmonger’s Square';
 if(dd(x,z,-132,118)<21**2)return 'Cobbler’s Square';
 if(dd(x,z,-10,0)<29**2)return 'The Great Square';
 if(dd(x,z,-75,-79)<21**2)return 'Alchemists’ Guild';
 if(z>149)return 'River Row';
 if(x>70&&z>10)return 'Aegon’s High Hill';
 if(x>36&&x<132&&z< -12&&z> -101)return 'Flea Bottom';
 if(x>99&&z< -81)return 'Street of Silk';
 if(z< -158)return 'The Kingsroad';
 if(x< -110&&z<67)return 'Visenya’s Hill';
 if(z>45&&x< -49&&x> -175)return 'Street of Steel';
 if(z< -65&&x> -67)return 'Rhaenys’s Hill';
 if(z< -11&&x<0)return 'Street of the Sisters';
 if(z>28&&x>2)return 'The Hook';
 if(x< -178)return 'Lion’s Ward';
 return 'Muddy Way'
}
function lineDist(x,z,a,b){
 let dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1));
 return hypot(x-(a[0]+dx*t),z-(a[1]+dz*t))
}
// Broad-phase collision and reservation indexes. The narrow phase works in the frame of each object.
class Grid{
 constructor(sz){this.sz=sz;this.data=new Map()}
 add(ob,r=ob.r){
  const n=this.sz;for(let i=floor((ob.x-r)/n);i<=floor((ob.x+r)/n);i++)for(let j=floor((ob.z-r)/n);j<=floor((ob.z+r)/n);j++){
   let k=i*32768+j,a=this.data.get(k);
   if(!a)this.data.set(k,a=[]);a.push(ob)
  }
  return ob
 }
 at(x,z){return this.data.get(floor(x/this.sz)*32768+floor(z/this.sz))||[]}
}
const solidGrid=new Grid(6),floorGrid=new Grid(6),roomGrid=new Grid(10),zoning=new Grid(16);
function rect(x,z,w,d,a=0){return {x,z,w:w/2,d:d/2,a,c:cos(a),s:sin(a),r:hypot(w,d)*.5}}
function inside(o,x,z,p=0){const dx=x-o.x,dz=z-o.z;return abs(dx*o.c-dz*o.s)<=o.w+p&&abs(dx*o.s+dz*o.c)<=o.d+p}
function overlap(a,b,gap=0){
 const dx=b.x-a.x,dz=b.z-a.z;
 if(dx*dx+dz*dz>(a.r+b.r+gap*2)**2)return false;
 const c=abs(a.c*b.c+a.s*b.s),s=abs(a.c*b.s-b.c*a.s);
 return abs(dx*a.c-dz*a.s)<a.w+c*b.w+s*b.d+gap&&abs(dx*a.s+dz*a.c)<a.d+s*b.w+c*b.d+gap&&abs(dx*b.c-dz*b.s)<b.w+c*a.w+s*a.d+gap&&abs(dx*b.s+dz*b.c)<b.d+s*a.w+c*a.d+gap
}
function reserve(ob,kind){ob.kind=kind;zoning.add(ob,ob.r+13);return ob}
function free(ob,pad=0){return !zoning.at(ob.x,ob.z).some(o=>overlap(ob,o,pad))}
function worldRect(x,z,w,d,a=0){let p=point(x,0,z);return rect(p[0],p[2],w*scale,d*scale,ang+a)}
function solid(x,y,z,w,h,d,a=0){
 if(furnishingOnly)return {};
 let o=worldRect(x,z,w,d,a);o.y=oy+y*scale;o.top=o.y+h*scale;solidGrid.add(o,o.r+.6);blocks.push(o);return o
}
function roundSolid(x,y,z,r,h){let o=solid(x,y,z,r*2,h,r*2);o.circle=true;return o}
function wall(x,y,z,w,h,d,col=WHITE,m=STONE,ao=.7,omit=0){box(x,y,z,w,h,d,col,m,ao,omit);solid(x,y,z,w,h,d)}
function walkPlane(x,y,z,w,d,dh=0,axis=0,mask=false){
 let o=worldRect(x,z,w,d);o.y=oy+y*scale;o.dh=dh*scale;o.axis=axis;o.mask=mask;o.deep=layingVaults;floorGrid.add(o,o.r+.75);return o
}
function floorAt(x,z,from=1e4){
 if(from< -1&&inLair(x,from,z))return lairDepth;
 if(x>=65.98&&x<=106.02&&z<=-38&&z>=-110.014&&from>0){
  let b=atBasin(x,-z,from);
  if(b!==undefined)return b
 }
 if(x>109&&z>20&&z<161){
  let t=soleTower(x,z);
  if(t&&from>=t.y-.85)return windingFloor(t,x,z,from)
 }
 let h=land(x,z),cut=false,best=-1e6;
 for(let o of floorGrid.at(x,z)){
  if(o.raisedYard&&from>260||o.deep&&from>40||o.tenement&&from>260||o.roundWalk&&dd(x,z,o.x,o.z)>o.roundWalk**2)continue;
  if(!inside(o,x,z,.015))continue;
  let u=o.axis?((x-o.x)*o.c-(z-o.z)*o.s)/o.w:((x-o.x)*o.s+(z-o.z)*o.c)/o.d;
  let t=o.roadRise?h+o.roadRise:o.y+o.dh*clamp(.5+u*.5);
  if(o.mask)cut=true;
  if(t<=from+.52)best=max(best,t)
 }
 return cut&&best> -1e5?best:max(h,best)
}
function obstructed(x,y,z,r=.29){
 for(let o of solidGrid.at(x,z)){
  if(o.top<=y+.29||o.y>y+1.73)continue;
  let dx=x-o.x,dz=z-o.z;
  if(o.circle?dx*dx+dz*dz<(o.w+r)**2:inside(o,x,z,r))return true
 }
 return false
}
function slide(x,y,z,r=.29){
 for(let pass=0;pass<3;pass++){
  let hit=false;
  for(let o of solidGrid.at(x,z)){
   if(o.top<=y+.29||o.y>y+1.73)continue;
   let dx=x-o.x,dz=z-o.z,s=o.s,c=o.c;
   if(o.circle){let L=hypot(dx,dz);if(L<o.w+r&&L>0){x=o.x+dx*(o.w+r+.001)/L;z=o.z+dz*(o.w+r+.001)/L;hit=true}continue}
   let u=dx*c-dz*s,v=dz*c+dx*s,du=o.w+r-abs(u),dv=o.d+r-abs(v);
   if(du<=0||dv<=0)continue;
   hit=true;
   if(du<dv){let step=(u<0?-1:1)*(du+.0001);x+=c*step;z-=s*step}
   else{let step=(v<0?-1:1)*(dv+.0001);x+=s*step;z+=c*step}
  }
  if(!hit)break
 }
 return [x,z]
}
function floorslab(x,y,z,w,d,col=WHITE,m=FLAGS,depth=.26,mask=false){
 box(x,y-depth,z,w,depth,d,col,m,1,0);let o=walkPlane(x,y,z,w,d,0,0,mask);o.tread=m;return o
}
function steps(x,y,z,w,len,rise,n,col=WHITE,m=FLAGS,rail=false,mask=false){
 // Ascends towards local -Z.
 const d=len/n,h=rise/n;
 for(let i=0;i<n;i++){
  let t=z+len/2-d*(i+.5);
  box(x,y-.18,t,w,h*(i+1)+.18,d+.01,col,m,.75,46);
  if(rail)box(x,y+h*(i+1)-.078,t+d*.5,w+.05,.08,.12,ivory,STONE)
 }
 walkPlane(x,y+rise-h*.2,z,w,len,-rise+h*.6,0,mask).tread=m;
 if(rail)eachSide(s=>{
  let X=x+s*(w/2+.09);
  for(let i=0;i<=n;i+=3){let t=z+len*.5-i*d;box(X,y+h*i-.2,t,.29,1.23,.29,col,m);solid(X,y+i*h-.35,t,.39,1.37,d*3)}
  rod([X,y+1,z+len/2],[X,y+rise+1,z-len/2],.14,brass,8,.14,GILT)
 })
}
function road(name,width,...path){
 const r={name,width,path};paths.push(r);
 for(let i=1;i<path.length;i++){
  let a=path[i-1],b=path[i],dx=b[0]-a[0],dz=b[1]-a[1],len=hypot(dx,dz),t=atan2(-dz,dx);
  let ob=rect((a[0]+b[0])*.5,(a[1]+b[1])*.5,len+width*.8,width,t);
  Object.assign(ob,{start:a,end:b,len,width,name});streets.push(ob);reserve(ob,'road')
 }
}
function layout(){
 sculpt();
 for(let i=0;i<wallPlan.length;i++){
  let a=wallPlan[i],b=wallPlan[(i+1)%wallPlan.length];
  segment(a,b,w=>reserve(worldRect(0,0,w+9,14),'wall'))
 }
 for(let [x,z,r] of squares)reserve(rect(x,z,r*1.84,r*1.84),'plaza');
 reserve(rect(191,85,157,161),'keep');
 const gate=i=>[gates[i].x,gates[i].z],C=[-10,0],F=[-15,156],A=[102,91],S=[-164,-31],D=[33,-137],B=[83,-48],L=[-132,118],G=[-75,-79],K=[4,67],Y=[-81,84],P=[141,-118],V=[162,-19],W=[-218,72],U=[-172,-144];
 road('Muddy Way',11,gate(5),F,[-22,116],K,[-5,38],C);
 road('King’s Way',12,C,[27,24],[53,55],A,[123,92]);
 road('The Hook',8,F,[30,140],[63,112],A);
 road('Street of Steel',9,F,[-53,123],Y,[-131,48],[-145,13],S);
 road('Street of the Sisters',11,S,[-116,-57],G,[-18,-107],D);
 road('The Kingsroad',10,C,[4,-48],[1,-88],[4,-132],[25,-190],gate(3));
 road('River Row',7,gate(6),[-157,155],[-81,166],F,[51,161],[94,140]);
 road('Gods’ Way',9,gate(1),[-206,-97],[-176,-89],[-125,-81],G,[-41,-29],C);
 road('Lion’s Way',8,gate(0),[-251.4,108.12],W,[-177,44],S);
 road('The Pipers',7,S,[-93,-5],[-62,-12],C);
 road('The Copper Row',8,Y,[-60,45],[-42,16],C);
 road('The Goldroad',6,W,[-185,98],L,[-102,119],[-53,123],[-22,116]);
 road('Salt Lane',6,gate(6),[-187,143],L,[-104,95],Y);
 road('Street of Flour',6,gate(2),[-109,-162],[-103,-117],G);
 road('Street of Silk',8,gate(4),P,[89,-101],[56,-96],[4,-132]);
 road('Rosby Road',7,gate(4),[184,-104],[165,-56],V,[105,-18],[66,8],[27,24]);
 road('The Stony Way',6,D,[56,-96],B,[64,-16],[27,24]);
 road('Pigrun Alley',4.4,[4,-48],[39,-56],B,[105,-18],[111,8]);
 road('The Street of Seeds',6,U,[-109,-162],[-50,-171],[25,-190],[80,-184],[139,-169],gate(4));
 road('The Horse Fair',7,gate(1),U,[-163,-99],[-176,-89],S);
 road('The Sickle',5,[-206,-97],[-226,-39],[-206,9],[-177,44],[-131,48],[-60,45],[-5,38],[27,24]);
 road('Seven Bells',5,gate(0),[-219,33],[-206,9],[-213,-14],S);
 road('The Iron Steps',5,[-50,-171],[-48,-129],[-18,-107],[1,-88],[43,-77],[56,-96]);
 road('Street of Looms',6,[139,-169],[113,-137],P,[127,-76],[165,-56],[221,-52]);
 road('The Rag Market',4,B,[112,-55],[127,-76],[89,-101],[69,-74],[39,-56],[29,-19],C);
 road('Ropemakers’ Lane',5,V,[206,-28],[221,-52],[209,-96],[184,-104]);
 road('Fisher’s Cut',5,K,[39,91],[63,112],[83,159]);
 road('Crown Steps',4.5,[64,-16],[88,11],[84,44],A);
 road('The Shambles',4.6,[-15,156],[12,112],[39,91],[53,55],[84,44]);
 road('Bread Street',5,[-157,155],L,[-131,48],[-93,-5],[-116,-57],[-103,-117],[-48,-129],[4,-132]);
 road('The Wind Wynd',5,[-206,-97],[-184,-65],S,[-125,-81],[-126,-131],U);
 road('Millers’ Row',4.4,W,[-245,94],[-217,147],[-187,143],[-185,98],[-177,44]);
 road('Street of Silver',4.5,[-81,166],[-102,119],Y,[-39,84],K,[53,55]);
 road('The Long Stitch',4.3,[-145,13],[-96,24],[-60,45],[-39,84],[-53,123]);
 road('Rook Lane',4.5,[-93,-5],[-74,-42],G,[-38,-72],[4,-48],C);
 road('Birdsong',4.5,[-173,-183],U,[-216,-137],gate(1));
 road('Tangletown',3.7,[43,-77],[69,-74],[96,-68],[112,-55],[137,-37],[127,-9],[105,-18],[84,44]);
 road('The Tanneries',3.8,[39,-56],[64,-16],[29,-19],[4,-48],[-41,-29],[-74,-42],[-116,-57]);
 road('Willow Stairs',4.8,[80,-184],[89,-152],[89,-101],[127,-76],[137,-37],V);
 // Open stretches beyond each arch.
 for(let g of gates){
  g.outer=[g.x-sin(g.a)*13,g.z-cos(g.a)*13];g.inner=[g.x+sin(g.a)*12,g.z+cos(g.a)*12]
 }
 farmLanes();
}
function zoningMap(){
 const n=1536,k=n/720;
 const data=new Uint8Array(n*n*4);
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  let x=(i+.5)/k-360,z=(j+.5)/k-360,key=(j*n+i)*4;
  data[key]=inCity(x,z)?(x>117&&z>25&&z<154?82:97):z>184&&z<216&&x<98&&x> -241?168:13;
  data[key+2]=255;data[key+3]=255
 }
 function raster(o,pad,f){
  for(let j=max(0,floor((o.z+360-o.r-pad)*k));j<=min(n-1,ceil((o.z+360+o.r+pad)*k));j++){
   let z=(j+.5)/k-360-o.z;
   for(let i=max(0,floor((o.x+360-o.r-pad)*k));i<=min(n-1,ceil((o.x+360+o.r+pad)*k));i++){
    let x=(i+.5)/k-360-o.x;let dx=abs(x*o.c-z*o.s)-o.w,dz=abs(x*o.s+z*o.c)-o.d;
    if(max(dx,dz)<=pad)f((j*n+i)*4,dx,dz,x,z)
   }
  }
 }
 for(let r of [...streets,...gates.map(g=>rect(g.x,g.z,8,61,g.a))])raster(r,2,(i,a,b)=>{let t=smooth(1.2,-1.2,max(a,b));data[i]=max(data[i],round(t*250))});
 for(let [x,z,r] of squares)raster(rect(x,z,r*2,r*2),2,(i,a,b,x,z)=>{data[i]=max(data[i],round(245*smooth(r+2,r-2,hypot(x,z))))});
 for(let o of [...homes,...restricted])raster(o,3.4,(i,a,b)=>{
  let d=max(a,b);if(d< -0.06)data[i+1]=255;
  data[i+2]=min(data[i+2],round(255*smooth(-.15,2.75,d)))
 });
 drawCountryPlan(data,raster);lanePlan(n,raster,data);updatePlan(data,n)
}
function terrain(){
 const stride=2,extent=360;
 for(let i=-extent;i<extent;i+=stride)for(let j=-extent;j<extent;j+=stride){
  if(i>284||j>224||trenchCell(i,j))continue;
  let h=land(i,j),b=land(i+stride,j),c=land(i+stride,j+stride),d=land(i,j+stride);
  if(max(h,b,c,d)< -1)continue;
  tile(i,j);let shade=WHITE;
  const p=[i,h,j],q=[i+stride,b,j],r=[i+stride,c,j+stride],s=[i,d,j+stride];
  let m=max(h,b,c,d)-min(h,b,c,d)>3?ROCK:GROUND;
  if(m===ROCK)shade=0x90745c;
  tri(p,s,r,shade,m);tri(p,r,q,shade,m)
 }
 bayLattice();
 buildHorizon()
}
