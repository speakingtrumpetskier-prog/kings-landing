function pickAnswer(text){
 let b=[...$('#storyActions').querySelectorAll('button')].find(b=>b.textContent.includes(text));if(!b)throw Error('Missing dialogue '+text);b.click()
}
if(i===0){
 posAt(-78.025,13,81.312,-.821,-.04,false,true);
 render();interact();
 if(heldFocus!==jeyneSedge)throw Error('focus '+heldFocus?.id+' '+(focusedItem()?.label));
 pickAnswer('the nose right');pickAnswer('Mark the scaffold');guideTickNow(true);
 if(!targetSite||targetSite.name!=='The Open Palm'||!activeRoute?.pts?.length)throw Error('Missing climb path')
}
if(i===1){
 visitSite(bySite('The Open Palm'),true);interact();for(let j=0;j<191;j++){advance(1/60);time+=1/60}
 if(!stitch)throw Error('No starling')
}
if(i===2){
 interact();
 for(let j=0;j<347;j++){advance(1/60);time+=1/60}
 if(!unlocks.thread)throw Error('Missing thread')
}
if(i===3){
 for(let j=0;j<506;j++){advance(1/60);time+=1/60}
 if(stitch)throw Error('No exit');
 posAt(-78.025,13,81.312,-.821,-.04,false,true);
 render();interact();pickAnswer('friend took');pickAnswer('did they pay');
 if(!cleanLife(currentLife(),true)?.unlocks?.endKnot)throw Error('Lost starling');
 for(let j=0;j<35;j++){tickPeople(.04);time+=.04}
}