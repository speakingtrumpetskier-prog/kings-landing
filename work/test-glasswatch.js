if(i===0){
 posAt(267.263,yearHeights[72],yearWalk.z,PI/2,-.008,false,true);
 view=persp([cam.x,cam.y,cam.z],cam.yaw,cam.pitch,cam.fov*DEG,ww/hh);
 if(focusedItem()?.it?.extra!=='watchSea')throw Error('Glass missing '+JSON.stringify(focusedItem()));
 interact();if(mode!=='story'||$('#storyActions').children.length!==4)throw Error('No glass panel');
 $('#storyActions').children[0].click();
 if(!glassWatch?.tracing||mode!=='walk')throw Error('No glass');
}else if(i<4){
 let t=[0,3.791,11.206,14.916][i];
 let n=round((t+trackEpoch-time)*60),dt=(t+trackEpoch-time)/n;
 for(let j=0;j<n;j++){time+=dt;advanceGlass(dt)}
 if(i===3&&!unlocks.whiteFluke)throw Error('No journal entry');
}else{
 if(i===4){
  skyDrag(7,3);
  if(glassWatch.tracing)throw Error('Clamp stuck');
  glassKey('KeyV');glassKey('KeyZ');
  if(!glassWatch.zoom||!glassWatch.tracing)throw Error('No zoom');
  interact();
  if(glassWatch)throw Error('Still in the glass');
  view=persp([cam.x,cam.y,cam.z],cam.yaw,cam.pitch,cam.fov*DEG,ww/hh);
  interact();$('#storyActions').children[2].click();
  if(!sailing?.excursion||mode!=='walk')throw Error('No boat');
 }
 let t=[0,0,0,0,3.317,11.092,12.586,14.903,20.91,35.19][i];
 let n=round((t+trackEpoch-time)*60),dt=(t+trackEpoch-time)/n;
 for(let j=0;j<n;j++){time+=dt;advanceSkiff(dt)}
 if(i===9){
  if(!sailUse()||sailing.excursion)throw Error('No pier '+JSON.stringify(sailing));
  landSkiff(sailUse().it);
  if(sailing||player.x<290)throw Error('Landing failed')
 }
}