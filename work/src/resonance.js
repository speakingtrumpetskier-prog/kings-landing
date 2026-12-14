// The rooms share two impulse responses. Early arrivals use the listener's
// actual left and right walls. All dimensions are metres and time is seconds.
const recordsKL=/*RECORDINGS*/null;
let ear=null,recordJob=null;
function chanceSound(){let x=ear.seed=(Math.imul(ear.seed,1664525)+1013904223)>>>0;return x/4294967296}
const betweenSound=(a,b)=>a+(b-a)*chanceSound(),chooseSound=a=>a[floor(chanceSound()*a.length)];
const audioAim=(p,v,t,d=.11)=>{if(!Number.isFinite(v))return;if(p.lastAim!==undefined&&abs(p.lastAim-v)<.00025)return;p.setTargetAtTime(v,t,d);p.lastAim=v};
function lowSound(to,freq=14000){
 let n=ac.createBiquadFilter();n.type='lowpass';n.Q.value=-3.5;n.frequency.value=freq;n.connect(to);return n
}
function leanSound(to,pan=0){let n=ac.createStereoPanner();n.pan.value=clamp(pan,-1,1);n.connect(to);return n}
function shellResponse(duration,delay,decay,reflections){
 const sr=ac.sampleRate,ir=ac.createBuffer(2,ceil(sr*duration),sr);
 for(let c=0;c<2;c++){
  let a=ir.getChannelData(c),q=0,deep=0,energy=0;
  // A wood-panelled room reflects some treble. Dense stone keeps the low mids much longer.
  for(let i=floor(sr*delay);i<a.length;i++){
   let t=i/sr-delay;
   let w=chanceSound()*2-1;
   q+=(w-q)*.48;deep+=.091*(q-deep);
   let v=smooth(0,.016,t)*(.67*deep*exp(-6.91*t/decay)+.31*q*exp(-11.65*t/decay)+.083*w*exp(-18.5*t/decay));
   a[i]=v;energy+=v*v
  }
  let scale=.86/sqrt(energy);
  for(let i=0;i<a.length;i++)a[i]*=scale;
  for(let [time,amp] of reflections){
   let i=round(sr*(time+c*betweenSound(-.0013,.0027)));
   for(let k=0;k<12;k++)a[i+k]+=.44*amp*exp(-.32*k);
  }
 }
 let con=ac.createConvolver();con.normalize=false;con.buffer=ir;con.connect(master);return con
}
function buildAcoustics(){
 const limiter=ac.createDynamicsCompressor();
 limiter.threshold.value=-10;limiter.knee.value=7;limiter.ratio.value=12;limiter.attack.value=.003;limiter.release.value=.207;
 const ceiling=ac.createWaveShaper();
 ceiling.curve=Float32Array.from({length:4097},(_,j)=>{const v=j/2048-1;return abs(v)<.72?v:Math.sign(v)*(.72+.235*Math.tanh((abs(v)-.72)/.235))});
 limiter.connect(ceiling);ceiling.connect(ac.destination);
 let hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=27;hp.Q.value=-2;hp.connect(limiter);
 master=gainNode(hp,0);
 ear={seed:977334,buf:{},errors:[],active:new Map(),spots:[],heard:new Map(),timer:{},last:new Map(),foot:0,frames:0,rest:-1,scans:0,events:0,hits:0,maxVoices:0,decodeMs:0};
 let e=ear;e.output=ceiling;e.field=gainNode(master,0);e.feet=gainNode(master,0);e.score=gainNode(master,0);e.live=gainNode(master,0);
 soundSpace=gainNode(master,0);
 musicMix=gainNode(e.live,.54);
 const wood=shellResponse(.94,.014,.84,[[.012,.37],[.023,.29],[.043,.19],[.064,.14]]);
 const stone=shellResponse(3.82,.047,3.92,[[.039,.29],[.064,.25],[.094,.18],[.158,.09],[.217,.075]]);
 e.reflect=gainNode(wood,.07);roomEcho=gainNode(stone,.045);
 e.chamber=ac.createGain();
 // Mix only the return to mono. The diffuse field then expands through two
 // different impulse responses even if the original source was hard right.
 e.chamber.channelCount=1;e.chamber.channelCountMode='explicit';
 e.chamber.connect(e.reflect);e.chamber.connect(roomEcho);
 e.feet.connect(e.chamber);soundSpace.connect(e.chamber);e.live.connect(e.chamber);
 // A low return for the diffuse beds, so the stone sound never swallows the wind.
 e.field.connect(gainNode(e.chamber,.24));
 e.score.connect(gainNode(stone,.187));
 e.returns=[-1,1].map((s,i)=>{
  let gain=gainNode(leanSound(master,s*.79),.029),delay=ac.createDelay(.55);
  delay.delayTime.value=i?.094:.058;
  delay.connect(lowSound(gain,2850));e.chamber.connect(delay);return {gain,delay}
 });
 noiseBuffer=ac.createBuffer(1,ac.sampleRate*5,ac.sampleRate);
 let data=noiseBuffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=chanceSound()*2-1;
 // Provide instant, very quiet air while the first reel decodes. No startup fetch.
 e.air=[-1,1].map(s=>{
  let src=ac.createBufferSource();src.buffer=noiseBuffer;src.loop=true;
  let g=gainNode(leanSound(e.field,.71*s),.04);let filter=lowSound(g,s===1?303:420);
  src.connect(filter);src.playbackRate.value=s===1?.756:1.041;src.start(0,s===1?1.35:3.01);return {g,filter}
 });
 e.report=()=>({errors:e.errors,banks:Object.keys(e.buf).sort(),decodeMs:e.decodeMs,events:e.events,hits:e.hits,maxVoices:e.maxVoices,room:e.area?.kind,theme:e.theme});
 e.quiet=t=>{for(let a of e.active.values())if(a.motion)audioAim(a.g.gain,0,t,.11)};
 if(typeof document.addEventListener==='function')document.addEventListener('visibilitychange',()=>{
  if(ear!==e)return;
  audioLevels();
  if(!document.hidden&&ac?.state==='suspended')ac.resume().catch(()=>{});
 });
 let session=prepareBanks(ac);
 e.buf=session.buf;e.errors=session.errors;
 e.ready=session.ready.then(()=>{e.decodeMs=session.decodeMs;return e.errors})
}
function prepareBanks(primary){
 if(recordJob)return recordJob;
 let decoder=null;
 try{if(typeof OfflineAudioContext!=='undefined')decoder=new OfflineAudioContext(1,128,32000)}catch{}
 if(!decoder)decoder=primary;
 if(!decoder)return;
 const started=performance.now(),e=recordJob={buf:{},errors:[],decodeMs:0};
 // At the frontispiece a private offline decoder can read the recordings
 // without opening a device. The live destination still needs a user gesture.
 e.ready=Promise.all(['foley','players','streets','water'].map(async key=>{
  try{
   let raw=atob(recordsKL.media[key]),buf=new Uint8Array(raw.length);
   for(let i=0;i<buf.length;i++)buf[i]=raw.charCodeAt(i);
   let v=await decoder.decodeAudioData(buf.buffer);
   let last=max(...Object.values(recordsKL.cues).filter(c=>c.bank===key).map(c=>c.offset+c.seconds));
   if(v.duration<last-.008)throw Error('Short audio track '+key);
   e.buf[key]=v;
  }catch(err){e.errors.push(key+': '+String(err));console.warn('Missing recording',key,err)}
 })).then(()=>{e.decodeMs=round(performance.now()-started);return e.errors})
 return e
}
// Full segment / oriented box intersection. Visit each 6 m hash cell along a
// line, then intersect its candidate walls precisely. A line through a door
// passes through its real opening even when the enclosing house is very large.
function soundWall(x,y,z,X,Y,Z){
 const dx=X-x,dy=Y-y,dz=Z-z,d=hypot(dx,dy,dz);
 if(d<.22)return d;
 let nearest=1,n=ceil(max(abs(dx),abs(dz))/1.52)||1,seen=++ear.scans;
 for(let i=0;i<=n&&i/n<nearest+2/n;i++){
  const u=i/n;
  for(const b of solidGrid.at(x+u*dx,z+u*dz)){
   if(b.acousticTest===seen||b.top<min(y,Y)||b.y>max(y,Y)||b.top-b.y<.39)continue;
   b.acousticTest=seen;
   let a=x-b.x,c=z-b.z,ox=a*b.c-c*b.s,oz=a*b.s+c*b.c;
   let vx=dx*b.c-dz*b.s||1e-9,vz=dx*b.s+dz*b.c||1e-9;
   let ax=(-b.w-ox)/vx,bx=(b.w-ox)/vx,az=(-b.d-oz)/vz,bz=(b.d-oz)/vz;
   let ay=(b.y-y)/(dy||1e-9),by=(b.top-y)/(dy||1e-9);
   let start=max(min(ax,bx),min(az,bz),min(ay,by)),stop=min(max(ax,bx),max(az,bz),max(ay,by));
   if(start<nearest&&start<stop&&start*d>.058)nearest=start
  }
 }
 return nearest*d
}
function soundRay(point,check=true){
 let [x,y,z]=point,ax=x-cam.x,az=z-cam.z,ay=y-cam.y,d=max(.01,hypot(ax,az,ay));
 let ca=cos(cam.yaw),sa=sin(cam.yaw);
 const behind=clamp((az*ca-ax*sa)/d),pan=clamp((ax*ca+az*sa)/max(d,.61),-1,1)*.915;
 const blocked=check&&d>1.65&&soundWall(cam.x,cam.y,cam.z,x,y,z)<d-.68;
 return {pan,d,behind,blocked,level:(blocked?.29:1)*(1-.12*behind),hz:(blocked?920:15100-8750*behind)/(1+.035*d)}
}
function speakPoint(node,pt,range,t,deliberate=false){
 const r=soundRay(pt),v=smooth(range,range*.12,r.d)*r.level*min(1,7.4/(r.d+2.8));
 const level=node.reply?max(.37,v):deliberate?max(.15,v):v;
 audioAim(node.pan.pan,r.pan,t,.038);audioAim(node.filter.frequency,min(node.hz,max(node.reply?2220:410,r.hz)),t,.083);
 audioAim(node.g.gain,level,t,.058)
}
function soundNode(bus,point,p=0,hz=15000,range=23,t=ac.currentTime,follow=false){
 let ray=point?soundRay(point):null;
 let pan=leanSound(bus,ray?.pan??p);
 let g=gainNode(pan,1),filter=lowSound(g,min(hz,ray?.hz??hz));
 let a={g,filter,pan,point,range,hz};
 if(ray){g.gain.value=ray.level*smooth(range,range*.12,ray.d)*min(1,7.4/(ray.d+2.8));if(follow)ear.spots.push(a)}
 return a
}
function clipSound(id,level,opt={}){
 if(!ear||!prefs.audio||!(level>0))return false;
 let m=recordsKL.cues[id],buf=m&&ear.buf[m.bank];
 if(!buf)return false;
 let t=max(ac.currentTime,opt.t??ac.currentTime),rate=clamp(opt.rate||1,.31,3);
 let at=opt.skip||0,left=(m.seconds-at)/rate,span=min(left,opt.len||left);
 if(!(span>.003))return false;
 let src=ac.createBufferSource(),a;
 let out=opt.out||ear.feet;
 if(opt.pt||opt.pan||opt.hz){
  a=soundNode(out,opt.pt,opt.pan,opt.hz,opt.range,t,!!opt.pt&&span>.33);
  a.until=t+span;out=a.filter
 }
 let env=gainNode(out,0),attack=min(.39*span,opt.attack??.002),fade=min(span*.53,opt.fade??.019);
 env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(level,t+attack);
 env.gain.setValueAtTime(level,t+span-fade);env.gain.linearRampToValueAtTime(0,t+span);
 src.buffer=buf;src.playbackRate.value=rate;
 src.connect(env);src.start(t,m.offset+at);src.stop(t+span);
 ear.events++;return true
}
function roundSound(group,n,level,opt){
 let k=floor(chanceSound()*n);
 if(ear.last.get(group)===k)k=(k+1+floor(chanceSound()*(n-1)))%n;
 ear.last.set(group,k);return clipSound(group+k,level,opt)
}
// Each stream retains its playhead when briefly outside hearing range. Retire
// fully silent sources. No loop is created for a distant house or an idle NPC.
function bedSound(id,key,vol,pan,hz=12000,rate=1,soft=.34,phase=.142,motion=false){
 if(vol<.00072)return;
 const e=ear,m=recordsKL.cues[key],buf=e.buf[m.bank],t=ac.currentTime;
 if(!buf)return;
 let a=e.active.get(id);
 if(a&&a.key!==key){
  a.g.gain.setTargetAtTime(0,t,.055);a.src.stop(t+.44);e.active.delete(id);a=null
 }
 if(!a){
  let src=ac.createBufferSource();src.buffer=buf;src.loop=true;
  src.loopStart=m.offset;src.loopEnd=m.offset+m.seconds;
  src.playbackRate.value=rate;
  let st=leanSound(e.field,pan),g=gainNode(st,0),filter=lowSound(g,hz);
  src.connect(filter);src.start(t,m.offset+fract(phase+(t*rate/m.seconds))*m.seconds);
  a={src,g,filter,st,key,motion};e.active.set(id,a)
 }
 a.used=e.frames;a.at=t;
 audioAim(a.g.gain,vol,t,soft);audioAim(a.st.pan,pan,t,.073);
 audioAim(a.filter.frequency,max(hz,160),t,.153);audioAim(a.src.playbackRate,rate,t,.331)
}
function finishSound(t){
 const e=ear;
 for(let [id,a] of e.active)if(e.frames!==a.used){
  audioAim(a.g.gain,0,t,a.motion?.124:.292);
  if(t-a.at>2.1){a.src.stop(t+.03);e.active.delete(id)}
 }
 let used=0;
 for(let v of e.spots)if(t<v.until){
  speakPoint(v,v.point,v.range,t);e.spots[used++]=v
 }
 e.spots.length=used;
 e.maxVoices=max(e.maxVoices,e.active.size+used)
}
function dueSound(name,t,lo,hi,start=0){
 const a=ear.timer;
 if(a[name]===undefined||a[name]<t-2.35)a[name]=t+start;
 if(t<a[name])return false;
 a[name]=t+betweenSound(lo,hi);return true
}
