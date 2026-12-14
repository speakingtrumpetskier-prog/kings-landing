// Runs the real station choice, landing gates, save cleanup and motion together.
// Supply any camera with xtra=0 on frame one, then xtra=1,2,3,4,5 to progress.
if(i===0){
 posAt(cageX,52,cageZ,-PI*.5,.016,false,true);
 view=persp([cam.x,cam.y,cam.z],cam.yaw,cam.pitch,cam.fov*DEG,ww/hh);
 if(focusedItem()?.type!=='carrier')throw Error('Missing station control');
 interact();
 if(mode!=='story'||$('#storyActions').children.length!==4)throw Error('Missing station selector');
 $('#storyActions').children[0].click();
 if(mode!=='walk'||arbor.dest!==3||!arbor.moving)throw Error('First dispatch')
}else if(i<5){
 Object.assign(player,{x:cageX,y:arbor.y,z:cageZ,ground:true,flight:false});
 Object.assign(cam,{x:cageX,y:arbor.y+1.659,z:cageZ,yaw:(i===1?-52:i===2?109:-90)*DEG,pitch:(i===1?-13:i===2?-19:0)*DEG});
 let to=([0,.24,.52,.782,1.01][i])*(arbor.duration+1.082);
 for(let j=0;j<1200&&arbor.moving&&arbor.u<to;j++)rideArbor(1/75,player,false);
 let data=cleanLife(JSON.parse(JSON.stringify(currentLife())),true);
 if(!data||!nearStable(...[data.pos[0],data.pos[2],data.pos[1]],2)||data.pos[0]>doorX-.29)throw Error('Travel backup');
 if(i===4){
  if(!arbor.open||abs(player.y-arborTop)>.03)throw Error('Top floor');
  for(let j=0;j<84;j++)moveStep(player,-.075,0,1/60);
  if(player.x>223.11)throw Error('Unable to walk out')
 }
}else if(i===5){
 posAt(222.81,arborTop,70.461,PI,-.281,false,true);
 view=persp([cam.x,cam.y,cam.z],cam.yaw,cam.pitch,cam.fov*DEG,ww/hh);
 if(focusedItem()?.it?.extra!=='wetHat')throw Error('Missing valve');
 interact();$('#storyActions').children[0].click();
 if(conduitTime!==time)throw Error('No spray');
 conduitTime=time-7;
 cam.yaw=-PI*.523;cam.pitch=.164
}
