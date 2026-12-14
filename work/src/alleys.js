// Pigrun Alley. High timber rooms share a public kitchen below.
// The lanes and plank crossings preserve the original ground surface.
const bunks=[],neighbours=[];
const roomWorkers=[
 ['A room over the yard','Leek','Cobbler','The boy downstairs asked me to make him a pair of shoes that leave no prints. I told him to start by keeping out of the gutter.'],
 ['The rope loft','Nan Stave','Washerwoman','That white sheet outside has been on the line for three days. The moment I bring it in someone lights a fire underneath it.'],
 ['The lamp attic','Bill Keys','Lamplighter','I rent the window from the old man. In summer I rent him the shade back.'],
 ['The quilt room','Eda Cole','Mender','The dark blue square there was a banner once. If you lift up the fold you can see the lion’s paw.'],
 ['Above the brown pot','Pickle','Cooper','Bessa gives me a bowl a day to keep her casks tight. I give her back half so I can afford my bed.'],
 ['The rook’s nest','Tin Jay','Messenger','You can cross half the ward on the roofs. The other half you cross in doorways, waiting for the dogs to stop barking.']
];
function garretHere(x,y,z){
 if(x<69||x>97||y<14.124||y>21.47||z< -61||z> -35)return;
 return bunks.find(q=>inside(q,x,z,.016)&&y<q.top)
}
function bunkShape(k,j,h){
 const index=k>0?j+3:j,con=roomWorkers[index],L=3.37;
 fixed(33228+index*114,()=>{
  const v=worldRect(0,.43,6.771,6.522);
  v.y=oy+L;v.top=oy+h;v.name=con[0];bunks.push(v);
  const plaster=pick([0xba966e,0xc7ad8c,0xd5a97a,0xb58f71,0xdfb993]),wood=0x644632;
  box(0,3.04,.43,6.78,h-3.04,6.53,plaster,LIME,.67,1);
  const front=3.709;
  box(0,3.041,front,6.78,1.381,.14,plaster,LIME);
  box(0,5.741,front,6.78,h-5.74,.14,plaster,LIME);
  for(let u of [-1,1]){
   box(3.173*u,4.419,front,.43,1.324,.14,plaster,LIME);
   box(1.714*u,4.419,front,1.271,1.324,.14,plaster,LIME);
   box(3.204*u,.011,2.674,.244,3.169,.245,wood,OAK);
   beam([3.204*u,1.724,2.674],[3.204*u,3.019,3.944],.189,wood,OAK);
   beam([3.204*u,1.947,2.674],[2.188*u,3.019,2.674],.179,wood,OAK);
   for(let v of [.18,.358,1.81,2.644])box(3.204*u,v,2.674,.269,.077,.263,0x443028);
   solid(3.218*u,L-.037,.416,.352,h-L,6.671);
   solid(0,L-.037,.442+3.108*u,6.64,h-L,.249);
   {
    let x=2.651*u,text=pick([0x7e5344,0x516362,0x584334]);
    panel(x,4.387,3.808,.59,1.383,text,OAK);
    box(x,4.293,3.843,.678,.118,.164,oak);
    box(x,5.656,3.853,.672,.18,.17,oak);
    beam([x-.268,4.466,3.925],[x+.259,5.658,3.925],.08,wood)
   }
   box(1.19*u,4.238,3.866,.186,1.681,.24,wood,OAK);
   box(.932*u+.881*u,4.35,3.892,1.014,1.324,.119,0x8b6342,OAK);
   for(let b of [4.57,5.469])box(1.81*u,b,3.956,1.074,.096,.053,iron);
   box(3.116*u,3.074,3.799,.186,h-3,.194,wood,OAK)
  }
  for(let i=0;i<3;i++){
   let x=(-1+i)*.716;
   box(x,4.367,3.742,.057,1.453,.078,wood);
   box(x,4.488,3.74,.025,1.348,.081,0x302521)
  }
  box(0,4.253,3.722,2.729,.152,.497,wood,OAK);
  box(0,5.694,3.755,2.489,.16,.324,wood,OAK);
  box(0,5.293,3.737,2.37,.071,.076,wood);
  box(0,3.073,3.79,6.78,.22,.269,wood,OAK);
  for(let i=-3;i<=3;i++){
   box(i*.93,2.646,3.241,.157,.31,1.775,wood,OAK);
   beam([i*.93,2.49,2.661],[i*.93,2.969,3.749],.132,wood,OAK)
  }
  box(0,L-.194,.48,6.741,.192,6.353,0xbf8a52,OAK);
  walkPlane(0,L,.47,6.529,6.284,0,0,true).tenement=true;
  // Each ladder is a pair of local points in different coordinate frames.
  const ladderX=-2.61,bottom=point(-1.52,0,index===4?2.692:1.057),upper=point(-1.44,L,1.193);
  for(let s of [-1,1])rod([ladderX+s*.32,.06,1.787],[ladderX+s*.32,3.061,1.102],.058,0xbf895c,7,.053,OAK);
  for(let i=0;i<10;i++)box(ladderX,.229+.285*i,1.743-i*.064,.68,.071,.138,0xad774e,OAK);
  box(ladderX,2.853,1.086,1.017,.202,1.06,wood,OAK);
  box(ladderX,L+.013,1.095,.923,.076,1.105,wood,OAK);
  eachSide(s=>box(ladderX,L+.088,1.086+s*.461,.948,.052,.067,iron));
  torus(ladderX+.324,L+.191,1.075,.113,.02,iron,10);
  way(ladderX,1.487,1.467,'Up to '+v.name.toLowerCase(),...upper,63-ang/DEG);
  v.up=links.at(-1);v.up.bunk=v;
  way(ladderX,L+.721,1.106,'Down to Pigrun Alley',...bottom,161-ang/DEG);
  v.down=links.at(-1);v.down.bunk=v;
  at(0,L,0,0,()=>{
   const bedding=pick([0x975033,0x815035,0x505746,0x3a5262]);
   for(let j=0;j<6;j++)box(0,h-L-.156,-2.37+j*1.143,6.43,.141,.125,wood,OAK);
   for(let a of [-1,1]){
    for(let i=0;i<3;i++)box(a*3.047,0,-2.284+i*2.75,.169,h-L,.163,wood,OAK);
    bed(a*2.033,0,-1.221,1.049);
    box(a*2.033,.712,-.772,1.069,.087,.881,bedding,LINEN)
   }
   if(index===3)for(let j=0;j<5;j++)for(let l=0;l<4;l++){
    box(-2.448+.212*j,.8,-1.123+.194*l,.212,.022,.197,[0x315569,wine,0xad8856,0x433332][(j+l*3)%4],BROCADE)
   }
   crate(2.406,0,1.662,.963,true);candle(2.302,.739,1.863,.307,true);
   box(.89,0,2.773,1.92,.073,.695,wood,OAK);
   for(let i=0;i<4;i++)amphora(.181+i*.453,.071,2.761,.637);
   lamp(-2.631,1.813,-1.156,.771,true);
   if(index%2===1){
    cord([-2.91,2.611,-1.254],[2.868,2.59,-1.254],.16,.016,oak,7);
    for(let j=0;j<3;j++)panel(-2.45+j*1.019,1.793+j*.075,-1.252,.812,.701,0x977461,LINEN)
   }
   let npc=standing(.017,.008,-.678,.39,con[2],con[1],con[3]);
   neighbours.push(stationary.pop())
  })
 })
}
function extraAlleys(){
 const wood=0x634831;
 // The hard-packed lane has a narrow open drain with two plank crossings.
 for(let k of [-1,1]){
  for(let j=0;j<36;j++){
   let z=-11.49+j*.659,u=k*(.281+.026*sin(j));
   box(u,-.02,z,.146,.089+.026*sin(j*3),.632,0x827267,STONE);
   box(k*1.775,-.128,z,2.83,.151,.657,0x987650,EARTH)
  }
  for(let j=0;j<6;j++){
   let z=j*3.641-9.406,x=(2.79+.153*sin(j))*k;
   if(j%2===1){amphora(x,0,z,1.127,0x84482b);crate(x+k*.413,.038,z+.302,.694)}
   else if(k<0)barrel(x,.029,z,1.122)
  }
  for(let j=0;j<68;j++){
   let u=roll(.51,3.395)*k,v=roll(-10.33,10.46),s=roll(.017,.114),col=pick([0x796347,0x846038,0xb68a45,0x68533a,0x7b6b51,0xa78861]);
   if(j%4)ball(u,.027,v,s,.027,s*1.28,col,5,3,0,.23);
   else for(let i=-2;i<=2;i++)rod([u,.044,v+i*.018],[u+roll(-.28,.28),.043,v+roll(.06,.439)],.008,0xc9a255,4)
  }
 }
 for(let j=0;j<19;j++)box(0,-.02,j*1.243-11.221,.477,.044,1.256,0x655039,OAK);
 for(let i=0;i<3;i++)for(let k=-2;k<=2;k++){
  box(0,.052,(i-1)*7.129+k*.256,1.926,.071,.244,0xa67a4c,OAK);
  for(let s of [-1,1])drum(.479*s,.123,(i-1)*7.129+k*.256,.022,.008,5,iron)
 }
 for(let s of [-1,1]){
  let x=3.197*s,z=10.587;
  box(x,.04,z,.221,4.11,.209,0x563a2b,OAK);
  for(let v of [.161,2.41,3.781])box(x,v,z,.251,.126,.253,iron);
  box(x,2.178,z+.21,.097,.065,.55,iron);
  lamp(x,1.782,z+.479,.838,true);
  beam([x,2.44,z],[1.792*s,3.312,z],.191,wood,OAK);
  barrel(x+.431*s,0,z+.04,.981);
  crate(x+.333*s,.026,z-.927,1.12);
  crate(x+.292*s,.898,z-.931,.88)
 }
 box(0,3.31,10.595,6.872,.207,.281,wood,OAK);
 // Torn cloth and a wooden pig mark the turn to the pot.
 cord([-3.221,4.061,10.729],[3.194,4.04,10.551],.279,.024,oak,9);
 for(let j=-4;j<=4;j++){
  let x=j*.668,y=3.795+.013*j*j;
  quad([x-.308,y,10.73],[x+.317,y,10.73],[x+.181,y-.388,10.79],[x-.143,y-.532,10.81],j%2?0x8a4435:0xd19b50,LINEN,1,1)
 }
 at(2.444,2.442,10.819,0,()=>{
  for(let j=-1;j<=1;j++)box(0,.262*j,0,1.203,.257,.131,0x78402c,OAK);
  for(let j of [-1,1])rod([j*.431,.274,0],[j*.404,.984,-.183],.024,iron,6);
  ball(0,.094,.084,.38,.18,.061,0xe3ac71,9,5);ball(-.338,.113,.088,.146,.13,.081,0xd99658,7,4);
  box(-.478,.023,.106,.114,.103,.106,0xb96c4d);ball(-.358,.128,.165,.021,.025,.023,ink,6,4);
  for(let j of [-1,1])box(j*.201,-.172,.114,.096,.18,.053,0xe3ac71)
 });
 at(4.694,.021,-.006,-PI/2,()=>{
  box(0,2.811,1.012,5.29,.136,.199,0x482d21);
  for(let i=-4;i<=4;i++){
   let x=i*.499,z=1+sin(i*3.61)*.093,h=roll(.26,.531);
   rod([x,2.87,z],[x,2.541-h,z],.016,iron,5);
   if(i%3){rod([x,2.761,z],[x+.059,2.571-h,z],.077,0x6b301f,7,.068);rod([x+.059,2.571-h,z],[x+.077,2.648-h,z],.09,0x96553c,7)}
   else{drum(x,2.228-h,z,.151,.228,8,0x492e23);torus(x,2.522-h,z,.158,.021,iron,9)}
  }
  lathe(.037,.846,-.376,[[0,.246],[.1,.377],[.316,.402],[.452,.351],[.482,.426]],14,0x342c28,GILT);
  drum(.037,1.281,-.376,.396,.029,15,0x784023);
  rod([-.046,1.284,-.376],[-.366,1.974,-.211],.039,oak,6);
  for(let j=0;j<15;j++){let a=2.399*j,d=roll(.032,.335);ball(.037+d*sin(a),1.313,-.376+d*cos(a),.061,.022,.059,pick([0xb3733d,0x665629,0x974621]),5,3)}
  effects.push({type:'steam',p:point(.037,1.318,-.376)});
  for(let k of [-1,1])for(let i=0;i<4;i++)ball(k*(.72+.195*i),.957,-.628,.156,.112,.137,0xb67732,7,4);
 })
}
function houseNeighbours(){
 fixed(549912,()=>{
  for(let o of neighbours){people.push(o);stationary.push(o);assignFace(o,people.length)}
  walkRoute('Pigrun Alley',[[83,-59.81],[83,-35.25]],10,['Messenger','Washerwoman','Tanner','Mender','Labourer','Water carrier','Cooper'],false,11.097);
  for(let j=0;j<8;j++){
   const w=highWalks[j];let b=people.length;
   let ends=w.ends.map(d=>[d.x+d.dx*3.401,d.z+d.dz*3.401]);
   walkRoute(w.name,ends,w.len>44?2:1,['Gold cloak'],false,w.y);
   for(let i=b;i<people.length;i++){people[i].lane*=.289;people[i].speed=.87+hash(i,32)*.312;updateWalker(people[i],0,true)}
  }
 })
}
function bunkRoute(P,s,a,b){
 if(a){
  if(a===b)return wallLine(P,s,'');
  let q=a.down,p=nearStable(q.x,q.z,a.y,2);
  return wallLine(P,{x:p[0],y:p[1],z:p[2]},q.label)
 }
 let q=b.up,p=nearStable(q.x,q.z,11.06,2);
 let leg=ordinaryLeg(P,{x:p[0],y:p[1],z:p[2],name:'Pigrun Alley'});
 if(leg&&!leg.task)leg.task=q.label;
 return leg
}
