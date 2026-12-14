// An original sea-green glider. Its sail stretches between the wrist and five
// hinged digits. The arm, hand, rear edge and flight muscles have different phases.
const reed=0x166768,reedDeep=0x143f46,reedLight=0x319789,giltEdge=0xe19c51,sailTip=0xf8dfa8;
const rigPoint=(M,x=0,y=0,z=0)=>[M[0]*x+M[3]*y+M[6]*z+M[9],M[1]*x+M[4]*y+M[7]*z+M[10],M[2]*x+M[5]*y+M[8]*z+M[11]];
const tweenPoint=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)];
function limbed(m,size){
 let a=m.slice();for(let j=0;j<9;j++)a[j]*=size;return a
}
function longSpine(root,k,w,z=0){
 let m=limbed(pose(root,0,0,z),w);
 instance(animal('jade vertebra'+k,()=>{
  ball(0,0,0,1,.917,1.25,k?reed:reedLight,11,7);
  ball(0,-.345,.082,.842,.682,1.131,0xe7aa52,9,5);
  for(let s of [-1,1]){
   for(let j=0;j<3;j++){
    let a=j*.441+.31,c=j===0?giltEdge:j===1?reed:reedDeep;
    let x=s*sin(a),y=cos(a)*.9;
    rod([x*.889,y*.913,.82],[x*1.1,y*1.09,-.78+j*.15],.229,c,6,.036)
   }
  }
  rod([0,.774,.366],[0,1.687,-.847],.231,reedDeep,7,.082);
  rod([0,1.581,-.74],[0,1.952,-1.24],.109,giltEdge,6,.008)
 }),m)
}
function sleepHead(M){
 instance(animal('sea head',()=>{
  ball(0,.113,.193,.536,.524,.669,reed,13,8);
  ball(0,.023,.721,.415,.362,.624,reedLight,11,7);
  ball(0,.005,1.145,.283,.243,.447,reed,10,6);
  ball(0,-.176,.801,.371,.136,.777,0x3a2623,11,5);
  ball(0,-.281,.797,.329,.173,.74,giltEdge,11,5);
  for(let j=0;j<5;j++){
   rod([0,.232+.071*j,1.248-.221*j],[0,.449+j*.128,.942-.22*j],.082+j*.014,reedDeep,7,.039);
   rod([0,.421+j*.128,.966-.22*j],[0,.532+j*.128,.835-.22*j],.043,giltEdge,6,0)
  }
  for(let s of [-1,1]){
   // Horns sweep back and curl up to ivory tips.
   let nodes=[[s*.247,.312,.208],[s*.514,.654,-.231],[s*.716,.747,-.754],[s*.869,.838,-1.27],[s*.771,1.138,-1.511],[s*.646,1.439,-1.593]];
   for(let j=1;j<nodes.length;j++){
    let a=nodes[j-1],b=nodes[j],r=.211-j*.032;
    rod(a,b,r,j<4?0x984d32:giltEdge,8,j===5?.007:r-.031,GILT);
    for(let k=0;k<3;k++){
     let p=tweenPoint(a,b,k*.28),q=tweenPoint(a,b,.062+k*.28);
     rod(p,q,r-.009*k+.006,sailTip,7,r-.009*k+.005,GILT)
    }
   }
   ball(.397*s,.174,.619,.111,.119,.168,0x142127,8,6);
   ball(.448*s,.182,.673,.079,.099,.094,0xf3b944,9,5,FIRE);
   ball(.51*s,.188,.694,.026,.079,.021,0x372826,7,5);
   rod([.302*s,.261,.931],[.587*s,.447,.253],.052,0xbf8746,7,.111,GILT);
   rod([.48*s,.374,.412],[.693*s,.541,-.348],.149,reedLight,7,.027);
   ball(.177*s,.143,1.395,.057,.081,.099,0x102924,7,5);
   for(let j=0;j<9;j++){
    let x=(.366-.012*j)*s,z=.604+.102*j;
    rod([x,-.121,z],[x*.99,-.234-(j%3?.0:.046),z-.026],.034,sailTip,6,0)
   }
   let base=[s*.42,.096,.241];
   for(let j=0;j<5;j++){
    let h=[s*(.969-.047*j),.411-.18*j,-.834+.113*j];
    let l=[s*(.922-.047*j),.231-.18*j,-.721+.113*j];
    tri(base,h,l,j%2?0xc96436:giltEdge);
    rod(base,h,.044,reedDeep,5,.009)
   }
   rod([s*.216,-.267,1.343],[s*.481,-.288,1.716],.063,sailTip,6,.024);
   rod([s*.472,-.285,1.707],[s*.679,-.462,1.601],.025,sailTip,5,0)
  }
 }),M)
}
function wingRig(A,s,d){
 const ph=d.rhythm,energy=d.power,r=sin(ph),returning=max(0,cos(ph)),lag=sin(ph-.681);
 const B=pose(A,.687*s,.132,.578,0,-.078,s*(.158+.719*d.flap-.067*s*d.roll));
 const C=pose(B,2.328*s,0,-.966,-s*(.086-.249*energy*returning),.037,s*(-.149+.382*(lag-r)*energy));
 const D=pose(C,2.859*s,0,2.109,s*(.151+.154*returning*energy),-.124,s*(-.16+energy*(.5*(sin(ph-1.14)-lag)-.357*returning)));
 const body=rigPoint(A,.573*s,.123,-1.496),shoulder=rigPoint(B),elbow=rigPoint(C),wrist=rigPoint(D);
 const V=rigPoint;
 // Digit subdivision and knuckle angles define the long scallops of the trailing edge.
 let digits=[];
 for(let j=0;j<=5;j++){
  const a=PI*.5*j/5;
  let chord=5.74-.175*j+.442*sin(j*.74);
  let X=s*chord*(cos(a)*.87+.12)-s*(.129*j),Z=-sin(a)*chord-.491-.242*j;
  let tip=V(D,X,-.44+energy*.673*sin(ph-1.77+j*.128),Z+.381*s*d.roll);
  let root=V(D,s*(.709*cos(a)+.087),.01,-.815*sin(a));
  let mid=V(D,.6*X+.871*s*sin(a),.039+energy*.285*sin(ph-.89),Z*.528+.698*cos(a));
  digits.push([wrist,root,mid,tip])
 }
 function membrane(a,b,rip=tint(reedLight,.91),sag=.4){
  const U=6,T=5;
  let prev=[];
  function trace(path,u){
   let t=u*3,i=min(2,floor(t));
   return tweenPoint(path[i],path[i+1],t-i)
  }
  for(let i=0;i<=U;i++){
   let u=i/U,head=trace(a,u),toe=trace(b,u),row=[];
   for(let j=0;j<=T;j++){
    let v=j/T,p=tweenPoint(head,toe,v),f=sin(PI*v);
    p[1]+=sin(PI*u*.771)*f*sag*(.552+.47*energy*cos(ph-.316+u*.627));
    p[2]+=u*u*f*.497;p[0]-=s*f*u*u*.061;row.push(p);
    if(j&&i){
     let c=i===U?(j===1||j===T?giltEdge:0xcd6b38):i===U-1?0xf1b467:i===U-2&&j>1&&j<T?0x86ba93:rip;
     let shade=.72+.26*sin(u*2.04);
     quad(prev[j-1],row[j-1],row[j],prev[j],tint(c,shade*(j%2?.928:1)),0)
    }
   }
   prev=row
  }
 }
 for(let i=0;i<5;i++)membrane(digits[i],digits[i+1],i%2?0x3f9f8b:0x4ca790);
 const back=V(C,.19*s,-.31,-3.32),root2=V(A,.591*s,-.183,-2.732);
 let spar=[wrist,tweenPoint(wrist,elbow,.421),elbow,back],base=[wrist,elbow,shoulder,root2];
 membrane(digits[5],spar,0x268478,.5);
 // The two inner triangles share the entire bone at the elbow.
 function sail(a,b,c,e){
  let P=tweenPoint(tweenPoint(a,c,.5),tweenPoint(b,e,.5),.5);
  P[1]+=.298;
  tri(a,b,P,reed);tri(b,c,P,reedLight);tri(c,e,P,0x4d9281);tri(e,a,P,0x359580);
  rod(e,c,.074,0xc5753d,6,.07)
 }
 sail(shoulder,elbow,back,root2);
 tri(shoulder,root2,body,reedDeep);
 for(let [a,b,r,t] of [[shoulder,elbow,.297,.21],[elbow,wrist,.207,.124],[elbow,back,.122,.044],[body,root2,.099,.045]]){
  rod(a,b,r,reedDeep,8,t);
  let k=tweenPoint(a,b,.94);
  rod(k,b,t*1.157,giltEdge,7,t*1.14,GILT);
  ball(...b,t*1.27,t*1.22,t*1.22,reed,8,5)
 }
 for(let path of digits){
  for(let j=1;j<4;j++){
   let r=.129-.028*j;
   rod(path[j-1],path[j],r,j===1?giltEdge:reedDeep,6,r*.667);
   ball(...path[j],r*1.18,r*1.23,r*1.29,j===3?giltEdge:reed,6,4)
  }
 }
 let L=V(D,.632*s,.297,1.213),K=V(D,.363*s,.181,.691);
 rod(wrist,K,.124,reedLight,7,.077);rod(K,L,.086,sailTip,6,.005)
}
function drawSailwing(){
 let d=dream,p=player;
 const A=pose(null,p.x,p.y+d.bob,p.z,PI-d.yaw,d.phi+.024*d.flap,d.roll);
 instance(animal('sea glider',()=>{
  ball(0,0,0,.939,.773,2.187,reed,16,10);
  ball(0,-.322,.033,.801,.556,1.833,0xbd6a39,12,8);
  ball(0,.14,.691,.832,.709,1.537,reedLight,12,7);
  ball(0,-.124,-1.271,.813,.617,1.316,reedDeep,11,7);
  for(let s of [-1,1]){
   for(let i=0;i<8;i++){
    let z=-1.739+.379*i;
    rod([.591*s,.376,z],[s*(.924+.11*cos(z)),.072,z-.541],.233,i%2?reed:reedDeep,6,.019)
   }
   for(let z of [-.634,.677])rod([.35*s,.84,z],[.927*s,-.247,z],.084,0x5a3226,6,.057);
   for(let z of [-.619,.7])ball(.627*s,.612,z,.121,.119,.095,giltEdge,7,5,GILT)
  }
  ball(0,.781,.047,.52,.158,.877,0x592b1d,10,5);
  ball(0,.84,-.607,.533,.27,.247,0x8a372b,9,5);
  box(0,.892,-.788,.87,.079,.182,giltEdge,GILT);
  for(let j=0;j<3;j++)rod([0,.427,-.911-j*.371],[0,1.133-j*.11,-1.289-j*.423],.146,giltEdge,6,.01)
 }),A);
 let neck=pose(A,0,.071,1.557,.027*sin(d.t),-.266-.041*d.flap,-.262*d.roll);
 for(let j=0;j<6;j++){
  longSpine(neck,j%2,.534-.037*j);
  neck=pose(neck,0,0,.387,-.037*d.roll+.012*sin(d.t*2.1-j*.45),.015+.027*sin(d.rhythm*.72-j*.576))
 }
 sleepHead(pose(neck,0,.016,.251,.113*sin(d.t*.753),.228+.073*sin(d.t*.76),-.37*d.roll));
 let tail=pose(A,0,-.06,-2.01,.056*d.roll,-.143);
 for(let j=0;j<15;j++){
  let r=.501-.028*j;
  longSpine(tail,j%2,r);
  tail=pose(tail,0,0,-.224-r*.943,.071*sin(d.t*2.1-j*.361)+d.roll*.038,.049*cos(d.t*1.622-j*.448)+.016)
 }
 instance(animal('long fin',()=>{
  for(let s of [-1,1]){
   tri([0,0,.446],[s*.73,.08,-.577],[0,.016,-1.46],0xe0a053);
   for(let j=1;j<5;j++){
    let x=s*.719*sin(j*.773);
    rod([0,0,.311],[x,.043,.371-j*.516],.037,reedDeep,5,.009)
   }
  }
 }),tail);
 for(let s of [-1,1]){
  wingRig(A,s,d);
  let leg=pose(A,.603*s,-.24,-1.169,0,-.044+.071*sin(d.rhythm),-.21*s);
  instance(animal('claws',()=>{
   ball(0,0,0,.398,.337,.731,reedLight,10,6);
   rod([0,-.078,-.399],[0,-.669,.412],.255,reed,8,.191);
   rod([0,-.669,.389],[0,-.716,-1.151],.207,reedDeep,7,.117);
   rod([0,-.716,-1.151],[0,-.779,-1.513],.121,0x8a5331,7,.174);
   for(let i=-1;i<=1;i++){
    rod([0,-.779,-1.444],[i*.243,-.981,-1.871],.081,giltEdge,6,.054);
    rod([i*.243,-.981,-1.871],[i*.324,-1.108,-1.691],.061,sailTip,5,0)
   }
  }),leg)
 }
 if(!d.close||lens)displayJockey({x:p.x,z:p.z,jockey:d.rider,bank:d.roll*.37,f:.921},pose(A,0,-.816,.044),d.rhythm*.47)
}
