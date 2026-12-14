// A hillside silk market on two bridges. The lower span is a covered,
// inhabited timber structure. The upper span is a sagging plank footbridge.
const indigo=0x34435f,almond=0xffd598,poppy=0xc34333,saffron=0xf5ae3e,walnut=0x683728,persimmon=0xc05726;
const marketShade=[0xa02a35,0x256e68,0xe5a441,0x4e4873,0x9f3953,0xe07c3c];
const heightsSouk=[21.7968,24.2029,29.323,30.3707];
function piercedRail(o,n,b,c){
 const {x,r}=o.bridgeMouth;
 for(let [a,z] of [[-n-.197,x-r],[x+r,n+.197]]){
  if(z-a<.027)continue;
  box((a+z)*.5,0,b+.044,z-a,.639,.294,cream,STONE,1,32);
  box((a+z)*.5,.623,b+.044,z-a+.089,.137,.419,c,FLAGS,1,32);
  solid((a+z)*.5,0,b,z-a,1.26,.283);
  for(let k=a+.341;k<z-.343;k+=1.19)box(k,.047,b+.195,.336,.52,.051,0xa96552);
  let X=a<x?z-.173:a+.173;
  box(X,0,b,.373,1.13,.421,c,FLAGS);ball(X,1.24,b,.14,.144,.14,brass,7,4,GILT);
 }
}
function woodWalk(x0,x1,u0,u1,y,wide=false){
 let cx=(x0+x1)*.5,z=-(u0+u1)*.5,w=x1-x0,d=u1-u0;
 liftedPath(cx,y,z,w,d).tread=OAK;
 box(cx,y-.262,z,w,.258,d,0x875337,OAK,.715);
 solid(cx,y-.269,z,w,.269,d);
 let n=ceil((wide?d:w)/.301);
 detail(2,()=>{
  for(let j=0;j<n;j++){
   let t=(j+.5)/n;
   box(wide?cx:mix(x0,x1,t),y-.035,wide?-mix(u0,u1,t):z,wide?w+.034:w/n-.009,.052,wide?d/n-.009:d+.033,tint(oak,roll(.885,1.21)),OAK)
  }
 })
}
function postWood(x,y,z,h,w=.189,c=walnut,collide=true){
 box(x,y,z,w,h,w,c,OAK,.68);
 if(collide)solid(x,y,z,w,h,w);
 detail(1,()=>{
  for(let d of [0,h-.237])box(x,y+d,z,w+.063,.242,w+.063,tint(c,.85),OAK);
  for(let d of [.24,.39,h-.336])box(x,y+d,z,w+.024,.083,w+.024,bronze,GILT)
 })
}
function silkRail(A,B,dy=1,cords=false,c=walnut){
 let v=sub(B,A),a=atan2(-v[2],v[0]),len=hypot(v[2],v[0]),N=ceil(len/(cords?1.61:.443));
 at(...A,a,()=>{
  let p=(x,h)=>[x*len,x*v[1]+h,0];
  for(let j=0;j<=N;j++){
   let t=j/N;
   let q=p(t,-.02),major=cords||j===0||j===N||j%5===0,w=major?.129:.063;
   box(...q,w,dy+(major?.169:0),w,c,OAK);
   if(major)box(...p(t,dy+.042),.164,.08,.164,brass,GILT);
   if(!j)continue;
   let cut=(j-.5)/N,L=p(cut,-.082);
   solid(...L,len/N,dy+.16,.117);
   if(cords)for(let k of [.38,.662,1])cord(p(t-1/N,k*dy),p(t,k*dy),.061,.029,0xc18a50,5)
  }
  beam(p(0,.114),p(1,.114),.161,c,OAK);
  if(!cords)beam(p(0,dy),p(1,dy),.125,c,OAK)
 })
}
// Warp and weft follow a folded, slightly crooked surface. Dyes run in bands
// around two inset lozenges. Individual knotted fringes follow the curved hem.
function hangingKilim(x,y,z,w,h,main,subcol,cut=0){
 at(x,y,z,0,()=>{
  let P=(u,v,d=0)=>{
   let blendWave=(f,c)=>mix(sin(f*floor(u*12)/12+c),sin(f*ceil(u*12)/12+c),fract(u*12));
   let F=blendWave(3.5*PI,.196),G=blendWave(6.13*PI,.416);
   return [(u-.5)*w+.039*sin(PI*v*1.23),-v*(h+.051*F)-.016*sin(u*5.62),.053*F+.031*G+(cut?.096:.052)*v+d]
  };
  let strip=(a,b,l,r,k,f=0,m=BROCADE)=>{
   let N=max(1,ceil((r-l)*12));
   for(let i=0;i<N;i++){
    let u=mix(l,r,i/N),v=mix(l,r,(i+1)/N);
    quad(P(u,b,f),P(v,b,f),P(v,a,f),P(u,a,f),k,m,(v-u)*w,abs(a-b)*h,.919,1,u*w,a*h)
   }
  };
  let trim=0xffdc99;
  strip(0,1,0,1,main,0,BROCADE);
  for(let [a,b,t] of [[.019,.036,trim],[.046,.106,subcol],[.114,.127,trim],[.859,.874,trim],[.887,.954,subcol],[.966,.977,trim]])strip(a,b,0,1,t,.012);
  for(let t of [.04,.914])strip(.132,.858,t,t+.046,trim,.014);
  detail(2,()=>{
   let p=(u,v)=>P(u,v,.035);
   for(let j of [.31,.68]){
    for(let k=0;k<12;k++){
     let u=k/12,v=(k+1)/12;
     let A=(t,s)=>p(.5+(t-.5)*s,j-.158*(1-abs(t*2-1))*s/.73),B=(t,s)=>p(.5+(t-.5)*s,j+.158*(1-abs(t*2-1))*s/.73);
     for(let d of [1,.778,.484]){
      let a=d*.723,b=d===1?.558:d===.778?.347:.018;
      for(let f of [A,B])quad(f(u,a),f(v,a),f(v,b),f(u,b),d===.778?subcol:trim,BROCADE)
     }
    }
   }
   for(let i=0;i<max(16,w*17);i++){
    let a=P(i/ceil(max(16,w*17)),1,.009);
    rod(a,plus(a,[.015,-roll(.083,.143),.016]),.0087,trim,4,.004)
   }
  })
 })
}
function hangingLight(x,y,z,d=1,s=1,c=brass,lit=true){
 rod([x,y+.097,z],[x,y-d,z],.014,iron,5);
 at(x,y-d,z,0,()=>{
  lathe(0,0,0,[[-.462,.041],[-.351,.133],[-.266,.211],[-.186,.229],[.059,.229,0xfba649,FIRE],[.099,.234],[.131,.202],[.256,.07],[.301,.06]],8,c,GILT);
  around(0,-.208,0,.223,8,()=>box(0,0,0,.027,.281,.031,bronze,GILT));
  torus(0,.356,0,.076,.014,iron,10,GILT);
  if(lit)light(0,-.129,.071,4.452,[1.51,.638,.224])
 },s)
}
function lowSouk(){
 const [L,R]=heightsSouk,u=12.32;
 // Bridge from the salter's terrace to the tailor's.
 woodWalk(-4.762,.369,11.071,13.591,L,true);
 woodWalk(-4.336,-1.832,13.59,14.383,L);
 woodWalk(4.025,5.511,11.071,13.591,R,true);
 at(.367,0,-u,-PI*.5,()=>{
  laidFlight(0,0,3.661,L,R,2.498,13,0xb28455,OAK,null,0)
 });
 for(let k of [-1,1]){
  let z=-u+k*1.16,x=k>0?-4.461:-1.935;
  silkRail([x,L,z],[.298,L,z]);
  silkRail([.298,L,z],[4.07,R,z]);
  silkRail([4.07,R,z],[5.292,R,z]);
  // Two clear-span trusses, their braces sunk into the supporting posts.
  let q=z+k*.159;
  for(let s of [-1,1]){
   let X=s<0?-4.347:5.064,x1=s<0?-2.154:3.92,b=s<0?L:R;
   postWood(X,b,q,27.346-b,.193);
   if(!(k<0&&s<0))beam([X,b+.098,q],[x1,b+2.012,q],.163,oak,OAK);
   beam([X,19.099,q],[s*.777,21.283,q],.252,walnut,OAK);
   beam([X,16.801,q],[X-1.349*s,20.243,q],.181,0x9c5c32,OAK);
   box(X,18.083,q,.34,3.224,.32,walnut,OAK);
   box(X,19.029,q,.448,.353,.405,0x987055,OAK)
  }
  box(.331,21.205,q,9.826,.413,.271,walnut,OAK);
  box(.331,21.371,q,9.826,.067,.292,0xe0b667);
  if(k<0){
   box(.331,23.816,q,9.718,.328,.227,walnut,OAK);
   for(let X of [-1.73,.13,2.117])postWood(X,21.33,q,5.898,.179);
  }else{
   // Oriel front. Repeating cusps and shutters break the span.
   for(let j=0;j<5;j++){
    let X=-3.377+j*1.884;
    box(X,21.609,q,1.901,2.44,.258,j%2?0xbd5b40:0xfcd4a9,LIME);
    beam([X-.817,21.676,q+.149],[X+.836,23.955,q+.151],.129,walnut,OAK);
    if(j>0)box(X-.926,21.606,q,.141,5.739,.237,walnut,OAK);
    let c=0x91562f;
    box(X,24.017,q,1.899,.232,.39,c,OAK);
    box(X,26.592,q,1.901,.737,.28,0xfcd399,LIME);
    arch(X,24.982,q+.034,1.346,1.86,.182,.289,walnut,OAK,11,1.29);
    box(X,24.038,q,1.841,.813,.279,seaGreen,LIME);
    box(X,24.795,q,1.859,.19,.538,c,OAK);
    eachSide(k=>box(X+.689*k,24.04,q-.015,.136,2.772,.169,walnut,OAK))
   }
   solid(.26,21.61,q,9.39,4.937,.235);
   for(let i=0;i<3;i++){
    let X=-3.239+3.464*i;
    hangingKilim(X,24.887,q+.345,1.269+(i%2)*.378,i===1?3.41:2.935,[indigo,wine,seaGreen][i],[poppy,seaGreen,indigo][i],1);
    pot(X+1.134,24.823,q+.263,1.27);
   }
   box(.335,27.188,q,9.681,.239,.49,walnut,OAK)
  }
  for(let i=-6;i<=6;i++){
   let X=.336+.724*i;
   box(X,26.951,q+k*.29,.193,.309,1.211,walnut,OAK);
   box(X,21.11,q+k*.091,.158,.197,.516,walnut,OAK);
   if(i%3===0)hangingLight(X,21.149,q+k*.211,.769+.276*cos(i*2.781),1.146,brass,i===0)
  }
 }
 // Covered trading gallery and lowered coffered ceiling.
 at(.41,0,-u,0,()=>pitchedRoof(10.216,27.528,4.39,1.646,0xf4bf93,TILE,.63));
 for(let i=-6;i<=6;i++){
  let x=.381+i*.716;
  box(x,21.307,-u,.159,.206,3.11,oak,OAK);
  box(x,27.098,-u,.139,.254,3.943,walnut,OAK)
 }
 box(.35,21.42,-u,9.642,.112,2.611,0xbb7456,OAK);
 for(let i=0;i<4;i++){
  let X=-3.09+i*2.24;
  hangingLight(X,27.183,-u+.746,1.733-i*.391,1.097,brass,i%2===1);
 }
 for(let i=0;i<5;i++)hangingKilim(-3.339+i*1.452,26.947,-13.772,1.22,roll(1.242,2.709),marketShade[i],marketShade[(i+2)%6]);
 // Upholstered sill facing into the passage
 box(-2.033,L+.021,-11.479,3.981,.458,.48,oak,OAK);
 box(-2.033,L+.479,-11.479,4.009,.149,.496,seaGreen,BROCADE);
 solid(-2.033,L,-11.479,4,.582,.48);
 for(let i=0;i<4;i++)box(-3.477+i*.955,L+.643,-11.414,.681,.234,.467,marketShade[i],BROCADE);
 exhibit(-2.039,L+.958,-11.429,'The cutting room','Between appointments, the tailor sets the scraps out on this bench. Every child in the Hook can tell what the court will wear tomorrow.')
}
function braidedPassage(A,B,w=1.882,sag=.465){
 const v=sub(B,A),len=hypot(v[0],v[2]),a=atan2(-v[0],-v[2]);
 at(...A,a,()=>{
  let n=ceil(len/.298),h=t=>{let f=clamp((t-.075)/.657);return v[1]*f-sag*4*f*(1-f)};
  let plank=len/n;
  for(let i=0;i<n;i++){
   let H=h(i/n),T=h((i+1)/n),z=-plank*(i+.5),x=roll(-.048,.048);
   let p=(k,t,y)=>[x+k*w*.5,mix(H,T,t)+y,z+(.5-t)*plank];
   liftedPath(0,T,z,w,plank+.001,H-T).tread=OAK;
   let L=p(-1,.03,0),F=p(1,.03,0),R=p(1,.97,0),G=p(-1,.97,0);
   let c=tint(0xac7e4c,roll(.81,1.321));
   quad(L,F,R,G,c,OAK,w/2,plank/2,.95,1,0,hash(i,n));
   let P=p(-1,.03,-.115),Q=p(1,.03,-.115),S=p(1,.97,-.115),E=p(-1,.97,-.115);
   quad(P,Q,F,L,c,OAK);quad(S,E,G,R,c,OAK);
   quad(E,P,L,G,c,OAK);quad(Q,S,R,F,c,OAK);
   quad(Q,P,E,S,tint(c,.7),OAK);
   if(i%2===0)detail(2,()=>eachSide(s=>drum(s*w*.389,(H+T)*.5,z,.029,.021,6,iron)))
  }
  let count=ceil(len/1.4);
  eachSide(k=>{
   let x=k*(w*.5-.076);
   const P=(t,y)=>[x,h(t)+y,-len*t];
   for(let j=0;j<=count;j++){
    let t=j/count;
    postWood(x,h(t)-.214,-len*t,1.439,.107,0x744d34);
    detail(2,()=>{
     for(let l of [0,.399,.79,.931,.979,1.032])drum(x,h(t)+l,-len*t,.086,.041,7,almond);
    });
    if(!j)continue;
    let u=t-1/count;
    for(let q of [-.141,.392,.679,.995]){
     cord(P(u,q),P(t,q),q<0?.014:.076,q<0?.055:.027,q<0?0x825637:0xcf9e65,7);
    }
    let e=P((t+u)*.5,-.029);
    solid(...e,.121,1.23,len/count+.01);
    if(j%2===0&&j!==count){
     eachSide(d=>rod(P(t,-.292),[x-.196*k,h(t)+.564,-len*t+d*.024],.024,oak,5));
     hangingLight(x,h(t)-.154,-len*t,.481,.952,bronze,false);
    }
   }
  })
 })
}
function hillsideRoof(){
 const [L,R,A,B]=heightsSouk;
 // Long staircase, then the landing at the west end of the rope bridge.
 const x=-3.178,lo=14.377,hi=28.959;
 laidFlight(x,lo,hi,L,A,2.196,39,0xc48850,OAK,null,2);
 woodWalk(-5.531,-1.771,28.948,32.318,A);
 woodWalk(-1.771,-1.293,29.517,30.4,A);
 woodWalk(2.125,5.346,22.42,25.994,B);
 const crossing=[[-2.013,A+.021,-29.641],[3.401,B+.021,-24.39]];
 braidedPassage(...crossing,1.836,.463);
 silkRail([-4.207,L,-13.714],[-4.297,L,-lo]);
 silkRail([-1.96,L,-13.533],[-1.991,L,-lo]);
 silkRail([-4.352,A,-28.973],[-5.19,A,-28.973]);
 silkRail([-5.208,A,-32.199],[-4.262,A,-32.199]);
 silkRail([-2.098,A,-32.162],[-1.863,A,-32.162]);
 silkRail([-1.862,A,-32.162],[-1.371,A,-30.276]);
 silkRail([2.196,B,-22.514],[4.893,B,-22.514]);
 silkRail([2.196,B,-22.514],[2.196,B,-23.998]);
 silkRail([3.476,B,-25.876],[4.984,B,-25.876]);
 // Timber understructure, each long support planted in its own limestone shoe.
 
 for(let i=0;i<8;i++){
  let t=i/7,Y=mix(L,A,t),u=mix(lo,hi,t),X=-2.222;
  box(x,Y-.678,-u,2.731,.258,.246,walnut,OAK);
  if(i===1||i===2||i===5||i===7){
   let g=pavingLevel(X,u)-.139;
   let c=i>3?-3.21:-2.932;
   postWood(c,g,-u,Y-g-.368,.198,walnut);
   box(c,g-.23,-u,.45,.941,.413,saltRock,STONE);
   box(c,g+.651,-u,.506,.108,.48,saltLight,FLAGS);
   beam([c,g+1.857,-u],[-4.175,Y-.467,-u],.148,walnut,OAK);
   beam([c,g+2.621,-u],[-2.129,Y-.611,-u],.133,oak,OAK);
   at(-1.935,Y+.974,-u,PI*.5,()=>hangingKilim(0,0,0,1.277,2.147,marketShade[i%6],marketShade[(i+3)%6]));
  }
  if(i<7){
   let V=mix(lo,hi,t+1/7),H=mix(L,A,t+1/7);
   for(let k of [-1,1]){
    let a=x+.871*k;
    beam([a,Y-.534,-u],[a,H-.534,-V],.236,walnut,OAK);
    beam([a,Y-.326,-u],[a,H-.326,-V],.145,oak,OAK)
   }
  }
 }
 // Cross ties and diagonals carry the upper platforms into the masonry.
 for(let j of [0,1]){
  let s=j?1:-1,X=j?4.977:-5.27,U=j?24.21:30.641,Y=j?B:A;
  eachSide(k=>{
   let t=U+1.42*k;
   box(X-s*1.564,Y-.454,-t,3.39,.25,.329,walnut,OAK);
   beam([X,Y-2.823,-t],[X-2.721*s,Y-.332,-t],.24,walnut,OAK);
   beam([X,Y-1.728,-t],[X-1.478*s,Y-.344,-t],.147,oak,OAK);
   box(X-s*.078,Y-3.043,-t,.412,2.913,.253,walnut,OAK)
  })
 }
 let start=38.87,h=pavingLevel(x,start);
 laidFlight(x,start,32.32,h+.039,A,2.093,19,0xb1814a,OAK,null,2);
 eachSide(k=>{
  let X=x+k*.883;
  beam([X,h-.426,-start],[X,A-.409,-32.276],.231,walnut,OAK);
  for(let u of [33.217,35.979,37.668]){
   let g=pavingLevel(X,u)-.193,H=mix(A,h,(u-32.32)/(start-32.32));
   postWood(X,g,-u,max(.5,H-g),.164,walnut);
   if(u===37.668)hangingLight(X,H+2.21,-u,.538,.927,bronze,k>0);
   if(u===37.668)postWood(X,H,-u,2.272,.096,walnut)
  }
 });
 box(x,h+2.881,-37.668,2.161,.146,.174,oak,OAK);
}
function highSouk(){
 causeway(0,1,()=>{
  for(let [i,u,r] of [[26,12.32,1.168],[29,12.32,1.168],[28,30.93,1.029],[30,24.194,1.083]]){
   let o=homes[i],dx=o.fX-ox,dz=o.fZ-oz;
   let x=(u+dx*ss+dz*cc)*(i<29?1:-1);
   o.bridgeMouth={x,r};
  }
  lowSouk();hillsideRoof()
 })
}
