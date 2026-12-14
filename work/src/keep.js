const roseStone=0xffedda,redLight=0xffe3ce,redDark=0xc69f96,paleRose=0xffb098,roofCopper=0x485451;
const links=[],towerDecks=[];
function way(x,y,z,label,tx,ty,tz,yaw,tip=''){
 let p=point(x,y,z);links.push({x:p[0],y:p[1],z:p[2],label,tx,ty,tz,yaw:yaw*DEG,tip})
}
function buildCastle(){fixed(116,()=>{outerCourt();greatHall();castleRooms();royalGrounds();vaults();buildUnderhill();fixed(52772,minstrelWalk);fixed(71823,outerWalks);northCourt();fixed(65731,buildFlyLoft);fixed(17306,buildNorthLoft);fixed(7351,roastWell);fixed(22193,bakehouse)})}
function battlement(x,y,z,w,d,c,m=RED,step=1.58){
 box(x,y-.11,z,w,.36,d+.28,c,m);
 let stops=max(2,floor(w/step));
 for(let j=0;j<stops;j++){
  let u=x-w/2+(j+.5)*w/stops;
  box(u,y+.25,z,w/stops*.56,1.02,d,c,m,.92,32);
  box(u,y+1.27,z,w/stops*.65,.135,d+.14,c,m,1,32)
 }
}
function turret(x,y,z,r,h,mat=RED,c=WHITE,sp=1,flag=true){
 const n=r>3?17:12;
 lathe(x,y,z,[[0,r*1.06],[.44,r],[h*.64,r],[h*.65,r*1.04],[h*.67,r],[h-.95,r],[h-.45,r*1.145],[h-.17,r*1.14,cream,STONE],[h,r*1.08]],n,c,mat);
 around(x,y+h,z,r,n,()=>{
  box(0,0,0,r*3.3/n,.34+r*.19,r*.25,c,mat,.91,32)
 });
 around(x,y+h*.62,z,r*.985,8,()=>{panel(0,.31,.022,r*.23,h*.18,ink);box(0,.21,.04,r*.46,.125,.16,ivory,STONE)});
 if(sp>0){
  lathe(x,y+h+.09,z,[[0,r*1.08],[.27,r*1.11],[sp*r*.49,r*.79],[sp*r*1.66,r*.12],[sp*r*1.92,.002]],n,mat===STONE?0xdcaa91:0xd78c75,TILE);
  if(flag)mast(x,y+h+1.7*sp*r,z,max(2,r*.96),wine,max(1,r*.74))
 }else if(flag)mast(x,y+h,z,r*1.16+1,wine,r)
}
function castleTower(x,y,z,r,h,turn,index,roof=false){
 const a=turn*DEG,n=28,deck=y+h;
 tile(x,z);
 at(x,y,z,a,()=>{
  drum(0,-11,0,r+.19,11,28,WHITE,RED,1);
  drum(0,.015,0,r-.12,.025,n,WHITE,FLAGS,1);
  walkPlane(0,.05,0,r*1.61,r*1.61);
  around(0,0,0,r-.61,n,i=>{
   const w=TAU*(r-.5)/n+.118;
   if(i<2||i>n-2)return;
   wall(0,-.05,0,w,8.3,1.22,roseStone,RED,.63);
   if(i%3===0)panel(0,2.9,.63,.34,2.1,0x25191a)
  });
  gateway(0,0,r-.85,r*.83,8.3,1.56,3.28,5.25,WHITE,RED,cream,11,1.29);
  towerStair({x,y,z,a,r,h,roof,index});
  for(let k of [8.1,h*.52,h-7,h-2.1]){
   drum(0,k,0,r+.15,.23,n,paleRose,STONE,0);
   drum(0,k+.23,0,r+.2,.128,n,redDark,RED,0)
  }
  frustum(0,h-1.72,0,r,.69,r+.63,n,roseStone,RED,0);
  drum(0,h-1.03,0,r+.65,.65,n,roseStone,RED,0);
  drum(0,h-.38,0,r+.77,.395,n,redLight,STONE,0);
  // Open ring walk on the roof.
  around(0,h,0,r+.28,n,i=>{
   box(0,0,0,r*.249,.59,.76,roseStone,RED);
   box(0,.57,0,r*.144,1.11,.76,roseStone,RED);
   box(0,1.66,0,r*.154,.15,.83,paleRose,STONE);
   solid(0,0,0,r*.27,1.49,.8);
   box(0,-2,.485,.38,1.01,.45,redDark,RED);
  });
  around(0,0,0,r-.013,n/2,(i)=>{
   for(let H of [h-6.42,h*.524+1,h*.29]){
    if(H<8.5)continue;
    if(H===h-6.42){
     archFill(0,H,.005,1.13,3.19,0xd0b793,WINDOW,6);
     detail(1,()=>{arch(0,H,.069,1.13,3.19,.133,.23,paleRose,STONE,7);box(0,H-.19,.14,1.66,.23,.51,redLight,STONE)});
    }else{
     panel(0,H,.03,.43,2.23,0x37272a);panel(0,H-.16,.04,.72,.16,paleRose)
    }
   }
   if(i%4===0)pennon(0,h-7.3,.35,1.56,6.55,wine)
  });
  if(roof){
   turret(0,h,0,r*.462,r*1.45,RED,WHITE,1.84);
   roundSolid(0,h,0,r*.47,r*3);
  }else{
   mast(0,h+.01,0,h*.21,wine,4.2);
   around(0,h,0,r*.56,4,()=>fireBowl(0,.015,0,.62,false),PI/4)
  }
  eachSide(k=>{brazierWall(k*2.31,2,r+.16);brazierWall(k*2.8,2,-r+1.36);barrel(k*2.13,.05,-r*.275,1.18,true)});
  pillar(0,0,0,.91,8.21,cream,STONE);roundSolid(0,0,0,1.27,8.2);
  box(0,.04,r*.54,1.61,.042,1.62,WHITE,FLOW);
  let groundPos=point(0,0,r*.55),topPos=point(0,h,r*.75);
  let no=['West Watch','King’s Lantern','Tower of the Bells','The Ravenry','Sea Tower','White Sword Tower','South Watch'][index];
  towerDecks.push({name:no,x,z,y,r,h,groundPos,topPos,a});
  way(0,1.5,r*.55,'Climb '+no,topPos[0],topPos[1]+.05,topPos[2],180-turn,'The spiral stair ends at the battlements.');
  way(0,h+1,r*.75,'Descend to '+no,groundPos[0],groundPos[1]+.07,groundPos[2],180-turn);
  lamp(0,1.6,1.4,1.4)
 })
}
function curtain(a,b,y,h,thick=3.2){
 segment(a,b,w=>{
  tile(ox,oz);wall(0,y-12,0,w,h+12,thick,roseStone,RED,.58,32);
  box(0,y+h-1.19,0,w,.281,thick+.37,redLight,STONE);
  box(0,y+h-.21,0,w,.265,thick+.55,redLight,RED);
  walkPlane(0,y+h+.055,0,w,thick);
  eachSide(s=>{
   battlement(0,y+h+.05,s*(thick*.5-.19),w,.53,WHITE,RED,1.92);
   solid(0,y+h+.01,s*(thick*.5-.19),w,1.24,.67)
  });
  for(let j=-w*.5+2;j<w*.5-1;j+=4){
   box(j,y+h-2.65,-thick*.5,.44,1.63,.78,redDark,RED);
   box(j,y+h-3.9,thick*.5,.36,2.62,.65,redDark,RED);
   panel(j+.86,y+h-4,thick*.5+.01,.22,1.7,0x3c2422)
  }
 })
}
function outerCourt(){
 const a=KEEP,u=UPPER;
 tile(187,94);
 floorslab(184.5,a+.036,91,131,122,0xe7c5ad,FLAGS,.2);
 // An excavated undercroft supports the east terrace. Its two open galleries meet behind the cells.
 for(let [x,w,z,d] of [[208,87,66,73],[208,87,145,14]]){
  wall(x,a+.037,z,w,u-a-.16,d,roseStone,RED)
 }
 feastFoundation();
 tile(144,91);floorslab(140.6,a+.074,91,43,120,0xeac9ab,FLAGS,.17);
 curtain([120,43.42],[120,83.5],a,12);curtain([120,100.5],[120,138.57],a,12);
 curtain([124.37,30],[164.08,30],a,12);curtain([164,30],[165.51,30],u,12);curtain([180.61,30],[186.677,30],u,12);archNorth();curtain([195.812,30],[242.12,30],u,12);
 curtain([251,42.84],[251,83.19],u,12);curtain([251,100.78],[251,141.31],u,12);
 curtain([239.96,152],[183.78,152],u,12);curtain([170.24,152],[164,152],u,12);curtain([164,152],[124.35,152],a,12);
 tile(120,92);
 at(115.32,42.8,92,-PI/2,()=>steps(0,0,0,9.21,8.49,1.275,9,ivory,FLAGS));
 at(120,a+.075,92,-PI/2,()=>{
  gateway(0,0,0,17.2,15.95,6.5,8.6,10.96,WHITE,RED,cream,17,1.31);
  box(0,15,0,17.5,.42,6.86,paleRose,STONE);
  battlement(0,15.668,2.79,17,.86,WHITE);
  arch(0,0,3.45,9.92,11.8,.3,.67,paleRose,STONE,17,1.31);
  for(let k=-4;k<=4;k++){
   let x=k*.789,h=9.97-.112*x*x;
   box(x,h,2.65,.164,3.36,.164,iron);frustum(x,h-.65,2.65,.005,.66,.135,5,iron)
  }
  box(0,10.37,2.65,7,.23,.27,iron);
  eachSide(k=>{
   turret(k*10.24,-2,1.15,5.79,23,RED,roseStone,.92);
   roundSolid(k*10.24,-2,1.15,5.81,23);
   pennon(k*7.1,16.97,6.32,2.42,8.2,wine);
   fireBowl(k*5.93,0,5.65,1.36);
   box(k*4.18,.05,-1.13,.34,7.12,4.23,WHITE,OAK);
   for(let j=0;j<4;j++)box(k*4.18,.68+j*1.77,-1.13,.4,.21,4.32,bronze,GILT);
   standing(k*3.38,.02,3.6,0,'Gate guard',k<0?'Harrold':'Rowan');
   standing(k*7.973,.02,-6.174,PI,'Gold cloak')
  });
  torus(0,13.35,3.36,1.04,.1,brass,24,GILT);
  for(let i=0;i<7;i++){let j=i*TAU/7;rod([sin(j),13.35+cos(j),3.42],[sin(j+TAU*3/7),13.35+cos(j+TAU*3/7),3.42],.048,brass,6,.048,GILT)}
 });
 // Three flights turn around a broad central landing. The middle passage remains the royal approach.
 tile(158,92);
 at(156.54,a+.075,92,-PI/2,()=>{
  const rise=UPPER-KEEP-.075;
  steps(0,0,4.87,12,6.2,rise*.42,17,roseStone,FLAGS,true);
  floorslab(0,rise*.42,0,12,3.57,ivory,FLAGS,rise*.42);
  steps(0,rise*.42,-4.88,12,6.24,rise*.58,22,roseStone,FLAGS,true);
  eachSide(s=>{
   fireBowl(7.27*s,.02,8.7,1.26);
   standing(s*4.8,.05,9.23,0,'Gold cloak');
   wall(s*9.02,0,0,5.9,rise,16,roseStone,RED);
   floorslab(s*9.02,rise,.01,5.91,16,cream,FLAGS,.17);
   for(let j=0;j<5;j++)pot(s*7.17,rise+.03,j*2.94-5.91,1.22);
   pillar(10.37*s,rise,-1,.68,6.49,cream,RED);mast(10.37*s,rise+6.46,-1,4,wine,2.8)
  })
 });
 // Flank masonry conceals the elevated bailey outside the stair.
 for(let z of [45,55,65,75,110,117,128,135,145]){
  tile(164,z);box(164.28,44,z,1.27,8.42,1.21,WHITE,RED);
  if(z<102||z>138)solid(164.28,44,z,1.27,8.42,1.21)
 }
 eachSide(s=>{
  box(164.1,52,92+s*29,.87,.59,35,WHITE,RED);
  solid(164.1,52,92+s*29,.82,.8,35);
 });
 box(164.1,52,136,.87,.59,22,WHITE,RED);solid(164.1,52,136,.82,.8,22);
 tile(136,91);for(let k of [-1,1]){
  let z=92+9*k;
  at(136,a+.081,z,0,()=>{
   fountain(0,0,0,.78);
   for(let i=0;i<4;i++)pot((i-1.5)*3.18,0,k*4.13,1.07)
  });
  standing(131,a+.08,92+5.3*k,k*1.6,'Courtier');
  standing(142,a+.08,92+4.1*k,-PI/2,'Steward')
 }
 tile(171,92);
 for(let i of [-1,1]){
  fireBowl(170,u,92+8.5*i,1.31);
  standing(177,u,92+4.46*i,-PI/2,'Kingsguard');
  tree(170,u,92+17*i,.98,1);
  for(let j=0;j<4;j++)pot(167+j*2.9,u,92+i*13.1,.98);
 }
 const towers=[[120,a,37,7.3,30,81,0,true],[120,a,145,7.35,25,106,1,false],[173,u,32,8.3,32,51,2,true],[249,u,35,8.52,36,-42,3,true],[250.65,u,92,9.4,53,-29,4,true],[247,u,148,8.21,32,-127,5,false],[177,u,149,7.4,25,145,6,true]];
 for(let t of towers)castleTower(...t);
}
function wheelWindow(x,y,z,r,m=STAINED){
 at(x,y,z,0,()=>{
  for(let j=0;j<48;j++){
   let a=j*TAU/48,b=(j+1)*TAU/48;
   tri([0,0,0],[r*cos(a),r*sin(a),0],[r*cos(b),r*sin(b),0],WHITE,m,[.5,.5,.5+.5*cos(a),.5+.5*sin(a),.5+.5*cos(b),.5+.5*sin(b)])
  }
  torus(0,0,.05,r,.067*r,cream,36,STONE);torus(0,0,.076,r*.91,.025*r,brass,36,GILT);torus(0,0,.094,r*.29,.037*r,bronze,24,GILT);
  for(let j=0;j<14;j++){
   let a=j*TAU/14;
   rod([.15*r*sin(a),.15*r*cos(a),.08],[r*sin(a),r*cos(a),.08],r*.023,cream,6);
   torus(.61*r*sin(a),.61*r*cos(a),.12,.26*r,.019*r,brass,12,GILT)
  }
 })
}
function throne(){
 // Oxidized iron and narrow, uneven ridges catch light from the two rows of windows.
 const STEEL=29;
 const patina=[0x4e5256,0x38383c,0x262b30,0x525458,0x393738,0x33353c,0x262631,0x454243];
 function ridge(A,B,r,c,tw=0,lift=.043,taper=false){
  let d=unit(sub(B,A)),u=unit(cross(d,[sin(tw),.035,cos(tw)])),v=unit(cross(u,d));
  if(v[2]<0)v=times(v,-1);
  const p=(a,k)=>plus(a,times(u,r*k)),a=p(A,-1),b=p(A,1),q=p(B,taper?-.01:-.88),w=p(B,taper?.01:.88),l=plus(A,times(v,lift)),h=plus(B,times(v,taper?.003:lift*.83));
  quad(a,q,h,l,c,STEEL);quad(l,h,w,b,tint(c,1.29),STEEL);quad(b,w,q,a,tint(c,.62),STEEL);
  if(r>.065)rod(a,q,.009,tint(c,1.87),4,.006,STEEL)
 }
 at(0,0,0,0,()=>{
  fixed(182301,()=>{
   const body=0x242328;
   lathe(0,0,-.17,[[0,1.68],[.19,1.74],[.38,1.32],[.7,1.17]],15,body,STEEL,0,.716);
   box(0,.62,-.14,1.96,.37,1.33,body,STEEL);
   box(0,.936,-.16,1.4,.154,1.1,0x481e1d);
   for(let row=0;row<3;row++)for(let j=0;j<31;j++){
    let k=(j-15)/15,a=k*1.11+roll(-.071,.071),c=pick(patina);
    let len=(4.54-row*.71)*(1-.37*abs(k))*roll(.713,1.173);
    let root=[k*.84,.38+row*.18,-1.09+.115*row],d=[sin(a)*.86,cos(a),roll(-.24,.027)];
    let p=plus(root,times(d,len*.827)),q=plus(root,times(d,len)),w=roll(.062,.126),b=roll(-.74,.6);
    ridge(root,p,w,c,b,.035);
    ridge(p,q,w*.9,c,b,.035,true);
    let f=times([cos(a),-sin(a),.04],roll(.137,.287)),u=plus(root,times(d,len*.618));
    ridge(sub(u,f),plus(u,f),.046,c,.4)
   }
   // Interlaced strips form the concave seat back. There is no solid backing plate.
   for(let j=-8;j<=8;j++){
    let k=j/8,r=roll(.054,.092),c=pick(patina);
    let A=[k*.86,.45,-.427+.12*k*k],B=[k*.69,1.62,-.588+.167*k*k],C=[k*1.04,roll(2.38,3.053)+.38*(1-abs(k)),-.712+.27*k*k],D=plus(C,[k*.186,roll(.19,.68),-.131]);
    ridge(A,B,r,c,roll(-.55,.55));ridge(B,C,r*.972,c,roll(-.65,.65));ridge(C,D,r*.908,c,.07,.045,true)
   }
   for(let k of [-1,1]){
    for(let j=0;j<8;j++){
     let h=1.047+j*.163,c=pick(patina);
     let a=[k*.91,h+.39,-.197-j*.018],b=[k*.086,h,-.446-j*.018],t=[-k*.77,h+.034,-.179-j*.028];
     ridge(a,b,.052,c,.28,.038);ridge(b,t,.041,c,-.35,.024);
     if(j%2)ball(k*.583,h+.184,-.266-j*.018,.041,.041,.029,0x756656,7,4,STEEL)
    }
    for(let j=0;j<16;j++){
     let u=j/15,x=.74+u*.18,c=pick(patina),w=roll(.055,.094);
     let a=[k*(1.311+roll(.03,.26)),.126,.819-1.546*u],b=[k*x,1.451-.131*sin(u*2.7),.51-u*1.23];
     rod(a,b,w,c,5,w*.83,STEEL);
     let tip=plus(b,[k*roll(.091,.44),roll(.078,.45),-.17]);
     ridge(b,tip,.063,c,.73,.03,true)
    }
    for(let j=0;j<9;j++){
     let u=j/8;
     ridge([k*(.351+.096*j),.124,.989],[k*(.87+.48*u),.67+.73*u,.556],.098,pick(patina),k*.25,.038)
    }
    for(let j=0;j<16;j++){
     let v=j/15,a=[k*(.18+v*.66),.146,.44+v*.291],b=[k*roll(1.21,2.05),.068+v*.25,roll(-.18,1.29)];
     ridge(a,b,.089,pick(patina),-.28,.04,true)
    }
    rod([k*.77,1.426,.531],[k*.776,1.441,-.63],.094,0x3f4145,9,.097,STEEL);
    ball(k*.77,1.42,.566,.11,.126,.101,0x565352,9,6,STEEL);
    for(let j=0;j<8;j++){
     let y=1.424+.002*j,z=.407-.053*j;
     rod([k*.77,y,z],[k*.77,y,z-.049],.102,k<0?0x703829:0x494344,10,.103,k<0?0:STEEL)
    }
   }
   for(let i=-11;i<=11;i++){
    let k=i/11;
    ridge([k*1.18,.099,1.02-.241*k*k],[k*.793+.2*sin(i*2),1.012,.464],.063,pick(patina),.499*sin(i),.037)
   }
   for(let j=0;j<8;j++){
    let a=[-.822+.02*j,.199+j*.083,.991-j*.063],b=[.89-.03*j,.188+((j*3)%8)*.095,.973-((j*3)%8)*.059];
    ridge(a,b,.056,pick(patina),j*.29,.039)
   }
   light(-1.91,3.28,1.02,5.9,[.63,.83,1.08],false);
   light(1.88,2.628,1.26,5.37,[1.25,.788,.383],false)
  });
  solid(0,0,-.37,2.97,4.2,2.48);
  exhibit(0,1.37,1.19,'The Iron Throne','A strip of hammered iron bends inward at the left armrest. Someone has wrapped it in a scrap of worn leather. From the foot of the steps, the patch is invisible.','seat')
 },1.19)
}
function greatHall(){
 tile(208,92);
 at(210,UPPER,92,-PI/2,()=>{
  // The public hall is sixty metres deep, entered from the inner bailey.
  floorslab(0,.11,0,32,61,ivory,FLAGS,.17);
  eachSide(hallFlank);
  wall(0,0,-29.61,31,22.2,1.12,roseStone,RED);
  gateway(0,0,29.63,31.8,22.2,1.22,7.49,11.82,roseStone,RED,ivory,19,1.32);

  battlement(0,22.21,30.6,32.8,.85,redLight,RED,2.53);
  for(let k of [-1,1]){
   turret(15.56*k,-.04,29.28,2.79,28.3,RED,roseStone,1.63);roundSolid(15.56*k,0,29.28,2.79,30);
   turret(14.8*k,-.01,-26.88,4.03,34.8,RED,roseStone,1.84);roundSolid(14.8*k,0,-26.88,4.02,37);
   pennon(k*9,17.81,30.73,3.12,13.26,wine);
   pennon(k*9,17.81,28.41,3.12,13.26,wine);
   pillar(k*5.05,0,30.66,.73,14.28,cream,FLAGS,16);
   fireBowl(k*5.21,.02,32.44,1.25);
   box(k*3.74,.14,26.25,.32,8.21,5.42,0xe4c591,OAK);
   for(let j=0;j<7;j++)box(k*3.74,.48+j*1.177,26.25,.37,.165,5.46,bronze,GILT)
  }
  arch(0,.1,30.55,9.36,13.52,.64,.66,paleRose,STONE,21,1.36);
  arch(0,.1,30.84,8.07,12.61,.27,.48,ivory,FLAGS,21,1.4);
  wheelWindow(0,17.93,30.32,3.29);
  wheelWindow(0,17.83,28.88,3.57);
  // Dais, steps and central cloth.
  floorslab(0,2.74,-22.77,19.23,11.42,0xc8aa98,FLAGS,2.66);
  steps(0,.11,-14.23,11.16,5.73,2.63,14,WHITE,FLAGS,true);
  eachSide(k=>{solid(7.65*k,.1,-22.83,4,2.59,11.3);fireBowl(k*7.22,2.76,-18.49,1.32)});
  carpet(0,.132,9.28,5.9,41.6,0xbc802f,GILT);carpet(0,.141,9.28,5.61,41.6,0x971e28,LINEN);
  for(let k of [-1,1]){
   carpet(k*2.45,.146,9.28,.52,41.6,WHITE,BROCADE);
   carpet(k*6.8,.129,6,.25,45,0x4e4340,FLAGS);
   carpet(k*7.25,.131,6,.08,45,bronze,GILT)
  }
  for(let i=0;i<14;i++){let y=.14+2.63*(i+1)/14,z=-11.365-5.73*(i+.5)/14;carpet(0,y,z,5.61,5.73/14+.14,0x8d1724,LINEN);panel(0,y-.201,z+.27,5.61,.208,0x8d1724,LINEN)}
  rug(0,2.745,-21.67,7.64,7.98,true);
  at(0,2.79,-22.35,0,throne);
  wheelWindow(0,13.48,-28.74,6.33);
  light(0,7.68,-22,12,[2.15,1.1,.56],false);
  for(let k of [-1,1]){
   for(let j=0;j<2;j++)lancet((9.2+j*3.13)*k,6.31,-28.82,2.19,10.94,cream,WHITE,STAINED,1);
   pennon(k*6.41,19.66,-26.44,2.42,13.87,0x941027);
   pillar(k*8.06,2.72,-26.13,.71,17.54,cream,FLAGS,14);
   candle(k*1.83,2.81,-21.26,.65,true);
   standing(k*3.17,2.75,-19.33,0,'Kingsguard',k===1?'Ser Edwell':'Ser Tommen Vale');
   standing(k*5.9,.12,-10.11,0,'Gold cloak');
   for(let j=0;j<6;j++){
    let z=-20+j*8;
    at(14.93*k,0,z,-k*PI/2,()=>{
     lancet(0,5.97,.04,3.91,11.62,paleRose,WHITE,STAINED,1);
     eachSide(s=>pillar(s*2.3,.11,.31,.259,18.83,ivory,STONE,9));
     box(0,.46,.13,7.99,.24,.52,cream,STONE);
     box(0,5.53,.136,7.99,.28,.7,cream,FLAGS);
     box(0,18.81,.21,7.99,.53,.79,ivory,FLAGS);
     brazierWall(0,2.7,.55,1.59);
     if(j%2===1)light(0,7.17,2.72,10,[1.52,1.11,.74],false)
    });
    at(k*16.23,0,z,k*PI/2,()=>{
     lancet(0,6.21,0,3.4,11.97,paleRose,0xa29179,GLASS,1);
     if(k<0?j!==1:j!==4)pillar(3.61,0,.15,.59,20.6,paleRose,RED,8);box(0,20.6,.28,8,.43,.86,cream,STONE);
     if(k<0?j!==1:j!==4)turret(3.63,20.91,.21,.78,2.96,RED,roseStone,1.73,false)
    })
   }
   for(let j=0;j<7;j++){
    let z=-24+j*8;
    pillar(10.48*k,.12,z,.86,13.32,0xf5d6b8,FLAGS,14);roundSolid(10.48*k,.11,z,1.18,14);
    if(j<6)at(10.48*k,0,z+4,PI/2,()=>arch(0,12.46,0,7.13,17.73-12.46,.62,1.34,paleRose,STONE,15,1.28));
    if(j>=1&&j<6){
     at(9.49*k,0,z,-k*PI/2,()=>pennon(0,13.13,.18,2.34,8.51,wine));
     fireBowl(8.55*k,.11,z,1.05)
    }
   }
   for(let i=0;i<5;i++){
    let z=-4+i*4.47;
    box(6.33*k,.54,z,3.54,.18,.68,0xc99563,OAK);
    eachSide(s=>box(k*6.33+s*1.27,.12,z,.2,.51,.59,0xb89c74,OAK));
    solid(6.33*k,.12,z,3.54,.61,.7);
    if(i%2)standing(k*4.28,.13,z+.87,.3*k+PI,'Petitioner')
   }
  }
  // Vault ribs and suspension rings.
  for(let j=0;j<7;j++){
   let z=-24+8*j;
   arch(0,13.37,z,20.75,8.32,.52,.71,0xf9d5aa,STONE,20,.76);
   box(0,21.56,z,30.2,.46,.71,0x6d4532,OAK);
   if(j%2){
    const lift=j===5?2.12:0;
    for(let i=0;i<5;i++){
     let a=i*TAU/5;rod([0,21.8,z],[2.69*cos(a),13.46+lift,z+2.69*sin(a)],.042,bronze,5)
    }
    loop(0,13.43+lift,z,2.7,.16,bronze,20,GILT);
    around(0,13.45+lift,z,2.7,18,()=>candle(0,0,0,.45));
    light(0,12.5,z,11,[2.3,1.46,.65])
   }
  }
  standing(-3.7,.14,15,.67,'Herald','Belden');standing(4.02,.14,-2.27,-2,'Courtier','Lady Elyra');
  standing(-3.64,.14,-7.52,.26,'Steward','Alyn');standing(-2.4,.14,-6.2,-2.35,'Petitioner','Martyn');
  standing(5.4,.14,20,-1.3,'Gold cloak');
  exhibit(-5.71,1.53,23.43,'The petition roll','Two bakers ask leave to weigh the city loaves. A ferryman wants the bells moved closer to the water. Someone has crossed out an entire page in red ink.');
  table(-5.66,.12,23.76,2.16,.86,.96,true);box(-5.32,1.1,23.7,.65,.04,.53,cream);candle(-6.33,1.1,23.65,.3,true);
 })
}
