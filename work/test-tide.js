// Supply through SCRIPT to work/proof.cjs. The first camera is the High Loft atlas site.
if(!i){
 time=0;
 let target=treasures.find(t=>t.extra==='glassert');
 view=persp([cam.x,cam.y,cam.z],cam.yaw,cam.pitch,cam.fov*DEG,ww/hh);
 if(focusedItem()?.it!==target)throw Error('The High Loft entry must see the crank');
 interact();
 if(mode!=='story'||!$('#storyActions').children[0])throw Error('Failed to inspect');
 $('#storyActions').children[0].click();
 if(mode!=='walk'||!glassSong||glassStart!==time)throw Error('Failed to crank');
 let data=cleanLife(JSON.parse(JSON.stringify(currentLife())),true);
 if(!data||!data.unlocks.glassTide||data.pos[1]!==flyRoof)throw Error('Tide save');
}
if(xtra==='stop'){
 view=persp([cam.x,cam.y,cam.z],cam.yaw,cam.pitch,cam.fov*DEG,ww/hh);
 interact();$('#storyActions').children[0].click();
 if(mode!=='walk'||glassStart>=0)throw Error('Shutter stop');
}
if(xtra==='quiet'){
 view=persp([cam.x,cam.y,cam.z],cam.yaw,cam.pitch,cam.fov*DEG,ww/hh);
 interact();$('#storyActions').children[1].click();
 if(mode!=='walk'||glassSong||glassStart!==time)throw Error('Quiet performance')
}