// Clip each piece of the stoneworker's drawing to the actual terrain triangles.
// The joint follows the ground exactly even on a diagonal or down a steep hill.
const seaGlass=0x285967,rubyTile=0xad4a33,powderMarble=0xedcf9b,milkMarble=0xffecd2;
function groundInk(poly,c,m=FLAGS,lift=.034,stretch=3.82){
 let hull=poly.map(([x,z])=>[ox+(cc*x+ss*z)*scale,oz+(cc*z-ss*x)*scale]);
 let X=hull.map(p=>p[0]),Z=hull.map(p=>p[1]),a=2*floor(min(...X)/2),b=max(...X),d=2*floor(min(...Z)/2),e=max(...Z);
 const clip=(p,A,B,C)=>{
  let k=p.length;if(!k)return p;
  let [x,z]=p[k-1],u=x*A+z*B+C,s=[];
  for(let q of p){
   let v=A*q[0]+B*q[1]+C;
   if((u>0)!==(v>0))s.push([mix(x,q[0],u/(u-v)),mix(z,q[1],u/(u-v))]);
   if(v>0)s.push(q);
   x=q[0];z=q[1];u=v
  }
  return s
 };
 const render=p=>{
  if(p.length<3)return;
  let points=p.map(([x,z])=>[x,land(x,z)+lift,z]);
  for(let j=2;j<points.length;j++){
   let A=points[0],B=points[j-1],C=points[j];
   let area=(B[0]-A[0])*(C[2]-A[2])-(B[2]-A[2])*(C[0]-A[0]);
   if(abs(area)<.000002)continue;
   tri(A,B,C,c,m,[A[0]/stretch,A[2]/stretch,B[0]/stretch,B[2]/stretch,C[0]/stretch,C[2]/stretch]);
  }
 };
 absolute(()=>{
  for(let x=a;x<b;x+=2)for(let z=d;z<e;z+=2){
   let p=clip(clip(clip(clip(hull,1,0,-x),-1,0,x+2),0,1,-z),0,-1,z+2);
   if(p.length<3)continue;
   render(clip(p,1,-1,z-x));render(clip(p,-1,1,x-z))
  }
 })
}
function enamelRing(x,z,r,R,c,n=48,h=.05,m=FLAGS,to=1,from=0){
 let P=(i,t)=>[x+t*sin(TAU*i/n),z+t*cos(TAU*i/n)];
 for(let j=round(from*n);j<round(to*n);j++){
  let k=Array.isArray(c)?c[j%c.length]:c;
  groundInk(r?[P(j,r),P(j,R),P(j+1,R),P(j+1,r)]:[[x,z],P(j,R),P(j+1,R)],k,m,h)
 }
}
function chartRose(x,z,r,n=8,pal=[seaGlass,milkMarble,sunMetal,rubyTile],h=.054){
 at(x,0,z,0,()=>{
  const [c,w,g,v]=pal;
  for(let [a,b,k,N] of [[0,.785,c,32],[.785,.827,w,48],[.827,.874,g,48],[.874,.947,[c,w],n*8],[.947,1,v,48],[.994,1.05,w,48]])
   enamelRing(0,0,r*a,r*b,k,N,h,FLAGS);
  for(let j=0;j<n*2;j++){
   let a=j*PI/n,v=j*PI/n;
   let p=(s,t=0)=>[r*s*sin(a+t),r*s*cos(a+t)];
   let A=p(.017),B=p(.309,PI/(2*n)),C=p(j%2?.623:.808),D=p(.309,-PI/(2*n));
   groundInk([A,B,C],j%2?g:w,FLAGS,h+.009);
   groundInk([A,C,D],j%2?pal[3]:g,FLAGS,h+.009);
  }
  enamelRing(0,0,0,r*.24,w,20,h+.019);
  enamelRing(0,0,0,r*.185,g,20,h+.031,GILT);
  enamelRing(0,0,0,r*.109,v,16,h+.039)
 })
}
function crownCoursing(a,b){
 for(let k of [-1,1]){
  for(let [x,w,c] of [[1.926,.208,powderMarble],[2.093,.107,rubyTile],[2.286,.276,ebonyStone]]){
   groundInk([[k*(x-w*.5),-a],[k*(x+w*.5),-a],[k*(x+w*.5),-b],[k*(x-w*.5),-b]],c,FLAGS,.042)
  }
  for(let u=a+.65;u<b-.51;u+=1.28){
   groundInk([[k*2.199,-u],[k*2.29,-u-.266],[k*2.401,-u],[k*2.29,-u+.266]],milkMarble,FLAGS,.065)
  }
 }
 for(let j=0;j<2;j++){
  let u=j?a+.47:b-.514;
  groundInk([[-1.764,-u+.185],[1.764,-u+.185],[1.764,-u-.185],[-1.764,-u-.185]],ebonyStone,FLAGS,.037);
  for(let k=-3;k<=3;k++){
   let x=k*.461;
   groundInk([[x-.17,-u],[x,-u-.121],[x+.17,-u],[x,-u+.121]],k%2?silverStone:goldLeaf,FLAGS,.049)
  }
 }
}
// The king's cloth is divided into a long saltire tail. Hanging from a
// two-sided crossbar, it shows a crown to the square and a star to the keep.
function clothOfGold(x,y,z,w,h,reverse=false){
 at(x,y,z,0,()=>{
  beam([-w*.692,0,0],[w*.692,0,0],.087,sunMetal,GILT);
  eachSide(k=>ball(k*w*.702,0,0,.092,.12,.09,brass,7,4,GILT));
  let p=(u,v,f=0)=>{
   let a=u-.5,k=h-(.53-abs(a))*.43*w;
   return [a*w+.053*sin(v*4.47),-v*k,.057*w*cos(a*11+v*2.07)-.036*w*sin(9*v)+f]
  };
  for(let i=0;i<12;i++){
   let u=i/12,v=(i+1)/12;
   for(let j=0;j<10;j++){
    let q=j*.1,t=q+.1;
    quad(p(u,t),p(v,t),p(v,q),p(u,q),i===0||i===11||j===9?0xf2bc49:reverse?0x5b3542:0x991827,LINEN,1/12,.1,.88,1,u,q)
   }
   let a=p(u,1),b=p(v,1);
   rod(a,plus(a,[0,-.133,.021]),.014,brass,4);
   if(i===11)rod(b,plus(b,[0,-.133,.021]),.014,brass,4)
  }
  detail(1,()=>{
   let t=-h*.409,g=0xffcd68;
   for(let i=0;i<5;i++){
    let X=w*.132*(i-2),Y=t+w*(i%2?.167:.286),q=w*.174;
    tri([X-q*.61,t-.129*w,.14],[X+q*.61,t-.129*w,.14],[X,Y,.156],g,GILT);
    ball(X,Y,.156,.039,.04,.038,cream,6,4,GILT);
   }
   box(0,t-.171*w,.143,w*.619,.066*w,.035,g,GILT);
   at(0,t,-.134,PI,()=>tideStar(0,0,0,.313*w,7,g,reverse?lapis:0x971823))
  })
 })
}
function hearthPost(X,u,k,style=0){
 let y=pavingLevel(X,u);
 at(X,y,-u,0,()=>{
  let C=style===2?0xaa5751:ivory;
  box(0,-.713,0,.862,1.371,.792,saltRock,STONE);
  box(0,.144,0,.917,.198,.894,ebonyStone,FLAGS);
  box(0,.653,0,.955,.198,.881,milkMarble,FLAGS);
  box(0,.826,0,.814,.089,.776,bronze,GILT);
  solid(0,-.724,0,.834,2.14,.766);
  if(style===2){
   lathe(0,.894,0,[[0,.29],[.254,.31],[.37,.223],[1.782,.156],[1.931,.239],[2.213,.286],[2.302,.245]],10,C,RED);
   fireBowl(0,3.191,0,.932);
   return
  }
  // Swan-neck bracket and a lantern over the walk.
  let f=style?6.081:4.621;
  lathe(0,.871,0,[[0,.233],[.19,.233],[.226,.167],[.917,.124],[.943,.179],[1.029,.161],[1.14,.106],[f-.477,.072],[f-.427,.147],[f-.268,.146],[f-.21,.071],[f,.01]],10,bronze,GILT);
  eachSide(t=>{
   let X=.845*t;
   sweepCast([[0,4.109,0,.063],[X*.374,3.81,0,.045],[X*.849,3.781,0,.041],[X,3.913,0,.034],[X*.934,4.057,0,.011]],brass,GILT,6,3,[0,0,1]);
   if(t===-k)hangingLight(X*.866,3.83,0,.521,1.582,bronze,true)
  });
  if(style){
   beam([0,6.022,0],[.917*k,6.404,0],.079,iron);
   rod([0,5.422,0],[1.934*k,5.422,0],.042,brass,7);
   rod([.917*k,5.422,0],[.917*k,6.422,0],.037,brass);
   clothOfGold(.917*k,5.422,0,1.329,3.739,k<0)
  }
 });
}
function marbleGallery(s,a,b,n){
 // Slender blind arches following the incline of the staircase, paired
 // with timber-beamed clothes galleries on the inside.
 let X=s*4.76,M=s*2.691;
 let U=i=>mix(a,b,i/n),g=i=>pavingLevel(X,U(i));
 let C=saltLight;
 for(let i=0;i<=n;i++){
  let u=U(i),y=g(i);
  pillar(X,y-.378,-u,.29,4.467,C,FLAGS,10);
  roundSolid(X,y-.474,-u,.324,4.604);
  box(X,y+4.072,-u,.936,.181,.856,redClay,FLAGS);
  if(i<n){
   let v=U(i+1),h=g(i+1),d=v-u;
   let point=(j,t,z)=>{
    let F=(1-cos(j*PI))*.5;
    return [X+z,mix(y,h,F)+t,-mix(u,v,F)]
   }
   for(let j=0;j<11;j++){
    let A=j/11,B=(j+1)/11,P=(t,k,z)=>point(t,k?4.198:2.792+1.195*sin(t*PI),z);
    eachSide(k=>{
     quad(P(A,0,k*.289),P(B,0,k*.289),P(B,1,k*.289),P(A,1,k*.289),C,FLAGS);
     quad(P(A,0,k*.321),P(B,0,k*.321),point(B,3.014+1.19*sin(B*PI),k*.325),point(A,3.014+1.19*sin(A*PI),k*.325),j%2?crownRock:milkMarble,FLAGS)
    });
    quad(P(A,0,-.323),P(A,0,.323),P(B,0,.323),P(B,0,-.323),C,FLAGS)
   }
   beam([X,y+4.222,-u],[X,h+4.222,-v],.193,ebonyStone,FLAGS);
   let r=s*2.463;
   quad([X,y+4.247,-u],[X+r,y+4.691,-u],[X+r,h+4.691,-v],[X,h+4.247,-v],0xffd4a3,TILE);
   quad([X,y+4.218,-u],[X+r,y+4.663,-u],[X+r,h+4.663,-v],[X,h+4.218,-v],oak,OAK);
   for(let j=0;j<7;j++){
    let t=j/7,k=mix(u,v,t),H=mix(y,h,t);
    beam([X-s*.337,H+4.164,-k],[X+r,H+4.618,-k],.122,walnut,OAK)
   }
   beam([X-s*.227,y+4.247,-u],[X-s*.227,h+4.247,-v],.121,redClay,TILE);
   at(X-.743*s,(y+h)*.5,-(u+v)*.5,s>0?-PI/2:PI/2,()=>{
    hangingLight(0,4.034,0,.514,.986,brass,i%2===0)
   });
   if(i%2===0)at(X-s*.311,y+4.398,-u-.357,-s*PI/2,()=>{
    vineFall(0,0,0,1.196,1.986,s<0?0xffd094:0xdd4941)
   })
  }
 }
}
function wayOfKings(){
 tile(crossingX,crossingZ);
 at(crossingX,0,crossingZ,crossingYaw,()=>chartRose(0,0,3.532,8));
 causeway(1,0,()=>{
  crownCoursing(19.36,38.277);
  eachSide(k=>{
   for(let u of [20.28,28.21,35.324])hearthPost(k*4.751,u,k,u>21?1:0)
  })
 });
 causeway(1,1,()=>{
  crownCoursing(7.58,30.727);
  eachSide(k=>{
   for(let i of [8.528,18.136,27.462])hearthPost(k*4.744,i,k,1);
  });
  chartRose(0,-37.899,3.117,6,[0xab4f37,cream,0x755035,0x264251]);
 });
 causeway(1,2,()=>{
  crownCoursing(5.923,48.062);
  marbleGallery(1,9.28,40.31,8);
  marbleGallery(-1,13.15,32.784,5);
  eachSide(k=>{
   hearthPost(4.784*k,6.42,k,2);
   hearthPost(4.884*k,43.983,k,2);
   for(let u of [12.809,20.343,28.186,36.131]){
    let x=k*4.648,y=pavingLevel(x,u);
    if(k<0&&(u<13||u>35))continue;
    let c=k>0?wine:lapis;
    at(x,y,-u,0,()=>{
     postWood(0,4.076,0,5.928,.117,0x734731,false);
     ball(0,10.112,0,.104,.16,.104,goldLeaf,7,5,GILT);
     clothOfGold(0,9.87,0,1.699,4.713,k<0);
    });
   }
  })
 })
}
