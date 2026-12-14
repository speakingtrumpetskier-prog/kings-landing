// The old river exchange. Both of the exterior stairs are through routes.
// A riser at each end of a flight sits just below a level landing.
const saltRock=0xe8c79d,seaGreen=0x245b59,verdigris=0x44817a,saltLight=0xffebc9,bleached=0xffefcb,redClay=0xc57245;
function liftedPath(x,y,z,w,d,dh=0,axis=0){
 let p=walkPlane(x,y,z,w,d,dh,axis);p.tenement=true;return p
}
function laidFlight(x,a,b,lo,hi,w,n,c=cream,m=FLAGS,plinth=lo-.5,rail=0){
 let ray=Math.sign(b-a),dh=hi-lo,d=abs(b-a);
 liftedPath(x,ray<0?lo:hi,-(a+b)*.5,w+.12,d,ray<0?dh:-dh).tread=m;
 for(let j=1;j<=n;j++){
  let Y=lo+j*dh/n,z=-mix(a,b,(j-.5)/n),H=d/n;
  // Allow a thin soffit when a through walk runs below the stair
  let y=plinth===null?Y-.64:plinth;
  box(x,y,z,w,Y-y,H+.003,tint(c,.87+.14*hash(j,floor(hi*17))),m,.71,plinth==null?0:44);
  if(plinth!==null)eachSide(s=>{
   let X=x+s*w*.5,V=(Y-y)/meter[m];
   quad([X,y,z+H*.5],[X,y,z-H*.5],[X,Y,z-H*.5],[X,Y,z+H*.5],c,m,H/meter[m],V,.61,.989,j*H*ray/meter[m]-H*.5/meter[m],-V)
  });
  solid(x,y,z,w,max(.08,Y-y-.266),H);
  detail(2,()=>box(x,Y-.07,z+.041*ray,w+.045,.079,H,bleached,m));
 }
 if(rail){
  eachSide(k=>{
   let X=x+k*(w*.5+.012),B=rail===1;
   let p=(t,h)=>[X,lo+dh*t+h,-a-(b-a)*t];
   for(let i=0;i<=n;i+=B?3:2){
    let t=i/n,Q=p(t,-.06);
    if(B){
     box(X,Q[1],Q[2],.257,1.042,.235,saltRock,STONE);
     box(X,Q[1]+1.02,Q[2],.302,.115,.302,saltLight,STONE)
    }else{
     box(X,Q[1],Q[2],.088,1.093,.095,oak,OAK)
    }
   }
   beam(p(0,.132),p(1,.132),B?.214:.13,B?saltRock:oak,B?STONE:OAK);
   beam(p(0,.986),p(1,.986),B?.174:.106,B?saltLight:0x69402c,B?STONE:OAK);
   for(let i=0;i<n;i+=2){
    let P=p(min(1,(i+1)/n),-.153);
    solid(X,P[1],P[2],B?.228:.143,1.28,min(n-i,2)*d/n+.043);
   }
  })
 }
}
// A run of pierced parapet. Deck openings are set out independently of the stair.
function portRail(x,y,z,w,a=0,c=cream,m=STONE,rich=false){
 at(x,y,z,a,()=>{
  let n=ceil(w/.435);
  box(0,0,0,w,.248,.311,c,m);
  box(0,.893,0,w,.17,.326,c,m);
  box(0,1.05,0,w+.067,.067,.388,rich?brass:saltLight,rich?GILT:m);
  solid(0,0,0,w,1.1,.24);
  for(let i=0;i<=n;i++){
   let X=(i/n-.5)*w;
   if(i===0||i===n||i%6===0){
    box(X,0,0,.35,1.18,.398,c,m);
    box(X,1.165,0,.434,.094,.455,saltLight,m);
    if(rich)ball(X,1.37,0,.149,.178,.149,brass,8,5,GILT)
   }else detail(1,()=>{
    lathe(X,.227,0,[[0,.143],[.074,.148],[.169,.085],[.28,.117],[.427,.069],[.577,.105],[.631,.149],[.686,.149]],6,c,m);
   })
  }
 })
}
function tideStar(x,y,z,r,n=8,col=brass,back=seaGreen,shell=true){
 at(x,y,z,0,()=>{
  let v=(a,h,d)=>[cos(a)*h,sin(a)*h,d];
  for(let i=0;i<n;i++){
   const a=TAU*i/n,b=a+TAU/n,t=(a+b)/2;
   tri([0,0,0],v(a,1,0),v(b,1,0),back,0);
   let A=v(a,.893,.068),B=v(t,.392,.082),C=v(t-TAU/n,.392,.082),D=[0,0,.245];
   tri(D,A,B,col,GILT);tri(D,C,A,tint(col,.87),GILT)
  }
  torus(0,0,.058,.98,.046,col,24,GILT);
  if(shell)ball(0,0,.228,.185,.185,.115,cream,10,5,GILT)
 },r)
}
// Flecks of brass on a patinated casting. Crown, sound bow, lip, hollow
// interior and pendulous clapper share a pivot at the lower rim of the bell.
function tideBell(x,y,z,r=1,col=0xae8150,n=24){
 at(x,y,z,0,()=>{
  let gilt=0xf3c05f,old=tint(col,.66),ring=[[.012,1],[.067,1.008],[.13,.993],[.178,.87],[.29,.784],[.48,.708],[.82,.637],[1.128,.594],[1.317,.564],[1.372,.511],[1.458,.296],[1.495,.143]];
  for(let i=0;i<n;i++){
   let a=i*TAU/n,b=(i+1)*TAU/n;
   let p=(a,j,q=0,d=0)=>[cos(a)*(ring[j][1]-q),ring[j][0]+d,sin(a)*(ring[j][1]-q)];
   quad(p(b,0),p(a,0),p(a,0,.08),p(b,0,.08),brass,GILT);
   for(let j=1;j<ring.length;j++){
    quad(p(b,j-1),p(a,j-1),p(a,j),p(b,j),i%5?col:tint(col,.964),GILT);
    quad(p(a,j-1,.08),p(b,j-1,.08),p(b,j,.08),p(a,j,.08),old,GILT)
   }
  }
  for(let [Y,R,D] of [[.049,1.009,.022],[.25,.821,.024],[.384,.751,.026],[.428,.73,.014],[.882,.634,.018],[1.19,.597,.014],[1.245,.593,.024],[1.359,.539,.018]])loop(0,Y,0,R,D,Y===1.245?old:gilt,n,GILT);
  detail(2,()=>{
   around(0,.671,0,.663,12,i=>{
    const P=(a,b)=>[a,b,-.084*b];
    tri(P(0,-.181),P(.128,0),P(0,.181),gilt,GILT);
    tri(P(0,.181),P(-.128,0),P(0,-.181),brass,GILT);
    ball(0,.015,.017,.032,.042,.044,old,6,3,GILT)
   });
   around(0,1.04,0,.611,26,i=>ball(0,0,.012,.041,.059,.024,gilt,5,3,GILT))
  });
  drum(0,1.36,0,.215,.189,10,bronze,GILT);
  eachSide(k=>torus(.139*k,1.578,0,.116,.033,old,14,GILT));
  rod([0,1.438,0],[0,-.18,.11],.039,iron,9);
  ball(0,-.076,.109,.137,.166,.137,iron,9,5,GILT);
  rod([0,-.183,.11],[0,-.34,.122],.046,old,8,.067,GILT)
 },r)
}
function exchangeRoof(){
 // An oblong pyramidal roof in three pitches, over deep carved eaves.
 let rows=[[5.48,3.53,4.88],[5.34,3.41,5.06],[4.55,2.77,5.45],[3.37,1.67,6.381],[1.185,.143,8.15]];
 let v=(j,s,t)=>[s*rows[j][0],rows[j][2],t*rows[j][1]];
 for(let i=1;i<rows.length;i++)eachSide(s=>{
  let a=v(i-1,-1,s),b=v(i-1,1,s),c=v(i,1,s),d=v(i,-1,s);
  quad(a,b,c,d,i===1?bronze:verdigris,i===1?GILT:TILE);
  quad(v(i-1,s,-1),v(i-1,s,1),v(i,s,1),v(i,s,-1),i===1?brass:verdigris,i===1?GILT:TILE);
  beam(a,d,.129,brass,GILT);beam(b,c,.129,brass,GILT);
  if(i>1)detail(1,()=>{
   let L=(t)=>plus(times(a,1-t),times(b,t)),U=(t)=>plus(times(d,1-t),times(c,t));
   for(let j=1;j<14;j++)beam(L(j/14),U(j/14),.047,tint(seaGreen,.75))
  })
 });
 box(0,4.751,0,10.891,.14,7.031,0x83432b,OAK);
 box(0,8.092,0,2.51,.157,.364,brass,GILT);
 for(let s of [-1,0,1]){
  let x=s*1.122;
  lathe(x,8.182,0,[[0,.18],[.159,.19],[.291,.087],[.496,.159],[.68,.067],[s?.912:1.513,.024]],10,brass,GILT)
 }
 for(let j=0;j<22;j++){
  let X=(j-10.5)*.466;
  box(X,4.567,0,.117,.212,6.838,oak,OAK)
 }
}
function saltPavilion(){
 let timber=0x62372c;
 exchangeRoof();
 eachSide(s=>{
  let z=2.32*s;
  for(let x of [-4.24,-1.91,1.91,4.24]){
   pillar(x,0,z,.244,4.343,saltLight,FLAGS,10);
   roundSolid(x,0,z,.268,4.2);
   for(let k of [-1,1])if(abs(k+x)<4.46)beam([x+k*.95,4.28,z],[x,3.37,z],.154,timber,OAK)
  }
  box(0,4.233,z,10,.338,.324,timber,OAK);
  box(0,4.307,z,10,.046,.351,brass,GILT);
  at(0,0,0,s>0?0:PI,()=>{
   eachSide(k=>{
    let x=3.108*k;
    arch(x,3.224,2.317,1.859,1.003,.204,.21,timber,OAK,12,.93);
    box(x,3.179,2.319,2.11,.104,.198,brass,GILT)
   });
   arch(0,2.778,2.317,3.406,1.452,.152,.236,brass,GILT,15,.85);
   tideStar(0,4.41,2.576,.386);
   for(let i=-6;i<=6;i++)if(abs(i)>1)box(i*.752,4.463,2.864,.151,.132,1.061,bleached);
  })
 });
 eachSide(s=>{
  box(s*4.24,4.206,0,.26,.337,6.73,timber,OAK);
  box(1.908*s,3.891,0,.356,.39,4.979,timber,OAK);
  eachSide(k=>beam([s*4.24,3.24,k*2.317],[s*4.24,4.27,k*1.267],.184,timber,OAK));
  at(3.49*s,0,0,PI*.5*s,()=>{
   rod([0,4.77,0],[0,3.25,0],.022,iron,6);
   lamp(0,2.571,0,1.38);
  });
 });
 box(0,3.874,0,4.404,.526,.553,timber,OAK);
 eachSide(s=>box(.482*s,3.859,0,.143,.58,.601,bronze,GILT));
 drum(0,3.681,0,.137,.581,10,iron);
 tideBell(0,1.882,0,1.172,0xb5814f,32);
 roundSolid(0,0,0,.746,4);
 
 cord([0,1.514,.114],[1.275,1.234,1.014],.231,.021,0xa57548);
 rod([1.275,1.236,1.016],[1.308,.756,1.043],.021,0xb79169,6);
 ball(1.31,.695,1.043,.066,.082,.067,oak,7,4);
 portRail(0,0,2.977,9.32,0,saltRock);
 portRail(0,0,-2.977,9.32,0,saltRock);
 eachSide(k=>at(4.424*k,0,-1.268*k,0,()=>{
  pot(0,.061,0,1.37)
 }));
 exhibit(1.18,1.415,1.06,'The tide bell','Weighing begins at the first note. The last cask through before the third goes free. The guild keeps a boy up here to count the heartbeats in between.')
}
function exchangePassage(){
 const y=11.183,W=9.72,D=6.18,r=2.692;
 const deck=(x,z,w,d)=>{
  box(x,y-.318,z,w,.318,d,saltLight,FLAGS);liftedPath(x,y,z,w,d)
 };
 gateway(0,2.6,0,W,8.36,D,2*r,7.23,saltRock,STONE,saltLight,19,.71);
 deck(0,0,W,D);
 for(let i of [-1,0,1])at(0,0,2.4*i,0,()=>{
  eachSide(k=>{
   let x=k*(r-.081);
   pillar(x,3,0,.204,4.807,0xfddcb1,STONE,10,false);
   roundSolid(x,3,0,.243,5);
  });
  arch(0,7.782,0,2*r-.41,1.856,.308,.354,0xfbddb9,STONE,16,.74);
  if(i===0){
   cord([-r,8.174,0],[r,8.174,0],.518,.024,iron,13);
   lamp(0,6.89,0,1.622);
  }
 });
 eachSide(k=>at(0,0,0,k===1?0:PI,()=>{
  let z=D*.5;
  for(let i=0;i<17;i++){
   let a=i*PI/17,b=(i+1)*PI/17;
   wedgeArc(0,7.913,z+.171,r-.089,r+.561,a+.004,b-.004,.261,i%2?0xd1a37f:0xfee1b4,STONE,.707);
   wedgeArc(0,7.913,z+.188,r+.541,r+.627,a,b,.216,seaGreen,LIME,.707)
  }
  box(0,10.65,z+.038,W+.34,.13,.466,verdigris,LIME);
  box(0,10.765,z+.111,W+.23,.164,.434,saltLight,STONE);
  for(let i=-7;i<=7;i++)box(.601*i,10.522,z+.101,.185,.216,.328,cream,FLAGS);
  for(let s of [-1,1]){
   let x=s*3.932;
   pillar(x,2.84,z+.163,.386,7.762,saltRock,STONE,12);
   roundSolid(x,2.764,z+.163,.415,7.783);
   pennon(x,10.227,z+.667,1.167,3.284,seaGreen);
   lamp(x,k>0?5.86:7.709,z+.763,1.291);
   // The long corners are rubbed by passing loads.
   for(let j=0;j<7;j++)box(s*(r+.276),3.009+j*.647,z+.163,.71,.625,.159,j%2?saltLight:saltRock,STONE);
   box(s*2.935,7.615,z+.134,.916,.332,.532,seaGreen,LIME);
   tideStar(s*2.432,9.773,z+.088,.484,6,brass,seaGreen)
  }
  tideStar(0,10.293,z+.37,.639,12)
 }));
 at(0,y,0,0,saltPavilion);
 // Split landings are tucked under the eaves.
 for(let s of [-1,1]){
  let x=s*5.953,z=s*1.473;
  let ground=s<0?2.73:4.3;
  box(x,ground,z,2.219,y-.269-ground,3.245,saltRock,STONE,.52);
  solid(x,ground,z,2.2,y-.29-ground,3.228);
  deck(x,z,2.219,3.245);
  portRail(x,y,s*2.977,2.185);
  portRail(s*6.976,y,z,3.014,PI/2);
  let b=26.04+.157*s,a=s<0?14.673:32.827;
  let lo=pavingLevel(x,a+26.04*-1);
  // pavingLevel normally samples from a street frame. Here the origin is midway along.
  laidFlight(x,a-26.04,b-26.04,lo+.015,y,2.066,s<0?41:21,saltRock,STONE,ground,1);
  at(6*s,ground,s*3.128,s>0?0:PI,()=>{
   arch(0,.518,0,1.521,y-ground-1.449,.199,.251,bleached,STONE,9,1.351);
   archFill(0,.666,.019,1.502,y-ground-1.849,0x7e6556,STONE,9,1.351);
   tideStar(0,y-ground-2.74,.07,.523);
  })
 }
}
function tideGate(){
 causeway(0,0,()=>{
  at(0,0,-26.04,0,exchangePassage)
 })
}
