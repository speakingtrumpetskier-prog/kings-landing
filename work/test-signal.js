if(i===0){
 posAt(261.147,yearHeights[72],54.071,PI,-.1,false,true);
 view=persp([cam.x,cam.y,cam.z],cam.yaw,cam.pitch,cam.fov*DEG,ww/hh);
 if(focusedItem()?.it!==grinder)throw Error('Una '+JSON.stringify(focusedItem()));
 interact();
 if(mode!=='story')throw Error('No daughter');
 resumeGame();unlocks.whiteFluke=true;
 converse(seaFather);$('#storyActions').children[0].click();
 if(!unlocks.seaLetters)throw Error('No scarf');
 resumeGame();
 let round=cleanLife(JSON.parse(JSON.stringify(currentLife())),true);
 unlocks.whiteFluke=false;unlocks.seaLetters=0;
 Object.assign(unlocks,round.unlocks);
 if(!unlocks.whiteFluke||unlocks.seaLetters!==2)throw Error('Report lost');
}else if(i===4){
 converse(grinder);if(!$('#speech').textContent.includes('impossible to surprise'))throw Error('Missing changed line');
 resumeGame()
}