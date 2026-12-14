// The grey backs are a fictional species. Their long pectoral fins, ventral grooves,
// paired spiracles and individually marked tails borrow from the anatomy of humpbacks.
// Local +Z points towards the muzzle, the transverse flukes spread on X.
const SALT_SKIN=57,SALT_LIGHT=58,SEASPRAY=59;
const greyBack=0x344453,blueBlack=0x1b2932,brineWhite=0xe1ded1;
const rorqualPlan=[
 // z, centre, half breadth, half height (top and bottom)
 [-11.96,-.196,.023,.026,.026],[-11.729,-.241,.437,.099,.084],[-11.133,-.241,.702,.159,.172],[-10.66,-.173,.494,.322,.337],
 [-10.22,-.16,.385,.403,.467],[-9.457,-.164,.44,.495,.632],[-8.413,-.087,.614,.689,.777],
 [-7.21,-.032,.801,.921,.994],[-5.89,.09,1.084,1.235,1.299],[-4.48,.175,1.399,1.49,1.612],
 [-3.075,.178,1.741,1.778,1.773],[-1.35,.083,2.002,1.944,1.937],[.15,.021,2.191,2.09,2.097],
 [1.533,-.043,2.291,2.155,2.134],[3.144,-.072,2.324,2.213,2.182],
 [4.57,-.01,2.371,2.176,2.074],[5.843,.009,2.221,2.179,2.006],
 [6.27,.064,2.146,2.129,1.979],[6.77,.136,2.113,1.97,1.896],
 [7.32,.084,2.132,1.798,1.78],[8.721,.054,1.987,1.474,1.48],[9.824,.077,1.754,1.242,1.256],
 [10.76,.114,1.482,1.011,1.062],[11.472,.117,1.034,.847,.953],
 [11.969,.123,.534,.544,.627],[12.117,.141,.221,.229,.34],[12.164,.123,.018,.016,.042]
];
function backSample(z,a){
 const [Y,W,T,B]=shapeAt(rorqualPlan,z),c=cos(a),s=sin(a),f=smooth(5.517,9.911,z);
 let v=s>0?1:-1;
 let x=s*W,y=Y+c*(c>=0?T:B);
 let side=smooth(.109,.624,abs(s))*f;
 let bill=smooth(4.912,6.792,z)*smooth(12.171,11.926,z);
 // A lip rising towards the centre of the forehead.
 const seam=c-.041-.421*f;
 const crease=exp(-648*seam*seam);
 x*=1+f*(.031-.032*c)-.075*crease*bill;
 y+=side*.127+.12*bill*pow(max(0.,c),9)-.083*bill*crease;
 // The throat is a pleated surface. It stretches beneath the lower jaw.
 let lyre=smooth(-2.77,3.56,z)*smooth(12.067,10.82,z)*smooth(-.079,-.517,c);
 let angle=atan2(s,-c),a1=angle*(26.6+3.6*f);
 let groove=pow(max(0.,.5+.5*cos(a1)),.72);
 let delta=.092*groove*lyre; x+=s*delta;y+=c*delta;
 // Raised ridge down the back, ending just behind the paired nostrils.
 y+=smooth(2.07,4.944,z)*smooth(6.981,6.246,z)*pow(max(c,0),38)*.169;
 y+=smooth(-11.661,-9.817,z)*smooth(-3.032,-7.563,z)*pow(max(c,0),31)*.122;
 return [[x,y,z],lyre,groove,seam,crease,bill]
}
function nodule(p,d,n,r,col,mat,soft=.82){
 let u=unit(cross(n,abs(n[1])>.82?[0,0,1]:up)),v=cross(n,u);
 patchGrid(7,5,(t,h)=>{
  let a=TAU*t,b=(h-.5)*PI;
  let pos=plus(plus(p,times(n,d*sin(b))),plus(times(u,r*cos(a)*cos(b)),times(v,r*sin(a)*cos(b))));
  return [pos,col,mat,t,h,soft+.17*h]
 },true)
}
function shellCircle(p,n,r){
 let c=0x9f9276;
 let u=unit(cross(n,abs(n[1])>.82?[0,0,1]:up)),v=cross(n,u);
 const pt=(j,size,h)=>plus(plus(p,times(n,h*r)),plus(times(u,size*r*cos(j*TAU/6)),times(v,size*r*sin(j*TAU/6))));
 for(let j=0;j<6;j++){
  quad(pt(j,1,-.34),pt(j+1,1,-.34),pt(j+1,.64,.467),pt(j,.64,.467),j%2?c:0xeee8cf,SALT_LIGHT);
  tri(pt(j,.64,.467),pt(j+1,.64,.467),pt(0,0,.334),0x534337,SALT_LIGHT)
 }
}
function rorqualHead(s,young){
 // A raised line of jaw tissue on each side of the beak.
 let pts=[],lab=[];
 for(let i=0;i<18;i++){
  let t=i/17,z=mix(5.177,12.07,t),a=Math.acos(.041+.421*smooth(5.517,9.911,z));
  let [p]=backSample(z,s*(a-.014));
  const q=sin(PI*t)**.53;
  pts.push([p[0]+s*.105*q,p[1]+.019,p[2],q*.867+.121]);
  lab.push([p[0]+s*.141*q,p[1]-.126,p[2],q*1.047+.036])
 }
 sweepLine(pts,44,7,.069,.084,0x0b151d,SALT_SKIN,up);
 sweepLine(lab,44,8,.119,.092,(u,t)=>blend(greyBack,0xa3aeaf,.167+.553*t),SALT_SKIN);
 // Slitted eye in a fleshy socket, amber iris just in front of the shoulder.
 let i=s*2.357,d=[s,.06,.084],E=[i,.008,5.223];
 nodule(E,.123,d,.259,0x263440,SALT_SKIN,.69);
 nodule(plus(E,[s*.091,0,.017]),.061,d,.123,0x0d1822,SALT_SKIN,.858);
 nodule(plus(E,[s*.143,.013,.031]),.013,d,.069,0xb68745,SALT_LIGHT);
 nodule(plus(E,[s*.159,.013,.034]),.008,d,.052,0x0e2225,SALT_SKIN);
 ball(i+.167*s,.039,5.284,.012,.013,.017,0xe9f9f5,5,4,51);
 for(let k of [1,-1]){
  let ring=[];
  for(let j=0;j<=12;j++){
   let a=j*PI/12,u=sin(a);
   ring.push([i+s*(.051+.048*u),.121*k*u-.013*cos(a),5.227+.237*cos(a),.299+.63*u])
  }
  sweepLine(ring,16,6,.049,.051,k===1?0x202f3c:0x435565,SALT_SKIN,d)
 }
 // Keratin knobs crown the muzzle. Each is aligned to the curved surface.
 for(let j=0;j<12;j++){
  let k=j<7?j:j-7;
  let a=s*(j<7?.649+.045*sin(j*2.37):1.708-.089*k);
  let z=(j<7?7.376+.616*k:8.881+.614*k),u=backSample(z,a)[0];
  let n=unit([sin(a),cos(a),.174+.068*k]),width=.089+.074*hash(j,s);
  nodule(plus(u,times(n,.021)),.088+.064*hash(j,22),n,width,j%3?greyBack:0x5a717a,SALT_SKIN);
  if(!young&&j%3===0)shellCircle(plus(u,times(n,.158)),n,width*.363)
 }
 if(s===1)for(let i=0;i<7;i++){
  const p=backSample(7.091+i*.781,0)[0],n=unit([0,1,.216]);
  nodule(p,.086,n,.146,0x37485d,SALT_SKIN)
 }
 if(!young){
  for(let j=0;j<25;j++){
   let z=9.961+1.921*hash(j,s),a=(1.421+1.085*hash(j,82))*s;
   let p=backSample(z,a)[0],n=unit([sin(a),cos(a),.292+.35*hash(j,79)]);
   shellCircle(p,n,.038+.052*hash(j,90))
  }
 }
 // Paired spiracles and a lip raised above the forehead.
 let blow=backSample(6.078,.059*s)[0];
 let p=[blow[0]+.071*s,blow[1]+.027,blow[2]];
 let rim=[];
 for(let j=0;j<=24;j++){
  let a=j*TAU/24;
  rim.push([p[0]+.104*sin(a)+.081*s*cos(a),p[1]-.073*cos(a),p[2]+.338*cos(a)])
 }
 sweepLine(rim,26,6,.056,.059,0x243240,SALT_SKIN,up);
 for(let j=1;j<rim.length;j++)tri(plus(p,[0,.002,0]),rim[j],rim[j-1],0x121b23,SALT_SKIN)
}
function rorqualFin(s,young){
 // The pectoral projects one third of the animal's length. The leading edge is scalloped.
 const x=young?.896:1;
 let profile=[[0,1.646,-.431,4.27,.561,.283],[.08,2.448,-.514,4.043,.777,.341],[.184,3.446,-.773,3.829,.863,.286],[.417,5.178,-1.043,3.136,.924,.216],[.671,6.871,-1.078,2.22,.757,.163],[.87,8.213,-1.179,1.103,.419,.091],[.967,8.839,-1.243,.297,.199,.078],[1,8.947,-1.311,-.013,.021,.019]];
 let surf=(t,u)=>{
  let [a,b,c,d,e]=shapeAt(profile,t),v=TAU*u,f=cos(v),h=sin(v);
  let lumps=.111*sin(54*t-.41)*smooth(.029,.284,t)*smooth(1,.861,t)*pow(max(f,0),5);
  return [s*(1.67+(a-1.67)*x),b+(e*h+.121*f)+.172*pow(cos(5.8*t),2),c+d*f+lumps]
 };
 patchGrid(18,47,(u,t)=>{
  let p=surf(t,u),upper=sin(TAU*u);
  let m=smooth(.096,.509,t+.131*cos(t*14.12+u*5.284+s*.483)-upper*.063);
  let tone=young?0xc8d1c6:0xefeee1;
  return [p,blend(0x3b4856,tone,clamp(m+.137*sin(u*21.63+t*15.),.03,.973)),SALT_LIGHT,u,t*1.47,.773+.186*t]
 },true,s===-1);
 if(!young)for(let j=0;j<10;j++){
  let t=(j+.12)/10.39+.059;
  let a=surf(t,.007),n=unit([s*(.131+t*.447),.258,.817]);
  nodule(a,.089,n,.089+.051*hash(j,21),j<3?0x819394:0xe1dcbd,SALT_LIGHT);
  if(j>=2&&j%2===0)shellCircle(plus(a,times(n,.079)),n,.046)
 }
}
function rorqualFluke(s,young){
 const shape=[[0,0,-.234,-11.018,.747,.23],[.109,.654,-.161,-11.123,1.119,.241],[.247,1.548,-.037,-11.535,1.019,.216],[.48,2.738,.159,-11.986,.808,.149],[.713,3.748,.337,-12.42,.555,.116],[.853,4.372,.371,-12.988,.387,.073],[.974,4.864,.164,-13.612,.154,.069],[1,4.887,.119,-13.826,.012,.028]];
 patchGrid(20,49,(u,t)=>{
  let [x,y,z,w,h]=shapeAt(shape,t),q=TAU*u,C=cos(q),S=sin(q),k=smooth(0,.19,t)*smooth(1,.874,t);
  let nick=(.042*sin(92*t)+.016*sin(151*t)+(!young&&s===1?.289*exp(-pow((t-.551)*47,2)):0))*k*pow(max(0,-C),3);
  let p=[x*s,y+h*S+.189*C+.117*sin(3.22*t),z+w*C+nick];
  let tide=.3*cos(t*21.21+s*3.816+u*32.12)+.076*sin(t*52.1)+.211*cos(6.29*t);
  let white=smooth(-.22,.12,(young?.521:.623)+tide-.593*abs(C)-.371*t)*smooth(.043,.25,t)*smooth(1.,.79,t);
  let hue=S<0?blend(0x273e4a,0xe6ecdc,white):blend(blueBlack,0x71838a,.168+.142*tide);
  return [p,hue,S<0?SALT_LIGHT:SALT_SKIN,u,t*2,.81]
 },true,s<0)
}
function greyModel(young=false){
 const origin=mesh.n;
 patchGrid(72,125,(u,t)=>{
  let z=mix(-11.96,12.164,t),a=u*TAU;
  let [p,g,d,edge,r,bill]=backSample(z,a);
  let c=cos(a),s=sin(a),speckle=.142*sin(z*1.647+a*6.13)+.078*sin(6.79*z-3.121*a);
  let white=smooth(-.48,-.853,c+speckle*.874+.217*smooth(-2,-7,z))*(.364+.62*smooth(-8,6.2,z));
  let skin=blend(blueBlack,greyBack,.613+.21*c+.164*cos(4.1*a+z*.164));
  skin=blend(skin,0x919b92,smooth(.69,.826,noise(t*51,u*36))*.51);
  skin=blend(skin,brineWhite,clamp(white+.108*g,.0,.957));
  if(young)skin=blend(skin,0x7794a0,.207);
  skin=tint(skin,(1-g*.421*(1-d))*(1-.71*bill*r));
  return [p,skin,SALT_SKIN,u*4,t*7,.873+.096*c]
 },true);
 let bodyEnd=mesh.n;
 for(let s of [-1,1]){
  rorqualHead(s,young);rorqualFluke(s,young)
 }
 // Back fin with a serrated, hooked trailing edge.
 const back=[[0,-4.121,1.461,1.311,.244],[.223,-4.174,1.879,.902,.176],[.555,-4.628,2.223,.466,.104],[.807,-5.017,2.467,.189,.068],[1,-5.406,2.501,.029,.015]];
 patchGrid(16,14,(u,t)=>{
  let [z,y,w,d]=shapeAt(back,t),a=TAU*u;
  return [[d*sin(a),y,z+w*cos(a)],tint(greyBack,1.011-.303*t),SALT_SKIN,u,t,.81]
 },true);
 // Separate fin streams allow a shoulder roll without a seam opening in the chest.
 mesh.finStart=mesh.n;
 rorqualFin(-1,young);rorqualFin(1,young);
 mesh.specimen={origin,bodyEnd,young}
}
// The mature cow and her calf follow nested tracks in deep water beyond the cliff.
// Positive inclination raises the jaw. Impulse is followed by a free ballistic arc, then drag.
const diveCues=[
 [-.01,-1.697,.023,.081,0],[.561,-1.514,.024,.072,0],[1.328,-1.372,-.019,.053,0],[2.234,-1.313,-.149,.064,.112],
 [3.547,-2.431,-.417,.073,.421],[4.16,-4.313,-.633,.054,.137],[5.317,-7.469,-.689,.124,.116],
 [6.422,-9.622,-.107,.221,.046],[7.433,-11.85,.646,.157,.042],[8.144,-12.237,1.021,.059,.074],[8.656,-10.524,1.221,.0,.082],
 [9.272,-6.699,1.143,-.061,.071],[10.044,.816,.969,-.124,.0],
 [10.469,3.907,.887,-.31,.03],[11.041,5.321,.713,-.774,.06],[11.67,3.513,.376,-1.28,.141],
 [12.287,-1.9,-.187,-1.809,.194],[12.992,-4.036,-.423,-1.746,.126],[14.53,-5.531,-.303,-1.12,.0],
 [16.72,-4.462,.183,-.603,.0],[18.713,-2.271,.161,-.187,.0],[20.411,-1.566,.057,-.064,.0],
 [21.856,-1.391,-.009,.062,.0],[24.381,-1.482,-.06,.176,.072],[25.768,-1.644,-.187,.221,.311],
 [27.31,-2.391,-.414,.103,.5],[28.692,-4.183,-.542,.036,.421],[30.147,-7.497,-.614,.021,.256],
 [31.223,-8.614,-.093,.196,.021],[32.415,-7.721,.386,.547,.0],[33.87,-4.66,.597,.839,.0],
 [35.161,-1.949,.228,1.071,.037],[36.968,-1.429,.026,1.304,.0],[38.776,-1.381,.006,1.087,.0],
 [40.311,-1.404,-.05,.634,.0],[41.857,-1.64,-.049,.177,.115],[42.83,-2.519,-.21,.013,.218],
 [44.146,-3.235,.03,-.142,.086],[46.434,-2.056,.083,.039,0],[47.995,-1.697,.023,.081,0]
];
let trackEpoch=0,livingWhales=[],saltBirth=-100,glassWatch=null;
function dolphinClock(t=time){return ((t-trackEpoch)%96+96)%96}
function whaleStep(t,young=false,avoid=true){
 const phase=(t+96-(young?3.872:0))%96,f=phase%48;
 const u=(t-10.924)*TAU/96,theta=u+.088*sin(2*u)+(young?-.096:0);
 const K=young?.573:1.066;
 let [y,incline,bank,flex]=shapeAt(diveCues,f);
 let xRadius=young?8.108:24.917,zRadius=young?55.07:76.844;
 let first=phase<48,breach=first||young,flipping=f>=8.121&&f<13.891;
 if(breach&&f>9.941&&f<12.282){
  let delta=f-11.041;
  let exact=5.32-4.905*delta*delta/K;
  if(young)exact=4.944-4.905*delta*delta/.829;
  y=mix(y,exact,smooth(9.941,10.193,f)*smooth(12.282,11.989,f))
 }
 if(!breach&&f>6.42&&f<16.722){
  let s=clamp((f-6.42)/10.302),h=sin(s*PI);
  y=mix(-9.622,-4.462,s)+5.86*h;
  incline=mix(-.107,.183,s)+.131*sin(s*TAU);
  bank=.136-.921*h
 }
 const speed=t*(TAU/96)*(young?35:24)+Number(young)*2.616;
 const x=361.721-xRadius*cos(theta),z=54.26+zRadius*sin(theta);
 const dx=xRadius*sin(theta),dz=zRadius*cos(theta),yaw=atan2(dx,dz);
 let submerge=0;
 // The skiff always has priority. At a great distance the young animal stays inside
 // its parent's track. At close range both cut under the hull before they overlap.
 if(avoid&&sailing){
  let d=hypot(sailing.x-x,sailing.z-z);
  submerge=smooth(22.916*K+1.79,15.66*K+2.53,d);
 }
 y=y*K-(flipping&&breach?.051:.113)+.063*sin(speed*.714);
 y=mix(y,min(y,-K*17.493),submerge);
 let bend=clamp(xRadius*zRadius/pow(dx*dx+dz*dz,1.5),.0,.13);
 const lift=breach?smooth(8.0,10.11,f)*smooth(14.449,12.286,f):0;
 let wave=.31+.18*smooth(3.618,5.769,f)*smooth(9.87,8.61,f)+.129*abs(incline);
 const lead=clamp((y+K*4.34)/(4.151*K))*(1-submerge);
 return {x,y,z,K,theta,t,phase,f,young,speed,yaw,incline,bank,flex,wave,bend,lift,avoid:submerge,lead,breach,turn:sin(yaw),ahead:cos(yaw),key:young?'calf':'cow'}
}
function swimmingPose(w){
 const {x,y,z,K,speed,yaw,incline,bank,flex,wave,bend,lift}=w;
 const start=144,N=270;
 let B=Array(N);
 for(let j=0;j<N;j++){
  let z=(j-start)*.1,tail=smooth(1.49,-11.183,z),k=smooth(-8.23,-11.041,z);
  let wiggle=sin(speed+z*.343);
  let a=yaw+bend*clamp(z,-10,9)*.412+.136*tail*cos(speed*.68+.167*z);
  let b=incline+tail*(.174+wave*wiggle-.096*lift)-flex*1.73*tail+.423*k*cos(speed+z*.383);
  let roll=bank+.077*cos(.769*speed-.106*z)-.2*bank*tail+.087*wiggle*k;
  let m=pose(null,0,0,0,a,-b,roll);
  B[j]=m
 }
 let centre=B[start];centre[9]=x;centre[10]=y;centre[11]=z;
 for(let s of [-1,1])for(let j=start+s;j>=0&&j<N;j+=s){
  const m=B[j],p=B[j-s];
  m[9]=p[9]+s*.05*K*(m[6]+p[6]);m[10]=p[10]+s*.05*K*(m[7]+p[7]);m[11]=p[11]+s*.05*K*(m[8]+p[8])
 }
 w.spine=B;
 w.anchor=(X,Y,Z)=>{
  let m=B[clamp(round(Z*10)+start,0,N-1)];
  return [m[9]+(m[0]*X+m[3]*Y)*K,m[10]+(m[1]*X+m[4]*Y)*K,m[11]+(m[2]*X+m[5]*Y)*K]
 };
 return w
}
function skinWhale(w,L=mesh){
 const {spine:B,speed:th,K,lift}=w,M=animal('rorqual_'+w.key,()=>greyModel(w.young));
 const n=L.n,k0=L.t,F=M.f,o=M.b;
 if((M.n+n)*7>L.f.length){let b=L.b;L.init(max(2*L.n,M.n+n+128));L.b.set(b)}
 if(M.t+k0>L.i.length){let a=L.i;L.i=new Uint32Array(max(k0+M.t+256,L.i.length*2));L.i.set(a)}
 const V=L.f,C=L.b;
 for(let k=0,j=0,t=n*7;k<M.n;k++,j+=7,t+=7){
  let x=F[j],y=F[j+1],z=F[j+2];
  const b=j*4+20,d=t*4+20;
  let u=o[b]-128,v=o[b+1]-128,h=o[b+2]-128;
  if(k>=M.finStart){
   // Lift each pectoral from the shoulder. The calf makes more frequent strokes.
   let sign=x<0?-1:1,dist=abs(x)-1.78;
   let theta=sign*(.246*sin(.791*th+sign*.68+.122*dist)+.317*lift+.172*sin(.389*th+sign));
   let c=cos(theta),s=sin(theta),a=sign*dist;
   x=1.78*sign+c*a-s*(y+.389);y=-.389+s*a+c*(y+.389);
   let Q=u;u=c*u-s*v;v=s*Q+c*v
  }
  let r=clamp(z*10+144,0,B.length-1.001),j0=r|0,m=B[j0],q=B[j0+1],f=r-j0;
  let AX=m[0]+f*(q[0]-m[0]),AY=m[1]+f*(q[1]-m[1]),AZ=m[2]+f*(q[2]-m[2]);
  let BX=m[3]+f*(q[3]-m[3]),BY=m[4]+f*(q[4]-m[4]),BZ=m[5]+f*(q[5]-m[5]);
  V[t]=m[9]+f*(q[9]-m[9])+(AX*x+BX*y)*K;
  V[t+1]=m[10]+f*(q[10]-m[10])+(AY*x+BY*y)*K;
  V[t+2]=m[11]+f*(q[11]-m[11])+(AZ*x+BZ*y)*K;
  V[t+3]=F[j+3];V[t+4]=F[j+4];
  C[d]=clamp(128+AX*u+BX*v+m[6]*h,1,255);
  C[d+1]=clamp(128+AY*u+BY*v+m[7]*h,1,255);
  C[d+2]=clamp(128+AZ*u+BZ*v+m[8]*h,1,255);
  C[d+3]=o[b+3];C[d+4]=o[b+4];C[d+5]=o[b+5];C[d+6]=o[b+6];C[d+7]=o[b+7]
 }
 for(let j=0;j<M.t;j++)L.i[k0+j]=n+M.i[j];
 L.t+=M.t;L.n+=M.n
}
function tailsAt(t){
 return [swimmingPose(whaleStep(t)),swimmingPose(whaleStep(t,true))]
}
function swimmingBay(){
 let t=dolphinClock();litWhales=0;
 if(!glassWatch&&(cam.x<114||dd(cam.x,cam.z,361.7,54)>287*287||!characterVisible({x:361.72,y:3,z:54.26},79)))return;
 livingWhales=[];
 for(let calf of [false,true]){
  let w=whaleStep(t,calf);
  if(!characterVisible(w,23)||dd(cam.x,cam.z,w.x,w.z)>273*273)continue;
  livingWhales.push(swimmingPose(w))
 }
 for(let w of livingWhales){
  if(w.y> -11*w.K&&abs(w.x-cam.x)<356){litWhales++;skinWhale(w)}
  if(typeof wakeAtSea==='function')wakeAtSea(w)
 }
}
