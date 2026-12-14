// The night gardener. Only the camera travels with the moth. The save,
// collision capsule and actual player's last good landing stay with Pella.
let pella=null,paperWing=null,perchLast=null,seedSetAt=-100;
const sweetHour=[-100,-100,-100,-100];
const blossomBits=n=>(n&1)+(n>>1&1)+(n>>2&1)+(n>>3&1);
function gardenerIn(){
 fixed(901324,()=>{
  pella=resident(221.026,arborTop,71.481,-2.251,'Keeper of the moths','Pella Cress',[
   'I put a bowl of sliced pear by my pillow. She came back three nights running. On the fourth she found her way into my dreams.',
   'What did you dream?',
   'That the rain came down in great glass marbles. One of them had the whole castle inside it. I broke it with my foot.',
   'The Dyers’ Court'
  ],{template:845,key:823,age:3,woman:true,hat:0,beard:false,gown:true,rich:true,skin:0x995834,hair:0x241523,cloth:0x1a6671,trim:0xf6ad44,shoes:0x502229,apron:false,size:1.027,build:1.014,pack:false,braid:1},'')
 })
}
function silkPerch(o,A,upper,dist){
 let e=paperWing;
 let u=e?smooth(.611,2.481,e.t):0;
 let pos=[-.21-.16*u,1.391+.023*sin(time*1.74)-.595*u,.517-.241*u];
 let [arm,fore]=aimedArms(A,-1,upper,pos,[-.26,-1,.167],[0,1,.07]);
 const high=pose(upper,...pos).slice(9);
 let body=plus(high,[0,.047,.005]);
 if(!e){
  perchLast=body;
  if(dist<18)livingSilk(body,o.a-.469,-.061,.074,time*10,1,1,dist<3.82)
 }
 if(dist<11){
  let f=pose(fore,0,-.245,0);
  for(let j=0;j<8;j++){
   let p=j*TAU/8;
   let w=pose(f,.047*cos(p),0,.047*sin(p)).slice(9);
   ball(...w,.0115,.0127,.0115,j%2?0xf1ce7e:0x3c9d91,5,4,GILT)
  }
 }
 return [arm,fore]
}
function keeperNote(entry){
 const n=blossomBits(unlocks.pollen||0);
 let hint=n===4?'Pella has left a little fruit in my room. Something is moving by the cloth above my cabinet.':n?'The scent lingers on '+n+' of the four flowers. Pella can send me out again.':unlocks.moth?'Ellyn stitched a name inside the hem. Pella Cress keeps the living moths in the Rain House at the top of the garden lift.':'In the Rain House, Pella keeps an insect from Myr on her finger. She says she can teach you to fly in your sleep.';
 entry('The night gardener',hint,n===4?'Visit my room':'Find Pella',()=>markFromStory(n===4?'The Gull’s Nest':'The Moth Keeper'))
}
function gardenerTalk(o,a,leave){
 if(o!==pella)return;
 let n=blossomBits(unlocks.pollen||0);
 a.unshift([!n?'Let me take your watch.':n<4?'The other flowers are waiting.':'May I fly again?',()=>{
  storyPanel('The Rain House','The night gardener',
   n===4?'“Did you find the little thing I left in your room? I told the innkeeper not to put the pears in a pie this time.”':
   (unlocks.moth?'“I lent Ellyn my good blue one. Did she get the eyes right?”\n\n':'')+
   '“Stand quite still and close your eyes. There are four flowers. You’ll smell them before you see them. The one at the far end smells like a lemon cut in half.”',
   [['Follow the scent',()=>flyAtDusk(true)],['Steer the moth',()=>flyAtDusk(false)],leave])
 }]);
 if(n===4)a.splice(1,0,['What did you leave at the Gull?',()=>storyPanel('The Rain House',o.name,'“A new one. You’ll have to leave a window ajar. She flies out about the time they bring up the lamps.”',[['Go to my room',()=>{posAt(-33.79,9.019,158.726,-PI/2,.182);resumeGame()}],leave])]);
 if(!unlocks.moth)a.push(['Ellyn has a blue one?',()=>storyPanel('The Rain House',o.name,'“An enormous one. You can see it from a window at the Silk Exchange. Go up the stairs at the back and find the hoop.”',[['Mark the exchange',()=>markFromStory('The Dyers’ Court')],leave])])
}
function flightPerch(){
 return perchLast?.slice()||[220.736,arborTop+1.475,70.97]
}
function flyAtDusk(auto=true,quiet=false){
 const p=flightPerch(),resume=(unlocks.pollen||0)&15;
 if(!quiet)resumeGame();
 const old={...cam};
 let q=paperWing={old,p,t:0,auto,quiet,seen:resume===15?0:resume,vel:[0,0,0],yaw:-1.99,bank:0,climb:0,up:0,aim:-1.89,dive:.086,macro:false,phase:0,hold:0,slot:0,done:0,first:resume!==15};
 conduitTime=time-.2;hintAt=0;toastAt=0;
 for(let i=0;i<4;i++)sweetHour[i]=-100;
 clearInputs();toBud(q);
 if(!quiet){updateHUD(true);render()}
}
function toBud(q){
 let target=nightFlowers.findIndex((b,j)=>!(q.seen&(1<<j)));
 q.slot=target;
 q.leg=0;q.from=q.p.slice();q.turn=q.aim;
 q.end=target<0?[212.636,arborTop+2.603,70.382]:nightFlowers[target].scent;
 let v=sub(q.end,q.from);
 q.length=max(1.649,min(9.816,1.163+hypot(...v)*.545));
 q.bearing=atan2(v[0],-v[2])
}
function takePollen(q,j){
 if(q.seen&(1<<j))return;
 let b=nightFlowers[j];
 q.seen|=1<<j;q.hold=2.81;q.last=j;
 sweetHour[j]=time;
 unlocks.pollen=(unlocks.pollen||0)|(1<<j);
 if(unlocks.pollen===15){
  if(q.seen===15)seedSetAt=time;
  record('A stain on the pillow','Four colours of pollen on the keeper’s fingers. She put the last one on my sleeve. Pella sent a jar of pears to the Gilded Gull. Something followed it there.','The Gull’s Nest')
 }
 if(!q.quiet&&ac){
  let n=[62,65,69,74][blossomBits(q.seen)-1];
  for(let [k,v] of [n,n+7,n+12].entries())pluck(v,ac.currentTime+.094*k,.082-.018*k,1.62,soundSpace)
 }
 if(!q.quiet)remember()
}
function alightMyrian(quiet=false){
 const q=paperWing;if(!q)return;
 paperWing=null;
 Object.assign(cam,q.old);
 if(quiet||q.quiet)return;
 clearInputs();
 updateHUD(true);remember();
 if(q.seen===15)notify('The night gardener','Pella has left you something at the Gilded Gull.');
 else if(q.seen)notify('Back on the terrace','Pella will keep the flowers for you.')
}
function scentToggle(){
 let q=paperWing;if(!q)return;
 q.auto=!q.auto;q.hold=0;q.done=0;
 if(q.auto)toBud(q)
}
function wingInput(k){
 if(!paperWing)return false;
 if(k==='KeyE'||k==='KeyF'){alightMyrian();return true}
 if(k==='KeyV'){scentToggle();return true}
 if(k==='KeyQ'){paperWing.macro=!paperWing.macro;return true}
 if(['Escape','KeyP','Slash'].includes(k))return false;
 if(['KeyJ','KeyM','KeyR','Tab','KeyK','KeyI'].includes(k)){alightMyrian(true);clearInputs();return false}
 return !['KeyB','KeyH','KeyL','KeyO','KeyT'].includes(k)
}
function flownCamera(q,p,dt){
 // The camera travels about two wingspans behind the animal. It can
 // approach a blossom closely without crossing its plane or the balustrade.
 let t=q.t,span=q.macro?.362:.596;
 let r=q.aim,pitch=q.dive;
 let direction=[sin(r)*cos(pitch),sin(pitch),-cos(r)*cos(pitch)];
 let eye=plus(plus(p,times(direction,-span)),[0,.265*span,0]);
 eye[0]=clamp(eye[0],199.601,221.751);
 eye[1]=clamp(eye[1],arborTop+.686,arborTop+3.892);
 eye[2]=clamp(eye[2],68.713,72.023);
 for(let b of nightFlowers){
  let v=sub(eye,b.centre),d=hypot(...v),r=1.015*b.k;
  if(d<r)eye[2]=b.z-b.s*sqrt(max(.08,r*r-v[0]*v[0]-v[1]*v[1]))
 }
 let v=sub(plus(p,times(direction,.239)),eye),yaw=atan2(v[0],-v[2]);
 let u=smooth(.027,1.383,t);
 cam.x=mix(q.old.x,eye[0],u);cam.y=mix(q.old.y,eye[1],u)+.149*sin(u*PI);cam.z=mix(q.old.z,eye[2],u);
 cam.yaw=q.old.yaw+angular(yaw-q.old.yaw)*u;
 cam.pitch=mix(q.old.pitch,atan2(v[1],hypot(v[0],v[2])),u);
 let target=q.macro?49.429:56.226;
 cam.fov=mix(cam.fov,target,(1-exp(-dt*8))*u)
}
function moveSilk(dt){
 let q=paperWing;if(!q)return;
 let t=q.t+=dt;
 let front=Number(pressed('KeyW'))-Number(pressed('KeyS'))+moves.y;
 let right=Number(pressed('KeyD'))-Number(pressed('KeyA'))+moves.x;
 let lift=Number(pressed('Space'))-Number(pressed('KeyC','ControlLeft','ControlRight'));
 let n=Number(pressed('ArrowRight'))-Number(pressed('ArrowLeft')),up=Number(pressed('ArrowUp'))-Number(pressed('ArrowDown'));
 if(front||right||lift||n||up){q.auto=false;q.hold=0;q.done=0}
 const old=q.p.slice();
 let dir=q.aim;
 if(!q.auto){
  q.aim+=n*dt*1.843;q.dive=clamp(q.dive+up*dt*1.32,-.96,.91);
  dir=q.aim;
  const m=(pressed('ShiftLeft','ShiftRight')?4.243:2.387)/max(1,hypot(front,right,lift));
  let v=[sin(dir)*front*cos(q.dive)+right*cos(dir),lift+front*sin(q.dive),-cos(dir)*front*cos(q.dive)+right*sin(dir)];
  let d=1-exp(-dt*6.94);
  for(let j=0;j<3;j++){
   q.vel[j]=mix(q.vel[j],m*v[j],d);
   q.p[j]+=q.vel[j]*dt
  }
 }else if(t<1.402){
  let u=smooth(.15,1.402,t);
  q.p=plus(q.from,[-.27*u,.603*u,-.214*u])
 }else if(q.hold>0){
  q.hold-=dt;
  let b=nightFlowers[q.last],f=clamp(1-q.hold/2.81);
  let a=atan2(-.478,-b.s);
  let g=smooth(.179,.64,f)*(1-.417*smooth(.742,1,f));
  q.p=b.scent.map((v,j)=>mix(v,b.heart[j],g));
  q.aim+=angular(a-q.aim)*(1-exp(-dt*2.737));
  q.dive=mix(q.dive,-.119,1-exp(-dt*4.33));
  dir=q.aim;
  if(q.hold<=0)toBud(q)
 }else if(q.done>0){
  q.done+=dt;
  const a=q.done*.372;
  q.p=[212.636+1.582*sin(a),arborTop+2.603+.429*sin(a*1.83),70.382+.72*sin(a*2)];
  q.aim+=angular(PI*.5+.717*sin(a)-q.aim)*(1-exp(-dt*2.553));
  q.dive=mix(q.dive,-.186+.197*sin(a*2),1-exp(-dt*2.118));dir=q.aim
 }else{
  if(q.leg===0&&q.t<=1.402+dt+.00001)toBud(q);
  const u=clamp((q.leg+=dt)/q.length);
  const h=(.47*u+.53*u*u*(3-2*u)),arc=sin(PI*u),dr=sub(q.end,q.from);
  q.p=q.from.map((p,i)=>p+h*dr[i]);
  q.p[2]+=.28*arc*sin(1.327*q.slot+u*4.44);
  q.p[1]+=arc*(.129+.194*sin(PI*u+2.246*q.slot));
  const final=q.slot<0,um=final?0:smooth(.604,1.003,u);
  const look=final?q.bearing:atan2(-.507,-nightFlowers[q.slot].s);
  let a=q.bearing+um*angular(look-q.bearing);
  let tilt=atan2(dr[1],max(1.391,hypot(dr[0],dr[2])))*.781;
  q.aim+=angular(a-q.aim)*(1-exp(-dt*(u<.246?3.17:5.418)));
  q.dive=mix(q.dive,mix(tilt,-.076,um),1-exp(-dt*3.737));
  dir=q.aim;
  if(u>=1&&final)q.done=.001;
  else if(u>=1)takePollen(q,q.slot)
 }
 q.p[0]=clamp(q.p[0],199.959,220.931);
 q.p[1]=clamp(q.p[1],arborTop+.979,arborTop+3.578);
 q.p[2]=clamp(q.p[2],69.05,71.714);
 if(!q.auto)for(const [j,b] of nightFlowers.entries()){
  const [px,py,pz]=sub(q.p,b.centre),D=hypot(px,py,pz);
  let open=q.seen&(1<<j)?smooth(.102,1.726,time-sweetHour[j]):0;
  const rim=b.k*mix(.946,.744,open);
  if(D<rim)q.p[2]=b.z-b.s*sqrt(max(.104,rim*rim-px*px-py*py))
 }
 if(!q.auto)for(let [i,b] of nightFlowers.entries()){
  if(!(q.seen&(1<<i))&&hypot(...sub(b.scent,q.p))<.497){
   takePollen(q,i);q.hold=0;toBud(q)
  }
 }
 let speed=hypot(...sub(q.p,old))/(dt+.000001);
 let d=angular(dir-q.yaw);
 q.yaw+=d*(1-exp(-dt*8.82));q.bank=mix(q.bank,clamp(d*-.739-.087*right,-.507,.507),1-exp(-dt*5.413));
 q.climb=mix(q.climb,-.213*clamp((q.p[1]-old[1])/(dt+.00001),-1,1),1-exp(-dt*8));
 q.phase+=dt*(22.8+min(9,speed*3.836)+1.29*sin(t*3.486));
 q.fold=t<.727?1-smooth(.145,.776,t):q.hold>0?.734*smooth(2.09,1.347,q.hold)*smooth(0,.54,q.hold):0;
 flownCamera(q,q.p,dt)
}
