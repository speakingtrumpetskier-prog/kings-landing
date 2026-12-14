// Small trades leave their marks on a street. The symbols use raised brass inlay.
function tradeMark(k,x,y,z,base){
 at(x,y,z,PI/2,()=>{
  let C=tint(base,1.2),g=0xffd275;
  box(0,.586,0,1.78,.098,.11,iron);beam([.37,.57,0],[.72,.21,0],.071,iron);
  for(let i of [-1,1])rod([.27*i,.61,0],[.27*i,.22,0],.024,bronze,5);
  box(0,-.311,0,.94,.66,.117,0xaa743e,OAK);
  box(0,-.284,0,.876,.598,.128,C);
  eachSide(s=>{
   let b=s*.082;
   function stroke(x,y,u,v,r=.024){rod([x,y,b],[u,v,b],r,g,4,r,GILT,3)}
   switch(k){
    case 0: box(0,-.14,b,.135,.19,.033,g,GILT);stroke(-.14,.064,.14,.064);stroke(-.14,-.171,.14,-.171);stroke(0,.19,.11,.064);stroke(0,.19,-.11,.064);break;
    case 1:case 11:stroke(-.23,-.21,.25,.21);for(let a=-1;a<=1;a++){stroke(.111*a,.09*a,.11*a-.02,.09*a+.13);stroke(.111*a,.09*a,.111*a+.146,.09*a-.026)}break;
    case 2:case 8:stroke(-.18,.16,.18,.16);stroke(-.18,-.16,.18,-.16);for(let j=-1;j<=1;j++)stroke(j*.09-.045,-.12,j*.09+.045,.12);break;
    case 4:case 9:box(0,-.17,b,.26,.35,.035,g,GILT);for(let j of [-.112,.118])box(0,j,b*1.24,.32,.036,.04,bronze);break;
    case 5:stroke(.21,-.193,-.196,.188);stroke(-.196,.188,-.213,.069);stroke(-.197,.188,-.092,.199);stroke(-.215,-.174,-.038,-.174);break;
    case 7:stroke(-.172,.174,.172,.174);stroke(-.172,.174,0,-.04);stroke(.172,.174,0,-.04);stroke(0,-.039,0,-.176);stroke(-.083,-.176,.083,-.176);break;
    default:stroke(-.214,0,0,.176);stroke(.214,0,0,.176);stroke(.214,0,0,-.176);stroke(-.214,0,0,-.176);ball(0,0,b,.058,.058,.043,g,5,3,GILT);
   }
  })
 })
}
function creeper(x,y,z,n=5){
 let c=pick([0x648036,0x6c863b,0x516835,0x893a42,0x677645]);
 for(let i=0;i<n;i++){
  let u=x+roll(-.53,.53),h=y+roll(0,.13),l=ri(3,12);
  for(let j=0;j<l;j++){
   let x1=u+roll(-.117,.117),h1=h-roll(.09,.172),w=roll(.08,.182)*(1-.48*j/l),d=z+roll(-.02,.04);
   let p=[u,h,d],v=[x1+.045,h1-.026,d+.15];
   tri(p,[u-w,h1,d+.06],v,tint(c,roll(.73,1.27)),FOLIAGE);
   tri(p,v,[u+w,h1+.04,d],tint(c,roll(.82,1.23)),FOLIAGE);
   u=x1;h=h1
  }
 }
}
function washLine(A,B,silk,festoon){
 let W=hypot(B[0]-A[0],B[2]-A[2]),dip=clamp(W*.067,.25,.84);
 tile(A[0],A[2],1);
 cord(A,B,dip,.021,0x684736,9);
 let M=plus(times(plus(A,B),.5),[0,-dip*2,0]),N=clamp(floor(W/(festoon?.69:1.1)),3,15);
 const D=[(B[0]-A[0])/W,(B[2]-A[2])/W];
 let scheme=silk?[0xaa4441,0xd38c27,0x20625a,0x8f1e37]:[0xc3b492,0x496771,0xf2e5c2,0xa44c38,0x918776,0x8c8a82];
 for(let i=0;i<N;i++){
  const t=(i+.5)/N,mid=bez(A,M,B,t),w=(festoon?.89:roll(.48,.92))/N,h=festoon?.6:roll(.54,1.4),col=festoon?scheme[i%scheme.length]:pick(scheme);
  const sample=(u,v)=>{
   let p=bez(A,M,B,t+w*(u-.5)),k=sin(u*PI*4)*.078-.08*v;
   return plus(p,[k*D[1],-h*v,-k*D[0]])
  };
  if(festoon)tri(sample(0,0),sample(1,0),sample(.5,1),col,LINEN,[0,0,1,0,.5,1]);
  else{
   for(let j=0;j<6;j++)quad(sample(j/6,1),sample((j+1)/6,1),sample((j+1)/6,0),sample(j/6,0),col,SILK,1/6,1,1,.85,j/6);
   if(i%3===1)for(let s of [-1,1]){
    let u=(s+1)*.5;quad(sample(u,.32),sample(u+s*.28,.43),sample(u+s*.32,.18),sample(u-s*.06,.039),col,LINEN)
   }
   detail(3,()=>{for(let s of [-1,1]){let [x,y,z]=sample(.5+s*.421,0);box(x,y-.053,z,.044,.128,.031,oak)}})
  }
 }
}
function dressStreets(){
 fixed(334,()=>{
  let strung=new Set();
  for(let o of homes){
   const {x,y,z,a,w:X,d:Z}=o;
   tile(x,z,2);
   at(x,y,z,a,()=>{
    let s=pick([1,-1]),c=pick(dye);
    if(odds(.378)&&X>2.68&&!([6,3,10].includes(o.use))){o.sign=true;o.signSide=s;tradeMark(o.use,s*(X-.45),2.66,Z+.79,c)}
    if(o.bloom=odds(.21)){
     let u=pick([-1,1])*roll(.33,.87)*X;
     box(u,3.75,Z+.38,1.14,.26,.42,0x9a5040,OAK);creeper(u,4.11,Z+.55,ri(5,10));
     for(let j=0;j<9;j++)ball(u+roll(-.51,.51),roll(4.05,4.31),Z+.44,.09,.12,.1,pick([0xda7052,0xf0c2b1,0xcd4572,0xb63a4c]),4,3)
    }
    if(odds(.44))at(0,0,0,PI,()=>{
     if(odds(.48))creeper(-X+.42,3.52,Z+.17,8)
    });
    if(odds(.33)){
     let u=X-.13,turn=pick([-1,1]);at(0,0,0,PI*.5*turn,()=>{

      if(odds(.61))creeper(0,3.42,X+.28,9)
     })
    }
   });
   if(strung.has(o)||!odds(o.poor?.72:o.rich?.31:.44))continue;
   // Pair facing houses. Suspend clothes in poorer lanes and festival colours on avenues.
   let B=null,d2=14.6**2;
   for(let q of homes){
    if(q===o||strung.has(q)||abs(q.y-y)>2.17||q.c*o.c+q.s*o.s>-.73)continue;
    let dx=q.fX-o.fX,dz=q.fZ-o.fZ,k=dx*dx+dz*dz;
    if(k<3.3**2||k>d2||dx*o.s+dz*o.c<sqrt(k)*.72)continue;
    B=q;d2=k
   }
   if(!B)continue;
   let hA=y+min(o.ht-.19,roll(5.68,8.67)),hB=B.y+min(B.ht-.19,hA-y+roll(-.56,.65));
   if(roomGrid.at((o.fX+B.fX)*.5,(o.fZ+B.fZ)*.5).some(q=>q!==o&&q!==B&&inside(q,(o.fX+B.fX)*.5,(o.fZ+B.fZ)*.5,1)))continue;
   washLine([o.fX,hA,o.fZ],[B.fX,hB,B.fZ],o.rich||B.rich,d2>10**2||o.rich||B.rich);
   strung.add(o);strung.add(B)
  }
 })
}
