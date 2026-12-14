// Web Audio: resonant plucked strings, layered bells, procedural surf and crowd beds.
let rainGains=[],ac,master,soundSpace,roomEcho,musicMix,wind,seaWash,murmur,fireNoise,waterNoise,noiseBuffer,instrument={},nextMusic=0,barSeq=0,lastSound=-1,nextGull=0,nextCrowd=0,nextHammer=0,nextBell=0;
const gainNode=(to,v=1)=>{let g=ac.createGain();g.gain.value=v;g.connect(to);return g};
function wash(type,frequency,Q,to){
 const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),g=gainNode(to,0);
 src.buffer=noiseBuffer;src.loop=true;src.playbackRate.value=roll(.8,1.12);
 filter.type=type;filter.frequency.value=frequency;filter.Q.value=Q;
 src.connect(filter);filter.connect(g);src.start(0,roll(0,3));return g
}
function initAudio(){
 try{
  if(ac){ac.resume().catch(()=>{});return}
  const ctx=window.AudioContext||window.webkitAudioContext;if(!ctx)return;
  ac=new ctx();
  let limit=ac.createDynamicsCompressor();limit.threshold.value=-12;limit.knee.value=18;limit.ratio.value=5;limit.connect(ac.destination);
  master=gainNode(limit,prefs.audio?prefs.volume:0);soundSpace=gainNode(master,.83);musicMix=gainNode(soundSpace,prefs.music?.48:0);
  let impulse=ac.createBuffer(2,ac.sampleRate*1.61,ac.sampleRate);
  fixed(571,()=>{
   for(let j=0;j<2;j++){let x=impulse.getChannelData(j);for(let i=0;i<x.length;i++)x[i]=(rng()*2-1)*pow(1-i/x.length,4)*.26}
  });
  let conv=ac.createConvolver();conv.buffer=impulse;
  roomEcho=gainNode(conv,.15);soundSpace.connect(roomEcho);conv.connect(master);
  noiseBuffer=ac.createBuffer(1,ac.sampleRate*5,ac.sampleRate);
  let data=noiseBuffer.getChannelData(0);fixed(789,()=>{for(let i=0;i<data.length;i++)data[i]=rng()*2-1});
  wind=wash('lowpass',488,.52,soundSpace);seaWash=wash('lowpass',1741,.73,soundSpace);
  fireNoise=wash('highpass',3371,.71,soundSpace);waterNoise=wash('bandpass',3210,.84,soundSpace);murmur=wash('bandpass',447,.91,soundSpace);
  rainGains=[-1,1].map(s=>{
   let st=ac.createStereoPanner();st.pan.value=.79*s;st.connect(soundSpace);
   return wash('bandpass',3920+580*s,.44,st)
  });
  nextMusic=ac.currentTime+.11;nextGull=time+1;nextBell=time+13.7
 }catch(e){ac=null}
}
function audioLevels(){
 if(!ac)return;
 master.gain.setTargetAtTime(prefs.audio?prefs.volume:0,ac.currentTime,.07);
 musicMix.gain.setTargetAtTime(prefs.music&&mode!=='harp'?.47:0,ac.currentTime,.08)
}
function toggleSound(){prefs.audio=!prefs.audio;initAudio();audioLevels();notify(prefs.audio?'Sound on':'Sound off','B   ·   Sound')}
function tone(freq,t,len,gain,wave='sine',end=freq,attack=.012,out=soundSpace){
 if(!ac)return;
 let o=ac.createOscillator(),g=ac.createGain();o.type=wave;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(max(.1,end),t+len);
 g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(gain,t+attack);g.gain.exponentialRampToValueAtTime(.00001,t+len);
 o.connect(g);g.connect(out);o.start(t);o.stop(t+len+.03)
}
function burst(t,hz,len,volume,q=1.2,kind='bandpass'){
 if(!ac)return;let src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
 src.buffer=noiseBuffer;src.playbackRate.value=roll(.89,1.13);
 f.type=kind;f.frequency.value=hz;f.Q.value=q;
 g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(volume,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);
 src.connect(f);f.connect(g);g.connect(soundSpace);src.start(t,roll(0,3));src.stop(t+len+.02)
}
function foot(){
 if(!ac||!prefs.audio)return;
 if(cisternInside(player.x,player.y,player.z)&&player.y<poolSurface){
  let t=ac.currentTime;
  burst(t,781,.326,.208,.657);burst(t+.078,3618,.289,.179,.521);tone(172,t,.139,.041,'triangle',81);
  return
 }
 let wood=zone==='Blackwater Quays'||zone==='The Gilded Gull'||zone==='The Cinnamon Wind',t=ac.currentTime;
 burst(t,wood?398:830,.13,.22,.72);burst(t+.032,2700,.17,.086,1);
 if(wetLayer>.32&&!wood&&!roomAt(player.x,player.z)&&!underground(player.x,player.y,player.z))burst(t+.013,3710,.18,.099*wetLayer,.6);
 tone(wood?167:103,t,.147,.087,'sine',62)
}
function bell(vol=1,t=ac?.currentTime||0,hz=175){
 if(!ac)return;
 for(let [a,b,d] of [[.5,.048,4.5],[1,.116,6.2],[1.195,.062,3.89],[1.505,.041,3.8],[1.995,.04,5],[2.48,.018,3.16],[3.91,.018,2.69],[5.04,.012,1.3]])
  tone(hz*a,t,d,b*vol,'sine',hz*a,.008)
}
function peal(){if(ac)for(let i=0;i<7;i++)bell(.41,ac.currentTime+i*.6,[196,220,246.94,261.6,293.66,349.22,392][i])}
function chime(vol=1){if(ac){tone(659.26,ac.currentTime,.45,.082*vol,'sine',659.26);tone(988,ac.currentTime+.094,.76,.045*vol)}}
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
const score=[
 [38,45,50,53,57,62,60,57],[34,41,46,50,53,58,57,53],[36,43,48,52,55,60,64,60],[41,48,53,57,60,65,64,60],
 [31,38,43,50,55,58,57,50],[34,41,46,53,58,62,60,57],[33,40,45,52,57,61,64,57],[38,45,50,53,57,62,57,53]
];
function playTune(){if(!ac)return;for(let [i,n] of [69,72,74,76,74,72,69,67,65,62].entries())pluck(n,ac.currentTime+i*.21,.24)}
function musicBar(t){
 let row=score[barSeq%score.length],u=day===2?.509:.429;
 let seq=barSeq%4===2?[0,3,2,5,1,3,6,4]:[0,2,3,4,1,5,3,6];
 if(barSeq%16!==15){
  for(let j=0;j<8;j++)if(j!==3||barSeq%2===0)pluck(row[seq[j]],t+j*u,j===0?.194:j===5?.136:.086,1.12);
  if(barSeq%4===3)pluck(row[5]+12,t+7.49*u,.061);
  if(barSeq%8<6){
   for(let k=0;k<2;k++){
    let hz=440*pow(2,(row[k]-69)/12);
    tone(hz,t,4.7,.073,'triangle',hz,.8,musicMix);tone(hz*2.007,t+.05,5.23,.049,'sine',hz*2,.88,musicMix)
   }
  }
  if(barSeq%8>2&&barSeq%8!==7){
   let f=440*pow(2,(row[5]+12-69)/12);
   tone(f,t+.12,3,.044,'sine',f*1.005,.48,musicMix);tone(f*2,t+.22,2.97,.012,'sine',f*2,.43,musicMix)
  }
 }
 barSeq++;return 8*u
}
function tickAudio(){
 if(!ac||!prefs.audio||ac.state!=='running')return;
 const t=ac.currentTime;
 waterVoice(t);
 const tide=tideMusic(t);
 houseMusic();const drums=fishSong(t);
 if(!tide&&drums<.296&&t>=nextMusic-.16&&!(unlocks.air&&zone==='The Queen’s Ballroom')){nextMusic=max(t+.04,nextMusic);nextMusic+=musicBar(nextMusic)}
 if(t<lastSound+.18)return;lastSound=t;
 const reservoir=cisternInside(player.x,player.y,player.z);
 const indoors=reservoir||['ribs','roof'].includes(skySection(player.x,player.y,player.z))||underground(player.x,player.y,player.z)||!!roomAt(player.x,player.z)||civic.some(o=>inside(o,player.x,player.z))||['The Great Hall','The Black Cells','Small Council Chamber','Maegor’s Holdfast','The Royal Kitchens','Tower of the Hand'].includes(zone);
 let waves=clamp(1-min(abs(cam.z-226),abs(cam.x-272))/69),waters=0,crowd=0;
 if(indoors)waves*=.12;
 if(time-conduitTime<51)waters=.861*clamp(1-hypot(cam.x-217.36,cam.z-70.39,cam.y-88)/21);
 if(reservoir){
  waters=.266+smooth(-59,-86,player.z)*.288;
  if(odds(.077)){
   let g=roll(433,770);
   tone(g,t,.186,.031,'sine',1.86*g);tone(g,t+.19,.29,.019,'sine',1.86*g);burst(t+.061,2441,.133,.043)
  }
 }
 if(sailing)waves=.82+min(.64,abs(sailing.v)*.042);
 for(let p of effects)if(p.type==='water'||p.type==='cataract')waters=max(waters,1-sqrt(dd(cam.x,cam.z,p.p[0],p.p[2]))/16);
 for(let o of people){let d=dd(cam.x,cam.z,o.x,o.z)+(o.y-cam.y)**2;if(d<225)crowd+=1-sqrt(d)/15}
 let night=day===2?.41:1;
 const set=(g,s)=>g.gain.setTargetAtTime(s,t,.34);
 trainingSound(t);farmSound(t);
 const rain=underground(player.x,player.y,player.z)?0:rainLayer;
 for(let [j,g] of rainGains.entries())set(g,rain*(indoors?.008:.041+.0046*sin(1.14*t+3.14*j)));
 if(rain>.19){
  for(let i=0;i<(indoors?1:3);i++)burst(t+roll(.01,.175),indoors?roll(449,1211):roll(1830,4160),roll(.025,.111),roll(.034,.083)*rain,4.13);
 }
 set(wind,(indoors?.036:.145)+max(0,cam.y-60)*.001+rain*(indoors?.02:.19));
 set(seaWash,waves*(.16+.068*sin(t*.98)+.031*sin(t*1.41)));
 set(roomEcho,reservoir?.87:indoors?.49:.125);set(waterNoise,waters*.093);
 set(murmur,min(.25,crowd*.018)*night);
 set(fireNoise,indoors?.006:.0004);
 if(sailing&&abs(sailing.v)>1&&time>(sailing.nextSplash||0)){
  burst(t,651,.62,.124,.67);burst(t+.14,1792,.43,.081,.95);
  sailing.nextSplash=time+.937
 }
 if(time>nextCrowd&&crowd>1.21){
  let f=roll(112,219);
  for(let i=0;i<ri(2,4);i++){
   let a=t+i*.19,hz=f*roll(.87,1.17),level=min(.014,.0016*crowd)*night;
   tone(hz,a,.27,level,'triangle',hz*.94,.083);tone(hz*2.02,a,.28,level*.57,'sine',hz*1.9,.064);burst(a+.082,690,.16,level*.64)
  }
  nextCrowd=time+roll(.59,1.6)
 }
 if(time>nextGull&&waves>.21&&!indoors){
  tone(927,t,.76,.043*waves,'sine',1643,.14);tone(1430,t+.38,.73,.027*waves,'sine',749,.036);
  nextGull=time+roll(6,14)
 }
 if(time>nextBell){
  let b=courtRecord()[3],gain=zone.includes('Sept')?.79:.31;
  if(b!==2)bell(gain);
  if(b===1&&ac)bell(.41,ac.currentTime+1.56,108.8);
  nextBell=time+roll(49,79)
 }
 let smith=dd(cam.x,cam.z,-88,82.8);
 if(time>nextHammer&&smith<35*35){
  let amp=1-sqrt(smith)/35;
  burst(t,1370,.15,.19*amp);
  for(let hz of [811,1683,2706,4231])tone(hz,t,.92,.035*amp);
  nextHammer=time+roll(.87,1.69)
 }
}
