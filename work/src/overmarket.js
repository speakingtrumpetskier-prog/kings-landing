// Five lofts over public buildings. The central room belongs to the player.
const townRooms=[],topRooms=[
 ['The Tide Office','Above the Custom House. Set the tidal dial or read the harbourmaster’s report.'],
 ['The Gull’s Nest','Your room above the Gilded Gull. Rest by the window or look at the growing collection beside the desk.'],
 ['The Glasshouse','Use the spiral of coloured glass above the Alchemists’ Guild to change the lamp in your room.'],
 ['The Loom Room','Above the Silk Exchange. Set the colours on the big loom and send the hanging back to your room.'],
 ['The Coppersmith’s Loft','Take the stairs in the shop on the Street of Steel and listen to a collection of tuned copper bowls.']
];
function registerLofts(){
 for(let j of [1,0,2,3,4]){
  const v=townRooms[j],[x,y,z]=v.stairHead;
  v.site=site(v.name,x,z,180-v.a/DEG,topRooms[j][1],'lodging',y,-4);
  v.site.topRoom=j
 }
}
function loftHere(x,y,z){
 for(let v of townRooms)if(y>v.y-.339&&y<v.y+v.h+.1&&inside(v.bounds,x,z))return v;
 return null
}
function atticTrip(P,s,a,b){
 if(a){
  let dest=a===b?s:{x:a.stairHead[0],y:a.y,z:a.stairHead[2]};
  let path=a.plan||(a.plan=floorPlan(a));
  let pts=path(P,dest);return pts?.length?{pts,task:a===b?'':a.down.label}:null
 }
 let [x,y,z]=b.stairBase;
 let route=firstLeg(P,{x,y,z,name:'Shop stairs'});
 if(route&&!route.task)route.task=b.up.label;
 return route
}
function dormer(X,Z,H,v,side){
 let last=-X+.114;
 const open=side===0?.803:1.27,top=H-.139,span=(X-.751)*.716;
 const colour=v.k===1?0xe6b581:0xe3cc9d;
 let W=2*span/3-.322;
 for(let i=-1;i<=1;i++){
  let x=i*span*2/3,edge=x-W/2,width=edge-last;
  wall(last+width/2,0,Z-.186,width,H,.425,colour,LIME);
  wall(x,0,Z-.184,W,open,.426,colour,STONE);
  let B=min(top,open+2.936),D=B-open;
  if(B<H-.02)box(x,B,Z-.18,W,H-B,.45,colour,LIME);
  box(x,open-.057,Z-.171,W+.186,.093,.669,cream,FLAGS);
  box(x,B-.121,Z-.17,W+.167,.128,.552,oak,OAK);
  for(let u of [-1,1]){
   let j=x+u*(W/2+.037);
   box(j,open-.03,Z-.172,.157,D+.09,.589,0x693f29,OAK);
   if(D>1.43)beam([j,open+D-.664,Z-.349],[j-.49*u,B-.101,Z-.349],.143,0xaa7b4a,OAK)
  }
  if(side===0){
   // Hand-carved shutters angled clear of the view.
   for(let s of [-1,1])at(x+s*W*.5,open,Z+.106,s*1.392,()=>{
    box(-s*.26,0,0,.586,D,.11,0x3c655f,OAK);
    for(let j of [.124,D-.231])box(-s*.26,j,0,.572,.108,.146,0x432918,OAK)
   });
   if(i!==0){
    let n=floor(W*4.71);
    for(let j=0;j<n;j++)rod([x-W*.5+(j+.5)*W/n,open,Z-.12],[x-W*.5+(j+.5)*W/n,open+.232,Z-.12],.024,brass,5);
    box(x,open+.228,Z-.12,W,.052,.056,brass,GILT)
   }
  }else{
   panel(x,open,Z-.16,W-.041,D-.137,0xa7805d,v.k===2?STAINED:GLASS);
   box(x,open,Z-.154,.067,D,.321,oak,OAK)
  }
  last=x+W/2
 }
 wall(last+(X-last)*.5,0,Z-.186,X-last,H,.42,colour,LIME)
}
function roomsAbove(W,D,h,kind,host){
 const X=W*.5,Z=D*.5,y=5.979,H=h-y,T=topRooms[kind];
 const v=townRooms[kind]={w:W,d:D,h:H,x:ox,y:oy+y,z:oz,a:ang,k:kind,name:T[0],host,bounds:worldRect(0,0,W,D),single:true,rise:0};
 const g=[-4.68,0,0,0,2.13][kind],door=-Z+.473;
 const up=v.stairBase=point(g,.13,door+1.538),down=v.stairHead=point(0,y,door+1.731);
 at(0,.132,0,0,()=>smallDoor(g,door,0,kind===1?carpBlue:wine));
 way(g,1.582,door+.23,'Upstairs  ·  '+v.name,...down,180-ang/DEG);
 v.up=links.at(-1);v.up.attic=true;
 at(0,y,0,0,()=>{
  box(0,-.16,0,W,.159,D,0xc59061,OAK);
  walkPlane(0,0,0,W,D,0,0,true).tenement=true;
  wall(0,0,-Z+.197,W,H,.438,0xe4c599,LIME);
  for(let j=-2;j<=2;j++){
   box(j*W*.23,0,-Z+.397,.19,H,.197,0x623b26,OAK);
   if(H>3.4)at(j*W*.196,0,-Z-.058,PI,()=>lancet(0,1.131,.046,.976,2.169,cream,0x574635,WINDOW))
  }
  dormer(X,Z,H,v,0);
  for(let k of [-1,1]){
   at(0,0,0,k*PI/2,()=>dormer(Z,X,H,v,k));
   for(let side of [-1,1])box(k*(X-.192),0,side*(Z-.21),.484,H,.515,0x724833,OAK)
  }
  for(let k of [-1,1]){
   box(0,H-.27,k*(Z-.37),W-.311,.276,.342,0x59321f,OAK);
   box(0,-.042,k*Z,W+.421,.224,.372,0x724625,OAK);
   box(k*X,-.042,0,.372,.224,D+.42,0x724625,OAK);
   if(H>3.05)box(0,3.076,k*(Z-.44),W-.44,.201,.226,0x774534,OAK)
  }
  for(let j=-2;j<=2;j++)box(j*W*.171,H-.206,0,.181,.204,D-.272,0x835535,OAK);
  if(H>3.18)hangingLights(0,.51,H-.24,.971,7);
  else lamp(-1.32,1.84,-Z+.81,.938);
  smallDoor(0,door,0,kind===1?carpBlue:wine);
  way(0,1.42,door+.234,'Downstairs  ·  '+host,...up,180-ang/DEG);
  v.down=links.at(-1);v.down.attic=true;
  light(0,min(H-.32,3.021),.581,10,[1.608,1.042,.66],false);
  if(kind===1)gullRoom(v,X,Z,H);
  else if(kind===0)tideRoom(v,X,Z,H);
  else if(kind===2)prismRoom(v,X,Z,H);
  else if(kind===3)weavingRoom(v,X,Z,H);
  else copperRoom(v,X,Z,H)
 })
}
function gullRoom(v,X,Z,H){
 rug(-.136,0,.155,6.34,5.631,true);
 bed(4.951,0,-2.854,2.149,true);
 exhibit(4.941,1.137,-1.748,'A bed above the market','There’s lavender under the pillow. On the bedside table Mella has left a little brass bell to call for breakfast.','lodging');
 table(3.192,0,-3.789,.871,1.028,.686);
 candle(3.343,.699,-3.939,.428,true);drum(3.088,.703,-3.622,.183,.046,11,brass,GILT);
 frustum(3.088,.744,-3.622,.157,.188,.051,12,carpGold,GILT);
 ball(3.088,.963,-3.622,.056,.069,.056,brass,8,5,GILT);
 // Furniture below the hanging, with space for objects acquired around town.
 bookcase(-5.827,0,-4.64,1.472,2.35);
 box(-3.309,.079,-4.291,3.391,1.625,.15,0x734125,OAK);
 for(let j of [0,.714,1.421]){
  box(-3.309,.139+j,-4.046,3.422,.109,.642,0x875631,OAK);
  box(-3.309,.218+j,-3.733,3.422,.041,.026,brass,GILT)
 }
 for(let i of [-1,1])box(-3.309+i*1.683,.012,-4.061,.111,1.733,.592,0x75391e,OAK);
 solid(-3.309,0,-4.07,3.512,1.693,.65);
 exhibit(-3.339,1.341,-3.677,'The cabinet','Mella keeps an empty shelf for every guest. It’s a small comfort to find a little more on it each evening.','souvenir');
 box(-3.326,2.074,-4.681,3.13,1.779,.151,0x784321,OAK);
 box(-3.326,2.133,-4.579,3.04,1.637,.108,brass,GILT);
 at(-5.856,0,-.099,PI/2,()=>hearth(0,0,0,2.848));
 table(-3.85,0,3.511,3.61,1.339,.84,true);
 parchment(-3.846,.851,3.58,1.246,.841);candle(-5.116,.857,3.341,.627,true);
 chair(-3.897,.01,2.248,0,true);
 exhibit(-3.771,1.32,3.174,'Letters at the window','A few sheets of paper have been folded under a glass weight. Through the window you can hear the fountain in the square.','letters');
 for(let j=0;j<3;j++)ball(-2.568,.976,3.474+j*.141,.119,.119,.119,[0xcf9952,0x464974,0x60875f][j],8,6,GILT);
 table(4.13,0,2.371,1.98,1.851,.81);feast(4.13,.816,2.371,1.97,1.8,true);
 chair(4.11,.016,1.152,0,true);chair(5.412,.016,2.338,-1.57,true);
 for(let i of [-1,1]){
  pot(i*5.952,0,4.06,1.51);
  box(i*2.05,0,4.212,.228,3.61,.236,oak,OAK);
  beam([i*2.061,3.588,4.197],[i*3.311,4.733,4.197],.132,oak,OAK);
  for(let j=0;j<7;j++){
   let t=j/6,x=(2.01+t*2.036)*i;
   let c=j%2?0x992d30:0xb04028;
   quad([x,3.42,4.133],[x+i*.381,3.436,4.127],[x+i*.716,1.19,4.39],[x+i*.46,1.289,4.21],c,LINEN)
  }
 }
 // A shaded box seat facing the square.
 box(0,.031,4.4,3.541,.453,.792,0x855836,OAK);
 for(let j=-1;j<=1;j++)ball(j*1.098,.512,4.372,.661,.127,.413,0x336566,10,5,BROCADE);
 solid(0,0,4.4,3.541,.611,.814);
 exhibit(0,1.14,4.018,'The window seat','At this height the roofs of the stalls make a striped carpet. Beyond the high houses, the towers catch the last light.','sunseat')
}
function tideRoom(v,X,Z,H){
 rug(0,0,.163,6.861,4.317);
 table(0,0,.771,4.389,2.996,.829,true);parchment(0,.853,.771,4.225,2.71);
 for(let i=0;i<7;i++){
  let x=i*.456-1.384;
  for(let j=0;j<=i;j++)box(x,.883,.132+.147*j,.194,.036,.106,0x493d3a)
 }
 loop(.071,.89,1.157,.929,.026,brass,34,GILT);
 for(let j=0;j<32;j++){
  let a=j*TAU/32;
  rod([.071+sin(a)*.863,.882,1.157+cos(a)*.86],[.071+sin(a)*.952,.884,1.157+cos(a)*.952],.015,brass,5)
 }
 exhibit(0,1.199,-.376,'The tidal dial','A paper ship marks the high tide. The tide-watcher has inked a thin line through the islands to show the deep channel.','tides');
 for(let s of [-1,1]){
  bookcase(3.799*s,0,-Z+.652,3.947,2.198);
  at(s*5.707,0,0,-s*PI/2,()=>{
   table(0,0,0,3.538,1.215,.73);
   for(let j=-3;j<=3;j++){
    let x=.432*j;
    rod([x,.819,-.23],[x,.821,.334],.082,cream,8,.082,LINEN,3);
    candle(x+.136,.735,-.391,.148)
   }
  });
  for(let i=0;i<3;i++)crate(s*5.308,.033,i*.739+2.217,.726,true)
 }
}
function prismRoom(v,X,Z,H){
 rug(0,0,0,8.657,6.371,true);
 let colors=[0x2ca884,0x4d76b2,0x964491,0xe97651,0xffb94c,0x892833];
 for(let i=0;i<18;i++){
  let a=TAU*i/18,r=2.96*(1-i*.032),x=r*sin(a),z=r*cos(a),h=3.179-.12*i;
  rod([x,H-.06,z],[x,h+.14,z],.017,brass);
  lathe(x,h,z,[[0,.001],[.318,.234],[.523,.117],[.712,.014]],6,colors[i%6],carpPaper);
  if(i%4===0)light(x,h,z,4.211,[.36+.162*i,1.73-.075*i,1.827],false)
 }
 for(let i of [-1,1]){
  bookcase(4.839*i,0,-Z+.672,4.78,3.29);
  at(6.289*i,0,0,-i*PI/2,()=>{
   table(0,0,0,6.33,1.346,.897);
   for(let j=0;j<16;j++)amphora(j*.376-2.73,.906,roll(-.33,.36),roll(.33,.871),colors[j%6])
  })
 }
 drum(0,.039,0,.771,.184,12,brass,GILT);
 lathe(0,.061,0,[[0,.66],[.182,.511],[.71,.295],[1.08,.789]],12,cream,FLAGS);
 drum(0,1.157,0,.711,.071,12,0x257869,GILT);
 loop(0,1.261,0,.526,.064,carpGold,24,GILT);
 roundSolid(0,0,0,.84,1.28);
 exhibit(0,1.651,0,'Sun in a bottle','Hold a coloured bead to the light. An apprentice offers to fit the colour you choose to the lantern above your bed.','lampshade')
}
function weavingRoom(v,X,Z,H){
 rug(0,0,.461,8.723,6.23,true);
 for(let s of [-1,1]){
  at(s*4.301,0,0,s<0?1.57:-1.57,()=>{
   wall(0,0,0,4.79,.16,1.287,oak,OAK);
   for(let k of [-1,1]){
    box(k*2.143,.095,0,.221,3.176,.275,oak,OAK);
    beam([k*2.16,.703,-.584],[k*2.16,1.532,.042],.21,oak,OAK)
   }
   for(let j=0;j<64;j++){
    let x=(j-31.5)*.0639;
    rod([x,.621,.062],[x,2.934,-.071],.009,j%5===0?0xf1b448:cream,4)
   }
   for(let y of [.55,1.359,2.931])rod([-2.387,y,.051],[2.388,y,.051],.111,0x704121,9,.119,OAK);
   for(let i=0;i<11;i++){
    let x=(i-5)*.357;
    quad([x-.18,1.337,.181],[x+.18,1.337,.181],[x+.18,.122,.557],[x-.18,.122,.557],canvasDyes[(i+(s>0?2:0))%canvasDyes.length],BROCADE)
   }
   for(let j=-3;j<=3;j++){
    drum(.579*j,.156,.624,.169,.321,10,canvasDyes[(j+4)%canvasDyes.length],LINEN);
    drum(.579*j,.458,.624,.186,.051,10,oak,OAK)
   }
   solid(0,.13,0,4.79,2.84,1.31);
   if(s<0)exhibit(0,1.473,.805,'The silk loom','There’s room at the edge for one last design. Choose a hanging to put in the frame above your cabinet.','tapestry')
  });
  pennon(3.96*s,4.34,-Z+.663,2.764,3.412,s<0?0x215956:wine)
 }
}
function copperRoom(v,X,Z,H){
 for(let s of [-1,1]){
  at(5.366*s,0,0,-1.571*s,()=>{
   table(0,0,0,6.63,1.319,.891);
   for(let j=0;j<8;j++)amphora(j*.771-2.614,.898,-.077,.792,j%2?0xc26b39:brass);
   brazierWall(-1.66,1.625,.18);brazierWall(1.66,1.625,.18)
  });
  for(let j=0;j<3;j++)barrel(s*(3.18+.93*j),0,-4.161,1,true)
 }
 rug(0,0,.355,5.873,4.913,true);
 table(0,0,.696,5.334,1.341,.802,true);
 for(let i=0;i<7;i++){
  let x=(i-3)*.69,r=.308-.017*i;
  frustum(x,.803,.711,r*.62,.231,r,14,0xbe7239,GILT,1);
  loop(x,1.034,.711,r,.018,carpGold,16,GILT);
  rod([x-.17,.819,.216],[x+.19,.819,.216],.018,oak,7);
  ball(x+.19,.825,.214,.055,.056,.055,cream,7,5)
 }
 exhibit(0,1.178,.352,'Seven copper bowls','The same seven notes as the bells in the sept. The smallest bowl is still warm from the furnace.','bowls')
}
