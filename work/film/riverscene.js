// Independent of rendering. The camera, people and sound share the same 24 Hz clock.
const form=flags[1],track=+flags[2]||0,fps=24,dt=1/fps;
const sequence=[[7,5.5,0,0],[7,6.5,1,2],[8,6,1,2],[24,6,0,0],[82,6.5,2,0],[91,11.25,0,0]];
const total=sequence.reduce((n,s)=>n+s[1],0);
let printed=null;
if(form==='sound')window.listenDuration=total;
initHUD();setMode('start');begin('city',true);quality=3;renderScale=1;
for(let i=0;i<36;i++){time+=1/12;tickPeople(1/12)}
function poseCut(index){
 let [id,duration,light,weather]=sequence[index];
 keys.clear();visitSite(sites[id],true);
 day=light;setWeather(weather,true);changeShift();shadowDay=-1;
 if(index===0)posAt(-16.962,3,171.36,-.106,.061,false,true);
 if(index===1)posAt(-26.25,3,154.75,1.562,.15,false,true);
 if(index===2)posAt(-33.74,3.17,158.442,.721,-.086,false,true);
 if(index===3)posAt(184.75,52.11,93.82,PI*.5,.106,false,true);
 if(index===4)lantern=true;
 if(index===5){
  bookOuting(true);
  let gap=6.36+trackEpoch-time,n=round(gap*60);
  for(let i=0;i<n;i++){time+=gap/n;advanceSkiff(gap/n)}
 }
 streamRooms(cam.x,cam.y,cam.z);
 return round(duration*fps)
}
function runCut(k,j){
 const t=j*dt,d=sequence[k][1],u=clamp(t/d);
 keys.clear();time+=dt;tickPeople(dt);tickWeather(dt);
 let w=(a,b,slow=true)=>{if(t>=a&&t<b){keys.add('KeyW');if(slow)keys.add('KeyX')}};
 if(k===0){
  player.yaw=mix(-.021,.737,smooth(.86,4.84,t));player.pitch=.044-.061*u;
  w(.25,4.22);
  if(j===22&&form==='sound')callAcross();
 }
 if(k===1){
  player.yaw=mix(1.559,1.808,smooth(1.4,5.91,t));player.pitch=.611-.618*smooth(0,4.4,t);
  w(1.82,4.36)
 }
 if(k===2){
  player.yaw=.962+.492*smooth(.01,5.963,t);player.pitch=-.119-.096*u;
  w(.88,1.185)
 }
 if(k===3){
  player.yaw=PI*.5-.065+.036*u;player.pitch=.057+.242*sin(PI*u);
  w(.21,5.038,false)
 }
 if(k===4){
  player.yaw=-.038-.988*smooth(.72,6.53,t);player.pitch=-.077+.188*sin(PI*u);
  w(.17,5.62,false)
 }
 if(k===5)advanceSkiff(dt);
 else advance(dt);
 if(k===0)cam.fov=62-5*u;
 if(k===1)cam.fov=67;
 if(k===2)cam.fov=57-8*u;
 if(k===3)cam.fov=69-6*u;
 if(k===4)cam.fov=74;
 if(j%12===0)streamRooms(cam.x,cam.y,cam.z);
 zone=roomName(player.x,player.y,player.z);
 if(form==='sound')tickAudio()
}
if(form==='proof'){
 let out=gloss(),g=out.getContext('2d');
 for(let k=0;k<sequence.length;k++){
  let n=poseCut(k),targets=[2,n>>1,n-1];
  for(let j=0;j<n;j++){
   runCut(k,j);
   let b=targets.indexOf(j);
   if(b<0)continue;
   render();
   g.drawImage(canvas,b*472,k*266,472,266);
   g.fillStyle='#111a';g.fillRect(b*472,k*266+243,269,23);g.fillStyle='#ffedcc';g.font='13px Georgia';
   let a=hearingPlace();g.fillText([k,b,zone,round(cam.x*10)/10,round(cam.z*10)/10,a.kind,a.shade].join(' '),b*472+4,k*266+259)
  }
 }
}
if(form==='video'){
 for(let z=0;z<track;z++){let n=poseCut(z);for(let j=0;j<n;j++)runCut(z,j)}
 let k=track,first=poseCut(k),length=first;
 for(let j=0;j<5;j++)render();
 await flushVideo({frames:length,fps,width:W,height:H,rate:10600000,codec:'avc1.640029'},i=>{
  runCut(k,i);
  render()
 })
}
if(form==='sound'){
 const delivery=carrier();prefs.volume=.58;initAudio();await ear.ready;
 let index=0,n=poseCut(index),offset=0;
 runCut(index,0);
 let gate=ac.suspend(dt),done=ac.startRendering(),frames=round(total*fps);
 for(let j=1;j<frames;j++){
  await gate;
  if(j-offset>=n){offset=j;n=poseCut(++index)}
  runCut(index,j-offset);
  if(j+1<frames)gate=ac.suspend((j+1)*dt);
  await ac.resume()
 }
 let r=await done,pcm=new Int16Array(r.length*2);
 for(let c=0;c<2;c++){
  let samples=r.getChannelData(c);
  for(let i=0;i<samples.length;i++)pcm[2*i+c]=round(32767*clamp(samples[i],-1,1))
 }
 delivery({total,mix:ear.report(),packets:[[0,total,'pcm',pcm.byteLength]]},[new Uint8Array(pcm.buffer)])
}
