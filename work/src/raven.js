// A tracking camera flies with the bird. Positions share a continuous
// cubic tangent at every key, including the swing out over the ships.
const mailRoute=[
 [0,241.826,91.864,40.56],[1.92,229,93.012,42.71],[4.23,187,99.25,46.53],
 [6.51,148,86.18,61.17],[8.6,112,82.69,84.2],[10.81,71,59.42,90.42],
 [12.75,38,46.56,103],[14.51,7.51,36.9,125],[16.81,-5.46,32.11,162],
 [18.68,-18.17,32.25,196.6],[21,-22,29.45,236.58],[23.53,5,21.83,264.07],
 [25.32,36.05,16.91,261.59],[27.02,51.421,16.12,241.85],[28.66,50.326,18.8,224.715]
];
let followingRaven=null;
const mailLength=mailRoute.at(-1)[0];
function ravenPoint(seconds){
 const P=mailRoute;
 let k=1;while(k<P.length-1&&P[k][0]<seconds)k++;
 let a=P[k-1],b=P[k],l=P[max(0,k-2)],r=P[min(P.length-1,k+1)];
 let dt=b[0]-a[0],u=(seconds-a[0])/dt;
 let out=[];
 for(let j=1;j<4;j++){
  let s=(b[j]-l[j])*dt/(b[0]-l[0]),t=(r[j]-a[j])*dt/(r[0]-a[0]);
  out.push(mix(a[j],b[j],u*u*(3-2*u))+u*(1-u)*((1-u)*s-u*t))
 }
 return out
}
function ravenBearing(t){
 let v=sub(ravenPoint(t+.064),ravenPoint(t-.064));
 return atan2(v[0],v[2])
}
function followMail(){
 setMode('raven');
 followingRaven={sec:0,angle:0,bob:0,home:{...cam},cue:-1};
 shadowTick=-1;chime(.69);showBirdFlight(0);
}
function closeMail(){
 if(!followingRaven)return;
 Object.assign(cam,followingRaven.home);followingRaven=null;
 let Q=unlocks.knots?null:meetingSpot(rym);
 if(Q)visitSite(Q,true);else visitSite(harboured[7].board,true);
 targetSite=null;resumeGame();notify('Little Blue',unlocks.knots?'The raven folds its wings.':'Speak to Rym Rose about the bond.');chime(.86)
}
function showBirdFlight(dt){
 const state=followingRaven,t=state.sec+=dt;
 if(t>=mailLength){closeMail();return}
 let [x,y,z]=ravenPoint(t),v=sub(ravenPoint(t+.14),ravenPoint(t-.14)),a=atan2(v[0],v[2]),pitch=atan2(v[1],hypot(v[0],v[2]));
 let roll=clamp(-angular(ravenBearing(t+.52)-ravenBearing(t-.52))*1.238,-.827,.827);
 let rhythm=.5+.5*cos(2.5*t),flap=mix(.13,1,max(1-smooth(1.1,3.89,t),smooth(24.2,27.31,t),smooth(.36,1,rhythm)));
 let phase=t*19.51+.748*sin(t*2.16),bob=-.052*flap*sin(phase);
 state.body=[x,y+bob,z,a,-pitch,roll,flap,phase];
 // The opening view is level with the parapet. As we dive, widen the angle of view.
 let orbit=-.941*(1-smooth(0,4.28,t))+.54*sin(.49*t)*smooth(2,8,t)+.61*smooth(25,28,t)+state.angle;
 let lift=.185+.573*smooth(2.57,8.28,t)+.583*smooth(13.5,14.93,t)-.39*smooth(19.34,22.5,t);
 let d=2.03+1.16*smooth(1.87,8.2,t)+.63*sin(t*.704)*smooth(4,8,t)-.59*smooth(20,27,t);
 let eye=[x-d*sin(a+orbit),y+lift-.36*pitch,z-d*cos(a+orbit)];
 let left=angular(ravenBearing(t+.68)-a);
 let target=[x+sin(a+left)*.271,y+.082+pitch*.278+.131*cos(.757*t),z+cos(a+left)*.271];
 let look=sub(target,eye);
 Object.assign(cam,{x:eye[0],y:eye[1],z:eye[2],yaw:atan2(look[0],-look[2]),pitch:atan2(look[1],hypot(look[0],look[2])),fov:41.867+14*smooth(2.1,8,t)-8.64*smooth(22,28,t)});
 let cue=[0,4.71,10.75,17.31,21.51,25.4].filter(u=>u<t+.002).length-1;
 if(state.cue!==cue){
  state.cue=cue;
  $('#flightName').textContent=['The Ravenry','Aegon’s Hill','The port ward','River Gate','Blackwater Bay','Little Blue'][cue];
  if(ac&&prefs.audio&&prefs.music){
   const f=[146.83,195.99,220,164.814,195.99,146.83][cue],now=ac.currentTime;
   let notes=[1,1.5,2,2.25,2,1.5];
   notes.forEach((k,j)=>tone(f*k,now+[0,.6,1.52,1.861,2.4,3.09][j],1.59,.043,j%2?'sine':'triangle',f*k,.279))
  }
 }
 $('#flightTrail').style.transform='scaleX('+t/mailLength+')';
 if(ac&&prefs.audio&&state.oldPhase!==undefined&&floor((phase-2)/TAU)>floor((state.oldPhase-2)/TAU)&&flap>.52)burst(ac.currentTime,648,.192,.068*flap);
 state.oldPhase=phase
}
function wingFeather(p,q,w,c,v=.012){
 // A curved spine with sloping vanes. Offset sides hook over their neighbours.
 let dx=q[0]-p[0],dz=q[2]-p[2],n=hypot(dx,dz)||1,f=[-dz*w/n,0,dx*w/n];
 let mid=plus(plus(p,times(sub(q,p),.62)),[0,.014,0]);
 let l=plus(mid,f),r=sub(mid,times(f,.71)),m=plus(mid,[0,v,0]);
 let b=plus(p,times(f,.46)),a=sub(p,times(f,.51));
 quad(a,r,m,p,c);quad(p,m,l,b,tint(c,1.139));tri(r,q,m,c);tri(m,q,l,tint(c,1.154))
}
function ravenRig(x,y,z,a,pitch,roll,flap,phase){
 const blue=0x191c2b,shade=0x0e101a,glint=0x263546;
 const M=pose(null,x,y,z,a,pitch,roll);
 instance(animal('corvid',()=>{
  ball(0,0,0,.103,.126,.216,blue,13,9);
  ball(0,.046,.153,.081,.093,.116,shade,14,9);
  for(let i=-4;i<=4;i++){
   let s=i/4;
   wingFeather([s*.058,.003,-.141],[s*.148,.017,-.428+.053*abs(s)],.038,i&1?shade:blue)
  }
  for(let s of [-1,1]){
   rod([.043*s,-.078,.013],[.054*s,-.117,-.13],.013,shade,7,.011);
   for(let i=-1;i<=1;i++)rod([.054*s,-.117,-.124],[.051*s+i*.018,-.111,-.196],.005,shade,5,.002)
  }
  rod([-.081,-.122,-.089],[.087,-.122,-.089],.022,cream,9);
  rod([-.016,-.122,-.089],[.014,-.122,-.089],.024,0x278553,9)
 }),M);
 const head=pose(M,0,.082,.191,-.18*roll+.045*sin(phase*.369),-.119+.058*flap*sin(phase),-.441*roll);
 instance(animal('corvid head',()=>{
  ball(0,.019,.034,.076,.076,.081,blue,14,9);
  rod([0,.029,.08],[0,.021,.168],.041,shade,9,.013);
  rod([0,.021,.168],[0,.003,.188],.013,shade,7,.001);
  rod([0,.006,.081],[0,.004,.177],.026,0x3b3937,9,.003);
  for(let s of [-1,1]){
   ball(.061*s,.036,.072,.013,.012,.014,ink,10,6);
   ball(.071*s,.041,.078,.004,.004,.004,ivory,6,4)
  }
 }),head);
 let T=pose(M,.011,-.112,-.12,.059*sin(phase),.197);
 for(let j=0;j<9;j++){
  instance(animal('ribbon tail',()=>box(0,-.003,-.021,.034,.006,.049,0x37a677)),T);
  T=pose(T,0,0,-.041,.13*sin(j*.75-phase*.58),.261*sin(j*1.077-phase*.639)-.037,.097)
 }
 for(let s of [-1,1]){
  let r=flap*sin(phase),recover=flap*max(0,cos(phase)),lift=flap*sin(phase-.72);
  let shoulder=pose(M,.064*s,.052,.058,s*(.147+.32*recover),-.082,s*(.184+r*.743-.171*s*roll));
  instance(animal('corvid elbow'+s,()=>{
   rod([0,0,0],[.19*s,.021,.044],.063,glint,9,.049);
   rod([.19*s,.021,.044],[.345*s,.004,.019],.049,blue,8,.028);
   for(let j=0;j<10;j++){
    let t=j/9,x=.342*t*s;
    wingFeather([x,.014,.029],[x*1.14,-.032,-.204+.033*t],.035,[blue,shade,0x1c2233][j%3]);
    wingFeather([x,.044,.057],[x*1.11,.019,-.09],.032,[0x23283a,0x1c2534][j%2])
   }
  }),shoulder);
  let wrist=pose(shoulder,.328*s,.005,.014,s*(-.09+.816*recover),.105*recover,s*(-.244+.824*(lift-r)-.48*recover));
  instance(animal('corvid primaries'+s,()=>{
   for(let j=0;j<10;j++){
    let k=j/9;
    let tip=[s*(.379-.28*Math.pow(k,2.07)),.029-.054*k,.044-.312*k];
    wingFeather([.019*s*(1-k),.003,-k*.146],tip,.035,[0x151927,0x232538,0x151a26,0x12202c][j%4],.009);
    wingFeather([0,.021,-k*.12],times(tip,.556),.031,j%2?glint:blue)
   }
  }),wrist)
 }
}
function mailFrame(dt){
 time+=dt;
 showBirdFlight(dt);if(!followingRaven)return;
 tickPeople(dt);render()
}
