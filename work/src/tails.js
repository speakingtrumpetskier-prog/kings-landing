// Tails Up. A scrap of old sail, felt and a blue and yellow strip from each
// awning. The two fish sellers throw from under the edges of the canopies.
// A spectator can take the third spot at the gate end of the market.
let rally=null,nextVolley=7.223;
const handCourt=[-15.85,3,168.31],blueRag=0x166f8b,lemonRag=0xf4ae23;
const callingTeam=()=>[morningTrade[3].seller,morningTrade[6].seller];
function gameKnot(){
 let dye=[0xc03622,0xf5c36a,0x28859c,0xffdda1];
 for(let i=0;i<8;i++){
  function cover(u,v){
   let a=(u+i)*TAU/8,b=v*PI-PI*.5,r=.143+.0084*sin(u*PI),c=cos(b);
   return [r*sin(a)*c,r*sin(b),r*cos(a)*c]
  }
  patchGrid(5,14,(a,b)=>[cover(a,b),dye[i%4],TWILL,a*1.7,b*2,.87+.11*sin(a*PI)]);
  for(let j=1;j<14;j++)rod(cover(.929,(j-.07)/14),cover(1.071,(j+.041)/14),.0027,0xffe8b4,5)
 }
 for(let h of [-1,1])ball(0,h*.139,0,.039,.014,.039,0x743c26,8,4)
}
function playStone(){
 const [x,y,z]=handCourt;
 tile(x,z);
 at(x,y+.007,z,.07,()=>{
  for(let j=0;j<28;j++){
   let a=j*TAU/28,b=(j+1)*TAU/28;
   let p=(a,r)=>[sin(a)*r,.005,cos(a)*r];
   quad(p(a,.629),p(b,.629),p(b,.517),p(a,.517),j%2?0xe4b979:0x345d68,FLAGS);
   tri(p(a,.504),p(b,.504),p((a+b)*.5,j%2?.461:.354),j%2?0xe1bb72:0x854630)
  }
  for(let s of [-1,1]){
   let a=s*.339;carpet(.121*s,.016,0,.148,.298,0xdac3a3,FLAGS);
   for(let j=0;j<5;j++)drum(s*(.067+j*.03),.016,-.194+.003*j*j,.018,.005,6,cream)
  }
 })
}
function teamHand(o,t=.5){
 let S=o.look.size;
 // Forearms come forward over the counter. A shallow flight clears the lintel.
 return counterPoint(o.counter,o.counter.id===3?.105:-.252,S*1.226-.012+.09*sin(t*PI),.45+.181*t)
}
function playerHand(){return [handCourt[0]-.094,4.418,handCourt[2]-.642]}
function ballEnd(g,i){
 return i===2?playerHand():teamHand(g.team[i],1)
}
function throwTime(i,j){
 // Both stalls have an overhang. Leave margin at the posts at either end.
 return i===2||j===2?(i===0||j===0?.977:1.115):1.225
}
function ballArc(p,q,progress,period){
 let u=progress;return [mix(p[0],q[0],u),mix(p[1],q[1],u)+4.905*u*(1-u)*period*period,mix(p[2],q[2],u)]
}
function startVolley(play=true,side=0,quiet=false){
 if(rally)endVolley();
 if(play){
  dropInvitation();if(dialogueEye)endDialogueView();posAt(...handCourt,-.196,.071,false,true);
  if(!quiet)resumeGame()
 }
 const team=callingTeam();
 let g=rally={team,play,from:side,to:play?2:1-side,choice:1-side,since:0,stage:'set',rallies:0,flights:0,fumble:0,armed:false,grip:0,quiet,yaw:-.196,pitch:.071};
 for(let o of team){o.fielding=true;o.castLeft=o.counter.id===6;o.aimHand=null;o.talking=false;o.a=o.base}
 g.p=teamHand(team[side],0);
 g.ribbons=Array.from({length:2},(_,j)=>Array.from({length:20},(_,i)=>{
  let p=plus(g.p,[.019*j,-i*.069,0]);
  return {p,old:p.slice()}
 }));
 if(play&&!quiet){
  spokenLine(team[side],side===0?'Watch the tails. On the way down!':'Here it comes!',22,2.1,true);
  hintAt=-1;toastAt=-1
 }
 return g
}
function endVolley(){
 if(!rally)return;
 let g=rally;rally=null;
 for(let o of g.team){
  o.fielding=false;o.castLeft=false;o.talking=false;o.lean=0;o.aimHand=null;o.pleasant=0;o.eyes=null
 }
 nextVolley=marketElapsed+(day===1?13.14:34.29)+hash(g.flights,countSales)*18;
 if(g.play){
  player.yaw=cam.yaw;player.pitch=clamp(cam.pitch,-.33,.243);cam.fov=68;
  const mark=$('#tails');if(mark?.style)mark.style.display='none';$('#interaction')?.classList?.remove('catchNow')
 }
}
function flightSound(g,hit){
 if(!ac||g.quiet)return;
 let d=dd(g.p[0],g.p[2],cam.x,cam.z);
 let k=g.play?.89:clamp(1-sqrt(d)/17)*.56;
 if(k<.013)return;
 let t=ac.currentTime;
 burst(t,hit?673:1572,hit?.118:.292,k*(hit?.177:.047),.76);
 if(hit)tone(147,t,.159,.115*k,'triangle',51,.004)
}
function pitchBall(g,i,j){
 g.start=ballEnd(g,i);g.goal=ballEnd(g,j);
 g.from=i;g.to=j;g.period=throwTime(i,j);
 g.stage='pitch';g.since=0;g.armed=false;g.flights++;
 flightSound(g,false)
}
function crossingTime(g){return g.period-g.since}
function reachWindow(g){return [.397,.339,.289][min(2,g.rallies)]}
function inTime(g){let u=crossingTime(g);return u<=reachWindow(g)&&u>=-.172}
function putInPlay(g){
 if(!g)return;
 if(g.stage==='set'){
  if(g.to===2)g.nervous=.482;
  return
 }
 if(g.stage==='pitch'&&g.to===2){
  if(inTime(g)){g.armed=true;g.nervous=0;if(g.since>=g.period)secureBall(g)}
  else g.nervous=.352
 }else if(g.stage==='caught'){
  g.stage='heave';g.since=0
 }else if(g.stage==='lost'){
  startVolley(true,g.from,g.quiet)
 }else if(g.stage==='fine')endVolley()
}
function secureBall(g){
 if(g.stage!=='pitch')return;
 g.stage='caught';g.since=0;g.choice=1-g.from;g.rallies++;g.p=playerHand();
 flightSound(g,true);
 if(!g.quiet&&ac)pluck(55+[0,4,7][g.rallies-1],ac.currentTime,.102,.99,soundSpace)
}
function sidePlay(key){
 if(!rally?.play)return false;
 let g=rally;
 if(key==='KeyA'||key==='ArrowLeft'){g.choice=0;return true}
 if(key==='KeyD'||key==='ArrowRight'){g.choice=1;return true}
 if(key==='KeyE'){putInPlay(g);return true}
 if(['KeyS','ArrowDown','KeyW','Space'].includes(key)){endVolley();return true}
 if(['Escape','Slash','KeyP','Tab','KeyK','KeyM','KeyG','KeyY','KeyF','KeyR'].includes(key))endVolley();
 return false
}
function markWin(g){
 g.stage='fine';g.since=0;
 let fresh=!unlocks.tails;
 unlocks.tails=g.choice+1;
 if(fresh){
  unlocks.purse=cash()+3;
  record('Tails Up','A scrap of sail and a handful of wool. Tym made the first ball while the fish ran late. Myles still keeps it under his counter. We kept the new one off the cobbles for three returns. My last pass went to '+g.team[g.choice].name+'. They tied our colours to the market posts.','Fishmonger’s Square')
 }
 if(!g.quiet){
  notify(fresh?'Three saves   ·   3 coppers':'Three saves',g.team[g.choice].name+' gets the last catch');
  remember();
  if(ac)for(let j=0;j<7;j++){
   let t=ac.currentTime+.099*j;
   burst(t,900+90*j,.137,.109);
   if(j%2===0)pluck([55,60,64,67][j/2],t,.084,1.13,soundSpace)
  }
 }
}
function ballLand(g){
 if(g.stage!=='pitch')return;
 if(g.to===2){
  if(g.armed){secureBall(g);return}
  if(g.since<g.period+.174)return;
  g.stage='lost';g.since=0;g.p=plus(playerHand(),[0,-.75,-.107]);
  g.fumble=0;g.bounce=-3.78;g.roll=.671;g.nervous=0;return
 }
 flightSound(g,true);g.stage='set';g.from=g.to;g.since=0;
 if(!g.play){if(g.flights>=2){endVolley();return}g.to=1-g.from;return}
 if(g.rallies===3){markWin(g);return}
 g.to=(g.flights===2||g.flights===5)?1-g.from:2
}
function fieldBall(g,dt){
 let t=g.since,stage=g.stage;
 for(let i=0;i<2;i++){
  let o=g.team[i],serving=stage==='set'&&i===g.from,holding=serving||stage==='fine'&&i===g.from;
  let throwing=stage==='pitch'&&i===g.from,receiving=stage==='pitch'&&g.to===i;
  let arrival=receiving?smooth(.445,.059,crossingTime(g)):0;
  let reach=holding?1:throwing?smooth(.483,.086,t):arrival;
  o.a=o.base;o.lean=.178*reach;
  o.aimHand=reach>.006?{hand:plus(holding?g.p:teamHand(o,1),[0,-.114,-.012]),weight:reach,palm:[.19,-.941,.266]}:null;
  o.talking=serving&&t<.671;
  o.eyes=[clamp(angular(atan2(g.p[0]-o.x,g.p[2]-o.z)-o.a),-.363,.363),clamp((g.p[1]-o.y-1.589)*.13,-.134,.235)];
  o.pleasant=stage==='fine'?.0053:.001
 }
}
function swingRags(g,t){
 // Verlet links with per-strand drag and edge flutter. The end of the two
 // ribbons stays on the side of the sphere farthest from the eye.
 for(let j=0;j<2;j++){
  let trail=g.ribbons[j];
  const start=plus(g.p,[j===0?-.064:.064,-.067,-.062]);
  trail[0].p=start;
  for(let i=1;i<trail.length;i++){
   let link=trail[i],p=link.p,vel=times(sub(p,link.old),exp(-t*4.59));link.old=p;
   let h=marketElapsed*11.37-i*.491+j*2.87;
   link.p=[p[0]+vel[0]+(1.81*sin(h)+j*1.9-1)*t*t,max(3.034,p[1]+vel[1]-7.33*t*t),p[2]+vel[2]-(5.31+3.35*cos(h))*t*t]
  }
  for(let k=0;k<6;k++)for(let i=1;i<trail.length;i++){
   let a=trail[i-1].p,b=trail[i].p,x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2];
   let v=(1-.059/max(.00001,sqrt(x*x+y*y+z*z)))*(i===1?1:.5);
   if(i>1){a[0]+=x*v;a[1]+=y*v;a[2]+=z*v}
   b[0]-=x*v;b[1]=max(3.034,b[1]-y*v);b[2]-=z*v
  }
 }
}
function volleyStep(dt){
 let g=rally;
 if(!g){
  if(marketElapsed>=nextVolley&&dd(cam.x,cam.z,-15,161)<24**2&&abs(cam.y-4)<9&&!player.flight&&day!==2&&rainLayer<.55&&mode==='walk'&&!mount&&!pocket&&!glassWatch&&!sailing)startVolley(false,countSales%2);
  return
 }
 if(g.play&&(player.flight||mount||sailing||pocket||dd(player.x,player.z,handCourt[0],handCourt[2])>4)){endVolley();return}
 let t=g.since+=dt;
 if(g.nervous)g.nervous=max(0,g.nervous-dt);
 if(g.stage==='set'){
  let hold=g.flights===0?(g.play?1.72:.974):g.play?.914:.541;
  let lift=smooth(hold-.38,hold,t);
  g.p=teamHand(g.team[g.from],max(smooth(.236,0,t),lift));
  if(t>=hold)pitchBall(g,g.from,g.to)
 }else if(g.stage==='pitch'){
  let f=min(1,t/g.period);
  g.p=ballArc(g.start,g.goal,f,g.period);
  if(t>=g.period){
   if(g.to===2&&!g.armed)g.p[1]-=4.3*(t-g.period);
   ballLand(g)
  }
 }else if(g.stage==='caught'||g.stage==='heave'){
  g.p=playerHand();g.p[1]+=.036*sin(t*3.1);
  if(g.stage==='heave'&&t>.194)pitchBall(g,2,g.choice)
 }else if(g.stage==='lost'){
  g.bounce-=dt*9.81;g.p[1]+=g.bounce*dt;g.p[2]-=g.roll*dt;g.roll*=exp(-dt*1.067);
  if(g.p[1]<3.156){
   g.p[1]=3.156;g.bounce=g.bounce<-.52?-g.bounce*.441:0;
   if(g.bounce>0)flightSound(g,true)
  }
 }else if(g.stage==='fine'){
  if(t>3.1){endVolley();return}
  g.p=teamHand(g.team[g.from],.764)
 }
 if(!rally)return;
 fieldBall(g,dt);
 let count=max(1,ceil(dt/.018));
 for(let i=0;i<count;i++)swingRags(g,dt/count);
 g.grip=mix(g.grip,g.stage==='caught'||g.stage==='heave'?1:g.stage==='pitch'&&g.to===2?smooth(.52,.02,crossingTime(g)):0,min(1,dt*15));
 if(g.play){
  let d=hypot(g.p[0]-cam.x,g.p[2]-cam.z);
  let target=g.stage==='lost'?-1.013:g.stage==='set'&&g.to===2?.103:g.stage==='caught'||g.stage==='heave'?-.139:.052+clamp(atan2(g.p[1]-cam.y,d),-.149,.207)*.659;
  let aim=atan2(g.p[0]-cam.x,cam.z-g.p[2]);
  let yy=g.stage==='caught'?(g.choice===0?-.305:.008):-.17+clamp(aim,-.78,.58)*.327;
  g.yaw=mix(g.yaw,yy,1-exp(-4.75*dt));g.pitch=mix(g.pitch,target,1-exp(-6.63*dt));
  cam.x=player.x;cam.y=player.y+1.659;cam.z=player.z;
  cam.yaw=player.yaw=g.yaw;cam.pitch=player.pitch=g.pitch;cam.fov=79;
  if(moves.y<-.54||moves.y>.56)endVolley();else if(abs(moves.x)>.47)g.choice=moves.x<0?0:1
 }
}

function wearRibbons(){
 // Winning colours stay in the square after dark and after reloading.
 if(!unlocks.tails||dd(cam.x,cam.z,-15,163)>49**2)return;
 for(let i of [-1,1]){
  let x=-15+8*i;
  let dye=(unlocks.tails===1)===(i<0)?lemonRag:blueRag;
  for(let j=0;j<3;j++){
   let pt=(v,k)=>[x-i*(v*.797+sin(time*2.767-v*4.292+j*4.26)*.29*v)+k*.078,9.177-j*.247-v*2.858+.194*v*sin(j*2.19-v*4+time*1.69),167.314+.271*v*cos(j*2-v*6+time*2.06)];
   for(let k=0;k<15;k++){
    let a=k/15,b=(k+1)/15;
    quad(pt(a,1),pt(a,-1),pt(b,-1),pt(b,1),k===13?brass:j===1?cream:dye,LINEN)
   }
  }
 }
}
function movingHands(g){
 // The receiving palms are proper jointed geometry. Each is posed in world
 // space from the forearm through the knuckles against the seams of the ball.
 if(g.grip<.008||!g.play)return;
 const right=animal('playerSleeve',()=>cutSleeves({skin:0xb17953,cloth:0x2f6065,trim:0xad7833,shoes:0x49291f,key:542,woman:false},true));
 let centre=playerHand(),out=1-g.grip;
 for(let s of [-1,1]){
  let hand=[centre[0]+s*(.117+out*.21),centre[1]-.061-out*.349+.029*sin(g.since*2)*g.grip,centre[2]+.059+out*.031];
  let axis=unit([s*.258,-.323-out*.066,.521]);
  let F=unit(cross([s,.76,0],axis)),X=unit(cross(axis,F));
  let M=times(X,s).concat(axis,F,plus(hand,times(axis,.344)));
  instance(right,M)
 }
}
function displayVolley(){
 wearRibbons();
 let g=rally;if(!g||dd(cam.x,cam.z,-15,162)>56**2||abs(cam.y-4)>38)return;
 let t=g.stage==='pitch'?g.since*8.773:g.stage==='lost'?11*g.roll:.163*sin(g.since*3.675);
 instance(animal('knottedBall',gameKnot),pose(null,...g.p,t*.674,t,.251*cos(t)));
 for(let j=0;j<2;j++){
  const trail=g.ribbons[j],M=trail.length-1;
  function selvedge(i,k){
   const p=trail[i].p,t=marketElapsed*4-i*.481+2*j;
   let a=unit(sub(trail[min(i+1,M)].p,trail[max(i-1,0)].p));
   let width=unit(cross(a,[.217*sin(t),sin(t)*.516,1]));
   return plus(p,times(width,k*(.046-.023*i/M)))
  }
  let p=selvedge(0,1),q=selvedge(0,-1);
  for(let k=1;k<=M;k++){
   let r=selvedge(k,1),s=selvedge(k,-1);
   quad(p,q,s,r,k===M-2?cream:j===0?lemonRag:blueRag,LINEN,.267,.39,.78,1);
   p=r;q=s
  }
 }
 movingHands(g)
}
function tailsHint(){
 if(!rally?.play){
  if(day!==2&&!player.flight&&!mount&&!sailing&&!pocket&&abs(player.y-3)<.58&&dd(player.x,player.z,handCourt[0],handCourt[2])<3.82&&cam.pitch<-.276)return {type:'tails',label:'Take the third place · Tails Up'};
  return
 }
 let g=rally;
 let label=g.stage==='caught'?'Pass to '+g.team[g.choice].name:g.stage==='lost'?'Try again':g.stage==='fine'?'Leave the pitch':g.stage==='pitch'&&g.to===2?g.armed?'Hands ready':inTime(g)?'Catch now':'Watch the ball':'Wait for the throw';
 return {type:'tails',label}
}
function tailsHud(){
 const el=$('#tails'),g=rally;
 if(!el)return;
 if(!g?.play){if(el.style.display!=='none')el.style.display='none';return}
 el.style.display='block';
 const incoming=g.stage==='pitch'&&g.to===2;
 const ready=incoming&&inTime(g),live=ready||g.stage==='caught'||g.stage==='lost'||g.stage==='fine';
 el.classList.toggle('ripe',!!live);
 let indicator=$('#tailsMeter');
 indicator.style.transform='scaleX('+(incoming?clamp(g.since/(g.period-reachWindow(g))):live?1:0)+')';
 $('#tailsCount').textContent=g.rallies+'   /   3 catches';
 $('#tailsText').textContent=g.nervous?'A little later. Wait for gold.':g.stage==='caught'?'A   Tym     ·     Myles   D':g.stage==='lost'?'Off the cobbles':g.stage==='fine'?'Your colours fly over the square.':g.armed?'Hold steady':ready?'On the way down':incoming?'Catch on gold':'Follow the tails';
 $('#tip').style.opacity='0';$('#reticle').style.visibility='hidden';$('#interaction').classList.toggle('catchNow',!!live)
}
function fieldsTalk(o,actions,leave){
 if(!o.counter||o.counter.kind!==0)return;
 let first=o===morningTrade[3].seller,side=first?0:1;
 actions.unshift([unlocks.tails?'Another round of Tails Up?':'What are the ribbons for?',()=>{
  let lead=first?'We lost the ball in the fish once. Sold the whole lot to the kitchens and got it back in a pie. Myles sewed a pair of tails on the next one.':'Tym and I have been playing across this lane since we were half the height of our tables. A third player stands at the gate end. That could be you.';
  storyPanel('Tails Up',o.name,lead+'\n\nPress E as the ball comes down and the line turns gold. Choose a side with A or D and press E to send it back. Three catches wins the round. Walk away whenever you like.',[
   ['Take the third place',()=>startVolley(true,side)],leave
  ])
 }])
}
