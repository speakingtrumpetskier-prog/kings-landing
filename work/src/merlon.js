// A cut on identical camera bearings. Coordinates in the table view are
// divided by 200 about its origin. The real and carved streets line up.
const corkViews=[
 ['The Red Keep',23,[112,167,118,70,-56,27],[92,79,188,50,-12,60]],
 ['The Great Sept',21,[-128,154,37,-25,-54,27],[-105,71,48,-37,-17,59]],
 ['Fishmonger’s Square',7,[-8,121,104,-174,-64,26],[-32,49,136,158,-24,61]],
 ['The Dragonpit',22,[18,161,-72,14,-64,27],[88,76,-71,-43,-22,58]],
 ['The Sailmaker',94,[-40,136,42,-141,-63,27],[-43,45,51,-137,-23,53]]
];
const scaleCut=5.724,chartEnd=9.981;
let departure=null;
function corkPosition(index,t,source=null,carved=t<scaleCut){
 const initial=[0,553,396,0,-54.45,44.8];
 const [,,a,b]=corkViews[index];
 const shot=(v,w,u,k=0)=>{
  let c=v.map((x,i)=>i===3?x+angular((w[i]-x)*DEG)*u/DEG:mix(x,w[i],u));
  c[1]+=sin(u*PI)*k;return c
 };
 let q=t<=scaleCut?shot(initial,a,smooth(2.436,scaleCut,t),-12.09):shot(a,b,smooth(scaleCut,chartEnd,t),5.86);
 let [x,y,z,yaw,pitch,fov]=q;
 if(carved){
  x=atlasOrigin[0]+x*atlasRatio;y=atlasOrigin[1]+y*atlasRatio;z=atlasOrigin[2]+z*atlasRatio
 }
 if(source&&t<2.193){
  let r=smooth(0,2.193,t);
  let path=shot([source.x,source.y,source.z,source.yaw/DEG,source.pitch/DEG,source.fov],[x,y,z,yaw,pitch,fov],r,.418);
  [x,y,z,yaw,pitch,fov]=path
 }
 return {x,y,z,yaw:yaw*DEG,pitch:pitch*DEG,fov}
}
function flyOverCork(i){
 let from={...cam};
 setMode('inlay');
 departure={from,i,t:0,stage:-1};
 $('#cancelInlay').onclick=()=>closeCarving(false);
 $('#arriveInlay').onclick=()=>closeCarving(true);
 $('#inlayPlace').textContent=corkViews[i][0];
 $('#inlayPlace').style.opacity=0;
 if(ac){
  let k=[53,57,62,65,69][i];pluck(k,ac.currentTime,.108,1.1,soundSpace)
 }
}
function showCarving(t,quiet=false){
 let e=departure;if(!e)return;
 let next=corkPosition(e.i,t,e.from);
 Object.assign(cam,next);
 if(quiet)return;
 let stage=t<scaleCut?0:1;
 if(stage!==e.stage){
  if(stage===1){
   if(ac){burst(ac.currentTime,224,1.51,.157);for(let [j,n] of [50,62,69,72].entries())pluck(n,ac.currentTime+j*.034,.088,1.633,soundSpace)}
   projectionRoll=null;shadowTick=-30;
  }
  e.stage=stage
 }
 $('#inlayPlace').style.opacity=String(smooth(scaleCut+.57,scaleCut+1.46,t)*(1-smooth(chartEnd-.987,chartEnd,t)))
}
function carvingFrame(dt){
 if(!departure)return;
 time+=dt;tickPeople(dt);
 let e=departure;e.t+=dt;
 if(e.t>=chartEnd){closeCarving(true);return}
 showCarving(e.t);
 render()
}
function closeCarving(arrive=true,quiet=false){
 let e=departure;if(!e)return;
 departure=null;
 if(arrive){
  let p=corkPosition(e.i,chartEnd),s=sites[corkViews[e.i][1]];
  posAt(p.x,p.y-1.659,p.z,p.yaw,p.pitch,true,true);
  player.last=[s.x,targetFloor(s),s.z,s.yaw,s.pitch];
  cam.fov=p.fov;
  targetSite=activeRoute=lookAhead=null;
  unlocks.carvings=(unlocks.carvings||0)|(1<<e.i);
  record('What Merlon saw','There are two hundred paces in one of his. If I stand at the map and look at the rooftops I can feel a draught on my cheeks.','Tower of the Hand')
 }else Object.assign(cam,e.from);
 if(quiet)return;
 resumeGame();shadowTick=-31;render();
 if(arrive)notify(corkViews[e.i][0],'F to land   ·   R to step down at the landmark')
}
function handleCork(t){
 let lines=corkViews.map(([label],i)=>[label,()=>flyOverCork(i)]);
 lines.push(['Step away',resumeGame]);
 storyPanel('Tower of the Hand',t.title,t.text+'\n\nMerlon hands you a lens. “Close one eye. Where would you like to go?”',lines)
}
function carvingMarkup(){
 return '<section class="layer" id="inlay"><div id="inlayPlace"></div><div><button id="cancelInlay">Back to the table   ·   Esc</button><button id="arriveInlay">Skip ahead   ·   Space</button></div></section>'
}
