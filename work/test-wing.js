initHUD();begin('city',true);quality=2;startEpoch=1;
const check=(b,s)=>{if(!b)throw Error(s)};
visitSite(sites[100],true);streamRooms(cam.x,cam.y,cam.z);render();updateHUD(true);
let p=focusedItem();
say([sites[100]?.name,p?.type,p?.label,people.length,pella.name]);
check(p?.it===pella,'no contact');
function meet(auto=true){
 render();interact();render();
 say($('#storyActions button').textContent);
 $('#storyActions button').click();
 $('#storyActions').children[auto?0:1].click();
 check(!!paperWing&&mode==='walk','launch');
 check(paperWing.auto===auto,'mode');
}
let stay=[player.x,player.y,player.z,player.yaw];
function tick(n){
 for(let j=0;j<n;j++){
  time+=1/30;advance(1/30);tickPeople(1/30);
  if(j%45===0){render();updateHUD(true)}
 }
 render()
}
meet();
tick(189);say([paperWing.seen,unlocks.pollen,JSON.stringify(currentLife()).length]);
let save=cleanLife(JSON.parse(JSON.stringify(currentLife())),true);
check(save&&save.unlocks.pollen===1,'first bloom save');check(save.pos.every((x,i)=>i>=4||x===stay[i]),'saved in flight');
check(!$('#myrian').hidden,'show');
function press(k,when='keydown'){window.dispatchEvent(new KeyboardEvent(when,{code:k,cancelable:true,bubbles:true}))}
press('KeyP');check(mode==='pause'&&paperWing,'pause');
press('KeyP');check(mode==='walk'&&paperWing,'continue');
press('KeyW');tick(20);press('KeyW','keyup');check(!paperWing.auto,'manual');
aim(210,-82);press('KeyV');check(paperWing.auto,'autopilot');
tick(1160);say([paperWing.seen,unlocks.pollen,paperWing.done]);
check(unlocks.pollen===15,'set');check(paperWing.done>0,'hatch');
press('KeyE');tick(5);updateHUD(true);
check(!paperWing&&$('#myrian').hidden&&focusedItem()?.it===pella,'exit');
meet(false);press('KeyM');check(!paperWing&&mode==='atlas','map');resumeGame();
meet(true);tick(47);visitSite(sites[7],true);tick(2);check(!paperWing&&player.x===sites[7].x,'warp');
posAt(-33.79,9.019,158.726,-PI/2,.182,false,true);streamRooms(cam.x,cam.y,cam.z);tick(3);
check(!gl.getError(),'graphics');say('Flight passed')