// The temperate side of the nursery faces north over the city.
// Striped linen is led over a creaking rack, pulled back at the lee end.
function looseAwning(x,y,z,w,length,a,colour,lift=.571,n=9){
 at(x,y,z,a,()=>{
  let p=(u,v)=>[u*w*.5,lift*(1-u*u)+.331*cos(TAU*v)-.124*sin(u*PI)+.054*sin(v*PI*4),length*(v-.5)];
  for(let i=0;i<n;i++){
   let a=mix(-1,1,i/n),b=mix(-1,1,(i+1)/n);
   let c=i%2===0?colour:0xffe6ba;
   for(let j=0;j<8;j++){
    let v=j/8,w=(j+1)/8;
    quad(p(a,v),p(a,w),p(b,w),p(b,v),tint(c,i%2?.93:1),LINEN,.38,.72)
   }
   for(let v of [0,1]){
    let m=p((a+b)*.5,v);
    let A=p(a,v),B=p(b,v);
    let q=[.009,(i===0||i===n-1)?-.746:-.459,(v-.5)*.262];
    quad(A,B,plus(B,q),plus(A,q),c,LINEN,.44,1);
    let u=plus(m,q);
    tri(plus(A,q),plus(B,q),plus(u,[0,-.174,.017]),c,LINEN);
    rod(plus(A,q),plus(B,q),.019,0xb97442,5)
   }
  }
  for(let s of [-1,1]){
   let p0=p(s,0),p1=p(s,1);
   rod(p0,p1,.059,0x78492d,6,.061,OAK);
   let a=p(-1,(s+1)/2),b=p(1,(s+1)/2);
   let v=t=>[mix(a[0],b[0],t),a[1]+sin(t*PI)*(lift-.087),a[2]];
   for(let k=0;k<8;k++)rod(v(k/8),v((k+1)/8),.051,brass,7,.051,GILT)
  }
 })
}
function corniceSill(x,y,z,d,colour){
 box(x,y,z,d,.268,.448,colour,FLAGS);
 box(x,y+.229,z,d+.167,.083,.584,arborBrass,GILT)
}
function lowTable(x,y,z,length,depth){
 for(let i of [-1,1]){
  let v=x+i*(length*.5-.187);
  for(let j of [-1,1]){
   lathe(v,y,z+j*(depth*.5-.141),[[0,.066],[.053,.084],[.127,.061],[.653,.039],[.789,.071],[.823,.074]],7,0x744325,OAK)
  }
  box(v,y+.193,z,.079,.107,depth-.159,castCopper,OAK)
 }
 box(x,y+.706,z,length-.181,.122,depth-.106,orangeWood,OAK);
 box(x,y+.809,z,length,.079,depth,0xbc8a53,OAK);
 solid(x,y,z,length,.874,depth)
}
function fruitBasket(x,y,z,size=1,c=AUBURN){
 at(x,y,z,0,()=>{
  lathe(0,.016,0,[[0,.214],[.037,.249],[.283,.339],[.291,.357],[.319,.367],[.345,.316],[.305,.296]],14,0xbf8d57,OAK);
  detail(2,()=>{
   for(let i=0;i<11;i++){
    let y=.053+.024*i;
    loop(0,y,0,.255+(y-.051)*.361,.012,0x795531,13)
   }
   for(let j=0;j<14;j++){
    let u=TAU*j/14;
    rod([.247*sin(u),.038,.247*cos(u)],[.349*sin(u),.34,.349*cos(u)],.016,0xc7935c,5,.013,OAK)
   }
  });
  for(let i=0;i<10;i++){
   let a=i*TAU/7;
   let r=i>6?.106:.212;
   ball(r*sin(a),i>6?.411:.311,r*cos(a),.102,.098,.102,tint(c,roll(.814,1.113)),7,5,PEEL)
  }
  for(let j=0;j<3;j++)curledLeaf([0,.492,0],j*TAU/3,.15,.247,.123,0x598125)
 },size)
}
function nursery(){
 let y=arborTop;
 tile(213,42);
 for(let [x,z,s,t] of [
  [202.137,39.195,1.24,LEMON],[206.874,38.674,1.341,AUBURN],[217.704,38.561,1.079,LEMON],[223.415,38.602,1.331,AUBURN],
  [203.164,46.092,1.026,AUBURN],[210.315,46.092,1.121,LEMON],[216.023,46.092,1.286,AUBURN],[220.224,46.092,.838,AUBURN]
 ]){
  let size=z>41?.95:1.17;
  ceramicTub(x,y,z,size,t===LEMON?deepTile:tealPatina);
  orangeTree(x,y+.829*size,z,s,t)
 }
 // A tiled ribbon of blue follows the route to the stair. The little fruits in each
 // border come from the same geometry as the enamel strikers on the lift.
 for(let d of [-1,1]){
  let z=43.014+d*1.418;
  carpet(212.066,y+.017,z,20.246,.134,deepTile);
  carpet(212.066,y+.018,z+d*.164,20.246,.057,arborBrass,GILT);
  for(let j=0;j<46;j++){
   let x=202.24+j*.428;
   at(x,y+.022,z,.25*PI,()=>carpet(0,0,0,.085,.085,j%2?sunBrass:ivory,j%2?GILT:FLAGS))
  }
 }
 for(let x of [206.49,212.523,218.443,223.361])fruitTile(x,y+.014,43.041,x===212.523?1.133:.698,arborBrass,7);
 // Shade and hanging blinds along the southern planters.
 for(let x of [208.933,214.03,219.148]){
  let z=44.594;
  looseAwning(x,y+4.782,z,4.481,5.068,PI/2,0xb34b28,.693,9)
 }
 for(let [j,x] of [206.403,211.461,216.568,221.697].entries()){
  for(let s of [-1,1]){
   let z=44.594+2.243*s;
   let xx=j===0?x+2.037:x;
   if(s===-1&&j===0)continue;
   // Rear struts stop at the north edge of the aisle, leaving space to pass beneath them.
   if(s>0){
    lathe(xx,y,z,[[0,.139],[.178,.225],[.329,.122],[.513,.088],[4.61,.071],[4.81,.156],[5.14,.063],[5.416,.116],[5.571,.041]],9,orangeWood,OAK);
    solid(xx,y,z,.201,4.739,.201);
    for(let h of [.4,3.618,4.816,5.36])drum(xx,y+h,z,.147,.066,8,arborBrass,GILT);
    if(j>0)lamp(xx,y+1.96,z-.181,.741,true);
    beam([x,y+4.966,z],[x,y+4.966,z-4.631],.144,0x6d3d26,OAK);
    beam([xx,y+3.109,z],[x,y+4.963,z-1.843],.142,0x774027,OAK)
   }
  }
  if(j>0)jasminStrand([x-5.007,y+4.758,42.34],[x,y+4.743,42.34],.564,0x558138,.755)
 }
 // A pool with a narrow overflow, where the gardeners harden grafted stock.
 const X=212.456,Z=38.914;
 box(X,y+.013,Z,6.274,.438,3.389,peachPlaster,FLAGS);
 box(X,y+.382,Z,6.426,.172,3.548,marbleVein,FLAGS);
 solid(X,y,Z,6.438,.599,3.582);
 for(let s of [-1,1]){
  box(X+3.058*s,y+.537,Z,.349,.152,3.568,ivory,FLAGS);
  box(X,y+.544,Z+s*1.633,5.984,.137,.296,ivory,FLAGS);
  box(X,y+.231,Z+1.698*s,5.826,.159,.087,deepTile,FLAGS);
  for(let i=-6;i<=6;i++){
   let x=X+i*.413;
   let pt=(u,v)=>[x+.154*u,y+.311+v*.116,Z+s*1.75];
   quad(pt(-1,0),pt(0,1),pt(1,0),pt(0,-1),i%2?cream:canalBlue,FLAGS)
  }
 }
 carpet(X,y+.631,Z,5.857,3.122,0x24857a,POOL);
 for(let k of [-1,1]){
  let a=X+k*2.108;
  lathe(a,y+.556,Z,[[0,.456],[.156,.491],[.263,.227],[.579,.14],[.736,.232],[.881,.631],[.949,.653],[1.033,.607]],12,ivory,FLAGS);
  drum(a,y+1.577,Z,.583,.021,18,0x328f81,POOL);
  drum(a,y+.747,Z,.325,.071,11,arborBrass,GILT);
  for(let i=0;i<6;i++){
   let q=i*PI/3;
   let u=t=>[a+(.573+.46*t)*cos(q),y+1.585-.965*t*t,Z+(.573+.46*t)*sin(q)];
   for(let j=0;j<4;j++)rod(u(j/4),u((j+1)/4),.019,0x83d3d1,5,.021,56)
  }
 }
 // Rows of seedlings, grafting supplies and the last pruning bench.
 for(let [x,z,d] of [[203.94,37.257,3.176],[219.891,37.159,4.281]]){
  lowTable(x,y,z,d,1.034);
  for(let i=0;i<7;i++){
   let r=x+(i-3)*.369;
   pot(r,y+.898,z-.104,.631,true);
   if(i%2===0)pot(r+.073,y+.898,z+.234,.431,true)
  }
 }
 at(201.193,y,42.565,PI/2,()=>{
  lowTable(0,0,0,3.934,1.121);
  fruitBasket(-1.311,.89,.11,.926,LEMON);
  fruitBasket(.937,.89,-.064,1.117);
  for(let j=0;j<9;j++){
   let x=roll(-.884,.634),z=roll(-.349,.447);
   if(j%4===0)ball(x,.984,z,.083,.079,.081,j%3?0xd9a326:AUBURN,8,5,PEEL);
   else curledLeaf([x,.904,z],j,.029,.316,.161,0x637325,.096)
  }
  for(let i=-2;i<=2;i++)rod([-.55,.921,i*.044-.134],[.189+.083*cos(i),.923,.011+i*.033],.018,0x936744,6,.011,OAK);
  exhibit(-.341,1.057,.37,'Propagation by theft','“Lady M. asked where the lemon trees came from. I told her from the south. They came as six cuttings hidden in a horse’s tail. One took. The fruit can still make her mouth pucker from three paces.”','graft')
 });
 // Citrus lanterns signal each corner of the terrace.
 for(let x of [200.693,207.552,216.412,225.102]){
  let z=36.65;lamp(x,y+1.174,z,1.417,true);
  box(x,y,z,.576,1.239,.576,marbleVein,FLAGS)
 }
}
function pergolaBridge(){
 let y=arborTop,x=206.49;
 tile(206,55);
 // Deep blue tile on the thresholds and a central rill of green glass.
 for(let k of [-1,1]){
  carpet(x+k*1.198,y+.029,56.834,.079,19.411,arborBrass,GILT);
  carpet(x+k*.343,y+.029,56.832,.046,19.364,deepTile,FLAGS);
  for(let j=0;j<65;j++){
   let z=47.367+j*.296;
   let v=(a,b)=>[x+k*a,y+.023,z+b];
   quad(v(.013,-.18),v(.013,.112),v(.299,.239),v(.299,-.048),j%4?tealPatina:canalBlue,FLAGS)
  }
 }
 // Raise only two sections of the canopy, revealing the western skyline at the middle.
 for(let q of [0,1]){
  let z0=47.625+q*11.764,w=7.148;
  for(let j=0;j<=2;j++){
   let z=z0+j*w/2;
   for(let s of [-1,1]){
    let X=x+1.939*s;
    lathe(X,y,z,[[0,.181],[.186,.183],[.301,.11],[.39,.097],[2.692,.09],[2.783,.183],[2.942,.174],[3.268,.238]],8,tealPatina,FLAGS);
    solid(X,y,z,.233,3.329,.249);
    for(let u of [.327,1.112,2.671])drum(X,y+u,z,.134,.064,8,brass,GILT);
    if(j===1)lamp(X-s*.164,y+2.455,z,.716,true)
   }
   porchArch(x,y,z,3.574,4.413,0,tealPatina,cream,.177,.266);
   at(x,y+4.581,z,q?0:PI,()=>leafMark(0,0,.152,.669));
   if(j<2)for(let s of [-1,1]){
    let X=x+1.906*s;
    beam([X,y+3.295,z],[X,y+3.295,z+w/2],.117,deepTile,FLAGS);
    jasminStrand([X,y+3.254,z],[X,y+3.254,z+w/2],.667,0x406729,1.2,0xffdda7);
    if(s===-1||q===0){
     for(let i=0;i<3;i++){
      let v=z+(i+.54)*w/6;
      pot(X,y+.013,v,1.046,true);
      leafTuft([X,y+.902,v],0x4b791f,13,1.17);
      if(i===1)rod([X,y+.474,v],[X,y+2.339,v],.033,0x54712d,5,.02,OAK)
     }
    }
   }
  }
  for(let i=0;i<=14;i++){
   let z=z0+w*i/14;
   for(let k=0;k<8;k++){
    let pt=j=>{
     let a=PI*j/8;
     return [x+2.047*cos(a),y+2.331+2.183*sin(a),z]
    };
    let a=pt(k),b=pt(k+1);
    rod(a,b,.047,0x6d532e,6,.041,OAK);
    if(i%3===0&&k%2){
     let v=plus(a,[0,.014,.048]);
     jasminStrand(v,plus(v,[0,.01,1.464]),.246,0x466c24,.82)
    }else if(k<6)leafTuft(plus(a,[0,.094,0]),i%3===0?0x637e2e:0x447332,7,1.281)
   }
  }
 }
 fruitTile(x,y+.061,57.064,1.076,arborBrass,7)
}
