// Make use of land left over after the long frontages have been laid out.
// The houses, way through the garden and neighbouring entrances all have to fit.
let yards=[];
function gardensBetween(){
 for(let o of homes){
  if(hash(o.idx,1116)>.565||o.x>99&&o.z>0||o.bridgeMouth)continue;
  for(let j of [2,1,3]){
   let a=o.a+j*PI*.5,dist=(j===2?o.d:o.w)+3.134;
   let x=o.x+sin(a)*dist,z=o.z+cos(a)*dist,y=land(x,z),u=rect(x,z,5.327,4.412,a);
   if(!free(u,.109)||!inCity(x,z)||obstructed(x,y,z,2.383)||abs(o.y-y)>2.469||abs(o.y-y)>.836&&o.poor)continue;
   if(yards.some(b=>dd(x,z,b.x,b.z)<13.615**2)||homes.some(b=>dd(x,z,b.fX,b.fZ)<3.97**2))continue;
   if(stationary.some(b=>dd(x,z,b.x,b.z)<3.55**2)||dd(x,z,83,-48)<38**2)continue;
   let style=o.z< -162?[0,5,2]:o.rich?[0,1,2,3,4]:o.poor||o.z>120?[1,4,5]:[0,2,1,3,4,5];
   let k=style[floor(hash(o.idx,7351)*style.length)];
   let H=max(...[-1,1].flatMap(i=>[-1,1].map(t=>abs(land(x+i*1.779,z+t*1.779)-y))));
   if(H>(k===2?.68:.409))continue;
   const b={x,z,y,a,k,idx:o.idx};
   tile(x,z);yards.push(b);reserve(u,'yard');
   fixed(1751+o.idx,()=>at(x,y,z,a,()=>yardPlan(b)));
   break
  }
 }
}
function yardPlan(b){
 let c=pick([0xc58963,0xdec5a4,0xad8159,0xccad86]),paint=pick(canvasDyes),creamWood=0xc39869;
 let type=b.k;
 if(type!==0&&type!==5)groundInk([[-2.4,-1.86],[2.4,-1.86],[2.38,1.571],[-2.391,1.579]],0xbba88f,COBBLE,.016);
 else {
  for(let i=0;i<38;i++){
   let x=roll(-2.2,2.24),z=roll(-1.84,.45);
   if(abs(x)<1.721&&z>-.35)continue;
   grassClump(x,pavingLevel(x,-z)-oy,z,roll(.414,.963))
  }
 }
 if(type===0){
  // A pleached tree and a wooden seat.
  for(let i=0;i<4;i++){
   let r=1.453,w=1.76;
   at(0,0,-.051,PI/4+i*PI*.5,()=>{
    wall(0,-.463,-r,w,.851,.402,c,STONE,.43);
    box(0,.373,-r,w+.114,.12,.516,cream,STONE);
    if(i%2===0)sillGarden(0,.486,-r-.122,1.625,pick([0xfcc2b8,0xff6268,0xefda5f,0xd32c2e]),0xb05b3e,6);
    else box(0,.493,-r-.075,w,.066,.515,creamWood,OAK);
   })
  }
  drum(0,-.349,0,1.37,.61,11,0x804e30,EARTH);
  leafTree(0,.201,0,roll(.88,1.352),ri(0,2));
  around(0,.314,0,1.19,6,()=>grassClump(0,0,0,.979));
 }else if(type===1){
  // A vine-covered wash yard.
  let d=1.713;
  for(let s of [-1,1]){
   wall(d*s,-.644,-1.116,.18,3.544,.214,walnut,OAK);
   wall(d*s,-.463,.88,.173,3.36,.226,walnut,OAK);
   box(d*s,2.77,-.172,.193,.185,2.791,walnut,OAK);
   for(let l of [-1.116,.88])beam([s*d,2.057,l],[s*(d-.548),2.786,l],.121,walnut,OAK)
  }
  for(let j=-1;j<=1;j++)box(0,2.81,-.101+j*1.034,d*2+.629,.144,.214,creamWood,OAK);
  for(let j=-4;j<=4;j++)box(.426*j,2.919,-.111,.094,.089,2.835,oak,OAK);
  let x=pick([-1,1]);vineFall(x*1.581,3.073,.858,1.02,2.445,pick([0xfb4666,0xeddbab,0,0xff8d7b]));
  cord([-d,2.698,-1.147],[d,2.698,-1.126],.272,.019,walnut,8);
  for(let j=-2;j<=2;j++){
   let h=2.468+.058*j*j,y=roll(.606,1.218);
   let P=(u,t)=>[.615*j+u*.541,h-t*y,-1.13+.061*cos(u*5.69)+.047*t];
   let c=pick([cream,0x8d95a8,0x6d8474,0xc48d62,0xdee4e1]);
   for(let k=0;k<6;k++){
    let a=k/6-.5,f=a+1/6;
    quad(P(a,1),P(f,1),P(f,0),P(a,0),c,LINEN)
   }
  }
  for(let k of [-1,1]){
   let x=1.271*k;
   solid(x,-.236,-.421,1.296,.942,1.039);
   lathe(x,-.204,-.421,[[0,.393],[.721,.542],[.746,.488],[.692,.488]],12,0xcf9e6f,OAK);
   for(let [h,r] of [[.173,.489],[.43,.537]])drum(x,h,-.421,r,.056,12,iron,0,0);
   drum(x,.501,-.421,.487,.011,12,paint,POOL)
  }
 }else if(type===2){
  // Twin beds with a walkway down the middle.
  let flower=pick([0xe45320,0xa92b37,0xe9ca33,0xff9b7d]);
  for(let s of [-1,1]){
   let x=s*1.484;
   wall(x,-.654,0,1.201,1.252,3.35,c,STONE,.493);
   for(let i of [-1,1]){
    box(x+.546*i,.507,0,.19,.172,3.56,cream,FLAGS);
    box(x,.502,1.632*i,1.36,.166,.191,cream,FLAGS)
   }
   box(x,.593,0,.922,.026,3.13,0x5c3722);
   for(let j=-4;j<=4;j++){
    let z=.349*j,p=[x+roll(-.136,.136),roll(.743,1.144),z];
    for(let i=0;i<11;i++)twigLeaf(x,.624,z,i*2.4,sqrt(rng())*.439,roll(.228,.421),.098,pick([0x52662a,0x769442,0x7fa738,0x465026]));
    rod([x,.597,z],p,.014,0x4a6d31,3,.008);
    for(let i=0;i<7;i++)twigLeaf(...p,i*2.391,.041,.129,.069,tint(flower,roll(.834,1.27)),.077);
    ball(...p,.059,.112,.069,0xffba32,5,3)
   }
  }
 }else if(type===3){
  // The dovecote.
  let n=8;
  roundSolid(0,-.527,-.844,1.028,2.683);
  drum(0,-.512,-.844,1.046,.823,n,c,STONE);
  drum(0,.294,-.844,.696,2.239,n,0xe4c097,LIME);
  drum(0,2.357,-.844,1.219,1.99,n,c,STONE);
  frustum(0,4.331,-.844,1.647,2.51,.038,n,0xdfaa87,TILE);
  for(let j of [2.262,2.771,3.443,4.101,4.319])drum(0,j,-.844,1.381,.139,n,cream,STONE);
  around(0,2.802,-.844,1.132,n,()=>{
   for(let i=0;i<2;i++){
    archFill(0,.096+i*.646,.011,.373,.436,ink,0,6);
    box(0,.044+i*.646,.11,.587,.079,.418,oak,OAK)
   }
  },PI/8);
  eachSide(s=>{wall(s*1.364,-.517,1.106,.486,1.105,.522,c,STONE);pot(s*1.356,.611,1.106,.917)});
 }else if(type===4){
  // Covered wood store.
  for(let s of [-1,1]){
   for(let k of [-1,1])wall(1.681*s,-.611,-.664+k*.84,.217,3.19-.283*k,.218,walnut,OAK);
   beam([1.681*s,2.92,-1.506],[1.681*s,2.299,.19],.219,walnut,OAK)
  }
  wall(0,-.539,-.667,3.252,1.847,1.283,0x765738,OAK);
  for(let j=0;j<5;j++)for(let i=-5;i<=5;i++){
   let h=.124+.298*j+roll(-.02,.02),x=i*.277+roll(-.024,.024),a=[x,h,-1.153],b=[x,h,roll(.116,.321)];
   let C=pick([0x753d2a,0x503523,0x924c34,0x564225]);
   rod(a,b,.156,C,6,.147,OAK,3);rod(b,plus(b,[0,0,.019]),.127,tint(0xdfa873,roll(.655,1.062)),7,.122,OAK,1);
   rod(plus(b,[0,0,.021]),plus(b,[0,0,.024]),.063,tint(0xab6848,roll(.792,1.157)),6,.052,OAK,1)
  }
  box(0,2.18,.218,3.982,.162,.237,walnut,OAK);
  quad([-2.149,2.236,.504],[2.149,2.236,.504],[2.149,3.136,-1.786],[-2.149,3.136,-1.786],0xb99474,TILE);
  barrel(1.635,-.138,.644,.931,true)
 }else {
  // Tied skeps, a small herb strip and a stool.
  let x=pick([-1,1]);
  wall(0,-.443,-.93,3.924,1.016,.941,c,STONE,.712);
  box(0,.551,-.931,4.13,.104,1.137,creamWood,OAK);
  for(let j=-1;j<=1;j++){
   let u=1.271*j,z=-.889;
   for(let i=0;i<11;i++){
    let r=.481*sqrt(max(.087,1-(.094*i)**2));
    drum(u,.661+i*.079,z,r,.087,10,tint(0xda9a39,roll(.874,1.172)),LINEN)
   }
   panel(u,.678,z+.49,.161,.089,ink);
   for(let s of [-1,1])beam([u+.312*s,.637,z+.384],[u,.144+1.361,z+.06],.065,walnut);
  }
  wall(x*1.156,-.47,.513,.52,.876,.531,oak,OAK);
  box(x*1.156,.398,.518,.716,.123,.687,creamWood,OAK);
  for(let j=-1;j<=1;j++)pot(j*1.08+.413,.002,-.368,.831);
 }
}
function yardWildlife(){
 for(let b of yards){
  let d=dd(b.x,b.z,cam.x,cam.z)+(b.y-cam.y)**2;
  if(d>31**2||d>144&&b.k!==3)continue;
  at(b.x,b.y,b.z,b.a,()=>{
   if(b.k===3){
    for(let j=0;j<7;j++){
     let a=j*PI*.75+.671,k=j%2;
     at(cos(a)*1.439,2.945+.661*k,-.844+sin(a)*1.439,PI*.5-a+.329*sin(time*1.24+j),()=>birdBody(1,true),.781)
    }
    for(let k=0;k<3;k++){
     let a=1.361*time+k*2.179+1.075*b.idx,r=1.964+.314*sin(time*1.632+k);
     let [x,y,z]=point(r*sin(a),5.191+sin(time*2.53+k),r*cos(a)-.7);
     flying({kind:1,x,y,z},a+b.a+PI/2,.794,time*13.3+k,.781,-.42,.229*cos(time*2.53+k))
    }
    return
   }
   if(b.k!==5&&b.k!==2)return;
   for(let j=0;j<(b.k===5?19:8);j++){
    let a=time*(1.026+.43*cos(j))+j*12.173,t=.56*sin(.56*a)+.489;
    let x=1.263*(j%3-1)+t*.635*sin(2.17*a),z=-.305+t*(1.47*cos(a)+.251*sin(3.183*a)),y=1.142+t*.581*sin(a*1.594)+.158*cos(a*8.64);
    if(b.k===2)x=(j%2?1:-1)*(1.472+t*.483*sin(a*3.118));
    if(d<24){
     at(x,y,z,a,()=>{
      ball(0,0,0,.017,.018,.033,0xe3ae2d,5,3);
      ball(0,0,.026,.018,.017,.016,ink,5,3);
      drum(0,-.015,-.007,.021,.033,5,ink,0,0);
      for(let s of [-1,1])tri([0,.013,0],[s*.059,.022+.029*cos(time*67+j),-.016],[s*.036,.041,.014],cream)
     })
    }else ball(x,y,z,.029,.026,.027,0xffd46e,4,2)
   }
  })
 }
}
function wallFoot(o){
 let wild=o.z< -150||o.ward==='Visenya’s Hill'||o.ward==='Street of the Sisters';
 let rough=o.ward==='Flea Bottom'||o.ward==='River Row'||o.ward==='Street of Steel';
 fixed(o.seed+23976,()=>{
  for(let j=1;j<4;j++)at(0,0,0,j*PI/2,()=>{
   let X=j===2?o.w:o.d,Z=j===2?o.d:o.w;
   let l=ri(1,3)-(wild?0:1);
   const H=(x,z)=>pavingLevel(x,-z)-o.y;
   for(let k=0;k<l;k++){
    let x=roll(-X*.902,X*.902),z=Z+roll(.109,.348);
    let count=ri(7,16);
    for(let i=0;i<count;i++){
     let X=x+roll(-1.024,1.118),Z=z+roll(0,.829),Y=H(X,Z);
     let r=roll(.027,.111);
     if(i<2)grassClump(X,Y,Z,roll(.33,.868));
     if(i%3){
      let c=tint(pick([0x856f55,0x9b7d54,0x81766a,0x78685a,0x6a5647]),roll(.81,1.285));
      ball(X,Y+.01,Z,r*1.27,.43*r,r,c,4,2,0,.197)
     }else{
      let c=rough?0xb99554:pick([0xffb044,0xe8991e,0xc89245,0x6a4c29,0x9f4424]);
      let a=roll(0,TAU);
      twigLeaf(X,Y+.019,Z,a,H(X+.167*cos(a),Z+.167*sin(a))-Y,.164,.07,c,.012)
     }
    }
    if(rough&&k===0&&odds(.414)){
     let y=H(x,z);
     let L=ri(2,4);
     for(let j=0;j<L;j++){
      let a=roll(.121,.271),w=roll(.107,.255),h=roll(1.047,1.92);
      let b=x+.221*j;
      let Y=H(b,Z+.065+a*h);
      let A=[b,Y-.078,Z+.065+a*h],B=[b,h+Y,Z+.075];
      let c=tint(walnut,roll(.77,1.34));
      let F=(p,x,z)=>plus(p,[x,0,z]);
      quad(F(A,-w*.5,.026),F(A,w*.5,.026),F(B,w*.5,.026),F(B,-w*.5,.026),c,OAK);
      for(let s of [-1,1])quad(F(A,w*.5*s,.026),F(A,w*.5*s,-.026),F(B,w*.5*s,-.026),F(B,w*.5*s,.026),oak)
     }
    }else if(wild||odds(.381)){
     for(let i=0;i<7;i++){
      let u=x+roll(-.54,.546),v=z+roll(-.038,.24),h=H(u,v);
      let c=pick([0x536a31,0x6d9034,0x877127]);
      for(let j=0;j<6;j++)twigLeaf(u,h+.041,v,j*2.399,roll(.053,.342),roll(.086,.317),.058,c,.053)
     }
    }
   }
  })
 })
}

