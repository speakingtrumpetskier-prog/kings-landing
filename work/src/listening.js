// The mixer occupies the right hand page of the pause book.
// Its meters only stay connected while the page is visible.
let listeningPage=false,listenAt=0,listenTaps=null;
const listenLevels=[['volume','Master',.64],['ambience','City & weather',.80],['foley','Footsteps & actions',.75],['scoreGain','Music',.70]];
function mixMarkup(){
 return '<section id="mixDesk" class="settings" hidden aria-label="Sound mix">'+
  '<div class="mixHead"><h3>Sound mix</h3><button id="mixBack">‹ &nbsp; Preferences</button></div>'+
  '<div class="mixRoom" id="mixRoom"></div><canvas id="needles" aria-hidden="true" width="600" height="80"></canvas>'+
  listenLevels.map(([k,title])=>'<label for="fader-'+k+'"><span>'+title+'</span><output for="fader-'+k+'"></output><input id="fader-'+k+'" type="range" min="0" max="1" step=".01"></label>').join('')+
  '<div class="mixTools"><button id="masterSwitch">Sound</button><button id="heelCheck">Hear a step</button><button id="restoreLevels">Reset levels</button></div>'+
  '<button id="whistleAid" aria-pressed="false">Show whistle direction<span>Off</span></button>'+
  '<p>Press U to whistle in Fishmonger’s Square. Turn towards the answer and press E to speak.</p></section>'
}
function showMix(){
 for(let [k] of listenLevels){
  let f=$('#fader-'+k);f.value=prefs[k];
  f.previousSibling.textContent=k==='scoreGain'&&!prefs.music?'Off':round(100*prefs[k])+'%';
  f.style.setProperty('--fill',round(100*prefs[k])+'%');
 }
 $('#masterSwitch').textContent=prefs.audio?'Mute':'Sound on';
 $('#whistleAid').lastChild.textContent=prefs.bearings?'On':'Off';
 $('#whistleAid').setAttribute('aria-pressed',String(prefs.bearings));
 $('#mixRoom').textContent=zone||'King’s Landing';
}
function listenBook(open){
 listeningPage=open;
 $('#mixDesk').hidden=!open;$('#prefsDesk').hidden=open;
 if(open){
  initAudio();showMix();
  if(ac&&ear&&!listenTaps){
   let split=ac.createChannelSplitter(2),data=new Float32Array(1024);
   ear.output.connect(split);
   let taps=[0,1].map(i=>{let a=ac.createAnalyser();a.fftSize=1024;split.connect(a,i);return a});
   listenTaps={split,taps,data}
  }
  meterPaint()
 }else{
  if(listenTaps){
   ear.output.disconnect(listenTaps.split);listenTaps.split.disconnect();listenTaps=null
  }
  syncPrefs()
 }
 audioLevels()
}
function meterPaint(){
 const c=$('#needles'),p=c.getContext('2d');
 p.clearRect(0,0,c.width,c.height);p.font='21px Georgia';p.textBaseline='middle';
 for(let i=0;i<2;i++){
  let amp=0;
  if(listenTaps){
   let {data,taps}=listenTaps;taps[i].getFloatTimeDomainData(data);
   for(let v of data)amp+=v*v;
   amp=clamp((10*Math.log10(amp/data.length+1e-8)+57)/56)
  }
  let y=20+i*34;
  p.fillStyle='#c4a876';p.fillText(i?'R':'L',0,y+1);
  for(let k=0;k<56;k++){
   p.fillStyle=k<amp*56?(k>=51?'#f99a65':k>=41?'#eab773':'#a1c7b0'):'#c8bc962c';
   let h=k%7===0?21:14;
   p.fillRect(37+k*10,y-h*.5,7,h)
  }
 }
}
function listenPreview(ms){
 if(!ac||!listeningPage||mode!=='pause'||ms-listenAt<66||document.hidden)return;
 listenAt=ms;meterPaint();
 if(!prefs.audio||ac.state!=='running')return;
 if(!ear.area)streetSound(ac.currentTime);
 newScore(ac.currentTime,false,0)
}
function bindListening(){
 $('#openMix').onclick=()=>listenBook(true);
 $('#mixBack').onclick=()=>{listenBook(false);remember()};
 let refresh=()=>{initAudio();audioLevels();showMix();syncPrefs()};
 for(let [k] of listenLevels){
  let f=$('#fader-'+k);
  f.oninput=()=>{
   prefs[k]=Number(f.value);
   if(k==='volume')prefs.audio=prefs.volume>0;
   if(k==='scoreGain')prefs.music=prefs.scoreGain>0;
   refresh()
  };
  f.onchange=()=>{
   if(k==='foley')foot(false);
   if(k==='scoreGain'&&prefs.music&&ear&&prefs.audio&&nextMusic>ac.currentTime+1.34)nextMusic=ac.currentTime+.084;
   remember()
  }
 }
 $('#masterSwitch').onclick=()=>{prefs.audio=!prefs.audio;if(prefs.audio&&!prefs.volume)prefs.volume=.64;refresh();remember()};
 $('#whistleAid').onclick=()=>{prefs.bearings=!prefs.bearings;showMix();remember()};
 $('#heelCheck').onclick=()=>foot(false);
 $('#restoreLevels').onclick=()=>{for(let [k,,v] of listenLevels)prefs[k]=v;prefs.audio=true;prefs.music=true;refresh();remember()}
}
