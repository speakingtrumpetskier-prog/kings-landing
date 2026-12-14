const keys=new Set(),heldTouch=new Set(),moves={x:0,y:0},prefs={cycle:false,weather:0,invert:false,sense:1,head:true,map:false,audio:true,music:true,auto:true,volume:.64,ambience:.8,foley:.75,scoreGain:.7,bearings:false};
let dragging=false,dragX=0,dragY=0,lockUsed=false,startEpoch=0,warpTime=-10,zoneAt=0,walked=0,frameAvg=0,baseSpeed=0,hintAt=0,streamAt=-1,lastStep=0,zone='',jumpQueued=false,toastAt=0,waitingLock=false;
let startChoice=0,activeRoute=null,targetSite=null,heldFocus=null,activeSeat=false,prevSize=0;
const bySite=name=>sites.find(s=>s.name===name);
function cityIndex(){
 const home=bySite('Fishmonger’s Square');
 home.important=1;
 site('Blackwater Quays',-15,213,180,'Cross the gangplank on the left to board the merchanter, or take a skiff from the end of the pier.','port',1.66,4);
 site('The Cinnamon Wind',-6.12,236.14,0,'Inspect the cargo under the foremast or speak to the captain.','port',1.88);
 site('Tourney Grounds',-230,205,88,'The stands beside the King’s Gate offer a clear view of the lists.','field',1.67);
 site('Great Sept of Baelor',-164,1.34,0,'Seven towers crown Visenya’s Hill. Cross the steps and light a candle at each altar.','seven',null,17).important=1;
 site('The Dragonpit',33,-102.9,0,'An open shell of masonry on Rhaenys’s Hill. Two iron grates lead down to the forty vaults.','ruin',null,12).important=1;
 site('The Red Keep',105.84,92,90,'Cross the bronze gate and take the stairs straight ahead to the Great Hall. The council meets on your left.','castle',null,10).important=1;
 site('The Great Hall',184.75,92,90,'The long carpet leads to the Iron Throne. Read the petition roll beside the doors.','keep',52.13,5);
 site('The Iron Throne',226.6,92,90,'Look up from the dais at the forged iron. The court gathers here in the afternoon.','keep',54.76,10);
 site('Small Council Chamber',140,65,0,'Read the council ledger on the long table.','keep',44.19,0);
 site('Maegor’s Holdfast',141,118.79,180,'A fortified residence within the castle. Look behind the shelves in the dining room.','keep',46.19);
 site('Tower of the Hand',183,64.31,0,'Find the model of the city in the library. Lean over the table and ask Merlon for his lens.','keep',52.17,1);
 site('The Godswood',215.3,64.6,0,'A quiet court beside the heart tree and a small pool.','keep',52.04,6);
 site('The Black Cells',169.18,120.29,90,'The entrance lies below the upper terrace, south of the great stair. Carry a lantern.','keep',44.13,1);
 site('The Royal Kitchens',217,123.7,180,'Trays of food wait for the long walk to the Great Hall.','keep',52.12);
 site('The River Walk',194,147.57,101,'Climb to the parapet to look out across the Blackwater.','keep',52.04,3);
 site('Sea Tower',246.68,98.09,127,'The highest of the seven drum towers. Climb up from the round chamber to see the whole city.','keep',105.05,-12);
 site('The Postern',261.14,85.59,-90,'The hidden door leads to the Black Cells. Take the long sea stair down to the skiff.','keep',land(261.14,84.51)+.07);
 site('The Long Pier',-15,244.27,180,'Take a skiff with E. Steer east past the fleet, then north around the cliffs to reach the sea stair.','port',1.66,-14);
 vaultSites();prepareWings();walkSites();lairSites();outsideSites();registerNorth();registerLofts();hillsideLabels();
 site('The Drowned Bell',86,-70.843,0,'A burnt rope led the city watch here. Turn both brass wheels, then wade under the bell to find its pull.','ruin',landingBase,1);
 site('The Sevenpenny Sea',83.117,-101.738,0,'An open book stands at the edge of the last pool, beside a hand-carved fleet. Ring the Drowned Bell to launch the little boat.','ruin',poolWalk,-25);
 site('The Lantern Cut',96,-36.118,0,'Look for a flight of steps on the east side of Pigrun Alley. The lit shaft dips under the street.','place',null,-15);
 skySites();needleSights();registerKitchen();confectionPoint();
 site('The Dyers’ Court',129.48,-112.02,31,'Follow the silk to the exchange. Take the stairs at the back of the shop and look out through the middle window.','market',null,29);
 {let s=site('The Moth Keeper',219.146,71.09,101.76,'Speak to Pella Cress beside the last pair of lilies. You can follow a scent or steer the moth yourself.','keep',arborTop,-4);s.lofty=s.rafters=true;loftStops.push(s)}
 sites[12].desc='The big loom is upstairs. Ellyn has left an embroidery frame by the middle window.';
 for(let s of sites)s.id=sites.indexOf(s);
 if(typeof setupStories==='function')setupStories()
}
function nearStable(x,z,y,limit=10,r=.29){
 for(let k=0;k<=limit*3;k++){
  let N=k===0?1:max(8,k*5);
  for(let j=0;j<N;j++){
   let a=j*TAU/N,X=x+cos(a)*k/3,Z=z+sin(a)*k/3,H=floorAt(X,Z,y+.05);
   if(X< -334.9||X>308.9||Z>272.9||Z< -333.9)continue;
   if(H<.18&&H!==lairDepth||abs(H-y)>1.41||obstructed(X,H,Z,r))continue;
   let ok=true;
   for(let b of [-1,1])if(abs(floorAt(X+r*b,Z,H)-H)>1.1||abs(floorAt(X,Z+r*b,H)-H)>1.1)ok=false;
   if(ok)return [X,H,Z]
  }
 }
 return null
}
function posAt(x,y,z,yaw=0,pitch=0,fly=false,quiet=false){
 if(paperWing)alightMyrian(true);
 if(needleFrame)needleFrame=null;
 if(stitch)endStitch();
 if(rally?.play)endVolley();
 if(dream)closeDream(true);
 if(mount)stepDown(true);
 sailing=null;pocket=null;glassWatch=null;
 if(activeSeat){endDialogueView();activeSeat=false}
 if(y==null)y=floorAt(x,z);
 if(!fly){
  let pt=nearStable(x,z,y,8);
  if(!pt){let s=bySite('Fishmonger’s Square');pt=[s.x,3,s.z];yaw=0}
  [x,y,z]=pt
 }
 Object.assign(player,{x,y,z,yaw,pitch,vy:0,walk:0,speed:0,flight:fly,ground:!fly});
 if(!fly)player.last=[x,y,z,yaw,pitch];
 cam.x=x;cam.y=y+1.659;cam.z=z;cam.yaw=yaw;cam.pitch=pitch;cam.fov=fly?68:69;
 warpTime=time;zone='';streamAt=-1;shadowTick=-1;activeRoute=null;guideTick=-100;
 if(!quiet){let b=$('#blink');if(b){b.classList.remove('flash');void b.offsetWidth;b.classList.add('flash')}}
}
function visitSite(s,silent=false){
 posAt(s.x,s.y,s.z,s.yaw,s.pitch,false,silent);
 // Leave a little space at the foot of each arrival. Walkers stay on their actual routes.
 for(let o of people){
  if(s.person===o.id||!o.route||dd(o.x,o.z,player.x,player.z)>3.2**2||abs(player.y-o.y)>1.2)continue;
  let t=o.t;
  for(let u of [4.6,-4.6,7.2,-7.2]){
   o.t=clamp(t+u,.31,o.route.len-.31);updateWalker(o,0,true);
   if(dd(o.x,o.z,player.x,player.z)>3.21**2)break
  }
 }
 if(s.name==='The Black Cells'||s.below)lantern=true;
 if(targetSite===s)targetSite=null
}
function switchFly(){
 if(paperWing)alightMyrian(true);
 if(needleFrame)needleFrame=null;
 if(stitch)endStitch();
 if(glassWatch){lowerGlass();return}
 if(pocket){leavePenny();return}
 if(dream){closeDream();return}
 if(mount)stepDown(true);
 if(sailing){let last=player.last;sailing=null;player.flight=true;player.last=last;player.y=6;notify('Raven view','F to land');return}
 if(activeSeat)leaveSeat();
 let p=player;
 if(!p.flight){
  p.last=carryHome(p)||[p.x,p.y,p.z,p.yaw,p.pitch];p.flight=true;p.vy=0;
  let indoors=wingAt(p.x,p.y,p.z)||underground(p.x,p.y,p.z)||roomAt(p.x,p.z)||p.x>178&&p.x<241&&p.z>74&&p.z<110||dd(p.x,p.z,-164,-31)<26**2;
  if(indoors)p.y=max(land(p.x,p.z)+41,p.y+37);
  else p.y+=1.45;
  notify('Raven view','Space to rise   ·   C to descend   ·   F to land')
 }else{
  let y=floorAt(p.x,p.z,p.y+.4);
  let pt=nearStable(p.x,p.z,y,11);
  if(pt)posAt(pt[0],pt[1],pt[2],p.yaw,clamp(p.pitch,-.31,.24));
  else{posAt(...p.last);notify('Returned to your last foothold','There was no clear ground below.')}
 }
}
function changeDay(){watchFraction=0;day=(day+1)%sunpresets.length;changeShift();shadowDay=-1;notify(sunpresets[day].name,'T   ·   Change time of day');if(ear)clipSound('cloth-2',.151,{pan:.276,rate:.73})}
function roomAt(x,z){return roomGrid.at(x,z).find(o=>inside(o,x,z,-.11))}
function roomName(x,y,z){
 if(y>43.9&&y<52.492&&onSculleryStep(x,z))return 'The Serving Stair';
 if(y>=43&&y<51.231&&x>199.921&&x<206.68&&z>125.62&&z<138)return 'The Cold Larder';
 if(byCarrier(x,y,z))return 'The Arbor';
 if(abs(x-188.5)<23.53&&abs(z-120.27)<17.58&&y>=43.7&&y<51.6)return 'The Black Cells';
 const highRoom=skyName(x,y,z);if(highRoom)return highRoom;
 if(inLair(x,y,z))return lairName(x,z);
 if(cisternInside(x,y,z))return z> -68?x>84?'The Lantern Cut':'Dry Stair':'The Drowned Bell';
 if(underground(x,y,z))return vaultName(x,z);
 const attic=loftHere(x,y,z);if(attic)return attic.name;
 const wing=wingAt(x,y,z);if(wing)return wingLevel(wing,x,y,z);
 const lodger=garretHere(x,y,z);if(lodger)return lodger.name;
 if(sailing)return 'Blackwater Bay';
 let patrol=outerWalkAt(x,y,z);if(patrol)return patrol.name;
 let courtPlace=northName(x,y,z);if(courtPlace)return courtPlace;
 if(isWallWalk({x,y,z}))return 'The City Wall';
 if(x>264&&z>80&&z<109)return 'The Sea Stair';
 const spiral=soleTower(x,z);
 if(spiral&&y>spiral.y+.24&&y<spiral.y+spiral.h-1){
  let j=round((y-spiral.y)/spiral.rise);
  if(j&&j<spiral.turns&&dd(x,z,spiral.x,spiral.z)<spiral.inner**2)return spiral.rooms[j-1];
  return towerDecks[spiral.index].name
 }
 if(player.flight&&y>land(x,z)+24)return 'King’s Landing';
 let landmark=landmarkName(x,y,z);if(landmark)return landmark;
 let o=roomAt(x,z);if(o&&y<o.y+o.ht+(o.terrace?1.4:0)){let i=houseLevel(o,y);return i?upperName(o,i):closeShopName(o)}
 for(let c of civic)if(inside(c,x,z))return c.name;
 for(let q of towerDecks)if(dd(q.x,q.z,x,z)<q.r*q.r&&y>=q.y-.2)return q.name;
 let vessel=nameShip(x,y,z);if(vessel)return vessel;
 if(x>200&&x<233&&z>120&&z<139&&y>50)return 'The Royal Kitchens';
 if(x< -172&&x> -245&&z>191&&z<214)return 'Tourney Grounds';
 return streetUnderfoot(x,y,z)||district(x,z,y)
}
function moveStep(p,dx,dz,dt){
 const x=p.x,z=p.z;
 let next=slide(x+dx,p.y,z+dz),X=next[0],Z=next[1];
 if(X< -335||X>309||Z>273||Z< -334)return;
 let to=floorAt(X,Z,p.y);
 if(to<.15&&to!==lairDepth||to>p.y+.53||p.ground&&to<p.y-.73){
  // A quay edge should slide rather than strand the player.
  let a=floorAt(X,z,p.y),b=floorAt(x,Z,p.y);
  if((a>.14||a===lairDepth)&&abs(a-p.y)<.46&&!obstructed(X,p.y,z))Z=z;
  else if((b>.14||b===lairDepth)&&abs(b-p.y)<.46&&!obstructed(x,p.y,Z))X=x;
  else{X=x;Z=z}
 }
 p.x=X;p.z=Z;
 let ground=floorAt(X,Z,p.y);
 if(p.ground){p.y=ground;p.vy=0}
 else{
  p.vy-=19.2*dt;p.y+=dt*p.vy;
  if(p.y<=ground){p.y=ground;p.ground=true;p.vy=0}
 }
 if(!Number.isFinite(p.y)||p.y<-.55&&!inLair(p.x,p.y,p.z)||p.y>147||obstructed(p.x,p.y,p.z,.12)){
  let a=nearStable(p.x,p.z,p.y,1.3,.3);
  if(a)[p.x,p.y,p.z]=a;else{p.x=x;p.z=z;p.y=floorAt(x,z,p.y)}
 }
}
function pressed(...k){return k.some(s=>keys.has(s)||heldTouch.has(s))}
function advance(dt){
 if(paperWing){moveSilk(dt);return}
 if(needleFrame){raiseLoom(dt);return}
 if(stitch){stitchUpdate(dt);return}
 if(rally?.play)return;
 if(glassWatch){advanceGlass(dt);return}
 rideArbor(dt);
 if(pocket){advancePenny(dt);return}
 if(dream){advanceDream(dt);return}
 if(sailing){advanceSkiff(dt);return}
 const p=player;
 if(activeSeat){
  if(pressed('KeyW','KeyS','KeyA','KeyD','Space'))leaveSeat();
  else return
 }
 if(pressed('ArrowLeft'))p.yaw-=dt*1.78;if(pressed('ArrowRight'))p.yaw+=dt*1.78;
 if(pressed('ArrowUp'))p.pitch+=dt*1.22;if(pressed('ArrowDown'))p.pitch-=dt*1.22;
 p.pitch=clamp(p.pitch,-1.48,1.46);
 let f=Number(pressed('KeyW'))-Number(pressed('KeyS'))+moves.y,
  r=Number(pressed('KeyD'))-Number(pressed('KeyA'))+moves.x,l=hypot(f,r);
 if(l>1){f/=l;r/=l}
 if(mount){canter(dt,f,r);return}
 let v=pressed('ShiftLeft','ShiftRight')?(p.flight?44:time<fullUntil?9.32:7.82):(p.flight?17:4.16);
 if(pressed('KeyX'))v*=.41;
 let speed=v*dt;
 let dx=(f*sin(p.yaw)+r*cos(p.yaw))*speed,dz=(r*sin(p.yaw)-f*cos(p.yaw))*speed;
 let D=0;
 if(p.flight){
  let lift=Number(pressed('Space'))-Number(pressed('KeyC','ControlLeft','ControlRight'));
  p.x=clamp(p.x+dx,-394,409);p.z=clamp(p.z+dz,-398,409);p.y=clamp(p.y+speed*lift*.86,.34,254);
  if(f) p.y=clamp(p.y+speed*f*sin(p.pitch)*.82,.34,254);
  D=abs(dx)+abs(dz)
 }else{
  if(jumpQueued&&p.ground&&!byCarrier(p.x,p.y,p.z,.73)){p.vy=4.63;p.ground=false}
  let wasAir=!p.ground,x=p.x,z=p.z,n=max(1,ceil(hypot(dx,dz)/.121),ceil(dt/.018));
  for(let j=0;j<n;j++)moveStep(p,dx/n,dz/n,dt/n);
  D=hypot(x-p.x,z-p.z);
  p.walk+=D;if(p.ground)walked+=D;
  if(p.ground&&(wasAir||p.walk-lastStep>1.77)){lastStep=p.walk;if(typeof foot==='function')foot(wasAir)}
  if(lastStep>p.walk)lastStep=p.walk;
  if(p.ground&&!obstructed(p.x,p.y,p.z,.337))p.last=carryHome(p)||[p.x,p.y,p.z,p.yaw,p.pitch]
 }
 jumpQueued=false;
 p.speed=mix(p.speed,min(1.36,D/(4.16*dt+.0001)),1-exp(-dt*13));
 let bob=(!p.flight&&p.ground&&prefs.head)?.029*p.speed*sin(p.walk*3.56):0;
 let eye=p.y+1.659+bob;
 cam.x=p.x;cam.z=p.z;
 cam.y=p.flight?eye:mix(cam.y,eye,1-exp(-dt*(p.ground?18:34)));
 cam.yaw=p.yaw;cam.pitch=p.pitch;cam.fov=mix(cam.fov,pressed('KeyZ')?37:(p.speed>1.15?72:68),1-exp(-dt*7))
}
function aim(dx,dy){
 if(mode!=='walk')return;
 if(rally?.play){if(rally.stage==='caught'&&abs(dx)>3)rally.choice=dx>0?1:0;return}
 if(paperWing){let q=paperWing;if(!q.auto){q.aim+=dx*.00268*prefs.sense;q.dive=clamp(q.dive-dy*.00243*prefs.sense*(prefs.invert?-1:1),-.96,.91)}return}
 if(stitch||needleFrame)return;
 if(glassWatch){skyDrag(dx,dy);return}
 if(sailing?.excursion&&abs(dx)+abs(dy)>2)sailing.excursion.aim=false;
 if(dream?.auto)dream.freeLook=true;
 if(pocket?.auto)pocket.own=true;
 player.yaw+=dx*.00235*prefs.sense;
 player.pitch=clamp(player.pitch-dy*.00225*prefs.sense*(prefs.invert?-1:1),-1.48,1.46);
 if(activeSeat){cam.yaw=player.yaw;cam.pitch=player.pitch}
}
function grabLook(){
 if(!canvas.requestPointerLock||document.pointerLockElement===canvas||matchMedia('(pointer:coarse)').matches)return;
 try{const req=canvas.requestPointerLock();if(req&&req.catch)req.catch(()=>{waitingLock=false})}catch(e){waitingLock=false}
}
function clearInputs(){keys.clear();heldTouch.clear();moves.x=moves.y=0;jumpQueued=dragging=false}
function setMode(next,grab=false){
 if(mode==='pause'&&next!=='pause'&&listeningPage)listenBook(false);
 if(quadrille&&next!=='measure'){releaseMeasure(quadrille);audioLevels()}
 if(paperWing&&next!=='walk'&&next!=='pause')alightMyrian(true);
 if(needleFrame&&next!=='walk'&&next!=='pause')needleFrame=null;
 if(stitch&&next!=='walk'&&next!=='pause')endStitch();
 if(rally?.play&&next!=='walk'&&next!=='pause')endVolley();
 if(mode==='story'&&next!=='story'){petting=null;placePilot()}
 if(mode==='harp'&&next!=='harp')leaveStrings();
 if(dialogueEye)endDialogueView();
 const returning=next==='walk';
 if(heldFocus){heldFocus.focus=false;heldFocus=null}
 clearInputs();mode=next;if(typeof audioLevels==='function')audioLevels();
 document.body.dataset.mode=mode;
 if(!returning&&document.pointerLockElement===canvas)document.exitPointerLock();
 if(returning){canvas.focus();if(grab)grabLook()}
}
function resetPlayer(){
 if(activeSeat)leaveSeat();
 if(player.last)posAt(...player.last);else visitSite(bySite('Fishmonger’s Square'));
 notify('Back on foot','')
}
function nearestSite(x,z){let d=1e9,ans=null;for(let s of sites){if(siteLayer(s)!==planeOf(x,player.y,z))continue;let k=dd(x,z,s.x,s.z);if(k<d){ans=s;d=k}}return ans}
function mapTarget(s){
 targetSite=s;activeRoute=null;guideTickNow(true);
 if(s)notify(s.name,activeRoute?'Follow the gold arrows. Press N for a street map.':'The gold marker on your compass points the way.')
}
function listen(){
 window.addEventListener('blur',()=>{clearInputs();if(document.hidden&&mode==='walk'&&!qa)openPause()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){clearInputs();if(mode==='walk'&&!qa)openPause()}});
 document.addEventListener('pointerlockchange',()=>{
  document.body.classList.toggle('locked',!!document.pointerLockElement);
  if(document.pointerLockElement)lockUsed=true;
  else if(mode==='walk'&&lockUsed){clearInputs();lockUsed=false;hintAt=time+4.1}
 });
 canvas.addEventListener('pointerdown',e=>{
  if(mode!=='walk'||e.pointerType==='touch')return;
  dragging=true;dragX=e.clientX;dragY=e.clientY;if(document.pointerLockElement!==canvas)grabLook();
  else if(e.button===0&&focused)interact()
 });
 addEventListener('pointerup',()=>{dragging=false});
 addEventListener('mousemove',e=>{
  if(document.pointerLockElement===canvas)aim(e.movementX,e.movementY);
  else if(dragging){aim(e.clientX-dragX,e.clientY-dragY);dragX=e.clientX;dragY=e.clientY}
 });
 addEventListener('keyup',e=>keys.delete(e.code));
 addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey&&!['ControlLeft','ControlRight'].includes(e.code))return;
  let k=e.code;if(e.repeat&&mode!=='walk')return;
  if(mode==='measure'){figureKey(e,k);return}
  if(mode==='inlay'){
   if(k==='Escape'||k==='KeyE'){e.preventDefault();closeCarving(false)}
   else if(k==='Space'||k==='Enter'){e.preventDefault();closeCarving(true)}
   return
  }
  if(mode==='plate'){lensKey(e);return}
  if(mode==='pause'&&listeningPage&&k==='Escape'){listenBook(false);$('#openMix').focus();return}
  if(e.target?.tagName==='INPUT'&&!['Escape','Tab'].includes(k))return;
  if(mode==='start'&&e.target?.tagName==='SELECT')return;
  if(mode==='folio'){if((k==='Space'||k==='Enter')&&e.target?.tagName==='BUTTON')return;if(k!=='Tab')e.preventDefault();pressKeys(k);return}
  if(mode==='start'&&e.target?.tagName==='BUTTON'&&(k==='Enter'||k==='Space'))return;
  if(['Tab','Space','ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Slash','KeyM'].includes(k))e.preventDefault();
  if(mode==='start'){
   if((k==='Enter'||k==='Space')&&!e.repeat)begin('city');
   if(k==='KeyI')openPress();
   if(k==='KeyR')begin('keep');if(k==='KeyF')begin('fly');return
  }
  if(mode==='journal'&&k==='KeyI'){openPress();return}
  if(mode==='vows'){e.preventDefault();if(['Space','Enter','Escape','KeyE'].includes(k))finishVows();return}
  if(mode==='raven'){e.preventDefault();if(['Space','Enter','Escape','KeyE'].includes(k))closeMail();return}
  if(mode==='harp'){e.preventDefault();harpKey(k);return}
  if(mode!=='walk'){
   if(k==='Escape'||k==='KeyM'&&mode==='atlas'||(k==='Tab'||k==='KeyJ')&&mode==='journal'||(k==='Slash'||k==='KeyP')&&mode==='pause')resumeGame();
   else if(mode==='story'&&/^Digit[1-7]/.test(k))$('#storyActions button:nth-child('+k.slice(-1)+')')?.click();
   else if(mode==='story'&&(k==='KeyE'||k==='Enter'))$('#storyActions button')?.click();
   return
  }
  if(e.repeat)return;
  keys.add(k);
  if(wingInput(k))return;
  if(sidePlay(k))return;
  if(glassWatch&&glassKey(k))return;
  if(sailing&&k==='KeyQ'){outingKey();return}
  if(pocket&&k==='KeyV'){steerPenny();return}
  if(pocket&&(k==='KeyG'||k==='KeyY'))return;
  if(k==='KeyM')openAtlas();
  else if(k==='KeyI')openPress(true);
  else if(k==='Tab'||k==='KeyJ')openJournal();
  else if(k==='Escape'||k==='Slash'||k==='KeyP')openPause();
  else if(k==='KeyF')switchFly();
  else if(k==='KeyK')openLens();
  else if(k==='KeyL'){lantern=!lantern;notify(lantern?'Lantern lit':'Lantern out','')}
  else if(k==='KeyO')nextWeather();
  else if(k==='KeyT')changeDay();
  else if(k==='KeyN')prefs.map=!prefs.map;
  else if(k==='KeyH')showHud=!showHud;
  else if(k==='KeyE')interact();
  else if(k==='KeyV'&&dream){if(dream.auto)steerDream();else{rideDream();notify('Guided flight','Use the mouse to look around   ·   WASD to steer')}}
  else if(k==='KeyV'&&sailing)chartCourse();
  else if(k==='KeyB')toggleSound();
  else if(k==='KeyU')callAcross();
  else if(k==='KeyR')resetPlayer();
  else if(k==='Space')jumpQueued=true;
  else if(k==='KeyG')whistle();
  else if(k==='KeyY'){if(herding&&!player.flight)whistleForWool();else fetchCat()}
  else if(k==='KeyQ'&&dream){dream.close=!dream.close;if(dream.auto){dream.freeLook=false;player.yaw=dream.yaw}}
  else if(k==='KeyQ')grabLook()
 });
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 canvas.addEventListener('touchstart',e=>{
  if(mode!=='walk')return;e.preventDefault();
  for(let t of e.changedTouches)if(t.clientX>innerWidth*.36){dragX=t.clientX;dragY=t.clientY;dragging=t.identifier+1}
 },{passive:false});
 canvas.addEventListener('touchmove',e=>{
  if(mode!=='walk')return;e.preventDefault();
  for(let t of e.changedTouches)if(t.identifier+1===dragging){aim((t.clientX-dragX)*2.1,(t.clientY-dragY)*2);dragX=t.clientX;dragY=t.clientY}
 },{passive:false})
}
