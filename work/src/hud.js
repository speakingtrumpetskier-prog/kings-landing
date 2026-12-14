function crest(width=69){
 return '<svg aria-hidden="true" viewBox="0 0 112 85" fill="none" stroke="currentColor" stroke-width="1.65" width="'+width+'"><path d="M4 69 Q56 71 56 82 Q56 71 108 69M11 63H101M20 63V38L27 25L34 38V54M78 54V38L85 25L92 38V63M42 55V28L49 15L56 28L63 15L70 28V55M36 62V51H41V47H47V51H53V47H59V51H65V47H71V51H76V62M52 62V57Q56 50 60 57V62M49 15V4L57 6L49 9M63 15V4M27 25V17M85 25V17M16 39H38M74 39H96M39 29H73M26 46V52M86 46V52M49 35V42M63 35V42"/><path fill="currentColor" stroke="none" d="M56 0L58 7L65 9L58 11L56 18L54 11L47 9L54 7Z M5 55L8 58L5 61L2 58Z M107 55L110 58L107 61L104 58Z"/></svg>'
}
const iconPaths={
 city:'M3 20h18M4 20V9l4-6 4 6 4-6 4 6v11M3 10h18M9 20v-4a3 3 0 016 0v4',
 keep:'M3 19V5h3v3h3V5h6v3h3V5h3v14z M10 19v-6h4v6',
 fly:'M2 8c4 0 8 2 10 6 2-4 6-6 10-6-3 4-6 7-10 10C8 15 5 12 2 8Z M12 14V9l2-2',
 continue:'M5 12h14M13 6l6 6-6 6',
 sound:'M2 10h5l5-5v14l-5-5H2z M16 8q4 4 0 8M19 5q6 7 0 14',
 silent:'M2 10h5l5-5v14l-5-5H2z M16 9l6 6M22 9l-6 6',
 chart:'M2 6l6-3 8 3 6-3v15l-6 3-8-3-6 3zM8 3v15M16 6v15',
 book:'M12 6Q8 2 2 4v15q6-2 10 1 4-3 10-1V4Q16 2 12 6v14',
 sun:'M12 1v3M12 20v3M1 12h3M20 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2M17 12a5 5 0 11-10 0 5 5 0 1110 0z',
 close:'M5 5l14 14M19 5L5 19'
};
function icon(k,w=22){return '<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+iconPaths[k]+'"/></svg>'}
const goldRule='<span class="rule"><i></i></span>';
let lastHud=0,lastDiscovery=0,lastRecord=0,cTime=0,lastMini=-1,startStamp=0,frameTime=16,measured=0,fpsFrames=0,menuPrevious=0;
function initHUD(){
 ui.addEventListener("click",e=>{if(e.target.id==="skipFlight")closeMail();if(e.target.id==="skipVows")finishVows()});
 ui.innerHTML=`
 <section class="layer" id="chapel" aria-live="polite"><div class="chapelLine"><small id="witness"></small><div id="vowText"></div></div><button id="skipVows">Skip &nbsp; · &nbsp; Space</button></section>
 <section class="layer" id="mailScene"><div><small>Seven knots</small><span id="flightName"></span></div><button id="skipFlight">Skip flight &nbsp; · &nbsp; Space</button><div id="flightTrail"></div></section>
 ${carvingMarkup()}
 ${measureMarkup()}
 ${pressMarkup()}
 <section class="layer" id="start">
 <div class="intro">
 <div class="crest"></div>
 <div class="kicker">When the River Goes White</div>
 <h1>King’s<br>Landing</h1>
 <div id="titleRule"></div>
 <nav class="starts" aria-label="Start exploring">
 <button id="continue" data-play="continue" hidden><i></i>Continue</button>
 <button data-play="city"><i></i>Enter the city</button>
 <button id="printFromHome"><i>${icon("book",21)}</i>The printmaker’s walks</button>
 <button data-play="keep"><i></i>The Red Keep</button>
 <button data-play="fly"><i></i>Fly over the bay</button>
 </nav>
 </div>
 <div class="sfoot"><span>W A S D &nbsp;·&nbsp; Walk</span><span>Mouse &nbsp;·&nbsp; Look</span><span>E &nbsp;·&nbsp; Interact</span></div>
 <label id="startVideo">Graphics<select id="openingTier" aria-label="Graphics quality"><option>Light</option><option>Balanced</option><option>High</option><option>Ultra · 1440p</option></select></label>
 <button class="soundIcon" title="Toggle sound" aria-label="Toggle sound"></button>
 </section>
 <div id="playHud" class="layer">
 ${growMark()}
 <div class="compass"><canvas id="bearing" width="820" height="104"></canvas><span id="compassText"></span></div>
 <div id="reticle"></div>
 <div id="interaction"><kbd>E</kbd><span></span></div>
 <div id="location"><div class="kicker" id="where">King’s Landing</div><div id="zone"></div></div>
 <button id="pressTip" hidden data-act="print"><span id="pressLine"></span><span id="pressStop"></span><span id="pressClue"></span><kbd>I</kbd><span id="pressAction"></span></button>
 <div id="quick"><button data-act="print"><kbd>I</kbd> Walks</button><button data-act="map"><kbd>M</kbd> Map</button><button data-act="journal"><kbd>J</kbd> Journal</button><button data-act="pause"><kbd>?</kbd> Controls</button></div>
 <div id="flight"></div><canvas id="mini" width="302" height="302"></canvas>
 <div id="tails"><small id="tailsCount"></small><div><div id="tailsMeter"></div></div><span id="tailsText"></span><small>W or S to leave</small></div>
 <div id="asides"><small></small><span></span></div>
 <div id="tip"></div><div id="toast"><div></div><span></span></div>
 <div id="touch"><div id="stick"><div></div></div><div id="touchKeys">
 <button data-act="fly">Fly</button><button data-act="time">Sun</button><button data-hold="KeyC">↓</button><button data-hold="Space">↑</button><button data-act="use">Use</button></div></div>
 </div>
 <section id="atlas" class="layer menu">
 <div class="mapPanel"><canvas id="atlasMap"></canvas>
 <div class="zoom"><button aria-label="Zoom in" data-zoom="1.4">+</button><button aria-label="Zoom out" data-zoom="0.7143">−</button><button title="Centre on your location" aria-label="Centre on your location" data-act="recenter">⌖</button></div>
 <div class="mapHint">Drag to pan &nbsp;·&nbsp; Click a building</div>
 </div>
 <aside><div class="kicker">City atlas</div><h2>King’s Landing</h2>
 <div id="groups"><button data-group="all">City</button><button data-group="keep">Red Keep</button><button data-group="gates">Gates</button><button data-group="vault">Vaults</button><button data-group="den">Lairs</button></div>
 <input type="search" id="gazette" spellcheck="false" autocomplete="off" placeholder="Find a place, trade or street" aria-label="Search the whole city">
 <div id="siteList"></div>
 <div id="chosen"><div class="kicker" id="mapInfo"></div><h3 id="mapName"></h3><p id="mapDesc"></p>
 <button class="primary" data-act="visit">Travel here</button><button id="markSite" data-act="mark"></button></div></aside>
 </section>
 <section class="layer menu" id="journal"><div class="bookPage"><div class="kicker">A traveller’s record</div><h2>Field journal</h2><div id="tally"></div><nav id="bookNav" aria-label="Journal sections"></nav><div id="pages"></div></div></section>
 <section class="layer menu" id="pause">
 <div class="pausePage">
 <div class="kicker">King’s Landing</div><h2>Controls</h2>
 <div class="pausecols"><div>
 <div class="controls"></div>
 <p>Click in the city to look around. If your browser keeps the cursor visible, drag to look. Press Esc to release the mouse.</p>
 </div>
 ${mixMarkup()}
 <div class="settings" id="prefsDesk">
 <h3 class="controlsHead">Preferences <output id="nativeSize" aria-live="polite"></output></h3>
 <label>Detail <select id="quality"><option>Light</option><option>Balanced</option><option>High</option><option>Ultra · 1440p</option></select></label>
 <label>Weather <select id="rain"><option>Fair skies</option><option>Sea mist</option><option>Rain</option></select></label>
 <label>Mouse speed <input id="sense" type="range" min=".35" max="2.2" step=".05"></label>
 <div class="volumeLine"><button id="openMix">Sound mix <i>›</i></button><input aria-label="Master volume" id="volume" type="range" min="0" max="1" step=".01"></div>
 <div id="checks"></div>
 <div class="pauseTools"><button data-act="plate">Camera · K</button><button data-act="copies">Save files</button><button data-act="time">Change light</button><button data-act="rescue">Return to safety</button><button data-act="leave">Title screen</button></div>
 </div></div><button class="primary" data-act="resume">Return to the city</button>
 </div>
 </section>
 <section id="story" class="layer"><div id="speechbox"><div id="srole" class="kicker"></div><h2 id="speaker"></h2><p id="speech"></p><div id="storyActions"></div></div></section>
 <button id="close" data-act="resume" aria-label="Close menu"></button>
 <div id="blink"></div>`;
 $('.crest').innerHTML=wingMark(107);$('#titleRule').innerHTML=goldRule;
 $('#close').innerHTML=icon('close',20);
 $('#continue').hidden=!recall();
 for(let b of document.querySelectorAll('[data-play]'))b.querySelector('i').innerHTML=icon(b.dataset.play,21);
 $('.soundIcon').innerHTML=icon(prefs.audio?'sound':'silent',22);
 mountCamera();bindListening();
 $('.soundIcon').onclick=()=>{prefs.audio=!prefs.audio;if(prefs.audio&&!prefs.volume)prefs.volume=.64;initAudio();audioLevels();$('.soundIcon').innerHTML=icon(prefs.audio?'sound':'silent',22)};
 const controls=[
 ['W A S D','Walk'],['Mouse / arrows','Look'],['Shift / X','Run / walk slowly'],['Space','Jump'],['E / click','Talk or inspect'],['M / N','Atlas / mini map'],['J','Field journal'],['F','Fly or land'],['Space / C','Rise / descend in flight'],['T / L','Change light / lantern'],['O','Change weather'],['G / Y','Horse / call your cat'],['Z','Hold to zoom'],['U','Whistle for an answer'],['H / B','Hide interface / sound'],['I','Printmaker’s walks'],['R','Recover on foot'],['? / P','Pause']]
 $('.controls').innerHTML=controls.map(([k,s])=>'<div><kbd>'+k+'</kbd><span>'+s+'</span></div>').join('');
 for(let [key,title] of [['audio','Sound'],['music','Music'],['head','Walking motion'],['invert','Invert look'],['auto','Adaptive resolution'],['cycle','Day and night cycle']]){
  let b=document.createElement('button');b.dataset.pref=key;b.innerHTML=title+'<span></span>';$('#checks').appendChild(b);b.onclick=()=>{
   prefs[key]=!prefs[key];if(key==='music'&&prefs.music&&!prefs.scoreGain)prefs.scoreGain=.70;
   if(key==='audio'&&prefs.audio&&!prefs.volume)prefs.volume=.64;
   if(key==='audio'||key==='music'){initAudio();audioLevels()}if(key==='auto'&&!prefs.auto){renderScale=1;measured=0;render()}syncPrefs()
  }
 }
 $('#volume').oninput=e=>{prefs.volume=Number(e.target.value);prefs.audio=prefs.volume>0;initAudio();audioLevels();syncPrefs()};
 $('#quality').onchange=e=>{openingOverride=quality=e.target.selectedIndex;$('#openingTier').selectedIndex=quality;renderScale=1;frameTime=16;fpsFrames=measured=0;resize();render();syncPrefs()};
 $('#rain').onchange=e=>{setWeather(e.target.selectedIndex,true);render()};
 $('#sense').oninput=e=>prefs.sense=Number(e.target.value);
 ui.addEventListener('click',e=>{
  let b=e.target.closest('button');if(!b)return;
  if(b.dataset.play){begin(b.dataset.play);return}
  if(b.dataset.site!==undefined){selectSite(sites[Number(b.dataset.site)]);return}
  if(b.dataset.listing!==undefined){chooseEntry(gazetteer[Number(b.dataset.listing)].site);return}
  if(b.dataset.group){clearSearch();groupMap(b.dataset.group);return}
  if(b.dataset.zoom){zoomChart(Number(b.dataset.zoom));return}
  switch(b.dataset.act){
   case 'print':openPress(true);break;
   case 'copies':openJournal('saves');break;
   case 'map':openAtlas();break;
   case 'journal':openJournal();break;
   case 'pause':openPause();break;
   case 'plate':openLens();break;
   case 'time':changeDay();if(mode==='pause'){render();b.textContent=sunpresets[day].name}break;
   case 'fly':switchFly();break;
   case 'use':interact();break;
   case 'resume':resumeGame();break;
   case 'rescue':resetPlayer();resumeGame();break;
   case 'leave':remember();closeDream(true);if(mount)stepDown(true);$('#continue').hidden=!recall();$('.soundIcon').innerHTML=icon(prefs.audio?'sound':'silent');setMode('start');startEpoch=0;activeSeat=false;sailing=null;pocket=null;break;
   case 'recenter':chartView.x=player.x;chartView.z=player.z;chartView.zoom=max(1.8,chartView.zoom);drawChart();break;
   case 'visit':visitSite(selected);targetSite=null;resumeGame();clipSound('book-place',.188,{pan:-.24,rate:.84});break;
   case 'mark':mapTarget(targetSite===selected?null:selected);resumeGame();break
  }
 });
 $('#interaction').onclick=interact;
 initChart();setupPress();initTouch();listen();
 addEventListener('resize',()=>{if(mode==='atlas')drawChart();if(mode==='harp')fitHarp();if(mode!=='start'&&mode!=='walk')render()});
 addEventListener('pagehide',remember)
}
function initTouch(){
 const stick=$('#stick'),handle=$('#stick div');
 function set(e){
  let r=stick.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;
  let k=max(.358,hypot(dx,dy));moves.x=dx/k;moves.y=-dy/k;handle.style.transform='translate('+moves.x*42+'px,'+-moves.y*42+'px)'
 }
 stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);set(e)};
 stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))set(e)};
 stick.onlostpointercapture=()=>{moves.x=moves.y=0;handle.style.transform=''};
 for(let b of document.querySelectorAll('[data-hold]')){
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);heldTouch.add(b.dataset.hold);if(b.dataset.hold==='Space')jumpQueued=true};
  b.onlostpointercapture=()=>heldTouch.delete(b.dataset.hold)
 }
}
function syncPrefs(){
 $('#nativeSize').textContent=W+' × '+H+(measured>=32?'   /   '+round(1000/frameTime)+' fps':'');
 $('#rain').selectedIndex=prefs.weather;$('#quality').selectedIndex=quality;$('#sense').value=prefs.sense;$('#volume').value=prefs.volume;
 for(let b of document.querySelectorAll('#checks button'))b.lastElementChild.textContent=prefs[b.dataset.pref]?'On':'Off'
}
function openPause(){setMode('pause');syncPrefs();remember()}
function resumeGame(){
 setMode('walk',!qa);focused=null;$('#interaction').style.opacity=0;updateHUD(true);remember()
}
function begin(k,testing=false){
 if(!testing)initAudio();
 const hasSave=!testing&&recall(true);
 if(hasSave)audioLevels();
 if(openingOverride>=0)quality=openingOverride;
 if(k==='continue'&&hasSave){} 
 else if(k==='fly'){posAt(-29,36,256,54*DEG,-8*DEG,true);player.last=[-15,3,171,0,0]}
 else visitSite(bySite(k==='keep'?'The Red Keep':'Fishmonger’s Square'));
 targetSite=null;showHud=true;
 if(hasSave&&k==='continue'&&printActive())followPress(printActive(),true);else if(hasSave)followPress(null);
 startEpoch=performance.now()||1;day=day%4;hintAt=time+8.56;zoneAt=time+3;setMode('walk',!testing);updateHUD(true);
 if(!testing)tickAudio()
}
function notify(title,sub=''){
 if(!$('#toast'))return;
 $('#toast div').textContent=title;$('#toast span').textContent=sub;toastAt=time+3.25;
 $('#toast').style.opacity='1'
}
function drawCompass(){
 let c=$('#bearing').getContext('2d'),w=410;c.clearRect(0,0,820,104);
 c.save();c.scale(2,2);c.translate(205,0);
 let g=c.createLinearGradient(-187,0,187,0);g.addColorStop(0,'rgba(255,229,178,0)');g.addColorStop(.4,'#f9e5bfb5');g.addColorStop(.62,'#f9e5bfb5');g.addColorStop(1,'rgba(255,229,178,0)');
 c.strokeStyle=g;c.lineWidth=.72;c.beginPath();c.moveTo(-184,30);c.lineTo(184,30);c.stroke();
 c.textAlign='center';c.font='14px Palatino Linotype,Georgia,serif';
 for(let j=0;j<48;j++){
  let dx=angular(j*PI/24-(glassWatch?cam.yaw:player.yaw))*146;
  if(abs(dx)>183)continue;c.globalAlpha=smooth(184,119,abs(dx));
  if(j%6===0){
   c.fillStyle='#fff2d0';c.fillText(['N','NE','E','SE','S','SW','W','NW'][j/6],dx,23)
  }else{
   c.fillStyle='#e7d1a5a0';c.fillRect(dx-.37,j%3===0?23:26,.8,j%3===0?7:4)
  }
 }
 c.globalAlpha=1;c.fillStyle='#fce3a5';path2(c,[[-3.7,34],[3.7,34],[0,39]]);c.fill();
 if(pocket){
  let k=firstWick(),o=lakeLamps[k];
  if(o){
   let rel=angular(atan2(o[0]-pocket.x,pocket.z-o[1])-player.yaw),x=clamp(rel*146,-180,180);
   c.fillStyle='#ffdb78';path2(c,[[x,24],[x+5,31],[x,38],[x-5,31]]);c.fill();
   $('#compassText').textContent=(rel<-.8?'‹  ':'')+pocket.lit.size+' / 7    ·    '+o[2]+(rel>.8?'  ›':'')
  }else $('#compassText').textContent='7 / 7    ·    All lit'
 }else if(glassWatch||sailing?.excursion){
  $('#compassText').textContent=glassWatch?(glassWatch.zoom?'Long draw':'Short draw'):sailing.excursion.back?'Sea stair':'The grey backs'
 }else if(sailing?.course){
  let d=sailing.course,rel=angular(atan2(d.x-player.x,player.z-d.z)-player.yaw),x=clamp(rel*146,-180,180);
  c.fillStyle='#ffda76';path2(c,[[x-6,27],[x+6,27],[x,37]]);c.fill();
  $('#compassText').textContent=(rel<-.8?'‹  ':'')+(sailing.home.post?'Long pier':'Sea stair')+(rel>.8?'  ›':'')
 }else if(showRiverBearing()){
  let o=fogTarget(),dx=o.x-player.x,dz=o.z-player.z;
  let a=angular(atan2(dx,-dz)-cam.yaw),x=clamp(a*146,-177,177);
  // An open lozenge moves as the player turns. Resume wayfinding after the call.
  c.strokeStyle='#afe9d4';c.lineWidth=1.73;c.beginPath();
  c.moveTo(x-5,30);c.lineTo(x,24);c.lineTo(x+5,30);c.lineTo(x,36);c.closePath();c.stroke();
  $('#compassText').textContent=o.name+'   ·   '+fogBearing(o)+'   ·   '+round(fogDistance(o))+' m'
 }else if(targetSite){
  let guide=lookAhead||targetSite,dx=guide.x-player.x,dz=guide.z-player.z,rel=angular(atan2(dx,-dz)-player.yaw),x=clamp(rel*146,-180,180);
  c.save();c.translate(x,30);c.rotate(PI*.25);c.strokeStyle='#fce3a5';c.fillStyle='#af6322';c.fillRect(-4,-4,8,8);c.strokeRect(-4,-4,8,8);c.restore();
  $('#compassText').textContent=activeRoute?.step||((rel<-1.18?'‹  ':'')+targetSite.name+'  ·  '+round(activeRoute?.left??hypot(dx,dz))+' m'+(rel>1.18?'  ›':''))
 }else $('#compassText').textContent='';
 c.restore()
}
function updateHUD(force=false){
 if(!force&&time-lastHud<.063)return;lastHud=time;
 $('#playHud').style.visibility=showHud?'visible':'hidden';
 let place=pocket?'The Sevenpenny Sea':dream?'High above the city':roomName(player.x,player.y,player.z);
 if(zone!==place||force){
  zoneAt=time+3.43;zone=place;
  $('#zone').textContent=zone;const shop=roomAt(player.x,player.z);
  $('#where').textContent=shop&&player.y>=shop.y-.32&&player.y<shop.y+shop.ht+1.48?shop.street:zone==='King’s Landing'?'The Crownlands':'King’s Landing'
 }
 $('#location').classList.toggle('small',time>zoneAt);
 $('#location').classList.toggle('raised',prefs.map);
 if(!pocket&&(time>lastDiscovery+.39||force)){recordFootprints();lastDiscovery=time}
 if(time>lastRecord+6){lastRecord=time;remember()}
 focused=mount?null:focusedItem();
 const el=$('#interaction');el.style.opacity=focused?1:0;el.style.pointerEvents=focused?'auto':'none';
 if(focused)$('#interaction span').textContent=focused.label;
 $('#reticle').style.visibility=dream||pocket?'hidden':'';
 $('#reticle').classList.toggle('live',!!focused);
 $('#toast').style.opacity=time<toastAt?1:0;
 $('#flight').textContent=(player.flight?'Raven view   ·   Space ↑   C ↓   F to land':'')+(lantern?'   ✧ Lantern':'');
 if(dream)$('#flight').textContent=dream.auto?'Guided flight   ·   V    Steer    ·    Q    View    ·    F    Wake':'Space ↑    C ↓   ·   V    Tour    ·    Q    View    ·    F    Wake';
 if(mount)$('#flight').textContent=gateRun?'Gate '+(gateRun.k+1)+' / 7   ·   '+clockText(gateRun.t):mount.name+'   ·   Shift    Gallop   ·   G    Dismount';
 if(herding)$('#flight').textContent=foldedCount()+' / 3   Lambs home   ·   Y   Whistle';
 if(sailing)$('#flight').textContent=sailing.auto?'V   Steer by hand':'V   Follow coast   ·   E   Moor   ·   R   Return';
 $('#tip').style.opacity=time<hintAt&&!focused?1:0;
 if(time<hintAt)$('#tip').textContent=matchMedia('(pointer:coarse)').matches?'Drag to look   ·   Use the stick to move':document.pointerLockElement?'W A S D   Walk     ·     Shift   Run     ·     E   Interact     ·     F   Fly':'Click to look around   ·   Drag or use arrows   ·   W A S D to walk';
 if(dream)$('#tip').textContent=dream.auto?'Look around with the mouse   ·   W A S D   to take control':'A D    Bank    ·    Shift    Speed up    ·    S    Hover    ·    K    Camera';
 if(mount)$('#tip').textContent=gateRun?'Ride to the gold mark   ·   Dismount to retire':'Shift to gallop    ·    G to dismount';
 if(herding)$('#tip').textContent='Y    Whistle near a blue collar   ·   Walk through the flags';
 if(sailing)$('#tip').textContent='Pass the fleet, then round the headland. Look for a lamp on the low pier.';
 if(sailing?.home?.post&&dd(sailing.x,sailing.z,sailing.home.bx,sailing.home.bz)<36&&!sailing.auto)$('#flight').textContent='Q   Watch the grey backs    ·    V   Coast    ·    E   Moor';
 if(sailing?.excursion)$('#flight').textContent=sailing.excursion.back?'V    Take the tiller':'Space   Follow     ·     Q   Head back     ·     V    Take the tiller';
 if(glassWatch){
  $('#reticle').style.visibility='hidden';
  $('#tip').style.opacity=0;
  $('#flight').textContent='Z    Change power    ·    V    '+(glassWatch.tracing?'Release clamp':'Follow passage')
 }
 if(pocket){
  $('#tip').style.opacity=time<hintAt&&!pocket.auto?1:0;
  $('#tip').textContent='Steer through seven lanterns. Follow the gold mark or choose your own course.';
  $('#flight').textContent=pocket.auto?'W A S D   Take the tiller':'W S   Row    ·    A D   Turn    ·    V   Pilot';
 }
 if(!unlocks.riverCall&&time<hintAt&&canCallMarket()&&!matchMedia('(pointer:coarse)').matches)$('#tip').textContent='W A S D   Walk      ·      E   Talk      ·      U   Whistle for a reply';
 returningCall();withinEarshot();tailsHud();proofCue();growHud();
 if(stitch){
  $('#reticle').style.visibility='hidden';$('#tip').style.opacity='0';
  if(stitch.out>=0||stitch.clock<1.916)$('#interaction').style.opacity='0'
 }
 guideTickNow(force);drawCompass();$('#mini').style.display=prefs.map&&!glassWatch?'block':'none';
 if(prefs.map&&(time>lastMini+.21||force)){lastMini=time;miniChart()}
}
function menuView(elapsed){
 let t=elapsed*.035;
 Object.assign(cam,{x:-21+7.24*sin(t),z:269+6*cos(t),y:27.6+1.67*sin(t*1.32),yaw:(34+1.49*sin(t*.62))*DEG,pitch:-1.95*DEG,fov:54.8});
}
function frame(ms){
 let delta=(ms-tNow)*.001;const dt=clamp(delta,.001,.08);tNow=ms;
 if(mode==='measure'&&!document.hidden)roundFrame(dt);
 if(mode==='pause'&&listeningPage)listenPreview(ms);
 if(mode==='inlay'&&!document.hidden)carvingFrame(dt);
 if(mode==='plate'&&!document.hidden)frameLens(dt);
 if(mode==='vows'&&!document.hidden)vowsFrame(dt);
 if(mode==='raven'&&!document.hidden)mailFrame(dt);
 if(mode==='harp'&&!document.hidden){
  time+=dt;tuneRoom();for(let p of retainers)if(p.pair)waltz(p);render()
 }
 if(mode==='story'&&dialogueEye&&!document.hidden&&ms-menuPrevious>40){
  time+=min(.1,(ms-menuPrevious)/1000);menuPrevious=ms;render()
 }
 if(!document.hidden&&(mode==='start'||mode==='walk')){
  if(mode==='start'&&ms-menuPrevious<39){tNow-=dt*1000;requestAnimationFrame(frame);return}
  menuPrevious=ms;time+=dt;
  if(mode==='start')menuView(time);else {tickWeather(dt);advance(dt)}
  tickPeople(dt);
  if(streamAt<0||time-streamAt>.28){streamRooms(cam.x,cam.y,cam.z,true);streamAt=time}
  else if(dressingQueue.length)putDressing(2.79);
  render();if(mode==='walk'){updateHUD();tickAudio()}
  if(mode==='walk'&&time>warpTime+1.3&&delta>.001&&delta<.457){
   frameTime=frameTime*.931+delta*69;measured++;
   if(prefs.auto&&++fpsFrames>57){
    fpsFrames=0;
    let lo=quality===3?.804:.71;
    let next=renderScale;
    if(frameTime>39&&renderScale>lo+.002)next=max(lo,renderScale-.1);
    else if(frameTime<22&&renderScale<1)next=min(1,renderScale+.053);
    if(next!==renderScale){renderScale=next;measured=0}
   }
  }
 }
 requestAnimationFrame(frame)
}
function enterApp(){
 beginFitting();
 initHUD();setMode('start');menuView(0);render();tNow=performance.now();requestAnimationFrame(frame);
 if(prefs.audio)setTimeout(()=>prepareBanks(null),190)
}
