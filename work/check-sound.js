// Exercise the normal user paths at the production render size.
let results=[];
function pass(label,b){if(!b)throw Error(label);results.push(label)}
function paint(){time+=.101;tickPeople(.101);streamRooms(cam.x,cam.y,cam.z);render();updateHUD(true);tickAudio()}
function key(code){for(let type of ['keydown','keyup'])window.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,cancelable:true}))}
if(flags.includes('start')){
 initHUD();setMode('start');menuView(0);render();return
}
localStorage.removeItem(memoryId);
initHUD();setMode('start');$('#openingTier').selectedIndex=1;
$('[data-play="city"]').click();
paint();pass('gameplay',mode==='walk'&&gl.getError()===0);
pass('live context',!!ear&&!!ac);
let err=await ear.ready;pass('recordings decoded',!err.length);
if(flags.includes('audioTest')){
 await ac.resume();pass('running',ac.state==='running');
 await new Promise(r=>setTimeout(r,300));paint();
 pass('live sound',!!ear.area&&ear.active.size>0&&ear.buf.foley.numberOfChannels===1);
}
if(flags.includes('mixer')||flags.includes('settings')){
 key('KeyP');pass('pause',mode==='pause');
 if(flags.includes('mixer')){$('#openMix').click();pass('monitoring',listeningPage);showMix();meterPaint()}
 $('#blink').style.animation='none';return
}
pass('Long Pier arrival',dd(player.x,player.z,-15,241.5)<.1&&player.yaw===0);
keys.add('KeyW');
for(let i=0;i<1012;i++)advance(1/60);
keys.clear();paint();
pass('Pier to market on foot',dd(player.x,player.z,-15,171.36)<1);
if(flags.includes('idle')){time+=14;paint();pass('Market welcome',riverHailed);$('#blink').style.animation='none';return}
prefs.bearings=true;
key('KeyU');paint();
pass('turning directions',$('#compassText').textContent.includes('Jonnel'));
if(flags.includes('bearing')){$('#blink').style.animation='none';return}
let head=cam.yaw;cam.yaw+=PI;drawCompass();pass('bearing tracks turn',$('#compassText').textContent.includes('behind'));cam.yaw=head;
prefs.bearings=false;
pass('Call',unlocks.riverCall===1);
for(let i=1;i<=3;i++){
 const o=fogTarget();pass('resident '+i,!!o&&!!meetingSpot(o));
 visitSite(meetingSpot(o),true);paint();pass('target '+i,focused?.it===o);
 if(flags.includes('reply'+i)){$('#blink').style.animation='none';return}
 key('KeyE');pass('dialogue '+i,mode==='story'&&$('#speaker').textContent===o.name&&$('#srole').textContent.includes('river goes white'));
 if(flags.includes('talk'+i)){$('#blink').style.animation='none';return}
 $('#storyActions button').click();paint();pass('tune '+i,unlocks.riverCall===i+1&&mode==='walk')
}
time+=3;key('KeyU');pass('learned',unlocks.riverCall===4);
key('KeyP');$('#openMix').click();
let f=$('#fader-ambience');f.value=.33;f.dispatchEvent(new Event('input'));$('#whistleAid').click();
pass('live mix level',prefs.ambience===.33&&prefs.bearings&&listeningPage);
$('#masterSwitch').click();pass('mute',!prefs.audio);$('#masterSwitch').click();
pass('unmute',prefs.audio);
let saved=cleanLife(JSON.parse(JSON.stringify(currentLife())),true);
pass('save validation',saved.prefs.ambience===.33&&saved.prefs.bearings===true&&saved.unlocks.riverCall===4);
remember();let fromStorage=fetchLife();
pass('stored preferences',fromStorage?.unlocks.riverCall===4&&fromStorage.prefs.ambience===.33);
$('#restoreLevels').click();pass('restore',prefs.ambience===.8);
key('Escape');pass('mixer back',mode==='pause'&&!listeningPage&&!listenTaps);
key('Escape');paint();pass('resume',mode==='walk');
key('KeyB');pass('mute hotkey',!prefs.audio);key('KeyB');pass('unmute hotkey',prefs.audio);
key('KeyJ');pass('journey',mode==='journal'&&$('#pages').textContent.includes('When the river goes white'));resumeGame();paint();
pass('WebGL',gl.getError()===0);
for(let line of results)say('PASS  '+line);
say(ear.report());say(ac.state+'   '+ac.sampleRate+' Hz');
