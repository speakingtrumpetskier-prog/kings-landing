initHUD();begin('city',true);quality=2;
function check(a,n){if(!a)throw Error(n)}
function here(x,y,z,a){
 posAt(x,y,z,a*DEG,0,false,true);
 streamRooms(cam.x,cam.y,cam.z);render();
 let c=focusedItem();say([c?.type,c?.label,cam.x,cam.z,cam.y]);
 return c
}
let play=[135.91,12,-124.14,0],print=[136.14,12,-111.871,180];
check(here(...play)?.it===indigoWoman,'vat');
check(here(...print)?.it===printMan,'block');
check(here(150.57,12.19,-118.04,90)?.type==='way','door');
interact();render();check(toSill()===false&&abs(player.y-18.039)<.02,'up');
check(here(144.71,18.039,-118.032,-90)?.type==='warp','prompt');
interact();check(needleFrame,'start');
for(let i=0;i<8*30;i++){
 time+=1/30;advance(1/30);if(i%25===0)render()
}
check(mode==='walk'&&needleFrame&&unlocks.moth,'take');
interact();check(!needleFrame&&mode==='story','choice');
$('#storyActions').firstElementChild.click();
check(unlocks.silk===4,'keep');$('#storyActions').firstElementChild.click();
render();check(!gl.getError()&&mode==='walk','return');
say(['restored',cleanLife(currentLife(),true).unlocks.silk,'at',roomName(player.x,player.y,player.z)]);
say('Passed')