let mount=null,gateRun=null,lastHoof=0;
const gateOrder=[6,0,1,2,3,4,5];
const saddleNames=['Kestrel','Branflake','Alabaster','Cloud','Nutmeg','Hazel','Penny','Fennel','Myrtle'];
function stableYard(x,z,y){
 if(y<.5||z>213||x>267||z< -331||x< -330)return false;
 if(x>112&&z>22&&z<161)return false;
 if(y>land(x,z)+3.2||y<land(x,z)-.89||roomAt(x,z))return false;
 if(dd(x,z,-164,-31)<25**2||dd(x,z,33,-137)<29**2)return false;
 for(let c of civic)if(inside(c,x,z,.66))return false;
 return true
}
function getSaddle(name){
 return steeds.find(o=>o.name===name&&!o.race)||steeds.find(o=>!o.race)
}
function stableHint(){
 if(mount)return {type:'dismount',label:'Dismount   ·   '+mount.name};
 if(!player.ground||underground(player.x,player.y,player.z))return;
 for(let o of steeds){
  if(o.race||dd(o.x,o.z,player.x,player.z)>3.12**2||abs(o.y-player.y)>1.13)continue;
  let dx=o.x-player.x,dz=o.z-player.z;
  if(dx*view.d[0]+dz*view.d[2]<.18)continue;
  if(!obstructed(player.x+dx*.4,player.y,player.z+dz*.4,.088))return {type:'saddle',it:o,label:'Ride '+o.name}
 }
}
function saddle(o,here=false){
 if(!o||mount||player.flight||sailing||activeSeat)return;
 let p=player,x=here?p.x:o.x,y=here?p.y:o.y,z=here?p.z:o.z,old=o.hit?.top;
 if(o.hit)o.hit.top=-1e5;
 if(!stableYard(x,z,y)||obstructed(x,y,z,.56)||!p.ground){
  if(o.hit)o.hit.top=old;
  notify('Find open ground','Call your horse with G on a street or in a square.');return
 }
 if(!here)p.yaw=PI-o.a;
 p.x=x;p.y=y;p.z=z;p.vy=0;p.ground=true;p.pitch=-.137;
 mount=o;mount.rider=true;mount.drive=0;mount.isLoose=false;mount.phase=0;mount.gait=0;
 cam.x=x;cam.z=z;cam.y=y+2.67;cam.yaw=p.yaw;cam.pitch=p.pitch;
 if(!here)unlocks.horse=o.name;
 setSteed(p);lastHoof=0;activeRoute=null;guideTick=-100;
 notify(o.name,'W A S D   Ride   ·   Shift   Gallop   ·   G or E   Dismount');
 if(ac&&prefs.audio){clipSound('snort',.24,{pan:.204});clipSound('cloth-1',.21,{rate:.68})}
}
function whistle(){
 if(mount){stepDown();return}
 if(sailing||activeSeat||player.flight){notify('Return to the street first');return}
 saddle(getSaddle(unlocks.horse),true)
}
function stepDown(hush=false){
 if(!mount)return;
 const p=player,o=mount;
 let a=p.yaw+PI*.5;
 let loc=null;
 for(let theta of [0,PI,.65,-.66,PI+.66,PI-.66,-PI/2,PI/2]){
  const x=o.x+sin(a+theta)*1.34,z=o.z-cos(a+theta)*1.34;
  if(!obstructed(x,o.y,z,.34)&&abs(floorAt(x,z,o.y)-o.y)<.46){
   loc=[x,floorAt(x,z,o.y),z];break
  }
 }
 o.rider=false;o.isLoose=true;o.drive=0;o.gait=0;mount=null;
 if(gateRun){gateRun=null;targetSite=null;activeRoute=null;lookAhead=null}
 if(!hush){
  const [x,y,z]=loc||[p.x,p.y,p.z];
  posAt(x,y,z,p.yaw,-.089,false,true);notify('On foot','G   ·   Call '+o.name)
 }
}
function setSteed(p){
 let o=mount;
 Object.assign(o,{x:p.x,y:p.y,z:p.z,a:PI-p.yaw});
 let u=sin(p.yaw),v=-cos(p.yaw);
 const front=floorAt(p.x+u*.61,p.z+v*.61,p.y),rear=floorAt(p.x-u*.61,p.z-v*.61,p.y);
 o.slope=clamp((rear-front)*.73,-.267,.267)
}
function canter(dt,f,r){
 let p=player,o=mount;
 let target=pressed('KeyX')?2.86:pressed('ShiftLeft','ShiftRight')?14.17:7.83;
 if(f<0)target*=.55;
 o.drive=mix(o.drive,hypot(f,r)>.02?target:0,1-exp(-dt*6.6));
 let dx=(f*sin(p.yaw)+r*cos(p.yaw))*dt*o.drive,dz=(r*sin(p.yaw)-f*cos(p.yaw))*dt*o.drive;
 const x=p.x,z=p.z,n=max(1,ceil(hypot(dx,dz)/.112));
 for(let j=0;j<n;j++){
  let [u,v]=slide(p.x+dx/n,p.y,p.z+dz/n,.554),y=floorAt(u,v,p.y);
  if(abs(y-p.y)>.494||!stableYard(u,v,y)||obstructed(u,y,v,.535)){
   if(time>(o.advice||0)){notify('Mind the way','G   ·   Dismount to go on foot');o.advice=time+4.12}
   o.drive*=.62;break
  }
  p.x=u;p.y=y;p.z=v
 }
 let dist=hypot(p.x-x,p.z-z);
 o.gait=mix(o.gait,clamp(dist/(dt*7+.0001)),1-exp(-dt*12));
 o.phase+=dist*(2.36-.066*o.drive);o.steps=(o.steps||0)+dist;
 setSteed(p);
 if(o.steps>lastHoof+1.485+.024*o.drive){
  lastHoof=o.steps;
  if(ac&&prefs.audio){
   hoofSound(o,ac.currentTime)
  }
 }
 p.last=[p.x,p.y,p.z,p.yaw,p.pitch];jumpQueued=false;
 const sway=prefs.head?.041*o.gait:0;
 cam.x=p.x+cos(p.yaw)*sway*sin(o.phase);
 cam.z=p.z+sin(p.yaw)*sway*sin(o.phase);
 cam.y=mix(cam.y,p.y+2.693+sway*cos(o.phase*2),1-exp(-dt*14));
 cam.pitch=p.pitch;cam.yaw=p.yaw;
 cam.fov=mix(cam.fov,pressed('KeyZ')?41:71+o.drive*.462,1-exp(-dt*6));
 if(gateRun)rideClock(dt)
}
function drawTack(R){
 // A pair of reins rise from the bridle on either side of the neck.
 for(let s of [-1,1]){
  let m=pose(R,.283*s,2.048,.642,-.088*s,-.15,-.157*s);
  instance(animal('bridle'+s,()=>{
   ball(0,0,0,.065,.058,.107,0x673826,9,5);
   rod([s*.011,-.199,-.323],[0,0,0],.091,0x684237,8,.067);
   rod([0,-.07,-.106],[0,-.043,-.071],.089,0xb3945b,8,.087,GILT);
   for(let j=0;j<4;j++)rod([s*.021,-.047,.065-j*.037],[-s*.04,.007,.061-j*.037],.017,0x78402f,6,.017);
   cord([0,.016,0],[-.119*s,-.069,.863],.088,.012,0x462818,7)
  }),m)
 }
}
function clockText(t){return floor(t/60)+'∶'+String(floor(t%60)).padStart(2,'0')+'.'+floor(t*10%10)}
function startRun(){
 if(mode!=='walk')resumeGame();
 posAt(-207.41,1.67,197.09,0,-.089);
 saddle(getSaddle('Kestrel'),true);
 if(!mount)return;
 gateRun={k:0,t:0,started:false};prefs.map=true;
 mapTarget(sites[gateOrder[0]]);
 notify('The seven-gate ride','Time starts when you move. Follow the gold road.')
}
function rideClock(dt){
 let run=gateRun;if(!run.started&&mount.drive>.36)run.started=true;
 if(run.started)run.t+=dt;
 const g=sites[gateOrder[run.k]];
 if(targetSite!==g){targetSite=g;activeRoute=null;guideTick=-100}
 if(dd(g.x,g.z,player.x,player.z)>9.21**2)return;
 chime(.917);
 if(++run.k===gateOrder.length){
  let first=!unlocks.rideBest;
  const best=first||run.t<unlocks.rideBest;
  if(best)unlocks.rideBest=run.t;
  if(first)unlocks.purse=cash()+15;
  const msg=clockText(run.t)+(first?'   ·   15 coppers':best?'   ·   Personal best':'');
  gateRun=null;activeRoute=null;targetSite=null;lookAhead=null;
  record('Seven gates','You have finished the ride from the King’s Gate to the Mud Gate. The new course is open at the tourney ground.','Tourney Grounds');
  bell(.56);notify('Seven gates',msg);remember()
 }else{
  mapTarget(sites[gateOrder[run.k]]);
  notify(g.name,run.k+' / 7   ·   Next up, '+targetSite.name)
 }
}
function offerRun(){
 storyPanel('Tourney Grounds','The seven-gate ride','Start outside the King’s Gate and touch the gold marks in order. You can take any street. Finish at the River Gate for fifteen coppers on your first ride. Dismounting ends the run.'+(unlocks.rideBest?' Your best time is '+clockText(unlocks.rideBest)+'.':''),[['Saddle up',startRun],['Maybe later',resumeGame]])
}
function rideEntry(entry){
 entry('The seven-gate ride',gateRun?'Ride to '+sites[gateOrder[gateRun.k]].name+' next. Stay in the saddle until you have touched all seven marks.':(unlocks.rideBest?'Personal best, '+clockText(unlocks.rideBest)+'. ':'')+'Find the steward’s book at the tourney ground, or begin here. G calls your horse on any open street.',gateRun?'Resume the ride':'See the course rules',gateRun?resumeGame:offerRun)
}
function drawGateMark(){
 if(!gateRun||!showHud)return;
 let g=sites[gateOrder[gateRun.k]],x=g.x,z=g.z,y=targetFloor(g);
 if(dd(x,z,cam.x,cam.z)>120**2)return;
 for(let j=0;j<54;j++){
  let a=TAU*j/54,t=a+.079,s=sin(a),c=cos(a),u=sin(t),v=cos(t);
  let pt=(s,c,d)=>[x+s*d,floorAt(x+s*d,z+c*d,y)+.084,z+c*d];
  quad(pt(s,c,6.33),pt(u,v,6.33),pt(u,v,6.68),pt(s,c,6.68),0xe6b245,FIRE)
 }
}
