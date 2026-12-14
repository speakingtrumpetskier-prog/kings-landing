initHUD();setMode('start');begin('city',true);quality=1;
for(let j=0;j<24;j++){time+=.05;tickPeople(.05)}
streamRooms(cam.x,cam.y,cam.z);render();updateHUD(true);$('#blink').style.animation='none';
if(gl.getError())throw Error('Opening WebGL failure');
