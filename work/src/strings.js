// The eleven notes are in D Dorian. The instrument and its string anchors
// are part of the ballroom, so playing a note excites the string in the scene.
let harpHere,harpSession=null,hallNext=0;
const courses=[50,52,53,55,57,59,60,62,64,65,67];
const patternKeys=['A','S','D','F','G','H','J','K','L','U','I'];
const lesson=[[0,4],[.38,6],[.83,7],[1.37,8],[1.78,7],[2.1,4],[2.62,2],[3.46,3],[3.82,4],[4.46,1],[5.36,0]];
const struck=new Float64Array(11).fill(-50);
function stringPoints(u){
 let [x,y,z]=harpHere.p,a=harpHere.a,d=-.839+u*1.677;
 return [[x+d*cos(a),y+.346+u*.618,z-d*sin(a)],[x+d*cos(a),y+2.741-u*.88+.162*cos(u*5.6),z-d*sin(a)]]
}
function drawStrings(){
 if(!harpHere)return;
 const [x,y,z]=harpHere.p;
 if(dd(x,z,cam.x,cam.z)>39**2||abs(y-cam.y)>6)return;
 for(let i=0;i<11;i++){
  let [A,B]=harpHere.strings[i],age=time-struck[i],move=age>=0&&age<1.09;
  let color=move?blend(0xffb632,0xfeecbd,clamp(age*2)):i===10?0x6ecb98:0xf8dfab;
  if(!move){rod(A,B,.009,color,5);continue}
  let last=A;
  for(let j=1;j<=8;j++){
   let k=j/8,shift=.056*sin(age*57.3)*sin(k*PI)*exp(-age*4.8);
   let next=[A[0]+cos(harpHere.a)*shift,mix(A[1],B[1],k),A[2]-sin(harpHere.a)*shift];
   rod(last,next,.012,color,6,.012,age<.47?FIRE:GILT);last=next
  }
 }
}
function fitHarp(){
 if(!harpSession)return;
 let [x,y,z]=harpHere.p,a=harpHere.a,d=max(4.267,2.93/(innerWidth/innerHeight));
 Object.assign(cam,{x:x+sin(a)*d,y:y+1.321,z:z+cos(a)*d,yaw:-a,pitch:-.044,fov:56})
}
function playString(i,replay=false){
 let s=harpSession;if(!s||i<0||i>10)return;
 if(!replay){
  s.queue=[];
  if(s.record){
   if(s.start===null)s.start=time;
   s.air.push([round((time-s.start)*1000)/1000,i]);
   if(s.air.length>=40)finishPhrase();
   else $('#playing').textContent='Recording    ·    '+s.air.length+' / 40'
  }
 }
 struck[i]=time;
 let b=s.keys[i];b.classList.add('sings');
 if(ac&&prefs.audio)pluck(courses[i],ac.currentTime,.248,1.26,soundSpace)
}
function playPhrase(p){
 if(!harpSession)return;
 if(harpSession.record)finishPhrase();
 harpSession.queue=p.map(e=>[e[0]+time+.15,e[1]]);
 $('#playing').textContent=p===lesson?'Adel’s dance':'Your air'
}
function finishPhrase(){
 const s=harpSession;s.record=false;
 $('#take').textContent='Record';
 if(s.air.length>0){unlocks.air=s.air.slice();$('#yourAir').hidden=false;$('#playing').textContent='Saved   ·   '+s.air.length+' notes';remember()}
 else $('#playing').textContent='Play the strings'
}
function tuneRoom(){
 let s=harpSession;if(!s)return;
 if(s.record&&s.start!==null&&time-s.start>18)finishPhrase();
 while(s.queue.length&&s.queue[0][0]<=time)playString(s.queue.shift()[1],true);
 for(let i=0;i<11;i++)if(time-struck[i]>.21)s.keys[i].classList.remove('sings')
}
function harpKey(k){
 if(k==='Escape'||k==='KeyE'){resumeGame();return}
 if(k==='Space')playPhrase(unlocks.air||lesson);
 if(k==='KeyR')$('#take').click();
 if(k==='KeyB'){toggleSound();$('#hear').textContent=prefs.audio?'Mute':'Sound on'}
 let i=patternKeys.indexOf(k.slice(3));if(i!==-1)playString(i)
}
function approachStrings(){
 let origin={...cam};setMode('harp');
 if(!ac&&!qa)initAudio();
 if(ac)musicMix.gain.setTargetAtTime(0,ac.currentTime,.27);
 let box=document.createElement('section');box.id='strings';
 box.innerHTML=`<div class="harpHead"><div class="kicker">Maegor’s Holdfast</div><h2>The ballroom harp</h2></div>
 <div class="harpFeet"><div id="playing">Play the strings</div>
 <div class="ivories"></div>
 <div class="band"><button id="take">Record</button><button id="yourAir">Replay</button><button id="danceLesson">Adel’s dance</button><button id="hear"></button><button id="doneHarp">Stand up   ·   E</button></div></div>`;
 ui.appendChild(box);
 const s=harpSession={box,origin,keys:[],record:false,start:null,air:[],queue:[],pointer:-1};
 fitHarp();
 for(let i=0;i<11;i++){
  let b=document.createElement('button');b.dataset.key=i;b.innerHTML='<span>'+['D','E','F','G','A','B','C'][i%7]+'</span><kbd>'+patternKeys[i]+'</kbd>';
  b.onclick=e=>{if(e.detail===0)playString(i)};s.keys.push(b);$('.ivories').appendChild(b)
 }
 $('#doneHarp').onclick=resumeGame;
 $('#hear').textContent=prefs.audio?'Mute':'Sound on';
 $('#hear').onclick=()=>harpKey('KeyB');
 $('#danceLesson').onclick=()=>playPhrase(lesson);
 $('#yourAir').hidden=!unlocks.air;
 $('#yourAir').onclick=()=>playPhrase(unlocks.air);
 $('#take').onclick=()=>{
  if(s.record){finishPhrase();return}
  s.air=[];s.queue=[];s.start=null;s.record=true;$('#take').textContent='Finish';
  $('#playing').textContent='Play your first note'
 };
 function soundAt(e){
  let b=document.elementFromPoint(e.clientX,e.clientY)?.closest('button'),k=-1;
  if(b)k=Number(b.dataset.key??-1);
  else if(view){
   let best=max(13,innerHeight*.029);
   for(let [i,p] of harpHere.strings.entries()){
    let a=projected(p[0],view),b=projected(p[1],view);
    if(!a||!b||e.clientY<b[1]-9||e.clientY>a[1]+11)continue;
    let d=abs((a[0]+b[0])*.5-e.clientX);
    if(d<best){k=i;best=d}
   }
  }
  if(k!==s.pointer&&k>=0)playString(k);s.pointer=k
 }
 box.onpointerdown=e=>{if(!ac||ac.state==='suspended')initAudio();soundAt(e)};
 box.onpointermove=e=>{if(e.buttons&1)soundAt(e)};
 box.onpointerup=box.onpointercancel=()=>s.pointer=-1;
 render()
}
function leaveStrings(){
 if(!harpSession)return;
 if(harpSession.record)finishPhrase();
 Object.assign(cam,harpSession.origin);harpSession.box.remove();harpSession=null;audioLevels();hallNext=time+8
}
function houseMusic(){
 if(!ac||time<hallNext||!prefs.music||!unlocks.air||!harpHere)return;
 const [x,y,z]=harpHere.p;
 if(dd(cam.x,cam.z,x,z)>180||abs(cam.y-y)>3.72)return;
 let pt=harpHere.p.slice();pt[1]+=1.23;
 let voice=soundNode(musicMix,pt,0,9130,15,ac.currentTime,true);
 voice.until=ac.currentTime+unlocks.air.at(-1)[0]+2.8;
 for(let [t,i] of unlocks.air)pluck(courses[i],ac.currentTime+.06+t,.294,1.21,voice.filter);
 hallNext=time+unlocks.air.at(-1)[0]+10
}
