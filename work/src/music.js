// Music conductor


// The same short lift, A-C-D, reaches the stalls as a work song and
// the water as a slow answer. The alto player has to stop for breath.
const klVoices={};
function playedNote(kind,n,t,d,v,pan,out,pt=null){
 if(!ear||!prefs.audio||!prefs.music||!n||v<=0)return;
 let samples=klVoices[kind]??=Object.keys(recordsKL.cues).filter(k=>k.startsWith(kind)&&recordsKL.cues[k].key);
 let name=samples.reduce((u,k)=>abs(recordsKL.cues[k].key-n)<abs(recordsKL.cues[u].key-n)?k:u);
 let m=recordsKL.cues[name],winds=kind==='recorder',bow=kind==='viol',wire=kind==='guitar';
 let rate=pow(2,(n-m.key+betweenSound(-.027,.027))/12);
 let offset=bow?betweenSound(.019,.122):0;
 let len=Math.min((m.seconds-offset)/rate,d);
 let level=(wire?.056:.133)/m.rms;
 clipSound(name,v*level*betweenSound(.937,1.057),{t,rate,skip:offset,len,pan,out,pt,range:24,
  attack:bow?min(.38,d*.19):winds?min(.064,d*.17):wire?.017:.002,
  fade:bow?min(.62,d*.381):winds?min(d*.226,.154):min(.229,d*.294),
  hz:bow?6520:winds?4680:wire?2940:5000})
}
const klPhrase={
 // chord numbers refer to the actual voicings below. Each row is a bar.
 town:{u:.324,m:6,changes:[0,0,3,6,5,3,2,0,0,5,7,3,4,5,6,0],
  tune:[[0,57,60,62,0,64],[65,0,64,62],[0,55,59,60,0,62],[57,0,0,0,55,57],[59,0,55,62,0,59],[60,0,0,55,0,52],[53,55,57,60,57,53],[50],[],[62,0,67,67,65,62],[64,0,0,59,60,62],[60,0,0,0,64,67],[69,0,67,65,60,0],[62,0,59,55,57,59],[57,0,52,55,52,0],[50]]},
 blue:{u:.469,m:6,changes:[0,8,4,3,5,2,6,0,9,5,8,3,4,2,6,0],
  tune:[[],[57,0,60,62],[65,0,0,64,0,62],[60],[],[57,0,53,50,0,48],[52,0,55,57],[50],[0,0,0,69,67,65],[67,0,0,62],[60,0,0,57,0,60],[64,62,60,55],[],[60,0,57,53,55,57],[52,0,0,0,48,52],[50]]},
 palace:{u:.462,m:8,changes:[0,4,2,3,5,7,6,0,9,4,5,3,2,5,6,0],
  tune:[[50,0,0,0,57,0,60,0],[65,0,0,0,64,0,60,0],[62,0,0,60,0,0,57,0],[55],[0,0,0,0,59,0,62,0],[64,0,0,0,59,0,55,0],[57,0,0,0,52,0,55,0],[50],[],[57,0,0,0,60,0,65,0],[67,0,0,65,0,0,62,0],[64],[],[59,0,0,62,0,0,55,0],[57,0,0,55,52,0,48,0],[50]]},
 garden:{u:.459,m:5,changes:[4,3,5,0,8,4,3,0,2,0,5,3,2,5,6,0],
  tune:[[],[55,0,60,64],[62,0,59,55],[57],[],[60,0,57,53],[52,55,60,55],[50],[],[65,62,57,53],[55,0,59,62],[64,0,60,55],[57],[],[48,0,52,55],[50]]},
 tavern:{u:.259,m:7,changes:[0,0,3,0,5,4,6,0,4,3,5,0,2,5,6,0],
  tune:[[57,60,62,64,65,64,62],[57,0,53,50,57,0,55],[52,55,60,62,64,62,60],[62,0,57,53,50],[55,0,59,62,67,0,65],[65,64,60,57,53,57,60],[64,0,60,57,52,55,57],[50,0,0,0,0,52,53],[57,0,60,65,65,64,60],[64,62,60,55,52,55,60],[62,0,59,55,59,60,62],[57,0,53,50,53],[53,57,60,62,65,64,60],[59,55,62,0,55,0,59],[57,60,64,0,60,57,52],[50]]},
 root:{u:.618,m:6,changes:[0,9,8,3,0,7,6,0],tune:[[],[],[50,0,0,0,53],[52],[],[],[48,0,0,52],[50]]}
};
const klChords=[
 [38,45,50,53,57,62,65],[34,41,46,50,53,58,62],[34,41,50,53,57,62,65],
 [36,43,48,52,55,60,64],[41,48,53,57,60,65,69],[31,38,47,50,55,59,62],
 [33,40,45,48,52,57,60],[40,47,52,55,59,64,67],[36,43,50,53,57,60,62],[38,45,50,55,57,60,62]
];
function klBar(theme,k,cycle){
 if(theme==='gate')return bronzeBar(k);
 let row=klPhrase[theme],i=k%row.tune.length;
 const u=row.u,m=row.m,b=row.changes[i],c=klChords[b],lead=row.tune[i],a=ear.area;
 const sea=theme==='blue',court=theme==='palace',night=theme==='garden',deep=theme==='root',ale=theme==='tavern',market=theme==='town';
 let inn=ale?ear.songPoint:null;
 let events=[],gain=sea?1.07:deep?.76:night?.93:1;
 function note(beat,who,key,span,level,pan=0,p=null){
  if(!key)return;
  let lag=betweenSound(-.011,.012)+.012*sin(beat*2.32);
  events.push([max(0,beat*u+lag),who,key,span*u,level*gain,pan,p]);
 }
 const light=day===2||rainLayer>.71;
 if(!ale&&(sea||court||deep||night||!cycle&&i%8<4||cycle&&i>7)){
  const bass=c[0]+(c[0]<35&&court?12:0);
  if(deep||i!==15||court)note(0,'viol',bass,m+1.05,(deep?.228:sea?.265:court?.247:.16),-.23);
  if(court||sea&&k%8>3||deep&&k%3===0||night&&i%4<2){
   note(.32,'viol',c[1]+(deep?0:12),m-.21,court?.146:.112,.36)
  }
 }
 if(ale||market){
  note(0,'bass',c[0],3.39,.282,-.076,inn);
  if(i%4!==3)note(ale?4:3,'bass',c[1],2.24,.163,.04,inn);
  if(ale||!light&&i>0){
   let beats=ale?[0,2,4,5.51,6]:i%4===2?[0,1.52,3,4,5.5]:[0,3,5];
   for(let beat of beats)note(beat,'skin',beat===0||beat===4&&ale?1:2,2.7,beat===0?.263:.128,.21,inn);
   if(ale||i%8>3)for(let beat of (ale?[1,3,5,6]:[1,2,4,5]))note(beat,'seed',1,1,.074,-.38,inn)
  }
 }
 if(!deep&&(ale||!court||i%4===2)){
  let order=ale?[[0,1],[1,3],[2,4],[2.05,5],[3.31,3],[4,2],[4.04,4],[6,3]]:
    market?[[0,1],[.05,3],[1,4],[2.51,3],[3,2],[4,5],[5,3]]:
    sea?[[0,2],[1.39,4],[2.1,5],[4.14,3],[5.08,4]]:
    [[0,1],[.23,3],[1.78,5],[3,4],[4.14,2]];
  for(let [beat,j] of order){
   if(!ale&&(i%4===3&&beat>1||i%4===0&&j===4||beat>=m||sea&&i%6===0&&beat>2))continue;
   note(beat,'guitar',c[j],ale?3.06:4.19,(beat<.08?.322:j===5?.263:.198)*(night?.79:1),-.41+.087*j,inn)
  }
 }
 let instrument=court||deep||sea&&i<8?'viol':ale||night&&i<8||market&&i<4?'guitar':'recorder';
 if(cycle%2===1&&market)instrument=i<8?'recorder':'guitar';
 if(cycle%2===1&&sea)instrument=i>7?'viol':'recorder';
 for(let j=0;j<lead.length;j++)if(lead[j]){
  let end=j+1;while(end<m&&!lead[end])end++;
  let d=end-j;
  let v=instrument==='recorder'?.127:instrument==='viol'?.243:.414;
  if(instrument==='recorder'&&d>2)d-=.32;
  let pitch=lead[j],barEnd=j===0&&i%4===3;
  if(barEnd&&instrument==='guitar')note(j+.107,'guitar',pitch+12,3.11,v*.62,.46,inn);
  if(!barEnd&&instrument==='recorder'&&pitch<54)pitch+=12;
  if(instrument==='recorder'&&j===0&&i%4===2)note(-.04,instrument,pitch+2,.226,v*.58,.21);
  note(j+.08,instrument,pitch,instrument==='guitar'?max(d+.48,1.67):d+(instrument==='viol'?.25:-.05),v*(1-.125*(j%2)),.286,inn)
 }
 return {events:events.sort((a,b)=>a[0]-b[0]),dur:m*u,bars:row.tune.length}
}
function scoreNote(at,kind,n,d,v,p,pt,out){
 if(!prefs.music||!prefs.audio)return;
 if(kind==='skin'||kind==='seed'){
  let drum=kind==='skin'?'framedrum'+((n===1?0:2)+(ear.hits++%2)):'shaker'+(ear.hits%2?0:3);
  clipSound(drum,v,{pan:p,t:at,pt,out,rate:betweenSound(.913,1.017),hz:8650})
 }else if(['stroke','soloBow','hide','deep','rim','intake'].includes(kind))bronzeSound(kind,n,at,d,v,p,out);
 else playedNote(kind,n,at,d,v,p,out,pt)
}
function musicBar(t){
 const e=ear,bar=klBar(e.theme||'town',e.bar||0,e.cycle||0);
 for(let [lag,who,key,d,v,p,pt] of bar.events){
  e.pending.push([t+lag,who,key,d,v,p,pt])
 }
 let gap=0;
 if(++e.bar===bar.bars){
  if(e.theme==='gate')e.gateRelease=t+bar.dur+.44;
  e.cycle++;e.bar=0;
  gap=e.theme==='tavern'?betweenSound(1.05,3.42):e.theme==='root'?betweenSound(18,36):betweenSound(8.3,22.7)
 }
 barSeq++;return bar.dur+gap
}
function newScore(t,tide,drums){
 let e=ear,a=e.area;if(!e.buf.players)return;
 if(!a)return;
 if(!e.songPoint){let q=people.find(o=>o.name==='Tansy'&&o.role==='Minstrel');e.songPoint=q?[q.x,q.y+1.1,q.z]:[-31.37,4.32,156.51]}
 let inn=hypot(cam.x-e.songPoint[0],cam.y-e.songPoint[1],cam.z-e.songPoint[2]);
 let theme=inn<16.2||a.inn?'tavern':a.below?'root':
  a.grove||paperWing?'garden':a.high||a.air||a.sail||a.shore>.53?'blue':
  ['hall','loft','stone','sept'].includes(a.kind)||a.x>107&&a.z>15&&a.z<161&&a.x<260?'palace':day===2||a.green?'garden':'town';
 if(bronzeTheme(e,a,t))theme='gate';
 let house=unlocks.air&&harpHere&&dd(cam.x,cam.z,harpHere.p[0],harpHere.p[2])<180&&abs(cam.y-harpHere.p[1])<3.72;
 if(e.target!==theme){e.target=theme;e.arrived=t}
 let suppressed=!prefs.music||house||a.kind==='crypt'&&a.y>15&&hypot(a.x-214,a.z-91)<10.2||tide||drums>.121||t<e.rest;
 if(!e.theme||e.target!==e.theme&&t-e.arrived>(theme==='tavern'||a.below||e.theme==='tavern'?.194:.532)){
  if(!e.staves)e.staves={};
  if(e.voice){
   audioAim(e.voice.gain,0,t,.274);
   e.staves[e.theme]=[e.bar,e.cycle,t]
  }
  e.voice=gainNode(e.score,0);e.theme=theme;e.bar=0;e.cycle=0;
  let previous=e.staves[theme];
  if(theme!=='gate'&&previous&&t-previous[2]<214){e.bar=previous[0];e.cycle=previous[1]}
  e.pending=[];nextMusic=t+(theme==='root'?3.11:theme==='tavern'?.08:e.theme==='town'?1.584:.874)
 }
 audioAim(e.voice.gain,suppressed?0:(e.theme==='gate'?.917:e.theme==='tavern'?1.108:a.home?.492:a.below?.614:.902)*(1-.27*rainLayer),t,suppressed?.167:.473);
 if(suppressed){
  e.pending.length=0;
  if(nextMusic<t+.17)nextMusic=t+.35;
  return
 }
 if(t>nextMusic+.41){nextMusic=t+.107;e.pending.length=0}
 if(t+.29>=nextMusic)nextMusic+=musicBar(nextMusic);
 while(e.pending.length&&e.pending[0][0]<t+.236){
  let [at,kind,n,d,v,p,pt]=e.pending.shift();
  if(at<t-.169)continue;
  scoreNote(at,kind,n,d,v,p,pt,e.voice)
 }
}
