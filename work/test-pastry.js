function pickAnswer(text){
 let b=[...$('#storyActions').querySelectorAll('button')].find(b=>b.textContent.includes(text));if(!b)throw Error('Missing dialogue '+text);b.click()
}
if(i===0){
 visitSite(bySite('The Last Course'),true);render();interact();pickAnswer('Find the skull');guideTickNow(true);
 if(targetSite?.name!=='The Long Skull'||!activeRoute?.pts?.some(p=>onSculleryStep(p.x,p.z)))throw Error('No service route')
}
if(i===1){
 posAt(197.34,44.107,120.27,PI/2,.05,false,true);render();interact();pickAnswer('Press beeswax');pickAnswer('Return to the pastry table');guideTickNow(true);
 if(targetSite?.name!=='The Last Course'||!activeRoute?.pts?.some(p=>onSculleryStep(p.x,p.z)))throw Error('No pastry route')
}
if(i===2){
 visitSite(bySite('The Last Course'),true);render();interact();pickAnswer('turn the key');
 if(!pastry)throw Error('No sugarwork')
}
if(i>=2)for(let j=0;j<[0,0,171,146,185,405,2,2][i];j++){time+=1/60;supperSeconds(1/60)}
if(i===5){
 if(pastry)throw Error('Cake still hissing');
 let g=people.find(o=>o.name==='Gyles'&&o.role==='Gaoler');
 posAt(g.x+.63,g.y,g.z+1.422,-.417,.08,false,true);
 render();converse(g);pickAnswer('Give Gyles');pickAnswer('How long ago');
 if(cleanLife(currentLife(),true)?.unlocks?.sweet!==4)throw Error('Sugar lost');pickAnswer('Goodbye');
}
if(i===6){
 posAt(263.672,44.04,89.112,-2.112,-.438,false,true);render();interact();
 if(storyItem?.extra!=='pips')throw Error('No orchard');pickAnswer('Put the paper back')
}
if(i===7){
 visitSite(bySite('The Last Course'),true);render();interact();pickAnswer('Turn the key again');
 for(let j=0;j<186;j++){time+=1/60;supperSeconds(1/60)}
 if(!pastry||cleanLife(currentLife(),true)?.unlocks?.sweet!==4)throw Error('Lost pips')
}