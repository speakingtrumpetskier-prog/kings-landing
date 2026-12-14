const ships=[];
function hull(x,y,z,a,s,color,sail=0,deck=false){
 if(x!==0||z!==0)shoals.push(rect(x,z,6.46*s,19.46*s,a));
 at(x,y,z,a,()=>{
  const mark=[[-10,.14,2.56],[-8.16,2.24,2.16],[-6,2.87,1.88],[-1.77,3.17,1.84],[3.68,3.08,1.88],[7.18,2.73,2.27],[9.46,2.04,2.67]];
  for(let j=0;j<mark.length-1;j++){
   let [z,w,h]=mark[j],[Z,W,H]=mark[j+1];
   eachSide(k=>{
    let p=(x,y,z)=>[k*x,y,z];
    quad(p(w*.37,-1.42,z),p(W*.37,-1.42,Z),p(W*.927,.49,Z),p(w*.927,.49,z),0x6b4c38,OAK);
    quad(p(w*.927,.49,z),p(W*.927,.49,Z),p(W,H+.3,Z),p(w,h+.3,z),0xbe875c,OAK);
    if(!(deck&&j===3&&k<0)){
    quad(p(w,h+.27,z),p(W,H+.27,Z),p(W,H+.74,Z),p(w,h+.74,z),color);
    quad(p(w*.86,h,z),p(W*.86,H,Z),p(W,H+.74,Z),p(w,h+.74,z),0xe6be86,OAK);
    rod(p(w,h+.79,z),p(W,H+.79,Z),.097,0xa8753a,6,.087);
    }
    rod(p(w,h+.23,z),p(W,H+.23,Z),.079,brass,6,.079,GILT);
    rod(p(w*.974,1.05,z),p(W*.974,1.05,Z),.07,0x6b4728);
    if(deck&&j!==3){let o=solid((w+W)*.47*k,h,(z+Z)*.5,.27,1.1,Z-z);o.ship=true}
   });
   quad([-w,h,z],[w,h,z],[W,H,Z],[-W,H,Z],0xffdaa8,OAK);
   if(deck)walkPlane(0,h,(z+Z)/2,max(.48,min(w,W)*1.87),Z-z,H-h)
  }
  if(deck)fixed(3102+deck.i,()=>logCabin(deck));
  else{
  box(0,.02,9.36,4.08,3.24,.34,0xb47953,OAK);
  box(0,2.26,7.76,4.1,1.77,3.56,0xbe9161,OAK);box(0,4.02,7.76,4.34,.25,3.87,0xe3c18f,OAK);
  for(let j=-1;j<=1;j++){
   panel(j*1.2,2.73,9.58,.72,.93,0xe9bc78,GLASS);
   at(j*1.22,2.63,5.93,PI,()=>panel(0,0,0,.79,1.07,0xeac78d,GLASS))
  }
  }
  if(deck)solid(0,1.61,-9,3.11,1.45,.54)
  rod([0,1.71,-6.3],[0,4.45,-14.64],.194,0x825633,7,.093);
  for(let j=0;j<(sail===0?1:2);j++){
   let h=j?12.74:17.41,Z=j?(deck?3.869:5.18):-2.53,w=j?3.86:5.82;
   frustum(0,1.79,Z,.241,h-1.79,.089,8,0x6b4229);
   if(deck)roundSolid(0,1.68,Z,.25,h);
   mast(0,h-.3,Z,2.41,color,2.69);
   rod([-w,h-1.36,Z],[w,h-1.36,Z],.1,0x775334,8);
   drum(0,h-1.15,Z,.74,.25,10,0xc6925e,OAK);
   eachSide(k=>{
    for(let v=0;v<3;v++)rod([k*2.91,2.36,Z+v*1.57-1.72],[0,h-(v===0?.13:1.3),Z],.032,0x504131,4);
    rod([k*w, h-1.36,Z],[k*2.44,2.55,Z+2.11],.036,0x58452c,4);
    for(let i=0;i<10;i++){
     let t=i/11;rod([2.88*k*(1-t),mix(2.4,h-1.22,t),Z-1.53*(1-t)],[2.88*k*(1-t),mix(2.4,h-1.22,t),Z+1.26*(1-t)],.024,0x764e32,4)
    }
   });
   if(sail>0){
    let sailPoint=(u,v)=>[(u-.5)*w*(1.96-.39*v),h-1.44-v*(h*.56+.61*sin(u*PI)),Z-.19-v*.37-1.62*sin(v*PI)*(.49+.52*sin(PI*u))];
    for(let i=0;i<10;i++)for(let k=0;k<7;k++){
     let u=i/10,v=k/7;
     quad(sailPoint(u,v+1/7),sailPoint(u+.1,v+1/7),sailPoint(u+.1,v),sailPoint(u,v),sail===2&&i%2?color:i===0||i===9?color:0xebd5ac,LINEN,.1,1/7,.87,1,u,v)
    }
   }else{
    for(let i=-5;i<6;i++)ball(i*.997,h-1.67,Z,.71,.42,.41,0xd9c9a2,6,4,LINEN)
   }
  }
  cord([0,4.31,-14.61],[0,17.11,-2.53],.32,.041,0x413526,10);
  cord([0,deck?5.29:3.56,9.34],[0,17.32,-2.53],.81,.042,0x4f3622,10);
  if(deck?.i===5){
   crate(-1.56,1.9,-4,.94,true);crate(-1.53,1.91,-5.11,.94,true);barrel(1.5,1.91,-4.4,1,true);barrel(1.6,1.89,4.06,.94,true);
   lamp(1.42,4.27,7.39,1.28);
   standing(.61,1.88,2.4,-1.45,'Captain','Marra');
   exhibit(-1.35,2.74,-3.96,'The harbour manifest','Three dozen oranges, a cage of quarrelsome birds, and an empty chest from Pentos. The chest alone was insured.','cargo')
  }
 },s)
}
function pier(x,end,long){
 const L=end-205,w=long?5.5:3.3,z=end-L*.5;
 tile(x,z);
 shoals.push(rect(x,z,w,L));
 addSlip(x,end,w);
 at(x,1.66,z,0,()=>{
  floorslab(0,0,0,w,L,0xeacba6,OAK,.46);
  for(let k of [-1,1]){
   for(let j=0;j<=L/3.52;j++){
    let u=j*3.52-L/2;
    drum(k*w*.49,-3.46,u,.2,4.09,8,0xdcb182,OAK);
    drum(k*w*.49,.32,u,.228,.16,8,iron);
    if(j%3===2)loop(k*w*.49,.21,u,.23,.034,0xd9b480,8);
    if(j===2||j===floor(L/3.52)){drum(k*w*.49,.54,u,.078,2.04,8,oak);lamp(k*w*.49,2.58,u,1.24,true)}
    if(j%4===1&&u<L/2-7&&!(x===-15&&abs(u+z-236)<2.3)){
     if(long&&k===-1)crate(k*(w/2-.8),.02,u,1,true);
     else barrel(k*(w/2-.47),.01,u,roll(.76,1),true)
    }
   }
  }
  for(let i=0;i<L/.4;i++)carpet(0,.008,L/2-.14-i*.4,w-.04,.014,0x352d1e);
  standing(-w*.32,.03,L/2-3.57,.36,'Fisher',x===-15?'Oss':null);standing(.41,.03,3.32,-.32,'Sailor');
  if(long){standing(-1.49,.03,-6.6,1.09,'Porter');standing(.8,.03,-5.63,-1.34,'Deckhand')}
 })
}
function crane(x,z,a,s=1){
 at(x,1.67,z,a,()=>{
  box(0,0,0,2.83,.37,2.94,0xbd8854,OAK);
  wall(0,0,0,.63,8.24,.61,0xe4af84,OAK);
  eachSide(k=>{
   rod([k*.27,.3,1.14],[k*.27,9.22,-5.74],.22,0x916238,5);
   beam([k*1.31,0,0],[k*.18,3.57,0],.21,0x714027);
   cord([k*.29,8.01,.01],[k*.29,9.19,-5.72],.31,.044,0x543825);
  });
  at(0,3.14,1.77,PI/2,()=>{
   for(let k of [-1,1]){
    torus(0,0,.91*k,2.13,.21,0x774b31,23);
    for(let j=0;j<10;j++)rod([0,0,.91*k],[2.18*cos(j*TAU/10),2.18*sin(j*TAU/10),.91*k],.082,0x65402c)
   }
   for(let j=0;j<22;j++)rod([2*cos(j*TAU/22),2*sin(j*TAU/22),-.91],[2*cos(j*TAU/22),2*sin(j*TAU/22),.91],.17,0x88603b,5);
   rod([0,0,-1.32],[0,0,1.32],.18,iron);
   solid(0,.1,0,3.74,2.6,2)
  });
  rod([0,9.3,-5.61],[0,3.8,-5.61],.046,0x62442a);
  eachSide(k=>rod([0,3.8,-5.61],[k*.64,2.32,-5.61],.057,0x58401f));
  crate(0,1.24,-5.61,1.41)
 },s)
}
function quayShops(){
 for(let i=0;i<13;i++){
  let x=-142+i*17.38;if(abs(x+15)<11)continue;
  tile(x,200);at(x,1.63,198,0,()=>{
   if(i%3===0){market(0,.012,0,0,0,i%2?0x29778a:0x843838)}
   else{
    box(0,-.37,0,11,.51,6.81,0xcfa470,OAK);
    walkPlane(0,.14,0,11,6.82);
    eachSide(k=>{
     for(let j=-2;j<=2;j++)box(j*2.48,0,k*2.99,.17,3.94,.19,0xdeac74,OAK);
     box(0,3.37,k*2.99,10.43,.23,.22,0xc59262,OAK)
    });
    pitchedRoof(11.59,3.58,7.58,1.87,i%2?0x6c6154:0xc99d7c,i%2?SLATE:TILE,.39);
    wall(0,0,-3.21,10.29,3.42,.13,0xd19f77,OAK);
    for(let k=0;k<8;k++){
     let u=k%4*2.33-3.81,z=floor(k/4)*1.69-2.14;
     if(odds(.45)){crate(u,.14,z,1.36,true);crate(u,1.21,z,1.18,true)}
     else{barrel(u,.14,z,1.32,true);barrel(u+1.03,.14,z,1,true)}
    }
    lamp(2.32,2.41,3.15,1.29);
    standing(-.45,.15,2.22,0,'Dockhand')
   }
  })
 }
}
function promontory(){
 // Weathered outcrops below Aegon’s High Hill. Keep a passage clear beside the postern.
 for(let i=0;i<3;i++){
  let a=i*.5;
  for(let j=0;j<86;j++){
   let t=j/85,x=i===0?109+t*148:i===1?260+roll(.7,6.6):113+t*143,z=i===1?24+t*148:i===0?177+roll(-3,12):195+roll(-2,7);
   if(i===1&&abs(z-84)<11)continue;
   let h=i===1?roll(11,38):i===0?roll(14,38):roll(3,17),r=roll(3.9,11.4);
   if(i!==1)h*=smooth(99,149,x);
   tile(x,z);let col=pick([0xada08e,0x8f7f6d,0xa08c73,0x746954,0xafa398]);
   at(x,-5,z,roll(-.34,.34),()=>{
    frustum(0,0,0,r,h*.92+2,r*.68,ri(6,9),col,ROCK);
    ball(0,h*.9+1,0,r*.73,r*.51,r*.77,tint(col,.93),7,4,ROCK,.23);
    if(h>20&&odds(.42))tree(0,h*.92+2,0,.62,1,false)
   })
  }
 }
 tile(263,83);fixed(11267,thePips);at(261.14,land(261.14,84.51),84.51,PI/2,()=>{
  floorslab(0,.06,0,9,6,0xe2c9a7,STONE,6);gateway(0,0,-2.42,7.7,5.34,1.15,2.11,3.11,WHITE,RED,paleRose,9);lamp(1.79,1.74,-1.6,1.2)
 });
 for(let j=0;j<106;j++){
  let x=roll(114,287),z=roll(204,234),h=roll(1,5.8);
  tile(x,z);ball(x,-2,z,h,h,h*.77,pick([0x786e5c,0x998571,0x857664]),7,4,ROCK,.27);
  if(h>=1.75)shoals.push(rect(x,z,h*1.76,h*1.47))
 }
}
function tourney(){
 tile(-209,202);
 at(-212,1.64,202,0,()=>{
  floorslab(0,.03,0,61,18,0xd9bb87,EARTH,.23);
  for(let k of [-1,1]){
   for(let i=0;i<5;i++){
    let z=k*(6+i*.77);
    for(let [mid,w] of k<0?[[-9.75,21.5],[15,11]]:[[0,41]]){
     box(mid,-.02,z,w,.41+i*.45,.92,0xd4a778,OAK);
     walkPlane(mid,.39+i*.45,z,w,.91)
    }
   }
   for(let j=-4;j<=4;j++){
    let x=j*5.1;
    if(!(j===1&&k<0))box(x,0,k*9.21,.16,5.64,.16,oak);mast(x,5.6,k*9.21,2.9,pick(canvasDyes),1.54);
    if(j%2&&!(k<0&&j===1))standing(x+.56,1.29,k*7.61,k>0?PI:0,'Spectator')
   }
   box(0,5.17,k*9.21,41.22,.21,.24,oak)
  }
  for(let j=0;j<12;j++){
   box(j*3-16.5,0,0,.16,1.17,.16,0x76472b);
   if(j<11)box(j*3-15,1,0,3,.12,.11,j%2?cream:wine)
  }
  solid(0,0,0,34,1.1,.16);
  for(let j of [-1,1]){
   let c=j<0?0x6a2837:0x284955;
   frustum(j*24,0,1.7,3.4,3.43,3.4,12,c,LINEN);
   frustum(j*24,3.36,1.7,3.7,3.14,0,12,cream,LINEN);
   roundSolid(j*24,0,1.7,3.42,5.9);mast(j*24,6.4,1.7,2.3,c,2.11);
   standing(j*19,.03,1.85,-j*PI/2,'Groom')
  }
  exhibit(-16.44,1.41,0,'The day’s entries','Thirty-seven names in a tidy hand. Beside the last one, the clerk has drawn a fish with a crown.','tourney')
 });
}
function buildHarbour(){
 fixed(3179,()=>{
  for(let x=-156;x<95;x+=12.5){
   tile(x,211);floorslab(x,1.635,210.43,12.51,8.5,cream,COBBLE,3.3);
   eachSide(k=>{
    drum(x+k*3.8,-.3,214.34,.33,2.94,10,0xe8c795,OAK);
    drum(x+k*3.8,2.29,214.34,.356,.13,10,iron)
   })
  }
  let piers=[-147,-123,-95,-61,-35,-15,11,42,71,95];
  for(let [i,x] of piers.entries()){
   let end=ri(232,244);if(i===5)end=246;
   pier(x,end,i%2===1);
   let X=x+8.64,Z=end-9.63;tile(X,Z);
   if(i===5)fitVessel(X,Z,i,0x284d5c,1,1);
   else{
    roll(-.17,.17);let s=roll(.7,1.14),c=pick(canvasDyes),sail=pick([0,1,2,0]);
    fitVessel(X,Z,i,c,sail,s)
   }
   if(i%2===0){crane(x-6,211.7,PI+roll(-.63,.53),roll(.86,1.21))}
   else{
    for(let j=0;j<5;j++)crate(x-4.91+j*.94,1.648,209.12,roll(.74,1.04),true)
   }
  }
  for(let i=0;i<27;i++){
   let x=roll(-310,307),z=roll(283,396),a=roll(-PI,PI);
   tile(x,z);hull(x,0,z,a,roll(.66,1.7),pick(canvasDyes),i%3?1:2)
  }
  quayShops();tourney();promontory();fixed(3341,smugglerStair);fixed(817,rigPatchwork)
 })
}
