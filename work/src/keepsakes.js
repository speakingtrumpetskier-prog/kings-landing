// The cabinet is built from completed events. Every object has a real
// position on a shelf and a corresponding entry in the inn register.
const friezeNames=['The Three Hills','A silver ship','The fish king','A tree in blossom'];
const panesInn=[['Honey',[1.98,1.027,.291],0xffbd43],['Jade',[.247,2.018,1.13],0x34db9a],['Blue velvet',[.371,1.19,3.04],0x3d8ed5],['Damson',[2.55,.538,1.379],0xcd4c8a]];
const cabinetLabels=['The key to the Gull','A vial of violet wax','The clerk’s seal','Seven wax lights','A raven feather','A painted ship','A pinch of flour','Willa’s ribbon','A paper lantern','A harp in miniature','A copper cat','An egg of green stone'];
function prizes(){
 return [true,unlocks.caseClosed,!!courtRecord().length,unlocks.shrine,unlocks.sent,unlocks.hoisted,!!unlocks.fed,unlocks.wedding,!!unlocks.wish,unlocks.air?.length>0,unlocks.cats?.length>0,unlocks.dream]
}
function cabinetItem(i){
 // Centred on a shelf 0.84 m wide and 0.6 m deep.
 const gold=carpGold,red=carpRed;
 if(i===0){
  box(0,.01,-.05,.329,.432,.114,oak,OAK);
  torus(0,.314,.035,.073,.022,gold,13,GILT);
  rod([0,.246,.049],[0,.063,.049],.021,brass,7,.017,GILT);
  box(.027,.091,.054,.097,.067,.043,gold,GILT)
 }else if(i===1||i===6){
  lathe(0,0,0,[[0,.091],[.07,.136],[.227,.14],[.294,.061],[.374,.061],[.398,.082],[.431,.071]],12,i===1?0x74246a:0xba5937);
  drum(0,.424,0,.058,.052,9,oak,OAK);loop(0,.213,0,.14,.017,cream,12);
  ball(.027,.197,.144,.054,.074,.016,cream,7,5)
 }else if(i===2){
  drum(0,.016,0,.139,.084,10,brass,GILT);
  frustum(0,.101,0,.113,.163,.051,8,0xa33a17);
  ball(0,.307,0,.105,.133,.107,0xb53f28,9,5);
  loop(0,.182,0,.078,.017,gold,9,GILT)
 }else if(i===3){
  for(let k=0;k<7;k++){
   let x=sin(k*TAU/7)*.152,z=cos(k*TAU/7)*.152,h=.209+.08*sin(k);
   drum(x,.002,z,.032,h,7,ivory);
   ball(x,h+.051,z,.022,.073,.024,carpGold,6,3,FIRE)
  }
 }else if(i===4){
  frustum(0,0,0,.127,.147,.074,9,0x124b4b);
  rod([0,.106,0],[.17,.515,.019],.009,cream,5);
  for(let j=0;j<18;j++){
   let h=j/18,x=.056+.111*h,y=.242+.26*h,r=.127*sin(PI*h);
   rod([x-.009,y,.013],[x+r,y+.032,.021],.014,ink,4,.003);
   rod([x+.009,y,.014],[x-r*.74,y+.082,.014],.015,0x17202b,4,.003)
  }
 }else if(i===5){
  ball(0,.113,0,.304,.119,.111,oak,9,5);
  rod([0,.113,0],[0,.53,0],.016,oak,6);
  tri([.016,.537,0],[.016,.205,0],[.257,.206,0],cream);
  tri([-.019,.429,0],[-.017,.21,0],[-.186,.21,0],0x3185a9)
 }else if(i===7){
  ball(0,.073,0,.215,.073,.162,damask[unlocks.border||0][1],10,5,LINEN);
  torus(0,.227,.029,.119,.027,brass,20,GILT);
  ball(0,.352,.029,.048,.051,.053,0x99eada,6,3,GILT)
 }else if(i===8){
  let c=festiveTones[unlocks.fish||0][0];
  lathe(0,0,0,[[0,.083],[.072,.091],[.17,.141],[.31,.144],[.377,.088]],7,c,carpPaper);
  torus(0,.395,0,.071,.011,brass,9,GILT)
 }else if(i===9){
  for(let [a,b] of [[[.218,.082,0],[.211,.519,0]],[[-.178,.087,0],[.211,.519,0]],[[-.178,.087,0],[.218,.082,0]]])rod(a,b,.028,gold,6,.026,GILT);
  for(let k=0;k<7;k++)rod([-.118+k*.046,.091,0],[-.118+k*.046,.147+k*.053,0],.004,cream,4)
 }else if(i===10){
  ball(0,.144,0,.144,.162,.157,brass,11,7,GILT);
  ball(0,.324,0,.123,.106,.124,brass,11,7,GILT);
  for(let s of [-1,1]){frustum(.074*s,.38,0,.073,.12,.001,5,brass,GILT);ball(.06*s,.323,.101,.024,.03,.018,0x498965,6,3)}
  rod([-.111,.1,0],[-.207,.205,.021],.028,brass,6,.02,GILT)
 }else{
  drum(0,.011,0,.173,.062,12,brass,GILT);
  lathe(0,.063,0,[[0,.089],[.067,.151],[.139,.163],[.219,.154],[.367,.094],[.417,.012]],14,0x227659,GILT)
 }
}
function embroideredPanel(pattern){
 if(pattern===4){mothPanel();return}
 // Each horizontal run is one strip of thread. Side faces give a raised seam.
 let W=80,H=42;
 let blue=0x1f465b,sea=0x26666c,parch=0xe5ba73,ice=0xdce2d8,copper=0xca572b,red=0x8d2331,inkBlue=0x122732;
 function stitch(x,y){
  let u=x-39.5,v=y-20,b=abs(u),k=(x+17*y)%11;
  if(b>=37.5||y<2||y>39)return (x+y)%3?parch:red;
  let wave=cos(.41*x+y*.2);
  if(pattern===2){
   let body=(u*.039)**2+((v-1)*.079)**2;
   if(u>=-21&&u<=-16&&v>=1&&v<=6)return (u+18)**2+(v-4)**2<2?inkBlue:ice;
   if(body<1)return u< -12?copper:k<3?parch:k<7?copper:red;
   if(u>18&&u<33&&abs(v)<.9*(u-17))return k<6?copper:parch;
   if(u< -8&&u> -21&&v>11&&v<15+2*cos(PI*x*.4))return parch;
   if(v< -9&&k<2)return ice;
   return wave>.28?sea:blue
  }
  if(pattern===3){
   if(y<6+wave)return 0x60714d;
   if(b<max(1.61,5-y*.176)&&y<29)return 0x66271e;
   if(((u+.1*y)/32)**2+((v-5)/13)**2<.91+.19*sin(x+y*.21)){
    return [0xb53c3d,0xc34040,0xd65943,0xda8e5a,0xecd395][floor(hash(x,y)*5)]
   }
   return 0x254448
  }
  if(y<9+wave*1.1)return (x+y+floor(wave*2))%7===0?ice:y<4?blue:sea;
  if(!pattern){
   for(let j of [-1,0,1]){
    let d=abs(u-21*j),crest=33-8*abs(j);
    if(y<crest&&d<4)return k%4===0?inkBlue:j?0x9b4823:red;
    if(y>=crest&&d<4-(y-crest))return copper;
    if(y<crest-6-d*.61&&d<9)return k<2?copper:0x81432b
   }
   if(y<17+.173*u+3.08*wave)return 0x706632
  }else{
   if(y<=13&&b<19+(y-13))return red;
   if(u>-1&&u<.9&&y<34)return parch;
   if(y>=14&&y<33&&u>0&&u<19-(y-14)*.719)return ice;
   if(y>=14&&y<29&&u<0&&b<(29-y)*1.303)return copper
  }
  if((u+24)**2+(v-9)**2<33)return parch;
  return hash(x,y)>.982?ice:inkBlue
 }
 for(let y=0;y<H;y++){
  for(let x=0;x<W;){
   let col=stitch(x,y),i=x+1;while(i<W&&stitch(i,y)===col)i++;
   let u=.0362*(x-40),v=.0362*(i-40),a=.0359*y,b=a+.0359,f=.003*sin(y*2);
   quad([u,a,f],[v,a,f],[v,b,f],[u,b,f],tint(col,1+.116*cos(y*PI)),LINEN,.032*(i-x),.09,.85,1);
   x=i
  }
 }
}
function lodgingObjects(){
 const home=townRooms[1];
 if(!home)return;
 if(dd(cam.x,cam.z,home.x,home.z)<19**2&&abs(cam.y-home.y)<9){
  const M=pose(null,home.x,home.y,home.z,home.a);
  let shade=panesInn[unlocks.shade||0];
  instance(animal('bed lantern'+shade[0],()=>{
   rod([0,0,0],[0,1.489,0],.021,brass);
   lathe(0,-.622,0,[[0,.089],[.121,.28],[.49,.273],[.661,.083]],10,shade[2],carpPaper);
   for(let h of [-.493,-.143])loop(0,h,0,.279,.018,brass,10,GILT);
   ball(0,-.637,0,.085,.094,.086,carpGold,6,4,GILT)
  }),pose(M,3.678,3.989,-1.073));
  let p=pose(M,3.678,3.37,-1.073);travellersLights.push({p:p.slice(9),r:6.75,rgb:shade[1],pulse:false});
  myrVisitor(M);
  let pattern=unlocks.silk||0;
  instance(animal('needle'+pattern,()=>embroideredPanel(pattern)),pose(M,-3.324,2.184,-4.447));
  let stock=prizes();
  for(let i=0;i<stock.length;i++)if(stock[i]){
   let mat=animal('keepsake'+i+'-'+(i===7?unlocks.border:i===8?unlocks.fish:0),()=>cabinetItem(i));
   instance(mat,pose(M,-4.521+i%4*.817,.257+.716*floor(i/4),-3.984,.12*sin(i)))
  }
  for(let j=0;j<min(6,mailList().length);j++){
   instance(animal('letter seal',()=>{
    box(0,.001,0,.435,.014,.231,0xe7ca90,LINEN);
    box(0,.013,0,.024,.004,.231,redLight);
    drum(0,.014,0,.052,.011,8,0x97251d)
   }),pose(M,-4.77+j*.068,.85+.017*j,3.56,.41*cos(j)))
  }
 }
 const port=townRooms[0];
 if(dd(cam.x,cam.z,port.x,port.z)<20**2){
  let M=pose(null,port.x,port.y,port.z,port.a);
  let a=time*.15+day*.91+(unlocks.tide||0)*1.571;
  instance(littleSail(0xc53e29),pose(M,.071+.926*sin(a),.948,1.157+.926*cos(a),a+PI/2))
 }
}
function mailList(){
 const a=[['Mella','Key’s under the lamp. The window seat’s good for watching the carters try to turn their horses. There’s a boy in the square sells apricots. You can drop him a copper on a string and he’ll tie one to the end.','The Gilded Gull']];
 if(unlocks.moth)a.unshift(['Myrna Thorne','A little vinegar and cold water if you spill wine on the hanging. That’s what I told the queen. For you I’ll add that you should turn it round first. The hours went into the front.','The Dyers’ Court']);
 if(unlocks.wedding)a.unshift(['Willa','We’ve moved in. The baker starts at three and we can feel the heat of his oven in the floorboards. Pate goes down for bread in his stocking feet. Thank you for coming.','The Royal Sept']);
 if(unlocks.knots)a.unshift(['Kit Rose',[
  '',
  'Father sent me a picture of a harbour with no water. He says the sea went out. I asked him how the ships get in from the road.',
  'Father showed me how to make a boat turn twice in the fountain. We are going down to the sea on Thursday if it stops raining.',
  'Father’s school has five pupils now. We take turns ringing the bell. I haven’t told the others about the second clapper.'
 ][unlocks.knots],unlocks.knots===3?'The Long Pier':'The Godswood']);
 if(unlocks.caseClosed)a.unshift(['Lysa','They fitted a new lock at the Custom House. They’ve given me a key, which is funny when you think how I came to know about the old one.','Custom House']);
 if(unlocks.round===8)a.unshift(['Pella','We had enough chairs in the end. One of the guests stood up all night and told us about his back. He says he’ll bring his own cushion next time.','Custom House']);
 if(unlocks.wish)a.unshift(['Lark the Dyer','One of the little lanterns came down in a crab pot. The fisherman brought it to me and asked if he was obliged to grant the wish. I told him I’d have to look it up.','The Great Square']);
 if(unlocks.fed)a.unshift(['Wat','I’d be obliged if you’d tell the cook at the Gull that the tarts have all gone and I can have my tray back now. Mind the loose handle.','The Royal Kitchens']);
 if(unlocks.dream)a.unshift(['Old Perwyn','I swept out the centre of the pit. Footprints in the ash, then the marks of a tail, then nothing. Have you got a minute?','The Dragonpit']);
 if(courtRecord().length)a.unshift(['The clerk',courtRecord().map((d,j)=>petitions[j].grants[d][1]).join(' '),'The Iron Throne']);
 return a
}
function postalPage(i=0){
 let stack=mailList(),q=stack[i];
 let actions=[];
 if(stack.length>1)actions.push(['Next letter',()=>postalPage((i+1)%stack.length)]);
 if(bySite(q[2]))actions.push(['Mark '+q[2],()=>markFromStory(q[2])]);
 actions.push(['Set down the letter',resumeGame]);
 storyPanel('Letters at the window   ·   '+(i+1)+' of '+stack.length,q[0],q[1],actions)
}
function showPrizes(i=0){
 const stock=prizes(),list=stock.map((q,j)=>q?cabinetLabels[j]:'').filter(Boolean);
 let tips=[
  ['Talk to Lysa by the fountain about her last delivery.','Fishmonger’s Square'],
  ['Hear a petition from the Iron Throne.','The Iron Throne'],
  ['Light a candle at all seven altars.','Great Sept of Baelor'],
  ['Find an unfolded letter and follow the trail of green ribbons.','Maegor’s Holdfast'],
  ['Board all ten docked ships and take the torn scraps to the harbour bell.','Blackwater Quays'],
  ['Help Wat finish a tray of tarts.','The Royal Kitchens'],
  ['Stand witness at a wedding.','The Royal Sept'],
  ['Ask Lark the Dyer to send up a wish.','The Great Square'],
  ['Record a tune on the harp.','The Queen’s Ballroom'],
  ['Greet one of the city’s cats. Look down by the stalls.','Fishmonger’s Square'],
  ['Play four tunes in the lairs and wake the wooden dragon.','The Dragonpit']
 ];
 let rows=tips.filter((t,j)=>!stock[j+1]),s=rows[i%rows.length];
 let a=[];
 if(s){
  a.push(['Mark '+s[1],()=>markFromStory(s[1])]);
  if(rows.length>1)a.push(['Another lead',()=>showPrizes(i+1)])
 }
 a.push(['Close the cabinet',resumeGame]);
 storyPanel('The Gull’s Nest   ·   '+list.length+' of 12','The cabinet',list.join('   ·   ')+(s?'\n\n'+s[0]:'\n\nEvery shelf is full. Mella has brought a chair so that people can see the top one.'),a)
}
function bowlNotes(){
 if(!ac)return;
 for(let [j,n] of [0,3,2,4,3,6,5,2,0].entries()){
  let hz=293.66*pow(2,[0,2,3,5,7,9,10][n]/12);
  for(let partial of [1,2.479,4.312])tone(hz*partial,ac.currentTime+j*.247,1.49,.085/partial,'sine',hz*partial,.004)
 }
}
function topItem(t){
 const k=t.extra;
 if(!['tides','letters','lodging','sunseat','souvenir','lampshade','tapestry','bowls'].includes(k))return false;
 const finish=['Close',resumeGame],a=[];
 if(k==='lodging'){
  for(let i of [3,0,1,2])a.push(['Rest until '+sunpresets[i].name.toLowerCase(),()=>{
   day=i;watchFraction=0;shadowDay=-1;changeShift();fullUntil=time+90;unlocks.rested=true;
   visitSite(townRooms[1].site);resumeGame();notify(sunpresets[i].name,'Well rested   ·   Faster running for 90 seconds');chime(.871)
  }])
 }else if(k==='letters'){postalPage();return true}
 else if(k==='souvenir'){showPrizes();return true}
 else if(k==='lampshade'||k==='tapestry'){
  let n=k==='lampshade'?'shade':'silk';
  const book=n==='shade'?panesInn.map(q=>q[0]):unlocks.moth?[...friezeNames,'The moth of Myr']:friezeNames;
  for(let [i,name] of book.entries())a.push([((unlocks[n]||0)===i?'✓  ':'')+name,()=>{
   unlocks[n]=i;
   storyPanel('The Gull’s Nest',name,(n==='shade'?'The apprentice wraps the glass in wool.':'The weaver ties a piece of cord around the little roll.')+' “Your room is just above the tavern, isn’t it? I’ll have it sent over.”',[
    ['See it in my room',()=>{let x=n==='shade'?2.178:-3.326,y=n==='shade'?1.41:-1.58;
     posAt(-32.21+y,9.019,155.4-x,n==='shade'?-2.12:-PI/2,n==='shade'?.397:.182);resumeGame()}],
    ['Walk back',()=>markFromStory('The Gull’s Nest')],finish
   ])
  }])
 }else if(k==='bowls'){
  a.push(['Play the bell tune',()=>{bowlNotes();resumeGame();notify('Seven copper bowls','A tune from the hill.')}]);
  a.push(['Find the ballroom harp',()=>markFromStory('The Queen’s Ballroom')])
 }else if(k==='tides'){
  a.push(['Turn the ship a quarter circle',()=>{unlocks.tide=((unlocks.tide||0)+1)%4;chime(.48);resumeGame()}]);
  a.push(['Read the harbour report',()=>storyPanel('Custom House','The tide-watcher','Ten berths taken. A boat tied off by the harbour bell. A shoal of mullet under the eastern stair and a great many men who were due at the warehouse standing at the end of the pier with pieces of string.',[['Mark the skiff',()=>markFromStory(sites[35].name)],finish])])
 }else if(k==='sunseat'){
  a.push(['Look over the market',()=>{posAt(-28.857,9.019,155.412,PI*.5,-.317,false,true);resumeGame()}]);
  a.push(['Read the letters',()=>postalPage()])
 }
 a.push(finish);storyPanel(roomName(t.x,t.y-1,t.z),t.title,t.text,a);return true
}
function lodgingEntry(entry){
 let n=prizes().filter(Boolean).length;
 let card=entry('The Gull’s Nest','Your room above the inn. '+n+' of 12 keepsakes on display. '+mailList().length+' letters by the window. Rest by the bed or visit the workshops to change the glass and the wall hanging.','Return home',()=>{visitSite(townRooms[1].site);targetSite=null;resumeGame()});
 more(card,'Walk home',()=>markFromStory('The Gull’s Nest'))
}
