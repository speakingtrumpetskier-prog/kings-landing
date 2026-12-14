// Survey high traffic locations, homes and their acoustic materials.
const fs=require('fs');
process.chdir(__dirname);
const h=fs.readFileSync('../outputs/Kings-Landing.html','utf8');
const code=h.slice(h.indexOf('// --- core ---'),h.indexOf('// --- main ---'));
const pre=fs.readFileSync('test-nav.js','utf8').split('console.log({homes:')[0];
const test=`
const startAtlas=performance.now();
for(let o of scene)airGrid(o);
let covers=[0,0,0,0],testpoints=[];
for(let k=0;k<rainTop.length;k++){
 const v=rainTop[k],m=v&7;
 if(!m)continue;covers[m]++;
 if(m!==2)continue;
 const x=(k%1536-768)/2,z=(floor(k/1536)-768)/2;
 if(z<132||z>185||x< -40||x>10)continue;
 const y=floorAt(x,z);
 if(!obstructed(x,y,z)&&!roomAt(x,z)&&rainAbove(x,y+1.67,z)===2&&!(rainAbove(x+2,y+1.67,z)||rainAbove(x-2,y+1.67,z)))testpoints.push([x,y,z])
}
console.log('survey',round(performance.now()-startAtlas),'ms',covers,'shelter',testpoints.length,testpoints.slice(0,6));
if(!(covers[1]>1000&&covers[2]>1000&&covers[3]>1000))throw Error('Missing rain materials');
ear={scans:0};let map={},issues=[],placed=[];
for(let s of sites){
 visitSite(s,true);zone=roomName(player.x,player.y,player.z);
 let a=hearingPlace();
 if(!acousticTuning[a.kind]||!Number.isFinite(a.leak??a.shore)||!a.floor)issues.push(s.name);
 (map[a.kind]??=[]).push(s.id+' '+s.name+' '+a.floor+' '+Math.round(a.shore*100))
}
for(let o of homes){
 let y=o.y+.21;
 posAt(o.x,y,o.z,0,0,false,true);zone=roomName(player.x,player.y,player.z);
 let a=hearingPlace();
 if(!a.home||a.kind!=='house')issues.push([o.idx,zone,player.x,player.z,a.kind]);
}
console.log(JSON.stringify(map,null,1));console.log('home',issues.length,issues.slice(0,8));
for(let j=0;j<4;j++){
 day=j;changeShift();
 for(let o of people){
 if(o.x> -41&&o.x<11&&o.z>132&&o.z<220&&!o.route&&(o.lines||o.say||['Lysa','Noll','Pella','Tansy','Mella','Jonnel','Ralf'].includes(o.name)))placed.push([j,o.id,o.name,o.role,round(o.x*100)/100,round(o.y*100)/100,round(o.z*100)/100,!!o.off,!!meetingSpot(o)])
 }
}
if(issues.length||!map.stone?.some(k=>k.includes('Black Cells'))||!map.hall?.some(k=>k.includes('Gallery board')))throw Error('Acoustic location mismatch');
console.log(placed.filter(o=>o[0]===0||o[0]===2));
// Only a surface arrival on a royal approach starts the cue. The floor
// below the court and fast travel into the Great Hall keep their own music.
let routeCheck=0;
for(const [name,road] of [['The Five Ways',2],['The Dragon Steps',1],['The Red Keep',3],['The Great Hall',0],['The Long Pier',0],['The Godswood',0],['The Whispering Room',0]]){
 const pt=sites.find(s=>s.name===name);
 if(!pt)throw Error('Missing '+name);
 visitSite(pt,true);zone=roomName(player.x,player.y,player.z);
 const a=hearingPlace(),which=bronzeWay(a);
 console.log(name,which,'expected',road,a.kind,a.y);
 if(which!==road)throw Error('Wrong entrance cue on arrival at '+name);
 if(road!==0&&bronzeWay({...a,air:true}))throw Error('Cue in flight')
}
for(const [side,path] of arterial.entries()){
 let e={},t=0;
 for(let j=0;j<3;j++){
  const [x,z]=path[j],[u,v]=path[j+1];
  for(let k=0;k<=50;k++){
   const X=mix(x,u,k/50),Z=mix(z,v,k/50);
   if(X<19)continue;
   posAt(X,floorAt(X,Z),Z,0,0,false,true);zone=roomName(player.x,player.y,player.z);
   const a=hearingPlace();
   if(!bronzeTheme(e,a,t))throw Error('Lost score on route '+[side,X,Z,a.kind,a.y]);
   e.theme='gate';t+=.2;routeCheck++
  }
 }
 if(e.approach!==side+1)throw Error('Wrong instrumentation');
 for(let x=103;x<=229;x+=2){
  posAt(x,floorAt(x,92),92,0,0,false,true);zone=roomName(player.x,player.y,player.z);
  const a=hearingPlace();
  if(!bronzeTheme(e,a,t))throw Error('Lost score inside gate '+[x,a.kind,a.y]);
  t+=.21;routeCheck++
 }
 e.gateRelease=t;
 if(bronzeTheme(e,hearingPlace(),t+.03))throw Error('Unwanted repeat')
}
let counts=[];
for(let approach of [1,2]){
 ear={seed:975,approach,courtPower:.45};
 let n=0;
 for(let i=0;i<bronzeParts.length;i++){
  const q=klBar('gate',i,0);
  for(let [lag,kind,pitch,span,v,p] of q.events){
   if(![lag,pitch,span,v,p].every(Number.isFinite)||lag<0||lag>=q.dur||span<=0||v<=0||abs(p)>1)throw Error('Score bounds '+i);
   n++
  }
 }
 counts.push(n)
}
if(counts[0]===counts[1])throw Error('Entrances sound identical');
console.log('Bronze Gate passed',routeCheck,'positions, events per road',counts);
`;
new Function('document','location',code+'\n'+pre+'\n'+test)({querySelector:()=>({style:{}})},{hash:''});
