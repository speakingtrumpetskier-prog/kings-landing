// The bell was cast below ground. Its hoists move the whole shell, with the
// same translation in the camera and shadow passes. The headstock, inscriptions,
// three-dimensional lettering and relief all travel with the shell.
const bellX=86,bellZ=-91.6;
const lowLip=.722,fallChain=3.94;
let bellSkirt=null,raisedLip=0;
function translatedBell(body){
 let m=model(body,0);
 for(let i=0;i<m.n;i++)m.b[28*i+23]+=64;
 m.hi[1]+=fallChain;m.basin=true;m.airChecked=true;scene.push(m)
}
function castMercy(){
 const base=0x9b612e,edge=0xfac573,frost=0xa1c994,patina=0x386863;
 const profile=[[0,3.57],[.057,3.623],[.123,3.637],[.181,3.61],[.31,3.561],[.417,3.47],[.523,3.292],[.627,3.176],[.784,3.056],[1.05,2.912],[1.31,2.804],[1.57,2.757],[1.701,2.68],[1.824,2.632],[2.39,2.547],[3.014,2.453],[3.927,2.316],[4.235,2.218],[4.417,2.176],[4.598,2.111],[4.695,1.989],[4.739,1.902],[4.789,1.748],[4.933,1.209],[5.012,.833],[5.031,.512],[5.04,.298]];
 function R(y,i=1){
  for(;i<profile.length;i++)if(y<=profile[i][0])break;
  let [a,r]=profile[i-1],[b,t]=profile[min(i,profile.length-1)];
  return mix(r,t,clamp((y-a)/(b-a||1)))
 }
 const point=(a,y,f=0)=>[sin(a)*(R(y)+f),y,cos(a)*(R(y)+f)];
 for(let i=0,n=96;i<n;i++){
  let a=i*TAU/n,b=(i+1)*TAU/n,wear=.87+.229*hash(i>>1,559);
  for(let k=1;k<profile.length;k++){
   let y=profile[k-1][0],h=profile[k][0];
   let c=(k===3||k===7||k===11||k===19||k===23)?edge:k===4||k===12||k===17?patina:k<9?0x52695a:base;
   quad(point(a,y),point(b,y),point(b,h),point(a,h),tint(c,wear),43);
   quad(point(b,y,-.199),point(a,y,-.199),point(a,h,-.199),point(b,h,-.199),tint(0x915327,wear),43);
  }
  quad(point(a,0),point(a,0,-.199),point(b,0,-.199),point(b,0),edge,GILT)
 }
 for(let [y,t,c] of [[.067,.078,edge],[.216,.024,bronze],[.516,.044,edge],[.772,.046,patina],[.866,.022,edge],[1.373,.061,edge],[1.577,.041,edge],[1.836,.052,edge],[3.796,.031,patina],[3.867,.056,edge],[4.116,.028,brass],[4.315,.078,edge],[4.505,.043,bronze],[4.716,.048,edge]]){
  loop(0,y,0,R(y),t,c,72,GILT)
 }
 // Around the waist reliefs show seven ships coming in on a rising tide.
 const P=(a,y,d=.043)=>point(a,y,d);
 const halo=(a,y,r,metal,radius=.025,offset=.117)=>{
  const u=t=>P(a+r*cos(t)/2.511,y+r*sin(t),offset);
  for(let j=0;j<22;j++)rod(u(j*TAU/22),u((j+1)*TAU/22),radius,metal,5,radius,GILT)
 };
 for(let k=0;k<7;k++){
  let a=k*TAU/7,m=2.823;
  const S=(x,y,r=.122)=>P(a+x/2.533,m+y,r);
  const fillet=(x,y,u,v,t=.032,c=edge,d=.147)=>rod(S(x,y,d),S(u,v,d),t,c,6,t,GILT,3);
  const cut=(x,y,u,v,r,t,c,d)=>tri(S(x,y,d),S(u,v,d),S(r,t,d),c,GILT);
  halo(a,m,.829,edge,.042,.115);halo(a,m,.751,patina,.034,.137);
  for(let i=0;i<28;i++){
   let u=i*TAU/28;
   ball(...S(.755*sin(u),.755*cos(u),.162),.024,.038,.036,i%2===0?frost:edge,5,3,GILT)
  }
  for(let i=0;i<18;i++){
   let l=TAU*i/18,q=TAU*(i+1)/18;
   cut(.719*cos(l),.719*sin(l),.719*cos(q),.719*sin(q),0,0,i%3?patina:0x47766b,.083)
  }
  for(let i=0;i<6;i++){
   let y=-.196-i*.037,w=.519-.042*i;
   fillet(-w,y,w,y,.038,i%2?0xc58337:edge,.159)
  }
  fillet(0,-.22,0,.527,.039,brass,.202);
  fillet(-.388,.317,.424,.315,.024,edge,.187);
  for(let i=0;i<7;i++){
   let pt=(j,t)=>S((j/7-.5)*(.729-.114*t)+.082*t,.288-t*.386-.071*sin(t*3.14),.168+.022*sin(j*PI/2)+.048*sin(t*3.14));
   for(let j=0;j<3;j++)quad(pt(i,(j+1)/3),pt(i+1,(j+1)/3),pt(i+1,j/3),pt(i,j/3),i%2?0xa94726:edge,GILT)
  }
  cut(.01,.531,.289,.462,.006,.391,0xffcb64,.221);
  fillet(.437,-.172,.547,-.018,.029);fillet(-.442,-.182,-.548,-.07,.031);
  for(let i=-2;i<=2;i++)fillet(i*.109,-.3,i*.176-.088,-.467,.016,0xd4ad58,.21);
  // Lances of sea grass and teardrops occupy the space between seals.
  let q=a+PI/7;
  const flute=(dx,y,z=.093)=>P(q+dx*.411,y,z);
  for(let i=-1;i<=1;i++){
   let u=flute(i*.169,2.547),v=flute(i*.17-.077,2.762),p=flute(i*.17+.077,2.762),t=flute(i*.153,3.346-.257*abs(i));
   let r=flute(i*.165,2.838,.157);
   tri(u,p,r,brass,GILT);tri(v,u,r,edge,GILT);tri(t,v,r,edge,GILT);tri(t,r,p,brass,GILT)
  }
  ball(...flute(0,2.417,.124),.134,.138,.147,0xf69043,9,4,GILT)
 }
 // Braided relief at the waist. The inside carries a second frieze.
 for(let i=0;i<164;i++){
  let a=i*TAU/164,b=(i+1)*TAU/164;
  for(let s of [-1,1]){
   let y=t=>1.145+.167*s*sin(31*t);
   rod(P(a,y(a)),P(b,y(b)),.033,s<0?edge:brass,6,.032,GILT)
  }
  if(i%4===0){
   let q=P(a,4.051,.036);
   ball(...q,.076,.097,.071,edge,6,3,GILT)
  }
  if(i%2===0)for(let j=0;j<2;j++){
   let r=.108*(1+j),q=a+.015;
   let p=(d,y)=>P(q+d,y,-.229);
   quad(p(0,1.215+j*.54-r),p(-.027,1.214+j*.54),p(0,1.214+j*.54+r),p(.027,1.214+j*.54),0xe9ae51,GILT)
  }
 }
 for(let y of [.34,.416,1.475,2.109,3.138])loop(0,y,0,R(y)-.202,.043,edge,58,GILT);
 drum(0,4.836,0,.678,.318,24,bronze,43);
 for(let i=0;i<7;i++){
  let a=i*TAU/7;
  at(0,0,0,a,()=>{
   sweepCast([[0,4.802,1.282,.12],[0,5.123,1.092,.131],[0,5.197,.781,.133],[0,5.043,.573,.117]],brass,43,8,3);
   ball(0,5.008,1.098,.115,.127,.137,edge,8,4,GILT)
  })
 }
 drum(0,5.057,0,.479,.462,16,patina,43);
 box(0,5.412,0,4.799,.492,.772,0x503225,OAK);
 for(let s of [-1,1]){
  box(s*1.648,5.352,0,.238,.63,.911,brass,43);
  box(s*2.217,5.383,0,.173,.591,.833,bronze);
  torus(s*1.651,6.021,0,.194,.061,edge,16,43);
  rod([s*.479,4.832,0],[s*1.761,5.592,0],.076,bronze,7)
 }
}
function bellWorks(){
 tile(bellX,bellZ);
 at(bellX,0,bellZ,0,()=>{
  translatedBell(()=>at(0,lowLip,0,0,castMercy));
  bellSkirt=roundSolid(0,lowLip,0,3.657,5.822);
  for(let i=0;i<2;i++){
   let r=4.476+i*.927;
   let w=.139,clr=i?causticGold:paleMetal;
   for(let j=0;j<84;j++){
    let A=j*TAU/84,B=(j+1)*TAU/84-.00211;
    let p=(a,r,y)=>[sin(a)*r,y,cos(a)*r];
    let t=poolWalk+.003,l=poolFloor-.121,R=i?5.771:5.351;
    quad(p(A,r-.038,t),p(A,R,t),p(B,R,t),p(B,r-.038,t),j%2?0xb6865b:0xd3b486,FLAGS);
    for(let q of [r-.039,R])quad(p(A,q,l),p(A,q,t),p(B,q,t),p(B,q,l),drainFace,STONE);
    quad(p(A,r,t+.011),p(A,r+w,t+.011),p(B,r+w,t+.011),p(B,r,t+.011),clr,43);
    quad(p(A,r+.176,t+.013),p(A,R-.046,t+.013),p(B,R-.045,t+.013),p(B,r+.176,t+.013),j%3?vaultRibColor:wellVaultPatina,FLAGS)
   }
  }
  for(let s of [-1,1]){
   box(s*1.661,11.061,0,.592,.502,8.364,walnut,OAK);
   for(let v of [-1,1])rod([s*1.661,11.283,v*2.228],[s*4.561,11.347,v*3.217],.128,bronze,8);
   let X=s*1.651;
   // Hoisting pulleys suspended from the vault.
   at(X,11.037,.0,0,()=>{
    rod([0,0,-.394],[0,0,.392],.428,walnut,16,.428,OAK,3);
    for(let t of [-1,1]){
     rod([0,0,.344*t],[0,0,.429*t],.483,brass,16,.483,43,3);
     rod([0,0,.411*t],[0,0,.465*t],.139,iron,12,.14,0,3);
     torus(0,0,.429*t,.348,.025,bronze,18)
    }
   })
  }
  let t=11.12;
  for(let s of [-1,1]){
   rod([s*1.697,t+.305,0],[s*12.044,8.197,0],.061,0x584c38,8);
   rod([s*1.638,t+.279,.03],[s*12.06,8.378,.031],.049,0x908974,7);
   light(s*4.53,4.882,3.917,8.431,[1.91,.95,.282],false);
   light(s*4.342,3.579,-3.483,8.221,[.137,.818,.832],false);
   light(0,2.139,5.141*s,5.936,[.089,.554,.655],false)
  }
  light(.0,7.289,.0,8.529,[2.511,.887,.156],true);
  light(0,10.066,3.21,9.793,[.316,.579,.597],false)
 })
}

