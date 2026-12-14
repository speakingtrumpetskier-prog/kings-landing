const debugViews={
 city:[-70,114,300,18,-26,60],sky:[-52,66,213,57,-12,55],street:[-15,4.75,158,0,5,69],home:[0,0,0,0,0,68],
 keep:[77,50,91,90,13,70],hall:[181,53.7,92,90,8,65],gate:[115,45.68,92,90,10,70],sept:[-164,35.76,0,0,23,72],pit:[33,30.74,-102,0,13,70]
};
function testView(q){
 let [id,d,extra]=q.split(';'),v=debugViews[id]||id.split(',').map(Number);
 if(v.length<5)v=debugViews.street;
 if(id==='home'){
  let o=homes.find(h=>h.z>121&&h.z<155&&h.x> -32&&h.x< -10)||homes[0];
  v=[o.fX+sin(o.a)*4,o.y+1.66,o.fZ+cos(o.a)*4,-o.a/DEG,2,67]
 }
 if(v[1]===0)v[1]=floorAt(v[0],v[2])+1.69;
 day=Number(d)||0;if(extra==='rain'||extra==='fog')setWeather(extra==='rain'?2:1,true);mode='walk';time=2.17;
 Object.assign(cam,{x:v[0],y:v[1],z:v[2],yaw:v[3]*DEG,pitch:v[4]*DEG,fov:v[5]||67});
 Object.assign(player,{x:cam.x,y:cam.y-1.69,z:cam.z,yaw:cam.yaw,pitch:cam.pitch});streamRooms(cam.x,cam.y,cam.z);
 render();
 if(extra!=='clean'){
  let div=document.createElement('div');div.style='position:fixed;bottom:1px;left:2px;background:#171a1ac9;color:#fff;font:13px monospace;padding:4px';
  div.textContent=homes.length+' homes • '+blocks.length+' colliders • '+round(scene.reduce((n,m)=>n+m.t,0)/3000)+'k tris • '+round(triangles/1000)+'k in '+draws+' draws • err '+gl.getError();
  ui.appendChild(div)
 }
}
async function main(){
 loading(4,'Grinding ochre and lime');await setupRenderer();
 loading(18,'Surveying the three hills');await pauseFrame();layout();planHouses();zoningMap();terrain();
 loading(29,'Laying cobbles');await pauseFrame();
 if(typeof buildCastle==='function')buildCastle();
 if(typeof buildMonuments==='function')buildMonuments();
 if(typeof buildHarbour==='function')buildHarbour();
 if(typeof buildCity==='function')buildCity();
 finishScene();
 for(let j=0;j<homes.length;j++){
  let o=homes[j];fixed(o.seed,()=>homeBody(o));
  if(j%235===234){
   finishScene();loading(36+floor(55*j/homes.length),'Opening the shutters');await pauseFrame()
  }
 }
 finishScene();
 populate();cityIndex();buildOccluders();gatherLamps();
 loading(99,'Setting out the stalls');await pauseFrame();
 $('#load').style.display='none';
 if(!qa)enterApp();
 else if(qa.startsWith('ui')){
  let [kind,part,idx,dayId,f]=qa.split(';');
  initHUD();setMode('start');day=Number(dayId)||0;menuView(Number(f)||0);
  if(part&&part!=='start'){
   begin('city',true);
   if(idx&&idx.includes(',')){let [x,y,z,yaw,pitch]=idx.split(',').map(Number);posAt(x,y||null,z,yaw*DEG,pitch*DEG,false,true)}
   else if(idx&&sites[+idx])visitSite(sites[+idx],true);
   if(f){for(let j=0;j<Number(f)*12;j++)tickPeople(1/12);time+=Number(f)}
   streamRooms(cam.x,cam.y,cam.z)
  }
  render();
  if(mode==='walk'){
   updateHUD(true);$('#blink').className='';$('#blink').style.animation='none';
   if(part==='tails'){
    startVolley(true,0,true);
    for(let j=0;j<Number(qa.split(';')[5]||113);j++){
     time+=1/48;tickPeople(1/48);
     if(j===121)putInPlay(rally)
    }
    hintAt=-1;zoneAt=-1;render();updateHUD(true)
   }
   if(part==='dream'||part==='glider'){
    unlocks.songs=15;rideDream();dream.close=part==='glider';
    let count=Number(qa.split(';')[5]||0)*30;
    for(let j=0;j<count;j++)advanceDream(1/30);
    if(qa.split(';')[6]){
     let [x,y,z,yaw,pitch,fov]=qa.split(';')[6].split(',').map(Number);
     Object.assign(cam,{x:player.x+x,y:player.y+y,z:player.z+z,yaw:yaw*DEG,pitch:pitch*DEG,fov})
    }
    $('#blink').style.animation='none';updateHUD(true);render()
   }
   if(part==='music'){inspectItem(treasures.find(o=>o.extra==='echo1'));render()}
   if(part==='nest'){Object.assign(unlocks,{wedding:true,caseClosed:true,air:[[0,1]],shade:2,silk:Number(qa.split(';')[5]||0),decrees:[0],shrine:true,sent:true,dream:true,hoisted:true,fed:1,wish:2,cats:[0]});render()}
   if(part==='pool'){feedTime=time-3.627;render()}
   if(part==='parade'){
    paradePos=Number(qa.split(';')[5]||34);unlocks.fish=Number(qa.split(';')[6]||0);
    if(qa.split(';')[7])riseStart=paradeTime-Number(qa.split(';')[7]);
    tickParade(0);render()
   }
   if(part==='wedding'){unlocks.border=Number(qa.split(';')[6]||0);beginVows();showVows(Number(qa.split(';')[5]||0));render()}
   if(part==='flight'){followMail();showBirdFlight(Number(qa.split(';')[5]||0));render()}
   if(part==='photo'){openLens();lens.blur=.69;cam.fov=55;syncLens();meterFocus(.5,.48);render()}
   if(part==='boats'){unlocks.knots=2;placePilot();render()}
   if(part==='cats'){let o=mousers[0];posAt(o.x+.84,o.y,o.z+1.186,-.33,-.46,false,true);catGreeting(o);render()}
   if(part==='joust'){for(let o of steeds)if(o.race)exercise(o);render()}
   if(part==='harp'){approachStrings();playString(4);render()}
   if(part==='pennant'){for(let i=0;i<10;i++)found.add('bolt'+i);render()}
   if(part==='rain'||part==='fog'){setWeather(part==='rain'?2:1,true);render()}
   if(part==='ride'){if(idx==='20')startRun();else whistle();advance(.05);render();updateHUD(true)}
   if(part==='vault')openAtlas('vault',sites[+idx]);if(part==='wheel'){inspectItem(treasures.find(o=>o.extra==='mosaic'));render()}
   if(part==='search'){openAtlas();$('#gazette').value=qa.split(';')[5]||'baker';$('#gazette').oninput();if(matches.length)chooseEntry(matches[0].site)}
   if(part==='map')openAtlas();if(part==='keep')openAtlas('keep');
   if(part==='path'||part==='ink'){mapTarget(sites[+(qa.split(';')[5]||25)]);prefs.map=true;updateHUD(true);render();if(part==='ink')openAtlas()}
   if(part==='folio')openPress(false,Number(qa.split(';')[5]||0));
   if(part==='firstCut'){followPress(pressMap.get(+idx),true);openPress(true)}
   if(part==='walkGuide'){followPress(pressMap.get(+idx),true);updateHUD(true)}
   if(part==='journal')openJournal();if(part==='pause'){if(qa.split(';')[5]==='ultra'){quality=3;render()}openPause()}
   if(part==='talk'){converse(people.find(o=>o.name===(qa.split(';')[5]||'Lysa')));render()}
   if(part==='skiff'){
    startSailing(wharves[5]);
    if(+f)Object.assign(sailing,{x:308,z:84.51,a:-PI/2});
    player.yaw=sailing.a;player.pitch=+f?.176:-.29;advanceSkiff(.016);render();updateHUD(true)
   }
   if(part==='court'){
    activeSeat=true;seatedOrigin=[226.6,54.74,92,PI/2,0];Object.assign(cam,seatedView);
    hearing();if(f>0)for(let i=0;i<Number(f);i++)$('#storyActions button')?.click();render()
   }
  }
 }else testView(qa)
}
main();
