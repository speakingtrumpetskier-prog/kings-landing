// The old serving stair. Dimensions in metres in the same space as both wards.
// The shared aperture in the two floors is cut here to prevent sealed ceilings.
const ovenX=204.62,ovenEnd=217.53,ovenZ=135.699,throatMin=134.36,throatMax=137.038,ovenStart=211.404;
const lowStep=44.107,ovenTop=52.09;
function stairSlabs(l,r,f,b,y,depth,col,mat,wallHere=false){
 function block(x0,x1,z0,z1){
  if(x0>=x1||z0>=z1)return;
  let x=(x0+x1)*.5,z=(z0+z1)*.5;
  if(wallHere)wall(x,y-depth,z,x1-x0,depth,z1-z0,col,mat,.58);
  else floorslab(x,y,z,x1-x0,z1-z0,col,mat,depth)
 }
 block(l,r,f,throatMin);block(l,r,throatMax,b);
 block(l,ovenStart,throatMin,throatMax);
 block(ovenEnd,r,throatMin,throatMax)
}
function feastFoundation(){
 stairSlabs(212.5,251.5,102,138,51.877,7.84,roseStone,RED,true);
 stairSlabs(164.5,251.5,29.5,152.5,52,.38,0xffe0cc,FLAGS)
}
function kitchenEntrySlab(){
 absolute(()=>stairSlabs(201.5,232.5,121.5,138.5,ovenTop,.26,ivory,FLAGS))
}
function pantryGap(z){
 // Last east rib next to the stair. Local X ends at z=137.75.
 const l=4.82,r=throatMin-120.27,e=throatMax-120.27;
 wall((l+r)*.5,0,z,r-l,7.44,.62,0x887462,STONE);
 wall((e+17.48)*.5,0,z,17.48-e,7.44,.62,0x887462,STONE);
 box(ovenZ-120.27,6.462,z,2.725,.981,.64,0x887462,STONE);
 arch(ovenZ-120.27,0,z,2.611,6.47,.256,.963,0x938574,STONE,14);
 solid(ovenZ-120.27,6.394,z,2.64,.95,.61)
}
function stairLanding(w){
 return w.x>=ovenX-.1&&w.x<=ovenEnd+.1&&abs(w.z-ovenZ)<1.399
}
function onSculleryStep(x,z){return x>=ovenX&&x<ovenEnd&&abs(z-ovenZ)<1.339}
function roastWell(){
 tile(210,135);
 const col=0xab8e72,clay=0x9d6246,amber=0xcf9139;
 let length=ovenEnd-ovenX,centre=.5*(ovenEnd+ovenX),rise=ovenTop-lowStep;
 at(centre,lowStep,ovenZ,-PI/2,()=>{
  steps(0,0,0,throatMax-throatMin,length,rise,46,col,FLAGS,false);
  for(let i=0;i<46;i++){
   let l=length/46,z=length/2-(i+.5)*l,y=(i+1)*rise/46;
   box(0,y-.047,z+.454*l,2.635,.046,.068,i%6===0?0xc79147:0x6a5544,i%6?STONE:GILT);
   for(let s of [-1,1])box(s*.677,y+.003,z,.05,.004,.154,0xae7c4c)
  }
  for(let s of [-1,1]){
   for(let h of [1.036,1.134])rod([1.206*s,h,length*.5-.022],[1.206*s,h+rise,-length/2-.041],h===1.036?.071:.025,h===1.036?0x593423:amber,7,undefined,h===1.036?OAK:GILT);
   for(let k=0;k<=11;k++){
    let t=k/11,z=length*(.5-t),y=t*rise;
    box(s*1.229,y-.254,z,.133,1.392,.136,0x512f21,OAK);
    box(s*1.228,y+.875,z,.149,.082,.153,amber,GILT)
   }
  }
 });
 // Rough brick cheeks below, brass-capped balustrade above the kitchen opening.
 for(let s of [-1,1]){
  let a=206.957,b=217.509,high=ovenTop-lowStep;
  wall((a+b)/2,lowStep,ovenZ+s*1.411,b-a,high-.226,.166,clay,RED);
  let d=ovenEnd-ovenStart;
  wall((ovenStart+ovenEnd)/2,ovenTop-.256,ovenZ+s*1.379,d,.587,.168,0x895039,RED);
  solid((ovenStart+ovenEnd)/2,ovenTop-.05,ovenZ+s*1.369,d,1.148,.121);
  for(let i=0;i<=20;i++){
   let x=ovenStart+d*i/20;
   lathe(x,ovenTop+.307,ovenZ+s*1.379,[[0,.061],[.11,.075],[.18,.061],[.321,.039],[.438,.068],[.621,.055],[.739,.063]],6,0x7b462a,OAK)
  }
  box((ovenStart+ovenEnd)/2,ovenTop+.995,ovenZ+s*1.381,d+.118,.108,.249,0x5a3829,OAK);
  box((ovenStart+ovenEnd)/2,ovenTop+1.103,ovenZ+s*1.381,d+.116,.03,.219,amber,GILT);
  for(let x of [ovenStart,ovenEnd]){
   box(x,ovenTop,ovenZ+s*1.385,.223,1.288,.238,0x543520,OAK);
   lamp(x,ovenTop+1.284,ovenZ+s*1.385,.842,true)
  }
 }
 wall(ovenStart-.055,ovenTop-.16,ovenZ,.182,1.176,2.853,0x77452e,OAK);
 box(ovenStart-.052,ovenTop+1.01,ovenZ,.25,.117,2.842,amber,GILT);
 wall(ovenEnd+.087,lowStep,ovenZ,.169,rise-.201,2.677,clay,RED);
 for(let k=0;k<3;k++){
  let x=207.652+k*1.64;
  at(x,lowStep,ovenZ,-PI/2,()=>{
   arch(0,0,0,2.577,7.34,.183,.311,0xc3ab92,STONE);
   for(let s of [-1,1])box(1.321*s,0,0,.178,5.96,.321,0x977963,STONE);
   box(0,7.24,0,2.619,.231,.353,0xb29371,STONE);
   if(k%2===0)at(1.213*(1-k),3.016+k*1.093,0,-PI/2*(1-k),()=>{
    box(0,-.071,0,.342,.104,.534,iron);
    lamp(0,0,.126,.936,true)
   })
  })
 }
 // A pair of folding grilles. The central gate is permanently open.
 at(203.331,lowStep,125.76,0,()=>{
  eachSide(s=>{
   wall(s*1.455,0,0,.164,4.831,.18,0x564b3a,GILT);
   for(let h of [.227,1.736,3.049])box(s*1.436,h,-.572,.096,.144,1.216,0x524638,GILT);
   for(let k=0;k<5;k++)drum(s*1.436,0,-.16-k*.221,.043,3.315,7,0x534238,GILT)
  });
  arch(0,0,0,2.771,4.55,.093,.214,vermil,GILT);
  light(0,3.908,.463,4.384,[.61,.35,.216],false)
 });
 // Marks visible on both landings.
 for(let x of [202.891,218.347]){
  let y=x<210?lowStep+.013:ovenTop+.019,z=ovenZ;
  at(x,y,z,0,()=>{
   loop(0,0,0,.508,.029,0x85361c,32,GILT);
   for(let i=0;i<8;i++){
    let a=i*TAU/8;
    let point=(r,b)=>[r*sin(b),0,r*cos(b)];
    tri(point(.139,a-.26),point(.404,a),point(.139,a+.26),0x8a4a26,FLAGS)
   }
  })
 }
}
function registerKitchen(){
 site('The Serving Stair',218.36,135.698,-89,'On the kitchen side of the new range, a service stair goes all the way down to the Black Cells.','keep',52.09,-29);
 site('The Long Skull',193.352,117.833,106,'The kitchen door is on the right, between two iron grilles. On the left a passage leads to the sea.','keep',44.107,15)
}

