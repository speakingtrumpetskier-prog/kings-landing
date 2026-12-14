// West to east along the river. Cabin log, identifying dye and a single piece
// of the pennant above the long pier. The cloth may be found in any order.
const harboured=[],shipmates=[];
const flagBook=[
 ['The Waxwing','White Harbor',0x75b4ba,'Edwyn','An old bit of wool','There’s a little copper bell in the hem. It rang every time the sea filled the foredeck. Six days out it stopped ringing. I still woke up to hear it.'],
 ['Three Sisters','Sisterton',0xe6bd49,'Cress','A stitched star','The sisters who bought this boat are all buried in different ports. We take flowers to them once a year. By the time we reach the third grave we have to find fresh ones.'],
 ['Ragged Annie','Duskendale',0x923849,'Hobb','Canvas with a rent','You can see where a hook went through the seam. I was hanging over the side at the time, trying to save half a wheel of cheese. I got it, too.'],
 ['The Dappled Hen','Gulltown',0x516988,'Tora','A dyed handkerchief','The blue has been through the wash so often you can see the old red checks. Sell the captain a new shirt and he’ll turn up the next morning with four new flags.'],
 ['Starling','Saltpans',0xeed89d,'Martyn','A scrap of sail','At Saltpans the whole crew wrote their names on the back in lampblack. One by one the rain washed us off. There’s still half an M in the corner.'],
 ['The Cinnamon Wind','Pentos',0xbd6d31,'Marra','A piece of silk','Someone sewed a little pocket inside this hem. We found two cloves and a peppercorn. I think a mouse was collecting rent.'],
 ['Small Mercy','Tarth',0x438783,'Gwen','A child’s ribbon','My daughter tied her hair with it till the day she left to learn her letters. Her first letter home was addressed to the ship. It reached me sooner than most.'],
 ['Little Blue','Tyrosh',0x664465,'Arron','A square of purple','A dyer offered me a silver stag to sail past the palace with this on the yardarm. The tide went out halfway through the performance. Three days we advertised his purple.'],
 ['Uncommon Fortune','Oldtown',0x8c983c,'Bennard','A green purse lining','I went to Oldtown hoping to study at the Citadel. All I learned was the price of a room. Easier to sleep here with the pears.'],
 ['The Waking Moon','Braavos',0xc34431,'Liris','A length of red tape','We waited for the fog to clear and heard someone practising the same three notes on a flute. When the grey lifted there were fourteen boats round us, all listening.']
];
function plankTo(ship){
 const {i,s,x,z,pier}=ship;
 const u=pier.x+pier.w*.43,v=x-2.56*s,w=v-u;
 const z0=z+.53*s,deck=1.868*s;
 const h=1.66,d=2.1;
 const height=t=>mix(h,deck,t);
 for(let j=0;j<14;j++){
  let t=j/14,X=mix(u,v,t);
  box(X+w/28,height(t)-.129,z0,w/14+.004,.159,d,0xeac59f,OAK);
  box(X,height(t)+.031,z0,.016,.009,d,0x453528)
 }
 walkPlane((u+v)*.5,h+.033,z0,w,d,deck-h,1);
 for(let k of [-1,1]){
  let Z=z0+k*1.024;
  for(let t of [.073,.5,.927]){
   let X=mix(u,v,t);
   drum(X,height(t)-.22,Z,.068,1.11,7,0xb08358,OAK);
   drum(X,height(t)+.739,Z,.078,.1,7,bronze,GILT)
  }
  for(let j of [0,1]){
   let t=.073+j*.427,p=t+.427;
   cord([mix(u,v,t),height(t)+.786,Z],[mix(u,v,p),height(p)+.786,Z],.183,.029,0xc5a07c)
  }
  solid((u+v)/2,1.54,Z,w*.84,.8,.08)
 }
 ship.board={x:x-1.25*s,z:z0,y:deck,name:ship.name,yaw:PI*.55,pitch:-.11}
}
function tiedSail(x,y,z,w,c){
 for(let j=0;j<4;j++){
  let h=j*.204;
  rod([x-w*.5,y+.11+h,z],[x+w*.5,y+.11+h,z],.124,j===0||j===2?c:cream,9,.122,LINEN,3)
 }
 for(let k of [-1,1])box(x+w*.267*k,y,z,.064,.855,.292,0x5a3828)
}
function logCabin(ship){
 const {i,s,x,z,book}=ship,c=book[2],h=2.47;
 // A doorway through the forward bulkhead. The aft windows have deep jambs.
 wall(0,2.08,9.36,4.08,2.99,.23,0xc69260,OAK);
 box(0,.12,9.35,4.03,2.28,.26,0xc89b6a,OAK);
 for(let k of [-1,1]){
  wall(k*1.985,2.16,7.71,.17,2.82,3.32,0xe6b983,OAK);
  wall(k*1.376,2.21,5.993,1.238,2.74,.19,0xce995c,OAK);
  box(k*.796,2.4,5.87,.126,2.37,.151,0x74422d);
  drum(k*1.91,2.19,5.979,.142,2.79,8,0x6e422c);
  for(let Z of [6.23,8.74])box(k*1.87,2.29,Z,.18,2.7,.14,0x885534)
 }
 floorslab(0,h,7.656,3.9,3.44,0xdbad79,OAK,.239);
 box(0,4.727,5.99,3.92,.319,.23,0x9c6b42,OAK);
 box(0,4.884,7.76,4.45,.249,3.91,0xdbaf7c,OAK);
 box(0,5.05,7.76,4.54,.16,4.02,c);
 for(let j=-1;j<=1;j++){
  panel(j*1.12,3.13,9.493,.861,1.162,0xe9bc78,GLASS);
  at(j*1.12,3.13,9.227,PI,()=>{
   box(0,-.079,0,1.04,1.316,.038,0x865337);
   panel(0,0,.034,.837,1.136,0xf7cf97,GLASS);
   for(let k of [-1,1])box(k*.436,-.026,.046,.061,1.165,.071,bronze);
   box(0,.526,.035,.96,.061,.064,brass)
  })
 }
 box(0,4.606,9.55,4.18,.178,.089,c);
 for(let k=-4;k<=4;k++)ball(k*.436,4.691,9.61,.061,.062,.05,brass,6,4,GILT);
 for(let k of [-1,1]){
  drum(k*1.948,4.97,9.473,.096,1.356,9,oak);
  lamp(k*1.948,6.277,9.473,1,k===1)
 }
 detail(2,()=>{
  rug(-.18,h+.01,7.24,1.48,1.89,i%2===0);
  for(let j=0;j<4;j++)box(0,4.76,6.27+j*.88,3.89,.162,.16,0x7b452a);
  table(0,h,8.69,3.41,.911,.835,false);
  candle(1.276,3.317,8.524,.343,true);
  amphora(-1.196,3.301,8.513,.468,c);
  box(-.191,3.307,8.623,1.347,.033,.702,0x4e3224);
  box(-.196,3.348,8.623,1.24,.046,.644,0xf6d8a7);
  for(let j=0;j<8;j++)box(-.331,3.397,8.366+j*.068,.246+.49*hash(i,j),.006,.014,0x684e36);
  box(.608,3.299,8.56,.371,.123,.538,c,BROCADE);
  box(.598,3.414,8.56,.055,.024,.537,0xf7c66c);
  for(let k of [-1,1])box(.6,3.414,8.56+k*.172,.366,.024,.041,0xe3be79);
  box(1.47,h,7.351,.69,.514,1.39,0x9e774e,OAK);
  solid(1.47,h,7.351,.69,.52,1.39);
  box(1.47,h+.514,7.351,.744,.11,1.44,c,BROCADE);
  if(i%2===1)tiedSail(-1.46,h,6.879,.69,c);
  else barrel(-1.463,h,7.314,.866,true)
 });
 exhibit(-.07,3.511,8.305,book[4],book[5],'bolt'+i);
 ship.token=treasures.at(-1)
}
function lookout(ship){
 const {i,x,z,s}=ship,c=ship.book[2];
 const h=17.231,Z=-2.53;
 frustum(0,h-1.232,Z,.278,1.19,1.607,16,0xb28352,OAK,0);
 drum(0,h-.133,Z,1.651,.146,18,0xd7af7b,OAK);
 loop(0,h-.097,Z,1.624,.068,brass,23,GILT);
 for(let j=0;j<18;j++){
  let a=j*TAU/18;
  let x=1.57*sin(a),z=Z+1.57*cos(a);
  drum(x,h-.07,z,.052,.959,6,oak);
  at(x,h,z,a,()=>solid(0,0,0,.65,1.29,.096))
 }
 loop(0,h+.86,Z,1.57,.045,bronze,18);
 loop(0,h+.29,Z,1.57,.04,c,18);
 let q=walkPlane(0,h,Z,3.17,3.17);q.tenement=true;q.roundWalk=1.62*s;
 for(let k of [-1,1]){
  rod([k*.345,2.12,Z+.34],[k*.345,h-.93,Z+.34],.027,0x624534,5);
  for(let i=0;i<7;i++)rod([k*2.9,2.29,Z-.76+i*.44],[k*.37,h-2.177,Z-.16+i*.09],.014,0x5d4334,4)
 }
 for(let j=0;j<41;j++)rod([-.362,2.176+j*.336,Z+.343],[.362,2.176+j*.336,Z+.343],.028,oak,5);
 way(0,3.37,Z+.376,'Climb to the crow’s nest',...point(0,h,Z+.85),-26,'Look west along the line of masts.');
 ship.up=links.at(-1);ship.up.lookout=true;
 way(0,h+1.29,Z+.343,'Descend to the deck',...point(.006,1.878,Z+1.27),165);
 ship.down=links.at(-1);ship.down.lookout=true
}
function deckFreight(ship){
 let {i,book}=ship,c=book[2];
 for(let k of [-1,1]){
  if(i===5)continue;
  let x=k*1.58;
  if((i+k)%3===0){
   for(let t of [-1,0,1])barrel(x,1.945,-4.67+t*.812,.92,true)
  }else if(i%3===1){
   crate(x,1.917,-4.76,1.29,true);crate(x,1.897,-3.63,.992,true);
   tiedSail(x,2.903,-4.76,1.24,c)
  }else{
   for(let j=0;j<3;j++){
    let z=-3.61-j*.83;
    for(let s of [-1,1])amphora(x+s*.33,1.917,z,.953,j%2?c:0xc37a42);
    solid(x,1.896,z,1.323,.944,.7)
   }
  }
 }
 if(i!==5){
  let o=standing(1.59,1.87,2.613,-1.61,'Captain',book[3],'Just in from '+book[1]+'. You can climb the mast if you like. The log is in the cabin at the stern.');
  shipmates.push(stationary.pop());o.berth=ship.i;
  if(i%3!==1){
   const q=standing(-.733,1.95,-6.233,2.63,'Deckhand');shipmates.push(stationary.pop())
  }
 }
 for(let j=0;j<5;j++)loop(-1.68,1.919+.046*j,3.36,.48-.082*j,.039,0xb48955,12);
 // Capstan, mess bucket and a small bronze bell on the forward rail.
 drum(0,2.04,-7.53,.293,.79,10,0x74452e,OAK);
 for(let h of [2.29,2.71])drum(0,h,-7.53,.415,.105,10,bronze,GILT);
 for(let a of [0,PI/3,2*PI/3])rod([-.87*cos(a),2.636,-7.53-.87*sin(a)],[.87*cos(a),2.636,-7.53+.87*sin(a)],.054,0xb5865c,7,.054,0,3);
 roundSolid(0,2,-7.53,.435,1.216);
 at(-1.893,2.212,5.439,0,()=>{
  box(0,0,0,.113,2.232,.108,oak);box(.26,2.117,0,.626,.112,.108,oak);
  lathe(.436,1.409,0,[[0,.219],[.061,.222],[.166,.148],[.38,.117],[.442,.058],[.621,.041]],9,brass,GILT);
  ball(.436,1.374,0,.041,.073,.045,bronze)
 })
}
function fitVessel(x,z,i,tintColor,sail,size){
 // A minimum waist height keeps the hatch and cabin comfortable to walk through.
 let s=i===5?1:clamp(size,.968,1.11);
 let b=flagBook[i],ship={x,z,i,s,pier:wharves[i],book:b,name:b[0]};
 harboured.push(ship);
 hull(x,0,z,0,s,tintColor,sail,ship);
 fixed(91387+i,()=>{
  tile(x,z);plankTo(ship);
  at(x,0,z,0,()=>{deckFreight(ship);lookout(ship)},s)
 });
 if(i===5)standing(x-4.64,1.82,z+1.26,-1.48,'Sailor')
}
function nameShip(x,y,z){
 if(z<215||z>255||y<.95)return '';
 let ship=harboured.find(q=>abs(x-q.x)<q.s*3.23&&abs(z-q.z)<q.s*9.42);
 return ship?(y>12?'Crow’s nest   ·   ':z>ship.z+ship.s*6?'Cabin   ·   ':'')+ship.name:''
}
function rigPatchwork(){
 tile(-16,243);
 at(-17.149,1.66,241.48,0,()=>{
  drum(0,0,0,.166,9.07,10,0xb78b5d,OAK);
  drum(0,0,0,.236,.57,8,0x5c5140);
  drum(0,8.98,0,.212,.149,9,brass,GILT);
  ball(0,9.313,0,.18,.23,.18,brass,9,6,GILT);
  rod([-.96,8.648,0],[5.123,8.648,0],.079,oak,7,.079,0,3);
  box(-.14,.426,0,.171,.77,.19,oak);
  for(let j=0;j<8;j++)loop(0,.611+j*.049,0,.276,.028,0xae8d57,10);
  cord([.19,1.18,0],[.21,8.664,0],.032,.02,0xaa8d5d);
  roundSolid(0,0,0,.16,8);
  exhibit(.33,1.47,0,'The harbour halyard','Once a year every captain with a berth gives a piece of cloth to the harbour. Ten crews share one flag. They leave a scrap and a few lines in their cabins.','halyard')
 })
}
function pieces(){return flagBook.reduce((n,b,j)=>n+Number(found.has('bolt'+j)),0)}
function nextShip(){
 let next,d=Infinity;
 for(let s of harboured){
  if(found.has('bolt'+s.i))continue;
  let n=dd(player.x,player.z,s.x,s.z);if(n<d){d=n;next=s}
 }
 return next
}
function markShip(ship=nextShip()){
 let loc=ship||harboured[5];
 let mark=ship?{...loc.board,place:'Blackwater Quays',name:loc.name+' · aft cabin',x:loc.x,z:loc.z+7.407*loc.s,y:2.47*loc.s,yaw:PI,pitch:-.17,desc:'Read the log in the cabin at the stern. The gangplank starts halfway down the pier.'}:{x:-15.617,z:240.22,y:1.66,yaw:PI+1,pitch:.105,name:'The harbour pennant',place:'The Long Pier',desc:'Raise the flag on the Long Pier.'};
 mapTarget({...mark,local:true});resumeGame()
}
function readFlag(t){
 let n=pieces(),mast=t.extra==='halyard',next=nextShip(),here=harboured.find(s=>s.token===t);
 let title=here?here.name+'   ·   '+here.book[1]:'The Long Pier';
 let buttons=[];
 if(next)buttons.push(['Find '+next.name,()=>markShip(next)]);
 else if(!mast)buttons.push(['Return to the pennant',()=>markShip()]);
 else if(!unlocks.hoisted)buttons.push(['Ring the harbour bell',()=>{
  unlocks.hoisted=true;unlocks.purse=cash()+10;record('A sail of ten colours','Ten scraps fly above the pier. The city paid a copper a square.','The Long Pier');resumeGame();remember();notify('A sail of ten colours','The Long Pier   ·   10 coppers');peal()
 }]);
 buttons.push(['Return',resumeGame]);
 storyPanel(title+'   ·   '+n+' / 10',mast?'A sail of ten colours':here.book[4],mast&&n===10?(unlocks.hoisted?'The new flag above the Long Pier is visible all the way up to the walls.':'From here you can pick out the scarlet ribbon and the blue checks. Ring the bell to tell the captains it’s done.'):t.text+(mast?'':'   ·   '+here.book[3]),buttons)
}
function rigEntry(entry){
 let n=pieces(),next=nextShip();
 entry('A sail of ten colours',n+' / 10   ·   '+(unlocks.hoisted?'The new pennant flies above the Long Pier.':next?'Board the ships on the Blackwater. Look for a piece of cloth beside each captain’s log in the stern cabin.':'Ring the harbour bell at the foot of the flagpole.'),next?'Find '+next.name:'Visit the Long Pier',()=>markShip())
}
function waveFlag(){
 if(dd(cam.x,cam.z,-15,240)>336**2)return;
 const cloth=(x,y)=>[-17.149+x,10.293-y*(1+.043*sin(x*3.23+time*1.73)),241.48+y*(.216*sin(x*1.86+y*.62+time*2.53)+.11*sin(y*2.6+time*4.143))];
 const n=pieces();
 const keys=harboured.filter(s=>found.has('bolt'+s.i));
 for(let j=0;j<n;j++){
  const k=keys[j].i;
  let x=.18+j%5*.943,z=.02+floor(j/5)*1.46;
  for(let a=0;a<4;a++)for(let b=0;b<4;b++){
   let u=x+a*.23575,v=z+b*.365;
   quad(cloth(u,v+.365),cloth(u+.23575,v+.365),cloth(u+.23575,v),cloth(u,v),flagBook[k][2],34,.25,.25,.98,1.21,a*.25,b*.25)
  }
  if(dd(cam.x,cam.z,-15,240)<44**2){
   {
    for(let u=0;u<4;u++)rod(cloth(x+u*.23575,z+1.424),cloth(x+.11+u*.23575,z+1.424),.016,cream,4)
   }
  }
 }
}
