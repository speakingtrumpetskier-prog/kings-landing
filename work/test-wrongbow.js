initHUD();begin('city',true);quality=2;
function must(b,label){if(!b)throw Error(label)}
function key(code){window.dispatchEvent(new KeyboardEvent('keydown',{code,cancelable:true,bubbles:true}))}
function see(t){
 let q=quadrille;q.t=t;roundFrame(.001);
 must(gl.getError()===0,'graphics');
 must(cam.x>131&&cam.x<146&&cam.z>119&&cam.z<136,'ballroom');
}
visitSite(sites[48],true);render();
stepToCerys();streamRooms(cam.x,cam.y,cam.z);render();updateHUD(true);
for(let n=0;n<3;n++){
 let f=focusedItem();say([f?.label,mode]);
 must(f?.it?.name==='Lady Cerys','find Cerys');
 interact();must(mode==='story','talk');
 $('#storyActions').firstElementChild.click();$('#storyActions').firstElementChild.click();
 must(mode==='measure'&&quadrille&&quadrille.chorus.length===4,'dancing');
 see(.13);key('KeyA');key('KeyE');see(4.13);key('KeyQ');see(9.243);
 must(quadrille.steady&&quadrille.extra&&quadrille.lead===-1,'controls');
 key('KeyQ');see(14.97);must(quadrille.turned===1,'turn');
 let p=cleanLife(currentLife(),true).pos;
 must(abs(p[0]-134.43)<.1&&abs(p[2]-125.087)<.1,'return save');
 if(!n)key('Escape');
 else{
  if(n===2)key('KeyD');
  see(18.77);see(21.24);see(22.77);see(23.32);
  key(n===1?'KeyD':'KeyA');must(quadrille.lead===(n===1?-1:1),'already bowed');
  see(25.851);quadrille.t=stepFinish-.01;roundFrame(.035)
 }
 render();must(!quadrille&&mode==='walk'&&abs(player.x-134.43)<.08,'resume');
 let seen=cleanLife(currentLife(),true).unlocks.reverence;
 say(['result',n,seen,player.x,player.y,player.z]);
 must(seen===[0,1,3][n],'journal');
 must(!retainers.some(o=>o.inSet||o.stepHold),'restored')
}
let adel=retainers.find(o=>o.name==='Adel');converse(adel);$('#storyActions').firstElementChild.click();must($('#story').textContent.includes('the silliest'),'reaction');
resumeGame();visitSite(sites[7],true);render();say('Both turns, both cameras, exits, travel, save, response and rendering passed');