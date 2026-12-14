// A playable ship in a trough of the reservoir. A player may take the helm
// or watch the same hull and rudder traverse the full course without input.
function carvePenny(){
 // Raised prow, sprung sheer, hollow hull, slatted sole and nailheads.
 let n=16;
 const section=(i,k)=>{
  let u=i/n,s=sin(PI*u),r=.014*(1-u)+.086*pow(max(0,s),.717);
  let w=[0,.67,.826,.983,1,.889,.836,0][k],y=[-.048,-.028,.004,.044,.057,.06,.022,.016][k];
  let f=.078*(1-s)*(1-.73*u)*(k===7?.36:1);
  return [r*w,y+f,(u-.544)*.489]
 };
 for(let i=0;i<n;i++){
  for(let s of [-1,1]){
   let P=(i,k)=>{let p=section(i,k);p[0]*=s;return p};
   for(let k=0;k<7;k++){
    let c=[walnut,0x387474,0xb45528,0x794125,paleMetal,0x503529,oak][k];
    quad(P(i,k),P(i+1,k),P(i+1,k+1),P(i,k+1),c,k===4?GILT:0)
   }
   rod(P(i,3),P(i+1,3),.003,brass,5,.003,GILT);
   ball(...P(i,3),.004,.004,.004,paleMetal,5,3,GILT);
   if(i>1&&i<n-2&&i%2===0){
    let a=P(i,7),b=P(i,5);
    rod(a,b,.006,0x643721,5)
   }
  }
  if(i>1&&i<n-2)box(0,.035,section(i,6)[2],.139*pow(sin(PI*i/n),.77),.004,.028,i%2?0xbf8059:0xc88f5f)
 }
 for(let i of [3,8,13])box(0,.048,section(i,4)[2],.151*pow(sin(i*PI/n),.61),.014,.038,walnut);
 box(0,.051,.207,.024,.011,.073,deepMetal);
 rod([0,.036,-.251],[0,.133,-.296],.013,bronze,7,.007,GILT);
 ball(0,.133,-.295,.016,.016,.019,paleMetal,8,4,GILT);
 drum(0,.05,-.211,.007,.071,7,brass,GILT);
 drum(0,.118,-.211,.019,.032,7,0xffbc59,FIRE);
 frustum(0,.149,-.211,.025,.019,.004,7,brass,GILT);
 // A penny pressed into the prow for luck.
 ball(0,.069,-.149,.026,.029,.007,0xe8ad4c,11,6,GILT);
 tideStar(0,.071,-.14,.022,7,0xffdc82,deepMetal,false)
}
function tinyBuoy(){
 let sig=0xffb240;
 lathe(0,-.067,0,[[0,.036],[.07,.071],[.116,.059],[.144,.044]],9,deepMetal);
 loop(0,.043,0,.062,.008,brass,11,GILT);
 drum(0,.051,0,.013,.221,7,bronze);
 drum(0,.171,0,.041,.11,8,sig,FIRE);
 for(let i=0;i<4;i++){
  let a=TAU*i/4;
  rod([.039*sin(a),.169,.039*cos(a)],[.039*sin(a),.287,.039*cos(a)],.0045,bronze,5)
 }
 frustum(0,.27,0,.059,.053,.012,8,brass,GILT);
 ball(0,.328,0,.014,.021,.014,0xffea9d,8,4,FIRE)
}
function toyLight(x,h,z,r,c,pulse=false){
 travellersLights.push({p:[x+toyX,h+poolSurface,z+toyZ],r,rgb:c,pulse})
}
function tinySailing(){
 if(!cisternInside(cam.x,cam.y-.16,cam.z)||cam.z>-71)return;
 if(unlocks.penny||pocket){
  for(let i=0;i<3;i++){
   let [x,z]=toyIsles[i];
   let done=unlocks.penny||(i===2?pocket?.lit.has(0):i===1?pocket?.lit.has(2):pocket?.lit.has(3));
   if(!done)continue;
   toyLight(x+.35,1.35,z-.251,2.79,[2.062,.918,.26],true);
   for(let k=0;k<47;k++){
    let t=fract(time*.256+k*.23641),r=.99*(1-.429*t),v=2.277*k+t*2.623;
    let s=.006*(.29+.71*sin(t*PI));
    ball(toyX+x+r*sin(v),poolSurface+.23+t*1.37,toyZ+z+r*.681*cos(v),s,s*1.732,s,0xff9c37,4,2,FIRE)
   }
  }
 }
 if(!littleVessel){
  littleVessel=model(carvePenny);nightBuoy=model(tinyBuoy);windPinion=model(makeTinySails)
 }
 let whirl=toyIsles[1],T=time;
 instance(windPinion,pose(null,toyX+whirl[0],poolSurface+.719,toyZ+whirl[1]+.343,0,0,T*.562));
 let q=pocket||{x:5.113,z:1.434,a:-PI*.5,v:0,list:0};
 let wave=sin(time*2.83+q.x*.61),h=poolSurface+.006*wave;
 let M=pose(null,toyX+q.x,h,toyZ+q.z,-q.a,.022*sin(T*2.34),.047*wave+q.list);
 instance(littleVessel,M);
 let X=q.x+.202*sin(q.a),Z=q.z-.202*cos(q.a);
 toyLight(X,.216,Z,.586,[1.028,.447,.107],true);
 if(abs(q.v)>.081)for(let s of [-1,1]){
  for(let k=0;k<19;k++){
   let f=fract(time*1.62+k*.269),r=(.081+.158*f)*s,d=(.082+f*.438)*q.v;
   let x=q.x+r*cos(q.a)-d*sin(q.a),z=q.z+r*sin(q.a)+d*cos(q.a);
   let a=.011*(1-.68*f);
   ball(x+toyX,poolSurface+.012*sin(f*PI),z+toyZ,a,.008,a,0xafd6c7,4,2,GILT)
  }
 }
 for(let [i,[x,z]] of lakeLamps.entries()){
  let caught=q.lit?.has(i),sub=caught?smooth(0,.49,time-q.lit.get(i))*.465:0;
  if(sub<.46){
   let y=.011*sin(T*2+i*3);
   instance(nightBuoy,pose(null,x+toyX,poolSurface+y-sub,toyZ+z,.047*cos(T+i),0,.09*sin(T+i)));
   toyLight(x,.217-sub,z,.81,[2.813,1.011,.261],true)
  }
  if(caught){
   let dt=time-q.lit.get(i);
   if(dt<1.021)for(let k=0;k<29;k++){
    let t=(dt+.01*hash(k,5)),r=.026+.386*t;
    let y=.201+t*(1.022+.668*hash(k,94))-2.199*t*t,s=.005*(1-t);
    if(y>0)ball(toyX+x+r*sin(k*1.179),poolSurface+y,toyZ+z+r*cos(k*1.179),s,1.8*s,s,0xffbe56,4,2,FIRE)
   }
  }else if(pocket&&!pocket.auto){
   let target=i===firstWick(),a=time*1.8+i;
   if(target){
    let t=poolSurface+.491+sin(a)*.046;
    for(let k=0;k<8;k++){
     let f=k*PI/4;
     let p=[toyX+x+.047*sin(f),t,toyZ+z+.047*cos(f)],r=[toyX+x+.047*sin(f+PI/4),t,toyZ+z+.047*cos(f+PI/4)];
     tri(p,r,[toyX+x,t+.09,toyZ+z],0xffcb69,FIRE);
     tri(r,p,[toyX+x,t-.09,toyZ+z],0xffa230,GILT)
    }
   }
  }
 }
}
function tinyRudder(t){
 if(!(unlocks.sluice&4)){
  storyPanel('The Drowned Bell',t.title,t.text,[['Mark the bell',()=>markFromStory('The Drowned Bell')],['Step away',resumeGame]]);
  return
 }
 storyPanel('A ship for a penny',t.title,'The book has turned to a drawing of someone very like you, seated in the little boat. Sail through the seven floating lanterns to light the islands. Take them in any order.',[
  ['Take the tiller',()=>startPenny(false)],['Ride the current',()=>startPenny(true)],['Leave',resumeGame]
 ])
}
// A closed cruise through both openings of the arch. Samples are evenly spaced
// by arc length after rounding bends. The final point is the actual start.
const pennyPoints=[[5.113,1.434],[4.19,1.42],[3.047,1.358],[2.111,1.301],[1.511,1.048],[1.166,.582],[1.112,-.202],[1.089,-.802],[.956,-.965],[.826,-.91],[.894,-.264],[.902,.361],[.587,.898],[-.124,1.154],[-.632,1.163],[-1.433,1.052],[-2.475,1.16],[-3.427,1.347],[-4.899,1.32],[-5.541,1.027],[-5.822,.227],[-5.744,-.399],[-5.32,-.986],[-4.37,-1.303],[-3.21,-1.328],[-1.783,-1.425],[-.668,-1.47],[.636,-1.312],[2.3,-1.16],[3.817,-1.293],[4.84,-1.138],[5.476,-.651],[5.596,.553],[5.398,1.083],[5.113,1.434]];
const pennyRoute=[],pennyLengths=[0];
function buildPennyRoute(){
 if(pennyRoute.length)return;
 let points=pennyPoints;
 for(let j=0;j<points.length-1;j++){
  let a=points[max(j-1,0)],b=points[j],c=points[j+1],d=points[min(j+2,points.length-1)];
  for(let k=0;k<(j===points.length-2?29:28);k++){
   let u=k/28,r=u*u,p=r*u,L=(i)=>.5*(2*b[i]+(c[i]-a[i])*u+(2*a[i]-5*b[i]+4*c[i]-d[i])*r+(-a[i]+3*b[i]-3*c[i]+d[i])*p);
   let t=[L(0),L(1)],e=pennyRoute.at(-1);
   if(e)pennyLengths.push(pennyLengths.at(-1)+hypot(e[0]-t[0],e[1]-t[1]));
   pennyRoute.push(t)
  }
 }
}
function toyAtDistance(f){
 if(f<=0)return pennyRoute[0];
 if(f>=pennyLengths.at(-1))return pennyRoute.at(-1);
 let a=0,b=pennyLengths.length-1;
 while(b-a>1){let k=floor((b+a)/2);if(pennyLengths[k]<f)a=k;else b=k}
 let t=(f-pennyLengths[a])/(pennyLengths[b]-pennyLengths[a]);
 return [0,1].map(j=>mix(pennyRoute[a][j],pennyRoute[b][j],t))
}
function startPenny(auto=false){
 buildPennyRoute();
 let p=player;
 p.last=[p.x,p.y,p.z,p.yaw,p.pitch];
 pocket={x:5.113,z:1.434,a:-PI*.5,v:0,list:0,return:p.last.slice(),auto,lit:new Map(),at:time,look:{...cam},dist:0,cruise:0};
 activeRoute=null;targetSite=null;guideTick=-100;
 p.pitch=.029;p.yaw=-PI*.5;
 jumpQueued=false;clearInputs();advancePenny(0);
 hintAt=time+8.34;resumeGame()
}
function leavePenny(){
 if(!pocket)return;
 let p=pocket.return;pocket=null;
 posAt(...p);hintAt=-1;notify('Back at the book','The Sevenpenny Sea')
}
function firstWick(){
 if(!pocket)return -1;
 for(let j=0;j<lakeLamps.length;j++)if(!pocket.lit.has(j))return j;
 return -1
}
function steerPenny(){
 if(pocket.auto){pocket.auto=false;pocket.v*=.46;player.yaw=pocket.a;player.pitch=.047}
 else{
  // V always starts the piloted route at the berth. Keep collected lamps.
  pocket.auto=true;pocket.own=false;pocket.dist=0;pocket.look={...cam};pocket.at=time;
  pocket.x=5.113;pocket.z=1.434;pocket.a=player.yaw=-PI*.5;player.pitch=.036;
  notify('Casting off','The pilot will take the boat from here.')
 }
}
function roomForPenny(x,z,margin=.182){
 if(x< -6.132||x>5.941||abs(z)>1.529)return false;
 for(let [a,b,r,h] of toyIsles)if(((x-a)/(r+margin))**2+((z-b)/(h+margin))**2<1)return false;
 return true
}
function lightTheWay(q){
 for(let [j,[x,z,name]] of lakeLamps.entries())if(!q.lit.has(j)&&dd(x,z,q.x,q.z)<.334**2){
  q.lit.set(j,time);
  let n=q.lit.size;
  if(ac){let hz=[261.63,329.63,392,440,523.25,659.25,783.99][n-1];bell(.69,ac.currentTime,hz);pluck(60+n*2,ac.currentTime+.124,.067)}
  if(n===7){
   let first=!unlocks.penny;
   if(first){
    record('A sevenpenny sea','From the boat, the brass bridge looked high enough for a dragon. Seven lamps down and the tiny city shines. The boat carries a coin, rim up, with a star pressed into the soft metal.','The Drowned Bell');
    unlocks.purse=cash()+7;unlocks.penny=true;
    remember()
   }
   notify('All seven lanterns lit',first?'Seven coppers earned   ·   E   Return':'E   Return to the book')
  }
 }
}
function advancePenny(dt){
 let q=pocket,p=player;
 let up=(pressed('KeyW')?1:0)-(pressed('KeyS')?1:0)+moves.y,side=(pressed('KeyD')?1:0)-(pressed('KeyA')?1:0)+moves.x;
 let turn=(pressed('ArrowRight')?1:0)-(pressed('ArrowLeft')?1:0);
 p.pitch=clamp(p.pitch+dt*1.421*((pressed('ArrowUp')?1:0)-(pressed('ArrowDown')?1:0)),-.813,1.37);
 p.yaw+=turn*dt*1.88;
 let age=time-q.at;
 if(q.auto&&hypot(up,side)>.101)steerPenny();
 if(q.auto){
  if(turn||pressed("ArrowUp","ArrowDown"))q.own=true;
  let t=dt*clamp((age-1.56)/1.28),length=pennyLengths.at(-1);
  q.v=.631*(pressed('ShiftLeft','ShiftRight')?1.81:1)*clamp(min((age-1.56)/1.28,(length-q.dist)*2));
  q.dist=min(length,q.dist+q.v*t);
  let [x,z]=toyAtDistance(q.dist),v=toyAtDistance(q.dist+.354),u=toyAtDistance(q.dist-.033);
  let a=atan2(v[0]-u[0],u[1]-v[1]);
  q.x=x;q.z=z;
  let d=angular(a-q.a)*(1-exp(-dt*7.845));
  q.a+=d;p.yaw+=d;
  if(!q.own){
   let target=.046,off=0;
   for(let [n,[x,z]] of toyIsles.entries()){
    let subZ=q.z-z;
    if(abs(subZ)<.79)continue;
    let aim=angular(atan2(x-q.x,subZ)-q.a);
    let weight=smooth(3.86,1.22,hypot(q.x-x,subZ))*smooth(2.493,1.019,abs(aim))*smooth(.79,1.21,abs(subZ));
    off+=clamp(aim,-1.391,1.391)*weight*.77;
    target+=weight*(n===2?.346:.266)
   }
   p.yaw+=angular(q.a+off-p.yaw)*(1-exp(-dt*4.71));
   p.pitch=mix(p.pitch,target,1-exp(-dt*4.611))
  }
  q.list=mix(q.list,clamp(-d*.864,-.111,.111),1-exp(-dt*4));
  if(q.dist>length-.055){
   steerPenny();notify('At the quay','Keep sailing or return with E.')
  }
 }else{
  p.yaw+=dt*1.769*clamp(side,-1,1);
  let d=angular(p.yaw-q.a);
  q.a+=d*(1-exp(-dt*9.64));
  q.list=mix(q.list,clamp(-d*.17,-.139,.139),1-exp(-dt*5.711));
  q.v=mix(q.v,(pressed('ShiftLeft','ShiftRight')?1.375:.782)*clamp(up,-.743,1),1-exp(-dt*(up?4.84:7.76)));
  let dx=dt*sin(q.a)*q.v,dz=-dt*cos(q.a)*q.v;
  if(roomForPenny(q.x+dx,q.z+dz)){q.x+=dx;q.z+=dz}
  else if(roomForPenny(q.x+dx,q.z)){q.x+=dx;q.v*=.927}
  else if(roomForPenny(q.x,q.z+dz)){q.z+=dz;q.v*=.927}
  else q.v*=.327
 }
 lightTheWay(q);
 let ease=smooth(0,1.581,age),v=q.look;
 p.x=q.x+toyX;p.y=poolSurface;p.z=q.z+toyZ;p.vy=0;p.speed=0;
 const X=p.x-.073*sin(q.a),Z=p.z+.073*cos(q.a);
 cam.x=mix(v.x,X,ease);cam.y=mix(v.y,poolSurface+.206+.006*sin(time*2.83+q.x*.61),ease)+.472*4*ease*(1-ease);cam.z=mix(v.z,Z,ease);
 cam.yaw=v.yaw+angular(p.yaw-v.yaw)*ease;cam.pitch=mix(v.pitch,p.pitch,ease)-.55*4*ease*(1-ease);cam.fov=mix(v.fov,73,ease)
}
