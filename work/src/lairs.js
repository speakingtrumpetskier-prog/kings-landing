// Two passages in the ruined arena lead down to a drum and forty vaulted cells.
// Each vault occupies one sector. The brickwork opens into a full ring walk near the ends.
let layingLairs=false;
const lairDepth=-27,lairStep=TAU/40,lairPortals=[],denNames=['The Humming Stone','The Salt Bell','The Sky Organ','The Ember Glass'];
function inLair(x,y,z){return y< -2&&y>=lairDepth-2&&dd(x,z,33,-137)<84*84}
function planeOf(x,y,z){return inLair(x,y,z)?'den':underground(x,y,z)?'vault':'street'}
function mapLayer(g){return g==='den'||g==='vault'?g:'street'}
function siteLayer(s){return s.den?'den':s.below?'vault':'street'}
function lairName(x,z){
 let d=hypot(x-33,z+137),i=(40+round(atan2(x-33,z+137)/lairStep))%40;
 return d<39?'The Hollow Crown':d>62&&d<69?'The Keepers’ Walk':i%10===0?denNames[i/10]:'Vault '+(i+1)+'  ·  '+denNotes[i][0]
}
function denPoint(i,r){return [33+sin(lairStep*i)*r,-137+cos(lairStep*i)*r]}
function lairSites(){
 let s=site('The Hollow Crown',33,-124.27,0,'Take either stair in the Dragonpit. Beneath the sands, four voices can wake the carver’s dream.','den',lairDepth,8);
 s.below=s.den=s.important=true;
 for(let i=0;i<4;i++){
  let [x,z]=denPoint(i*10,70.61);
  let a=site(denNames[i],x,z,180-90*i,'At the far end of vault '+(i*10+1)+', try the '+['stone pipes','copper chimes','reed organ','glass harp'][i]+'. The keepers tuned the four to sound together.','den',lairDepth,1);
  a.below=a.den=true;a.echo=i
 }
}
function pitLeg(P,s){
 if(inLair(P.x,P.y,P.z)){
  let exit=lairPortals[(s.den?false:P.z< -137)?1:0].up;
  let pts=lairPath.seek(P,s.den?s:exit);
  return pts?.length?{pts,task:s.den?'':exit.label}:null
 }
 let gate=lairPortals[P.z< -137?1:0].down;
 let r=firstLeg(P,{x:gate.x,y:29.22,z:gate.z,name:'The Dragonpit'});
 if(r&&!r.task)r.task=gate.label;
 return r
}
function pitStairs(){
 for(let k of [1,-1]){
  const x=33,z=-137+22*k;
  tile(x,z);
  at(x,29.22,z,0,()=>{
   box(0,.018,0,2.62,.061,2.43,iron);
   for(let s of [-1,1]){
    box(1.275*s,.072,0,.115,.11,2.61,bronze,GILT);
    box(0,.072,1.194*s,2.62,.11,.105,bronze,GILT)
   }
   for(let j=-5;j<=5;j++)box(j*.221,.073,0,.094,.068,2.36,bronze,GILT);
   box(0,.126,0,2.43,.038,.144,brass,GILT);
   at(0,.163,0,0,()=>torus(0,.135,0,.181,.04,brass,12,GILT));
   lamp(1.089,.16,1.015*k,1.48,true)
  });
  way(x,30.22,z,'Descend below the sands',33,lairDepth,-137+27*k,k===1?0:180,'M opens a plan of the forty vaults.');
  let down=links.at(-1);down.den=down.below=true;
  way(x,lairDepth+1.18,-137+30.8*k,'Climb to the Dragonpit',33,29.22,-137+19*k,k===1?0:180,'The stair opens onto the arena.');
  let up=links.at(-1);up.den=up.below=true;
  lairPortals.push({up,down})
 }
}
function buildLairs(){
 fixed(582733,()=>{
  pitStairs();
  layingLairs=layingVaults=true;
  tile(33,-137);at(33,lairDepth,-137,0,()=>denHall());
  for(let i=0;i<40;i++){
   tile(...denPoint(i,58));at(33,lairDepth,-137,i*lairStep,()=>denVault(i))
  }
  layingLairs=layingVaults=false
 })
}
function denVault(i){
 const col=pick([0xa96750,0xad795c,0xc18766,0x885243]),ed=0xccaa85,ward=i%10===0,irt=0x624034,a=lairStep*.5,t=Math.tan(a),pitch=r=>r*t;
 let half=pitch(39);
 // Inward-facing facade and the raised gate with its brass teeth.
 gateway(0,0,39,6.33,16.25,1.17,4.65,8.57,col,RED,ed,11,1.34);
 eachSide(s=>{
  box(2.59*s,0,38.35,.49,5.55,.54,ed,STONE);
  box(2.59*s,0,38.33,.73,.73,.79,irt,RED);
  box(s*2.07,0,39,.161,6.1,.184,bronze,GILT);
  solid(s*2.07,0,39,.197,6,.212)
 });
 for(let j=-5;j<=5;j++){
  let x=j*.373,h=8.35-.326*x*x;
  rod([x,4.7,39],[x,h,39],.06,iron,5,.074,GILT);
  frustum(x,4.09,39,.014,.65,.143,5,bronze,GILT)
 }
 for(let h of [4.76,5.79,6.11])box(0,h,39,4.31,.142,.19,bronze,GILT);
 box(0,10.14,38.321,6.32,.37,.52,ed,STONE);
 box(0,11.48,38.42,6.36,.16,.26,irt,STONE);
 // Each sector owns the wall on its right-hand edge. The far ends are linked.
 at(0,0,0,a,()=>{
  let d=1/cos(a);
  wall(0,0,50.51*d,.72,10,23.31*d,col,RED);
  wall(0,0,75.61*d,.72,11,13.63*d,col,RED);
  at(0,0,65.5*d,PI*.5,()=>gateway(0,0,0,7.03*d,10.2,.72,4.88,5.99,col,RED,ed,9));
 });
 wall(0,0,81.53,pitch(82)*2+.76,14.29,.96,0x95604b,RED);
 let atRoof=(a,r)=>[pitch(r)*cos(a),7.63+pitch(r)*sin(a),r];
 for(let j=0;j<10;j++){
  let a=PI*j/10,b=PI*(j+1)/10;
  quad(atRoof(b,39),atRoof(a,39),atRoof(a,81.54),atRoof(b,81.54),col,RED,1.63/3,42.5/3,.84,.89,j*.54)
 }
 quad([-half,0,39],[half,0,39],[pitch(82),0,82],[-pitch(82),0,82],0xb99e87,FLAGS,2.8,12.21);
 for(let z of [43,50,58,65.5,72,79]){
  let r=pitch(z)-.354;
  arch(0,0,z,r*2,7.54+r,.346,.44,ed,STONE,9);
  eachSide(s=>{
   box(s*(r+.036),0,z,.471,7.6,.56,ed,STONE);
   box(s*(r+.058),7.2,z,.633,.355,.71,ed,STONE);
   if(z!==65.5){box(s*(r+.049),0,z,.63,.89,.73,irt,RED);solid(s*(r+.06),0,z,.62,7,.73)}
  })
 }
 for(let s of [-1,1]){
  let j=s===1?48:59;
  at(s*(pitch(j)-.48),0,j,-s*PI/2,()=>{
   torus(0,2.78,.12,.714,.126,bronze,11,GILT);
   detail(2,()=>{chainDrop(0,2.09,.207,1.97);for(let i=0;i<7;i++)rod([sin(i*.48)*.25,.16,i*.24],[sin((i+1)*.48)*.25,.159,(i+1)*.24],.072,iron,5)});
   box(2.51,1.61,.152,.83,.193,.7,iron);lamp(2.51,1.78,.217,1.59,false);
   light(2.51,2.43,.66,11,[1.55,.637,.178])
  });
  box(1.04*s,.003,60,.208,.009,42.11,ward?brass:0x715d47,ward?GILT:STONE);
  if(ward)for(let m=0;m<7;m++)drum(1.04*s,.008,43+m*5.37,.165,.025,6,denGlass[i/10],FIRE)
 }
 if(ward){
  let c=denGlass[i/10];torus(0,9.41,37.92,1.31,.134,brass,24,GILT);
  for(let j=0;j<4;j++){let a=j*PI*.5;rod([1.01*cos(a),9.41+1.01*sin(a),37.91],[0,9.41,37.91],.133,c,6,.246,FIRE)}
  fireBowl(-2.41,.01,37.1,1.47,false);fireBowl(2.41,.01,37.1,1.47,false);light(0,6.39,35.3,14,denLight[i/10]);
  denOrgan(i/10)
 }else denStation(i);
 detail(2,()=>{
  for(let j=0;j<23;j++){
   let z=roll(41,79),x=(j&1?1:-1)*roll(1.58,pitch(z)-.24);
   if(abs(z-65.5)>3.38)ball(x,-.002,z,roll(.11,.48),roll(.082,.296),roll(.085,.38),pick([irt,0xb37b62,ed,col]),5,3,ROCK,.18)
  }
 })
}

function denPlan(c,xy,k,w,h,small=false){
 const [x,z]=xy(33,-137),slab='#b9976c',dark='#332c2c',bore='#e6c995';
 c.save();c.fillStyle='#443636';c.fillRect(0,0,w,h);c.translate(x,z);
 circle2(c,0,0,82*k,slab,dark,2);circle2(c,0,0,39*k,bore,dark,1);
 circle2(c,0,0,28*k,null,'#926743',1);circle2(c,0,0,12*k,slab,'#8a5b35',1);
 c.scale(k,k);
 for(let i=0;i<40;i++){
  let read=found.has('keeper'+i),chord=i%10===0,sung=chord&&tuned(i/10);
  c.save();c.rotate(-i*lairStep);c.fillStyle=chord?(sung?'#95c4a8':'#f4d59e'):read?'#9fbc9a':bore;
  c.beginPath();c.moveTo(-2.74,38);c.lineTo(-5.99,81);c.lineTo(5.99,81);c.lineTo(2.74,38);c.fill();
  c.fillStyle=dark;c.fillRect(-2.176,38.8,.43,2.43);c.fillRect(1.76,38.8,.43,2.43);
  if(!small&&k>1.56){
   c.font='3.4px Georgia,serif';c.textAlign='center';c.fillStyle=chord?'#9a3327':'#543326';
   c.translate(0,76.49);c.rotate(i*lairStep);c.fillText(String(i+1),0,1.23)
  }
  c.restore()
 }
 circle2(c,0,0,65.52,null,'#e0b881',4.8);
 circle2(c,0,0,65.52,null,'#9a6548',.33);
 for(let j=0;j<20;j++)circle2(c,sin((j*2+.5)*lairStep)*35.26,cos((j*2+.5)*lairStep)*35.26,1.36,dark);
 for(let s of [-1,1]){
  c.fillStyle='#873931';for(let i=0;i<6;i++)c.fillRect(-2.49,30.4*s+.88*(i-2.5),4.98,.58)
 }
 c.restore()
}
function drawDen(){
 let n=echoCount();
 if(n)for(let i=0;i<4;i++)if(tuned(i)){
  let a=i*PI/2;
  at(33,lairDepth,-137,a,()=>{
   let x=0,z=36.75;
   for(let u=0;u<9;u++){
    let t=time*.327+u*.438,s=t-floor(t);
    ball(.76*cos(2.4*t+u),s*7.16,sin(3.7*t)+z,.071,.101,.071,denGlass[i],5,3,FIRE)
   }
   if(dd(cam.x,cam.z,33,-137)<26**2)for(let j=0;j<7;j++){
    let t=time*.38+j*.136,q=t-floor(t),r=3.79+q*2.24;
    ball(r*cos(t),.31+6*q,r*sin(t),.058,.087,.058,denGlass[i],5,3,FIRE)
   }
  });
  let [x,z]=denPoint(i*10,72.48);
  for(let j=0;j<10;j++){
   let t=time*.369+j*.071,q=t-floor(t);
   ball(x+2.21*cos(t*3+j),lairDepth+.48+6*q,z+1.41*sin(t*3+j),.077,.116,.079,denGlass[i],6,3,FIRE)
  }
 }
}
