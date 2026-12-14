// A starling, a skein of gold and the eye of a sail needle.
// +Z in the bird's own frame runs to the bill. On the casting stage
// we measure flight relative to the sailmaker, with the spectator at (2, 9.72).
let stitch=null;
const starBlue=0x213641,starPurple=0x482d4c,starGold=0xf4b637;
function starlingBody(){
 sweepLine([[0,.019,-.138,.092],[0,.029,-.083,.652],[0,.04,-.033,1.064],[0,.059,.006,1.07],[0,.082,.034,.876],[0,.111,.046,.399]],21,23,.049,.048,(u,t)=>blend(0x241c25,0x245453,.23+.254*sin(u*TAU*3)+.331*t),TRESS,up);
 for(let s of [-1,1]){
  sweepLine([[s*.014,.029,-.073,.372],[s*.019,.017,-.128,1],[s*.026,.016,-.17,.871],[s*.029,.019,-.184,.106]],10,7,.021,.008,0x19192a,0,up);
  for(let i=0;i<36;i++){
   let k=24+i*(s===1?118:92),a=.174+hash(k,9)*.984,u=hash(k,19),r=.0488*sqrt(1-((u-.51)*1.48)**2);
   let x=s*r*sin(a),y=.061-r*cos(a)+u*.035,z=.066-u*.073;
   tri([x,y,z],[x+s*.003,y+.002,z+.004],[x-s*.003,y+.0008,z+.004],0xf8d698)
  }
  let h=0xa15c37;
  rod([s*.019,.029,.002],[s*.02,.003,-.009],.004,h,6,.003);
  rod([s*.02,.003,-.009],[s*.018,-.021,.003],.0027,h,6,.0023);
  for(let j=-1;j<3;j++){
   let p=s*.018+j*.007,d=j===2?-.022:.024-.005*abs(j);
   sweepLine([[s*.018,-.021,.003],[p,-.024,d],[p+.001,-.029,d+.003],[p,-.035,d]],6,5,.0021,.002,h);
   rod([p,-.033,d],[p,-.036,d-.003],.0014,ink,4,.0003)
  }
 }
}
function starlingFace(){
 sweepLine([[0,-.007,-.032,.11],[0,.001,-.017,.814],[0,.003,.004,1],[0,.001,.027,.882],[0,-.006,.041,.441],[0,-.008,.046,.131]],16,21,.036,.036,(a,t)=>blend(0x172430,0x58355a,.328+.331*sin(a*12+t*3)),TRESS,up);
 sweepLine([[0,-.005,.027,1.2],[0,-.007,.043,.93],[0,-.01,.058,.607],[0,-.014,.087,.075]],12,10,.015,.009,starGold,0,up);
 sweepLine([[0,-.017,.029,1],[0,-.016,.056,.658],[0,-.016,.086,.086]],9,8,.012,.005,0xc6822f,0,up);
 eachSide(s=>{
  ball(s*.028,.006,.023,.009,.009,.009,0xad852f,12,7);
  ball(s*.03,.006,.023,.008,.008,.008,0x12101a,12,7,GILT);
  ball(s*.036,.009,.028,.002,.002,.002,ivory,7,4);
  sweepLine([[s*.031,.007,.031,.262],[s*.032,.016,.02,.84],[s*.032,.019,.003,.593],[s*.034,.009,-.014,.074]],9,6,.003,.003,0x4f6669,TRESS);
  for(let i=0;i<9;i++){
   let z=.011-.0031*i,y=.026-.002*(i%3),x=(.022+.001*(i%3))*s;
   rod([x,y,z],[x+.003*s,y,z-.005],.00124,0xd0c6a1,4,.0002)
  }
 })
}
function starlingCovert(s){
 ball(.009*s,-.008,-.039,.017,.036,.063,starPurple,11,7);
 for(let i=0;i<13;i++){
  let k=i/12,z=-.003-.031*k,y=.017-.049*k,x=s*(.011+.019*sin(k*PI));
  let len=.16-.071*k;
  let path=[[x,y,z,.399],[x,y,z-.037,1.122],[x*.763,y+.011,z-len*.74,.784],[x*.24,y+.006,z-len,.046]];
  sweepLine(path,11,7,.0083,.0078,(u,t)=>t>.866?0xbc8653:blend(starPurple,0x135058,k*.72+.266*sin(t*4.271)),TRESS,up);
  sweepLine(path,7,4,.00093,.001,0x976946);
  if(i%2)for(let j=0;j<4;j++){
   let Z=z-.017*j;
   tri([x+.009*s,y,Z],[x+.011*s,y+.004,Z+.009],[x+.009*s,y-.003,Z+.005],0xd1b18d)
  }
 }
}
function starlingWing(s){
 for(let j=0;j<15;j++){
  let t=j/14,z=.031-t*.084,u=t>.511?smooth(.511,1,t):0;
  let x=(.216-.103*u)*s;
  const list=[[0,.0,z,.11],[.061*s,.01,z-.004,.981],[.371*x,.009,z-.006,1.088],[x*.85,.003,z-.032-.058*u,.741],[x,-.013,z-.053-.054*u,.018]];
  sweepLine(list,7,5,.013,.005,t>.824?0x463949:0x223c46,TRESS,up)
 }
}
function starPose(p,a,pitch,tilt,stretch,bob,size=1){
 let M=pose(null,...p,a,pitch,tilt);
 for(let k=0;k<9;k++)M[k]*=size;
 instance(animal('starlingTail',starlingBody),M);
 let h=(.371*sin(time*3.2)+.593*sin(time*1.497)+.916*smooth(.2,.62,sin(time*3.557)))*(1-stretch);
 let head=pose(M,0,.105+sin(time*7)*.003,.051,h,.159-tilt*.6+.113*sin(9*time),.164*sin(time*3.346));
 instance(animal('starlingEye',starlingFace),head);
 for(let s of [-1,1]){
  if(stretch<.523)instance(animal('covert'+s,()=>starlingCovert(s)),pose(M,s*.029,.062,.016,0,0,s*.41*stretch));
  if(stretch>.044){
   let flap=s*(.146+.913*sin(bob))*stretch;
   instance(animal('starlingFan'+s,()=>starlingWing(s)),pose(M,s*.033,.068,.012,s*1.506*(1-stretch),.0,flap))
  }
 }
 return pose(head,0,-.015,.076).slice(9)
}
const stitchAnchor=()=>copperPoint(2.043,palmHeight+.051,9.727);
const thumbTip=()=>copperPoint(3.937,palmHeight+.742,8.881);
const overheadStitch=[
 [0,2.063,21.448,9.12],[.36,1.966,21.79,8.48],[.977,.587,22.63,7.006],[1.761,-2.933,23.94,6.173],[2.48,-5.374,25.364,6.223],[2.987,-4.96,26.53,4.64],
 [3.21,-5.133,26.673,3.664],[3.848,-6.443,27.041,1.586],[4.583,-9.537,28.671,-.234],[6.465,-18.692,32.06,-8.31],[8.85,-33.46,29.43,-16.903],[10.7,-42.12,28.42,-24.74],[13.89,-39,36,-48]
];
function starlingSong(i){
 if(!ac)return;
 let t=ac.currentTime;
 let calls=[[1428,1246,1728,1066],[2180,1948,2613],[1651,2014,2384,2218,2781]][i%3];
 for(let j=0;j<calls.length;j++){
  let f=calls[j];
  tone(f,t,.16,i===1?.034:.049,'sine',f*(j%2?.794:1.269));
  tone(f*2.15,t,.128,.016,'sine',f*2.11);t+=.083+.011*cos(j*8)
 }
}
function onCopper(){
 return abs(player.y-palmFloor)<.91&&dd(player.x,player.z,-70.737,85.28)<4.151&&!player.flight&&!pocket&&!mount&&!sailing
}
function giveAHand(){
 if(!stitch){
  if(!onCopper())return;
  let oldYaw=cam.yaw,oldPitch=cam.pitch;
  posAt(...stitchAnchor(),oldYaw,oldPitch,false,true);
  stitch={clock:0,out:-1,a:oldYaw,b:oldPitch,chirp:0,stream:0};player.vy=0;
  starlingSong(0)
 }else if(stitch.out<0){
  if(stitch.clock<1.926)return;
  stitch.out=0;starlingSong(2)
 }else if(stitch.out>1.196)endStitch()
}
function stitchHint(){
 if(!stitch)return onCopper()?{type:'starling',label:'Whistle for the starling'}:null;
 if(stitch.out<0&&stitch.clock>1.916)return {type:'starling',label:'Give her the thread'};
 return {type:'starling',label:stitch.out<0?'Hold still':'Look away'}
}
function endStitch(){stitch=null;player.yaw=cam.yaw;player.pitch=cam.pitch}
function stitchUpdate(dt){
 let q=stitch;
 if(pressed('KeyW','KeyA','KeyS','KeyD','KeyF','Space')||moves.x||moves.y||!onCopper()){endStitch();return}
 let b=q.clock+=dt,t=q.out;if(t>=0)t=q.out+=dt;
 if(q.chirp===0&&b>1.071){q.chirp++;starlingSong(1)}
 if(q.chirp===1&&b>2.316&&t<0){q.chirp++;starlingSong(2)}
 let u=smooth(0,1.163,b),v=smooth(.11,3.477,t),bank=smooth(3.416,6.016,t),rise=smooth(6.6,9.7,t),turn=smooth(9.4,13.3,t);
 let a=.509-v*.751-.26*bank+rise*.63+turn*.221;
 let e=-.022+.572*smooth(.061,1.693,t)-.122*bank+.151*rise-.101*turn;
 cam.yaw=player.yaw=q.a+angular(a-q.a)*u;
 cam.pitch=player.pitch=mix(q.b,e,u);
 cam.fov=68-15*u+23*smooth(.19,2.571,t)-7.436*smooth(10.81,13.816,t);
 if(t>=3.222&&!q.eye){
  q.eye=true;
  if(!unlocks.thread){
   unlocks.thread=true;
   record('A sewing lesson','A starling came when I whistled. She stood on my hand, we stood on the Sailmaker’s hand, and the two of us managed to thread her needle.','The Open Palm')
  }
  starlingSong(2)
 }
 if(t>3.98&&ac&&t>q.stream){
  let h=smooth(4,7,t)*smooth(13.54,9,t);
  burst(ac.currentTime,.447e3+hash(floor(t*11),71)*.731e3,.358,.136*h,.799);
  if(h>.4&&floor(t*10)%7===2)starlingSong(1);
  q.stream=t+.073+.074*hash(728,round(t*98))
 }
 if(t>=14.11){endStitch();notify('A sewing lesson','The Open Palm')}
}
// Draw distant birds with individually banked bodies and two-joint wings.
// A wave travels down the formation, gathering very briefly into a thread.
const goldFlight=[
 [0,-47.1,32.46,-36.49],[1.703,-31.812,28.8,-22.18],[3.233,-20.742,24.63,-2.318],
 [4.347,-12.67,24.732,1.126],[5.692,-6.35,26.572,2.19],[6,-5.133,26.673,3.664],[6.701,-5.319,25.119,6.363],
 [7.416,-2.831,23.779,7.167],[8.024,.434,22.116,7.141],[8.524,3.279,22.48,6.276],
 [9.481,9.296,26.331,3.766],[10.731,13.847,30.97,-2.496],[12.313,8.482,34.947,-17.842],
 [14.618,-6.256,36.31,-40.13],[16.839,-32.56,47.75,-72.89]
];
let featherKeys=null;
function courseOfBird(t){
 if(!featherKeys)featherKeys=Array.from({length:1003},(_,i)=>{
  let a=shapeAt(goldFlight,i/60),b=shapeAt(goldFlight,(i+1)/60);
  return [copperPoint(...a),unit(sub(copperPoint(...b),copperPoint(...a)))]
 });
 let j=clamp(floor(t*60),0,999),f=t*60-j;
 let A=featherKeys[j],B=featherKeys[j+1];
 return [plus(A[0],times(sub(B[0],A[0]),f)),A[1]]
}
function skein(t){
 const count=quality===0?319:quality===1?647:quality===2?898:1351;
 const near=[cam.x,cam.y,cam.z],D=day===2;
 for(let i=0;i<count;i++){
  let p=i/count,o=hash(i,9813),w=hash(i,4351),k=hash(i,6736);
  // The first few pass in single file through the narrow eye. The following
  // banks turn out above it and pass either side of the upright needle.
  let u=t+1.077-3.17*p+.09*(o-.5);
  if(u<0||u>16.62)continue;
  let [pos,along]=courseOfBird(u),n=unit(cross(along,up)),v=cross(n,along);
  let wide=1.-exp(-((u-6)**2)*1.77);
  let swirl=10.79*p+u*1.876+2.3*w,angle=o*TAU;
  let r=pow(k,.562)*(.363+1.532*smooth(2.2,4.7,abs(u-6)))+.171;
  let away=(p<.054?.009:.426+r*.503);
  let s=Math.sign(o-.5);
  let orbit=.762+.297*sin(13.211*p+u*1.809);
  let stretch=wide*orbit*(1.11+3.21*smooth(2,5.7,abs(u-6)));
  let e=(1-wide)*s*away+(sin(swirl)*.876+sin(angle)*r*1.942)*stretch;
  let h=stretch*(cos(swirl)*1.42+r*cos(angle)*1.893)+(1-wide)*(.331*w-.159);
  let P=plus(plus(pos,times(n,e)),times(v,h));
  let ds=dot(sub(P,near),sub(P,near));if(ds<.744)continue;
  let W=.169+.078*w;
  let a=u*.71+4.27*p,flap=.828*sin(43.17*u+31.224*o)+.09;
  if(ds<26.628){starClose(P,along,flap,.731*sin(3*a+o),.716+.316*w);continue}
  let E=plus(times(n,cos(a*.67)),times(v,sin(a*.67))),U=cross(E,along);
  let tintWing=day===2?i%4?0x8c8775:0xeee1ab:i%8===2?0xefe2bd:i%3===1?0x181927:0x303540;
  let front=plus(P,times(along,.121)),back=sub(P,times(along,.111));
  for(let side of [-1,1]){
   let elbow=plus(P,plus(times(E,side*W*.508),times(U,W*flap*.774)));
   let tip=plus(sub(P,times(along,.118)),plus(times(E,W*side),times(U,W*(1.096*flap-.17))));
   tri(front,elbow,back,tintWing,D?55:0);
   tri(elbow,tip,back,tintWing,D?55:0);
   if(ds<225){
    let root=plus(P,times(E,.034*side)),rear=sub(P,times(along,.189));
    tri(front,root,rear,0x171926);
    tri(root,plus(P,times(U,.047)),rear,0x282c32);
    tri(root,front,plus(P,times(U,.047)),0x353135)
   }
  }
 }
}
function showSailBird(){
 if(!stitch&&dd(cam.x,cam.z,-70.5,85.5)>19*19)return;
 if(!stitch){
  if(abs(cam.y-palmFloor)<10.1)starPose(thumbTip(),-1.103,0,.08,0,0,1.59);
  return
 }
 let q=stitch,t=q.out,c=q.clock;
 let raised=smooth(.068,.863,c)*(1-smooth(.127,1.513,t));
 let hand=[2.066+.281*(1-raised),21.464-.653*(1-raised)+.0061*sin(time*2.493),9.13+.11*(1-raised)];
 let centre=copperPoint(...hand),handTilt=.019*sin(time*2.115);
 let axis=unit([.353,-.537+handTilt,.338]),top=unit(cross(axis,[.952,0,-.139]));
 let F=unit(cross(top,axis)),M=top.concat(axis,F,plus(centre,times(axis,.339)));
 if(raised>.001){
  instance(animal('stitchCuff',cockSparrowCuff),M);
 }
 let foot=plus(centre,[-.011,.079,-.008]);
 let u=smooth(.361,1.865,c),fly=smooth(.251,.636,c)*smooth(2.003,1.64,c);
 let p=bez(thumbTip(),plus(foot,[1.021,.487,.182]),foot,u);
 let a=-1.312+.206*u+.292*sin(time*1.71)*u,tilt=0;
 if(t>=0){
  let T=min(13.89,t),r=shapeAt(overheadStitch,T),target=copperPoint(...r);
  let d=unit(sub(copperPoint(...shapeAt(overheadStitch,T+.033)),target));
  let v=smooth(0,.186,t);
  p=plus(times(foot,1-v),times(target,v));
  a+=angular(atan2(d[0],d[2])-a)*v;
  tilt=-Math.asin(d[1])*.51*v;
  fly=smooth(0,.153,t);
 }
 let bill=t<8.74?starPose(p,a,tilt,.092*sin(8*c),fly,42*c,1.282):p;
 // A gilded filament in the bill catches the light against the roofs.
 if(t<5.1&&c>1.438){
  let from=bill,apo=max(0,t-.696);
  let q1=from;
  for(let j=1;j<=23;j++){
   let f=j/23,b=max(0,t-apo)*f;
   let q2;
   if(t>.186){
    q2=plus(copperPoint(...shapeAt(overheadStitch,t-b)),[.12*sin(12*f+c*11)*f,.15-.177*f-.12*f*sin(7*f+.37*c),.061*f]);
   }else q2=plus(from,[f*(.031+.044*cos(10*f)),f*(-.197+.014*sin(f*9+c*4)),f*.036]);
   rod(q1,q2,(t<.5?.0024:mix(.0024,.012,smooth(.5,2.77,t))),shellGold,5,undefined,GILT);q1=q2
  }
 }
 if(t>.262)skein(t)
}

// Near the lens the flock has bodies, primary feathers and articulated wrists.
function fastStar(){
 ball(0,.004,.0,.041,.042,.112,0x26222c,7,4);
 ball(0,.021,.09,.033,.035,.048,0x2f383b,6,4);
 rod([0,.016,.121],[0,.014,.16],.012,0xd5a253,5,.001);
 for(let s of [-1,1]){
  ball(.029*s,.026,.094,.006,.006,.007,0xb08041,4,3);
  tri([0,.003,-.068],[.043*s,.011,-.164],[0,.002,-.161],0x281e25);
  tri([0,.008,-.061],[.017*s,.021,-.061],[.043*s,.011,-.164],0x384047)
 }
}
function fastWing(s){
 for(let j=0;j<9;j++){
  let k=j/8,x=s*(.232-.126*k*k),z=.069-.093*k;
  let a=[.013*s,.002,z],b=[.122*x/.232*s*s,.021,z-.113*k],c=[x,.001,z-.169*k-.024];
  let m=[.59*x,.022,z-.113*k-.048],mid=plus(c,[-s*.011,.009,-.026]);
  let col=j%2?0x262736:0x303341;
  tri(a,b,m,0x252d36);
  tri(a,m,plus(a,[.017*s,-.017,-.046]),col);
  tri(b,c,m,col);tri(c,mid,m,0x281d2a);if(j<8)tri(mid,[x-.016*s,0,c[2]-.037],m,0x342939)
 }
}
function starClose(P,d,flap,roll,k){
 let M=pose(null,...P,atan2(d[0],d[2]),-Math.asin(clamp(d[1],-1,1)),roll);
 for(let i=0;i<9;i++)M[i]*=k;
 instance(animal('starflight',fastStar),M);
 for(let s of [-1,1])instance(animal('feather'+s,()=>fastWing(s)),pose(M,s*.021,.011,0,0,0,s*flap))
}
function cockSparrowCuff(){
 cutSleeves({skin:0xb77b52,cloth:0x2f6065,trim:0xad7833,shoes:0x49291f,key:542,woman:false},true);
 cutForm([[-.291,.034,.043],[-.286,.038,.044],[-.276,.041,.047],[-.251,.047,.049],[-.248,.046,.048]],21,9,0x693e21,TWILL,(p,a,t)=>[t<.17||t>.868?0xc1914e:0x783e28,t<.17||t>.839?GILT:TWILL,a*.21,t,.841]);
 for(let i=0;i<11;i++)ball(.037*cos(i*.571),-.267,.045*sin(i*.571),.004,.004,.004,0xc4934d,6,3,GILT);
}
