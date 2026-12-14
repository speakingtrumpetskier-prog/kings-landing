// An open-sided pavilion for catching and playing the rain from the painted roof.
// The two long troughs are interrupted where the vine bridge emerges.
const sprayGlass=56,blueLapis=0x254358,cutJade=0x39736d;
const waterJars=[],rainRibs=[197.438,202.713,208.871,214.812,220.61,226.448];
let conduitTime=-50;
function fluteColumn(x,y,z,s){
 at(x,y,z,0,()=>{
  lathe(0,0,0,[[0,.339],[.163,.388],[.275,.311],[.408,.218],[.55,.194],[3.982,.162],[4.126,.217],[4.267,.279],[4.453,.432],[4.59,.433]],12,blueLapis,FLAGS);
  solid(0,0,0,.486,4.517,.476);
  for(let j=0;j<9;j++){
   let a=j*TAU/9,l=cos(a),r=sin(a);
   rod([.183*l,.56,.183*r],[.147*l,4.11,.147*r],.033,cutJade,5,.039,FLAGS);
   let p=(t,h,m=0)=>[t*cos(a+m),h,t*sin(a+m)];
   tri(p(.418,4.47),p(.309,4.12,.29),p(.301,4.123,-.29),s?cream:arborBrass,GILT)
  }
  for(let [v,r] of [[.14,.392],[.419,.248],[.559,.223],[3.914,.232],[4.143,.26],[4.441,.431]])drum(0,v,0,r,.049,12,arborBrass,GILT);
  box(0,4.464,0,.912,.213,.911,0xf7cb8c,FLAGS)
 })
}
function rainVault(){
 let H=arborTop;
 tile(211,71);
 for(let [j,x] of rainRibs.entries()){
  for(let k of [-1,1])fluteColumn(x,H,70.281+3.143*k,j%2);
  const archP=(a,d=0)=>[x,H+4.482+(2.734+d)*sin(a),70.281+(3.153+d)*cos(a)];
  for(let i=0;i<18;i++){
   let a=i*PI/18,b=a+PI/18;
   beam(archP(a),archP(b),.244,blueLapis,FLAGS);
   rod(archP(a,-.146),archP(b,-.146),.041,brass,6,.044,GILT);
   if(i%2===0){
    let p=archP(a,-.338);
    ball(...p,.148,.195,.149,i%4===2?arborBrass:canalBlue,9,5,GILT)
   }
  }
  for(let a of [0,PI]){
   let p=archP(a,.019),b=archP(a===0?.669:PI-.669,-.239);
   let c=[p[0],p[1]-1.379,p[2]];
   beam(c,b,.142,blueLapis,FLAGS)
  }
  if(j===0)continue;
  const A=rainRibs[j-1],D=x-A;
  let canopy=(u,t,k=0)=>[mix(A,x,u),H+4.524+(2.826+k)*sin(PI*t)+.211*sin(u*PI),70.281+(3.243+k)*cos(PI*t)];
  for(let s of [-1,1]){
   let z=70.281+3.143*s;
   let u=(A+x)*.5;
   porchArch(u,H,z,D-.671,6.012,0,cutJade,ivory,.217,.245);
   corniceSill(u,H+4.452,z,D,blueLapis);
   for(let i=0;i<10;i++){
    let x=A+(i+.49)*D/10;
    box(x,H+4.631,z,.122,.429,.44,tealPatina,FLAGS);
    if(i%3===0)ball(x,H+4.991,z,.146,.172,.141,arborBrass,8,5,GILT)
   }
   if(j%2===1||s<0&&j!==2){
    at(u,H,z+.20*s,s<0?PI:0,()=>{
     // A fan, open to the sky along its lower edge.
     const pt=a=>[cos(a)*D*.382,4.782+1.151*sin(a),0];
     for(let m=0;m<13;m++){
      let q=pt(m*PI/12);
      rod([0,4.718,0],q,.034,arborBrass,6,.029,GILT);
      if(m)rod(pt((m-1)*PI/12),q,.052,blueLapis,5,.043,OAK)
     }
     leafMark(0,4.776,.062,.865,arborBrass)
    })
   }
  }
  // A raised open skylight over the centre of each bay.
  for(let s of [0,1]){
   let t=k=>s===0?k*.06757:1-k*.06757;
   for(let b=0;b<6;b++)for(let p=0;p<5;p++){
    let u=p/5,v=(p+1)/5;
    let a=canopy(u,t(b),.213),e=canopy(v,t(b+1),.213);
    let mat=j%2===0?0x2a7a71:0x27606c;
    quad(a,canopy(u,t(b+1),.213),e,canopy(v,t(b),.213),mat,SLATE,.748,.594,.853);
    quad(canopy(u,t(b),.09),canopy(u,t(b+1),.09),canopy(v,t(b+1),.09),canopy(v,t(b),.09),b%2===0?blueLapis:0x236461,FLAGS,.821,.522,.65);
    if(p===0)beam(a,canopy(u,t(b+1),.213),.113,arborBrass,GILT);
    if(b===5||b===3||b===1)beam(canopy(u,t(b+1),.016),canopy(v,t(b+1),.016),.085,arborBrass,GILT)
   }
   for(let i=0;i<=4;i++){
    let u=i*.25,g=t(6);
    let a=canopy(u,g,.219),b=canopy(u,.5,.381);
    beam(a,b,.104,blueLapis,FLAGS);
    if(i){
     let A=canopy(u-.25,g,.219),B=canopy(u-.25,.5,.381);
     if((i+j)%3!==0)quad(a,b,B,A,(i+j)%2?0x377d81:0xd38b41,51,.461,.521);
     rod(A,a,.066,arborBrass,6,.066,GILT)
    }
   }
  }
  for(let k of [-1,1]){
   let u=(A+x)*.5+.849*k;
   rod([u,H+6.78,68.961],[u,H+4.817,68.961],.018,brass,5);
   if(j%2===1)lamp(u,H+4.239,68.961,.819,true);
   else if(k>0)jasminStrand([u-.64,H+4.911,68.861],[u+.233,H+4.483,68.862],.88,0x317648,1.071)
  }
 }
 for(let x of [197.38,226.523]){
  lathe(x,H+7.361,70.281,[[0,.182],[.517,.174],[.61,.269],[.729,.261],[.841,.115],[1.443,.022]],9,arborBrass,GILT);
  rod([x,H+4.332,67.236],[x,H+4.332,73.205],.153,blueLapis,7,.144,FLAGS)
 }
 rod([197.388,H+7.629,70.283],[226.454,H+7.629,70.283],.109,brass,8,.109,GILT)
}
function waterLily(x,y,z,s,amount=1){
 // A trumpet of hammered copper, hollow, with a fluted mouth and folded lips.
 at(x,y,z,s<0?PI:0,()=>{
  const edge=[[0,.134,.016],[.081,.334,.042],[.239,.172,.022],[.466,.077,.021],[1.342,.082,.011],[1.734,.208,.031],[1.942,.316,.046],[2.126,.539,.09],[2.225,.682,.127],[2.231,.734,.139],[2.214,.759,.139]];
  const shell=(u,v,j)=>{
   let t=u*TAU,[h,r,lip]=edge[j],g=sin(t*7),p=(j/10)**2;
   let R=r*(1+.144*p*g);
   return [R*cos(t),h+lip*g,R*sin(t)+.279*p+.171*sin(j*PI/8)]
  };
  patchGrid(42,10,(u,v,i,j)=>[shell(u,v,j),j===9?arborBrass:i%6<2?0x92c490:0x3b796c,j>=9?GILT:37,u*2.17,1-v,.856],true);
  for(let i=0;i<7;i++){
   for(let j=3;j<10;j++){
    let a=(i+.23)/7;
    rod(shell(a,0,j),shell(a,0,j+1),.019,brass,6,.024,GILT)
   }
   let a=i*TAU/7;
   rod([0,.146,0],[.497*cos(a),.634,.497*sin(a)],.031,cutJade,5,.02,37)
  }
  for(let h of [.246,.43,1.105,1.331])drum(0,h,0,h<.35?.157:.109,.041,10,brass,GILT);
  for(let i=0;i<5;i++){
   let a=TAU*i/5;
   let b=[.147*cos(a),2.342+.21*cos(a*1.83),.281+.137*sin(a)];
   rod([0,1.628,.288],b,.022,brass,5,.019,GILT);
   ball(...b,.046,.091,.046,0xf9c05b,7,4,51)
  }
  for(let t of [-1,1]){
   let pts=[[0,.551,.111,.437],[.167*t,.678,.322,1.414],[.438*t,.792,.329,1.883],[.641*t,1.131,.407,.163]];
   sweepLine(pts,8,6,.089,.107,0x3d8176,37,[0,0,1]);
  }
 },amount)
}
function rainChannels(){
 let y=arborTop;
 for(let s of [-1,1]){
  let z=70.384+s*2.718;
  for(let [a,b] of s===-1?[[197.768,204.291],[208.686,225.211]]:[[197.741,225.248]]){
   const x=(a+b)/2;
   box(x,y,z,b-a,.293,1.132,blueLapis,FLAGS);
   solid(x,y,z,b-a,.533,1.151);
   for(let j of [-1,1]){
    box(x,y+.274,z+j*.509,b-a+.156,.146,.181,marbleVein,FLAGS);
    box(x,y+.141,z+j*.578,b-a,.039,.102,arborBrass,GILT);
    box(j===1?b:a,y+.27,z,.238,.16,1.134,marbleVein,FLAGS)
   }
   carpet(x,y+.373,z,b-a-.231,.858,cutJade,POOL);
   let n=ceil((b-a)/2.231);
   for(let j=0;j<n;j++){
    let u=mix(a,b,(j+.5)/n);
    for(let k=0;k<4;k++){
     let X=u+(k-2)*.294,Z=z+.183*sin(j*2.36+k*.947);
     drum(X,y+.381,Z,.164,.009,10,0x6c903f);
     if(k!==0)flowerBurst(X,y+.418,Z,.133,k%2?0xf7c5b4:0xf6d996)
    }
   }
  }
 }
 for(let x of [200.12,211.631,217.493,223.071]){
  for(let s of [-1,1]){
   const z=70.384+s*2.857;
   waterLily(x,y+.261,z,-s);
   if(x>210)waterJars.push([x,y+2.458,z-.542*s,s]);
   light(x,y+1.773,z-.987*s,4.166,[.521,.968,1.267],false)
  }
 }
 for(let s of [-1,1]){
  // The glazing above the side drains changes pitch at each roof bay.
  let z=70.387+1.987*s;
  let bands=s>0?[[197.662,226.367]]:[[197.662,204.261],[208.711,226.367]];
  for(let [a,b] of bands){
   let x=(a+b)/2;
   for(let t of [0,.139,.301])carpet(x,y+.027,z-t*s,b-a,t===.139?.141:.039,t===.139?deepTile:arborBrass,t===.139?FLAGS:GILT);
   let n=floor((b-a)/.363);
   for(let j=0;j<n;j++){
    let x=mix(a,b,(j+.5)/n);
    at(x,y+.039,z-.147*s,PI*.25,()=>carpet(0,0,0,.111,.111,j%3?marbleVein:tealPatina))
   }
  }
 }
 // Valve controls on the trough by the lift.
 at(222.961,y,72.271,PI,()=>{
  box(0,0,0,1.447,.836,.573,deepTile,FLAGS);
  solid(0,0,0,1.471,.92,.589);
  box(0,.842,0,1.511,.169,.607,marbleVein,FLAGS);
  for(let i=-1;i<=1;i++){
   let x=.418*i;
   torus(x,.562,.334,.173,.026,brass,16,GILT);
   for(let j=0;j<3;j++){
    let a=j*PI/3;
    rod([x+.162*cos(a),.564+.162*sin(a),.35],[x-.162*cos(a),.564-.162*sin(a),.35],.015,brass,5,.018,GILT)
   }
   ball(x,.562,.376,.062,.062,.062,[0xc96c2d,0x2c9587,0xc9ad78][i+1],9,4,51)
  }
  for(let s of [-1,1]){
   rod([s*.643,.94,0],[s*.643,1.446,0],.047,bronze,8,.041,GILT);
   lamp(s*.643,1.469,.012,.726,true)
  }
  exhibit(0,1.054,.244,'The Master of Rain','Three stopcocks feed the copper lilies. Behind them someone has tucked a folded linen cap, still wet along the brim.','wetHat')
 });
 tile(199,70);
 // Reading alcove. Green shutters cast lines across the warm table.
 at(197.392,y,70.379,PI/2,()=>{
  for(let j=-11;j<=11;j++){
   let x=j*.256;
   for(let i=0;i<3;i++){
    let h=1.169*i+.781;
    beam([x,h,.016],[x+(i%2?.377:-.377),h+1.165,.016],.056,castCopper,OAK)
   }
  }
  for(let v of [.881,1.906,3.063,4.223])box(0,v,0,6.192,.118,.12,orangeWood,OAK);
  for(let i of [-1,1]){
   at(1.943*i,.01,.863,0,()=>{
    ceramicTub(0,0,0,.914,tealPatina);
    orangeTree(0,.744,0,.874,LEMON)
   })
  }
  lowTable(0,0,1.211,2.731,1.041);
  for(let j=0;j<6;j++){
   let x=-.931+.41*j;
   rod([x,.963,.819],[x+.088,1.009,1.461],.066,ivory,7,.068,FLAGS,3);
   let p=[x+.044,.986,1.14];
   rod(p,plus(p,[0,.006,.093]),.076,wine,7,.076,LINEN)
  }
  lamp(-1.119,.931,1.454,.78,true);
  exhibit(.738,1.088,1.599,'The roof survey','“All water in the lilies comes from the north roof. All water on the lord’s desk comes from a crack in the south one. Please stop sending me his letters.”','roofWrit')
 })
}
function openRain(t){
 let on=time-conduitTime<51;
 let acts=[[on?'Shut the three valves':'Let it rain',()=>{
  conduitTime=on?-120:time;unlocks.rainHouse=true;
  if(ac){burst(ac.currentTime+.08,132,.69,.228);burst(ac.currentTime+.452,644,.625,.118)}
  resumeGame()
 }],['Put down the cap',resumeGame]];
 storyPanel('The Rain House',t.title,on?'The spray has reached the far end of the room. The floor is growing slippery.':t.text,acts)
}
function sprayArc(x,y,z,sign,u,full,idx){
 const h=sin(u*PI),len=4.619;
 return [x+.243*h*sin(time*1.27+idx),y+(.166+1.037*full)*h-.843*u*(1-full),z-sign*u*len]
}
function drawConduits(){
 if(dd(cam.x,cam.z,211,70)>61**2||cam.y<24)return;
 let t=time-conduitTime;if(t<0||t>51)return;
 for(let [j,[x,y,z,s]] of waterJars.entries()){
  let q=t-(5-j)*.417,v=smooth(.0,1.366,q)*(1-smooth(45,47,q));
  if(v<.016)continue;
  let u=v;
  for(let k=0;k<22;k++){
   let a=k*u/22,b=(k+1)*u/22;
   let p=sprayArc(x,y,z,s,a,v,j),r=sprayArc(x,y,z,s,b,v,j);
   rod(p,r,.034+.014*sin(a*PI),0xafe9ea,5,.036,sprayGlass)
  }
  for(let n=0;n<38;n++){
   let u=fract(n*.2516+q*.431+hash(j,n)*.131)*v;
   let p=sprayArc(x,y,z,s,u,v,j),d=fract(n*.673+time*.919);
   let a=p[0]+d*.419*sin(n*19),b=p[1]-2.141*d*d,c=p[2]+d*.346*cos(n*31);
   const rad=(.009+.013*hash(n,j))*(1-.26*d);
   if(hypot(cam.x-a,cam.y-b,cam.z-c)<3.742){
    ball(a,b,c,rad,rad*(1.17+2.741*d),rad,0x84cbd2,6,5,sprayGlass);
    if(n%3===0)ball(a-.372*rad,b+.6*rad,c+.551*rad,rad*.288,rad*.258,rad*.291,0xd7f8ff,4,3,FIRE)
   }else rod([a,b,c],[a+.004,b-.027-.056*d,c],rad*.59,0x83c9e1,4,rad,sprayGlass)
  }
 }
}
function buildRainHouse(){rainVault();rainChannels();plantingPots()}
