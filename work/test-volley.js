if(i===0){
 let o=morningTrade[3].seller;
 converse(o);$('#storyActions button').click();$('#storyActions button').click();
 if(!rally?.play)throw Error('Missing invitation');
}
for(let j=0;j<+id;j++){
 let g=rally;
 if(!g)throw Error('No active round '+i);
 if(g.stage==='pitch'&&g.to===2&&inTime(g)&&!g.armed)interact();
 if(g.stage==='caught'&&g.since>.79){sidePlay(g.rallies%2===1?'KeyD':'KeyA');sidePlay('KeyE')}
 if(g.stage==='lost')throw Error('Missed');
 let dt=1/48;advance(dt);time+=dt;tickPeople(dt);updateHUD();
}
if(i===qlist.length-1&&qlist.length>6){
 if(!unlocks.tails||!cleanLife(currentLife(),true).unlocks.tails)throw Error('Win did not survive backup '+rally?.rallies+' '+rally?.stage);
}