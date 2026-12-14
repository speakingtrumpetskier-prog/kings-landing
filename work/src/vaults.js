const secretInks=[0xde8b55,0x378788,0xd8b663,0x6d5774,0x314e58];
function chainDrop(x,y,z,L){
 for(let j=0;j<L/.29;j++)at(x,y-.284*j,z,PI*.5*(j%2),()=>torus(0,0,0,.174,.031,iron,7,GILT))
}
function oldChest(x,z,angle=0){
 at(x,0,z,angle,()=>{
  wall(0,.07,0,1.82,.89,1.01,0xb37641,OAK);
  rod([-.912,.89,0],[.912,.89,0],.487,0xad7045,12,.487,OAK,3);
  for(let k of [-.75,0,.75]){
   rod([k-.052,.89,0],[k+.052,.89,0],.503,bronze,12,.504,GILT);
   for(let s of [-1,1])box(k,.056,s*.525,.105,.874,.048,bronze,GILT)
  }
  box(0,.69,.56,.22,.32,.079,brass,GILT);ball(0,.86,.61,.026,.05,.01,ink)
 })
}
function cistern(pool,r){
 const m=pool?0xb6a486:0x827260,rad=pool?7.27:2.84;
 if(pool){
  for(let j=0;j<4;j++){
   at(0,0,0,PI*.5*j,()=>{
    floorslab(0,0,r-1.82,r*2,3.86,m,FLAGS,.85,true);
    floorslab(0,.025,3.76,3.39,7.67,0xe3caa6,FLAGS,.47,true);
    for(let s of [-1,1]){
     wall(4.65*s,-.23,7.36,5.99,.61,.3,0xb69d7b,STONE);
     wall(s*1.51,-.21,4.65,.31,.63,5.99,0xb69d7b,STONE);
     for(let j=0;j<4;j++){
      let x=1.51*s,z=2.09+j*1.55;
      drum(x,.325,z,.146,.62,8,bronze,GILT);
      rod([x,.93,z],[x,.93,z+1.55],.068,brass,7,.066,GILT)
     }
     at(s*4.62,-.24,7.61,PI,()=>arch(0,.11,0,4.23,3.9,.32,.66,m,STONE))
    }
    pillar(4.79,-.75,4.79,.53,9.65,m,STONE,12,true);
    pillar(7.39,0,7.39,.67,8.83,m,STONE,12,true);roundSolid(7.39,0,7.39,.67,8.91);
    fireBowl(1.98,0,8.32,1,false);
    light(3.7,1.21,4.33,10,[.11,.724,.794],true);
    chainDrop(1.12,8.61,1.12,3.4)
   })
  }
  carpet(0,-.427,0,15.18,15.18,0x59b5a8,POOL);
  drum(0,-.119,0,2.66,.185,24,0xd2c7b6,FLAGS);
  let br=0xa77a39;
  loop(0,5.04,0,1.69,.081,br,22,GILT);loop(0,4.75,0,1.67,.062,br,22,GILT);
  around(0,5.06,0,1.69,16,(j)=>{
   candle(0,0,0,.42+.155*(j%2));drum(0,-.32,0,.046,.376,5,br)
  });light(0,5.55,0,11,[2.59,1.44,.71]);
  exhibit(.91,1.22,-.87,'The cistern','The arches carry a voice clean across the tank. In the silence between drops you can hear a pair of boots turn on the flagstones overhead.','cistern');
  effects.push({p:point(0,-.49,0),type:'water',size:2.18})
 }else{
  floorslab(0,-.007,0,r*2+.34,r*2+.34,0xae937f,FLAGS,.15,true);
  drum(0,.001,0,rad,.27,24,0x172729);
  drum(0,.274,0,rad*.96,.028,24,0x276071,POOL);
  roundSolid(0,.029,0,rad,1.19);
  around(0,0,0,rad,28,(j)=>{
   box(0,-.02,0,.656,.726,.59,m,STONE);box(0,.69,0,.654,.131,.69,cream,STONE)
  });
  eachSide(s=>{
   pillar(s*rad,0,0,.32,5.13,0xba9c79,STONE,12);
   roundSolid(s*rad,0,0,.34,4.97);lamp(s*rad,.86,1.11,1.39)
  });
  box(0,4.98,0,rad*2+.9,.41,.46,oak,OAK);
  rod([-1.29,4.65,0],[1.29,4.65,0],.26,oak,13,.26,OAK,3);
  for(let i=0;i<6;i++)rod([i*.09-.28,4.65,0],[i*.09-.2,4.65,0],.33,0xceaa7f,12);
  rod([0,4.68,.28],[0,1.59,.23],.04,0xd2b68a);
  barrel(0,.621,.236,.88);
  light(0,1.08,.12,7,[.27,1.15,1.37]);
  exhibit(0,1.14,rad-.085,'A voice in the well','The bucket comes up smelling of brine. A handful of hazelnuts lies in the bottom beneath a scrap of paper. “Try the new pipe under the Great Hall.”','well')
 }
}
function vaultProps(v){
 const i=v.i,r=v.r;
 if(i===0){
  bookcase(0,0,-6.91,11.15,3.86);
  table(.27,0,-4.32,6.1,1.71,.96,true);
  for(let j=-2;j<=2;j++){parchment(j*1.1,.969,-4.37);if(j!==0)candle(j*1.16,.977,-5.04,.43,j===-1)}
  for(let j of [-1,1])at(j*4.67,0,3.51,PI*.5*j,()=>oldChest(0,0));
  exhibit(.01,1.178,-3.92,'The surveyor’s note','“To hide our names we laid the sun in brass, the coast in clay and the tide in blue glass. Turn the three pointers to the marks we left behind.” A line joins three rooms on the folded plan.','survey');
  standing(3.81,.02,-4.35,-.84,'Scribe','Maester Caddon','I found the same hand in three different rooms. All the masons were supposed to have disappeared, yet this one seems to have been here for years.')
 }
 if(i===1){
  for(let b of [-1,1]){
   fireBowl(b*3.72,.006,-5.11,1.19);fireBowl(b*4,.006,4.31,.99);
   for(let k=0;k<3;k++)at(b*(3.42+k*.748),0,-6.78,0,()=>{drum(0,0,0,.32,.5+.24*k,8,oldBlock,STONE);amphora(0,.52+.24*k,0,.741,secretInks[k])})
  }
  buildWheel()
 }
 if(i===2){
  for(let s of [-1,1]){
   for(let j of [-1,1])at(s*4.68,0,j*2.923,0,()=>{
    box(0,0,0,4.24,.68,3.15,0x887962,STONE);solid(0,0,0,4.36,.79,3.19);
    carpet(0,.713,0,4.21,3.12,WHITE,POOL);
    eachSide(k=>{box(k*2.1,.631,0,.27,.264,3.34,cream,FLAGS);box(0,.63,k*1.56,4.46,.234,.28,cream,FLAGS)});
    light(0,1.14,0,8,[.14,.78,.62])
   });
   for(let j=0;j<5;j++){
    let a=(j-2)*1.21;
    box(s*7.473,1.07,a,.32,2.42,1.17,j%2?0x3e7875:0x428d8c,BROCADE);
   }
  }
  setTablet(0,0,-7.41,0);
  table(4.39,0,-6.53,2.86,1.21,.94);amphora(4.64,.95,-6.53,.77,0xe2ba84);crock(3.96,.96,-6.34,.81)
 }
 if(i===3){
  for(let j=0;j<8;j++){
   let side=j<4?-1:1,x=side*(j%2===0&&j<4?4.57:4.16),z=-4.77+3.11*(j%4);
   if(j<4&&j%4===2)continue;
   let h=roll(1.6,2.8);
   chainDrop(x,7.29,z,7.02-h-1.53);
   at(x,h,z,0,()=>{
    for(let y of [0,1.17,1.29])drum(0,y,0,.63,.11,13,oak,OAK);
    around(0,0,0,.59,14,()=>drum(0,0,0,.03,1.32,5,bronze,GILT));
    frustum(0,1.32,0,.67,.52,.11,12,0x995a3a,OAK);
    box(0,.36,0,1.07,.063,.061,oak,OAK)
   });
   if(h<2.4)solid(x,h,z,1.28,2.22,1.28)
  }
  table(.21,0,-4.71,3.4,1.17,.98);
  for(let j=0;j<5;j++)parchment(-.97+j*.47,.988,-4.81);
  candle(1.61,.992,-4.76,.481,true);
  exhibit(-.23,1.16,-4.66,'A letter without an address','The same six words have been written out again and again. “I have told them nothing yet.” There is one more line on the back. “Bring the little ones.”','cages')
 }
 if(i===4||i===5)cistern(i===5,r);
 if(i===6){
  for(let s of [-1,1])for(let j=0;j<7;j++){
   let x=(3+j*.57)*s,z=4.84,k=roll(4.5,6.4);
   rod([x,1.41,z],[x,k,z],.117,bronze,10,.125,GILT);
   rod([x,k,z],[x*.81,7.26,z*.71],.122,bronze,10,.154,GILT);
   rod([x,1.41,z],[x,1.41,z-.76],.11,brass,9,.295,GILT);
   rod([x,1.41,z-.75],[x,1.41,z-.77],.253,ink,9,.25,0,3);
   for(let h of [1.54,2.26,3.51,4.37])drum(x,h,z,.154,.13,9,brass,GILT)
  }
  for(let s of [-1,1]){
   solid(4.62*s,0,4.42,4.12,4.53,.99);
   at(s*3.6,.016,-3.82,0,()=>{table(0,0,0,2.51,1.24,.9);parchment(0,.92,0);lamp(.81,.92,0,1.16)})
  }
  exhibit(3.48,1.53,4.02,'The listening pipes','The mouthpiece is smooth from use. Someone upstairs is tapping a finger on the arm of the throne.','voices');
  standing(-3.97,0,-2.47,2.16,'Clerk','Lenn','A herald can be telling a hundred people one thing while the clerk underneath him hears something quite different.')
 }
 if(i===7){
  oldChest(-4.13,-3.82,.21);
  for(let j=0;j<5;j++){
   let x=(j%2?1:-1)*(4.31+.68*hash(j,124)),z=2.46+j*.87;
   if(j===4)z=3.79;
   barrel(x,0,z,1.34,true);if(j===1)amphora(x,1.32,z,.82)
  }
  for(let j=0;j<5;j++)chainDrop(3.34+.56*j,7.31,-3.164,2+j*.61);
  exhibit(-4.22,1.34,-3.34,'A salt-stained trunk','The lock has been picked clean. A row of tiny muddy footprints runs across the lining and vanishes at the hinge.','trunk')
 }
 if(i===8){
  for(let s of [-1,1]){
   for(let j=0;j<5;j++)for(let k=0;k<2;k++){
    if(s<0&&j===2)continue;
    let x=s*(j-2)*1.66,z=4.68*s;
    rod([x,k*1.61+.89,z-.96],[x,k*1.61+.89,z+.96],.751,0xa7784a,14,.749,OAK,3);
    for(let u of [-.86,-.38,.38,.86])rod([x,k*1.61+.89,z+u],[x,k*1.61+.89,z+u+.078],.79,iron,14,.792);
    drum(x,k*1.61+.93,z+.961,.104,.12,6,brass);
    box(x,k*1.61,z,1.53,.16,1.87,oak,OAK)
   }
   if(s>0)solid(0,.04,s*4.68,8.38,3.42,2.24);else eachSide(k=>solid(2.466*k,.04,s*4.68,3.29,3.42,2.24))
  }
  // Leave a lane to the north door and the tasting niche in the west.
  setTablet(1,-7.41,0,PI/2);
  table(4.11,0,.07,1.65,1.11,.976);crock(4.36,.987,0,.91);candle(3.61,.983,.14,.36,true);
  standing(3.23,.02,-1.61,-.61,'Vintner','Will Longcup','A barrel swells when the wood drinks. In the hot months you can hear the hoops tighten all down the row.')
 }
 if(i===9){
  for(let s of [-1,1]){
   at(s*5.41,0,4.51,0,()=>oldChest(0,0));
   at(s*4,0,-4.73,0,()=>{
    for(let j=0;j<8;j++){
     drum((j-3.5)*.436,0,0,.067,4.14,6,iron);chainDrop((j-3.5)*.436,4.62,-.08,.64)
    }
    for(let h of [.21,2.48,3.99])box(0,h,0,3.42,.16,.14,iron);
    solid(0,0,0,3.51,4.16,.17);
    box(0,0,-1.47,2.39,.19,1.12,0x7c5744,OAK)
   })
  }
  exhibit(-4.14,1.35,-4.42,'A name cut into iron','Somebody spent a very long time cutting these five letters. The last one is a child’s attempt to finish the word.','bar')
 }
 if(i===10){
  table(0,0,-5.14,7.24,1.64,1.01,true);
  for(let i=0;i<41;i++){
   let x=roll(-3.23,3.23),z=roll(-5.79,-4.54);
   drum(x,1.019,z,.112,ri(1,15)*.043,9,i%2?brass:0xbfa790,GILT)
  }
  for(let s of [-1,1]){
   at(s*5.49,0,1.82,PI*.5*s,()=>oldChest(0,0));
   candle(3.27*s,1.049,-5.28,.46,true);fireBowl(s*2.81,.04,4.8,1.16)
  }
  exhibit(0,1.23,-4.62,'The last coiner’s mark','Every dragon has a tiny notch on the third talon. The same notch has been chipped into the block where the coiner rested his elbow.','coin')
 }
 if(i===11){
  for(let s of [-1,1]){
   at(-4.82,.19,s*4.89,PI*(s>0?.754:.25),()=>{
    drum(0,-.19,0,3.45,.28,16,0x775b47,STONE);skull(0,.09,0,1.09)
   });
   at(4.4,.04,s*5.19,s>0?1.27*PI:-.24*PI,()=>skull(0,.12,0,s>0?1.35:.92));
   fireBowl(2.16,.04,6.71*s,1.18);
   for(let j=0;j<6;j++){
    let y=.73+1.24*j;
    rod([8.51*s,y,-8.16],[7.53*s,y+.48,-6.67],.29,0xbba38c,7,.17,STONE)
   }
  }
  setTablet(2,9.29,0,-PI*.5);
  exhibit(3.67,1.71,2.54,'A young dragon’s tooth','It was once a child’s keepsake. The hole at the root is worn oval, and a frayed blue thread is all that remains of the cord.','tooth')
 }
}
