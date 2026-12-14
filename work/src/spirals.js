const stairGrid=new Grid(10),spirals=[];
const towerChapters=[
 ['The watch room','West armoury stores','The gate steward’s bedchamber'],
 ['The lamp room','Lantern gallery'],
 ['The bellfounder’s workshop','The ringers’ rest','The great bells'],
 ['The message room','The raven keeper’s quarters','The roost'],
 ['The sea charts','The tide clock','The admiral’s solar','The beacon store','The pilot’s gallery'],
 ['The Round Room','The white cloaks’ quarters','The White Book'],
 ['The vintner’s store','The river observatory']
];
function soleTower(x,z){
 for(let t of stairGrid.at(x,z))if(dd(t.x,t.z,x,z)<(t.r-.22)**2)return t;
 return null
}
function windingFloor(t,x,z,from){
 let X=x-t.x,Z=z-t.z,l=hypot(X,Z),theta=(atan2(X,Z)-t.a+TAU*2)%TAU;
 let u=clamp((theta-t.gap)/(TAU-2*t.gap));
 let base=t.y+.05,peak=base+t.turns*t.rise;
 if(l<t.inner-.03){
  let f=clamp(floor((from+.52-base)/t.rise),0,t.turns);
  return base+t.rise*f
 }
 if(from+.52>=peak&&(theta<=t.cut||theta>=TAU-t.gap||l>t.r-.75))return peak;
 let lift=t.rise*u,f=clamp(floor((from+.52-base-lift)/t.rise),-1,t.turns-1);
 if(f<0)return base;
 return base+f*t.rise+lift
}
function arcP(r,y,a){return [sin(a)*r,y,cos(a)*r]}
function annulus(a,b,Y,inner,edge,c,m,depth=.24){
 let P=arcP(inner,Y,a),Q=arcP(edge,Y,a),R=arcP(edge,Y,b),S=arcP(inner,Y,b);
 const bottom=p=>[p[0],p[1]-depth,p[2]];
 quad(P,Q,R,S,c,m);
 quad(bottom(P),bottom(S),bottom(R),bottom(Q),tint(c,.73),m);
 quad(bottom(P),P,S,bottom(S),c,m);
 quad(bottom(Q),Q,R,bottom(R),c,m);
 quad(bottom(P),bottom(Q),Q,P,c,m)
}
function towerStair(t){
 let {r,h,index,roof}=t;
 let turns=ceil(h/9.25),rise=(h-.035)/turns,n=ceil(rise/.174),inner=r-3.47,outer=r-.81,gap=.315;
 let cut=TAU-gap-(TAU-2*gap)*2.75/rise;
 Object.assign(t,{turns,rise,inner,gap,cut,outer,n,rooms:towerChapters[index]});
 spirals.push(t);stairGrid.add(t,r+.1);
 fixed(9821+index,()=>{
  const stone=index===5?ivory:cream;
  // Shell with open arrow slits looking out over the capital.
  for(let k=0;k<42;k++){
   let a=TAU*(k-.5)/42,b=TAU*(k+.5)/42;
   let piece=(l,u)=>{
    if(l>=u)return;
    quad(arcP(r,l,a),arcP(r,l,b),arcP(r,u,b),arcP(r,u,a),roseStone,RED,undefined,undefined,.76,1)
   };
   let lower=8.18;
   if(k%6===3)for(let f=0;f<turns;f++){
    let y=.052+f*rise+rise*clamp((k*TAU/42-gap)/(TAU-gap*2))+.82;
    if(y<8.55||y+2.6>h)continue;
    piece(lower,y);lower=y+2.2;
    for(let x of [a,b])quad(arcP(r-.42,y,x),arcP(r,y,x),arcP(r,y+2.2,x),arcP(r-.42,y+2.2,x),redLight,STONE);
    at(0,y,0,TAU*k/42,()=>{
     for(let j of [0,2.2])box(0,j-.09,r-.132,TAU*r/42+.246,.17,.61,ivory,STONE);
     for(let j of [-1,1])box(j*.19,0,r-.16,.049,2.23,.061,iron)
    })
   }
   piece(lower,h);
   at(0,0,0,TAU*k/42,()=>solid(0,8.11,r-.273,TAU*r/42+.08,h-8.11,.71))
  }
  // Landings continue around the whole shaft. The inner floor is a circular room on each turn.
  for(let f=0;f<=turns;f++){
   let level=.05+rise*f;
   if(f>0)drum(0,level-.253,0,inner+.086,.254,36,0xe6bb9b,FLAGS,3);
   if(f===turns){
    let end=TAU-gap;
    for(let k=0;k<60;k++){
     let a=-gap+(cut+gap)*k/60,b=-gap+(cut+gap)*(k+1)/60;
     annulus(a,b,level,inner-.067,r+.76,paleRose,FLAGS)
    }
    for(let k=0;k<15;k++){
     let a=cut+(end-cut)*k/15,b=cut+(end-cut)*(k+1)/15;
     annulus(a,b,level,r-.81,r+.76,paleRose,FLAGS)
    }
    at(0,level,0,cut,()=>{
     box(0,1,(inner+r-.8)*.5,.098,.093,r-.8-inner,bronze);
     for(let j=0;j<5;j++)box(0,0,inner+.55*j,.079,1.04,.08,iron);
     solid(0,0,(inner+r-.8)*.5,.15,1.04,r-.8-inner)
    });
    break
   }
   if(f!==0){
    for(let j=0;j<7;j++)annulus(-gap+2*gap*j/7,-gap+2*gap*(j+1)/7,level,inner-.06,outer+.06,stone,FLAGS);
    towerRoom(t,f,level)
   }
   let theta=j=>gap+(TAU-2*gap)*j/n,step=rise/n;
   for(let j=0;j<n;j++){
    let a=theta(j),b=theta(j+1),Y=level+(j+1)*step,rad=inner+.018;
    annulus(a,b,Y,inner-.08,outer+.115,j%7?stone:0xf1c9a4,FLAGS,step+.12);
    if(j%2===0){
     let k=min(n,j+2),A=theta(k),B=level+(k+1)*step;
     rod(arcP(rad,Y+.94,a),arcP(rad,B+.94,A),.054,bronze,6);
     rod(arcP(rad,Y-.11,a),arcP(rad,Y+.96,a),.044,iron,5);
     rod(arcP(rad,Y+.38,a),arcP(rad,B+.38,A),.03,iron,5);
     at(0,0,0,(a+A)/2,()=>solid(0,Y-.16,rad,rad*(A-a)+.094,1.07,.14))
    }
   }
   for(let j=0;j<4;j++){
    let a=gap+(j+.59)*(TAU-2*gap)/4;
    at(0,level+rise*(j+.59)/4,0,a,()=>{
     box(0,2.105,-0+outer+.17,.119,.12,1.15,iron);
     lamp(0,1.496,outer-.348,1.07,true)
    })
   }
  }
  // Direction markers stand at the mouth of the stair.
  at(0,.071,0,gap+.038,()=>{for(let j=0;j<2;j++)box(.06+j*.43,.074+j*.17,(inner+outer)*.5,.132,.096,outer-inner,brass,GILT)});
 })
}
function bellCast(x,y,z,s){
 at(x,y,z,0,()=>{
  let c=0xbc8e4c;
  eachSide(k=>box(1.09*k,0,0,.17,3.3,.17,oak,OAK));
  box(0,3.12,0,2.38,.24,.26,0x68402b,OAK);
  drum(0,1.4,0,.054,1.81,9,iron);
  ball(0,1.134,0,.169,.254,.169,iron,8,5);
  lathe(0,1.37,0,[[0,.936],[.112,.948],[.19,.814],[.39,.69],[.84,.556],[1.29,.497],[1.407,.353],[1.522,.069]],17,c,GILT);
  drum(0,1.76,0,.71,.073,18,brass,GILT);
  solid(0,0,0,2.37,3.32,.73)
 },s)
}
function pigeonHole(x,y,z,w,rows){
 at(x,y,z,0,()=>{
  box(0,.01,0,w,rows*.57,.614,0x855534,OAK);
  for(let k=0;k<rows;k++)for(let j=-1;j<=1;j++){
   let b=k*.57,u=j*w*.319;
   archFill(u,b+.076,.327,.36,.4,ink,0,7);
   box(u,b+.029,.418,.47,.072,.267,0xba8152,OAK);
   if((k+j)%2){
    ball(u,b+.164,.424,.092,.096,.135,0x23232b,8,4);
    ball(u,b+.269,.496,.064,.071,.073,0x161621,7,4);
    rod([u,b+.268,.541],[u+.026,b+.24,.628],.029,0x2a2626,6,.004)
   }
  }
  solid(0,0,0,w,rows*.57,.765)
 })
}
function towerRoom(t,f,H){
 const {index:i,inner:r}=t,name=t.rooms[f-1];
 const rooms=[
  ['desk','barrels','bed'],['lamps','lens'],['barrels','bed','bell'],['desk','bed','ravens'],['charts','clock','bed','lamps','lens'],['round','bed','book'],['barrels','lens']
 ],kind=rooms[i][f-1];
 at(0,H,0,0,()=>{
  let wood=i===5?0xdaa783:0x784625,rich=i>=3;
  if(!['lamps','barrels'].includes(kind))rug(0,0,0,3.88,4.1,rich);
  // A shared colonnade opens to the stair.
  around(0,0,0,r-.29,8,(_,a)=>{
   if(abs(angular(a))<.55)return;
   pillar(0,.001,0,.154,t.rise-.22,paleRose,STONE,7,false);
   roundSolid(0,0,0,.19,3)
  });
  if(kind==='bed'){
   bed(-.34,.006,-1.16,1.69,rich);table(1.49,0,-1.55,1.12,.94,.814,rich);candle(1.33,.815,-1.52,.41,true);
   crate(-1.96,0,-1.51,.94,true);amphora(-1.96,.91,-1.51,.55)
  }else if(kind==='barrels'||kind==='lamps'){
   for(let j=-2;j<=2;j++){
    let x=j*.98,z=-r+.98+j*j*.249;
    if(kind==='lamps'){crate(x,0,z,.99,true);lamp(x,.91,z,1.05,j%2===0)}
    else{barrel(x,0,z,1.06,true);if(j%2)crate(x,0,z+1,.85,true)}
   }
  }else if(kind==='ravens'){
   for(let j of [-1,0,1])at(0,0,0,j*.817,()=>pigeonHole(0,0,-r+.97,2.71,5));
   table(-1.22,.01,.41,1.84,.99,.82);
   parchment(-1.26,.842,.42);candle(-1.83,.84,.26,.35,true);
   standing(1.52,.016,.63,-.71,'Raven keeper','Dennet','This one knows two castles. I have to keep both letters on my desk until he’s settled which way he means to go.');
   exhibit(-1.21,1.04,.447,'A borrowed feather','Six black feathers lie under a twist of blue wool. The seventh is still wet with ink. A note asks the keeper to send the next empty cage back by sea.','quill')
  }else if(kind==='bell'){
   bellCast(0,0,-1.3,1.29);bellCast(-2.05,0,.66,.69);bellCast(2.05,0,.66,.79);
   exhibit(0,1.63,-.53,'The great bell','Sailors hear it before they see the headland. The keeper has knotted a scrap of green sailcloth to the rope.','bell')
  }else if(kind==='round'){
   drum(0,0,0,.59,.75,13,wood,OAK);drum(0,.74,0,1.621,.156,28,ivory,FLAGS);
   roundSolid(0,0,0,1.62,.86);
   around(0,0,0,2.336,7,(j,a)=>{chair(0,0,0,PI,true);candle(0,.902,-1.12,.27,j%2===0)},PI/7)
  }else if(kind==='lens'||kind==='clock'){
   drum(0,0,-.74,.83,.21,14,ivory,FLAGS);pillar(0,.2,-.74,.361,.96,0xe5b874,STONE,10);
   ball(0,2.07,-.74,.48,.48,.48,0x294f52,16,9,GILT);
   for(let j=0;j<4;j++)at(0,0,-.74,j*PI/4,()=>torus(0,2.07,0,.69+j*.062,.0356,brass,26,GILT));
   loop(0,2.07,-.74,1,.042,bronze,28,GILT);roundSolid(0,0,-.74,.83,2.8);
   if(i===4&&kind==='lens')exhibit(0,2.02,.24,'The pilot’s sphere','A brass bead travels around a model of the world. The sea is painted green, with half a thumbnail of gold leaf to stand for King’s Landing.','pilot')
  }else{
   bookcase(0,.016,-r+.93,min(3.32,r-.33),2.43);
   table(0,0,-.31,3.28,1.26,.86,true);
   if(kind==='book'){
    box(0,.872,-.27,1.34,.19,.86,ivory);box(0,1.063,-.27,1.426,.067,.92,cream,FLAGS);box(0,1.136,-.27,.428,.026,.46,brass,GILT);
    exhibit(0,1.19,.227,'The White Book','Some knights merit a page, others barely a line. The last hand has left room for a lifetime of deeds.','white')
   }else parchment(0,.87,-.19,1.44,.88);
   eachSide(s=>candle(s*1.238,.874,-.241,.389,true));
   chair(0,.013,-1.494,0,true)
  }
  at(0,0,0,PI,()=>pennon(0,t.rise-.43,r-.33,1.51,3.67,i===5?ivory:wine));
  if(f===1)exhibit(-r*.556,1.58,1.22,name,[
   'A watchman has scratched the names of the city gates into the table. Beside the River Gate are four tally marks and a drawing of a barrel.',
   'The keepers trim the wicks at dusk. A brass mirror catches the flame and throws its light far out over the river.',
   'A mould still holds the imprint of a bell. A scrap of parchment gives its weight in loaves of bread.',
   'Letters with plain seals go first. The ornate ones take a second bird to carry the wax.',
   'The current moves the sandbars between every survey. The pilot keeps an old chart under the new one to remind himself how far they can travel.',
   'A round table and seven places. The chair nearest the stair is worn smooth by the watch changing at dawn.',
   'Casks are chalked with the name of the household that sent them. The smallest has been carried all the way from the Arbor.'
  ][i]);
  rod([r*.66,2.94,.014],[r*.66,t.rise,.014],.019,iron,5);
  lamp(r*.66,2.36,.014,1.37,true)
 })
}
