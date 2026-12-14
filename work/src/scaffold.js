// A free-standing seven-flight construction tower. Keep the unobstructed ground
// beneath the high decks available to the street patrols and horses.
const gantryX=-65.7,gantryZ=91.158,gantryBase=12.454;
const palmFloor=needleSite[1]+palmHeight-.045,gantryRise=(palmFloor-gantryBase)/7;
const stagePlane=(...args)=>{let p=walkPlane(...args);p.raisedYard=true;return p};
const passEnd=[-70.357,85.777],passStart=[gantryX-1.614,gantryZ-3.157];
function scaffoldBridge(){
 let dx=passEnd[0]-passStart[0],dz=passEnd[1]-passStart[1],D=hypot(dx,dz);
 at(passStart[0],palmFloor,passStart[1],atan2(dx,dz),()=>{
  let width=1.444;
  for(let i=0;i<6;i++)box((i-2.5)*.236,-.133,D*.5,.231,.133,D+.5+roll(-.21,.214),i%2?0x97674c:0xb48459,OAK);
  for(let i=0;i<6;i++){
   let z=i*D/5;
   box(0,-.284,z,1.844,.165,.176,0x583822,OAK);
   if(i===5||i===0)continue;
   for(let s of [-1,1]){
    let x=s*.736;
    box(x,-.39,z,.126,1.54,.126,0x8e5b39,OAK);
    loop(x,.84,z,.085,.036,0xebb462,8);loop(x,.924,z,.084,.024,0xceb690,8);
    if(i<4){
     cord([x,.86,z],[x,.86,z+D/5],.066,.039,0xd9a661);
     cord([x,.41,z],[x,.41,z+D/5],.144,.023,0x88552c)
    }
   }
  }
  stagePlane(0,0,D*.5,width,D+.374);
  solid(0,-.26,D*.5,width,.246,D+.08);
  eachSide(s=>{
   let r=.997,w=D*.818-r;
   solid(.741*s,-.15,w*.5+r,.11,1.11,w);
   box(.515*s,-.366,D*.5,.22,.234,D+.146,0x754627,OAK)
  })
 })
}
function scaffoldFlight(i){
 const n=17,L=4.86,H=gantryRise,t=L/n,h=H/n;
 // The lower treads remain open. No enclosing collision box inside the stairs.
 at(0,i*H,0,i%2?PI:0,()=>{
  for(let j=0;j<n;j++){
   let z=L/2-t*(j+.5),y=h*(j+1);
   box(-.954,y-.117,z,1.891,.117,t+.034,j%3?0xb37d53:0xac774a,OAK,.73);
   for(let x of [-1.61,-.31])box(x,y+.002,z,.057,.006,.06,0x392a23);
   if(j%4===0||j===n-1){
    box(-1.879,y-.27,z,.086,1.24,.099,0x865533,OAK);
    if(j%8===0)box(-1.873,y+.89,z,.13,.074,.157,0xe2a540,GILT)
   }
  }
  for(let x of [-1.648,-.242])rod([x,-.201,L/2+.121],[x,H-.146,-L/2-.071],.166,0x613623,5,.161,OAK);
  rod([-1.879,1.033,L/2],[-1.879,H+1.015,-L/2],.069,0xa87743,6,.07,OAK);
  rod([-.061,.978,L/2],[-.061,H+.994,-L/2],.067,0x955723,6,.071,OAK);
  rod([-.061,.504,L/2],[-.061,H+.531,-L/2],.027,0x69371a,6,.027,OAK);
  for(let j=0;j<4;j++){
   let z=L/2-(j+.5)*L/4,y=H*(j+.5)/4;
   solid(-1.95,y-.68,z,.177,1.881,L/4+.022);
   box(-.061,y-.211,z,.087,1.255,.091,0x62432c,OAK)
  }
  stagePlane(-.969,H-.02,0,1.951,L+.036,-H+.102);
  // Lashings and diagonal braces seen against the sky from below.
  rod([-2.104,.372,-3.157],[-2.104,H+2.16,3.109],.088,0x926a49,5,.098,OAK);
  if(i<6)rod([-2.146,H+.44,-3.25],[-2.146,.426,3.007],.082,0x8a6744,5,.094,OAK)
 })
}
function scaffoldLanding(i){
 let z=3.207;
 at(0,i*gantryRise,0,i%2?PI:0,()=>{
  let glaze=0x285852;
  for(let k=-3;k<=3;k++)box(.012,-.157,z+k*.223,4.046,.157,.219,0xad7c53,OAK);
  stagePlane(0,0,z,3.977,1.621);
  solid(0,-.282,z,3.946,.273,1.59);
  for(let dz of [-.618,.624]){
   box(0,-.371,z+dz,4.586,.241,.225,0x8c562e,OAK);
   box(0,-.341,z+dz,4.079,.176,.244,glaze);
   for(let x of [-1.912,1.912]){
    box(x,-.53,z+dz,.253,.377,.293,0x42231b,OAK);
    box(x,-.267,z+dz,.254,.104,.317,vermil,GILT)
   }
  }
  for(let s of [-1,1]){
   if(i===7&&s===1)continue;
   for(let h of [.527,.996])box(s*1.946,h,z,.118,.106,1.713,glaze,OAK);
   solid(s*1.98,-.162,z,.164,1.254,1.53)
  }
  if(i<7&&i>0||i===7){
   let w=i===7?1.75:4,x=i===7?-1.07:0;
   solid(x,-.063,3.97,w,1.207,.129);
   for(let h of [.376,1.024])box(x,h,3.976,w,.122,.113,glaze,OAK);
   for(let j=0;j<5;j++)box(x-w/2+w*j/4,.032,3.976,.078,1.138,.081,0x93542c,OAK);
   lamp(x,1.132,3.926,.93,true)
  }
  if(!i){
   // A short apron meets the sloping pavement below the tower.
   at(0,.0,3.961,0,()=>{
    for(let j=0;j<6;j++)box(-.768,-.15-.089*j,.137+j*.269,2.309,.153,.281,0x92623c,OAK);
    stagePlane(-.768,.001,.792,2.32,1.733,-.524)
   })
  }
  // Lacework across the closed handrail points to the continuing flight.
  if(i&&i!==7){
   let s=i%2?1:-1;
   for(let j=0;j<2;j++)for(let k of [-1,1])rod([-.34-.263*j,.699+k*.164,3.9],[.016-.263*j,.699,3.9],.046,shellGold,5,.046,GILT)
  }
 })
}
function buildScaffold(){
 tile(gantryX,gantryZ);
 at(gantryX,gantryBase,gantryZ,0,()=>{
  for(let x of [-2.042,2.042])for(let z of [-3.991,-2.44,0,2.44,3.991]){
   let H=gantryRise*7+(x<0&&z< -3.51?-.399:1.86);
   wall(x,-1.479,z,.219,H+1.479,.212,0x85512e,OAK);
   box(x,-.85,z,.431,1.276,.377,0x544337,STONE);
   for(let j=0;j<=7;j++){
    for(let h of [-.111,.049])box(x,j*gantryRise+h,z,.251,.108,.249,j%2?0x343730:0x8e7762,OAK)
   }
   if(H>gantryRise*7)frustum(x,H,z,.16,.354,.034,6,vermil,GILT);
   if(abs(z)>3.18&&H>gantryRise*7)lamp(x,H+.25,z,1.282,true)
  }
  solid(0,-1.223,0,.139,22.761,4.924);
  for(let i=0;i<8;i++){scaffoldLanding(i);if(i<7)scaffoldFlight(i)}
  // The side of the scaffold is stretched with three dyed sailcloths.
  for(let side of [-1,1])for(let j=0;j<3;j++){
   let y=3.84+5.768*j,z=side===1?-.944:1.238;
   if(side<0&&j===2)continue;
   let P=(u,v)=>[side*(2.211+.132*sin(PI*u)+.176*sin(PI*v)+.056*sin(33*u-3*v)),y-v*(3.873+.431*sin(u*PI)),z+(u-.5)*2.127+.343*v*v];
   patchGrid(19,12,(u,v,i,k)=>{
    let f=i===1||i===18||k===11;
    return [P(u,v),f?0xe3be81:j%2?0xad4931:0x256059,LINEN,u*2.33,v*4]
   });
   for(let s of [0,1])rod(P(s,0),[2.07*side,y+.11,z+(s-.5)*2.274],.064,0x966643,5,.063,OAK)
  }
 });
 scaffoldBridge()
}
function needleSights(){
 site('The Sailmaker',-77.311,87.226,41,'Find the green and russet scaffold on the right. The workmen have left a bridge to her open hand.','place',null,55);
 let p=copperPoint(2.042,palmHeight+.041,9.722);
 site('The Open Palm',p[0],p[2],17,'A sailmaker holds out her hand to the birds of the city. Follow the planks to return to the lane.','place',p[1],28).lofty=true
}

// The ground planner is a height field. Join it to an explicit polyline at
// the sloping apron, so a request from a landing also works in reverse.
let foundrySteps=null;
function needleClimb(){
 let list=[[-66.66,11.942,96.842]];
 for(let i=0;i<8;i++){
  let y=gantryBase+i*gantryRise,s=i%2?-1:1;
  if(i)list.push([gantryX+s*.957,y,gantryZ+s*3.176]);
  if(i<7){
   list.push([gantryX-s*.957,y,gantryZ+s*3.176]);
   list.push([gantryX-s*.957,y,gantryZ+s*2.432]);
   list.push([gantryX-s*.957,y+gantryRise,gantryZ-s*2.433])
  }
 }
 list.push([passStart[0],palmFloor,passStart[1]],[passEnd[0],palmFloor,passEnd[1]],copperPoint(2.051,palmHeight,8.876),stitchAnchor());
 let pts=[];
 for(let i=0;i<list.length;i++){
  let a=list[max(i-1,0)],b=list[i],n=max(1,round(hypot(...sub(a,b))/.395));
  for(let j=1;j<=n;j++){
   let x=mix(a[0],b[0],j/n),z=mix(a[2],b[2],j/n),y=mix(a[1],b[1],j/n);
   pts.push({x,y:floorAt(x,z,y),z})
  }
 }
 return pts
}
function yardIndex(p,s=false){
 if(p.x< -72.743||p.x> -63.487||p.z<83.042||p.z>95.812)return -1;
 let y=targetFloor(p);
 if(y<13.351)return -1;
 let list=foundrySteps||=needleClimb(),best=-1,cost=s?2.219:1.747;
 for(let i=0;i<list.length;i++){
  let q=list[i],d=dd(q.x,q.z,p.x,p.z)+1.866*(q.y-y)**2;
  if(d<cost){cost=d;best=i}
 }
 return best
}
function needleJourney(P,s){
 let a=yardIndex(P),b=yardIndex(s,true);
 if(a<0&&b<0)return null;
 let q=foundrySteps||=needleClimb();
 if(a>=0&&b>=0)return joinTrips(a<b?q.slice(a,b+1):q.slice(b,a+1).reverse());
 if(a>=0)return joinTrips(q.slice(0,a+1).reverse(),firstLeg(q[0],s));
 return joinTrips(firstLeg(P,q[0]),q.slice(0,b+1))
}
