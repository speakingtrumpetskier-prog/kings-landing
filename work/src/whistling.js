// Three residents pass a tune uphill from a boat in fog. The reply comes
// from the real person, never an angle chosen in advance.
const fogCast=[
 ['Jonnel','Fisher','The first answer','A man on the river gave me that one. He’d whistle from his boat when he couldn’t see the quay. I’d give him two short and a long, like so. Try it on the girl who carries the letters.','Try his call'],
 ['Lysa','Courier','The turn at the fountain','He rowed straight into the steps once. I was up on the fountain filling a jug. He shouted, “Sing out, girl, tell me where the turning is!” So I put a turn in it. There’s someone indoors who knows the rest.','Try her turn'],
 ['Tansy','Minstrel','The last word','You’ve got my father all the way from the river to the inn. Here’s the part he was waiting for. Mother always sang it from the kitchen. You can almost hear the words in it. “Wipe your feet.”','Hear the whole tune']
];
const fogParts=[
 [[0,81,.202],[.228,84,.42]],
 [[0,86,.142],[.201,86,.14],[.425,81,.442]],
 [[0,81,.174],[.19,83,.103],[.302,84,.106],[.419,83,.126],[.561,79,.279]],
 [[0,84,.217],[.279,81,.263],[.589,74,.557]]
];
let riverHailed=false,fogPeople=null,replyDue=-1e3,nearWhistler=-1,callKeyAt=-5,callHintEnd=0;
function fogPerson(id){
 if(!fogPeople)fogPeople=fogCast.map(([name,role])=>people.find(p=>p.role===role&&p.name===name&&!p.route));
 return fogPeople[id-1]
}
function canCallMarket(){
 return !player.flight&&!mount&&!sailing&&!pocket&&abs(player.y-3)<5&&dd(player.x,player.z,-15,157)<36**2
}
function fogTarget(){return unlocks.riverCall>=1&&unlocks.riverCall<=3&&canCallMarket()?fogPerson(unlocks.riverCall):null}
function fogDistance(o){return hypot(player.x-o.x,player.z-o.z,player.y-o.y)}
function whistlePhrase(part,t,o=null,strength=1,dest=null){
 if(!ac||!ear||!prefs.audio)return;
 let pt=o?[o.x,o.y+1.5,o.z]:null,d=pt?fogDistance(o):0;
 let bus=dest||ear.feet,delay=pt?d/343:0;
 let gain=.089*strength,breath=pt?hash(o.id,235):.25;
 if(pt){
  const source=soundNode(bus,pt,0,12800,49,t,true);
  source.until=t+delay+1.55;source.reply=true;
  source.g.gain.value=max(.37,source.g.gain.value);
  source.filter.frequency.value=max(2220,source.filter.frequency.value);
  bus=source.filter;
  gain*=1.18
 }
 for(let [i,[start,note,dur]] of fogParts[part].entries()){
  let at=t+delay+start,rate=440*pow(2,(note-69+(breath-.5)*.094)/12);
  let pitches=new Float32Array(41),amp=new Float32Array(41),wind=new Float32Array(41);
  for(let j=0;j<41;j++){
   let u=j/40,sec=u*dur;
   let lip=smooth(0,.034,sec)*smooth(0,min(.091,dur*.37),dur-sec);
   let v=sin((4.9+breath)*TAU*sec+.34*i);
   let f=rate*(1-(i?.053:.105)*exp(-sec*73)+.0067*v*smooth(.05,.27,sec)-.058*u**7+.013*sin(PI*u));
   pitches[j]=f;
   amp[j]=lip*gain*(note>84?.83:1.03)*(.854+.09*v+.038*sin(u*25+part));
   wind[j]=lip*gain*(.128+.651*exp(-sec*54));
  }
  let voice=ac.createOscillator(),g=gainNode(bus,0);voice.connect(g);
  voice.frequency.setValueCurveAtTime(pitches,at,dur);
  g.gain.setValueCurveAtTime(amp,at,dur);
  voice.start(at);voice.stop(at+dur+.01);
  let src=ac.createBufferSource(),f=ac.createBiquadFilter(),h=gainNode(bus,0);
  f.type='bandpass';f.frequency.value=rate*1.29;f.Q.value=1.87;
  src.buffer=noiseBuffer;src.connect(f);f.connect(h);h.gain.setValueCurveAtTime(wind,at,dur);
  src.start(at,.6+breath);src.stop(at+dur+.01)
 }
}
function listenDip(until){
 let a=ear.field.gain,t=ac.currentTime;
 a.cancelScheduledValues(t);
 a.setTargetAtTime(prefs.ambience*.48,t,.133);
 a.setTargetAtTime(prefs.ambience*1.25,until,.34)
}
function fogBearing(o){
 const a=angular(atan2(o.x-player.x,player.z-o.z)-cam.yaw);
 if(abs(a)>.15&&abs(a)<PI/8)return a>0?'just right':'just left';
 return ['straight ahead','ahead to the right','to your right','behind to the right','behind you','behind to the left','to your left','ahead to the left'][(round(8*a/TAU)+8)%8]
}
function fogReply(o,idx,t){
 let d=fogDistance(o),show=riverText();
 if(ear){ear.rest=max(ear.rest,t+1.51);listenDip(t+1.23)}
 whistlePhrase(idx,t,o,1.13);
 if(show){
  if(d<3.94)notify(o.name+' whistles back','Face '+o.name+' and press E');
  else if(nearWhistler!==idx)notify('Follow the whistle','U   ·   Call again             E   ·   Speak')
 }
 else if(d<4.293)notify(o.name+' whistles back','Face '+o.name+' and press E');
 else if(nearWhistler!==idx)notify('An answer across the square','Follow the whistle. Press U to call again.');
 nearWhistler=idx
}
function callAcross(){
 if(time-callKeyAt<1.95)return;
 callKeyAt=time;
 if(prefs.audio&&!ac)initAudio();
 if(!unlocks.riverCall&&canCallMarket()){unlocks.riverCall=1;remember()}
 let o=fogTarget(),idx=unlocks.riverCall||0;
 const t=(ac?.currentTime||0)+.041;
 if(ear){ear.rest=max(ear.rest,t+2.03);listenDip(t+2.12)}
 whistlePhrase(idx>=1&&idx<4?idx-1:0,t);
 if(o){
  fogReply(o,idx,t+1.01);replyDue=time+5.82;callHintEnd=time+32;
  return
 }
 if(underground(player.x,player.y,player.z)&&hypot(player.x-214,player.z-95)<9.4){
  if(ear&&prefs.audio){
   const tube=lowSound(ear.feet,2120);
   whistlePhrase(0,t+.593,{id:673,x:210.49,y:vaultDepth,z:94.78},.51,tube);
   whistlePhrase(1,t+1.486,{id:551,x:217.42,y:vaultDepth,z:94.78},.81,tube);
   pipeKnock(t+2.551,.58)
  }
  if(!prefs.audio||prefs.bearings||!prefs.foley)notify('Someone answers from the pipes','Two taps. Then a quick double tap.');
  return
 }
 if(idx===4&&!sailing&&!player.flight&&!pocket){
  // Once the tune is learnt, find the closest voice on this floor.
  let voice=null,best=29;
  for(let p of people){
   if(abs(player.y-p.y)>2.77||abs(player.x-p.x)>best||abs(player.z-p.z)>best)continue;
   let d=fogDistance(p);
   if(d<2.16||d>best||underground(p.x,p.y,p.z)!==underground(player.x,player.y,player.z))continue;
   if(ear&&soundRay([p.x,p.y+1.461,p.z]).blocked)continue;
   voice=p;best=d
  }
  if(voice){
   let j=1+(voice.id%3);
   whistlePhrase(j,t+.911,voice);
   if(riverText())notify(voice.name+' whistles '+fogBearing(voice),round(best)+' m');
   return
  }
 }
 if(idx>0&&idx<4)notify('Out of earshot','The whistles carry across Fishmonger’s Square.')
}
function riverText(){
 return prefs.bearings||!prefs.audio||prefs.volume===0||prefs.foley===0||!ac||ac.state==='suspended'
}
function showRiverBearing(){return time<callHintEnd&&riverText()&&fogTarget()}
function returningCall(){
 if(!riverHailed&&!unlocks.riverCall&&canCallMarket()&&mode==='walk'&&time>hintAt+2.8&&time>toastAt&&time-warpTime>9.2&&!focused&&!targetSite&&zone.includes('Fishmonger')){
  const p=fogPerson(1);
  if(p&&fogDistance(p)<24){
   riverHailed=true;
   let t=(ac?.currentTime||0)+.16;
   if(ear&&prefs.audio){ear.rest=t+2.6;listenDip(t+1.53)}
   whistlePhrase(1,t,p,1.03);
   notify('A whistle from the fish stalls','U   ·   Whistle back')
  }
 }
 let o=fogTarget();
 if(!o||mode!=='walk'||replyDue<0||time<replyDue||time>callHintEnd)return;
 if(fogDistance(o)<3.48&&focused?.it===o)return;
 fogReply(o,unlocks.riverCall,(ac?.currentTime||0)+.086);
 replyDue=time+betweenVoices(o)
}
function betweenVoices(o){return 5.31+hash(o.id,456)*1.34}
function playHomeCall(){
 if(!ac||!ear||!prefs.audio)return;
 let t=ac.currentTime+.17;
 ear.rest=t+13.5;listenDip(t+12.6);
 // Four short phrases settle onto the same pulse. The last two sound together.
 for(let [j,i] of [0,1,2,3,0,1,2,3].entries()){
  let at=t+j*1.544;
  let root=[38,38,43,38,41,38,43,38][j];
  let out=ear.feet;
  whistlePhrase(i,at,null,j>3?.71:.9,out);
  if(j===7)whistlePhrase(1,at-.067,null,.368,out);
  if(!prefs.music)continue;
  playedNote('viol',root,at,1.956,.194,-.31,ear.live);
  for(let [k,n] of [root+12,root+19,root+24,root+19].entries())playedNote('guitar',n,at+k*.379,.92,.237,.28,ear.live);
  if(j>2)clipSound('framedrum'+(j%2),.156,{t:at,rate:.911,pan:-.22,out:ear.live});
 }
}
function fogGreeting(o,job){
 let n=unlocks.riverCall,[name,role,title,copy,yes]=fogCast[n-1];
 nearWhistler=-1;replyDue=-1e3;
 storyPanel('When the river goes white   ·   '+n+' / 3',name,copy,[
  [yes,()=>{
   unlocks.riverCall=n+1;callHintEnd=-1;record(title,copy,n===3?'The Gilded Gull':'Fishmonger’s Square');
   resumeGame();
   if(n===3){
    playHomeCall();notify('When the river goes white','Whistle on any street now. Someone nearby may know it.');
   }else{
    callKeyAt=-5;callAcross();
   }
   remember()
  }],
  ['Ask about something else',()=>converse(o,true)],
  ['Goodbye',resumeGame]
 ])
}
function fogJournal(entry){
 let n=unlocks.riverCall||0;
 let title='When the river goes white',text='Press U to whistle in Fishmonger’s Square. Turn towards the answer and talk to whoever whistled back. For written directions, go to P and open Sound mix.';
 if(!n){entry(title,text,'Start in the square',()=>{visitSite(sites[7]);resumeGame();callKeyAt=-5;callAcross()});return}
 if(n===4){entry(title,'Jonnel, Lysa and Tansy taught you the way home. Try the tune in another street. Someone within earshot can answer.','Play the tune',()=>{resumeGame();playHomeCall()});return}
 const p=fogPerson(n);
 let node=entry(title+'   ·   '+(n-1)+' / 3',text,'Whistle again',()=>{if(!canCallMarket())visitSite(sites[7]);resumeGame();callKeyAt=-5;callAcross()});
 more(node,'Find the voice',()=>{let s=meetingSpot(p);if(s)openAtlas(null,s)})
}
