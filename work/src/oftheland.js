// Country roads meet the geometry of the seven gatehouses. A common sampling function
// keeps the grass, the paths in the chart and the walking surface in agreement.
const millFarm=[-302,64,15.67],vineFarm=[91,-269,18.6],foldFarm=[-173,-266,16.95],headFarm=[250,-167,9.46];
const farmLots=[[...millFarm,12,13],[...vineFarm,17,12],[...foldFarm,23,15],[...headFarm,10,10]];
const yeomen=[],vinePlots=[],pastures=[],farmRoutes=[],wheatBands=[];
function farmLanes(){
 for(let [i,n,w,...points] of [
  [0,'The Goldroad',8,[-295,113],[-313,104],[-364,111]],
  [0,'Mill track',5,[-294,111],[-302,87],[-302,72]],
  [1,'The Roseroad',7,[-294,-121],[-306,-147],[-354,-162]],
  [1,'Orchard road',5,[-284,-119],[-296,-86],[-303,-57],[-291,-25],[-294,21],[-302,51]],
  [2,'Old road',6,[-128,-250],[-122,-283],[-135,-320],[-130,-366]],
  [2,'The wool track',4,[-129,-246],[-139,-241],[-170,-246],[-173,-253]],
  [3,'The Kingsroad',9,[22,-262],[14,-292],[27,-307],[31,-332],[7,-361]],
  [3,'Turnleaf Lane',5,[22,-264],[44,-256],[68,-263],[91,-257]],
  [4,'Rosby Road',7,[231,-184],[236,-207],[220,-236],[206,-278],[219,-300],[236,-365]],
  [4,'Clifftop walk',4.8,[228,-183],[249,-181],[250,-173]],
  [-1,'The Cartway',5,[14,-292],[-21,-285],[-65,-289],[-99,-280],[-122,-283]],
  [-1,'The Stone Mile',6,[14,-292],[78,-295],[137,-293],[166,-283],[206,-278]],
  [-1,'Farm Road',5,[-122,-283],[-152,-300],[-195,-293],[-223,-270],[-246,-233],[-264,-184],[-306,-147]]
 ]){
  const way=i>=0?[gates[i].outer,...points]:points;
  farmRoutes.push({name:n,w,way})
 }
}
function farmLevel(x,z,y){
 if(x> -272&&x<227&&z> -218)return y;
 for(let [u,v,h,w,d] of farmLots)y=mix(y,h,1-smooth(0,13,max(abs(x-u)-w,abs(z-v)-d)));
 return y
}
function drawCountryPlan(data,raster){
 for(let [x,z,w,d,t] of [
  [-256,-229,60,42,.11],[-174,-327,77,50,.42],[-142,-265,20,35,.25],[-85,-314,53,42,.19],
  [-33,-267,62,21,.29],[71,-329,55,38,.44],[168,-312,56,37,.2],[164,-237,59,28,.13],
  [197,-254,23,31,.29],[5,-328,27,42,.15],[-294,-216,26,74,.459],[-319,-34,24,54,.67],
  [-311,13,25,38,.116],[-299,152,47,42,.22],[128,-265,45,47,.71],[53,-273,25,23,.72],
  [61,-233,35,21,.439],[-234,-183,26,31,.136],[-215,-233,28,57,.55],[-173,-266,44,30,1]
 ]){
  raster(rect(x,z,w,d),1.25,(i,a,b)=>{let t0=smooth(1,-1,max(a,b));data[i+3]=round(mix(255,t*255,t0))})
 }
 for(let {way,w} of farmRoutes)for(let j=1;j<way.length;j++){
  segment(way[j-1],way[j],L=>{
   raster(worldRect(0,0,L+.74*w,w),2,(i,a,b)=>{
    let m=smooth(1.46,-.76,max(a,b));data[i]=max(data[i],round(136*m));if(m>.3)data[i+3]=255
   })
  })
 }
}
function farmReserved(x,z){
 if(farmLots.some(([u,v,h,w,d])=>abs(x-u)<w+3&&abs(z-v)<d+4))return true;
 if(x>30&&x<156&&z< -227&&z> -298||x< -269&&z> -223||x> -206&&x< -130&&z< -219)return true;
 for(let {way,w} of farmRoutes)for(let j=1;j<way.length;j++)if(lineDist(x,z,way[j],way[j-1])<w*.5+3)return true;
 return false
}
function countryWork(){
 for(let o of yeomen){people.push(o);stationary.push(o);assignFace(o,people.length)}
 fixed(30814,()=>{
  for(let r of farmRoutes){
   walkRoute(r.name,r.way.map(([x,z])=>[clamp(x,-326,267),clamp(z,-328,205)]),r.w>6?4:2,['Baker','Farmhand','Weaver','Porter','Groom','Merchant','Miller','Scribe'])
  }
 })
}
function yeoman(x,y,z,a,role,name,say){
 const person=standing(x,y,z,a,role,name,say);
 yeomen.push(stationary.pop());return person
}
function outsideSites(){
 const spots=[
  [millFarm,31,'The Lion Mill','Beyond the Lion Gate, a tall windmill stands above the Goldroad. Bring your grain to its turning millstone.',0],
  [vineFarm,11,'Turnleaf Vineyard','Beyond the Dragon Gate, a dirt track leads east to a wine press and rows of trained vines.',0],
  [foldFarm,10.9,'The Old Fold','Follow the wool track beyond the Old Gate to a low stone pen. The shepherd needs help with his flock.',0],
  [headFarm,-33.15,'The White Beacon','Follow the cliff path from the Iron Gate. The light keeper has a stair up to the lantern.',180]
 ];
 for(let [[x,z],offset,name,desc,angle] of spots){
  site(name,x,z+offset,angle,desc,'field',null,['The Lion Mill','The White Beacon'].includes(name)?17:name==='The Old Fold'?0:8)
 }
}
function estateName(x,y,z){
 for(let [i,[u,v]] of farmLots.entries()){
  if(dd(x,z,u,v)<[34,29,31,37][i]**2)return ['The Lion Mill','Turnleaf Vineyard','The Old Fold','The White Beacon'][i]
 }
 if(x> -344&&x< -280&&z> -110&&z< -32)return 'The plum orchards';
 if(z< -241&&x> -3&&x<36)return 'The Kingsroad';
 return null
}
function fieldRail(A,B,open=false,tall=1.06){
 let [x,z]=A,[u,v]=B,d=hypot(u-x,v-z),n=ceil(d/2.72),last;
 for(let j=0;j<=n;j++){
  let X=mix(x,u,j/n),Z=mix(z,v,j/n),Y=land(X,Z),p=[X,Y,Z];
  tile(X,Z);
  box(X,Y-.26,Z,.179,tall+.39,.179,0x72412b,OAK);
  if(last){
   let J=last;
   if(!open)segment([J[0],J[2]],[X,Z],l=>solid(0,min(Y,J[1])-.216,0,l+.1,tall+.216+abs(J[1]-Y),.14));
   for(let h of [.421,tall-.11])beam(plus(p,[0,h,0]),plus(J,[0,h,0]),.106,0x976844,OAK)
  }
  last=p
 }
}
function fieldGrain(x,z,w,d){
 // Broad planted furrows with heads of grain rendered only near the camera.
 for(let j=0;j<w;j+=1.26){
  for(let k=0;k<d;k+=4.74){
   let X=x+j-w/2,Z=z+k-d/2,dx=X+1.22,dz=min(z+d/2,Z+4.762);
   tile(X,Z,1);
   let c=pick([0xb79a36,0xddb64c,0xedc36b,0xcd9538]),y=land(X,Z),Y=land(X,dz),lo=[X,y-.136,Z],hi=[X,Y-.136,dz],a=roll(.53,.78);
   for(let m=0;m<5;m++){
    let u=roll(.02,.91),v=roll(.11,.71),t=roll(.054,.127),U=X+u,V=mix(Z,dz,m/5),a1=land(U,V),r=[U,a1-.091,V];
    let l=[U+t,a1-.091,V+.18],b=[U+.094,a1+a*.94,V+.113];
    tri(r,l,b,c,FOLIAGE);tri(l,r,b,c,FOLIAGE);
    detail(2,()=>{
     for(let j=0;j<2;j++){
      let px=U+roll(-.11,.19),pz=V+roll(-.24,.34),top=a1+a*roll(.87,1.32),e=roll(.05,.23);
      let head=[px+e,top,pz+.02];
      tri([px,a1-.05,pz],[px+.047,a1-.05,pz+.026],head,0xc89027,FOLIAGE);
      rod(head,[px+e*1.38,top+.143,pz+.038],.053,0xe4b451,3,.019,FOLIAGE)
     }
    })
   }
   quad(lo,hi,[X+.25,Y+.426,dz],[X+.25,y+.446,Z],tint(c,.76),FOLIAGE)
  }
 }
}
function orchard(){
 for(let row=0;row<5;row++)for(let i=0;i<8;i++){
  let x=-327.3+row*5.29,z=-75+i*5.138,h=land(x,z);
  tile(x,z);at(x,h,z,roll(-.089,.19),()=>{
   let c=pick([0x607522,0x8b9030,0x477028,0x617332]);
   rod([0,-.57,0],[.18,2.69,.12],.258,0x523825,7,.094,OAK);roundSolid(0,-.65,0,.253,3);
   for(let k=0;k<5;k++){
    let a=k*2.459,r=roll(.73,1.4),u=sin(a)*r,v=cos(a)*r,y=roll(2.61,3.69);
    rod([.11,1.43,0],[u,y,v],.106,0x704528,5,.047);
    ball(u,y,v,1.103,1.014,1.091,tint(c,roll(.81,1.21)),6,4,FOLIAGE,.22);
    detail(2,()=>{
     for(let q=0;q<7;q++){
      let b=q*2.7;
      ball(u+.81*cos(b),y-.639,v+.81*sin(b),.087,.122,.086,q%2?0x8d2547:0xd45738,5,3)
     }
    })
   }
  })
 }
}
function country(){
 fixed(503749,()=>{
  orchard();
  for(let a of [[-299,152,43,32],[-85,-314,48,34],[164,-237,48,23],[-311,13,24,33],[-256,-229,48,32],[-174,-327,69,39],[-33,-267,48,19],[168,-312,48,31]])fieldGrain(...a);
  for(let i of [-1,1]){
   fieldRail([-302+i*6,80],[-302+i*6,96]);fieldRail([-142,-255+i*9.7],[-154,-255+i*9.7]);
   fieldRail([231+i*6,-206],[221+i*6,-233]);
   fieldRail([-290,-198+i*3.81],[-269,-198+i*3.81]);
   fieldRail([-323,-30+i*31],[-311,-30+i*31])
  }
  for(let r of farmRoutes)for(let j=1;j<r.way.length;j++){
   let [x,z]=r.way[j-1],a=r.way[j][0]-x,b=r.way[j][1]-z,s=hypot(a,b);
   for(let u=4;u<s;u+=roll(3.2,9.81)){
    let k=pick([1,-1])*(r.w*.5+roll(1.09,3.23)),X=x+(u*a+b*k)/s,Z=z+(u*b-a*k)/s,Y=land(X,Z);
    tile(X,Z);
    if(farmReserved(X,Z)&&r.way.some(([u,v])=>dd(X,Z,u,v)<15**2)||farmLots.some(([x,z,y,w,d])=>abs(X-x)<w+1&&abs(Z-z)<d+1))continue;
    if(odds(.37))cypress(X,Y,Z,roll(4.5,8.61),pick([0x4d6432,0x4f5631,0x3d582b]));
    else if(odds(.29))shrub(X,Y,Z,roll(.63,1.46),0x74812a);
    else detail(2,()=>grassClump(X,Y,Z,roll(1.09,2.5)))
   }
  }
  if(typeof millHouse==='function'){millHouse();beaconHouse()}
  if(typeof vineyard==='function')vineyard();
  if(typeof sheepPens==='function')sheepPens()
 })
}
