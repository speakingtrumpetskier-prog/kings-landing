function cityWalls(){
 newCircuit();
 seed=631740648; // Keep the ward layouts stable when the curtain wall changes.
}
function cityGate(g){
 let {x,z,a}=g,y=land(x,z);
 tile(x,z);at(x,y,z,a,()=>{
  gateway(0,-1.31,0,19.5,13.81,5.21,7.62,10.72,0xf0d3b3,STONE,0xffddbe,15,1.21);
  for(let s of [-1,1]){
   at(0,0,0,s===1?0:PI,()=>{
    battlement(0,12.48,2.09,11.43,.87,cream,STONE,1.97);
    box(0,10.94,2.65,20,.5,.47,cream,STONE,.94,32);
    arch(0,-1.24,2.74,8.83,11.35,.19,.29,0xc39061,STONE,15,1.25);
    eachSide(k=>{
     box(6.51*k,0,2.68,1.04,10.63,.71,0xc8b090,STONE);pennon(k*5.69,11.34,3.39,1.51,7.56,0xb96a17,0xffdf87);
     brazierWall(k*5.23,1.68,2.91,1.26)
    })
   });
   standing(3.45*s,.03,3.58,0,'Gold cloak');standing(4.41*s,.032,-3.52,PI,'Gate guard');
   box(s*3.57,.18,.47,.26,6.76,4.95,0xd0a077,OAK);
   for(let i=0;i<5;i++)box(s*3.57,.59+i*1.4,.47,.32,.13,5.03,iron);
   box(s*5.22,-1.24,0,3.42,2,.54,cream,STONE)
  }
  for(let j=-4;j<=4;j++){
   let t=8.63-.091*j*j;
   box(j*.71,t,.28,.17,2.29,.151,iron);frustum(j*.71,t-.48,.28,.008,.48,.14,5,iron)
  }
  box(0,8.72,.28,6.94,.194,.24,iron);
  torus(0,10.23,2.73,.59,.076,brass,15,GILT);
  mast(-3.97,12.56,-1.76,4.81,0xbc2a27,3.61)
 });
 site(g.name,g.inner[0],g.inner[1],-g.a/DEG,'The arch leads through the city wall. Enter the oak door in the left-hand tower from inside the city to walk the walls.','gate',null,5)
}
function townHouse(x,y,z,turn,w,d,h,name,kind,roof=1){
 tile(x,z);
 at(x,y,z,turn,()=>{
  const X=w/2,Z=d/2,A=1.32,head=5.77;
  let shell=worldRect(0,0,w,d);
  restricted.push(shell);civic.push({...shell,name});
  floorslab(0,.13,0,w,d,kind===2?cream:0xf0d9bf,kind===1?OAK:FLAGS,.3,true);
  const rich=kind===2||kind===3;
  const pl=rich?ivory:kind===4?0xc4b6ac:pick(plaster);
  eachSide(k=>{
   wall(k*(X-.19),-2.31,0,.39,head+2.31,d,pl,STONE);
   wall((X+A)*.5*k,-2.27,Z-.21,X-A,head+2.27,.46,pl,STONE);
   for(let j=0;j<3;j++){
    let p=(j-1)*d*.26;
    at(k*(X-.45),0,p,-k*PI/2,()=>lancet(0,1.49,.12,1.21,2.9,cream,rich?0xe3c098:0x98694c,rich?STAINED:GLASS));
    at(k*(X+.016),0,p,k*PI/2,()=>lancet(0,1.66,.066,1.29,2.92,cream,0x664636,GLASS))
   }
   for(let j=0;j<2;j++){
    let fx=k*(X-.96-j*(X-2.3)*.52);
    lancet(fx,1.48,Z+.13,1.14,2.68,rich?cream:0xb38361,0xd6a369,GLASS);
    box(fx,.13,Z+.11,.27,5.35,.33,0x704531,OAK);
    if(rich)pot(fx,.13,Z+.89,.94)
   }
   box(k*1.29,.14,Z-1.19,.16,3.31,2.03,0xf0c192,OAK);
   brazierWall(k*1.95,1.96,Z+.23,1.06)
  });
  wall(0,-2.3,-Z+.21,w,head+2.3,.43,pl,STONE);
  box(0,3.24,Z-.2,2.78,head-3.24,.45,pl,STONE);
  arch(0,.122,Z+.09,2.48,3.34,.31,.61,cream,STONE);
  box(0,5.4,0,w+.36,.29,d+.38,0x69402c,OAK);
  box(0,5.76,0,w-.32,.21,d-.25,0xba885a,OAK);
  for(let j=-2;j<=2;j++)box(0,5.27,j*d/5,w-.19,.38,.21,0x9a7a54,OAK);
  fixed(37561+kind,()=>roomsAbove(w,d,h,kind,name));
  pitchedRoof(w+.81,h,d+.83,3.38,rich?0x5c6867:0xffe5bc,rich?SLATE:TILE,roof);
  box(X*.57,h-1.04,-.33,.92,4.51,1,0xffeddd,STONE);box(X*.57,h+3.35,-.33,1.17,.28,1.24,cream,STONE);
  if(kind===1||kind===4)effects.push({type:'chimney',p:point(X*.57,h+3.67,-.33)});
  box(0,-.51,Z+.261,2.97,.64,.61,cream,STONE);
  walkPlane(0,.13,Z+.26,2.96,.61);
  if(kind===1||kind===4)shopShade(0,5.09,Z+.19,w-.43,2.11,kind===4?0x48545a:0x92352b);
  if(kind===1){
   panel(0,3.36,Z+.41,1.73,1.75,WHITE,WRITING);
   box(0,5.11,Z+.41,2.14,.14,.13,bronze)
  }
  // Hand-fitted interiors.
  if(kind===1){
   hearth(-2.99,.14,-Z+.87,3.51);
   table(3.52,.15,-2.79,4.13,1.06,1.08);barrel(5.11,.16,-Z+1.18,1.24,true);
   for(let i=0;i<5;i++)amphora(1.97+.73*i,1.23,-2.94,.61,pick(dye));
   for(let [x,z] of [[-3.9,1.9],[3.8,2.14],[-3.81,-1.51]]){
    table(x,.14,z,2.93,1.22,.81);feast(x,.95,z,2.93,1.22);
    eachSide(k=>{chair(x+k*.6,.14,z+1.07,PI,false,true);chair(x+k*.62,.14,z-1.06,0,false,true)})
   }
   standing(3.19,.15,-3.74,0,'Innkeeper','Mella',null,'sell');standing(-2.03,.14,.22,.98,'Sailor','Donnel');
   standing(-1.11,.14,.84,-2.11,'Minstrel','Tansy');standing(1.92,.14,1.29,-.85,'Cooper');
   exhibit(-3.98,1.14,2.4,'A game of knucklebones','A wine stain marks the spot where the dice came to rest. Three coppers have been pushed into a crack between the boards.','dice')
  }else if(kind===2){
   bookcase(-3.35,.14,-Z+.73,4.8,4.5);bookcase(3.37,.14,-Z+.73,4.85,4.45);
   rug(0,.13,0,8.33,6.83,true);table(0,.19,-1.24,5.89,1.83,.91,true);
   for(let j=0;j<8;j++){
    let c=pick([0x64cc89,0x94e679,0x3d805b]);
    amphora(-2.44+j*.68,1.11,-1.42,roll(.46,.91),c);candle(-2.41+j*.68,1.11,-.74,.29)
   }
   light(0,1.98,-.81,9,[.19,3.1,.74],false);
   eachSide(k=>{brazierWall(k*3.8,2.34,-Z+1.12);lamp(k*4.91,1.12,.38,1.2);table(4.9*k,.13,.4,1.47,1.22,.94)});
   standing(3.62,.16,-2.62,-.73,'Wisdom','Wisdom Muncel');standing(-3.42,.16,-.18,1.73,'Apprentice','Wyn');
   exhibit(-.21,1.29,-.29,'A green glass phial','The flask is empty. The light comes from the green glass itself. On the stopper a former apprentice has scratched the name of a ship.','phial')
  }else if(kind===3){
   rug(0,.14,0,w*.62,d*.73,true);table(0,.17,-1.42,5.31,1.34,.89,true);
   for(let j=0;j<9;j++){
    let x=-2.19+.55*j,c=pick(canvasDyes);
    rod([x,1.27,-1.91],[x,1.27,-.84],.22,c,9,.21,LINEN,3)
   }
   for(let j=0;j<6;j++)pennon(-4.8+j*1.87,5,-Z+.87,1.62,4.15,pick(canvasDyes));
   eachSide(s=>{
    pillar(s*4.42,.15,.48,.28,5.23,cream);
    table(s*4.72,.14,2.97,1.96,1.08,.81,true);candle(4.52*s,.96,3,.46,true);amphora(5.01*s,.96,3,.66,0x314b51)
   });
   standing(1,.19,-2.91,0,'Draper','Ellyn');standing(-3.16,.16,.66,.87,'Courtier','Janna');
   exhibit(0,1.3,-.62,'A bolt from Myr','One length of silk shows a different colour from either end of the room. The weaver was paid by the inch.','silk')
  }else if(kind===4){
   hearth(-2.48,.13,-Z+1.04,4.37);
   for(let i=0;i<3;i++)barrel(X-1.2,.15,i-2.74,1,true);
   table(3.26,.16,.04,3.6,1.11,.93);
   for(let j=0;j<6;j++){
    let u=1.9+j*.53;
    ball(u,1.31,0,.227,.214,.21,0x727476,8,5,GILT);
    drum(u,1.21,0,.247,.074,8,bronze,GILT)
   }
   for(let i=0;i<3;i++){
    let x=-4.33+1.34*i;
    drum(x,.11,.43,.489,.71,8,0xd1ae77,OAK);box(x,.82,.43,.81,.23,.36,iron,GILT)
   }
   standing(-2.48,.14,-.26,.02,'Smith','Olyvar',null,'forge');standing(3.61,.14,-1,-.82,'Apprentice','Pate');
   exhibit(-2.9,1.36,.93,'The master’s stamp','Each finished breastplate leaves the shop with a pair of tiny birds stamped beneath the collar. The two apprentices each claim to have drawn them.','stamp')
  }else{
   bookcase(0,.14,-Z+1,5.43,4.16);table(0,.16,0,4.2,1.27,.9,true);
   parchment(0,1.07,0,1.3,.89);candle(1.5,1.07,0,.45,true);chair(0,.19,-1.29,0,true);rug(0,.135,0,6.41,4.92);
   standing(2.6,.18,-1.35,-1.26,'Scribe','Pella');
   exhibit(0,1.32,.41,'The ward register','Births and deaths, ship arrivals, a list of absconded apprentices. A map on the flyleaf shows a narrow door in the rock beneath the Red Keep.','secret')
  }
 });
}
function openMarket(){
 playStone();
 tile(-15,156);at(-15,3.04,156,0,()=>{
  for(let k of [-1,1]){
   for(let j=0;j<4;j++){
    let x=k*(6.64+sin(j*2)*.77),z=j*5.8-9.48;
    market(x,0,z,-k*PI/2+roll(-.12,.12),k===-1?[5,2,6,0][j]:[4,1,0,3][j],pick(canvasDyes),k===1&&j===1?['Netty']:null,true);
    morningTrade.at(-1).regular=standing(x-k*3.37,0,z+.13,k*PI/2,'Shopper');
    if(j%2===0)barrel(x+.28,.02,z+2.06,1.11,true)
   }
   for(let j=-1;j<=1;j++)pot(k*11.21,0,j*4.31,.98);
   for(let j=0;j<3;j++){
    let z=11.3-j*13.13;
    box(k*8,0,z,.14,6.64,.14,0x683e27);
    box(k*8,6.52,z,.37,.17,.37,bronze,GILT)
   }
  }
  for(let j=0;j<3;j++){
   let z=11.3-j*13.13;
   cord([-8,6.45,z],[8,6.45,z],1.36,.027,0x473622,18);
   for(let i=0;i<23;i++){
    let x=-7.49+i*.68,h=6.45-1.34*(1-(x/8)**2);
    tri([x-.29,h,z],[x,h-roll(.63,1.14),z+.13],[x+.29,h,z],pick([0xce9c39,0x931d2c,0x215861,0xfadaa1]),LINEN)
   }
  }
  fountain(0,.01,-11.44,1.14,true);
  for(let j of [-1,1]){
   tree(j<0?-11.97:16.76,0,j<0?-12.25:-19.93,j<0?1.3:1.012,0);
   tree(j*13.38,0,11.92,1.29,1);pot(j*12.55,.02,12.5,1.24)
  }
  standing(1.16,.01,-7.42,0,'Courier','Lysa');standing(1.04,.01,6.25,PI,'Water carrier','Noll');standing(2.49,.02,5.31,-1.04,'Fisher','Jonnel');
  exhibit(-1.82,1.37,-8.95,'The mermaid’s bowl','There is a tradition among the fishwives. Throw the first clipped copper of the season into this bowl and your family will never have to swim home.','fish')
 });
 townHouse(-32.21,3.04,155.4,PI/2,14,10.6,11.46,'The Gilded Gull',1);
 townHouse(2.04,3.04,158.18,-PI/2,13.47,10.41,8.58,'Custom House',0);
 site('Fishmonger’s Square',-15,171.36,0,'Walk between the striped awnings to the fountain. The Gilded Gull is on the west side of the market.','market',null,2);
 site('The Gilded Gull',-28.38,155.44,-90,'A dockside inn. Talk to the innkeeper, sit for a game of dice or listen to the minstrel.','inn');
 site('Custom House',-1.54,158.21,90,'The clerk keeps the register of ships and an unusual drawing of the cliffs.','hall')
}
function openWards(){
 townHouse(-75,15.04,-85.36,0,17.63,11.53,11.7,'Alchemists’ Guild',2,3);
 townHouse(-87.56,13.06,82.81,PI/2,13.62,11.17,8.71,'The armourer’s shop',4);
 townHouse(147.36,12.06,-118.04,-PI/2,14.24,10.61,11.7,'The Silk Exchange',3);
 site('Street of Steel',-77.2,83,-88,'Follow the sound of the hammers to the smith’s shop.','craft');
 site('Alchemists’ Guild',-75,-70,0,'The green light in the windows comes from the apothecary’s table.','hall',null,4);
 site('Street of Silk',135,-118,90,'Cloth merchants sell dyed silks imported from across the Narrow Sea.','market');
 tile(-10,0);at(-10,10.02,0,0,()=>{
  fountain(0,.02,0,1.82,true);
  around(0,.01,0,15,8,(i)=>{
   if(i%2){tree(0,0,0,1.62);eachSide(s=>pot(s*2.24,0,0,1.16))}
   else{eachSide(s=>pillar(s*4.69,0,0,.48,4.94,ivory,STONE));box(0,4.91,0,11.2,.37,1.2,cream,STONE);pennon(-3.1,4.81,0,1.55,2.83,pick(canvasDyes))}
  });
  for(let k of [-1,1])for(let i=0;i<2;i++)market(12*k,.03,-4+i*8,-k*PI/2,ri(1,6),pick(canvasDyes));
  standing(5,.05,2.11,1.24,'Crier','Polliver');standing(6.62,.03,2.16,-1.24,'Gold cloak');standing(-5.31,.04,.81,-1.21,'Scribe','Ronnel');
  exhibit(-1.27,1.13,5.04,'The four roads','The old stone points upriver, downhill to the Mud Gate, uphill to the king and west towards the gods. The carving for the king has been recut several times.','roads')
 });
 site('The Great Square',-10,12.4,0,'Meet Lark the Dyer by the fountain and call for the Gilt Carp procession.','market',null,5);
 for(let [i,type] of [[5,3],[6,2],[11,5],[12,1],[13,4]]){
  let [x,z,r,y,name]=squares[i];tile(x,z);
  at(x,y+.023,z,0,()=>{
   fountain(0,0,0,roll(.67,1.14),i===6);
   around(0,0,0,r*.76,6,(j,a)=>{
    if(j%2){tree(0,0,0,roll(.95,1.22),j===1?1:0);pot(1.22,.03,.88)}
    else market(0,0,0,PI,type,pick(canvasDyes))
   },PI*.25);
   standing(3.46,.01,2.67,-.74,'Carter');standing(-3.21,.02,-2.74,.39,'Water carrier')
  });
  if(i===5||i===6||i===11)site(name,x,z+6.7,0,i===5?'Craftspeople sell leather and glazed pots in the western ward.':i===6?'A small square on the route between two of the northern gates.':'Turn uphill here to follow the steep street to the Red Keep.','market')
 }
}
function fleaBottom(){
 tile(83,-48);at(83,11.06,-48,0,()=>{
  for(let k of [-1,1])for(let j=0;j<3;j++){
   let X=k*(5.91+j*.55),Z=(j-1)*7.19;
   at(X,0,Z,-k*PI/2,()=>{
    let h=roll(6.4,10.5);
    eachSide(s=>wall(s*3.09,-.1,0,.21,3.6,5.51,0x988672,STONE));
    wall(0,-.27,-2.71,6.27,3.8,.23,0xcb9272,OAK);
    bunkShape(k,j,h);
    box(0,2.88,.4,6.87,.28,6.68,0x4b3424);
    pitchedRoof(7.01,h,7.16,1.68,0x866c54,SLATE,.24);

    if(k===1&&j===1){
     hearth(0,0,-2.16,2.48);table(0,0,1.44,4.32,1.07);for(let i=0;i<5;i++)crock(i*.67-1.57,.85,1.41,.92);
     standing(.05,.01,.53,0,'Pot cook','Bessa',null,'sell');exhibit(0,1.29,1.92,'The brown pot','A copper buys a bowl. Two buy bread to mop it up. A sign above the cook reads, “No questions during dinner.”','stew')
    }else{
     if(odds(.42)){table(0,0,-.21,2.4,1.09);feast(0,.83,-.21,2.4,1.09)}
     else bed(-1.69,0,-.63,1.06);
     crate(2.21,.01,-1.12,1.03,true);barrel(2.26,.01,-.11,.97,true);
     standing(.4,0,1.72,.05,pick(['Tanner','Cooper','Mender','Washerwoman']))
    }
    lamp(2.36,2.12,2.36,.96,true);pot(-1.92,.05,2.24,.78,false)
   })
  }
  for(let j=0;j<4;j++){
   let z=j*4.79-6.72;
   cord([-3,5,z],[3,5.42,z+.4],.74,.021,0x432b1d);
   for(let i=-2;i<=2;i++)panel(i*.84,3.34+.31*(i/2)**2+i*.056,z+.27,.72,1.116,pick([0xa77b54,0x975558,0xb6a688,0x485e54]),LINEN)
  }
  for(let j=-3;j<=3;j++)box(j*.74,0,0,.67,.071,1.23,0xb29675,OAK);
  standing(-.97,.011,3.19,.47,'Messenger','Dilly');fixed(8463,extraAlleys)
 });
 site('Flea Bottom',82.8,-36.61,0,'Clotheslines hang over a narrow row of lodgings and a stall selling bowls of brown.','alley')
}
function buildCity(){
 fixed(225,()=>{
  cityWalls();openMarket();openWards();fleaBottom();
  if(typeof dressStreets==='function')dressStreets();
  if(typeof greenery==='function')greenery();country();fixed(713085,()=>gradeStreets());passages();gardensBetween();reservoir();fixed(77843,buildNeedleYard);fixed(790149,dyersCourt)
 })
}
