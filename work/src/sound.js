// Shared legacy voices remain available for interactive puzzles, processions and performances.
let ac,master,soundSpace,roomEcho,musicMix,noiseBuffer,instrument={},nextMusic=0,barSeq=0,lastSound=-1;
const gainNode=(to,v=1)=>{let g=ac.createGain();g.gain.value=v;g.connect(to);return g};
function initAudio(){
 if(ac){if(ac.state==='suspended')ac.resume().catch(()=>{});return}
 const ctx=window.AudioContext||window.webkitAudioContext;if(!ctx)return;
 try{
  ac=new ctx();
  buildAcoustics();
  nextMusic=ac.currentTime+.46;audioLevels()
 }catch(error){
  console.warn('Audio could not be started',error);
  if(ac&&ac.close)ac.close().catch(()=>{});ac=null;ear=null
 }
}
function audioLevels(){
 if(!ac||!ear)return;
 const t=ac.currentTime;
 let walk=mode==='walk'||mode==='pause'&&listeningPage,m=mode==='start'?0:walk?1:mode==='pause'?.48:mode==='story'?.63:1;
 ear.field.gain.cancelScheduledValues(t);
 function set(g,k,s=.05){if(g)g.gain.setTargetAtTime(k,t,s)}
 let muted=!prefs.audio||document.hidden||mode==='start';
 set(master,muted?0:prefs.volume*1.29,.031);
 set(ear.field,prefs.ambience*1.25*m,.14);
 set(ear.feet,prefs.foley*1.33*(mode==='start'?0:1));
 set(ear.live,prefs.music&&mode!=='start'?prefs.scoreGain/.7:0);
 set(musicMix,mode==='harp'||mode==='measure'?0:.54);
 set(ear.score,walk?prefs.scoreGain*(prefs.music?1:0):0,.23);
 set(soundSpace,mode==='start'?0:prefs.foley*(.82/.75));
 if(!walk&&ear.quiet)ear.quiet(t);
}
function toggleSound(){prefs.audio=!prefs.audio;if(prefs.audio&&!prefs.volume)prefs.volume=.64;initAudio();audioLevels();notify(prefs.audio?'Sound on':'Sound off','B   ·   Sound')}
function tone(freq,t,len,gain,wave='sine',end=freq,attack=.012,out=soundSpace){
 if(!ac)return;
 let o=ac.createOscillator(),g=ac.createGain();o.type=wave;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(max(.1,end),t+len);
 g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(gain,t+attack);g.gain.exponentialRampToValueAtTime(.00001,t+len);
 o.connect(g);g.connect(out);o.start(t);o.stop(t+len+.03)
}
function burst(t,hz,len,volume,q=1.2,kind='bandpass'){
 if(!ac)return;let src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
 src.buffer=noiseBuffer;src.playbackRate.value=betweenSound(.89,1.13);
 f.type=kind;f.frequency.value=hz;f.Q.value=q;
 g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(volume,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);
 src.connect(f);f.connect(g);g.connect(soundSpace);src.start(t,betweenSound(0,3));src.stop(t+len+.02)
}
function foot(landing=false){if(ac&&prefs.audio&&ear)bootSound(landing)}
function bell(vol=1,t=ac?.currentTime||0,hz=175){
 if(!ac)return;
 for(let [a,b,d] of [[.5,.048,4.5],[1,.116,6.2],[1.195,.062,3.89],[1.505,.041,3.8],[1.995,.04,5],[2.48,.018,3.16],[3.91,.018,2.69],[5.04,.012,1.3]])
  tone(hz*a,t,d,b*vol,'sine',hz*a,.008)
}
function peal(){if(ac)for(let i=0;i<7;i++)bell(.41,ac.currentTime+i*.6,[196,220,246.94,261.6,293.66,349.22,392][i])}
function chime(vol=1){
 if(!ear||!prefs.audio)return;
 // A finger releases the string. A softer, lower note is reserved for travel.
 let t=ac.currentTime;
 clipSound('cloth-1',.112*min(vol,1.21),{t,pan:-.307,rate:1.38});
 let high=vol>=.81;
 pluck(high?62:57,t+.016,.093*min(vol,1.32),.89,ear.feet);
 if(high)pluck(69,t+.121,.049*min(vol,1.32),.732,ear.feet)
}
function pluck(note,timeAt,gain=.09,ring=1,destination=musicMix){
 if(!ac)return;
 const out=destination;
 let freq=440*pow(2,(note-69)/12),key=note+'-'+(ring>1.1?'L':'S');
 if(!instrument[key]){
  let len=ac.sampleRate*ring*2.46|0,buf=ac.createBuffer(1,len,ac.sampleRate),data=buf.getChannelData(0);
  let delay=ac.sampleRate/freq-.5,whole=delay|0,a=delay-whole,release=.986,hold=.51;
  for(let i=0;i<whole;i++)data[i]=Math.random()*2-1;
  for(let i=whole;i<len;i++){
   let j=i-whole,l=data[j],p=data[max(0,j-1)],q=data[max(0,j-2)];
   data[i]=release*((l*hold+p*(1-hold))*(1-a)+(p*hold+q*(1-hold))*a)
  }
  let peak=0,dc=0;
  for(let i=0;i<len;i++){dc+=.019*(data[i]-dc);data[i]-=dc;peak=max(peak,abs(data[i]))}
  for(let i=0;i<len;i++){let phase=i/ac.sampleRate*freq*TAU;data[i]=((data[i]/peak)*.54+.43*sin(phase)+.11*sin(2.003*phase))*min(1,i/104)*exp(-i/(ac.sampleRate*.486*ring))}
  instrument[key]=buf
 }
 const src=ac.createBufferSource(),amp=gainNode(out,gain);src.buffer=instrument[key];src.connect(amp);src.start(timeAt)
}
function playTune(){
 if(!ac)return;
 if(ear)ear.rest=ac.currentTime+3.6;
 for(let [i,n] of [69,72,74,76,74,72,69,67,65,62].entries())pluck(n,ac.currentTime+i*.21,.24,1.24,soundSpace)
}
function tickAudio(){
 if(!ac||!prefs.audio||ac.state!=='running')return;
 const t=ac.currentTime;
 waterVoice(t);
 const tide=tideMusic(t);
 houseMusic();const drums=fishSong(t);
 if(t>=lastSound+.073){
  lastSound=t;
  streetSound(t);
  newScore(t,tide,drums)
 }
}
