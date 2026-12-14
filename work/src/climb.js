// The heads of the paired castings sit just above the crown of the hill.
// Water courses over a separate series of level trays on each side of the stair.
const silverStone=0xffedd8,ebonyStone=0x343f44,crownRock=0xfec096;
function brokenStream(a,b,throwY,r=.109,col=0xb6e5e7,spread=1){
 let u=sub(b,a),N=max(9,ceil(hypot(...u)*3.1));
 let v=unit([-u[2],0,u[0]]);
 if(hypot(...v)<.01)v=[1,0,0];
 const P=t=>plus(plus(a,times(u,t)),[0,t*(1-t)*throwY*4,0]);
 const cap=(t,w,taper)=>{
  let T=unit(sub(P(t+.005),P(t-.005))),d=cross(v,T),h=r*taper*mix(1,spread,t*t);
  return plus(plus(P(t),times(v,cos(w)*h)),times(d,sin(w)*r*taper))
 };
 let D=hypot(...u);
 for(let j=0;j<N;j++){
  let lo=j/N,hi=(j+1)/N;
  for(let i=0;i<8;i++){
   let a=i*TAU/8,b=(i+1)*TAU/8;
   quad(cap(lo,a,.95),cap(lo,b,.95),cap(hi,b,.95),cap(hi,a,.95),col,SPILL,.129,D/N,1,.86,i*.129,-hi*D)
  }
 }
}
function cascade(x,y,z,w,fall,depth=.441){
 const p=(t,s)=>[x+w*s*(1+t*.29)+.036*sin(17*t+7*s),y-fall*t*t,z+depth*t+.035*sin(27*s)];
 for(let j=0;j<7;j++){
  for(let i=0;i<8;i++){
   let a=i/8-.5,b=a+.125,t=j/7,k=t+1/7;
   quad(p(k,a),p(k,b),p(t,b),p(t,a),WHITE,SPILL,w/8,fall/7,1,1,a*w,-fall*k)
  }
 }
}
function fallLip(x,y,z,w,size,dir=0){
 let p=point(x,y,z),a=ang+dir;
 effects.push({p,type:'cataract',width:w,force:size,a});
 detail(2,()=>{
  for(let j=0;j<ceil(w*6)+3;j++){
   let f=roll(.068,.139)*size;
   ball(x+roll(-.57,.57)*w,y+roll(-.011,.061),z+roll(-.143,.194),f*1.63,f*.83,f,0xd6f1ee,6,3,TUMBLE,.182)
  }
 })
}
function cisterns(s){
 let X=4.829*s,H=42.8,back=33.674;
 let us=[19.281,21.104,22.824,24.347,25.962,27.274,28.621,31.557];
 let h0=pavingLevel(X,19.281);
 let last=h0+.376;
 wall(X,h0-.577,-19.349,2.717,1.027,.548,silverStone,FLAGS);
 for(let j=1;j<us.length;j++){
  let l=us[j-1],r=us[j],d=r-l,u=(l+r)/2;
  let y=j===us.length-1?43.398:pavingLevel(X-s*.989,r)+.637;
  let ground=pavingLevel(X+s*1.13,l)-.759;
  let c=ebonyStone;
  box(X,ground,-u,2.708,y-ground-.13,d+.063,c,FLAGS);
  solid(X,ground,-u,2.763,y-ground+.212,d+.03);
  box(X,y-.172,-u,2.308,.158,d,0x82c8c9,POOL);
  // The front and side walls turn back towards the upper feeder.
  box(X,last-.291,-l,2.667,y-last+.189,.274,c,FLAGS);
  box(X,y-.313,-l,2.514,.174,.354,brass,GILT);
  for(let k of [-1,1]){
   let x=X+1.213*k;
   box(x,ground,-u,.36,y-ground+.201,d+.056,crownRock,STONE);
   box(x,y-.061,-u,.39,.102,d+.061,ebonyStone,FLAGS);
   box(x,y+.126,-u,.469,.153,d+.119,silverStone,FLAGS);
   box(x,y+.193,-u,.484,.046,d+.129,brass,GILT);
   let cap=X+.741*k;
   box(cap,y-.145,-l,.697,.344,.423,silverStone,FLAGS);
   box(cap,y+.142,-l,.739,.114,.46,ebonyStone,FLAGS);
   if(j===1||j===4||j===7){
    box(x,last-.244,-l,.624,y-last+.654,.617,silverStone,FLAGS);
    box(x,y+.392,-l,.711,.094,.708,ebonyStone,FLAGS);
    lathe(x,y+.471,-l,[[0,.176],[.17,.24],[.24,.145],[.51,.091],[.61,.153]],8,bronze,GILT);
    lamp(x,y+1.052,-l,1.487,j!==4&&k===s)
   }
  }
  cascade(X,y-.021,-l+.059,.811,y-last+.041,.501);
  fallLip(X,last,-l+.561,.868,1.016);
  last=y
 }
 // A shallow drinking bowl at the foot.
 let z=-us[0]+.83;
 drum(X,h0-1.03,z,1.294,1.436,14,crownRock,STONE);
 loop(X,h0+.334,z,1.223,.123,silverStone,14,FLAGS);
 roundSolid(X,h0-.947,z,1.29,1.443);
 drum(X,h0+.39,z,1.126,.014,14,WHITE,POOL);
 // The head plinth is entirely free-standing, with full access behind the tail.
 let baseY=pavingLevel(X,31.514)-.884;
 let U=H+1.348;
 wall(X,baseY,-back,3.416,U-baseY-.243,3.847,crownRock,RED);
 box(X,U-.483,-back,3.61,.141,3.99,silverStone,FLAGS);
 box(X,U-.357,-back,3.706,.193,4.089,ebonyStone,FLAGS);
 box(X,U-.166,-back,3.737,.166,4.21,silverStone,FLAGS);
 solid(X,U-.384,-back,3.583,.37,4.111);
 eachSide(k=>{
  at(X,U,-back,k>0?PI/2:-PI/2,()=>{
   for(let j=-1;j<=1;j++)tideStar(1.139*j,-.954,1.742,.351,8,brass,deepMetal);
  });
  for(let j of [-1,1])box(X+1.484*k,baseY,-back+j*1.77,.347,U-baseY-.261,.38,silverStone,FLAGS)
 });
 at(X,U,-back,0,()=>{
  dragonSpout();
  let drop=U-last;
  brokenStream([0,3.839,2.688],[0,-drop,4.384],.774,.188,0xb2e3df,1.539);
  for(let j=0;j<4;j++){
   let k=j>1?1:-1;
   brokenStream([k*.09,3.824,2.641],[k*(.251+.109*(j%2)),-drop,4.375+.189*sin(j*2.34)],.66+.044*j,.042,0xd1f2ee);
  }
  fallLip(0,-drop,4.374,.831,1.976);
  light(0,.623,2.118,5.493,[2.48,1.255,.445])
 });
 eachSide(k=>fireBowl(X+1.332*k,U,-back+1.58,.718,k===s));
 for(let u of [20.7,25.4,29.573]){
  let x=3.239*s;light(x,pavingLevel(x,u)+1.689,-u,5.88,[1.537,.689,.271]);
 }
 if(s>0)exhibit(X-1.942,H+1.13,-back,'The maker’s hand','Someone pressed a palm into the wax. A print as small as yours is still visible, just behind the first claw.');
}
function honoursSteps(){
 causeway(0,2,()=>{
  eachSide(cisterns);
  for(let k of [-1,1]){
   for(let j of [0,1]){
    let X=k*(j?7.641:7.824),u=j?33.76:28.483;
    if(j===0)continue;
    let y=pavingLevel(X,u);
    drum(X,y-1.474,-u,1.133,2.386,9,0xd5ac7d,STONE);
    drum(X,y+.769,-u,1.191,.234,9,ivory,FLAGS);
    drum(X,y+.991,-u,1.039,.084,9,0x453929,EARTH);
    tree(X,y+.989,-u,1.083+(j?0:.132),1);
    roundSolid(X,y-1.471,-u,1.122,2.673);
    around(X,y+1.046,-u,.924,7,i=>pot(0,0,0,.957,false))
   }
   let X=k*3.372;
   for(let u of [3.244,15.627]){
    let y=pavingLevel(X,u);
    pillar(X,y-.664,-u,.291,1.653,saltRock,FLAGS,10);
    roundSolid(X,y-.569,-u,.417,1.782);
    fireBowl(X,y+.953,-u,.856)
   }
  }
  for(let v of [34.081,34.747,35.133])endCourse(0,v,6.012,.265,v<34.2?ebonyStone:ivory,.045);
 })
}
