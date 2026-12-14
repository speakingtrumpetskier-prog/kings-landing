// Local trades and wealth influence colour, roofline, carpentry and finish.
// The separate seed keeps urban plots and the contents of each home stable.
function houseStyle(o,c,paint,tile){
 const where=district(o.x,o.z),f=hash(o.idx,11912);
 const silk=where==='Street of Silk',seaside=o.z>141,slum=where==='Flea Bottom';
 let walls=paint,shutters=c,clay=tile;
 fixed(o.seed+1325,()=>{
  let palette=silk?[0xfdb284,0xec8d71,0xb8c7bc,0xe0a58c,0xf4c270]:seaside?[0xe8d3aa,0xdeb78a,0xc6cbb2,0xf5bc81,0xb4b9b5]:slum?[0x967862,0xbd9e70,0xc2a392,0xb3a491]:
    where==='Visenya’s Hill'?[0xf6e7db,0xe5d5b1,0xfff3de,0xffdcae]:where==='Aegon’s High Hill'?[0xffc587,0xe9af90,0xffddac,0xf8ddc8]:null;
  if(palette&&odds(.79))walls=pick(palette);
  if(silk)shutters=pick([0x71304a,0x8c3c46,0x437270,0x6d3668,0xb06144]);
  if(seaside)shutters=pick([0x275c65,0x517980,0x335466,0x4c6c4c,0x705042]);
  if(slum)clay=tint(tile,.78);
  if(where==='Street of Steel'){
   clay=pick([0xb28663,0x916a4e,0xb8b8ba]);
   shutters=pick([0x2d4853,0x27383d,0x473732,0x82532c]);walls=pick([0xbca795,0xc78860,0xba7560,0xebc48d,0xdec295])
  }
  if(where==='The Kingsroad'){
   shutters=pick([0x384a2c,0x465032,0x653727,0x213b45]);walls=pick([0xf2d68e,0xfff5d6,0xfbc996,0xc7cabe,0xe2ad66]);clay=pick([0xd68f5b,0xeaad68,0xb58c78])
  }
  if(where==='Visenya’s Hill'){
   shutters=pick([0x214e64,0x346c7c,0x385895,0x375163,0x48747e]);clay=pick([0xfacc99,0xfeb679,0xfad3ac,0xd3a48c])
  }
  if(where==='Flea Bottom')shutters=pick([0x966547,0x927050,0x614233,0x685045,0x5b3924,0x823e2b]);
  if(where==='Street of the Sisters'){
   shutters=pick([0x15605d,0x347558,0x88352c]);walls=pick([0xffce8e,0xffdaab,0xfdf8d1,0xdf8563])
  }
 });
 o.terrace=!!o.campanile||!!o.bridgeMouth||o.d>=3.37&&o.w>=3.25&&hash(o.idx,809)<(o.rich?.41:o.poor?.094:.211);
 o.gable=!o.terrace&&f<(slum?.68:seaside?.45:where==='The Kingsroad'?.748:where==='Street of Steel'?.64:o.rich?.17:.36);
 o.stepped=o.gable&&hash(o.idx,1569)<(o.rich?.79:o.poor?.089:.26);
 o.ward=where;
 return [shutters,walls,clay]
}
function tileGable(o,W,D,m,col,plaster,top){
 let Y=o.ht,X=W*.5,Z=D*.5,H=clamp(o.w*.74+roll(-.441,.95),1.98,4.57);
 let a=X+.246,t=Z+.311,dx=t/meter[m],dy=hypot(a,H)/meter[m];
 box(0,Y-.15,0,W+.35,.15,D+.3,0x70482e,OAK,1,16);
 for(let s of [-1,1]){
  let A=[a*s,Y,-t],B=[a*s,Y,t],C=[0,Y+H,t],L=[0,Y+H,-t];
  if(s>0)quad(A,B,C,L,col,m,2*dx,dy);else quad(B,A,L,C,col,m,2*dx,dy);
  at(0,Y,0,s>0?0:PI,()=>{
   tri([-a,0,Z],[a,0,Z],[0,H,Z],plaster,LIME,[0,H*.39,2*a*.39,H*.39,a*.39,0]);
   if(o.stepped&&s>0){
    const n=4,p=W/(2*n+1);
    for(let i=-n;i<=n;i++){
     let b=(1-(abs(i)-.75)/(n+.5))*H+.217;
     box(i*p,-.041,Z+.095,p+.026,b,.32,plaster,LIME);
     box(i*p,b-.072,Z+.095,p+.13,.151,.443,top,STONE)
    }
   }else{
    for(let k of [-1,1])beam([k*a,.03,t],[0,H,t],.178,o.rich?cream:oak)
   }
   detail(1,()=>{
    const z=Z+(o.stepped&&s===1?.277:.076);
    if(!o.stepped){
     for(let k of [-1,1]){
      beam([k*X*.9,.137,Z+.042],[k*X*.211,H*.61,Z+.042],.116,oak);
      box(k*X*.478,.013,Z+.038,.108,H*.517,.106,oak)
     }
     box(0,.01,Z+.04,.119,H,.131,oak)
    }
    archFill(0,.229,z+.018,.888,H*.448,ink,0,6);
    if(o.rich||o.stepped)arch(0,.22,z+.034,.886,H*.451,.123,.19,top,STONE,6);
    box(0,.135,z+.08,1.244,.123,.279,top,STONE);
    for(let j=-1;j<=1;j++)box(.228*j,.27,z+.083,.046,H*(.401-.041*abs(j)),.079,oak)
   })
  })
 }
 box(0,Y+H-.06,0,.23,.171,2*t+.179,tint(col,.81),m);
 detail(2,()=>{
  let end=Z+.383;
  for(let k of [-1,1])for(let j=0;j<6;j++)box(k*(j+.18)*X*.145,Y-.481,end-.16,.13,.334,.494,0x69422d,OAK)
 })
}
function roofFloor(o){
 let X=o.w,Z=o.d,y=o.ht+.081;
 o.levels.push(y);
 walkPlane(0,y,0,X*2-.175,Z*2-.175,0,0,true).tenement=true;
 at(0,y,0,0,()=>{
  const tileColor=o.rich?0xffd6ad:o.poor?0xc8b09c:0xf7d9ab;
  box(0,-.27,0,2*X+.572,.274,2*Z+.58,tileColor,FLAGS,1,32);
  for(let j=0;j<4;j++){
   let n=j%2?Z:X,b=j%2?X:Z;
   at(0,.006,0,j*PI/2,()=>{
    if(!j&&o.bridgeMouth){piercedRail(o,n,b,tileColor);return}
    let h=o.poor?.47:.622;
    box(0,0,b+.044,2*n+.376,h,.294,cream,STONE,1,32);
    box(0,h,b+.044,2*n+.52,.137,.419,tileColor,FLAGS,1,32);
    solid(0,0,b,2*n+.372,1.26,.283);
    if(o.rich)detail(1,()=>{
     for(let k=-n+.05;k<n;k+=1.41)box(k,.047,b+.195,.336,h-.082,.051,0xa96552);
     for(let s of [-1,1])box(n*s,.151,b,.535,.855,.535,cream,FLAGS)
    })
   })
  }
  const dye=pick([0x972e29,0x00676b,0xd39b51,0x3b5367,0xac6042]);
  if(o.rich||o.use%3===1){
   let x=X-.66,w=x*2,z=-Z+1.67;
   for(let s of [-1,1])for(let k of [-1,1]){
    let u=k*x,v=z+s*1.125;
    box(u,.012,v,.151,2.638,.156,0x774d35,OAK);
    solid(u,.015,v,.147,2.69,.152)
   }
   box(0,2.446,z+1.13,w+.314,.149,.183,0x70462c,OAK);
   box(0,2.446,z-1.13,w+.314,.149,.183,0x70462c,OAK);
   for(let j=0;j<10;j++){
    let u=(w+.25)*(j/10-.5),v=u+(w+.25)*.1,c=j%2?0xffdcaa:dye;
    for(let s of [-1,1])quad([u,2.506,z+s*1.38],[v,2.506,z+s*1.38],[v,3.038,z],[u,3.038,z],c,SILK,1,1);
    tri([u,2.507,z+1.377],[v,2.507,z+1.377],[(u+v)*.5,2.296,z+1.453],c,SILK)
   }
   detail(2,()=>{
    rug(0,.027,z,w-.32,2.17,true);
    box(0,.023,z-.44,w*.76,.343,.881,0x753f32,OAK);
    box(0,.356,z-.44,w*.76,.152,.846,dye,LINEN);
    solid(0,0,z-.44,w*.76,.51,.888);
    for(let k of [-1,1])box(k*w*.272,.503,z-.533,.59,.129,.536,0xffc78e,BROCADE);
    lamp(.03,1.869,z-.031,.94,true);
    rod([.03,2.39,z],[.03,2.989,z],.013,iron,5)
   })
  }else{
   let x=X-.417,z=-Z+.661;
   for(let s of [-1,1])box(s*x,.024,z,.092,2.613,.115,oak);
   rod([-x,2.491,z],[x,2.491,z],.031,oak,5);
   for(let i=0;i<5;i++){
    let t=(i-2)*x*.34,d=pick([0x8d564b,0xdaa47a,0xe1dbbc,0x7ba5a5,dye]);
    let l=roll(.59,1.16);panel(t,2.491-l,z,.57,l,d,LINEN)
   }
   detail(2,()=>{
    barrel(x-.216,.02,z+.057,.956,true);barrel(x-1.14,.019,z+.189,.854,true);
    crate(-x+.571,.04,z,1.11,true);
    for(let j=0;j<4;j++)amphora(-x+1.5+.426*j,.01,z,.596)
   })
  }
  detail(2,()=>{
   ladder(o,o.floors,0);
   let k=ri(2,4);
   for(let i=0;i<k;i++)pot(X-.41,.012,.131+(Z-1)*i/k,.864+.109*sin(i),true);
   if(o.rich){
    box(X-.744,.002,Z-.812,.706,.582,.732,cream,FLAGS);
    pot(X-.744,.587,Z-.812,1.6);
    solid(X-.744,.008,Z-.812,.76,1.09,.784)
   }
  })
 })
}
function roofline(o,w,d,h,col,mat,hip,wall,stone){
 fixed(o.seed+778,()=>{
  if(o.terrace){roofFloor(o);return}
  if(o.gable){tileGable(o,w,d,mat,col,wall,stone);return}
  pitchedRoof(w+.55,o.ht,d+.55,h,col,mat,hip);
  if(hash(o.idx,883)<.372){
   const x=o.w*.37*pick([-1,1]),z=o.d*.572,u=(o.d+.275-z)/(o.d+.275);
   let y=o.ht+u*h;
   detail(1,()=>{
    box(x,y-.152,z-.459,1.47,1.046,1.48,o.rich?cream:wall,LIME,1,32);
    panel(x,y+.015,z+.301,.756,.723,0x653d2f,WINDOW);
    eachSide(k=>box(x+k*.476,y-.064,z+.306,.092,.852,.124,oak));
    at(x,y+.853,z-.466,PI*.5,()=>pitchedRoof(2.046,0,1.834,.71,col,mat,.012));
    box(x,y-.091,z+.339,1.13,.119,.24,oak)
   })
  }
 })
}
function extraJoinery(o,X,Z,W,H,front,c,timber,top){
 fixed(o.seed+2473,()=>{
  let rich=o.rich,side=pick([-1,1]),ward=o.ward;
  if(rich){
   at(0,0,Z+.26,0,()=>{
    arch(0,.017,-.085,1.75,2.862,.161,.197,top,STONE,11);
    for(let k of [-1,1]){
     box(k*1.004,-.027,-.082,.21,.27,.282,cream,FLAGS);
     box(k*.995,1.889,-.093,.231,.161,.243,cream,FLAGS)
    }
    panel(0,2.48,.001,.41,.354,c);
    torus(0,2.647,.029,.119,.021,brass,9,GILT)
   })
  }
  if(ward==='River Row'||ward==='Flea Bottom'||ward==='The Hook'){
   for(let k of [-1,1]){
    let t=k*(X-.17);
    box(t,-.327,Z+.041,.197,3.76,.232,0x533727,OAK);
    beam([t,2.14,Z+.17],[t,3.31,Z+.78],.125,oak);
    for(let j=0;j<4;j++)box(t,.069+j*.789,Z+.186,.248,.063,.054,iron);
    beam([t,2.01,Z+.156],[k*(X-.911),3.14,Z+.147],.124,oak)
   }
   box(0,3.161,Z+.423,W+.168,.146,.802,0x643f2b,OAK)
  }
  if(ward==='Street of Silk'||ward==='Street of the Sisters'||ward==='Aegon’s High Hill'){
   let b=pick([0x34465b,0xaa6c3b,0x225e64,0x952d25]);
   box(0,3.134,front+.042,W-.112,.314,.071,b);
   for(let i=0;i<2;i++)box(0,3.122+.317*i,front+.046,W,.037,.109,brass,GILT);
   for(let x=-X+.21;x<X;x+=.327){
    let p=[x,3.391,front+.088],q=[x-.103,3.274,front+.088],r=[x,3.174,front+.088],t=[x+.103,3.274,front+.088];
    quad(p,q,r,t,cream)
   }
  }
  if(!timber&&rich){
   for(let s of [-1,1])for(let k=0;k<9;k++){
    let j=s*(W/2-.119),h=(H-3.41)/9;
    box(j,3.367+h*k,front+.052,k%2?.427:.271,h-.025,.139,top,STONE,1,50)
   }
  }
  if(o.ward==='Street of Steel'){
    for(let k of [-1,1]){
     let u=(X+.7)*.5*k;
     for(let n=0;n<3;n++)box(u,.983+n*.578,Z+.144,1.298,.078,.101,iron);
     box(u,.41,Z+.27,1.493,.326,.449,0x513529,OAK)
    }
  }
  // Lower lamp brackets and door furniture are modelled separately from the wall.
  detail(3,()=>{
   box(.691,1.063,Z-1.29,.053,.252,.168,iron);rod([.564,1.086,Z-1.27],[.699,1.086,Z-1.27],.043,brass,7,.033,GILT);
   for(let j=0;j<6;j++)box(.699,.237,Z-.41-.20*j,.027,1.935,.014,0x543729);
   if(odds(.57)){
    let u=side*(X-.75);
    box(u,.113,Z+.223,.41,.821,.229,0x60422d,OAK);
    rod([u,.889,Z+.294],[u+.066,1.554,Z+.331],.042,0x683923,6);
    for(let i=-3;i<4;i++)rod([u,.323,Z+.509],[u+.041*i,.029,Z+.572],.038,0xc58742,4,.052)
   }
  })
 })
}
