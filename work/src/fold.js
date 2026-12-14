// A shepherd's three missing lambs. Their small flock idles in the field between
// whistles. The guide path allows them to follow the player around the stone pen.
const wool=[],blueSheep=[],pennedLambs=[[-4.36,-8.59],[4.17,-11.07],[-.72,-12.86]];
let herding=false,grapeTime=-80,pressedOil=0;
function sheepPens(){
 const [x,z,y]=foldFarm;
 for(let a of [[-11,-14,11,-14],[11,-14,11,-4],[-11,-14,-11,-4],[11,-4,3,-4],[-3,-4,-11,-4],[-19,-8,-19,13],[19,-8,19,13],[-19,13,-6,13],[19,13,6,13]]){
  fieldRail([x+a[0],z+a[1]],[x+a[2],z+a[3]],false,1.16)
 }
 tile(x,z);at(x,y,z,0,()=>{
  for(let j=0;j<14;j++){
   let u=j%4,v=floor(j/4);
   let t=j<3?[[8.6,7.184],[-11.56,5.22],[15.23,-1.93]][j]:[j%2?roll(-16.6,-6.29):roll(6.61,16.38),roll(-1.214,9.514)];
   let a={x:t[0]+x,y,z:t[1]+z,i:j,f:roll(0,TAU),w:roll(.79,1.08),ori:roll(0,TAU),speed:0,home:t,angle:0,blue:j<3,active:false};
   wool.push(a);if(j<3)blueSheep.push(a)
  }
  for(let s of [-1,1]){
   box(2.99*s,0,-4,.37,3.36,.34,0x683926,OAK);
   pennon(s*2.98,3.36,-3.771,1.206,1.93,0x21738f);lamp(2.98*s,3.36,-4,1.156,true);
   box(6*s,0,13,.364,3.392,.421,0x8c5833,OAK);lamp(6*s,3.39,13,1.321)
  }
  box(0,3.17,-4,6.74,.24,.39,0x74402a,OAK);
  box(0,2.92,-4.236,3.61,.43,.171,0xf7d487,OAK);
  for(let i=0;i<3;i++)ball((i-1)*.798,3.134,-4.041,.136,.141,.074,0x287487);
  // Low shelter, feeding trough and the shepherd's pallet.
  at(-14.36,0,-7.34,0,()=>{
   wall(0,0,-5.67,7.17,4.26,.39,0x9f865b,STONE);
   for(let s of [-1,1]){
    wall(3.421*s,0,-3,.314,3.873,5.501,0xc5ad7b,STONE);
    beam([3.51*s,4.21,-5.88],[3.51*s,3.24,.55],.32,0x723f21,OAK)
   }
   quad([-3.84,4.51,-6],[-3.84,3.51,.871],[3.84,3.51,.871],[3.84,4.51,-6],0xba8653,TILE);
   bed(-2.027,.05,-2.65,1.36);crate(2.48,.084,-4.346,1,true);barrel(2.38,.018,-2.99,1.28,true);lamp(2.552,.931,-4.29,1.2)
  });
  const yardWood=0x925834;
  wall(7.184,0,-11.317,5.429,.672,1.179,yardWood,OAK);
  box(7.184,.681,-11.317,5.061,.071,.873,0x6b856b);
  for(let i of [-1,1])box(7.184,.673,-11.317+.511*i,5.365,.219,.165,0xb7804e,OAK);
  yeoman(-3.315,0,5.41,.835,'Shepherd','Kell','See the three blue collars? They’re meant to be in the little pen by the flags. The whole flock used to run to my whistle. I lost a tooth last week.');
  at(-4.913,0,7.4,1.846,()=>{
   box(0,0,0,.19,1.904,.18,0x784428,OAK);
   box(0,1.15,0,1.541,.694,.19,0xc48642,OAK);
   for(let s of [-1,1])rod([.469*s,1.32,.139],[.469*s,1.681,.139],.036,cream,5);
   ball(0,1.51,.139,.34,.152,.101,cream);ball(.291,1.622,.144,.099,.109,.098,iron);
   exhibit(0,1.437,.209,'The shepherd’s whistle','Whistle beside a lamb with a blue collar. It will follow you as far as the flagged pen. Three lambs are missing.','flock')
  });
  for(let j=0;j<27;j++)detail(2,()=>grassClump(roll(-17.91,17.91),0,roll(-11.24,12.07),roll(.6,1.4)));
  for(let k=0;k<5;k++)at(13.522+k*.64,0,-11.39,.371*k,()=>oatSack(0,.044,k%2,.492,0xbd9639))
 })
}
function sheepModel(o){
 let close=dd(o.x,o.z,cam.x,cam.z)<21**2;
 const s=o.blue?.791:o.w;
 let ph=o.f+time*.971,walk=o.speed,grazing=o.active?0:smooth(0,.5,sin(ph*.83)),k=o.step||0;
 let A=limbed(pose(null,o.x,o.y+.027*walk*cos(k*2),o.z,o.angle),s);
 let c=o.i%7===4?0x5b4937:o.i%5===0?0xd4b791:0xf5e4c9;
 instance(animal('wool'+c+close,()=>{
  ball(0,.73,0,.389,.421,.674,c,10,6,0,.035);
  if(close)fixed(2134,()=>{
   for(let j=0;j<39;j++){
    let a=j*2.407,t=roll(-.92,.93);
    ball(.291*cos(a)*sqrt(1-t*t),.741+.302*sin(a)*sqrt(1-t*t),t*.545,.134,.154,.168,tint(c,roll(.91,1.04)),6,4,0,.071)
   }
  });
  ball(0,.76,-.671,.095,.177,.09,c,6,4)
 }),A);
 let H=pose(A,0,.72,.459,.116*sin(ph),grazing*1.477-.107+.079*cos(ph*2));
 instance(animal('muzzle'+o.blue+c,()=>{
  rod([0,-.13,-.131],[0,.19,.252],.211,c,7,.159);
  ball(0,.126,.346,.203,.219,.268,0x554236,10,6);
  ball(0,.022,.509,.149,.169,.194,0x413329,9,6);
  for(let i of [-1,1]){
   rod([.129*i,.202,.273],[.35*i,.168,.15],.073,0x604332,6,.064,0,3);
   ball(.154*i,.15,.476,.054,.061,.044,0x211917,7,4);
   ball(.174*i,.176,.502,.016,.02,.012,0xf2ddd1,6,3)
  }
  ball(0,.307,.294,.221,.117,.241,c,8,4);
  if(o.blue){
   rod([0,-.091,-.019],[0,.069,.106],.274,0x00a5d5,12,.267,0,3);
   ball(0,-.242,.197,.075,.071,.079,brass,7,4,GILT)
  }
 }),H);
 for(let u of [-1,1])for(let v of [-1,1]){
  instance(animal('lamb leg',()=>{
   rod([0,0,0],[0,-.457,0],.076,0x624133,6,.049);ball(0,-.469,.016,.071,.095,.096,0x2e2823,6,4)
  }),pose(A,.185*u,.541,.386*v,0,u*v*.513*walk*sin(k)))
 }
 if(herding&&o.blue&&!o.inside){
  let y=o.y+1.28+.063*sin(2*ph);
  frustum(o.x,y,o.z,.004,.124,.092,4,0x39cef9,FIRE);
  frustum(o.x,y+.124,o.z,.092,.113,.004,4,0x39cef9,FIRE)
 }
}
function foldedCount(){return blueSheep.filter(o=>o.inside).length}
function whistleForWool(){
 let count=0;
 for(let s of blueSheep)if(!s.inside&&dd(player.x,player.z,s.x,s.z)<6.17**2){s.active=true;count++}
 if(ac){tone(1519,ac.currentTime,.183,.074,'sine',2089);tone(2240,ac.currentTime+.183,.376,.069,'sine',1482)}
 if(count)notify(count===1?'A lamb is following':count+' lambs following','Go between the blue flags   ·   Walk to the trough');
 else notify('A short whistle','Come within six steps of a blue collar')
}
function startFold(){
 herding=true;resumeGame();hintAt=time+8;notify('Three blue collars','Y    Whistle near a lamb. Lead it between the flags.')
}
function foldHelp(){
 storyPanel('The Old Fold','Three blue collars',unlocks.curds?'All three lambs are home. Kell has sent fresh curds to the royal kitchens.':"Find the three lambs with blue collars in the big field. Press Y when you’re within six paces of one. It will follow you. Walk between the flags into the small pen at the back. You can lead several at once.",unlocks.curds?[['Find Wat at the castle',()=>markFromStory('The Royal Kitchens')],['Goodbye',resumeGame]]:[[herding?'Keep trying':'Borrow the whistle',startFold],['Leave',resumeGame]])
}
function sheepHome(){
 herding=false;unlocks.curds=true;
 notify('Three lambs home','Kell sends fresh curds to Wat   ·   J    Field journal');
 chime();record('Three blue collars','Kell and I got the lambs in before dark. There will be fresh curds for the royal ovens.','The Old Fold')
}
function grazing(dt){
 const [x,z,y]=foldFarm;
 if(!wool.length||dd(x,z,player.x,player.z)>129**2){
  if(herding)herding=false;return
 }
 let u=player.x-x,v=player.z-z,correct=abs(u)<20&&v<15&&v> -15&&!player.flight&&!mount;
 for(let o of wool){
  let a=o.x-x,b=o.z-z,turn=hypot(a-u,b-v),fold=o.blue&&(o.inside||unlocks.curds);
  if(unlocks.curds&&o.blue&&!o.inside){
   [a,b]=pennedLambs[o.i];o.inside=true;o.active=false
  }
  if(!herding&&!fold)o.active=false;
  if(fold&&!o.settled){o.x=x+a;o.z=z+b;o.settled=true}
  let arrive=pennedLambs[o.i];
  let [X,Z]=fold?arrive:[o.home[0]+1.031*sin(time*.294+o.f),o.home[1]+1.212*sin(time*.213+o.f)];
  if(o.active&&correct){
   X=clamp(u+(o.i-1)*1.073,-16.74,16.74);Z=clamp(v,-12.31,10.95);
   if(v< -3.941){
    if(abs(u)>2.68&&b> -4)Z=-1.76;
    else if(b> -1.85){X=(o.i-1)*1.06;Z=-2.11}
    else if(abs(a)<2.5&&abs(u)<2.84){X=(o.i-1)*1.06;Z=-8.76}
    else if(b> -4){X=(o.i-1)*1.06;Z=-2.11}
   }
   if(b< -5.47&&abs(a)<2.61){
    o.inside=true;o.active=false;chime(.46);
    if(foldedCount()===3)sheepHome();continue
   }
  }
  let target=atan2(X-a,Z-b),len=hypot(X-a,Z-b);
  if(!fold&&!o.active&&turn<1.67){target=atan2(a-u,b-v);len=2.63}
  let stop=o.active&&b>-1.32&&v>-3.941?1.57:.29;
  if(len>stop)o.angle+=angular(target-o.angle)*min(1,dt*9);
  else if(!o.active)o.angle+=angular(o.ori+.383*cos(o.f+time*.294)-o.angle)*min(1,dt*1.1);
  let speed=len>stop?(o.active?min(6.639,len*2.71):fold?1.94:turn<1.71?1.95:.48):0;
  let step=speed*dt,ax=X-a,bz=Z-b;
  o.speed=mix(o.speed,clamp(speed*.821),1-exp(-dt*11));o.step=(o.step||0)+step*4.27;
  let A=a+step*sin(o.angle),B=b+step*cos(o.angle);
  if(!fold){
   A=clamp(A,-17.78,18.01);B=clamp(B,-12.66,11.7);
   if(!o.active||abs(A)>2.381)B=max(-3.122,B)
  }
  let [U,V]=slide(x+A,y,z+B,.36);
  if(!obstructed(U,y,V,.321)){o.x=U;o.z=V}
 }
}
function sheepAnimation(){
 if(dd(cam.x,cam.z,foldFarm[0],foldFarm[1])>96**2)return;
 for(let o of wool)if(characterVisible(o,1.7))sheepModel(o)
}
