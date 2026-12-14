const rooftops=[0xe0a883,0xd7ab94,0xffe0b5,0xffecd8,0xe0b7a1,0xfec298,0xf2d1b0,0xd99f7c,0xd3c3b6];
const plaster=[0xfff2e1,0xe9bc91,0xf8cf97,0xfce2ba,0xead2bd,0xdda98a,0xede5cc,0xb0bbb6,0xe0b697,0xf5f1e5,0xfbd5bd,0xbf8a73];
const dye=[0x486961,0x804336,0x496060,0xac6d3d,0x495646,0x613f35,0x425c69,0x875638,0x704826];
const canvasDyes=[0xa32438,0x146273,0x456649,0xd78a28,0x8f2631,0x2b5757,0x6a3550,0xb14724];
const namesByUse=['The Lampmaker','A baker’s kitchen','The Cloth House','A merchant’s home','The cooper’s loft','A scribe’s room','Family dwelling','A winesink','A dyer’s shop','The salt pantry','A stonemason’s home','The spice shop'];
function addHome(x,z,w,d,a,road,custom,force=false){
 let shape=rect(x,z,w,d,a);
 if(!force&&(!inCity(x,z)||!free(shape,.33)))return;
 const s=shape.s,c=shape.c,fx=x+s*d*.5,fz=z+c*d*.5,y=land(fx,fz)+.12;
 const v=land(x-s*d*.55,z-c*d*.55),rise=abs(v-y);
 if(!force&&(rise>4.4||y<1.44||x>103&&z>9))return;
 let poor=(x>28&&x<147&&z< -3&&z> -98)||z>148||w<5.8;
 let rich=!poor&&(z< -145||x< -88&&z<26||x>108||y>21||w>9);
 let height=ri(2,rich?4:poor?3:4);
 if(road&&road.width>8&&odds(.3))height++;
 if(w<6)height=min(height,3);
 let h=3.27+(height-1)*roll(2.55,3.15),use=ri(0,11);
 if(rich&&odds(.55))use=pick([2,3,5,8]);
 let o=Object.assign(shape,{y,ht:h,floors:height,fX:fx,fZ:fz,poor,rich,use,street:road?.name||district(x,z),custom,seed:ri(1,987654321),idx:homes.length});
 homes.push(o);roomGrid.add(o);reserve(o,'building');return o
}
function planHouses(){
 fixed(385,()=>{
  // Both faces of each main road first, then fit smaller plots to the irregular gaps.
  for(let r of streets){
   let w0=r.width>=8?7.6:5.4;
   eachSide(side=>{
    let t=-r.len/2+.35;
    while(t<r.len*.5-2.6){
     let w=roll(w0,w0+3.5),d=roll(6.4,10.2),a=r.a+(side>0?PI:0)+roll(-.044,.044),gap=roll(.44,1.32);
     for(let j=0;j<5;j++){
      let g=side*(.5*r.width+d*.5+gap),u=t+w*.5;
      let x=r.x+r.c*u+r.s*g,z=r.z-r.s*u+r.c*g;
      if(addHome(x,z,w,d,a,r))break;
      w=max(4.9,w-.8);d=max(5.65,d-.82)
     }
     t+=w+roll(.46,1.69)
    }
   })
  }
  for(let p=0;p<46000;p++){
   let x=roll(-263,237),z=roll(-224,181);
   if(!inCity(x,z)||x>101&&z>8||!free(rect(x,z,4.15,4.15)))continue;
   let near=streets[0],D=1e9;
   for(let r of streets){let d=lineDist(x,z,r.start,r.end);if(d<D){near=r;D=d}}
   let a=near.a+((x-near.x)*near.s+(z-near.z)*near.c>0?PI:0);
   a+=roll(-.11,.11);let w=roll(4.68,8.19),d=roll(5.36,8.86);
   if(free(rect(x,z,w,d+1.23,a),.62))addHome(x,z,w,d,a,near)
  }
 });
 streetscape()
}
function pitchedRoof(w,y,d,h,c,mat=TILE,hip=.75){
 const x=w/2,z=d/2,r=max(.14,x-hip),v=hypot(z,h)/meter[mat],u=w/meter[mat];
 let k=hip/meter[mat];
 const a=[-x,y,z],b=[x,y,z],p=[-x,y,-z],q=[x,y,-z],l=[-r,y+h,0],t=[r,y+h,0];
 for(let [A,B,C,D] of [[a,b,t,l],[q,p,l,t]]){
  let n=unit(cross(sub(B,A),sub(D,A)));
  vertex(A,n,0,v,c,mat,.87);vertex(B,n,u,v,c,mat,.87);vertex(C,n,u-k,0,c,mat);vertex(D,n,k,0,c,mat);mesh.face(true)
 }
 for(let [A,B,C] of [[p,a,l],[b,q,t]])tri(A,B,C,c,mat,[0,v,d/meter[mat],v,d/meter[mat]/2,0]);
 box(0,y-.19,0,w,.19,d,tint(c,.66),OAK,1,16);
 if(mat!==0)box(0,y+h-.062,0,r*2+.23,.174,.21,tint(c,.74),mat)
}
function frontWindows(w,z,h,n,rows,c,timber,rich,side=0,open=-1){
 const gap=w/n,rh=(h-3.25)/rows;
 for(let row=0;row<rows;row++){
  let y=3.3+row*rh+.55;
  for(let j=0;j<n;j++){
   let x=(j+.5-n*.5)*gap,u=min(1.2,gap*.43),v=min(1.62,rh*.56);
   let pane=odds(.5)?0xa8977f:0x62503b;
   if(!side&&open===j){
    box(x,y-.112,z+.058,u+.33,.125,.37,rich?cream:oak,rich?STONE:OAK);
    box(x,y+v,z+.035,u+.3,.112,.21,rich?cream:oak,rich?STONE:OAK);
    eachSide(s=>{
     box(x+s*(u*.5+.051),y,z+.017,.098,v,.194,rich?cream:oak,rich?STONE:OAK);
     let b=x+s*(u*.76+.115);panel(b,y,z+.082,u*.46,v,c,OAK,.32,.82);
     detail(2,()=>{for(let k of [.17,v-.23])panel(b,y+k,z+.094,u*.464,.061,tint(c,.67))})
    });
    detail(2,()=>{box(x,y,z,.043,v,.073,oak);box(x,y+v*.69,z,u,.053,.074,oak)});
    continue
   }
   if(!side){
    panel(x,y-.09,z+.032,u+.18,v+.19,ink);
    panel(x,y,z+.047,u,v,pane,WINDOW);
    box(x,y-.198,z+.119,u+.4,.14,.32,rich?cream:oak,rich?STONE:0,1,34)
   }else{odds(.36)}
   if(!side&&odds(.74)){
    let closed=odds(.17);eachSide(s=>{
     const q=closed?x+s*u*.25:x+s*(u*.754+.087);
     panel(q,y,z+.081,u*.485,v,tint(c,roll(.91,1.21)),OAK,.29,.8);
     detail(2,()=>{
      for(let k of [.16,v-.24])panel(q,y+k,z+.092,u*.485,.065,tint(c,.8));
      beam([q-u*.19,y+.26,z+.096],[q+u*.19,y+v-.21,z+.096],.045,tint(c,.7))
     })
    })
   }
   if(!side)detail(2,()=>{
    box(x,y,z+.067,.05,v,.042,oak);box(x,y+v*.6,z+.068,u,.045,.045,oak);
    if(rich)box(x,y+v+.1,z+.135,u+.44,.131,.32,cream,STONE);
   })
  }
 }
}
function balcony(x,y,z,w,c,rich){
 box(x,y,z+.36,w,.21,1.08,c,rich?STONE:OAK);
 box(x,y+.928,z+.88,w,.09,.094,c,rich?STONE:0);
 for(let j=0;j<=w/.24;j++)box(x-w/2+j*.24,y+.19,z+.87,.06,.8,.061,rich?iron:0x674835);
 eachSide(s=>{
  let t=x+s*w*.435;rod([t,y-.71,z],[t,y,z+.8],.086,c,5);
  box(x+s*(w/2-.035),y+.92,z+.49,.078,.082,.84,c);
  box(x+s*(w/2-.035),y+.18,z+.84,.09,.89,.09,c)
 })
}
function homeBody(o){
 const {x,y,z,a,w:X,d:Z,ht:h,poor,rich,floors}=o,w=X*2,d=Z*2,door=1.55;
 tile(x,z);
 at(x,y,z,a,()=>{
  let tintWall=pick(plaster),fill=pick(rooftops),c=pick(dye),top=rich?pick([WHITE,cream,ivory]):tintWall,timber=poor||odds(.28),over=timber?.265:.12;
  [c,tintWall,fill]=houseStyle(o,c,tintWall,fill);
  if(!rich)top=tintWall;
  else if(o.ward==='Street of Silk'||o.ward==='Aegon’s High Hill')top=blend(top,tintWall,.826);
  let W=w+over*2,D=d+over*2,outer=Z+over;
  const wallMat=poor?pick([STONE,LIME,STONE]):LIME;
  // A low foundation intersects the slope. The height mask below the slab keeps each room level.
  const deep=4.6;
  wall(0,-deep,-Z+.156,w,deep+3.38,.32,cream,STONE,.56,32);
  eachSide(s=>{
   wall((X-.155)*s,-deep,0,.31,deep+3.38,d-.57,tintWall,STONE,.53,32);
   wall((X*.5+door*.25)*s,-deep,Z-.16,X-door*.5,deep+3.38,.33,cream,STONE,.56,32)
  });
  box(0,2.49,Z-.16,door,.9,.33,cream,STONE);
  floorslab(0,0,0,w-.05,d-.025,poor?0xc9b28d:0xf7ddc2,poor?OAK:FLAGS,.18,true);
  box(0,3.27,0,W,h-3.27,D,top,wallMat,.67,17);
  const cols=clamp(floor(W/2.4),2,4);
  plotFloors(o,W,D,cols,top,wallMat);
  let mat=rich&&odds(.22)?SLATE:TILE;
  if(o.ward==='Street of Steel'&&hash(o.idx,37)<.48)mat=SLATE;
  roofline(o,W,D,roll(1.64,3.43),mat===SLATE?0x535762:fill,mat,odds(.42)?.1:roll(1.35,X*.88),top,rich?cream:tintWall);
  let chimneyX=pick([-1,1])*(X-.98),chimneyZ=roll(-1.12,1.12);
  if(odds(.81)&&!o.terrace){
   box(chimneyX,h+.15,chimneyZ,.72,3.37,.77,tintWall,STONE,.66,32);box(chimneyX,h+3.36,chimneyZ,.91,.19,.94,cream,STONE,1,32);
   if(odds(.21))effects.push({type:'chimney',p:point(chimneyX,h+3.58,chimneyZ)})
  }
  if(timber){box(0,3.16,0,W+.1,.23,D+.08,0x543525,0,1,16)}
  layer(1);
  const oakColor=poor?0x5c4132:0x754b32;
  for(let j=0;j<floors-1;j++){
   let t=3.3+(h-3.3)/(floors-1)*j;
   if(timber||rich)box(0,t,0,W+.15,timber?.17:.11,D+.15,timber?oakColor:0xe2bd90,timber?0:STONE,1,48)
  }
  if(timber){
   for(let i=0;i<=cols;i++){
    const xx=(i/cols-.5)*W;
    box(xx,3.36,outer+.026,.142,h-3.36,.123,oakColor);
    if(i&&odds(.72))beam([xx,3.39,outer+.025],[xx-.83,4.37,outer+.025],.125,oakColor)
   }
  }
  frontWindows(W,outer,h,cols,floors-1,c,timber,rich,0,o.open);
  at(0,0,0,PI,()=>frontWindows(W,outer,h,cols,floors-1,c,timber,rich,1));
  eachSide(s=>at(0,0,0,s*PI/2,()=>frontWindows(D,X+over,h,max(2,floor(D/2.94)),floors-1,c,timber,rich,1)));
  for(let j of [-1,1]){
   const Q=j*(X+.7)/2;
   panel(Q,.9,Z+.043,1.17,1.41,0xb9a487,WINDOW);
   box(Q,.82,Z+.094,1.34,.136,.26,rich?cream:oak);
   box(j*.846,-.13,Z+.04,.164,2.6,.2,oakColor);
  }
  box(0,2.42,Z+.035,1.91,.21,.24,oakColor);
  box(0,.012,Z+.21,1.71,.04,.47,0xd2b395,STONE);
  if(o.balcony=odds(.56))balcony(0,3.23,outer,min(4.72,W-.41),rich?cream:0xb2916f,rich);
  o.frontSeed=seed;
  fixed(o.frontSeed,()=>{
   if(odds(.52))return;
   let tx=pick([-1,1])*1.34;if(odds(.34))light(tx,2.234,Z+.747,4.6,[1.4,.68,.24])
  });
  layer(0);
  o.color=c;o.wall=tintWall;o.over=over;o.timber=timber;o.facing=top;
  layer(1);if(o.campanile)upperBelts(o,W,D);obliqueWindows(o,false);layer(0)
 })
}
function streetDetail(o){
 const {color:c,wall:tintWall,timber,ht:h,w:X,d:Z,rich,over}=o;
 let W=X*2+over*2,outer=Z+over;
 fixed(o.frontSeed,()=>{
  let zs=Z+.05;
  // Door leaf secured open against its jamb.
  box(.745,.05,Z-.93,.075,2.25,1.3,tint(c,1.36),OAK);
  for(let j of [.31,1.85])box(.702,j,Z-.93,.046,.111,1.34,iron);
  eachSide(k=>{
   let Q=k*(X+.7)/2;
   for(let j=-.49;j<.55;j+=.247)box(Q+j,.91,zs+.032,.043,1.4,.051,iron);
   box(Q,1.86,zs+.048,1.15,.06,.06,iron)
  });
  if(odds(.52)){
   let f=pick([-1,1]),cloth=pick(canvasDyes),extension=roll(1.05,1.85);
   if(o.shadeSide!==f)awningShop(o,f*(X+.7)/2,3.04,Z+.05,min(3.2,X-.55),extension,cloth);
   if(odds(.5)&&o.displaySide!==f)barrel(f*(X+.7)/2,-.13,Z+.63,.86)
  }else{
   let tx=pick([-1,1])*1.34;beam([tx,2.81,Z],[tx,2.81,Z+.75],.087,iron);
   beam([tx,2.8,Z+.65],[tx,2.57,Z+.65],.038,iron);lamp(tx,2.04,Z+.65,.97,false);rng()
  }
  if(odds(.51)){
   const u=pick([-1,1])*(X-.71);
   pot(u,-.065,Z+.51,roll(.73,1.16))
  }
  if(odds(.23)){
   for(let j=0;j<3;j++){
    let q=roll(-X*.72,X*.72);
    box(q,h-.42,Z+.32,.17,.2,1.3,0x54402d)
   }
  }
  extraJoinery(o,X,Z,W,h,outer,c,timber,rich?cream:tintWall);
 });
 storefront(o)
}
// Furnishings are streamed locally. Their obstacle footprints persist after evicting render data.
const loadedHomes=new Set();
function furnish(o){
 const X=o.w,Z=o.d,k=o.use,y=0;
 let rich=o.rich||k===3||k===5;
 mesh=new Mesh(3);mesh.singleRoom=true;
 fixed(o.seed+673,()=>at(o.x,o.y,o.z,o.a,()=>{
  for(let x=-X+.56;x<X;x+=1.6)box(x,2.99,0,.18,.24,Z*2,0xc99767,OAK);
  box(0,3.12,0,X*2-.31,.12,Z*2-.35,0xad8057,OAK);
  ladder(o,0,3.13);
  if(k!==4&&k!==9)rug(0,0,0,min(3.23,X*1.12),min(4,Z*1.29),rich);
  let home=k===6||k===10||k===3||k===2;
  if(home){
   bed(-X+1.32,0,-Z+1.65,1.47,rich);table(X-1.15,0,-Z+1.26,1.33,1.08,.86,rich);
   candle(X-1.3,.86,-Z+1.35,.32,true);chair(X-1.36,0,-Z+2.31,PI,rich);
   if(rich)pennon(0,2.84,-Z+.42,1.2,1.9,0x722334)
  }else if(k===7||k===1||k===11){
   table(.45,0,-.77,min(3,X*1.15),1.19,.84,rich);feast(.45,.84,-.77,min(3,X*1.15),1.19,rich);
   eachSide(s=>chair(.42+s*.65,0,-1.92,0,false,true));
   barrel(-X+.92,0,-Z+1.2,1,true);barrel(-X+1,0,-Z+2.05,.91,true);
   if(k===1){box(X-1.29,0,-Z+.79,1.82,2.99,.98,0xc68b72,STONE);archFill(X-1.29,.58,-Z+1.31,1.21,1.41,0x241514);arch(X-1.29,.56,-Z+1.37,1.18,1.39,.14,.17,cream,STONE);fireBowl(X-1.29,.28,-Z+1.45,.62);solid(X-1.29,0,-Z+.79,1.91,3,1.14)}
  }else if(k===5||k===0||k===8){
   if(k===5)bookcase(0,0,-Z+.58,3.44,2.57);
   table(.3,0,-.86,2.69,.95,.87,true);chair(.2,0,-1.69,0,true);
   for(let j=0;j<4;j++){
    if(k===5)box(j*.462-.45,.875,-.89,.39,.034,.55,j===1?0x783d28:cream);
    else if(k===0)lamp(-.49+j*.56,.875,-.85,.68,j===0);
    else amphora(-.52+j*.58,.88,-.83,.69,pick(dye))
   }
   candle(1.39,.87,-.8,.31,true)
  }else{
   for(let i=0;i<3;i++)for(let j=0;j<2;j++){
    let x=(i-1)*1.05,z=-Z+.99+j;
    if(odds(.57))barrel(x,0,z,.95,true);else crate(x,0,z,1,true)
   }
   crate(-1.1,.89,-Z+1.1,.73)
  }
  eachSide(s=>at(s*(X-.39),0,.79,-s*PI/2,()=>{
   if(s===1&&rich)lancet(0,.91,0,1.04,1.51,cream,0x936e42);
   else{
    box(0,1.39,.15,1.42,.093,.37,oak,OAK);
    for(let i=0;i<3;i++){
     if(i===1)lamp(0,1.49,.17,.83,true);
     else amphora((i-1)*.44,1.49,.2,roll(.29,.56),pick(dye))
    }
   }
  }));
  if(k%2)pot(X-.87,0,Z-.86,.77);
 }));
 o.mesh=mesh;o.mesh.upload();scene.push(mesh);loadedHomes.add(o)
}
function streamRooms(x,y,z,incremental=false){
 streamLofts(x,y,z);
 // Keep geometry near the eye and free GPU buffers in distant streets.
 let dead=new Set();
 dressingQueue.length=0;
 streamElevations(x,y,z,dead);streamLeaves(x,y,z,dead);
 dressingQueue.sort((a,b)=>b.key-a.key);
 putDressing(incremental?.1:Infinity);
 for(let o of loadedHomes){
  if(dd(o.x,o.z,x,z)>52*52||abs(o.y-y)>35){
   dead.add(o.mesh);o.mesh.dispose();o.mesh=null;loadedHomes.delete(o)
  }
 }
 if(dead.size)scene=scene.filter(o=>!dead.has(o));
 for(let o of homes){
  if(o.mesh||abs(o.y-y)>16||dd(x,z,o.x,o.z)>29**2)continue;
  if(o.populated){
   let B=blocks.length,L=lamps.length;
   furnishingOnly=true;furnish(o);furnishingOnly=false;blocks.length=B;lamps.length=L
  }else{furnish(o);o.populated=true}
 }
}
let furnishingOnly=false;
