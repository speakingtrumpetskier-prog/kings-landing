// The Rain House. The lift serves the palace from the court to a nursery for southern fruit.
const arborBrass=0xdcb66c,peachPlaster=0xecac82,roseDusk=0x98412f,plumTile=0x263c52;
function porchArch(x,y,z,w,h,a=0,colour=0xe6a177,contrast=0xfaeaca,stone=.23,depth=.326){
 at(x,y,z,a,()=>{
  const t=1.139,r=w*.5,k=h-r*t,n=19;
  for(let i=0;i<n;i++){
   wedgeArc(0,k,0,r,r+(i===9?1.29:1)*stone,PI*i/n,PI*(i+1)/n,depth,i%2===0?contrast:colour,FLAGS,t);
  }
  for(let s of [-1,1])box((r+stone*.5)*s,k-.293,0,stone*1.781,.324,depth*1.206,contrast,STONE)
 })
}
function fruitTile(x,y,z,r=1,c=sunBrass,s=8){
 let pt=(a,w,h)=>[x+r*w*cos(a),y+h,z+r*w*sin(a)];
 let color2=c===arborBrass?canalBlue:inlayBlue;
 for(let j=0;j<2*s;j++){
  let a=j*PI/s,b=(j+1)*PI/s;
  let u=j%2?1:.544,v=j%2?.544:1;
  tri([x,y+.004,z],pt(a,u,.004),pt(b,v,.004),c,c===arborBrass?GILT:FLAGS);
  tri([x,y+.009,z],pt(a,.838*u,.009),pt(b,.838*v,.009),color2,0);
  tri([x,y+.013,z],pt(a,.347*u,.013),pt(b,.347*v,.013),j%2?ivory:brass,FLAGS)
 }
}
function leafMark(x,y,z,s=1,fruit=0xe28222){
 at(x,y,z,0,()=>{
  for(let d of [-1,1]){
   boneCut([[0,.071,0,.16],[.094*d,.211,.014,.777],[d*.289,.291,.018,1.145],[d*.429,.233,0,.51],[d*.537,.181,.009,.046]],.081,.044,0x49815d);
   rod([0,.084,.044],[.359*d,.262,.057],.017,sunBrass,6,.013,GILT)
  }
  rod([0,0,0],[.022,.366,0],.019,0x5e612d,6);
  ball(0,-.046,.036,.244,.233,.163,fruit,10,6,0,.014);
  rod([.009,.182,.141],[.174,.062,.132],.017,arborBrass,5,.007,GILT);
  rod([0,-.243,.038],[0,-.307,.054],.054,bronze,6,.018,GILT)
 },s)
}
function boneCut(pts,w,d,c){sweepLine(pts,10,6,w,d,c,0,[0,0,1],.74)}
function buildArbor(){
 tile(cageX,cageZ);
 const w=cageW*.5,d=cageD*.5,h=42.362;
 arbor.deck=walkPlane(cageX,52,cageZ,cageW+.066,cageD+.02);
 arbor.deck.tenement=true;
 arbor.bar=solid(doorX+.052,52,cageZ,.173,0,4.336);
 arbor.box=solid(cageX,51.81,cageZ,cageW-.079,.072,cageD);
 for(let s of [-1,1]){
  let z=cageZ+s*d;
  solid(cageX,51.98,z,cageW+.368,h,.171);
  // Each narrow channel carries its own counterweight rope.
  box(cageX,51.99,z+.11*s,4.89,.482,.463,roseStone,RED);
  for(let k of [-1,1]){
   let x=cageX+k*(w+.076);
   box(x,52,z+.231*s,.481,39.14,.393,0x783224,OAK);
   box(x+.121*k,52,z+.479*s,.131,39.094,.076,arborBrass,GILT);
   rod([x,52,z],[x,91.106,z],.036,castCopper,7,.046,GILT);
   for(let y of [52.32,57.13,60.419,65.591,69.521,74.61,79.901,86.21,91.073]){
    box(x,y,z+.238*s,.558,.209,.544,castCopper);
    box(x,y+.078,z+.241*s,.572,.051,.559,brass,GILT)
   }
  }
  for(let y of [52.092,56.032,60.346,65.209,69.718,74.423,80.071,86.031,90.663]){
   box(cageX,y,z+s*.316,cageW+.47,.241,.298,0x79362b,OAK);
   box(cageX,y+.059,z+s*.47,cageW+.46,.049,.047,arborBrass,GILT);
   if(y<90)for(let k of [-1,1]){
    let a=[cageX+k*w,y+.13,z+s*.35],b=[cageX+k*.929,y+1.414,z+s*.35];
    beam(a,b,.174,0xb06844,OAK)
   }
  }
  // Counterweight guard. Nothing can walk through its path.
  let v=cageZ+1.996*s;
  for(let x of [232.19,233.567]){
   box(x,52,v,.204,40.419,.208,0x7b3f28,OAK);
   for(let y of [52,59.76,68.36,75.745,82.07,89.81])box(x,y,v,.289,.305,.278,bronze,GILT)
  }
  for(let y of [52.118,58.046,64.971,71.88,78.789,85.698]){
   box(232.874,y,v,1.741,.178,.216,castCopper);
   for(let k of [-1,1])beam([232.874+k*.687,y,v],[232.874-k*.687,y+5.67,v],.116,0x965829,OAK)
  }
 }
 solid(cageX+w+.04,51.976,cageZ,.197,h,cageD);
 solid(232.867,51.98,cageZ,1.62,h,4.183);
 for(let i=0;i<4;i++){
  let y=stopsY[i],col=[0xd59851,0x3e8a86,0x953734,0xe8c775][i];
  let ob=solid(doorX,y-.053,cageZ,.188,i===0?.06:2.117,4.33);arbor.doors.push(ob);
  at(doorX-.132,y,cageZ,-PI*.5,()=>{
   arch(0,0,0,3.581,4.393,.191,.357,plumTile,FLAGS,14,.894);
   arch(0,0,.147,3.482,4.309,.067,.09,arborBrass,GILT,13,.89);
   for(let t of [-1,1]){
    box(t*1.909,0,.218,.191,2.937,.147,0xffe9ca,FLAGS);
    box(t*1.921,.846,.264,.319,.513,.194,plumTile,FLAGS);
    lamp(t*1.921,2.406,.439,.714,true);
    torus(t*1.923,1.096,.371,.148,.021,brass,14,GILT);
    ball(t*1.927,1.105,.397,.125,.119,.079,col,11,6,GILT)
   }
   // Tactile floor numbers.
   for(let j=0;j<=i;j++){
    let x=(j-.5*i)*.307;
    box(x,.021,.524,.152,.019,.439,plumTile);
    box(x,.041,.535,.071,.004,.335,arborBrass,GILT)
   }
   leafMark(0,4.425,.251,.921,col);
   box(0,4.741,.029,4.519,.192,.397,orangeWood,OAK)
  })
 }
 arborSet(52,true);
 tile(231,71);
 // Hoisting frame above the roof line. Both rim wheels sit on the same spindle.
 for(let s of [-1,1]){
  let z=cageZ+1.717*s;
  for(let d of [-1,1]){
   let X=231.032+3.856*d;
   beam([X,90.516,z],[231.032,92.742,z],.213,orangeWood,OAK)
  }
  box(231.032,90.438,z,8.127,.366,.411,orangeWood,OAK);
  torus(231.032,92.742,z,1.816,.172,0xae7043,44,OAK);
  torus(231.032,92.742,z,1.584,.062,brass,36,GILT);
  for(let q of [-1,1])torus(231.032,92.742,z+.103*q,1.867,.049,castCopper,38);
  rod([231.032,92.742,z-.448],[231.032,92.742,z+.448],.346,bronze,12,.323,GILT,3);
  at(231.032,92.742,z+.458*s,0,()=>leafMark(0,0,0,.563,brass))
 }
 rod([231.032,92.742,68.119],[231.032,92.742,73.681],.217,castCopper,12,.249,OAK,3);
 // Ridge with a short awning to keep rain off the drum.
 for(let s of [-1,1]){
  let e=cageZ+3.611*s;
  for(let u of [-1,1]){
   let x=230.346+4.21*u;
   beam([x,94.915,e],[x,96.33,cageZ],.153,deepTile,OAK);
   beam([x,95.006,e],[x-.19*u,90.419,cageZ+2.517*s],.201,orangeWood,OAK)
  }
  quad([225.741,94.92,e],[234.92,94.92,e],[234.92,96.34,cageZ],[225.741,96.34,cageZ],0x4a8675,SLATE,3.162,1.143);
  box(230.333,94.917,e,9.194,.187,.154,brass,GILT);
  at(230.351+s*4.673,94.917,cageZ,s*PI/2,()=>{
   tri([-3.633,0,0],[3.633,0,0],[0,1.444,0],0xb95032,RED);
   for(let i=-6;i<=6;i++)box(i*.489,.06,.09,.058,1.294-abs(i)*.189,.144,arborBrass,GILT);
   leafMark(0,.469,.214,1.561,brass)
  })
 }
 beam([225.166,96.411,cageZ],[235.3,96.411,cageZ],.177,arborBrass,GILT);
 for(let s of [-1,1])lathe(230.28+s*4.618,96.39,cageZ,[[0,.177],[.374,.129],[.54,.216],[.779,.047],[1.198,.024]],9,brass,GILT);
 fruitCar()
}
// North loggia. The four service stops use the same rectangular bay, opening into different rooms.
function loomPorches(){
 tile(218,71);
 for(let x of [215.427,220.453,226.596]){
  for(let z of [68.023,73.669]){
   for(let j=0;j<3;j++){
    let u=stopsY[j],h=stopsY[j+1]-u;
    royalPost(x,u,z,h-.46,j===0?.297:.219);
    box(x,u+h-.88,z,.936,.297,.919,sunBrass,FLAGS);
    box(x,u+h-.642,z,1.064,.346,1.086,ivory,FLAGS)
   }
  }
 }
 for(let j=0;j<3;j++){
  let u=stopsY[j],h=stopsY[j+1]-u;
  for(let z of [68.023,73.669]){
   for(let [x,X] of [[215.427,220.453],[220.453,226.596]]){
    let a=(x+X)/2;
    porchArch(a,u,z,X-x-.736,h-.891,0,j===1?deepTile:roseDusk,marbleVein,.281,.479);
    if(j===1)at(a,u+h-1.924,z,z<70?PI:0,()=>leafMark(0,1.169,.359,1.073))
   }
   box(221.026,u+h-.517,z,11.929,.437,.733,0xcd8562,RED)
  }
  for(let x of [215.427,226.596])porchArch(x,u,cageZ,5.049,h-.859,PI/2,roseDusk,cream,.236,.372)
 }
 // North door lands directly on the new gallery. Flank the threshold with low seating.
 for(let y of [flyStall,flyRoof]){
  let zone=y===flyRoof?'The Fruit Walk':'The Garden Arcade';
  let minX=215.092,maxX=doorX+.019;
  loftyFloor((minX+maxX)/2,y,cageZ,maxX-minX,6.448,0xffe7ba,FLAGS,.458,zone);
  loftyFloor(218,y,75.228,5.646,2.297,cream,FLAGS,.449,zone);
  for(let s of [-1,1])passageRail(218+s*2.714,y,73.934,218+s*2.714,y,75.989,2);
  passageRail(220.713,y,73.992,doorX-.031,y,73.992,2);
  passageRail(215.213,y,67.81,215.213,y,73.976,2);
  passageRail(215.211,y,67.815,y===flyRoof?221.524:doorX-.071,y,67.815,2);
  if(y===flyRoof)passageRail(225.187,y,67.815,doorX-.042,y,67.815,2);
  for(let i=0;i<=5;i++)for(let k of [-1,0,1]){
   let x=216.265+1.874*i,z=cageZ+1.884*k;
   if(!k||!i||i===5||k===-1&&i===4)fruitTile(x,y+.001,z,.759,i%3?arborBrass:plumTile,6)
  }
  for(let k of [-1,1]){
   carpet(221.059,y+.015,cageZ+k*2.636,11.417,.079,0x428285);
   carpet(221.059,y+.015,cageZ+k*2.494,11.417,.059,brass,GILT);
   if(y===flyRoof&&k<0)continue;
   at(k>0?223.751:217.984,y,cageZ+2.461*k,k===1?PI:0,()=>{
    box(0,.027,0,3.927,.381,.917,0xecbe87,FLAGS);
    box(0,.393,0,4.089,.131,1.058,marbleVein,FLAGS);
    box(0,.519,0,3.719,.041,.741,0x703d26,EARTH);
    solid(0,0,0,4,.676,1.061);
    for(let i=-3;i<=3;i++){
     shrub(i*.526,.541,0,.336, i%2?0x547934:0x3d6d35,true)
    }
   })
  }
 }
 for(let s of [-1,1]){
  lamp(218+2.197*s,61.865,75.112,.817,true);
  lamp(218+2.197*s,75.961,75.112,.817,true)
 }
 light(218,62.957,75.141,5.274,[1.21,.658,.377],false);
 light(218,77.116,74.891,5.881,[.998,.572,.266],false);
 // Alternate light and dark wedges between the doors. Let a shadow mark the hour at court.
 for(let i=0;i<13;i++){
  const angle=i*PI/13;
  let k=(u,a)=>[218+u*cos(a),52.022,74.65-u*sin(a)];
  quad(k(1.02,angle),k(1.901,angle),k(1.901,angle+PI/13),k(1.02,angle+PI/13),i%2?deepTile:arborBrass,i%2?FLAGS:GILT)
 }
 fruitTile(224.641,52.024,cageZ,1.67,arborBrass);
 for(let y of [52,flyStall,flyRoof]){
  for(let [x,h] of [[217.938,5.731],[223.543,5.312]]){
   const roof=stopsY[stopsY.indexOf(y)+1];
   rod([x,roof-.461,cageZ],[x,y+h,cageZ],.021,bronze,6);
   lamp(x,y+h-.41,cageZ,1.168,true)
  }
 }
}
function roofNursery(){
 const y=arborTop,name='The Rain House';
 tile(212,71);
 let left=197.117,w=doorX+.02-left;
 loftyFloor(left+w*.5,y,70.286,w,7.15,0xf5d2ab,FLAGS,.503,name);
 passageRail(left+.161,y,66.862,left+.161,y,73.698,2);
 passageRail(left+.161,y,73.698,doorX-.016,y,73.698,2);
 passageRail(left+.161,y,66.862,204.445,y,66.862,2);
 passageRail(208.559,y,66.862,doorX-.016,y,66.862,2);
 for(let x of [197.671,202.937,209.273]){
  for(let z of [67.619,73.421]){
   for(let [base,top] of [[52,60.61],[60.61,74.7],[74.7,y]]){
    royalPost(x,base,z,top-base-.18,base===52?.343:.243);
    box(x,top-.237,z,.964,.298,.987,cream,STONE)
   }
  }
 }
 for(let [u,v] of [[52,flyStall],[flyStall,flyRoof],[flyRoof,y]]){
  for(let z of [67.619,73.421]){
   for(let [a,b] of [[197.671,202.937],[202.937,209.273],[209.273,215.427]]){
    let x=(a+b)*.5;
    box(x,v-.532,z,b-a+.157,.578,.618,roseStone,RED);
    porchArch(x,u,z,b-a-.916,v-u-.823,0,redLight,ivory,.248,.405)
   }
  }
 }
 for(let i=0;i<14;i++){
  let x=198.36+i*2.031;
  if(i%3===1)fruitTile(x,y+.001,70.398,1.012,arborBrass,7)
 }
}
function buildNorthLoft(){
 buildArbor();loomPorches();roofNursery();buildYearWalk();nursery();pergolaBridge();buildRainHouse()
}
