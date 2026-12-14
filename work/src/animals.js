// The harbour is a flyway. Birds bank into each turn, and the ground flock lifts together.
const gulls=[],flock=[],mousers=[],steeds=[],ferries=[],animalCache=new Map();
function animal(key,make){
 if(!animalCache.has(key))animalCache.set(key,model(make));
 return animalCache.get(key)
}
function birdBody(kind,landed){
 let gull=kind===0,raven=kind===2,c=gull?0xeeeade:raven?0x271f29:0x696479,w=gull?0xaba9a4:raven?0x352f39:0x52546b;
 ball(0,0,0,.081,.084,.178,c,7,4);
 rod([0,0,-.108],[0,.031,-.281],.062,w,6,.025);
 rod([0,.009,.088],[0,landed?.14:.058,.156],.071,c,6,.053);
 ball(0,landed?.14:.068,.163,.062,.061,.076,gull?ivory:raven?0x191821:0x3e5052,7,4);
 rod([0,landed?.139:.061,.201],[0,landed?.121:.051,.311],.029,raven?0x3e3740:0xc98929,5,.006);
 eachSide(s=>{
  ball(s*.051,landed?.156:.079,.181,.012,.012,.012,raven?brass:ink,5,3);
  tri([0,.02,-.134],[s*.105,.042,-.293],[0,.055,-.277],w);
  if(landed){
   ball(.047*s,.005,-.049,.064,.074,.152,w,6,4);
   rod([.038*s,0,-.034],[.037*s,-.12,.013],.012,0x8d4631,4);
   rod([.037*s,-.12,.013],[.037*s,-.125,.084],.013,0x8d4631,4)
  }
 })
}
function wingParts(s,kind,tip){
 let c=kind===0?0xdad7c9:kind===2?0x24212e:0x62657b,t=kind===0?0x4d494a:0x282438;
 if(tip){
  let q=[0,.024,.053],p=[0,0,-.124],v=[s*.361,-.021,-.146];
  tri(q,p,v,c);tri(q,[s*.278,-.011,-.044],v,t);
  for(let i=0;i<5;i++){
   let w=.37-.029*i;
   tri([s*(w-.14),.005,-.04-i*.021],[s*w,-.028,-.139-i*.021],[s*(w-.069),-.006,-.133-i*.021],t)
  }
 }else{
  quad([0,0,-.119],[s*.333,.002,-.124],[s*.335,.024,.057],[0,.028,.118],c);
  quad([0,.028,.118],[s*.335,.024,.057],[s*.339,.038,-.032],[0,.048,-.041],tint(c,1.07))
 }
}
function flying(o,a,s,t,flap,bank=0,tilt=0){
 const k=o.kind,base=pose(null,o.x,o.y,o.z,a,tilt,bank);
 for(let i=0;i<9;i++)base[i]*=s;
 instance(animal('bird'+k,()=>birdBody(k,false)),base);
 for(let i of [-1,1]){
  const fold=.14+flap*(.32+.79*sin(t));
  const W=pose(base,i*.04,.019,0,0,0,i*fold);
  instance(animal('wing'+k+'_'+i,()=>wingParts(i,k,false)),W);
  instance(animal('tip'+k+'_'+i,()=>wingParts(i,k,true)),pose(W,.333*i,0,0,0,0,-i*(.23+flap*(.36+.39*sin(t+1.08)))))
 }
}
function perchFlock(x,z,r,n,k=1){
 for(let j=0;j<n;j++){
  let a=roll(0,TAU),l=roll(.16,r),X=x+sin(a)*l,Z=z+cos(a)*l,y=floorAt(X,Z);
  if(obstructed(X,y,Z,.26)||y<1||flock.some(o=>dd(o.x,o.z,X,Z)<.12))continue;
  flock.push({x:X,y:y+.103,z:Z,home:[X,y+.103,Z],a,kind:k,f:roll(0,6),jump:0,cool:0})
 }
}
function makeHorse(x,z,a,coat,blanket,y=floorAt(x,z),race=0){
 let o={x,y,z,a,c:coat,b:blanket,f:roll(0,6),race};
 o.name=saddleNames[steeds.length];
 if(!race)o.hit=solid(x,y,z,.76,1.46,2.03,a);
 steeds.push(o)
}
function equine(o){
 const {c,b}=o,w=tint(c,.49),g=0x493127;
 let body=model(()=>{
  ball(0,1.29,0,.405,.428,.84,c,11,7);
  for(let k of [-1,1])ball(0,1.305,k*.582,.392,.434,.458,c,10,6);
  ball(0,1.63,0,.427,.132,.514,b,9,5);
  eachSide(s=>{
   let x=.391*s;
   quad([x,1.13,-.44],[x,1.13,.443],[x*.66,1.702,.402],[x*.67,1.7,-.414],b,BROCADE);
   rod([x,1.139,-.454],[x,1.139,.451],.029,brass,6);
   rod([x*1.075,.95,.08],[x*.825,1.702,.134],.039,g,5);
   box(x*1.086,.91,.094,.072,.06,.222,bronze,GILT)
  });
  ball(0,1.751,.063,.336,.082,.358,0x68412c,9,5);
  for(let s of [-1,1])ball(0,1.79,s*.298,.293,.12,.08,g,9,4)
 });
 let neck=model(()=>{
  rod([0,-.08,0],[0,.79,.413],.305,c,10,.164);
  for(let j=0;j<11;j++){
   let t=j/11;
   ball(-.053,t*.89,-.223+.506*t,.105,.188,.097,tint(w,1+.097*sin(j)),10,6);
   for(let i=-2;i<=2;i++){
    const x=i*.033-.056,u=[x,.89*t,-.30+.506*t+.018*abs(i)],v=[x-.028-.018*cos(j),t*.89-.149,-.397+.506*t+.023*abs(i)];
    rod(u,v,.037,tint(w,.74+hash(i,j)*.44),5,.013)
   }
  }
  ball(0,.804,.508,.166,.215,.232,c,10,6);
  rod([0,.828,.572],[0,.529,.921],.156,c,9,.104);
  ball(0,.516,.919,.118,.114,.121,w,9,5);
  rod([0,.638,.822],[0,.603,.865],.123,g,10,.127);
  rod([0,.815,.572],[0,.794,.604],.188,g,10,.177);
  eachSide(s=>{
   rod([s*.095,.947,.463],[s*.111,1.066,.468],.039,w,8,.059);
   rod([s*.111,1.066,.468],[s*.134,1.153,.496],.059,c,8,.018);
   ball(s*.114,1.056,.443,.039,.073,.023,tint(c,.77),8,5);
   rod([s*.153,.885,.487],[s*.098,.768,.246],.019,g,6,.022);
   ball(s*.117,.826,.348,.031,.03,.029,brass,7,5);
   ball(s*.144,.858,.636,.029,.035,.046,ink,6,4);
   ball(s*.16,.868,.654,.012,.014,.015,ivory,5,3);
   ball(s*.067,.515,1.009,.021,.028,.02,ink,6,4);
   rod([s*.17,.906,.531],[s*.128,.618,.856],.017,g,5);
   cord([s*.128,.618,.856],[s*.312,.161,-.223],.34,.013,g,6)
  })
 });
 let upper=model(()=>{ball(0,-.138,0,.166,.331,.184,c,9,5);rod([0,-.173,0],[0,-.573,0],.137,c,8,.079);ball(0,-.566,0,.089,.092,.094,c,7,4)});
 let lower=model(()=>{rod([0,0,0],[0,-.464,0],.076,w,7,.055);frustum(0,-.45,.004,.074,.102,.065,8,0xe9d8b2);frustum(0,-.554,.026,.103,.104,.067,9,0x332720)});
 let tail=model(()=>{rod([0,0,0],[0,-.307,-.192],.104,w,8,.114);rod([0,-.23,-.171],[0,-1.008,-.39],.116,w,8,.069)});
 for(let m of [body,neck,upper,lower,tail])softenRig(m);
 return {body,neck,upper,lower,tail}
}
function drawSteed(o){
 let {body,neck,upper,lower,tail}=o.rig||(o.rig=equine(o));
 let step=o.rider?o.phase:o.race?time*8.6+o.f:0,cycle=time*1.78+o.f,gait=o.rider?o.gait:o.race?1:0;
 let R=pose(null,o.x,o.y+(.081*abs(cos(step))-.05)*gait,o.z,o.a,o.rider?o.slope:0);
 footContact(o.x,o.y+.068,o.z,o.a,.914,1.538,.256);
 if(o.rider)drawTack(R);else if(o.race)displayJockey(o,R,step);
 instance(body,R);instance(neck,pose(R,0,1.399,.596,.08*sin(cycle*.54),o.rider?.103+.073*gait*sin(step*2):o.race?.18+.096*sin(step):.07+pow(.5+.5*sin(cycle*.43),4)*.91,.033*sin(cycle)));
 instance(tail,pose(R,0,1.573,-.83,.32*sin(cycle*1.92),.08+gait*.38,.18*sin(cycle)));
 for(let x of [-1,1])for(let z of [-1,1]){
  let a=step+(x*z>0?PI:0),lift=max(0,-cos(a));
  let hip=pose(R,.217*x,1.117,.609*z,0,mix(-.088*z,.58*sin(a)+.202*lift,gait),.018*x);
  let shank=pose(hip,0,-.564,0,0,mix(.14*z,-.81*lift*z,gait));
  instance(upper,hip);instance(lower,shank);
  let point=pose(shank,0,-.529,.017);
  footContact(point[9],o.y+.032,point[11],o.a,.226,.275,.426*(1.-smooth(.054,.27,point[10]-o.y)))
 }
}
function createAnimals(){
 fixed(25707,()=>{
  for(let [x,z,y,r,n,kind=0] of [[-15,222,20,43,23],[74,243,33,61,21],[210,179,68,75,14],[-122,241,18,36,17],[-148,-37,76,56,13,1],[33,-130,53,32,12,2],[209,74,103,47,11,2],[-30,44,39,91,27,1]]){
   for(let i=0;i<n;i++)gulls.push({u:x+roll(-7,7),v:z+roll(-8,8),h:y+roll(-2,11),r:roll(.42,1.08)*r,s:roll(.82,1.22),f:roll(0,TAU),speed:roll(4.7,7.86),kind})
  }
  for(let [x,z,r,n,k] of [[-17,165,2.4,9],[-9,157,2,8],[-16,178,1.8,7],[-24,211,4.1,13,0],[18,208,3.6,7,0],[-93,211,3.5,11,0],[-14,222,1.37,5,0],[-13,4,3,18],[-2,-4,2,6],[82,-42,1.4,5],[-165,-2,3.5,18],[29,-109,3,9,2],[132,94,2,7],[173,88,1.9,8],[203,61,1,5,2],[105,94,2,6],[-130,120,2,7],[141,-112,2,7]])perchFlock(x,z,r,n,k);
  for(let [x,z] of [[-17.94,165],[-10.86,154.24],[-15.93,145],[79.81,-45.7],[-70,-76],[209,126.9],[195,67.2],[-12.2,202.61],[-164,-13],[-4,7],[-84,87],[37,-115],[143,-119],[-20,4],[-219,202],[-32,208],[98,92],[138,96],[-137,117]]){
   let y=floorAt(x,z);if(obstructed(x,y,z,.26))continue;
   mousers.push({x,y,z,a:roll(-1,1),c:pick([0xcd793c,0x392e2c,0x65554b,0x79706b,0xe7d0ab]),f:roll(0,TAU)})
  }
  settleCats();
  makeHorse(-230,199,1.27,0x9e5a33,wine);makeHorse(-193,206.16,-1.27,0xa99b85,0x256568);
  makeHorse(-212,199.7,1.57,0x763f2d,wine,1.67,1);makeHorse(-212,204.4,-1.57,0xe2d3b6,0x25495a,1.67,-1);
  for(let [x,z,a] of [[-128,202,1.5],[58,201,-1.46],[-169,-146,.31],[-175,-146,.08],[-222,66,-1.68],[99,85,2.32],[-129,111,1.35],[124,102,-1.06]]){
   let y=floorAt(x,z);
   if(!obstructed(x,y,z,1.4)&&!homes.some(o=>dd(o.fX,o.fZ,x,z)<9))makeHorse(x,z,a,pick([0x995533,0x562f20,0xa77c5c,0xcbbbaa]),pick(canvasDyes))
  }
  for(let j=0;j<5;j++){
   let c=pick(canvasDyes),s=j===3?.72:roll(.28,.51);
   ferries.push({x:0,y:0,z:268+(j%3)*7,f:TAU*j/5,s,hull:model(()=>hull(0,0,0,0,s,c,j%2+1))})
  }
 })
}
function tickAnimals(dt){
 walkCats(dt);
 for(let o of flock){
  o.cool-=dt;
  if(o.jump>0){
   o.jump-=dt;
   let t=1-clamp(o.jump/o.len),a=t*TAU,h=sin(t*PI),D=h*(o.kind===0?4:2.56);
   o.x=o.home[0]+sin(o.a+a*.5)*D;o.z=o.home[2]+cos(o.a+a*.5)*D;
   o.y=o.home[1]+h*(3.23+o.f*.41)+.25*sin(3*a);
   if(o.jump<=0){[o.x,o.y,o.z]=o.home;o.cool=2.45}
  }else if(o.cool<0&&(dd(o.x,o.z,player.x,player.z)<(1.72+o.f*.21)**2&&abs(o.y-player.y)<1.73||mousers.some(k=>!k.gone&&dd(k.x,k.z,o.x,o.z)<1.11&&abs(k.y-o.y)<.64))){
   o.a=atan2(o.x-player.x,o.z-player.z);o.len=o.jump=3.72+o.f*.3
  }
 }
 for(let o of steeds)if(o.race)exercise(o);
}
function drawAnimals(){
 for(let o of gulls){
  let a=o.f+time*o.speed/o.r;
  o.x=o.u+sin(a)*o.r;o.z=o.v+cos(a)*o.r*.76;o.y=o.h+sin(a*3+o.f)*2.01;
  if(dd(o.x,o.z,cam.x,cam.z)>204**2||!characterVisible(o,1.2))continue;
  flying(o,atan2(cos(a),-sin(a)*.76),o.s*(o.kind===1?.66:1.17),time*10+o.f*9,smooth(-.4,.67,sin(o.f*3+time*.956)),-.39+.22*sin(o.f+time*1.3),.11*sin(a*3))
 }
 for(let o of flock){
  if(dd(o.x,o.z,cam.x,cam.z)>34**2||!characterVisible(o))continue;
  let S=o.kind===0?1.14:.79;
  if(o.jump>0)flying(o,o.a+TAU*(1-o.jump/o.len),S,time*21+o.f,.93,-.25,-.31*cos(PI*(1-o.jump/o.len)));
  else{
   let M=pose(null,o.x,o.y,o.z,o.a+.27*sin(time*2.76+o.f),.03+.62*max(0,sin(time*4.31+o.f))**5);
   for(let i=0;i<9;i++)M[i]*=S;
   footContact(o.x,o.y+.028,o.z,o.a,.199*S,.304*S,.342);
   instance(animal('perch'+o.kind,()=>birdBody(o.kind,true)),M)
  }
 }
 for(let o of mousers)if(!o.gone&&dd(o.x,o.z,cam.x,cam.z)<23**2&&characterVisible(o))drawCat(o);
 for(let o of steeds)if(o.rider||dd(o.x,o.z,cam.x,cam.z)<74**2&&characterVisible(o,2.25))drawSteed(o);
 for(let o of ferries){
  let a=time*.0141+o.f;o.x=-17+185*sin(a);o.z=272+7*cos(a);
  if(dd(o.x,o.z,cam.x,cam.z)<330**2&&characterVisible(o,16))instance(o.hull,pose(null,o.x,.05+.096*sin(time*2.7+a),o.z,atan2(-185*cos(a),10*sin(a)),.029*sin(time*1.5+o.f),.053*cos(time*1.4+o.f)))
 }
}
