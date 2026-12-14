// The Bronze Gate. Two ways uphill, then a single path down the carpet.
// The short pulses group 3+3+2+2+2 across a four-beat bar. The cellos
// stretch the whistled A, C and D over the bar line, against that pulse.
function bronzeWay(a,continuing=false){
 const {x,z}=a;
 if(a.air||a.below||a.sail||a.home||a.grove||a.high||a.publicRoom||x<18)return 0;
 if(continuing&&x>=99&&x<=233&&abs(z-92)<(x>177?15:21)&&a.y>23&&a.y<64)return 3;
 if(a.room||a.alt>4.9||x>118)return 0;
 if(x>95&&abs(z-92)<10.4)return 3;
 for(let n=0;n<2;n++){
  const path=arterial[n];
  for(let j=0;j<3;j++){
   const [x0,z0]=path[j],[x1,z1]=path[j+1];
   if(x<x0-10||x>x1+10)continue;
   const u=x1-x0,v=z1-z0,s=clamp(((x-x0)*u+(z-z0)*v)/(u*u+v*v));
   if(dd(x,z,x0+u*s,z0+v*s)<(continuing?113:n?47:31))return n+1
  }
 }
 return 0
}
function bronzeTheme(e,a,t){
 const active=e.theme==='gate',road=bronzeWay(a,active);
 if(!road){
  if(active&&t-(e.lastRoad??t)<1.45&&a.kind==='lane'&&!a.air)return true;
  if(!active&&t-(e.lastRoad??t)>22)e.gateDone=false;
  return false
 }
 e.lastRoad=t;
 if(e.gateDone)return false;
 if(active&&t>=e.gateRelease){e.gateDone=true;return false}
 if(!active){e.approach=road;e.gateRelease=Infinity}
 e.courtPower=smooth(56,107,a.x);
 return true
}
// Bass, fifth or suspension, inner part. Each melodic entry gives the
// onset in eighths, pitch and bow length. Empty measures leave real rests.
const bronzeParts=[
 [38,45,53,[[4,45,3.4],[8,48,2.9],[11,50,6.1]]],
 [38,45,52,[[6,53,3.2],[9,52,2.5]]],
 [34,41,50,[[0,50,5.1],[5,45,2.31],[8,46,3.7]]],
 [31,38,46,[[0,43,6.55],[8,41,1.83],[10,45,1.87]]],
 [38,45,53,[[0,50,6.5],[6,57,3.21],[9,60,2.89]]],
 [36,43,52,[[0,62,5.55],[6,60,2.1],[8,55,4.3]]],
 [34,41,50,[[0,58,4.2],[4,57,2.4],[6,53,2.3],[8,50,4.3]]],
 [33,40,49,[[0,52,8.2],[9,49,2.2]]],
 [31,38,46,[[0,50,3.1],[3,55,4.6],[8,57,3.25]]],
 [39,46,55,[[0,58,7.3],[8,55,2.4],[10,51,2.1]]],
 [38,45,53,[[0,50,5.4],[6,45,2.25],[8,48,2.3],[10,50,2.26]]],
 [33,40,49,[[0,52,5.2],[6,49,1.91]]],
 [34,41,50,[[0,62,6.34],[6,65,2.45],[9,64,3.1]]],
 [36,43,52,[[0,60,5.6],[6,55,3.1],[9,57,3.1]]],
 [38,45,53,[[0,62,7.91],[8,60,2.15],[10,57,2.29]]],
 [41,48,57,[[0,53,3.5],[4,57,1.85],[6,60,4.13],[10,65,2.43]]],
 [31,38,46,[[0,67,6.24],[6,65,1.95],[8,62,4.02]]],
 [39,46,55,[[0,63,5.65],[6,62,1.9],[8,58,2.21],[10,55,2.31]]],
 [34,41,50,[[0,53,3.66],[4,57,1.95],[6,62,6.11]]],
 [33,40,52,[[0,61,5.89],[6,57,2.29],[8,52,2.15],[10,49,2.08]]],
 [38,45,53,[[0,50,7.4],[8,53,2.1],[10,52,2.19]]],
 [36,43,52,[[0,48,5.1],[6,45,2.11],[9,48,3.32]]],
 [38,45,53,[[0,50,12.9]]],
 [38,45,50,[]]
];
const bronzeUnit=.218;
function bronzeBar(k){
 const i=k%bronzeParts.length,[bass,fifth,inner,line]=bronzeParts[i],u=bronzeUnit;
 const opening=i<4,peak=i>=12&&i<20,vacant=i===11,close=i>=20;
 const north=ear.approach===2,top=ear.courtPower??smooth(3,11,i),events=[];
 const force=[.36,.41,.48,.51,.63,.68,.74,.68,.83,.86,.88,.63,1,.92,1,1,1,1,1,.97,.69,.38,.22,.07][i];
 const push=force*(.87+.13*top),sway=(i%2?-1:1);
 function put(beat,who,key,span,vol,pan){
  if(vol<=0||vacant&&beat>7.8||beat>=12)return;
  let lag=max(0,beat*u+betweenSound(-.008,.009)+.006*sin(beat*1.57));
  events.push([lag,who,key,span*u,vol,pan,null])
 }
 // An open fifth slowly gives way to thirds. Keep the bass a little left
 // and answer the leading player with the other desk on the right.
 if(i!==23){
  put(0,'viol',bass, vacant?7.5:13.11,.113+.139*push,-.19);
  if(i>1||north)put(.17,'viol',fifth,vacant?6.7:12.36,.144*push,.37);
  if(i>3&&!vacant)put(.31,'viol',inner,12.04,.122*push,-.49);
  if(peak)put(.14,'viol',inner+12,11.88,.063,.59)
 }
 for(let [b,n,d] of line){
  put(b,'soloBow',n,d+.21,.277+.088*push,.105);
  if(peak||i===20)put(b+.11,'viol',n-12,d+.061,.185,-.31);
  if((i===5||i===6||i===9||i===10||peak)&&b<5)put(b+.16,'viol',n+12,min(6,d),.039+.041*push,.45)
 }
 // A slow contrary line over the return. It climbs as the melody descends,
 // then hangs on the seventh before the final half-step resolution.
 if(peak){
  const cantus=[[69,70],[67,64],[65,69],[69,72],[70,67],[67,63],[65,62],[64,61]][i-12];
  put(.51,'viol',cantus[0],6.68,.106,-.52);
  put(6.38,'viol',cantus[1],6.47,.114,-.52)
 }
 if(i<21){
  const group=[0,3,6,8,10],plan=[bass+12,fifth,bass+12,inner,fifth];
  for(let j=0;j<5;j++){
   let b=group[j],p=plan[j];
   if(i<2&&j===3||vacant&&j>1)continue;
   let v=(j===0?.228:j===2?.189:.151)*(.64+.53*push);
   if(!opening||north||j===0)put(b,'stroke',p,j===0?1.86:1.44,v,-.38);
   if(i<7||i>=16)put(b+.045,'bass',j===0?bass:fifth,2.3,j===0?.225:.115,.13);
   if(opening&&!north||i===5||i===8)put(b+.11,'guitar',p+12,2.91,.145,-.31);
   if((peak||i>=8&&i<11)&&j<4)put(b+.91,'stroke',j%2?fifth+7:inner,1.28,.137*push,.42)
  }
  if(!vacant&&i>3&&i!==20){
   let turn=i%2?[1,4,7,11]:[2,5,9,11];
   for(let beat of turn)put(beat,'stroke',beat===11?inner+7:fifth+12,1.23,(peak?.15:.086)*push,.54)
  }
  if(!opening||north||i===0||top>.7){
   put(0,'hide',1,5,(.26+.183*push)*(i===0?.85:1),-.12);
   if(i>1&&i<20)put(6,'hide',2,2.9,.31*push,.28);
   if((peak||i%2)&&i<20)put(10,'hide',2,2.55,.234*push,-.33);
   if(i<20&&i%4===3)for(let b of [4,5,8,9,11,11.5])put(b,'rim',1,1.7,(.122+.049*(b%2))*push,.37*sway);
   if(peak||i===8||i===10)for(let b of [2,3,5,7,9,11])put(b,'rim',1,1.51,(b===3?.166:.081)*push,-.31*sway)
  }
  if(i===4||i===8||i===12||i===16||i===20){
   put(.048,'deep',0,9.8,i===12?.43:.339,.07);
   put(.116,'stroke',bass+12,3.24,.21,.44)
  }
 }
 if(i===11||i===19)put(i===11?7.56:6.51,'intake',0,i===11?3.45:5.44,.078,.18);
 if(i===21||i===22)for(let [b,p] of (i===21?[[6,57],[9,60]]:[[0,62],[3.07,69]]))put(b,'guitar',p,7.1,.163,-.11);
 return {events:events.sort((a,b)=>a[0]-b[0]),dur:u*12,bars:bronzeParts.length}
}
// A new bow starts inside a sustained cello sample, with independent
// envelopes for the broad solo line and the short answering strokes.
function bronzeSound(kind,n,t,d,v,pan,out){
 if(kind==='stroke'||kind==='soloBow'){
  const short=kind==='stroke';
  let name='viol'+[36,43,47,50,53,57,60,64].reduce((a,b)=>abs(a-n)<abs(b-n)?a:b);
  let m=recordsKL.cues[name],slip=short?betweenSound(.36,3.58):betweenSound(.122,.624);
  let rate=pow(2,(n-m.key+betweenSound(-.026,.026))/12);
  clipSound(name,v*.135/m.rms,{t,rate,pan,out,skip:slip,len:d,hz:short?4930:7660,
   attack:short?.019:min(.109,d*.24),fade:short?d*.52:min(.42,d*.32)});return
 }
 if(kind==='hide'||kind==='deep'||kind==='rim'){
  const deep=kind==='deep',rim=kind==='rim';
  let tone=deep?.443:rim?1.122:n===1?.706:.86;
  let key='framedrum'+((rim?2:0)+ear.hits++%2);
  clipSound(key,v,{out,pan,t,len:d,rate:tone*betweenSound(.942,1.018),hz:deep?795:rim?5800:2440,fade:d*.36});
  if(deep||n===1&&!rim){
   clipSound('logdrum'+(deep?2:0),v*.47,{out,pan:-pan,t:t+.013,len:d,rate:deep?.525:.698,hz:1130,fade:d*.4});
   // The body of the drum falls in pitch beneath the skin transient.
   const membrane=ac.createOscillator(),env=gainNode(out,0);
   membrane.frequency.setValueAtTime(deep?87:116,t);
   membrane.frequency.exponentialRampToValueAtTime(deep?39:54,t+.129);
   env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(v*(deep?.255:.097),t+.015);
   env.gain.exponentialRampToValueAtTime(.00001,t+(deep?1.27:.62));
   membrane.connect(env);membrane.start(t);membrane.stop(t+1.29)
  }
  return
 }
 if(kind==='intake')clipSound('shaker3',v,{out,pan,t,len:d,rate:.426,hz:2990,attack:d*.39,fade:.124})
}
