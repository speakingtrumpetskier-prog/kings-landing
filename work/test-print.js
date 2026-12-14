initHUD();setMode('start');
let closed=false;
function waitClock(){if(closed)return;let a=new Uint8Array(262144);for(let i=0;i<12;i++)a.fill(i);setTimeout(waitClock,5)}
function check(ok,s){if(!ok)throw Error(s)}
waitClock();
try{
 let tier=$('#openingTier');
 for(let i of [3,0,2,1]){
  tier.selectedIndex=i;tier.onchange();
  check(i===quality&&!gl.getError(),'quality '+i)
 }
 say('All four settings.');
 $('#printFromHome').click();
 check(mode==='folio'&&pressView.book===0,'opening');
 pressKeys('ArrowDown');check(pressView.book===1,'right book');pressKeys('ArrowUp');
 pressJourney(pressMap.get(7),true);
 let prev;
 for(let [i,row] of pressTours.entries()){
  const report=[row.name];
  for(let [j,[id]] of row.stops.entries()){
   let mark=pressMap.get(id);
   if(!j&&i){
    openPress(false,i);pressJourney(mark,true)
   }
   check(mode==='walk'&&nearImpression(mark)&&printActive()===mark,'walk '+id);
   streamRooms(cam.x,cam.y,cam.z);render();updateHUD(true);check(!$('#pressTip').hidden,'guide');
   $('#pressTip').click();
   check(pressView.raw&&pressView.slot===j&&pressView.book===i,'first proof '+id);
   if(!i&&!j){
    leavePrints();check(!unlocks.prints?.[id],'return to view');
    openPress(true)
   }
   pressKeys('Enter');
   check(pressView?.progress?.prints?.[id],'saved '+id);
   report.push(pressView.progress.prints[id].length);
   let life=cleanLife(JSON.parse(JSON.stringify(currentLife())),true);
   check(!!life?.unlocks?.prints[id]&&life.unlocks.prints[id]===unlocks.prints[id],'persistence '+id);
   if(j<3){
    let next=row.stops[j+1][0];
    let travel=$('#collate .pullText');
    check(travel?.textContent==='Travel to next stop','next option');
    travel.click();
    check(printActive()?.id===next,'option '+next)
   }else{
    check(pressView.complete&&editionCount(row,unlocks)===4&&!printActive(),'fourth '+id);
    let {page,file}=await sheetPrint(i,undefined,null,life.unlocks);
    check(page.width===3456&&page.height===2550,'size');
    report.push(file);
    if(!i){
     let individual=await sheetPrint(i,id,null,life.unlocks);
     check(individual.page.width===2176&&individual.page.height===1536,'single')
    }
    leavePrints()
   }
  }
  say(report)
 }
 let snapshot=JSON.stringify(currentLife());
 let restoredCopy=cleanLife(JSON.parse(snapshot),true);
 check(Object.keys(restoredCopy.unlocks.prints).length===20&&snapshot.length<1800000,'all prints');
 say('All five sheets, one loose leaf, 20 images in '+snapshot.length+' characters');
 let old=currentLife();old.unlocks={};let legacy=cleanLife(old,true);
 check(legacy.unlocks.impression===-1&&Object.keys(legacy.unlocks.prints).length===0,'older version');
 check(!gl.getError(),'graphics');
 say('Full album passed.')
}finally{closed=true}