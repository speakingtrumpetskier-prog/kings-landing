initHUD();begin('city',true);quality=2;
function check(b,s){if(!b)throw Error(s)}
function keypress(k){window.dispatchEvent(new KeyboardEvent('keydown',{code:k,cancelable:true,bubbles:true}))}
for(let i=0;i<5;i++){
 posAt(183,52.17,58.612,0,-.27,false,true);streamRooms(cam.x,cam.y,cam.z);render();updateHUD(true);
 let t=focusedItem();check(t?.it?.extra==='map','target '+t?.label);
 if(!i){
  interact();check(mode==='story','item');$('#storyActions').firstElementChild.click();
  carvingFrame(1/30);keypress('Escape');
  check(!departure&&mode==='walk'&&!player.flight,'cancel');render()
 }
 interact();$('#storyActions').children[i].click();
 check(departure&&mode==='inlay','takeoff '+i);
 for(let t of [0,1,2.19,3.8,5.719,5.743,6.1,7.1,9.92]){
  showCarving(t);render();check(gl.getError()===0,'GL')
 }
 if(i%2)keypress('Space');else {departure.t=chartEnd-.01;carvingFrame(.032)}
 const s=sites[corkViews[i][1]];
 check(mode==='walk'&&player.flight,'flight');
 let d=cleanLife(currentLife(),true);
 check(d.pos[0]===s.x&&d.pos[2]===s.z,'safe travel');
 keypress('KeyR');check(!player.flight&&dd(player.x,player.z,s.x,s.z)<1,'recovery');
 say([i,s.name,player.x,player.y,player.z,d.unlocks.carvings])
}
say('Five cuts, exits, travel saves and steps to street level passed.')
