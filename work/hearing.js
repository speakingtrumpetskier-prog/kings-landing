const segment=flags[1]||'compare';
const plan={
 gate:[['The Dragon Steps',69,0,1]],
 shelter:[['Fishmonger',12,2,1],['The Gilded Gull',8,2,1],['The Summer Nursery',8,0,2],['The Godswood',8,0,3]],
 dance:[['The Queen',27]],
 stride:[['Fishmonger',6],['The Long Pier',6],['The Great Hall',6],['The Minstrels',6],['The Drowned Bell',6],['The Gilded Gull',6]],
 voyage:[['The Long Pier',12],['The Swallow',16],['The Sevenpenny Sea',11]],
 probe:[['The Great Hall',8],['The Drowned Bell',7]],
 pipes:[['The Whispering Room',9],['The Great Cistern',7],['The Black Cells',7],['The Minstrels',10]],
 show:[['The Royal Sept',11],['The Great Square',10],['The High Loft',10],['The Swallow',9]],
 reply:[['Fishmonger',28,1,0]],
 busy:[['The Gilded Gull',11],['Street of Steel',9],['The Royal Kitchens',7],['The Godswood',9,0,3]],
 rain:[['Fishmonger',12,2,1],['The Gilded Gull',10,2,1],['The Summer Nursery',9,0,2]],
 score:[['Fishmonger',37]],
 openair:[['The Long Pier',19],['The High Loft',12],['The Godswood',9,0,3]],
 hall:[['The Great Hall',21],['The Drowned Bell',12]],
 compare:[['Fishmonger',8],['The Long Pier',7],['The Great Hall',7],['The Drowned Bell',8]],
} [segment]||[[segment.replaceAll('_',' '),12]];
let sec=plan.reduce((n,a)=>n+a[1],0);
const delivery=carrier();
window.listenDuration=sec;
initHUD();setMode('start');begin('city',true);quality=1;
prefs.music=!flags.includes('dry');prefs.volume=.52;
prefs.audio=true;initAudio();
if(!ac)throw Error('Sound disabled');
if(typeof ear!=='undefined'&&ear?.ready)await ear.ready;
let next=0,part=0,here=0,sitesLog=[],eventAt=0;
const renderTick=1/12;
let offset=0,trace={};
if(segment==='probe'){
 prefs.music=false;prefs.ambience=0;audioLevels()
}
function listenFrame(t){
 if(t+.0001>=next&&part<plan.length){
  keys.clear();
  let [name,duration,weather=0,hour=0]=plan[part++];
  let s=sites.find(o=>o.name===name)||sites.find(o=>o.name.includes(name));
  if(!s)throw Error('No location '+name);
  visitSite(s,true);day=hour;changeShift();setWeather(weather,true);
  zone=roomName(player.x,player.y,player.z);
  sitesLog.push([s.name,zone,player.x,player.y,player.z,t]);
  here=next;next+=duration;
 }
 let l=t-here;
 time+=renderTick;tickPeople(renderTick);tickWeather(renderTick);
 if(segment==='shelter'&&part===1){
  if(l===0)posAt(-22,3,145,0,0,false,true);
  if(l<3.1||l>7.63){player.x=cam.x=-20}else{player.x=cam.x=-22}
  const a=hearingPlace();
  if(round(l*12)%12===0)(trace.cover??=[]).push(a.shade)
 }
 if(segment==='dance'){
  if(!l){eventAt={last:-1,t:0,lead:1,extra:true};ear.rest=29}
  eventAt.t=l;danceScore(eventAt)
 }
 if(segment==='stride'){
  if(l>.83&&l<4.32)keys.add('KeyW');else keys.delete('KeyW');
  advance(renderTick);
  if(round(l*12)%12===0)(trace.floors??=[]).push(hearingPlace().floor)
 }
 if(segment==='voyage'){
  if(part===1){
   if(l===0)startSailing(wharves[5]);
   keys.add('KeyW');advanceSkiff(renderTick)
  }
  if(part===2&&!l){glassWatch={};trackEpoch=time-.001;saltBirth=time}
  if(part===3){
   if(l===0){pocket={x:5.113,z:1.434,v:.71};player.y=poolSurface;player.x=toyX+5.113;player.z=toyZ+1.434;}
   cam.x=player.x;cam.z=player.z;cam.y=poolSurface+.23
  }
 }
 if(segment==='probe'){
  const a=hearingPlace(),e=ear;
  roomSound(a,t);finishSound(t);
  if(part===1){
   let p=[cam.x+3,cam.y,cam.z];cam.yaw=l<2.1?0:PI;
   if([12,48].includes(round(l*12))){
    trace[l]=soundRay(p);clipSound('forge1',.65,{pt:p,range:12,len:.26,fade:.04});
   }
   if(round(l*12)===68){
    const f=homes[0];let y=f.y+1.59;
    let end=[f.x+f.c*(f.w+3.3),y,f.z-f.s*(f.w+3.3)];
    trace.wallDepth=soundWall(f.x,y,f.z,...end);
    trace.toExterior=hypot(f.x-end[0],f.z-end[2]);
    trace.throughDoor=soundWall(f.x,y,f.z,f.fX,y,f.fZ);
    trace.toDoor=hypot(f.x-f.fX,f.z-f.fZ)
   }
  }else{
   if(round(l*12)===12)clipSound('forge1',.65,{len:.26,fade:.04});
   if(round(l*12)===43){prefs.audio=false;audioLevels();tone(440,t+.61,1.89,.84)}
  }
  return
 }
 if(segment==='pipes'){
  if(part===1&&round(l*12)===27)earToPipe();
  if(part===4&&round(l*12)===12)startSong(false)
 }
 if(segment==='show'){
  if(part===1){if(!l){eventAt={beat:-1};posAt(186,52.18,16.5,PI/2,.02,false,true);ear.rest=10.6}vowsMusic(eventAt,l)}
  if(part===2){
   if(!l)findTheShoal();
  }
  if(part===3&&!l){glassStart=time;glassSong=true;songCue=-1}
  if(part===4&&!l){glassStart=-1e4;glassSong=false;glassWatch={};trackEpoch=time-.01;saltBirth=time}
 }
 if(segment==='compare'){
  player.yaw+=(l>2.8&&l<5 ? .085:0);
  if(l>.64&&l<2.7)keys.add('KeyW');else keys.delete('KeyW');
  advance(renderTick);
 }
 if(segment==='reply'){
  if(eventAt===0&&l>=1){callAcross();eventAt++}
  if(eventAt>=1&&eventAt<=3&&l>eventAt*4+.1){
   let s=fogTarget();visitSite(meetingSpot(s),true);
   setMode('story');heldFocus=s;s.focus=true;fogGreeting(s,'visitor');$('#storyActions button').click();eventAt++
  }
  if(l<4)cam.yaw=player.yaw=.91*sin(t*1.83);
 }
 if(segment==='gate'){
  const across=player.x>101.93;
  const X=across?218:102,Z=across?92:91;
  player.yaw=atan2(X-player.x,player.z-Z);
  if(l>1&&player.x<217.6)keys.add('KeyW');else keys.delete('KeyW');
  if(l<9||l>23&&l<37)keys.add('KeyX');else keys.delete('KeyX');
  advance(renderTick);
  if(round(l*12)%12===0)(trace.court??=[]).push([round(player.x),round(player.z),ear.theme||'',ear.cycle||0,ear.bar||0]);
 }
 if(segment==='busy')cam.yaw=player.yaw+=.034;
 zone=roomName(player.x,player.y,player.z);
 tickAudio();
}
listenFrame(0);
let gate=ac.suspend(renderTick);
let rendering=ac.startRendering();
for(let j=1;j<sec*12;j++){
 await gate;
 listenFrame(j/12);
 if(j+1<sec*12)gate=ac.suspend((j+1)/12);
 await ac.resume()
}
let result=await rendering;
let data=new Int16Array(result.length*2);let peak=0,energy=0;
for(let ch=0;ch<2;ch++){
 let lane=result.getChannelData(ch);
 for(let i=0;i<lane.length;i++){
  const v=lane[i];peak=max(peak,abs(v));energy+=v*v;
  data[2*i+ch]=round(32767*clamp(v,-1,1))
 }
}
let metrics={trace,segment,sec,peak,rms:sqrt(energy/data.length),sitesLog,packets:[[0,sec,'pcm',data.byteLength]]};
if(typeof ear!=='undefined'&&ear)metrics.mix=ear.report?.();
delivery(metrics,[new Uint8Array(data.buffer)]);
