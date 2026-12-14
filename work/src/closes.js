// Masonry party walls and lofts join neighbours above the passages between
// long plots. Both ends remain open at street level. At a few narrow lanes a
// tie arch or a beam carries a light all the way across.
const closes=[],spans=[];
function passages(){
 const cleared=(a,b)=>a.idx>30&&b.idx>30&&!a.bridgeMouth&&!b.bridgeMouth;
 const nearby=(a,b)=>a!==b&&dd(a.x,a.z,b.x,b.z)<16**2;
 const face=(o,x,z)=>[o.fX+o.c*x+o.s*z,o.fZ-o.s*x+o.c*z];
 // Keep the original street frontage intact. The two inner corners govern
 // the depth and bearing of the close, even where the road kinks.
 for(let h of homes)for(let q of homes){
  if(!nearby(h,q)||q.c*h.c+q.s*h.s<.956||abs(q.y-h.y)>2.733||!cleared(h,q))continue;
  let [x,z]=face(h,h.w,-1.051),[u,v]=face(q,-q.w,-1.051),dx=u-x,dz=v-z,D=dx*h.c-dz*h.s,F=dx*h.s+dz*h.c;
  if(D<.332||D>4.646||abs(F)>1.81)continue;
  let stone=(h.rich||q.rich)&&h.ward!=='The Kingsroad';
  let seam=h.ward==='Flea Bottom'||h.ward==='Street of Steel'||h.ward==='Street of Silk'||h.z>136;
  if(hash(h.idx,q.idx)>(seam?.894:stone?.701:.544))continue;
  let d=min(h.d,q.d),ceilY=min(h.y+h.ht,q.y+q.ht)-.299;
  let bottom=max(h.y,q.y)+2.914;
  if(ceilY-bottom<2.41)continue;
  if([0,1,2,3,4].some(i=>{
   let X=(x+u)*.5-h.s*(i-1),Z=(z+v)*.5-h.c*(i-1);
   return land(X,Z)>bottom-2.391||streets.some(r=>inside(r,X,Z,.148))||roomGrid.at(X,Z).some(o=>o!==h&&o!==q&&inside(o,X,Z,.24))
  }))continue;
  let a=(h.a+angular(q.a-h.a)*.5);
  let W=(dx*cos(a)-dz*sin(a));
  tile(x,z);closes.push([h.idx,q.idx]);
  fixed(78341+h.idx,()=>at((x+u)*.5,bottom,(z+v)*.5,a,()=>closeLoft(W,min(5,d*1.436),F,ceilY-bottom,stone,h)))
 }
 for(let r of streets){
  if(r.width>7.46||r.len<16)continue;
  let lane=homes.filter(o=>o.street===r.name);
  let candidates=[];
  for(let a of lane)for(let b of lane){
   if(a.idx<=b.idx||!nearby(a,b)||a.c*b.c+a.s*b.s>-.979||abs(a.y-b.y)>1.934||!cleared(a,b))continue;
   for(let s of [-1,1]){
    let [x,z]=face(a,s*(a.w-.34),.061),[u,v]=face(b,-s*(b.w-.34),.061);
    let dx=u-x,dz=v-z,w=hypot(dx,dz);
    if(w>r.width+3.395||w<r.width+.229||dx*a.s+dz*a.c<w*.934)continue;
    let cx=.5*(x+u),cz=.5*(z+v);
    if(!inside(r,cx,cz)||abs((cx-r.x)*r.c-(cz-r.z)*r.s)>r.len*.5-6.25||abs((cx-r.x)*r.s+(cz-r.z)*r.c)>1.67)continue;
    if(streets.some(g=>g!==r&&inside(g,cx,cz,4.98))||squares.some(([X,Z,R])=>dd(X,Z,cx,cz)<(R+.31)**2))continue;
    let h=min(a.y+a.ht,b.y+b.ht)-max(a.y,b.y);
    if(h<4.46)continue;
    let score=abs(sin(a.a-b.a))*4+abs(dx*a.c-dz*a.s)*.589+abs(a.y-b.y)*.394+(h<5.616?.889:0);
    candidates.push({a,b,w,h,x:cx,z:cz,dx,dz,score})
   }
  }
  candidates.sort((a,b)=>a.score-b.score);
  for(let p of candidates){
   let {x,z,w,h,a,b,dx,dz}=p;
   if(spans.some(q=>dd(x,z,q.x,q.z)<23**2))continue;
   let high=max(a.y,b.y),dark=a.poor||b.poor||x>9&&x<145&&z< -4&&z> -99;
   let rich=!dark&&(a.rich||b.rich);
   spans.push(p);tile(x,z,1);
   fixed(a.seed-b.seed,()=>at(x,high,z,atan2(-dz,dx),()=>laneSpan(w,h,rich,dark,a)))
  }
 }
}
function closeLoft(w,d,f,h,stone,o){
 let W=w+.751,D=d+1.319,z=.817-abs(f)*.42,DZ=z-D*.5;
 let c=stone?0xe6c89f:pick([0x9c764e,0x99735a,0xc29871,0xb48055]),m=stone?STONE:OAK;
 let t=stone?cream:0x60412e;
 box(0,.41,DZ,W,h-.41,D,c,stone?LIME:OAK,.687,12);
 box(0,h-.184,DZ,W+.146,.172,D+.42,stone?0xc57844:0x784632,TILE);
 if(stone&&w<2.968){
  // A shallow barrel vault.
  let R=w*.5+.119;
  let pointOnVault=(a,z)=>[R*cos(a),-.369+.751*sin(a),z];
  for(let i=0;i<9;i++){
   let a=i*PI/9,b=a+PI/9;
   let A=pointOnVault(a,z),B=pointOnVault(b,z),Q=pointOnVault(b,z-D),P=pointOnVault(a,z-D);
   quad(A,P,Q,B,c,STONE);
   quad(A,B,[B[0],.439,z],[A[0],.439,z],c,STONE);
   quad(Q,P,[P[0],.439,z-D],[Q[0],.439,z-D],c,STONE);
   for(let Z of [z,z-D]){
    let X=(a,r)=>[r*cos(a),-.379+r*.751/R*sin(a),Z+(Z>0?.056:-.052)];
    quad(X(a,R),X(a,R+.177),X(b,R+.177),X(b,R),i===4?t:tint(c,i%2?.8:1),FLAGS)
   }
  }
 }else{
  box(0,.193,DZ,W,.247,D+.068,t,OAK);
  for(let j=0;j<=D-.05;j+=1.334)box(0,.058,z-j,W,.161,.188,t,OAK);
  if(w>1.34)for(let s of [-1,1])beam([s*w*.52,-.51,z],[s*w*.186,.193,z],.133,walnut,OAK)
 }
 layer(2);
 for(let s of [-1,1])at(0,0,s>0?z:z-D,s>0?0:PI,()=>{
  box(0,.546,.091,W,.155,.233,t,m,.64,2);
  if(w>.836){
   let u=min(w*.64,.861);
   if(stone)archFill(0,1.114,.076,u,1.041,0x754e39,WINDOW,6);
   else panel(0,1.114,.068,u,1.041,0x754e39,WINDOW);
   box(0,1.014,.116,u+.261,.112,.227,t,m,.73,2);
   if(!stone)box(0,2.137,.118,u+.249,.135,.206,t,m,.67,2);
   for(let k=-1;k<=1;k++)box(k*u*.313,1.112,.086,.045,1.009-(stone?.139:0)*abs(k),.086,t);
  }
  if(h>3.57){
   box(0,2.873,.116,W,.158,.246,t,m);
   if(!stone){
    beam([-w*.506,2.996,.068],[w*.506,h-.151,.068],.122,t,OAK);
    beam([w*.506,2.996,.068],[-w*.506,h-.151,.068],.122,t,OAK)
   }else if(w>1.14)panel(0,3.33,.061,.526,min(1.526,h-3.41),iron,WINDOW)
  }
  if(odds(.221))creeper(0,h-.186,.185,4)
 });
 if(w>1.396&&odds(.364))lamp(0,-.092,z-.591,.698,true)
}
function laneSpan(w,h,stone,dark,o){
 let X=w*.5,Y=clamp(h-.38,4.191,dark?6.568:7.246),c=stone?cream:0x794f2f,m=stone?FLAGS:OAK;
 let gap=Y>5.54?1.64:.831;
 if(stone){
  let p=(a,r,z)=>[cos(a)*r,Y-gap-.284+sin(a)*gap*r/X,z];
  for(let i=0;i<15;i++){
   let a=PI*i/15,b=a+PI/15,f=pick([0xe1c5a4,cream,ivory]);
   let A=p(a,X-.162,.273),B=p(b,X-.162,.273),C=p(b,X-.162,-.273),D=p(a,X-.162,-.273);
   quad(A,D,C,B,f,STONE);
   for(let s of [-1,1]){
    let z=s*.273;
    quad(p(a,X-.162,z),p(a,X+.146,z),p(b,X+.146,z),p(b,X-.162,z),f,FLAGS)
   }
   quad(p(a,X+.146,-.273),p(a,X+.146,.273),p(b,X+.146,.273),p(b,X+.146,-.273),f,STONE)
  }
  for(let j=-6;j<=6;j++){
   let x=X*j/7,d=(1-sqrt(max(.01,1-(x/X)**2)))*gap+.011;
   box(x,Y-d-.144,0,.124,d+.134,.171,c,FLAGS,.75)
  }
 }else for(let s of [-1,1]){
  box(X*s,Y-gap-.953,.0,.446,gap+1.12,.518,c,m,.67);
  beam([X*s,Y-gap-.679,0],[X*.497*s,Y,0],.259,walnut,m);
  box(X*s,Y-.419,.0,1.311,.246,.551,c,m);
  for(let k=0;k<4;k++)box(X*s,Y-gap-.816+.237*k,.0,.484,.071,.534,iron)
 }
 box(0,Y-.211,0,w+.74,.31,.535,c,m);
 box(0,Y+.077,0,w+.629,.127,.692,stone?0xc39363:walnut,m);
 if(odds(stone?.76:.23))for(let j of [-1,1]){
  let u=j*(X-.624);
  box(u,Y+.162,0,1.603,.237,.721,0x933d1e,STONE);
  vineFall(u,Y+.417,.329,1.341,roll(1.133,2.845),pick([0xffdfaa,0x922341,0xeb4765,0]),.813);
  creeper(u,Y+.322,-.529,7)
 }
 if(!dark)for(let s of [-1,1]){
  for(let j of [1,-1]){
   let x=.314*w*j,z=.339*s;
   box(x,Y-.198,z,.251,.251,.167,stone?brass:iron);
   rod([x,Y-.06,z],[x,Y-.06,s*.447],.071,brass,7)
  }
 }
 if(dark&&h>6.8){
  let t=roll(1.678,3.516),p=Y+.216;
  for(let a of [-1,1]){
   let x=t*.43*a;
   box(x,p,0,.13,.669,.199,c,m);
   beam([x*.519,p,0],[x,p+.674,0],.123,c,m);
   pot(x*.675,p,.015,.826)
  }
  box(0,p+.656,0,t,.149,.419,c,m)
 }
 let k=stone?1.18:.859;
 if(odds(.759)){
  let drop=clamp(Y-4.28,.135,.744);
  rod([0,Y-.139,0],[0,Y-drop-.11,0],.031,bronze,5);
  hangingLight(0,Y-drop,0,.433*k,.676*k,brass,true)
 }else{
  let d=min(1.737,Y-3.42);
  pennon(0,Y-.212,.018,1.189,d,dark?0x965536:pick([0xb91b23,0x244957,0xb4791f]))
 }
}
