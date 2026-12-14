// A dead rorqual of impossible length. Perched between hammerbeams over the open court.
// Skeleton and supporting armature are separate, so a lost part can be replaced in brass.
const WHALE_BONE=52,BRINE_GLASS=51,saltIvory=0xf2dbab,burntMarrow=0xac7554,newGold=0xf3bb62;
const whaleAxis=[
 [185.344,83.04,95.74,.109],[188.35,83.86,94.48,.287],[193.574,85.184,91.401,.538],
 [198.12,85.214,90.687,.761],[203.42,84.844,91.48,.967],[209.221,84.951,92,1.034],
 [214,84.993,92,1.049],[218.2,84.722,92,.822],[220.756,84.402,92,.81]
];
function axisAt(x){let [y,z,r]=shapeAt(whaleAxis,x);return [x,y,z,r]}
function boneShape(pts,r=.143,d=r,s=12,n=8,c=saltIvory,axis=up,old=false){
 const gold=c===newGold;
 sweepLine(pts,s,n,r,d,(u,t)=>{
  const wave=.52+.479*cos(TAU*u+.4);
  let end=clamp(abs(t-.5)*2.84-.42);
  return gold?c:blend(c,burntMarrow,(old?.3:.085)*end+.046+wave*.079+.096*(end**3))
 },gold?GILT:WHALE_BONE,axis,.698)
}
function splint(a,b,r,c=saltIvory,steps=8,w=1,h=1){
 const f=t=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
 boneShape([[...f(.007),.066],[...f(.064),1.076],[...f(.182),1.123],[...f(.419),.824],[...f(.706),.743],[...f(.892),1.154],[...f(.97),.837],[...f(.997),.072]],r*w,r*h,steps,7,c,[1,0,0],true)
}
function whaleSpine(){
 let n=64,measures=[.0];
 for(let i=0;i<n;i++){
  let len=i<20?.17+.54*i/21:i<42?.755-.084*cos((i-31)*PI/11):i<57?.795-.443*(i-42)/15:.226;
  measures.push(measures[i]+len)
 }
 let k=35.334/measures[n];
 const loc=u=>axisAt(185.355+u*k);
 for(let i=0;i<n;i++){
  let m=measures[i],a=loc(m),b=loc(measures[i+1]),C=loc(.5*(m+measures[i+1]));
  let x=C[0],y=C[1],z=C[2],r=C[3],broad=clamp((i-11)*.133);
  let shade=i===12||i===42?newGold:blend(0xffecc2,0xdeb27e,.33*hash(9,i));
  tile(x,z,1);
  let slices=[[.006,.492],[.021,1.09],[.114,1.155],[.194,.93],[.424,.891],[.71,.941],[.857,1.114],[.924,1],[.94,.567],[.942,.002]];
  let forms=slices.map(([t,w])=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t),w]);
  boneShape(forms,.518*r,.495*r,10,10,shade,up,true);
  // Dense disks, narrow at the neck. The canal passes under each neural spine.
  if(i>5&&i!==60)detail(2,()=>rod(a,b,.393*r,0x986743,8,.4*r,WHALE_BONE));
  if(i>10){
   const back=x-(i<36?.181:.372)*r,s=i<56?1:.6;
   let length=r*min(1.734,1.034+(i-9)*.026)*s;
   for(let t of [-1,1]){
    let p=(dx,dy,dz,w)=>[x+dx*r,y+dy*r,z+dz*r*t,w];
    boneShape([p(.154,.309,.283,1.19),p(.132,.453,.373,1),p(.071,.713,.337,.816),p(.033,.812,.07,1.07),p(-.11,.63,0,.041)],.227*r,.116*r,7,6,shade,[0,0,1]);
    if(i<56){
     let out=(.981+.535*broad)*sin(PI*(i-8)/54)**.56;
     boneShape([p(.167,-.091,.186,.928),p(.125,.005,.48,1.329),p(-.023,.086,.824,.976),p(-.12,.13,out,.947),p(-.169,.165,out+.12,1.093),p(-.291,.116,out+.202,.038)],.186*r,.129*r,8,6,shade)
    }
   }
   boneShape([[x,y+.671*r,z,.81],[x+.025,y+.891*r,z,1.231],[back+.052,y+.821*r+length*.38,z,.83],[back,y+.619*r+length*.63,z,1],[back-.051,y+.62*r+length*.72,z,.527],[back-.057,y+.625*r+length*.754,z,.051]],.193*r,.137*r,8,7,shade,[0,0,1]);
   if(i<28&&i>9){
    for(let t of [-1,1])detail(2,()=>boneShape([[x,y-.322*r,z+.294*r*t,.933],[x-.099,y-.644*r,z+t*.168*r,.812],[x-.221,y-.991*r,z,.865],[x-.387,y-1.338*r,z,.047]],.112*r,.097*r,6,5,shade,[1,0,0]))
   }
  }
 }
 for(let i=0;i<whaleAxis.length-1;i++){
  let p=whaleAxis[i],q=whaleAxis[i+1];rod(p,q,.041,bronze,7)
 }
 // A tail left unfinished by the bone setters. The shipwrights marked the lost outline in copper.
 tile(186,95,1);
 const a=axisAt(187.66);
 for(let k of [-1,1]){
  let f=(x,y,z)=>[a[0]+x+.32*z*k,a[1]+y,a[2]+z*k-.377*x];
  let curve=[f(.701,.02,.0),f(.111,.3,1.422),f(-.176,.31,3.422),f(-.867,.39,4.71),f(-2.011,.603,5.946),f(-3.666,.751,6.67),f(-3.412,.596,4.8),f(-3.112,.16,2.11),f(-2.56,-.28,.627),f(-2.06,-.406,0)];
  sweepLine(curve,37,7,.074,.097,newGold,GILT);
  for(let i=0;i<7;i++){
   let z=.417+i*.738,h=z*.116;
   let w=[f(-2.44-z*.135,h-.568+.079*z,z),f(-1.443-.239*z,h-.239,z+.512),f(.576-(z/4.4)**2*1.772,h+.025,z+.388)];
   sweepLine(w,8,6,.046,.033,brass,GILT)
  }
 }
}
function whaleRibs(){
 // A gap between two sets of ribs frames the narrow transverse stair.
 const ribs=[204.106,204.956,205.821,206.61,207.382,208.156,212.829,213.523,214.251,214.959,215.656,216.287,216.897,217.409,217.94];
 for(let s of [-1,1]){
  for(let i=0;i<ribs.length;i++){
   let x=ribs[i],t=i/14,[X,Y,Z,r]=axisAt(x);
   tile(x,Z+s*3.26,1);
   const lateral=2.615+2.16*sin(PI*powUnit(t,.73)),drop=4.14+3.922*sin(PI*powUnit(t,.73))+.404*t;
   const dx= -1.08+1.46*t-(i===5?.074:0);
   let g=(q,h,d,w=1,l=1)=>{
    let y=Y-h*drop,guard=smooth(77.66,78.409,y)*(1-smooth(80.923,82.04,y));
    let side=max(d*lateral,(2.247+abs(92-Z))*guard);
    return [X+dx*q,y,Z+s*side,w,l]
   };
   let c=i===8&&s<0?newGold:saltIvory;
   let points=[
    g(.04,-.034,.053,.253),g(.04,-.029,.147,1.575,.911),g(.127,-.011,.312,1.314),
    g(.352,.043,.556,.913),g(.524,.127,.746,.903),g(.726,.271,.914,1.031),
    g(.878,.436,.989,.941),g(.998,.612,1.004,.898),g(1.013,.756,.943,.84),
    g(1,.851,.836,.844),g(.965,.925,.679,.934),g(.921,.977,.483,1.112),g(.902,.999,.369,.631),g(.899,1.003,.359,.056)
   ];
   let w=.128+.041*sqrt(t);
   boneShape(points,w,w*1.31,26,9,c,[1,0,0],i<2);
   // The first three ribs carry pairs of hoops, used for the hoist.
   if(i===3||i===9||i===11||i===14)detail(2,()=>{
    let p=points[6],dir=unit(sub(points[7],points[5]));
    rod(plus(p,times(dir,-.071)),plus(p,times(dir,.071)),w*1.513,bronze,11,w*1.503,GILT);
    for(let b of [-1,1])rod(plus(p,times(dir,b*.091)),plus(p,times(dir,b*.063)),w*1.584,newGold,12,w*1.552,GILT)
   })
  }
 }
 function powUnit(t,s){return Math.pow(t,s)}
 for(let u of [-1,1]){
  const p=(x,y,z,w)=>[x,y,92+z*u,w];
  boneShape([p(212.84,77.09,1.394,.034),p(213.82,76.967,1.491,.224),p(215.286,77.163,1.387,.728),p(216.344,77.651,1.306,.758),p(217.341,77.851,1.107,1.041),p(218.184,77.916,.729,1.359),p(218.52,77.988,.018,.029)],.291,.17,21,9,saltIvory,[0,1,0]);
  // Suspended, vestigial pelvis under the last lumbar vertebrae.
  boneShape([p(198.672,82.341,2.492,.05),p(198.85,82.16,2.484,.77),p(199.82,81.988,2.274,.41),p(200.73,81.678,2.3,.861),p(200.988,81.753,2.432,.096)],.147,.165,12,7,saltIvory);
  rod(p(199.67,82.022,2.291),p(199.814,85.111,.002),.0172,bronze,5)
 }
}
function whaleJaw(){
 // Upper jaw and palate. Hollow, split in the middle and flared into an open orbital shelf.
 const mantle=[
 //    x     height  half breadth   centre rise    cross height
  [219.913,84.418,1.138,.372,.446],
  [220.34,84.387,1.568,.72,.785],
  [221.21,84.134,2.412,.982,.814],
  [222.1,83.872,2.744,.773,.671],
  [223.39,83.723,2.621,.572,.504],
  [224.639,83.513,2.354,.51,.328],
  [226.78,83.268,2.073,.412,.231],
  [228.981,82.966,1.632,.3,.174],
  [230.937,82.672,1.024,.204,.136],
  [232.313,82.346,.381,.071,.13],
  [232.591,82.239,.094,.051,.064]
 ];
 tile(226,92,1);
 for(let s of [-1,1]){
  const p=(x,y,z,r=1,h=1)=>[x,y,92+s*z,r,h];
  const hemisphere=(x,v)=>{
   let [y,w,u,h]=shapeAt(mantle,x);
   let t=.5-.5*cos(TAU*v);
   const vertical=sin(TAU*v),cavity=clamp(1-abs(222.88-x)/2.01);
   let z=mix(.095+.661*cavity,w,t);
   let H=y+(1-t)*u+vertical*h-.3*t*t-(.572*cavity*t);
   H+=.033*sin(z*9.1)*sin(t*PI)+.12*sin(4.22*t)*clamp((x-220)/3.1);
   return [x,H,92+z*s]
  };
  patchGrid(26,46,(u,v)=>{
   let x=mix(219.913,232.591,v),pt=hemisphere(x,u);
   return [pt,blend(0xffedbf,0xb98658,.135+.121*cos(16.35*v+7.383*u)),WHALE_BONE,3*u,7*v,.863]
  },true,s<0);
  boneShape([p(219.718,84,.018,.98),p(220.417,85.367,.085,.656),p(221.552,85.974,.197,.336),p(222.661,85.83,.322,.317),p(223.311,85.168,.515,.296),p(224.301,84.406,.236,.183),p(230.337,83.063,.084,.18),p(232.676,82.309,.027,.017)],.868,.756,37,14,0xf5daa9,[0,1,0]);
  boneShape([p(219.869,84.318,.209,.151),p(220.001,84.69,1.12,1.12),p(220.543,84.03,2.114,.983),p(221.17,83.696,3.426,.766),p(221.71,83.06,3.993,.417),p(222.17,82.556,4.057,.396),p(222.765,82.249,3.929,.179),p(223.09,82.271,3.723,.064)],.669,.738,26,11,0xffe9b7,[1,0,0]);
  // Orbit framed by the supraorbital process and zygomatic bar.
  boneShape([p(221.763,82.431,1.857,.541),p(222.366,82.49,2.952,1.253),p(222.815,82.61,3.829,1.03),
   p(223.09,83.207,3.976,.827),p(222.782,83.741,3.881,.586),p(221.89,83.862,3.614,.827),p(220.461,83.839,2.861,.903)],.216,.242,23,9,saltIvory,[.4,0,1]);
  boneShape([p(219.983,84.04,1.332,.29),p(219.699,83.646,2.421,1.118),p(220.138,82.684,2.954,1.203),p(221.123,82.074,3.321,.914),p(222.236,82.315,3.371,.364),p(222.556,82.916,3.331,.124)],.472,.583,18,11,0xeaca9c,[1,0,0]);
  // Occipital ridge and lower tympanic cavity.
  boneShape([p(219.667,84.01,.49,.48),p(220.912,82.758,.783,.899),p(221.514,82.278,1.62,1.411),p(222.718,82.394,2.199,.6),p(224.055,83.003,1.231,.035)],.542,.526,19,10,0xd4b78e);
  ball(221.54,82.116,92+s*2.102,.537,.509,.479,0xe5c092,13,8,WHALE_BONE);
  let jaw=[
   p(220.166,82.767,2.891,.046),p(220.198,82.54,3.22,1.361),p(220.613,81.813,3.503,1.352),p(221.094,81.417,3.55,1.296),p(222.315,80.753,3.682,1.164),
   p(224.624,80.219,3.623,1.067),p(226.531,79.996,3.423,.949),p(228.225,79.937,2.927,.848),p(230.127,79.823,2.201,.721),
   p(231.813,79.69,1.249,.728),p(232.611,79.633,.489,.947),p(232.823,79.789,.118,.801),p(232.931,79.844,.082,.051)
  ];
  boneShape(jaw,.347,.49,47,13,0xf7dfb0,up,true);
  let mandible=jaw.slice(1,-2).map(p=>[p[0],p[1]-.162,p[2]+s*p[3]*.29,p[3]*.62]);
  detail(2,()=>{
   // Golden rivets over repairs to the lower jaw. Baleen hangs in separate, tapering plates.
   for(let i=0;i<3;i++){
    let z=222.614+i*.297;
    let a=p(z,80.591-i*.062,3.704),b=p(z+.095,80.567-i*.062,3.704);
    rod(a,b,.521,brass,12,.56,GILT)
   }
   for(let i=0;i<8;i++){
    let a=mandible[i];ball(a[0],a[1],a[2],.067,.058,.058,burntMarrow,6,4,WHALE_BONE)
   }
   for(let i=0;i<84;i++){
    let x=223.752+i*.094;
    let [y,w,h]=shapeAt(mantle,x);
    let z=w*.953,L=(.481+.646*sin((i+2)*.036))*(.8+.32*hash(19,i));
    if(i>18&&i<31&&s===1)continue;
    let c=i%9===0?0xd6b16f:0x816147;
    const edge=(x,u,m)=>p(x-.081*u*u,y-.379-L*u,z-.247*u-m*(1-.896*u),1);
    quad(edge(x,0,0),edge(x+.058,0,.236),edge(x+.045,1,.236),edge(x+.012,1,0),c,OAK,.32,1.117,.869);
    if(i%3===2)rod(edge(x,0,0),edge(x,1,0),.0167,0x9f6c37,4,.005)
   }
  });
  let tip=jaw[9];
  rod(tip,p(tip[0]+.121,88.736,1.358),.018,0xb98a54,6,.018,GILT);
  let t=[tip[0],tip[1]-.334,tip[2]];
  at(...t,PI*.241*s,()=>torus(0,.331,0,.349,.053,newGold,14,GILT));
  // The zygomatic opening is dark from one end, translucent from the other.
  ball(222.111,83.058,92+s*3.263,.62,.531,.11,0x233f4b,16,9,BRINE_GLASS);
  rod(p(222.173,82.302,3.83),p(222.251,86.996,3.821),.032,bronze,5)
 }
 boneShape([[220.881,83.513,92,.715],[223.885,82.96,92,.815],[226.07,82.922,92,.324],[231.181,82.31,92,.083],[232.706,82.088,92,.068]],.738,.818,23,10,0xe5c28e);
 // Hyoid above the passage under the skull. Fine wires carry it from the maxilla.
 for(let s of [-1,1]){
  let p=(x,y,z,w=1)=>[x,y,92+s*z,w];
  boneShape([p(225.275,81.528,0,.911),p(224.61,81.384,.692,1.013),p(223.3,81.452,1.376,.749),p(221.893,81.912,1.914,.912),p(221.753,82.21,1.931,.056)],.213,.199,17,8,0xdcb98e);
  rod(p(224.71,81.442,.584),p(224.671,83.429,.574),.012,bronze)
 }
}
function leviathanFlipper(s){
 tile(216,92+s*5.6,1);
 const p=(x,y,z,w=1)=>[x,y,92+z*s,w];
 // The scapula is cupped. Its radiating ridges start at the shoulder socket.
 const fragment=(u,v,t=1)=>{
  let angle=mix(-1.144,.797,u),edge=3.58+.271*sin(6.3*u)+.841*u;
  let len=v*edge,d=.146*(1-v)+.027;
  let x=217.914+sin(angle)*len;
  let y=80.744+cos(angle)*len;
  let z=4.294-.336*(y-80.74)+.081*sin(3.14*v)-.154*cos(angle*1.4)+d*t;
  return [x,y,92+z*s]
 };
 for(let k of [-1,1])patchGrid(18,9,(u,v)=>[fragment(u,v,k),blend(0xc89968,0xfde6bd,.49+.416*v),WHALE_BONE,u,v,.76+.201*v],false,k===s);
 for(let i=0;i<19;i++){
  let x=i/18;if(i===18)break;
  quad(fragment(x,1,1),fragment(x,1,-1),fragment(x+1/18,1,-1),fragment(x+1/18,1,1),saltIvory,WHALE_BONE)
 }
 for(let q of [0,.149,.715,1])boneShape([0,.197,.484,.77,.99].map(v=>[...fragment(q,v,1),.42+1.19*(1-v)]),q===.715?.234:.134,.087,10,7);
 for(let q of [0,1])boneShape([p(218,80.919,4.108,.971),p(218.994,81.254+q*.329,4.401,.578),p(219.414,81.181+q*.326,4.405,.374),p(219.836,80.769+q*.531,4.592,.068)],.274,.19,9,7);
 const root=p(217.921,80.984,4.285).slice(0,3),elbow=p(217.389,79.041,5.734).slice(0,3);
 splint(root,elbow,.492,saltIvory,17,1.121,1.044);
 // Four rays splay beyond the wrist. Their separate phalanges disappear into the Great Hall.
 for(let j of [-1,1]){
  let a=plus(elbow,[j*.413,.071,0]),b=p(216.21+j*.321,77.15+j*.034,6.357).slice(0,3);
  splint(a,b,.301,j===1&&s===-1?newGold:saltIvory,14,1.071,.82);
  for(let k of [0,1]){
   let pp=plus(b,[j*.071,-.137-k*.294,.058*s*k]);
   ball(...pp,.316,.241,.223,k?0xeacc99:0xd6ad7d,9,5,WHALE_BONE,.094)
  }
 }
 for(let j=0;j<4;j++){
  let q=j-1.5,n=[4,6,7,5][j];
  const phalanx=t=>[215.838+q*.39-t*(1.847-q*.462)-.378*t*t,76.631-.149*abs(q)-(3.951-abs(q)*.841)*t+.335*t*t,92+s*(6.38+.574*t-.186*t*t+q*t*.336)];
  let a=phalanx(.001);
  rod(a,phalanx(1),.019,bronze,5);
  for(let i=0;i<n;i++){
   let b=phalanx((i+1)/n);
   splint(a,b,.178-.089*i/n,j===0&&i===2?newGold:0xefd4a5,11,1,.772);a=b
  }
 }
}
function leviathan(){
 whaleSpine();whaleRibs();whaleJaw();
 eachSide(leviathanFlipper);
 // The apparatus is suspended from the actual hammerbeams. Carved sheaves and iron chain ties.
 for(let X of [189.8,197.68,205.96,214.04,222.32,230.2]){
  tile(X,92,1);
  let [x,y,z,r]=axisAt(min(220.4,X));
  for(let s of [-1,1]){
   let u=92+s*2.318;
   at(X,87.57,u,0,()=>{
    box(0,.002,0,.446,.593,.213,bronze);
    rod([0,-.033,-.397],[0,-.033,.397],.208,oak,9,.21,OAK);
    for(let k of [-1,1])torus(0,-.191,k*.244,.298,.055,newGold,14,GILT)
   });
   let stop=[X,X>220?X<226?84.552:82.385:y-.142,X>220?92+s*1.334:z+s*.32];
   rod([X-.163,87.487,u],stop,.033,0x765032,6,.033,OAK);
   let reverse=plus(stop,[.344,.02,.05*s]);
   rod([X+.163,87.487,u],reverse,.035,0xaf8260,6,.036,OAK);
   rod(stop,reverse,.098,bronze,6);
  }
 }
 for(let z of [87.48,96.52]){
  for(let x of [190,202,214,226]){
   light(x,80.99,z,8.73,x<204?[ .286,.807,1.134]:[1.224,.837,.39],false)
  }
 }
 for(let s of [-1,1])light(210+s*17.6,83.4,92,9,[.88,1.445,1.721],false);
 tile(210,92)
}
