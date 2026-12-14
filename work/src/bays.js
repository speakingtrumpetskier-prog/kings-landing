// Each elevation is described twice, with exactly the same seed. Masonry, glass
// and massing live with the static plot. Sashes, iron, carving and small plants
// stream with the observer. Nothing in the second pass affects movement.
function obliqueWindows(o,close){
 const d=o.ward;
 let loggia=d==='Visenya’s Hill'||d==='Street of Silk'||d==='Aegon’s High Hill'||d==='Street of the Sisters'||o.campanile;
 let brace=d==='Flea Bottom'||d==='Street of Steel'||d==='River Row'||d==='The Kingsroad';
 let arched=loggia||!brace&&hash(o.idx,9347)<.4;
 let twinned=d==='Visenya’s Hill'||o.campanile;
 let color=arched?o.rich?cream:0xe6cba6:brace?0x664226:0x795037,mat=arched?STONE:OAK;
 let rows=o.floors-1,rh=(o.ht-3.25)/rows;
 for(let j=1;j<=3;j++)at(0,0,0,j*PI*.5,()=>fixed(o.seed+7218*j,()=>{
  const X=j===2?o.w:o.d,K=j===2?o.d:o.w,Z=K+o.over,W=2*(X+o.over);
  let n=max(2,floor(W/(loggia?2.55:2.85))),gap=W/n;
  let type=loggia?ri(0,3):ri(0,2);
  let bay=projecting(o,j,n,gap,rh,Z,arched,close);
  if(close)fixed(o.seed+j,()=>wallCraft(o,j,n,X,K,W,Z,color,mat,arched,brace,rh,rows));
  // Cellar openings cut high enough to clear uphill streets.
  for(let i=0;i<n;i++){
   const x=(i+.5-.5*n)*(2*X/n);
   let p=point(x,0,K+.26),ground=land(p[0],p[2])-o.y;
   let a=clamp(max(.828,ground+.669),.65,1.79),h=min(1.454,2.694-a);
   if(h>.84&&(loggia||odds(.69))){
    let u=min(1.24,2*X/n*.48);
    fixed(o.seed+345*j+i,()=>arched&&type!==0?
     houseLancet(x,a,K,u,h,0x77594b,o.color,cream,false,close,true):
     shuttered(x,a,K,u,h,0x725747,o.color,oak,close,true))
   }
   if(close&&ground< -1.51)fixed(o.seed+i+j,()=>cellar(x,ground,K,gap))
  }
  for(let k=0;k<rows;k++){
   for(let i=0;i<n;i++){
    const x=(i+.5-n*.5)*gap,y=3.3+k*rh+.565;
    let u=min(1.38,gap*(twinned?.535:.451)),v=min(1.752,rh*.589),pane=pick([0x917767,0x695647,0xc4b099,0xb39a79]);
    let c=tint(o.color,roll(.92,1.28));
    let pair=twinned&&(k===0||type===1&&k===rows-1);
    if(bay&&bay.k===k&&i>=bay.l&&i<=bay.r)continue;
    fixed(o.seed+j*3413+k*17049+i*5218,()=>{
     if(arched)houseLancet(x,y,Z,u,v,pane,c,color,pair,close);
     else shuttered(x,y,Z,u,v,pane,c,color,close)
    })
   }
  }
 }))
}
function cellar(x,a,z,gap){
 let y=min(-.26,a+.834),u=min(.72,gap*.37);
 panel(x,y,z+.029,u,.517,0x241d19);
 box(x,y+.528,z+.082,u+.21,.17,.189,0xdbc0a3,STONE);
 for(let k=-2;k<=2;k++)box(x+u*k*.2,y,z+.098,.032,.531,.033,iron)
}
function shuttered(x,y,z,u,v,pane,c,color,close,lower=false){
 if(!close){
  panel(x,y-.052,z+.026,u+.18,v+.221,0x34281f);
  panel(x,y,z+.041,u,v,pane,WINDOW);
  box(x,y-.125,z+.054,u+.314,.134,.218,lower?0xe2c4a1:color,lower?STONE:OAK,1,2);
  return
 }
 let rails=lower&&odds(.62),swing=!rails&&odds(.831),closed=swing&&odds(.294);
 box(x,y+v+.023,z+.073,u+.33,.166,.212,lower?0xe2c6a9:color,lower?STONE:OAK,.74,2);
 box(x,y+v*.637,z+.091,u,.065,.064,0x553c31,OAK);
 for(let i=rails?-2:0;i<=(rails?2:0);i++)box(x+u*.183*i,y,z+.073,rails?.039:.064,v,.061,rails?iron:oak);
 eachSide(s=>{
  box(x+s*(u*.5+.031),y,z+.061,.097,v+.039,.134,color,OAK,.81,50);
  if(!swing)return;
  const w=u*.48,q=closed?x+s*u*.245:x+s*(u*.735+.095),a=closed?0:s*roll(-.346,-.014);
  // Each oak leaf turns around the hinge at its jamb.
  at(q,y,z+(closed?.156:.159+w*.5*sin(-s*a)),a,()=>{
   box(0,0,0,w,v,.079,tint(c,roll(.91,1.12)),OAK,.71,2);
   for(let k of [.147,v-.243]){
    box(0,k,.055,w+.011,.082,.041,tint(c,.614),OAK,1,2);
    box((closed?s:-s)*w*.42,k-.023,.092,.106,.128,.046,iron,0,1,2)
   }
   if(odds(.45))beam([-.424*w,.206,.054],[.424*w,v-.196,.054],.073,tint(c,.81));
   else for(let i of [-1,1])panel(i*w*.186,.014,.042,.016,v-.02,tint(c,.64))
  })
 })
}
// Double lights are divided by a column with one shared stone sill.
function houseLancet(x,y,z,u,h,pane,c,stone,pair,close,lower=false){
 const n=pair?2:1,t=pair?1.26:1.017,w=pair?u*.459:u,r=w*.5,b=pair?.084:.123;
 const head=h-r*t;
 if(!close)box(x,y-.152,z+.088,u+.421,.156,.299,stone,FLAGS,.816,2);
 else {
  box(x,y-.227,z+.055,u+.229,.079,.191,stone,STONE,.83,2);
  eachSide(s=>box(x+s*(u*.5+b*.53),y,z+.069,b,head+.05,.151,stone,STONE,.76,50));
  if(pair){
   box(x,y,z+.075,.106,head,.171,stone,STONE,.92,50);
   box(x,y,z+.086,.197,.134,.213,stone,FLAGS,.68,2);
   box(x,y+head-.073,z+.087,.209,.111,.215,stone,FLAGS,.8,2)
  }
 }
 for(let j=0;j<n;j++){
  let q=x+(j+.5-n*.5)*u*.548;
  if(!close){archFill(q,y,z+.036,w,h,pane,WINDOW,pair?5:8,t);continue}
  const arc=(a,k,Z)=>[q+(k+r)*cos(a),y+head+(k+r)*t*sin(a),Z+z];
  for(let i=0,N=pair?5:8;i<N;i++){
   let a=PI*i/N,beta=PI*(i+1)/N,K=(pair?i===2:i===3||i===4)?.044:0;
   let A=arc(a,-.016,.126+K),B=arc(a,b,.126+K),C=arc(beta,b,.126+K),D=arc(beta,-.016,.126+K);
   quad(A,B,C,D,i%2?stone:tint(stone,.89),STONE);
   quad(D,A,arc(a,-.016,.018),arc(beta,-.016,.018),stone,STONE,undefined,undefined,.63);
   quad(B,C,arc(beta,b,.017),arc(a,b,.017),stone,STONE)
  }
  box(q,y+head-.073,z+.071,w,.068,.072,c,OAK,.8,2);
  for(let i=lower?-2:0;i<=(lower?2:0);i++){
   let f=i*.362;
   box(q+r*f,y,z+.067,lower?.037:.05,head+sqrt(1-f*f)*r*t,.067,lower?iron:c,0,1,2)
  }
  if(!lower){
   box(q,y+head*.526,z+.086,w,.044,.061,c);
   if(!pair)for(let i of [1,2,4,5]){
    let a=PI*i/6;
    beam([q,y+head,z+.072],arc(a,0,.072),.024,c)
   }
  }
 }
 if(!pair&&odds(.69)){
  eachSide(s=>{
   let w=u*.395,q=x+s*(u*.5+w*.5+.16),h=head+.064;
   box(q,y,z+.068,w,h,.113,c,OAK,.856,2);
   for(let k of [0,h-.102])box(q,y+k,z+.134,w+.004,.099,.052,tint(c,.651));
   for(let i=1;i<5;i++)box(q,y+.102+i*(h-.217)/5,z+.114,w,.045,.056,tint(c,1.13))
  })
 }
}
function projecting(o,j,n,gap,rh,Z,arched,close){
 const d=o.ward,silk=d==='Street of Silk',port=d==='River Row',slum=d==='Flea Bottom',ironwork=d==='Street of Steel';
 const probability=slum?.86:silk?.59:port?.41:ironwork?.346:o.campanile?.56:o.rich?.29:.16;
 return fixed(o.seed+31465*j,()=>{
  if(!odds(probability))return;
  let wide=slum||port&&odds(.7)||silk&&odds(.72),l=wide&&n<4?0:ri(0,n-(wide?2:1)),r=wide?min(n-1,l+ri(1,3)):l;
  let x=(l+r+1-n)*gap*.5,k=slum?ri(0,o.floors-2):silk&&o.floors>2?1:0;
  let y=3.3+k*rh,w=(r-l+1)*gap-(wide?.26:.643),p=wide?roll(.761,1.132):roll(.46,.851);
  let ref=worldRect(x,Z+.67*p,w,p*1.357); // leave the facing wall and window opening clear
  if(zoning.at(ref.x,ref.z).some(a=>a.kind==='building'&&a!==o&&overlap(ref,a,.471)))return;
  if(!k){
   for(let u of [x,x-w*.5,x+w*.5]){
    let [X,Y,B]=point(u,y-.58,Z+p);
    if(land(X,B)>Y-2.111)return;
   }
  }
  at(x,y,Z,0,()=>casement(o,w,p,rh,arched,silk||slum,close));
  return {l,r,k}
 })
}
// Three-sided projecting oriels. The window ribbon folds around the corners.
function casement(o,w,p,rh,stone,lattice,close){
 let ht=rh-.152,h=ht-1.039,ledge=.534,part=min(.466,w*.147);
 let b=w/2,a=b-part;
 const sill=stone?0xe0be99:0x724e34,c=stone?o.color:pick([0x78512f,0x78462e,0x916642,0x8d7250]),m=stone?STONE:OAK,color=o.ward==='Street of Silk'?o.color:stone?cream:0xb7855a;
 // Cap facets are backed by the real wall.
 for(let [L,R] of [[[-b,0],[-a,p]],[[-a,p],[a,p]],[[a,p],[b,0]]]){
  let [x,z]=L,[u,v]=R,len=hypot(u-x,v-z),dir=-atan2(v-z,u-x);
  let Q=[u,ht-.021,v],P=[x,ht-.021,z],top=[0,ht+.192,0];
  if(!close){
   let trim=[x,0,z],t2=[u,0,v];
   tri(P,Q,top,stone?cream:0x654133,stone?FLAGS:OAK);
   tri(t2,trim,[0,0,0],sill,m)
  }
  at((u+x)/2,0,(z+v)/2,dir,()=>{
   if(!close){
    panel(0,.015,0,len,ht-.015,color,m);
    panel(0,ledge,.011,len-.118,h,0x715948,WINDOW,len/1.22,1);
    box(0,-.032,0,len+.044,.214,.136,sill,m,.644,2);
    box(0,ht-.201,0,len+.081,.217,.232,sill,m,.83,2);
    return
   }
   for(let Y of [ledge-.113,ledge+h,ht-.371]){
    box(0,Y,.051,len+.047,.104,.132,c,OAK,.81,2);
    if(stone)box(0,Y-.018,.066,len+.053,.023,.131,brass,GILT,.87,2)
   }
   for(let s of [-1,1])box(s*(len-.108)/2,.166,.016,.118,ht-.353,.125,c,OAK,.813,2);
   let n=round(len/(lattice?.306:.404));
   if(stone){
    let m=ceil(len/.617);
    for(let i=0;i<m;i++){
     let u=(i+.5-m*.5)*len/m,w=len/m-.132;
     let points=[[u-w/2,.323,.044],[u,.219,.044],[u+w/2,.323,.044],[u,.408,.044]];
     quad(...points,tint(c,1.18),BROCADE)
    }
   }
   for(let i=1;i<n;i++){
    let x=len*(i/n-.5);
    box(x,ledge,.051,i%3?.046:.082,h,.066,c,OAK,.733,50)
   }
   box(0,ledge+h*.633,.057,len,.068,.093,c,OAK,.84,2);
   if(lattice){
    for(let i=0;i<n;i++)for(let j of [-1,1]){
     let t=len/n;
     let x=t*(i-n*.5+.5);
     beam([x-j*t*.47,ledge+h*.633,.066],[x+j*t*.47,ledge+h-.042,.066],.041,c,OAK)
    }
    for(let y of [.084,.222,.374,.509])box(0,ledge+y,.063,len-.061,.035,.073,c,OAK,.954,2)
   }
  })
 }
 if(close){
  const over=o.over;
  for(let x=-a+.089,n=ceil((2*a-.165)/1.56),i=0;i<=n;i++,x+=(2*a-.165)/n){
   let y=-.648;
   if(stone){
    for(let j=0;j<5;j++)box(x,y+(j+.74)*.106,(p*(.37+j*.121)-over)*.5,.218+.033*j,.138,p*(.37+j*.121)+over+.068,sill,m,.79,2)
   }else{
    beam([x,y,-over],[x,-.093,p-.12],.164,c,OAK);
    box(x,-.181,(p-over)*.5,.18,.179,p+over+.33,c,OAK,1,2);
    box(x,-.176,p+.092,.188,.185,.033,iron)
   }
  }
 }
}
function sillGarden(x,y,z,w,c,boxcolor,n){
 at(x,y,z,0,()=>{
  let b=boxcolor||0xa8593c;
  box(0,0,.214,w,.208,.349,b,OAK,.61,2);
  box(0,.163,.211,w+.049,.075,.426,tint(b,1.14),FLAGS,.79,2);
  carpet(0,.242,.22,w-.049,.294,0x4a321c,EARTH);
  let k=n||ceil(w*3.48);
  for(let i=0;i<k;i++){
   let x=w*((i+.5)/k-.5),y=roll(.226,.46),z=.238,h=roll(.114,.226),r=w/k*.671;
   let hue=pick([0x3d591b,0x53833e,0x6e913d,0x496327,0x6d7b27]);
   ball(x,y,z,r,h,r,tint(hue,.8),6,3,FOLIAGE,.29);
   for(let j=0;j<9;j++){
    let a=j*2.3956;
    twigLeaf(x,y,z,a,roll(-.207,.287),roll(.149,.376),roll(.042,.097),tint(hue,roll(.96,1.338)),.064)
   }
   for(let j=0;j<3;j++){
    let a=j*2.38+i*.317,t=roll(.074,.213);
    let point=[x+t*cos(a),y+roll(.093,.281),z+t*sin(a)+.087];
    let K=tint(c,roll(.75,1.12));
    rod([x,y,z],point,.009,hue,3,.006);
    for(let p=0;p<5;p++){
     let k=p*1.257,jx=.064*cos(k),jy=.066*sin(k);
     let l=[jx*.634-jy*.413,jy*.625+jx*.384,.056],r=[jx*.63+jy*.41,jy*.627-jx*.379,.061];
     quad(point,plus(point,r),plus(point,[jx,jy,.036]),plus(point,l),tint(K,roll(.879,1.178)))
    }
    ball(...point,.022,.026,.043,0xffc04d,4,2)
   }
  }
 })
}
function wallCraft(o,j,n,X,K,W,Z,color,mat,arched,brace,rh,rows){
 const d=o.ward,slum=d==='Flea Bottom',ironwork=d==='Street of Steel',hill=d==='Visenya’s Hill',silk=d==='Street of Silk',country=d==='The Kingsroad';
 const gap=W/n,T=o.ht;
 let timber=(brace||o.timber)&&!arched,U=o.over,s=pick([1,-1]);
 let capital=arched?o.color:timber?0x64432d:0x996a4b;
 if(timber){
  for(let k=0;k<=n;k++){
   let x=(k/n-.5)*(W-.135);
   box(x,3.324,Z+.017,.143,T-3.327,.134,color,OAK,.786,50);
   for(let l=0;l<rows;l++){
    let y=3.352+l*rh;
    if(k<n){
     let width=gap-.112;
     let left=x,right=x+width;
     if(odds(slum?.96:.76))for(let side of [-1,1]){
      let f=side>0?left:right;
      beam([f,y+rh*.347,Z+.081],[f+side*min(.47,gap*.16),y+.051,Z+.091],.071,capital);
      if(odds(.479)&&k===0)beam([f,y+rh*.689,Z+.079],[f+side*min(.422,gap*.159),y+rh-.062,Z+.077],.078,capital)
     }
    }
    if(l===0){
     box(x-.021,3.04,Z-.021,.131,.177,U+.38,capital,OAK,.76,2);
     let u=clamp(x,-X+.12,X-.12);
     box(u,2.315,K+.051,.109,.84,.151,capital,OAK,.92,2);
     beam([u,2.481,K+.087],[x,3.106,Z+.122],.103,capital,OAK)
    }
   }
  }
 }
 for(let s of [-1,1]){
  let x=(X-.167)*s;
  box(x,-2.19,K+.025,.261,5.321,.096,arched?0xe3c19a:0xc8ab8c,STONE,.63,2);
  for(let k=-2;k<(arched?8:5);k++){
   let y=k*.466-.525;
   if(y>3.03)break;
   box((X-(k%2?.214:.152))*s,y,K+.039,k%2?.432:.335,.428,.147,arched?0xe4c6a7:0xbe9871,STONE,.77,2)
  }
  if(arched){
   x=(W*.5-.118)*s;
   box(x,3.236,Z+.036,.254,T-3.249,.121,color,STONE,.85,50);
   for(let k=0;k<rows;k++){
    for(let y of [3.456+k*rh,3.231+(k+1)*rh-.284])box(x,y,Z+.082,.3,.149,.149,cream,FLAGS)
   }
  }
 }
 if(arched||ironwork||timber){
  for(let k=0;k<rows;k++){
   let y=3.345+k*rh;
   box(0,y-.092,Z+.055,W+.035,arched?.141:.164,.17,arched?color:capital,mat,.74,2);
   if(!k){
    box(0,y-.162,Z+.069,W+.046,.08,.19,capital,mat,.93,2)
   }
   if(silk||hill&&k===0){
    box(0,y+.041,Z+.035,W,.103,.196,capital);
    box(0,y+.131,Z+.091,W,.024,.099,brass,GILT);
    for(let i=0;i<n*4;i++){
     let u=(i+.5-.5*n*4)*W/(n*4),l=.151,p=Z+.149,t=y+.089;
     quad([u-l,t,p],[u,t-.048,p],[u+l,t,p],[u,t+.049,p],tint(cream,.726))
    }
   }
  }
 }
 if(!o.terrace||!o.campanile){
  box(0,T-.298,Z+.051,W+.045,.148,.182,arched?color:capital,mat,.78,2);
  const N=ceil((W-.282)/(country?.44:arched?.566:.816));
  for(let i=0;i<=N;i++){
   let x=(W-.282)*(i/N-.5);
   box(x,T-.437,Z+.088,.117,.242,.276,arched?0xecd5b5:capital,mat,.74,2);
   if(country||silk)box(x,T-.388,Z+.219,.12,.129,.043,silk?brass:cream)
  }
 }
 if(!slum&&odds(hill||silk?.368:country?.294:.135)){
  let b=ri(0,n-1),x=(b+.5-n*.5)*gap,y=3.3+(rows>=2&&odds(.32)?1:0)*rh;
  sillGarden(x,y+.348,Z+.052,min(1.472,gap-.571),pick([0xff3951,0xffe396,0xffb9d2,0xbb2046,0xffebc8]),arched?0xb66645:color)
 }
 if(odds(hill?.33:silk?.25:slum?.041:.116)){
  let x=s*(W*.5-.412);
  let y=pick([3.526,T-.27]);
  if(y>6.93&&odds(.42))y=6.031;
  let c=pick([0xcb2e48,0xf9ceaf,0xff788a,0xddd4b0,0x693246,0,0]);
  vineFall(x,y,Z+.159,.49,roll(1.29,3.164),c,.84)
 }
 if(ironwork||odds(.43)){
  let x=-s*(W*.5-.321);
  let p=point(x,0,K+.19),y=land(p[0],p[2])-o.y;
  let U0=[x,3.295,Z+.184],U1=[x,2.84,K+.168];
  let r=ironwork?.081:.061,c=ironwork?iron:0x765242;
  rod([x,T-.208,Z+.184],U0,r,c,6);
  if(y<2.691){
   rod(U0,U1,r,c,6);
   rod(U1,[x,y+.288,K+.168],r,c,6);
   rod([x,y+.288,K+.168],[x,y+.161,K+.403],r,c,6,r*1.17,0,3);
   for(let j=y+.413;j<2.846;j+=1.33)drum(x,j,K+.168,r+.026,.061,6,bronze)
  }
  for(let j=3.5;j<T-.371;j+=1.422)drum(x,j,Z+.184,r+.024,.068,6,bronze)
 }
}
