// Instrument-only performances of the game's current arrangements. No ambience.
const delivery=carrier(),arr=[['town','tavern','root'],['palace','garden'],['call','blue'],['gate']][+flags[1]];
let cursor=0,takes=[];
for(let theme of arr){
 let row=klPhrase[theme],len=theme==='call'?16:theme==='gate'?Math.ceil(12*bronzeUnit*bronzeParts.length)+4:Math.ceil(row.u*row.m*row.tune.length)+3;
 takes.push([theme,cursor,len]);cursor+=len
}
window.listenDuration=cursor;
initHUD();setMode('start');begin('city',true);
prefs.volume=.57;prefs.ambience=0;prefs.music=prefs.audio=true;
initAudio();await ear.ready;
ear.area=hearingPlace();ear.songPoint=null;
let bars=[];
for(let [theme,start,len] of takes){
 if(theme==='call'){playHomeCall();continue}
 let t=start+.25;
 let measures=theme==='gate'?bronzeParts.length:klPhrase[theme].tune.length;
 for(let i=0;i<measures;i++){
  let row=klBar(theme,i,0);
  bars.push({t,row});t+=row.dur
 }
}
let pending=ac.suspend(bars[0].t-.125),mixing=ac.startRendering();
for(let j=0;j<bars.length;j++){
  await pending;
  const {t,row}=bars[j];
  for(let[lag,kind,n,d,v,p,pt] of row.events){
   let at=t+lag;
   scoreNote(at,kind,n,d,v,p,pt,ear.score)
  }
  if(j+1<bars.length)pending=ac.suspend(bars[j+1].t-.125);
  await ac.resume()
}
let r=await mixing,pcm=new Int16Array(r.length*2);
for(let c=0;c<2;c++){
 let samples=r.getChannelData(c);
 for(let i=0;i<samples.length;i++)pcm[2*i+c]=round(32767*clamp(samples[i],-1,1))
}
delivery({takes,mix:ear.report(),packets:[[0,cursor,'pcm',pcm.byteLength]]},[new Uint8Array(pcm.buffer)])
