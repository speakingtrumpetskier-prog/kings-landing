// A height envelope for a large glider. Convert triangle bounds into a coarse upper
// surface before releasing the static mesh on the CPU. A sloping safety margin lets
// the rider regain altitude well ahead of towers, including during free turns.
const flightRoof=new Float32Array(128*128);
function airGrid(o){
 if(o.crypt||o.hi[1]<2||o.airChecked)return;
 o.airChecked=true;
 let f=o.f,t=o.i,primary=!o.singleRoom&&o.level<=2&&o.lo[1]>-120&&o.hi[1]<214&&buckets.size>0;
 for(let n=0;n<o.t;n+=3){
  let a=t[n]*7,b=t[n+1]*7,c=t[n+2]*7;
  let h=max(f[a+1],f[b+1],f[c+1]);
  if(primary&&h>2.1){
   let m=rainMaterials[o.b[a*4+23]];
   if(m&&abs(o.b[a*4+21]-128)>40)rainSurvey(f,a,b,c,m)
  }
  if(h<8)continue;
  let u=max(0,floor(min(f[a],f[b],f[c])/8)+64),U=min(127,floor(max(f[a],f[b],f[c])/8)+64);
  let v=max(0,floor(min(f[a+2],f[b+2],f[c+2])/8)+64),V=min(127,floor(max(f[a+2],f[b+2],f[c+2])/8)+64);
  for(let j=v;j<=V;j++)for(let i=u;i<=U;i++){let k=128*j+i;if(h>flightRoof[k])flightRoof[k]=h}
 }
}
function safeSky(x,z){
 let u=(x-4)/8+64,v=(z-4)/8+64,best=18;
 for(let i=max(0,floor(u)-22);i<=min(127,ceil(u)+22);i++){
  for(let j=max(0,floor(v)-22);j<=min(127,ceil(v)+22);j++){
   let h=flightRoof[j*128+i]+13.1;
   if(h<=best)continue;
   let slope=h-.711*max(0,8*sqrt((i-u)**2+(j-v)**2)-27.32);
   if(slope>best)best=slope
  }
 }
 return best
}
let dream=null;
const skyTour=[
 [33,-137,89],[147,-98,82],[218,-46,112],[291,64,119],[296,156,89],[247,229,61],
 [109,278,47],[-21,269,39],[-143,248,52],[-245,163,53],[-259,42,72],
 [-225,-96,81],[-112,-128,59],[-24,-69,67],[74,3,96],[90,108,115],
 [21,154,74],[-67,106,62],[-93,8,69],[-71,-112,87],[-32,-149,84]
];
function aboveCity(t){
 let n=skyTour.length,j=floor(t),v=t-j;
 const P=i=>skyTour[(i+n)%n];
 let A=P(j-1),B=P(j),C=P(j+1),D=P(j+2);
 return B.map((b,i)=>{
  let a=A[i],c=C[i],d=D[i];return b+.5*v*((c-a)+v*((2*a-5*b+4*c-d)+v*(3*(b-c)+d-a)))
 })
}
function wakePosition(t){
 let [x,z,y]=aboveCity(t),[x2,z2,y2]=aboveCity(t+.012);
 return [x,max(y,safeSky(x,z)+1.315),z,atan2(x2-x,z-z2)]
}
function rideDream(){
 if(!unlocks.dream){record('The carver’s dream','Above the city, the smoke smells of salt and cinnamon. The hollow bones of a dragon remember how to fly.','The Hollow Crown');unlocks.dream=true}
 closeDream(true);
 let [x,y,z,yaw]=wakePosition(0);
 let rider={seed:7419,role:'Groom',name:'Keeper of Dreams'};
 assignFace(rider,15864);Object.assign(rider.look,{cloth:0x932e2b,trim:0xffbd67,hat:3,gown:false,rich:true});
 let last=player.last;
 dream={rider,auto:true,t:0,yaw,orbit:yaw,tilt:-.236,roll:0,phi:0,rhythm:0,power:.52,speed:16,alt:y,bob:0,close:false,lantern,flap:0,sounded:-10};
 Object.assign(player,{x,y,z,yaw,pitch:-.236,flight:true,speed:1,ground:false,last});
 lantern=false;targetSite=null;activeRoute=null;streamAt=-1;zone='';hintAt=time+8.5;
 if(typeof document!=='undefined'&&$('#story')?.nodeType===1){resumeGame();notify('The carver’s dream','V to steer   ·   Q to change view   ·   F to wake')}
 dreamCamera(0,true);shadeFlight(0);echoSuite()
}
function closeDream(silent=false){
 if(!dream)return;
 lantern=dream.lantern;dream=null;
 if(silent)return;
 posAt(33,lairDepth,-125.57,0,.21);notify('The Hollow Crown','The horn is still warm.');chime(.67)
}
function steerDream(){
 if(!dream?.auto)return;
 let d=dream,p=player;d.auto=false;d.alt=p.y;p.yaw=d.yaw;p.pitch=d.tilt;d.orbit=d.yaw;hintAt=time+5.5
}
function dreamCamera(dt,snap=false){
 let d=dream,p=player,e=snap?1:1-exp(-dt*5.17);
 d.orbit+=angular(p.yaw-d.orbit)*e;d.tilt=mix(d.tilt,p.pitch,e);
 let a=d.orbit,h=sin(a),v=cos(a),b=d.tilt;
 if(d.close){
  cam.x=p.x+1.42*h;cam.z=p.z-1.42*v;cam.y=p.y+d.bob+2.83;
  cam.pitch=clamp(b+.078,-.97,.5);cam.fov=mix(cam.fov,pressed('KeyZ')?43:79,e)
 }else{
  let range=pressed('KeyZ')?15.53:21.386;
  let pan=clamp(b,-1.17,.084),stretch=range*cos(pan-.109);
  cam.x=p.x-h*stretch;cam.z=p.z+v*stretch;cam.y=p.y+.76-range*sin(pan-.109)+.18*d.bob;
  cam.fov=mix(cam.fov,pressed('KeyZ')?60:64+d.speed*.247,e);cam.pitch=b
 }
 cam.yaw=a
}
function shadeFlight(dt){
 const d=dream;
 let pulse=sin(d.rhythm),weight=clamp(.36-d.phi*1.211+d.speed/90,.16,.95);
 let flap=smooth(.1,.66,.5+.5*sin(d.t*1.247+.796));
 if(!d.auto&&d.speed<7||player.y<d.alt-1.74)flap=1;
 d.power=mix(d.power,.046+flap*weight,1-exp(-dt*3.83));
 d.rhythm+=dt*(2.491+1.942*d.power);
 d.bob=sin(d.rhythm-PI*.81)*.27*d.power+sin(d.t*.71)*.103;
 d.flap=sin(d.rhythm)*d.power;
 if(ac&&pulse>=0&&sin(d.rhythm)<0&&d.power>.136){
  let t=ac.currentTime;burst(t,155,.853,.26*d.power,.75);burst(t+.11,632,.746,.061*d.power,.29)
 }
}
function advanceDream(dt){
 let d=dream,p=player,oldY=p.y,oldYaw=d.yaw;
 const axis=(a,b)=>Number(pressed(a))-Number(pressed(b));
 let yaw=axis('KeyD','KeyA')+moves.x,f=axis('KeyW','KeyS')+moves.y,lift=axis('Space','KeyC');
 if(d.auto&&(yaw||f||lift))steerDream();
 d.t+=dt;
 if(d.auto){
  // The tour loops. Turning or moving at any time gives direct control.
  let u=(d.t/5.93)%skyTour.length;
  let [x,y,z,a]=wakePosition(u);
  d.speed=hypot(p.x-x,p.z-z)/max(.0001,dt);d.alt=y;
  p.x=x;p.y=y;p.z=z;
  p.yaw+=angular(a-d.yaw);d.yaw=a;
  if(!d.freeLook){p.yaw=d.yaw-.105*sin(u*1.604);p.pitch=-.337-.099*sin(u*.757)}
 }else{
  p.yaw+=yaw*dt*1.126;
  let error=angular(p.yaw-d.yaw),thrust=f<-.24?0:pressed('ShiftLeft','ShiftRight')?37:f>.12?24.5:12.7;
  d.speed=mix(d.speed,thrust,1-exp(-2.32*dt));
  d.yaw+=clamp(error,-.639,.639)*dt*2.272;
  let x=p.x+sin(d.yaw)*d.speed*dt,z=p.z-cos(d.yaw)*d.speed*dt;
  if(abs(x)>346||abs(z)>345){
   let bias=angular(atan2(-x,z)-d.yaw);
   p.yaw=d.yaw+bias
  }
  p.x=clamp(x,-389,389);p.z=clamp(z,-389,389);
  d.alt=clamp(d.alt+dt*lift*22.1,18,211);
  let ceiling=safeSky(p.x,p.z);
  p.y=max(ceiling,mix(p.y,max(d.alt,ceiling+.71),1-exp(-dt*1.927)))
 }
 p.yaw+=axis('ArrowRight','ArrowLeft')*1.24*dt;p.pitch=clamp(p.pitch+axis('ArrowUp','ArrowDown')*1.09*dt,-1.04,.41);
 if(d.auto&&pressed('ArrowLeft','ArrowRight','ArrowUp','ArrowDown'))d.freeLook=true;
 d.phi=mix(d.phi,clamp(-(p.y-oldY)/max(dt,.005)/48,-.291,.277),1-exp(-dt*2.4));
 d.roll=mix(d.roll,clamp(.831*angular(d.yaw-oldYaw)/max(dt,.005),-.624,.624),1-exp(-dt*2.59));
 shadeFlight(dt);dreamCamera(dt)
}
