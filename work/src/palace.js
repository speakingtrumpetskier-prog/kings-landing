// The rooms share actual thresholds with the courtyards. All floors are traversable.
function suite(w,d,h,entry,top,towers=0){
 const X=w/2,Z=d/2;
 if(w===31&&ox===217)kitchenEntrySlab();else floorslab(0,.09,0,w,d,ivory,FLAGS);
 gateway(0,0,Z-.34,w,h,.74,entry,min(h*.82,entry*1.65),redLight,RED,ivory,13,1.23);
 wall(0,0,-Z+.36,w,h,.81,roseStone,RED);
 eachSide(s=>{
  wall(s*(X-.37),0,0,.76,h,d-.84,roseStone,RED);
  box(s*(X-.9),.25,0,.5,.24,d-1.18,paleRose,STONE);
  box(s*(X-.88),h-1,0,.42,.38,d-1.31,cream,STONE);
  for(let j=0;j<3;j++){
   const z=(j-1)*d*.293;
   at((X-.81)*s,0,z,-PI/2*s,()=>lancet(0,2,0,1.97,min(h-3.29,4.8),ivory,0xd2a66f,j===1?STAINED:GLASS,1));
   at(X*s,0,z,PI/2*s,()=>lancet(0,2,0,1.88,min(h-3.19,4.87),paleRose,0x817161,GLASS));
   if(j!==1)brazierWall(s*(X-1.38),1.56,z+1.7);
  }
  if(towers)for(let k of [-1,1]){
   turret((X-.5)*s,0,(Z-1)*k,towers,top+3.38,RED,WHITE,1.47,true);
   roundSolid((X-.5)*s,0,(Z-1)*k,towers,top+6)
  }
  pennon(s*(entry*.5+1.87),h-.3,Z+.48,1.34,h*.58,wine)
 });
 box(0,h,0,w+.27,.38,d+.31,0xad836f,OAK);
 for(let j=-2;j<=2;j++){
  box(0,h-.42,j*d/5,w-.82,.49,.38,0x704d31,OAK);
  eachSide(s=>beam([s*(X-.81),h-2.6,j*d/5],[s*(X-3),h-.38,j*d/5],.29,0x623c29))
 }
 if(top>16)fixed(483+round(top),()=>makeWing(w,d,h,top));
 else if(top>h+.84){
  box(0,h+.36,0,w,top-h,d,roseStone,RED);
  for(let j=0;j<floor((top-h)/4);j++)for(let k of [-1,1]){
   at(0,h+j*4,0,k===1?0:PI,()=>{
    for(let i=-2;i<=2;i++)lancet(i*w*.171,1.23,Z+.03,1.04,2.43,paleRose,0xa79270,WINDOW);
    box(0,.51,Z,w+.34,.27,.61,paleRose,STONE)
   });
   at(0,h+j*4,0,k*PI/2,()=>{
    for(let i=-2;i<=2;i++)panel(i*d*.159,1.35,X+.03,.69,2.21,0xab9788,GLASS)
   })
  }
 }
 box(0,top+.22,0,w+.61,.51,d+.61,paleRose,STONE);
 pitchedRoof(w+.92,top+.7,d+.92,4.51,0xe2b094,TILE,min(w,d)*.32)
}
function parchment(x,y,z,w=.84,d=.52){
 carpet(x,y+.016,z,w,d,0xe5c187);
 eachSide(s=>rod([x+s*w/2,y+.045,z-d*.54],[x+s*w/2,y+.045,z+d*.54],.046,cream,8,.046,0,3));
 for(let i=0;i<5;i++)carpet(x,y+.019,z+d*(i-2)/7,w*roll(.52,.79),.011,0x855f3c);
 drum(x+w*.29,y+.023,z+d*.31,.057,.014,7,0x983523)
}
function hearth(x,y,z,w){
 at(x,y,z,0,()=>{
  box(0,0,0,3.63,5.55,.87,cream,STONE);
  box(0,2.95,.29,4.13,.21,1.24,ivory,FLAGS);
  archFill(0,.1,.46,2.62,2.63,0x241c19);arch(0,.09,.55,2.61,2.59,.27,.69,paleRose,STONE);
  box(0,0,.74,3.71,.21,1.56,cream,STONE);
  for(let j=0;j<6;j++){
   let x=j*.29-.8;
   rod([x-.3,.31,.46],[x+.22,.4,1.17],.148,0x443122,8,.12,0,3);
   frustum(x,.39,.78,.247,roll(.48,1.04),.004,6,j%2?0xffc045:0xff741e,FLAME);
   if(j%2)candle(x,3.17,.7,.31)
  }
  light(0,1.14,1.36,8.4,[2.9,1.24,.44]);solid(0,0,.38,3.7,3.13,1.61)
 },w/3.63)
}
function castleRooms(){
 // The Small Council.
 tile(140,59);at(140,KEEP+.095,59,0,()=>{
  suite(22,18,8.56,3.49,9.14,1.57);rug(0,.09,0,13,9.63,true);
  table(0,.12,0,9.2,2.72,.97,true);
  for(let j=0;j<3;j++){
   let x=(j-1)*2.78;eachSide(s=>{
    chair(x,.13,s*2.1,s<0?0:PI,true);parchment(x,1.1,s*.79);
    drum(x+.78,1.09,s*.83,.123,.25,9,brass,GILT)
   });
   for(let i=-1;i<=1;i++)candle(x+.21*i,1.1,0,i===0?.54:.34,i===0)
  }
  chair(-5.18,.12,0,PI/2,true);
  for(let j=0;j<4;j++){
   let z=-5.63+j*3.61;
   eachSide(s=>pillar(s*7.61,.1,z,.32,8.34,cream,FLAGS));
  }
  hearth(0,.08,-7.97,4.19);
  eachSide(s=>{bookcase(4.61*s,.09,-7.63,3.68,4.83);pennon(4.72*s,7.82,-7,1.59,2.63,0x732438);amphora(s*5.4,.09,6.34,1.46,0x254543)});
  standing(3.84,.13,2.62,-2.62,'Clerk','Cley');standing(-5.81,.13,-1.44,1.07,'Courtier','Lady Melarra');
  exhibit(0,1.26,1.3,'The council ledger','Forty casks of sweet wine were charged to the city watch. The entry has been scraped away and replaced in a lighter hand with “lamp oil.” A dab of violet wax still clings to the vellum.','seal');
  exhibit(-4.86,1.21,-6.84,'A shelf of precedents','A child has drawn a little ship in the margin beside each royal decree about harbour dues.');
 });
 // The fortified royal residence and raised bridge.
 tile(141,127);at(141,KEEP+.1,128,PI,()=>{
  box(0,-.01,0,26,2,23,0xc48873,RED);solid(0,.01,-.51,26,1.95,21.73);
  walkPlane(0,1.99,0,26,23);
  steps(0,0,13.99,4.49,5,1.99,12,0xbb976c,OAK,true);
  eachSide(k=>{
   for(let j=0;j<5;j++){
    let t=11.64+j*1.6;
    box(k*(4.6+j*1.31),.014,t,3.4,.048,1.83,0x322220);
   }
   for(let j=0;j<16;j++){
    let p=k*(3.01+j*.626);
    frustum(p,0,12.01,.102,1.1,.01,7,iron,GILT)
   }
   rod([2.4*k,5.23,11.47],[2.44*k,.97,16.4],.059,iron,7);
   standing(3.69*k,.012,16.93,0,'Kingsguard');
  });
  at(0,1.99,0,0,()=>{
   suite(25,22,8.28,3.48,17.26,2.49);
   wall(0,.09,-.52,.54,8.16,10.95,roseStone,RED);
   eachSide(k=>{
    rug(k*6,.09,-1.5,7.81,11.32,true);
    hearth(k*5.81,.09,-9.76,3.9);
    for(let j=-1;j<=1;j++)pot(k*(6.51+j*1.54),.14,8.8,.94)
   });
   bed(6.2,.13,-4.21,2.71,true);
   eachSide(k=>{table(6.2+2.39*k,.12,-4.61,1.04,.95,.88,true);candle(6.2+2.39*k,1,-4.61,.48,true)});
   table(8.03,.12,3.1,2.4,.96,.91,true);chair(8.31,.15,4.24,PI,true);amphora(7.41,1.03,3.1,.52,0x365249);parchment(8.38,1.03,3.05);
   table(-5.9,.12,.6,5.71,1.59,.88,true);feast(-5.9,1.01,.6,5.71,1.59,true);
   eachSide(k=>{chair(-5.92+k*1.45,.12,-.82,0,true);chair(-5.92+k*1.45,.12,2,PI,true)});
   bookcase(-2.95,.1,-9.39,2.23,3.29);
   standing(-8.51,.12,2.31,2.4,'Handmaid','Dalla');standing(2,.12,6.7,-1.96,'Steward','Mory');
   exhibit(8.28,1.25,3.24,'A letter left unfolded','“Tie the green ribbon to the branch nearest the fishpond. If the raven has returned I shall know by supper.” No signature.','letter');
   way(-7,1.41,-8.53,'Find the concealed stair',169.8,KEEP+.12,133.4,90,'A narrow stair opens out beneath the upper ward.')
  })
 });
 // Tower of the Hand, with an open library and map table.
 tile(182,55);at(183,UPPER+.08,56,0,()=>{
  suite(22,22,9.1,3.86,24.21,2.32);
  mast(0,29.24,0,5.35,wine,3.8);rug(0,.09,0,12.1,14.94,true);
  bookcase(0,.095,-9.76,12.81,5.42);
  for(let s of [-1,1]){
   at(s*8.76,0,0,-PI/2*s,()=>{bookcase(0,.095,0,10,3.25);box(0,3.43,0,11,.12,1.13,paleRose,STONE)});
   for(let j=0;j<3;j++)pillar(s*6.72,.09,(j-1)*6.11,.48,9,ivory,FLAGS);
   lamp(5.13*s,1.1,8.22,1.22);table(5.13*s,.1,8.22,1.19,1.03,.99,true)
  }
  table(0,.11,0,6.38,3.22,.94,true);
  carpet(0,1.065,0,5.8,2.84,0xd7b06e);
  for(let i=0;i<76;i++)rng(); // retain the original court and guard seeds
  fixed(292918,pearlCutter);
  eachSide(k=>{parchment(k*2.28,1.165,1.07);chair(k*1.54,.12,-2.31,0,true);candle(k*2.86,1.173,0,.48,true)});
  standing(-3.71,.12,-1.33,1.33,'Scribe','Merlon');
  exhibit(0,1.27,1.61,'The Hand’s map','The hills are carved from cork and the river is a length of blue silk. A small ivory horse stands outside the Lion Gate. It has a chipped ear.','map');
  way(5.71,1.71,-8.46,'Climb to the rookery',241.8,UPPER+.05,43.9,-46,'A covered walk brings you to the north court.')
 });
}
function royalGrounds(){
 tile(217,51);at(216,UPPER+.015,53,0,()=>{
  for(let i of [-1,1]){
   for(let j of [-1,1]){
    let x=i*10.3,z=j*9.1;
    box(x,.01,z,13,.37,10,cream,STONE);carpet(x,.398,z,12.43,9.51,0xb3cc7a,MEADOW);walkPlane(x,.4,z,13,10);
    for(let k=0;k<4;k++)tree(x+(k%2?1:-1)*4.5,.41,z+(k>1?1:-1)*3.2,roll(.8,1.39),1);
    for(let k=0;k<9;k++)pot(x-5+k*1.19,.43,z-3.93,.91)
   }
  }
  drum(0,0,0,4,.46,20,cream,STONE);drum(0,.463,0,3.64,.07,20,0x8c9949,MEADOW);
  roundSolid(0,0,0,3.74,.63);tree(0,.51,0,2.31,3);
  oracleOak();detail(2,()=>fixed(496114,woodSmoke));light(2.252,2.131,3.291,6.91,[1.251,.693,.28],false);light(-2.19,3.993,-.551,6.205,[.961,.501,.264],false);fountain(8.82,.03,0,.93);
  fixed(6101,()=>{
   for(let k=0;k<16;k++){
    let a=2.36*k;
    ball(8.82+.152*cos(a)*sin(k),.766+.044*cos(k),2.272+.149*sin(a),.045,.046,.054,0xd2a568,6,4)
   }
   exhibit(8.82,1.026,2.168,'Bread for the carp','Ormund leaves a crust on the rim of the fountain. The fish come to the south side at the first sound of crumbs hitting the water.','carp')
  });
  for(let j of [-1,1]){box(j*6,.4,.053,.95,.23,3.2,cream,FLAGS);solid(j*6,0,0,.95,.63,3.2)}
  exhibit(2.84,1.51,1.12,'The heart tree','Seven knots have been tied into a green ribbon. A pale feather is pinned beneath the last one.','ribbon');
  standing(-3.1,0,5.57,2.16,'Gardener','Ormund');standing(12.29,0,1.57,-2.02,'Handmaid','Beth');
  way(24.41,1.34,-8.84,'Take the gallery to the Hand’s library',188.22,52.22,48.18,168)
 });
 tile(214,130);at(217,UPPER,130,PI,()=>{
  suite(31,17,8.8,3.47,10.21,1.69);
  fixed(4445,greatRange);for(let k=0;k<12;k++)rng();
  for(let i of [-1,1]){
   table(6.2*i,.12,0,8.26,1.8,.86);fixed(29492+i,()=>kitchenBench(i));
   for(let k=0;k<2;k++){let X=(i<0?-8.78:8.11)+k*1.013*i;chair(X,.13,-1.54,0,false,true);chair(X,.13,1.59,PI,false,true)}
  }
  for(let i=0;i<6;i++){barrel(12.42,.1,i*1.22-3.62,1.21,true);crate(13.62,.09,i*1.22-3.62,1,true)}
  standing(-5.74,.13,-4.51,PI,'Cook','Wat','The feast will be cold before they finish deciding who sits near the king.','sell');
  standing(3.72,.13,3.43,-1,'Steward','Bors');standing(5.39,.13,-1.294,0,'Baker');
  exhibit(-8.39,1.37,1.1,'The kitchen slate','One swan, four dozen trout, two barrels of bitter oranges. A neat hand has added, “His lordship’s pie. Again.”')
 });
 for(let j=0;j<5;j++){tree(189+j*10.9,UPPER,145.8,.8,1);pot(191+j*10.9,UPPER,145.7,1.22)}
 for(let j=0;j<7;j++){lamp(171+j*11,UPPER+.42,150.14,1.04);box(171+j*11,UPPER,150.14,.62,.44,.67,cream,RED)}
 way(194,53.4,149.16,'Climb the river wall',194,64.08,152,178);
 way(194,65.38,152,'Descend to the river walk',194,52.06,148.6,0)
}
function vaults(){
 tile(185,122);at(188.5,KEEP+.061,120.27,-PI/2,()=>{
  // The west face opens below the river walk.
  floorslab(0,.046,0,35.5,48.25,0x837668,STONE,.08);
  gateway(0,.05,23.63,35.43,7.63,1.14,4.71,5.68,0x974f43,RED,paleRose,11,1.38);
  for(let j=0;j<6;j++){
   let z=18-7.29*j;
   arch(0,.08,z,8.5,7.12,.56,.92,0xb3a694,STONE);
   eachSide(s=>{
    pillar(4.82*s,.1,z,.47,4.1,0xaa9482,STONE,9,false);roundSolid(4.82*s,0,z,.55,5);
    if(j===5&&s>0)pantryGap(z);else wall(11.15*s,0,z,12.66,7.44,.62,0x887462,STONE);
    if(j%2===0)at(4.23*s,0,z,-s*PI/2,()=>brazierWall(0,1.82,0))
   });
   if(j<5)for(let sign of [-1,1]){
    if(j===3&&sign>0||j===0&&sign>0)continue;
    for(let i=0;i<17;i++){
     if(j===4&&sign>0&&i>=4&&i<=11)continue;
     if((i===7||i===8||i===9)&&(j+sign)%2===0)continue;
     drum(5.49*sign,.03,z-.53-i*.391,.055,5.8,5,iron,GILT);
     solid(5.49*sign,0,z-.53-i*.391,.115,6,.14)
    }
    for(let h of [.22,2.44,4.57]){
     if(j===4&&sign>0&&h<4){box(5.48,h,z-.913,.17,.11,1.786,iron);box(5.48,h,z-6.257,.17,.11,1.848,iron)}
     else box(5.48*sign,h,z-3.55,.17,.11,7,iron)
    }
    at(sign*14.73,.1,z-(j===4&&sign>0?1.049:3.42),sign>0?-PI/2:PI/2,()=>{box(0,0,0,2.15,.19,1.18,0x957641,OAK);crock(.82,.24,0,.8);if(j%2===0)candle(-.76,.23,.32,.22,true)})
   }
  }
  for(let j=0;j<6;j++)box(0,7.24,17.4-j*7.25,34.8,.33,.42,0x403429,OAK);
  at(0,.1,-15.42,0,()=>{skull(0,.18,0,1.64);fireBowl(4.24,.1,-1.29,1.06);fireBowl(-4.183,.1,-1.148,1.06)});
  exhibit(0,1.52,-10.61,'The long skull','A carpenter has marked the wall in chalk at intervals of a foot. A child has added one final mark near the ceiling and written “from the saddle.”','skull');
  standing(-2.46,.12,16.7,.51,'Gaoler','Gyles');
  exhibit(5.51,1.37,7.51,'A tally in charcoal','Thirty groups of seven scratches. On the last stone, a small drawing of a ship on her side and a piece of fruit cut in half.');
 });
 // A connecting side corridor.
 light(202.42,50.477,118.187,7.363,[.754,.991,1.262],false);
 light(201.2,48.779,122.113,6.56,[.551,.681,.811],false);
 way(170,45.51,133.41,'Climb the hidden stair to Maegor’s Holdfast',148,46.21,136.1,10);
 lamp(170,44.2,133.47,1.26);
 way(197.81,45.4,117.49,'Follow the tunnel to the sea',261.1,null,84.51,170,'The passage ends on a ledge above Blackwater Bay.');
 way(261.14,land(261.14,84.51)+1.3,84.51,'Slip through the postern',197.81,44.2,118.51,-90)
}
