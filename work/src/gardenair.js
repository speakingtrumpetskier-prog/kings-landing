// Flying pollen is solid geometry, with little glints on the wet side.
// New moths disperse when the last of the four blooms opens.
function nightFlock(){
 if(cam.y<arborTop-23||dd(cam.x,cam.z,211,70)>47**2)return;
 const q=paperWing,bits=q?q.seen:unlocks.pollen||0;
 let t=time-seedSetAt;
 for(let [j,b] of nightFlowers.entries()){
  let open=(bits&(1<<j))?smooth(.017,1.754,time-sweetHour[j]):0;
  myrFlower(b,j,open,q?j===q.slot&&!open:(!bits&&j===0))
 }
 if(q){
  const p=plus(q.p,[.011*sin(q.t*7),.018*sin(q.phase+.1)+.022*sin(q.t*4.28),.012*cos(q.t*4.9)]);
  livingSilk(p,PI-q.yaw,q.climb-.106+.039*cos(q.phase),q.bank,q.phase,1,q.fold||0,true);
  travellersLights.push({p:plus(p,[.06,.117,0]),r:.69,rgb:[.679,.323,.119],pulse:false});
  // Scent filaments curl towards the open flower and thin out near the camera.
  if(q.slot>=0&&q.hold<=0){
   let target=nightFlowers[q.slot].scent;
   let d=hypot(...sub(p,target));
   for(let j=0;j<38;j++){
    let f=fract(j*.11679+time*.264);
    if(f*d<.424)continue;
    let a=f*d*4.171+j*2.399+time*1.933;
    let w=(.049+.081*sin(PI*f))*(1-f);
    let x=mix(p[0],target[0],f),y=mix(p[1],target[1],f)+sin(a)*w,z=mix(p[2],target[2],f)+cos(a)*w;
    let r=.0041+.005*sin(f*PI);
    ball(x,y,z,r,r,r,j%3?0xffdd8b:0xffa041,4,2,FIRE)
   }
  }
 }
 const night=day===1||day===2;
 let n=bits===15?(q?44:night?23:10):blossomBits(bits)*2;
 for(let i=0;i<n;i++){
  const rise=bits===15?smooth(i*.035,i*.035+3.4,t):1;
  let phase=i*2.3999+.479*time;
  let y=arborTop+2.749+.712*sin(.78*time+i*7.227)+.879*sin(phase*1.113);
  let x=210.914+9.778*sin(phase+.31*cos(i));
  let z=70.34+1.323*cos(phase*2+i);
  let p=[x,y,z];
  if(rise<1){
   const origin=nightFlowers[i%4].heart;
   p=p.map((v,j)=>mix(origin[j],v,rise))
  }
  let d=hypot(cam.x-p[0],cam.y-p[1],cam.z-p[2]);
  if(d<.483||d>24)continue;
  let yaw=atan2(4.676*cos(phase+.31*cos(i)),-1.266*sin(phase*2+i));
  let r=.667+.451*hash(i,12);
  livingSilk(p,yaw,.133*sin(time+i),.324*sin(phase*2),time*(22.3+hash(i,13)*6.819)+i,r,0,d<1.927)
 }
}
function myrVisitor(M){
 if(unlocks.pollen!==15)return;
 instance(animal('pears for Pella',()=>{
  box(0,-.086,-.134,.761,.089,.719,0x985430,OAK);
  for(let s of [-1,1])beam([.29*s,-.529,-.467],[.29*s,-.124,.156],.062,brass,GILT);
  lathe(0,0,0,[[0,.121],[.033,.118],[.046,.178],[.121,.248],[.148,.244],[.15,.289],[.175,.278],[.149,.25],[.091,.143]],19,0x1b7582,FLAGS);
  loop(0,.149,0,.277,.012,brass,21,GILT);drum(0,.104,0,.189,.018,18,brass,GILT);
  for(let i=0;i<4;i++){
   let a=i*1.571;at(.128*sin(a),.197,.128*cos(a),a,()=>pearStore(i===3?0xffc02a:i%2?0x98b449:0xb9712d))
  }
  at(0,.29,0,.537,()=>pearStore(0xd3bd47))
 }),pose(M,-1.123,1.764,-4.067));
 const p=pose(M,-2.96,2.882,-4.18);
 const t=time*.722,awake=smooth(.02,.6,sin(t*.622));
 let H=pose(p,.57*sin(t*2)*awake,(.38+.379*cos(2.47*t))*awake,.632*awake);
 let loc=H.slice(9);
 livingSilk(loc,atan2(H[6],H[8])+2.712+.812*cos(1.73*t)*awake,.164,.198*sin(2.7*t),22.54*time,.96,1-awake,true);
 travellersLights.push({p:plus(loc,[.11,.12,.03]),r:.79,rgb:[1.183,.441,.119],pulse:false})
}
function growHud(){
 let q=paperWing,cue=$('#myrian');
 cue.hidden=!q;
 if(!q)return;
 let i=blossomBits(q.seen);
 let name=q.hold>0?nightFlowers[q.last].name:i===4?'The hatch':q.auto?'Follow the scent':'Find the pollen';
 $('#budName').textContent=name;
 $('#budsLeft').textContent=i+'   /   4';
 for(let j=0;j<4;j++)$('#floret'+j).style.color=q.seen&(1<<j)?'#ffcb66':'#ffe6b077';
 $('#wingGuide').textContent=(q.auto?'W A S D   Take over':'W A S D   Fly     ·     Mouse   Look     ·     Space / C   Height     ·     V   Follow')+'     ·     Q   Close view     ·     E   Return';
 const sign=$('#wingWind');
 if(q.slot<0||q.auto){sign.textContent='';return}
 let d=sub(nightFlowers[q.slot].scent,q.p);
 let a=angular(atan2(d[0],-d[2])-q.aim);
 let at=hypot(...d);
 sign.textContent=(abs(a)<.21?'Ahead':a<0?'Left':'Right')+(abs(d[1])<.35?'':d[1]>0?' and up':' and down')+'    ·    '+(round(at*10)*.1).toFixed(1)+' m'
}
function growMark(){
 const leaves=Array.from({length:4},(_,i)=>'<i id="floret'+i+'"><svg width="19" height="19" viewBox="-10 -10 20 20"><path fill="currentColor" d="M0 -9Q4 -5 1 -1Q6 -4 9 0Q4 3 1 1Q4 5 0 9Q-4 5 -1 1Q-5 4 -9 0Q-4 -4 -1 -1Q-4 -5 0 -9Z"/></svg></i>').join('');
 return '<div id="myrian" hidden><div id="buds">'+leaves+'<small id="budsLeft"></small></div><span id="budName"></span><div id="wingWind"></div><div id="wingGuide"></div></div>'
}