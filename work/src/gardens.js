// Terraces and planting. Small close-range leaf clusters are separate from the distant tree crowns.
function cypress(x,y,z,h=6.2,shade=0x395133,hit=true){
 let s=h/6.2;
 at(x,y,z,0,()=>{
  let k=ri(0,60);plantRecord(0,0,0,"cypress",shade);
  if(hit)roundSolid(0,-.33,0,.235,3);
  frustum(0,-.89,0,.179,3.1,.077,7,0x563e27);
  let prof=[[.91,.21],[1.34,.59],[2.5,.69],[4.32,.53],[5.72,.24],[6.58,.013]];
  for(let i=1;i<prof.length;i++){
   let [b,r]=prof[i-1],[t,u]=prof[i];
   for(let j=0;j<8;j++){
    let p=(J,a,R)=>{let v=TAU*J/8,l=R*(.72+.49*hash(k+J%8,round(3*a)));return [l*sin(v),a+.276*hash(k+J%8,round(3*a)),l*cos(v)]};
    quad(p(j,b,r),p(j+1,b,r),p(j+1,t,u),p(j,t,u),tint(shade,roll(.79,1.12)*(.78+.075*i)),FOLIAGE)
   }
  }
  detail(2,()=>{
   for(let i=0;i<21;i++){
    let a=i*2.394,b=roll(1.18,5.7),r=(1-abs((b-2.56)/4.71))*.54;
    frustum(sin(a)*r,b,cos(a)*r,.235,roll(.52,1.38),.013,6,tint(shade,roll(.86,1.3)),40)
   }
  })
 },s)
}
function shrub(x,y,z,r=1,c=0x6b7936,petals=false){
 plantRecord(x,y,z,'shrub',c,r).petals=petals;
 leafMass(x,y+.33*r,z,r,.77*r,.88*r,c,8,4,FOLIAGE,.24);
 detail(2,()=>{
  for(let j=0;j<15;j++){
   let a=j*2.4,l=roll(.46,1.04)*r;
   let u=x+l*cos(a),v=z+l*sin(a),h=y+roll(.15,.84)*r;
   leafMass(u,h,v,r*.29,r*.31,r*.28,tint(c,roll(.84,1.31)),5,3,FOLIAGE,.24);
   if(petals&&odds(.7))ball(u,h+r*.26,v,r*.08,r*.11,r*.093,pick([0xe098aa,0xc84443,0xecc5bc,0xa02e40]),4,3)
  }
 })
}
function grassClump(x,y,z,s=1){
 let col=pick([0x838449,0xa49743,0x79762d,0x6d803d,0x897534]);
 for(let i=0;i<11;i++){
  let u=roll(-.143,.143)*s,d=roll(-.13,.13)*s,v=roll(.14,.48)*s;
  let p=[x+u,y-.05,z+d],b=[x+u*1.72+.018,y+v*.62,z+d*1.77],t=[x+u*2.53+.141,y+v,z+d*2.08];
  let c=tint(col,roll(.77,1.26));
  quad(p,plus(p,[.027*s,0,.036*s]),plus(b,[.026*s,0,.023*s]),b,c,FOLIAGE,1,1,.63);
  tri(b,plus(b,[.028*s,0,.024*s]),t,tint(c,1.13),FOLIAGE)
 }
}
function leafTree(x,y,z,s=1,kind=0){
 const colors=kind===1?[0x6a7934,0x87903f,0x798639,0x92954d]:kind===2?[0xba5142,0xbf673e,0xd58a3d,0xdfaa48]:[0x445d36,0x5d6d2d,0x7f854a,0x627847];
 at(x,y,z,0,()=>{
  let arbor=plantRecord(0,0,0,'fruit',colors[0]);
  roundSolid(0,-.71,0,.39,2.83);frustum(0,-.84,0,.381,3.42,.197,8,0x523e2a,OAK);
  detail(2,()=>rootCrown(false));
  for(let j=0;j<8;j++){
   let a=j*2.41,h=roll(3.47,5.71),r=j===0?.08:roll(1.08,2.23);
   let v=[sin(a)*r,h,cos(a)*r],b=[sin(a-.23)*r*.61,h-1.03,cos(a-.23)*r*.61];
   rod([0,1.98+roll(-.27,.41),0],b,.145,0x634632,6,.084);rod(b,v,.088,0x57442d,5,.031);
   let c=pick(colors);
   arbor.branches.push([...v,c]);
   leafMass(...v,roll(.98,1.36),roll(.91,1.29),roll(.91,1.39),tint(c,.85),7,4,FOLIAGE,.25);
   detail(1,()=>{
    for(let i=0;i<6;i++){
     let k=i*2.38,dr=roll(.69,1.3);
     leafMass(v[0]+cos(k)*dr,v[1]+roll(-.31,.89),v[2]+sin(k)*dr,.68,.58,.74,tint(c,roll(.87,1.26)),6,3,FOLIAGE,.31)
    }
   });
   detail(2,()=>{
    for(let i=0;i<46;i++){
     let k=roll(0,TAU),p=roll(-1.11,1.38),l=roll(1.17,1.82),r=l*cos(p);
     let X=v[0]+cos(k)*r,Y=v[1]+l*sin(p),Z=v[2]+sin(k)*r;
     let f=pick(colors);
     tri([X-.13,Y,Z],[X+.13,Y+.07,Z+.13],[X+.06,Y+.27,Z+.04],f,FOLIAGE);
     tri([X,Y,Z-.13],[X+.09,Y+.1,Z+.11],[X-.06,Y+.18,Z+.04],tint(f,1.28),FOLIAGE)
    }
   })
  }
 },s)
}
function saltBluff(){
 // Red sandstone foundations and layered bedrock face the bay.
 for(let j=0;j<41;j++){
  let x=111+j*3.48,z=154+roll(0,3.6),h=land(x,z);
  tile(x,z);
  const H=min(44,h+2.26);
  at(x,H,z,roll(-.23,.23),()=>{
   let c=pick([0x978370,0x8a7160,0x817263,0xaf9a7f]);
   frustum(0,-17,0,5.1,16,3.72,8,c,ROCK);
   ball(0,-1.49,.21,3.86,2.09,3.74,c,7,4,ROCK,.17);
   if(j%3!==1)shrub(.12,.28,1.03,1.42,pick([0x5b6228,0x5a623c,0x838146]));
   if(j%5===0)cypress(-.32,.07,.5,roll(5,8),0x314630,false)
  })
 }
 for(let j=0;j<31;j++){
  let x=109+j*2.6,z=160+roll(0,4.8),h=land(x,z);
  tile(x,z);at(x,h-5.29,z,roll(-.23,.26),()=>{
   let rr=roll(2.12,4.28);
   frustum(0,-12,0,rr*1.46,16.8,rr,8,0x977f66,ROCK);
   ball(0,4.6,0,rr,rr*.76,rr,7+0x937d64,6,4,ROCK,.3);
   if(odds(.42))shrub(.4,6,-.53,1.21,0x72703a)
  })
 }
 for(let [x,z,h,w,d] of [[109,146,31,6,11],[112,132,35,7,10],[105,157,29,5,10]]){
  tile(x,z);
  at(x,h,z,-PI/2,()=>{
   box(0,-13,0,d,12.96,w,0xcb9677,STONE);
   box(0,-.36,0,d+.56,.42,w+.41,paleRose,STONE);
   solid(0,-13,0,d,13,w);
   for(let k=-1;k<=1;k++){
    archFill(k*d*.302,-7.92,w*.5+.035,2.09,6.74,0x533726);
    arch(k*d*.302,-7.92,w*.5+.125,2.09,6.74,.36,.55,cream,STONE);
    cypress(k*d*.34,.01,w*.21,roll(5.5,9.4),0x455433,false)
   }
  })
 }
}
function greenery(){
 fixed(573,()=>{
  saltBluff();
  // Preserve clear lines of travel on the major streets. Planters occupy street edges.
  for(let r of streets){
   if(r.width<7.6||r.len<24||r.name==='King’s Way')continue;
   for(let i=-r.len/2+8;i<r.len/2-7;i+=roll(12,23)){
    let s=pick([-1,1]),offset=s*(r.width*.5-1.19);
    let x=r.x+i*r.c+offset*r.s,z=r.z-i*r.s+offset*r.c,y=land(x,z);
    if(squares.some(([u,v,r])=>dd(x,z,u,v)<(r+5)**2)||x>100&&z>18||!inCity(x,z)||abs(land(x+1,z)-y)>.44||obstructed(x,y,z,1.8))continue;
    if(homes.some(o=>dd(o.fX,o.fZ,x,z)<2.7**2)||gates.some(g=>dd(g.x,g.z,x,z)<21**2))continue;
    tile(x,z);at(x,y,z,r.a,()=>{
     drum(0,-.52,0,.81,.81,9,0xc4a47f,STONE);drum(0,.29,0,.89,.13,9,cream,STONE);
     drum(0,.422,0,.714,.02,9,0x684425);
     if(odds(.31))leafTree(0,.38,0,roll(.81,1.12),odds(.75)?1:2);else cypress(0,.4,0,roll(4.5,8));
     roundSolid(0,-.37,0,.81,.821);
     detail(2,()=>grassClump(.26,.44,.11))
    })
   }
  }
  let existing=[];
  for(let i=0;i<1540;i++){
   let x=roll(-259,225),z=roll(-208,167),y=land(x,z);
   if(!inCity(x,z)||!free(rect(x,z,1.15,1.15),.46)||obstructed(x,y,z,.97)||squares.some(q=>dd(q[0],q[1],x,z)<(q[2]+.9)**2))continue;
   if(homes.some(o=>dd(o.fX,o.fZ,x,z)<2.46**2)||x>99&&z>0||existing.some(o=>dd(o.x,o.z,x,z)<2.9**2))continue;
   existing.push({x,z});tile(x,z);
   if(odds(.51))cypress(x,y,z,roll(4.86,9.9),pick([0x34462c,0x4c582a,0x455832]));
   else if(odds(.5))leafTree(x,y,z,roll(.76,1.15),ri(0,2));
   else{shrub(x,y,z,roll(.6,1.67),pick([0x646f41,0x646a34,0x726734]),odds(.4));detail(2,()=>grassClump(x+.42,y,z+.4))}
  }
  for(let i=0;i<490;i++){
   let x=roll(-357,270),z=roll(-356,157);
   if(inCity(x,z)||farmReserved(x,z)||x>239||gates.some(g=>dd(g.x,g.z,x,z)<28**2))continue;
   let h=land(x,z);tile(x,z);
   if(h>3){
    let c=pick([0x465833,0x595c31,0x53653d,0x788243]);
    fixed(17389+i,()=>{
     let H=roll(3.08,5.34),r=roll(1.2,2.38);
     rod([x,h-.424,z],[x+.361,h+H,z-.143],.263,0x644428,6,.139,OAK);
     if(x> -334&&z> -334)roundSolid(x,h-.842,z,.308,H+.583);
     for(let j=0;j<5;j++){
      let a=j*2.36,u=x+r*.72*sin(a),v=z+r*.75*cos(a),b=h+H+roll(-.284,1.374);
      if(j===4){u=x;v=z;b+=1.243}
      rod([x+.167,h+H*.481,z-.104],[u,b,v],.147,0x714b2d,5,.082);
      ball(u,b,v,r*.83,r*1.014,r*.813,tint(c,roll(.83,1.14)),6,3,FOLIAGE,.184);
      detail(1,()=>{
       for(let k=0;k<3;k++)ball(u+r*.692*sin(k*2.19),b-.523+.821*cos(k),v+r*.702*cos(k*2.19),.917,1.12,.981,c,6,4,FOLIAGE,.262)
      })
     }
    })
   }
  }

 })
}
