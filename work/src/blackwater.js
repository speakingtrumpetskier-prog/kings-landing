const wharves=[],shoals=[];
let sailing=null;
function addSlip(x,z,w,post=false){
 let yaw=post?PI/2:PI,dx=sin(yaw),dz=-cos(yaw),y=post?1.57:1.66;
 let o={x,z,y,w,post,yaw,dx,dz,bx:x+dx*3.37,bz:z+dz*3.37,idx:wharves.length};
 wharves.push(o);
 at(x,y,z,PI-yaw,()=>{
  for(let s of [-1,1]){
   drum(s*(w*.5-.29),0,-.29,.18,.946,8,0x886442,OAK);
   drum(s*(w*.5-.29),.64,-.29,.219,.09,9,iron);
   if(s<0){loop(s*(w*.5-.29),.556,-.29,.236,.035,0xbda47d,9);lamp(s*(w*.5-.29),.938,-.29,.98,true)}
  }
 })
}
function smugglerStair(){
 const y=land(261.14,84.51)+.06,L=(y-1.57)/5;
 tile(279,92);
 // Five switchbacks are cut into the foot of the eastern cliff.
 floorslab(292.02,1.57,84.51,11.04,3.03,0xf2d0a5,OAK,.36,true);
 addSlip(297.54,84.51,3.03,true);
 shoals.push(rect(291.87,84.51,11.31,3.17));
 shoals.push(rect(280.31,95,18.79,25.61));
 for(let i=0;i<5;i++){
  let x=288-i*3,Y=1.57+i*L,z=i%2?84.51:105.49;
  at(x,Y,95,i%2?0:PI,()=>{
   steps(0,0,0,2.77,18,L,48,0xe2b688,STONE,true,true);
   for(let s of [-1,1]){
    for(let k=0;k<12;k++){
     let z=9-k*1.5,h=k*L/12;
     quad([s*1.402,-.28,z],[s*1.402,-.28,z-1.5],[s*1.402,h+L/12+.24,z-1.5],[s*1.402,h+.24,z],0xca9f80,STONE,.405,(h+.28)/4.3);
     quad([s*1.422,h-.031,z],[s*1.422,h+L/12-.031,z-1.5],[s*1.422,h+L/12+.23,z-1.5],[s*1.422,h+.23,z],cream,STONE)
    }
   }
   box(0,-.33,0,2.88,.17,18,0xa48766,STONE)
  });
  floorslab(x-1.5,Y+L,z,6.13,3.042,0xd4ac85,STONE,.38,true);
  let s=i%2?-1:1;
  wall(x-1.5,Y+L-.22,z+s*1.353,6.34,1.17,.49,0xc99b77,STONE);
  box(x-1.5,Y+L+.927,z+s*1.353,6.49,.13,.58,ivory,STONE);
  wall(x+1.399,Y+L-.22,z,.33,1.28,3.1,0xb68a6a,STONE);
  lanternPost(x-.92,Y+L,z+s*1.344);
  for(let q of [x,x-3]){
   drum(q,-4,z,.959,Y+L+3.68,10,0xb89073,STONE);
   drum(q,-4,95,1.07,Y+L*.42+3.81,10,0xab876e,STONE)
  }
  for(let q of [89.5,95,100.5]){
   box(x,-6.9,q,2.27,Y+6.72,2.01,0xa88773,STONE)
  }
  if(i%2===1)pot(x-2.41,Y+L,z+s*.93,.887)
 }
 floorslab(273,y,95,2.95,18.03,cream,FLAGS,.36,true);
 floorslab(268.28,y,84.51,12.39,3.03,cream,FLAGS,.41,true);
 for(let k of [-1,1]){
  wall(273+k*1.362,y-.16,95,.225,1.26,18,0xcfaa85,STONE);
  wall(k<0?268.16:266.89,y-.16,84.51+k*1.382,k<0?11.97:9.43,1.21,.25,0xc5a37c,STONE)
 }
 wall(274.32,y-.16,84.51,.21,1.28,2.93,0xb78a61,STONE);
 wall(271.66,y-.16,105.37,.22,1.28,3.06,0xb78a61,STONE);
 for(let j=0;j<4;j++){
  let z=84.92+j*5.49;
  drum(273,-6,z,1.28,y+5.69,11,0xa07e62,STONE);
  if(j%2===0)lanternPost(271.59,y,z+1)
 }
 for(let [x,z] of [[288,83.22],[291,83.22],[294,83.22],[297,83.22],[291,85.8],[294,85.8],[297,85.8]])drum(x,-4,z,.19,6.21,7,oak,OAK);
 lanternPost(291,1.57,85.8);
 // A weathered escarpment, leaving a clear strip along the stair.
 for(let n=0;n<93;n++){
  let z=-90+n*3.17,x=266.73+noise(z*.09,0)*5.41;
  if(z>67&&z<117)continue;
  let h=clamp(land(262,z)*1.18,7,48);
  tile(x,z);
  let c=pick([0x846d59,0xb79979,0x866f59,0xc4a585,0xa7876a]);
  for(let j=0;j<3;j++){
   let r=roll(3.1,6.56),y=roll(.53,1.06)*h;
   frustum(x+j*1.614,-5,z,r+4.67,y+5,r,8,c,ROCK);
   ball(x+j*1.614,y-.94,z,r*1.21,r*.886,r*1.19,c,8,5,ROCK,.24);
   if(j===0&&odds(.49))shrub(x,y+r*.52,z,1.72,pick([0x727037,0x5b612a,0x818342]))
  }
 }
 for(let j=0;j<14;j++){
  let z=68.3+3.17*j,h=roll(18,33),r=roll(2.81,4.28),c=pick([0xbaa080,0x8b7057,0x77614e,0x967854]);
  tile(271,z);
  frustum(269,-4,z,r+3.61,h+4,r,8,c,ROCK);
  ball(269,h-.18,z,r,r*.81,r,c,8,4,ROCK,.19);
  box(266.5,h-4,z,4.61,y-h+3.97,3.32,0xa97959,STONE);
  if(j%2)shrub(269.7,h+1.79,z,1.47,0x59623e)
 }
 tile(289,85);
 messagePole(1.57);
 standing(292.41,1.58,83.95,1.67,'Boatman','Ralf of the Steps','Five flights if you count them going up. Only four on the way down, if you know where to put your foot. The gate is to the left at the top.');
 exhibit(272.94,y+1.15,90.2,'A ladder of salt','There are no names on this stair. The masons put little shells into the mortar at each turn so the queen could count them in the dark.','salt');
 function lanternPost(x,y,z){
  box(x,y+.04,z,.17,2.03,.17,0x663621,OAK);lamp(x,y+2.07,z,1.4,true)
 }
}
function buildSkiff(){
 let mark=[[-2.92,.24,.84],[-2.12,.71,.69],[-.66,.93,.58],[.86,.934,.615],[2.07,.59,.77],[2.96,.057,1.08]];
 for(let i=0;i<mark.length-1;i++){
  let [z,r,h]=mark[i],[Z,R,H]=mark[i+1];
  for(let s of [-1,1]){
   let p=(r,y,z)=>[s*r,y,z];
   let a=p(r*.63,-.34,z),b=p(R*.63,-.34,Z),u=p(r,h,z),v=p(R,H,Z);
   quad(a,b,v,u,0xbc855b,OAK);
   quad(p(r-.087,h-.12,z),p(R-.087,H-.12,Z),v,u,0x23585b);
   rod(u,v,.065,0xa97140,7,.066,OAK,3);
   for(let j=1;j<6;j++){
    let f=j/6;
    rod(plus(a,times(sub(u,a),f)),plus(b,times(sub(v,b),f)),.023,0x6e4e37,5)
   }
   rod(p(r*.66,.11,z),u,.047,0x875330,6,.058)
  }
  quad([-r*.95,.214,z],[r*.95,.214,z],[R*.95,.214,Z],[-R*.95,.214,Z],oak,OAK);
  for(let j=-2;j<=2;j++)rod([j*r*.28,.218,z],[j*R*.28,.218,Z],.007,0x543622,4);
  box(0,.222,z,r*1.54,.039,.116,0x8a5d37,OAK)
 }
 for(let z of [-1.79,-.32,1.17])box(0,.327,z,abs(z)<.6?1.76:1.42,.104,.35,0xe4b387,OAK);
 box(0,-.23,-2.887,.58,1.13,.13,0x775236,OAK);
 box(0,-.26,2.91,.151,1.57,.174,0x75513a,OAK);
 for(let j=0;j<6;j++)loop(0,.455+.018*j,1.18,.14+j*.019,.026,0xe5c18a,10);
 for(let s of [-1,1])ball(s*.093,.847,2.86,.058,.082,.061,brass,7,4,GILT)
}
function paddleModel(){
 rod([-.46,.05,.3],[1.364,-.53,-.47],.046,0xc99959,7,.054,OAK,3);
 let a=[1.343,-.527,-.44],b=[2.16,-.897,-.827];
 rod(a,b,.103,0xa17640,6,.136,OAK,3)
}
function dockNear(x,z,limit=1e6,wet=false){
 let d=limit*limit,ans;
 for(let o of wharves){let k=dd(x,z,wet?o.bx:o.x,wet?o.bz:o.z);if(k<d){d=k;ans=o}}
 return ans
}
function sailUse(){
 if(sailing){
  let w=dockNear(sailing.x,sailing.z,6.2,true);
  if(sailing.auto||sailing.home===w&&sailing.travel<1.5)return null;
  return w?{type:'land',it:w,label:w.post?'Moor at the sea stair':'Step onto the pier'}:null
 }
 let q=dockNear(player.x,player.z,2.77);
 if(q&&abs(player.y-q.y)<.83)return {type:'skiff',it:q,label:'Take a harbour skiff'};
 return null
}
function startSailing(q){
 let p=player;
 clipSound('door-creak',.258,{pan:-.418,rate:.63,len:.798,fade:.22});
 sailing={x:q.bx,z:q.bz,a:q.yaw,v:0,home:q,travel:0,auto:false};
 p.last=[q.x-q.dx*1.26,q.y,q.z-q.dz*1.26,q.yaw+PI,0];
 p.flight=false;p.pitch=-.11;p.yaw=q.yaw;p.speed=0;p.vy=0;
 activeRoute=null;targetSite=null;guideTick=-100;jumpQueued=false;
 notify('Blackwater Bay','W / S  Row   ·   A / D  Steer   ·   V  Follow the coast');
 hintAt=time+6;advanceSkiff(.01)
}
function landSkiff(q){
 sailing=null;
 posAt(q.x-q.dx*1.36,q.y,q.z-q.dz*1.36,q.yaw+PI,q.post?.14:0);clipSound('plank0',.284,{pan:.272,rate:.774});
 notify(q.post?'The sea stair':'Blackwater Quays',q.post?'Follow the switchbacks up to the postern.':'Ropes secured.')
}
function floatingRoom(x,z){
 if(x< -348||x>393||z< -279||z>419||x<278&&z<216||land(x,z)>-.64)return false;
 for(let b of shoals)if(abs(b.x-x)<b.r+2&&abs(b.z-z)<b.r+2&&inside(b,x,z,1.26))return false;
 if(x<286&&z<213)return false;
 for(let q of ferries)if(dd(x,z,q.x,q.z)<(q.s*4.91+1.29)**2)return false;
 return true
}
function chartCourse(){
 const q=sailing;
 if(!q)return;
 if(q.excursion){q.excursion=null;q.auto=false;notify('Steering by hand','');return}
 if(q.auto){q.auto=false;notify('Steering by hand','');return}
 let route=q.home.post?[[311,84.51],[311,255],[-15,255],[-15,249.37]]:[[q.home.bx,255],[311,255],[311,84.51],[300.91,84.51]];
 let at=0;
 if(q.home.post){
  if(q.x<275&&q.z>215)at=2;
  else if(q.z>89)at=1;
 }else{
  if(q.x>287)at=q.z<111?3:2;
  else if(q.z>250&&q.z<264)at=1;
 }
 if(!at&&!q.home.post)route[0][0]=q.x;
 q.auto=route.slice(at);
 notify(q.home.post?'Bound for the Long Pier':'Bound for the sea stair','Look around with the mouse. Steer to take over.')
}
function advanceSkiff(dt){
 const p=player,q=sailing;let bias=0;
 if(pressed('ArrowUp'))p.pitch+=dt;if(pressed('ArrowDown'))p.pitch-=dt;
 p.pitch=clamp(p.pitch,-1.24,1.17);
 let turn=clamp(Number(pressed('KeyD','ArrowRight'))-Number(pressed('KeyA','ArrowLeft'))+moves.x,-1,1);
 let thrust=clamp(Number(pressed('KeyW'))-Number(pressed('KeyS'))+moves.y,-1,1);
 if(thrust||turn){q.auto=false;q.excursion=null}
 if(q.excursion&&pressed('ArrowUp','ArrowDown'))q.excursion.aim=false;
 if(q.auto){
  let a=q.auto[0],d=hypot(a[0]-q.x,a[1]-q.z);
  let rel=angular(atan2(a[0]-q.x,q.z-a[1])-q.a);
  turn=clamp(rel*2.44,-1,1);
  thrust=smooth(1.33,.31,abs(rel))*smooth(.31,6.5,d);
  if(d<1.86){
   q.auto.shift();q.v*=.23;
   if(!q.auto.length){
    q.auto=false;thrust=0;
    if(q.excursion&&!q.excursion.back){q.excursion.onWay=false;q.v=0}
    else{q.excursion=null;notify('Alongside the pier','Press E to step ashore')}
   }
  }
 }
 let change=turn*dt*(1.21-.02*abs(q.v));
 q.a+=change;if(!q.excursion?.aim)p.yaw+=change;
 if(jumpQueued||pressed('Space')){p.yaw=q.a;p.pitch=-.11;jumpQueued=false;if(q.excursion)q.excursion.aim=true}
 q.v=mix(q.v,thrust*(thrust<0?4.2:q.auto||pressed('ShiftLeft','ShiftRight')?15.8:9.16),1-exp(-dt*(q.auto?5.4:thrust===0?2.96:2.3)));
 let u=sin(q.a),v=-cos(q.a),n=max(1,ceil(abs(q.v)*dt/.22));
 for(let j=0;j<n;j++){
  let s=q.v*dt/n,x=q.x+u*s,z=q.z+v*s;
  if(floatingRoom(x,z)&&floatingRoom(x+Math.sign(s)*u*1.12,z+Math.sign(s)*v*1.12)){q.x=x;q.z=z;q.travel+=abs(s)}
  else{q.v=0;if(q.auto&&abs(s)>.001){q.auto=false;q.excursion=null;notify('Shoal water','Back off with S or press R to return to the pier.')}break}
 }
 let t=time*1.78+q.z*.42,heave=.071*sin(t)+.037*cos(t*1.53);
 p.x=q.x-u*1.19;p.z=q.z-v*1.19;p.y=.34;
 cam.x=p.x;cam.y=1.43+heave;cam.z=p.z;cam.yaw=p.yaw;cam.pitch=p.pitch+.012*sin(t);cam.fov=pressed('KeyZ')?35:73;
 q.heave=heave;
 let next=q.z<123&&q.x>287?{x:297,z:84.51}:q.x<296?{x:311,z:255}:{x:311,z:84.51};
 if(!q.home.post)q.course=next;
 else q.course=q.z<241?{x:313,z:256}:q.x>20?{x:-15,z:255}:{x:-15,z:248}
 if(q.auto)q.course={x:q.auto[0][0],z:q.auto[0][1]};
 if(q.excursion)skiffLook(q,p,dt)
}
function drawSkiffs(){
 let hull=animal('skiff',buildSkiff);
 for(let q of wharves){
  if(sailing&&(sailing.home===q||dd(sailing.x,sailing.z,q.bx,q.bz)<14**2)||dd(cam.x,cam.z,q.bx,q.bz)>91**2)continue;
  let a=time*1.684+q.idx;
  instance(hull,pose(null,q.bx,.074*sin(a),q.bz,PI-q.yaw,.018*cos(a*.58),.034*sin(a+.4)))
 }
 if(!sailing)return;
 let q=sailing,t=time*1.78+q.z*.42;
 let B=pose(null,q.x,q.heave,q.z,PI-q.a,.016*cos(t*.58),.024*sin(t+.4));
 instance(hull,B);
 let f=time*3.34,k=clamp(abs(q.v)*.14);
 for(let s of [-1,1]){
  let M=pose(B,.694*s,.576,-.47,s*.47*k*sin(f),0,s*.16*k*cos(f));
  if(s===-1){M[0]*=-1;M[1]*=-1;M[2]*=-1}
  instance(animal('paddle',paddleModel),M)
 }
 if(k>.14)for(let i=0;i<18;i++){
  let r=fract(i/18+q.travel*.213),s=i%2?1:-1;
  let o=pose(B,(.91+.53*r)*s,.09+.151*sin(i+r*7),2.16-4.5*r);
  for(let j=0;j<9;j++)o[j]*=k*1.67;
  instance(dropMesh,o)
 }
}
