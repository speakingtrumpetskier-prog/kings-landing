if(id==='100'&&+xtra>0){
 unlocks.pollen=0;seedSetAt=-100;time=0;render();
 flyAtDusk(true,true);
 for(let k=1;k<=Math.ceil(Number(xtra)*60);k++){time=k/60;moveSilk(1/60)}
}else if(type==='actor'&&paperWing)alightMyrian(true);
if(quality===3){
 streamRooms(cam.x,cam.y,cam.z);projectionRoll=null;
 for(let j=0;j<6;j++)render()
}