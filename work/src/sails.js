// A working sail loft by the Street of Steel. Other streets run through this
// junction, so keep the centre clear and hang most of the work above head height.
let jeyneSedge;
function clothWorkers(){
 fixed(48761,()=>{
  jeyneSedge=resident(-79.23,13,80.229,.878,'Sailmaker','Jeyne Sedge',[
   'If you’re here for an awning I can do you one by Tuesday. If you’re here to look at my nose, there’s a good view from across the street.',
   'How long did you have to hold that pose?',
   'Long enough to make a friend. Put out your hand on the scaffold and whistle. She’ll come if you’re still.',
   'The Open Palm'
  ],{template:319,key:637,age:4,woman:true,beard:false,gown:true,apron:true,rich:false,hat:0,braid:2,hair:0x918070,skin:0xcf966a,cloth:0x24655d,trim:0xd19948,shoes:0x573c2b,build:1.05,size:.949,pack:false},'sell')
 })
}
function sailorTalk(o,actions,leave){
 if(o===jeyneSedge){
  if(unlocks.thread){
   actions.unshift(['Your friend took the thread.',()=>{
    let again=unlocks.endKnot;
    unlocks.endKnot=true;
    record('An honest day’s work','Jeyne wanted me to know what the great copper sailmaker had earned for the sitting. Three silver stags and a cord of firewood, delivered to the wrong side of the river. She and the smith still disagree about the nose.','The Sailmaker');
    storyPanel('The Sailmaker',o.name,again?'She’s back. See the bronze spool over my shoulder? There’s a nest tucked down the middle. I’ve seen her carry off a whole spool of silk one little bite at a time.':'It was a trick of my husband’s. A dab of egg on the thread, and the young ones would thread a needle for you once in ten tries. He said if he lived long enough he’d teach them to do a running stitch.\n\nShe still comes by when I whistle. I can’t manage the high note anymore.',[
     ['What did they pay you for the sitting?',()=>{
      storyPanel('The Sailmaker',o.name,'Three silver stags and a cord of winter wood. They left it over the river, mind you. I spent two stags fetching it back.',[leave])
     }],leave
    ])
   }])
  }
  actions.unshift(['Did they get the nose right?',()=>{
   storyPanel('The Sailmaker',o.name,'Look up the left nostril. There’s a little hollow just inside the rim. Pate left his thumb in the clay and Olyvar charged me for a beauty spot.',[['Mark the scaffold on my map',()=>markFromStory('The Open Palm')],leave])
  }])
 }else if(o.id===164||o.id===165){
  actions.unshift([o.id===164?'Who sat for the casting?':'How did you get the thread up there?',()=>{
   let prose=o.id===164?'Jeyne Sedge. Look for the grey braid by the spool. Her first request was for two sound knees. I had to promise her before she’d sit for the face.':unlocks.thread?'You got to see the trick? Jeyne taught me and I still have to whistle till my mouth aches.':'We made the eye wide enough for a grown bird. Jeyne said it would save us a climb. Go and ask her what happened next.';
   storyPanel('The casting yard',o.name,prose,[['Find Jeyne',()=>markFromStory('The Sailmaker')],leave])
  }])
 }
}
function dripKnot(x,y,z,w,c){
 at(x,y,z,0,()=>{
  drum(0,0,0,.093,w,11,c,TWILL);
  for(let k of [0,w]){
   drum(0,k-.016,0,.144,.033,12,0x88542f,OAK);
   drum(0,k-.028,0,.037,.051,9,brass,GILT)
  }
  for(let k=1;k<=9;k++)loop(0,w*k/10,0,.096,.012,tint(c,.94+.112*sin(k)),10)
 })
}
function seamBench(){
 // Long pillar of turned oak supporting a reel of 18-strand wire.
 let walnut=0x704523;
 at(-80.27,13,78.14,.06,()=>{
  for(let s of [-1,1]){
   box(s*.328,.0,0,.284,.264,2.119,walnut,OAK);
   box(0,0,s*.896,1.921,.23,.291,walnut,OAK);
   for(let q of [-1,1])rod([q*.824,.211,s*.893],[0,1.692,s*.873],.144,0x764321,6,.124,OAK,3);
   box(.0,1.223,s*.895,.788,.24,.17,0x4c3525,OAK);
   rod([0,1.461,.799*s],[0,1.461,1.037*s],.248,0x413930,12,.164,GILT,3)
  }
  solid(0,-.176,0,1.819,2.226,2.064);
  let disk=(v,d,r,c,m)=>rod([0,1.46,v],[0,1.46,v+d],r,c,32,r,m,3);
  disk(-1.362,2.621,.161,0x583923,OAK);
  for(let v of [-.846,.74]){
   disk(v,.106,.924,0x964926,OAK);
   for(let w of [v-.01,v+.096]){
    disk(w,.019,.697,0x2a4d4a,CUPRIC);
    torus(0,1.46,w+.009,.739,.048,vermil,32,GILT);
    for(let j=0;j<12;j++){
     let a=j*TAU/12;
     ball(.818*sin(a),1.46+.818*cos(a),w,.044,.048,.044,shellGold,5,3,GILT)
    }
   }
  }
  disk(-.74,1.482,.582,0xb96521,GILT);
  for(let i=0;i<19;i++)torus(0,1.46,-.694+.076*i,.573+.024*sin(1.49*i),.063,i%3?shellGold:0xa57032,24,GILT);
  rod([0,1.46,-1.17],[.412,1.783,-1.172],.064,0x4a3327,6,.055,GILT);rod([.412,1.783,-1.172],[.412,1.783,-1.482],.069,0x62412a,8,.059,OAK,3);
  // A real nest sits on a board over the wheel, jammed between crossed braces.
  box(-.28,2.896,-.41,1.221,.127,1.191,walnut,OAK);
  for(let k=0;k<2;k++)rod([-.881,.123,-.911+k*1.174],[-.87,3.303,-.911+k*1.174],.081,walnut,6,.077,OAK);
  for(let i=0;i<9;i++){let e=i/8;loop(-.28+.036*sin(21*i),3.027+e*.244,-.416,.173+e*.226,.043,i%2?0x6c3d25:0x9e7040,12)}
  for(let i=0;i<19;i++){
   let t=i*.424,x=-.28+.35*sin(t),z=-.416+.35*cos(t);
   rod([x,3.212,z],[x+.19*cos(t),3.33,z-.19*sin(t)],.029,0xa98145,5,.01)
  }
  for(let i=0;i<3;i++)ball(-.28+.128*sin(i*2.1),3.229,-.416+.11*cos(i*2.1),.084,.109,.091,0x9dd9cc,7,5)
 });
 sweepLine([copperPoint(-5.386,4.739,6.359),[-76.19,17.332,79.253],[-77.139,16.087,78.682],[-78.437,15.47,78.593],[-79.776,14.859,78.39]],37,7,.055,.051,0xffc757,GILT);
 // Polished staves, a measuring sail, cloth bolts and the leaded chalk line.
 at(-80.877,13.031,86.421,PI/2,()=>{
  table(0,0,0,3.71,1.126,.861,true,true);
  carpet(.132,.892,.018,1.747,.994,0xf4d6a1,LINEN);
  let w=[0x3b6d66,0xe6ac53,0xa84732,0x392836];
  for(let j=0;j<3;j++)dripKnot(-1.441+j*.321,.885,.21-.17*j,.338+j*.021,w[j]);
  for(let i=0;i<5;i++){
   let z=i*.206-.441;
   rod([.933,.983,z],[1.73,.983,z],.112,w[(i+1)%4],11,.109,LINEN,3);
   rod([1.713,.983,z],[1.813,.983,z],.038,walnut,8,.039,OAK,3)
  }
  rod([-.683,.918,.331],[.763,.918,-.362],.026,walnut,5,.023);
  for(let j=0;j<19;j++)box(-.673+j*.075,.913,.35-.036*j,.013,.009,j%3?.057:.113,0x452231);
  lamp(1.861,.858,.379,.834,true);
  // Upright steel edging in the damaged piece of copper skin awaiting repair.
  for(let i=0;i<5;i++)rod([-1.612+.108*i,.062,.49],[-1.667+.122*i,.063,.964],.054,vermil,8,.039,CUPRIC,3)
 });
 at(-80.657,13,89.374,.16,()=>{
  crate(.051,.012,0,1.171,true);barrel(-.812,.029,.31,1.072,true);
  for(let i=0;i<4;i++)dripKnot(-.221+i*.178,1.17,.151+.17*sin(i*4),.204,0x559979);
  pot(-1.492,.023,.476,.944,true)
 })
}
function softCanopy(A,B,C,D,col,hem,dip=1.42,n=11){
 // Sail cut on the bias. The sheets hang in strips with real catenary seams.
 function sheet(u,t){
  let left=plus(A,times(sub(D,A),t)),right=plus(B,times(sub(C,B),t)),p=plus(left,times(sub(right,left),u));
  p[1]-=dip*(.653*sin(u*PI)+.283*sin(t*PI)+.171*sin(PI*t)*sin(u*PI))+.064*sin(u*PI*17+4*t)*sin(t*PI);
  p[2]+=.253*sin(PI*t)*sin(PI*u-.34);
  return p
 }
 for(let i=0;i<n;i++){
  let c=(i===1||i===n-2)?hem:i%2?tint(col,1.132):col;
  patchGrid(3,16,(u,t)=>[sheet((i+u)/n,t),c,LINEN,u,t*5]);
  let span=sheet(i/n,.5);
  if(i%2===0||i===1){
   for(let j=0;j<9;j++)rod(sheet(i/n,j/9),sheet(i/n,(j+1)/9),.019,0x452d23,5)
  }
  let p=sheet((i+.54)/n,0);
  let end=[p[0],p[1]-.441-.162*cos(i*2.13),p[2]+.033];
  tri(sheet(i/n,0),sheet((i+1)/n,0),end,tint(c,.964),LINEN);
  if(i%2===1)ball(...end,.055,.076,.055,shellGold,5,3,GILT)
 }
 for(let j of [0,1])for(let k=0;k<16;k++)rod(sheet(k/16,j),sheet((k+1)/16,j),.046,0x64482f,5)
}
function loftSheets(){
 // Compress the walk along the workshop, then leave the casting clear.
 let wood=0x72472c,green=0x2e5c50,amber=0xc19446;
 for(let z of [76.52,88.941]){
  let x=-79.82;
  wall(x,12.86,z,.239,6.832,.276,wood,OAK);
  lathe(x,12.978,z,[[0,.299],[.273,.291],[.365,.218],[1.48,.197],[1.534,.224],[1.679,.174]],8,green,OAK);
  loop(x,14.444,z,.235,.035,shellGold,9,GILT);
  for(let h of [16.54,17.42,18.66]){
   box(x,h,z,.356,.154,.369,green,OAK);
   box(x,h-.052,z,.38,.077,.39,vermil,GILT)
  }
  for(let j=0;j<2;j++){
   let a=16.524+j*1.416;
   rod([x,a-.88,z],[-81.971,a,z],.089,wood,5,.087,OAK);
   box(-80.901,a,z,2.734,.161,.169,wood,OAK)
  }
  frustum(x,19.538,z,.264,.68,.013,7,vermil,GILT);
  rod([x,18.386,z],[x+.771,18.287,z],.077,green,6,.061,OAK);
  rod([x+.727,18.287,z],[x+.727,17.382,z],.026,iron,5);
  lamp(x+.727,16.972,z,1.13,true)
 }
 box(-79.82,17.361,82.729,.239,.272,12.843,wood,OAK);
 softCanopy([-79.921,17.42,89.039],[-79.921,17.42,76.509],[-82.386,18.663,76.509],[-82.386,18.663,89.03],0x286159,0xd5a557,.351,23);
 softCanopy([-80.01,18.317,88.996],[-67.76,19.617,94.913],[-67.787,21.1,91.007],[-79.96,18.368,86.056],0x93432f,0xedbd6e,1.291,17);
 softCanopy([-79.77,18.223,76.49],[-79.88,18.448,78.268],[-71.143,21.921,78.043],[-70.17,22.27,74.193],0x357563,0xf2ce87,1.812,15);
 // Crane jibs and a pair of brass rollers for lifting new panels.
 for(let z of [76.59,88.971]){
  let X=-81.73,Z=z;
  rod([X,16.16,Z],[X,21.57,Z],.156,wood,6,.124,OAK);
  rod([X,18.653,Z],[X+3.472,21.363,Z],.115,wood,6,.116,OAK);
  rod([X,21.276,Z],[X+3.691,21.387,Z],.131,wood,6,.142,OAK,3);
  for(let x of [X,X+3.581]){
   torus(x,21.331,Z,.234,.096,vermil,14,GILT);
   rod([x,21.331,Z-.207],[x,21.331,Z+.201],.093,iron,7,.111,0,3)
  }
  rod([X+3.611,21.337,Z],[X+3.611,17.451,Z],.033,0xc5a163,5);
  torus(X+3.611,17.276,Z,.243,.06,0x665845,10,GILT);
  rod([X,21.623,Z],[X+3.46,21.623,Z],.031,0xb18752,5)
 }
}
function highInlay(){
 // The maker's knots are traced in stone on the level part of the yard.
 let A=[-75.775,13.019,83.727];
 at(...A,.081,()=>{
  let n=48;
  const p=(r,u,y=.0)=>[r*sin(TAU*u),y,r*cos(TAU*u)];
  for(let i=0;i<n;i++){
   let t=i/n,v=(i+1)/n,w=(i+.5)/n;
   for(let [inner,edge,c] of [[3.011,3.364,0x5b6960],[3.392,3.462,0x582e22],[2.251,2.748,0xe8c796],[1.952,2.18,0x614535],[1.84,1.927,0xe2c089],[.827,1.725,0xa96942],[.666,.776,0x405147]]){
    quad(p(inner,t),p(edge,t),p(edge,v),p(inner,v),tint(c,roll(.856,1.121)),FLAGS)
   }
   tri(p(2.724,t,.007),p(2.724,v,.007),p(2.326,w,.007),i%2?0x8d3829:0x225549,FLAGS);
   tri(p(.875,t,.007),p(.875,v,.007),p(i%3?1.301:1.651,w,.007),0xe5c7a1,FLAGS);
   if(i%2===0)tri(p(3.367,t,.007),p(3.367,t+1.964/n,.007),p(3.073,v,.007),0xcfb989,FLAGS)
  }
  for(let i=0;i<12;i++){
   let t=i/12;
   tri([0,.004,0],p(.627,t,.004),p(.627,(i+1)/12,.004),i%2?0x9d4134:0x26594e,FLAGS)
  }
 });
 // Inlaid stitch that leads to the lowest plank of the scaffold.
 let g=(u)=>[-76.229+9.597*u-1.162*sin(u*PI),96.891-9.699*(1-u)**1.87+.491*sin(PI*u)];
 for(let i=0;i<56;i++){
  let a=g(i/56),b=g((i+.716)/56);
  let c=i%5?0xe4c699:0x3f715a;
  let w=.069,dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz);
  let s=(p,h)=>{let x=p[0]+dz*w*h/l,z=p[1]-dx*w*h/l;return [x,land(x,z)+.044,z]};
  quad(s(a,1),s(b,1),s(b,-1),s(a,-1),c,FLAGS)
 }
}
function clothYard(){
 tile(-80,83);seamBench();loftSheets();highInlay()
}
