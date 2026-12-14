// Run the actual Web Audio synthesis graph against eight seconds of offline samples.
const fs=require('fs');process.chdir(__dirname);
const html=fs.readFileSync('../outputs/Kings-Landing.html','utf8');
const task=`
  prefs.audio=true;initAudio();
  if(!ac)throw Error('Audio context failed');
  let rows=['Offline audio graph · 2 channels, '+ac.sampleRate+' Hz'];
  for(let [i,place] of [7,18,10,24,21].entries()){
   visitSite(sites[place],true);zone=sites[place].name;time=21+11*i;
   lastSound=-1;tickAudio();
   foot();if(i===0)playTune();if(i===1)chime();if(i===4)peal()
  }
  visitSite(bySite('The Great Square'),true);
  for(let j=0;j<13;j++){tickParade(.375);fishSong(.375*j)}
  musicBar(3.75);
  report('Rendering the soundscape…');
  let waiter=setInterval(()=>{let r=performance.now();for(let i=0;i<35000;i++)r+=sin(i);window.__pulse=r},8);
  const result=await ac.startRendering();clearInterval(waiter);
  let ok=true;
  for(let i=0;i<result.numberOfChannels;i++){
   let data=result.getChannelData(i),sum=0,peak=0,sections=[];
   for(let j=0;j<data.length;j++){
    let k=Math.floor(j/result.sampleRate);sum+=data[j]**2;peak=max(abs(data[j]),peak);sections[k]=(sections[k]||0)+data[j]**2
   }
   let rms=sqrt(sum/data.length);
   ok=ok&&isFinite(rms)&&peak>.012&&peak<=1&&rms>.001&&sections.every(v=>v>.001);
   rows.push('Channel '+(i+1)+'   peak '+peak.toFixed(5)+'   RMS '+rms.toFixed(5)+'   seconds '+sections.length)
  }
  rows.push(ok?'PASS · finite waveform, no full-scale clipping, sound in each second':'FAIL');
  report(rows.join('\\n'));return;
`;
fs.writeFileSync('mix.html',html.replace('if(!qa)enterApp();',()=>task+'if(!qa)enterApp();').replace('ac=new ctx();','ac=new OfflineAudioContext(2,44100*8,44100);').replace("||ac.state!=='running'",""));
