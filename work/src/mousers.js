const mouserNames=['Pepper','Buttons','Nutmeg','Fishhook','Supper','Sardine','Septon','Cricket','Soot','Ghostlight','Mouse','Bess','Kettle','Pounce','Tuppence','Dumpling'];
let pawTrail=[],petting=null;
function settleCats(){
 for(let [j,c] of mousers.entries()){
  Object.assign(c,{name:mouserNames[j],origin:[c.x,c.y,c.z],id:j,phase:c.f,gait:0,wish:time+hash(j,957)*8.1,trip:0,perch:[c.x,c.z]})
 }
}
function companion(){return typeof unlocks.friend==='number'?mousers[unlocks.friend]:null}
function callingLoc(){
 const p=player;
 if(p.flight||sailing||mount||activeSeat||!p.ground)return null;
 for(let d of [1.54,1.14,1.869,2.03,1.017]){
  for(let b of [.193,-.433,.684,-.78,1.42,-1.41,2.19,-2.231,PI]){
   const x=p.x+sin(p.yaw+b)*d,z=p.z-cos(p.yaw+b)*d,y=floorAt(x,z,p.y);
   if(obstructed(x,y,z,.227)||abs(y-p.y)>.412||!catPath(p.x,p.y,p.z,x,z))continue;
   return [x,y,z]
  }
 }
}
function catPath(x,y,z,X,Z){
 const n=ceil(hypot(x-X,z-Z)/.258);
 for(let j=1;j<=n;j++){
  let u=mix(x,X,j/n),v=mix(z,Z,j/n),b=floorAt(u,v,y);
  if(abs(y-b)>.541||b<.15&&b!==lairDepth||obstructed(u,b,v,.142))return false;
  y=b
 }
 return true
}
function fetchCat(quiet=false){
 const p=player,c=companion();
 if(!c){if(!quiet)notify('A small whistle','Look for a cat by the fish stalls.');return}
 let point=callingLoc();
 if(!point){if(!quiet)notify('No room here','Call '+c.name+' again on foot.');return}
 [c.x,c.y,c.z]=point;c.a=atan2(p.x-c.x,p.z-c.z);c.gait=0;c.gone=false;pawTrail=[];
 if(!quiet){notify(c.name,'A familiar face.');mew(c)}
}
function strayCat(c){
 c.perch=[c.x,c.z];c.wish=time+1.189;c.trip=0;c.gone=false;
}
function walkCats(dt){
 let p=player,pet=companion();
 if(pet){
  let d2=dd(p.x,p.z,pet.x,pet.z);
  const waiting=p.flight||sailing||mount||activeSeat;
  if(waiting||d2>17**2||abs(p.y-pet.y)>2.37){pet.gone=true;pawTrail=[]}
  if(pet.gone&&!waiting&&p.ground)fetchCat(true);
  if(!pet.gone&&!waiting){
   const end=pawTrail.at(-1);
   if(p.ground&&(!end||dd(p.x,p.z,end.x,end.z)>.247**2))pawTrail.push({x:p.x,y:p.y,z:p.z});
   if(pawTrail.length>71)pawTrail.shift()
  }
 }
 for(let c of mousers){
  if(c===petting||c.gone||dd(c.x,c.z,cam.x,cam.z)>44**2)continue;
  let f=0,theta=c.a;
  if(c===pet){
   while(pawTrail.length>1){
    let h=pawTrail[0];
    if(dd(c.x,c.z,h.x,h.z)>.274**2)break;
    pawTrail.shift()
   }
   let target=pawTrail[0],d=hypot(c.x-p.x,c.z-p.z);
   if(target&&(d>1.226||pawTrail.length>6||abs(c.y-p.y)>.374)){
    let a=atan2(target.x-c.x,target.z-c.z);
    theta=a;
    if(abs(angular(a-c.a))<1.344)f=clamp((d-.72)*2.8,1.44,8.74)
   }else{
    theta=atan2(p.x-c.x,p.z-c.z);
    if(d<.598)f=-.944
   }
  }else{
   if(time>c.wish){
    c.trip++;
    const a=TAU*hash(c.id+32,c.trip),r=.67+hash(c.trip+19,c.id)*2.77;
    c.wish=time+2.86+hash(c.id,c.trip+56)*6.732;
    let X=c.perch[0]+sin(a)*r,Z=c.perch[1]+cos(a)*r;
    if(catPath(c.x,c.y,c.z,X,Z))c.arrive=[X,Z]
   }
   if(c.arrive){
    const [x,z]=c.arrive;
    if(dd(x,z,c.x,c.z)<.054)c.arrive=null;
    else{theta=atan2(x-c.x,z-c.z);if(abs(angular(c.a-theta))<.537)f=.672+sin(c.f)*.172}
   }
  }
  c.a+=angular(theta-c.a)*min(1,dt*(c===pet?12.6:6.78));
  let dist=dt*f;
  let X=c.x+sin(c.a)*dist,Z=c.z+cos(c.a)*dist;
  if(abs(dist)>.0001&&catPath(c.x,c.y,c.z,X,Z)){
   c.x=X;c.z=Z;c.y=floorAt(X,Z,c.y);c.phase+=dist*9.026
  }else if(abs(f)>.004){
   c.arrive=null;
   if(c===pet&&pawTrail.length>4)pawTrail.shift();f=0
  }
  c.gait=mix(c.gait,clamp(abs(f)*1.35),min(1,dt*9))
 }
}
function mew(c){
 if(!ac||!prefs.audio)return;
 if(clipSound('cat'+(c.id%4),.354,{out:ear?.field,pt:[c.x,c.y+.35,c.z],range:11,rate:.93+.14*hash(c.id,565)}))return;
 let t=ac.currentTime,hz=495+103*sin(c.f);
 tone(hz*.78,t,.143,.056,'triangle',hz*1.121,.061);
 tone(hz*1.124,t+.116,.372,.048,'triangle',hz*.732,.077);
 tone(hz*2.248,t+.116,.369,.021,'sine',hz*1.526,.073)
}
function catGreeting(c){
 setMode('story');petting=c;
 const snap={...cam};dialogueEye=snap;
 $('#story').dataset.scene='speech';
 let a=atan2(player.x-c.x,player.z-c.z);
 c.a=a;c.gait=0;
 let d=clamp(hypot(player.x-c.x,player.z-c.z),.851,1.427);
 while(d>.586&&!catPath(c.x,c.y,c.z,c.x+sin(a)*d,c.z+cos(a)*d))d-=.12;
 const side=innerWidth>820&&innerWidth/innerHeight>1.17,fov=39.6,q=Math.tan(fov*DEG*.5);
 let yaw=-a+(side?Math.atan(.384*innerWidth/innerHeight*q):0);
 Object.assign(cam,{x:c.x+sin(a)*d,z:c.z+cos(a)*d,y:c.y+.616,yaw,pitch:-atan2(.324,d)-(side?0:.17),fov});
 let n=mousersCourted(),was=n.includes(c.id);
 if(!was){n.push(c.id);record(c.name,catLines[c.id],roomName(c.x,c.y,c.z))}
 mew(c);
 const leave=()=>{petting=null;resumeGame()};
 const choices=[['Scratch behind the ears',()=>{
  c.purrAt=time;
  if(ac&&prefs.audio){
   let t=ac.currentTime;
   for(let j=0;j<16;j++)tone(69+sin(j*.55)*4,t+j*.092,.167,.071,'triangle',59,.043)
   burst(t,351,1.46,.07)
  }
  storyPanel('City cats   ·   '+n.length+' / '+mousers.length,c.name,'The purring starts in the middle of a yawn.',[['Stand up',leave],['Stay a little longer',()=>{endDialogueView();catGreeting(c)}]])
 }]];
 if(c!==companion())choices.push(['Ask '+c.name+' to follow',()=>{
  let prev=companion();if(prev)strayCat(prev);
  unlocks.friend=c.id;c.gone=false;pawTrail=[];leave();notify(c.name+' pads along behind you','Y   ·   Call your cat on foot')
 }]);
 else choices.push(['Stay here',()=>{strayCat(c);unlocks.friend=null;pawTrail=[];leave();notify(c.name+' settles down.') }]);
 choices.push(['Leave',leave]);
 storyPanel('City cats   ·   '+n.length+' / '+mousers.length,c.name,catLines[c.id],choices)
}
function mousersCourted(){return unlocks.cats??=[]}
const catLines=[
 'A deposit of fish scales along one ear. A look of complete innocence.',
 'The little brass bell on a piece of string is missing its clapper. Someone has done the birds a very bad turn.',
 'The left paw keeps reaching for the tassel at your belt.',
 'Both eyes blink, very slowly. One whisker curls all the way back on itself.',
 'The cook has written a single word on the collar. “THIEF.”',
 'Every time a dockhand comes by with a basket the tail goes up like a mast.',
 'A smear of candle wax has set hard between the toes.',
 'One little chirp and both front paws come to rest on your boot.',
 'All four paws leave perfectly black footprints on the stone.',
 'The sailors tell a story about a light between the arches at night. These two bright eyes might account for it.',
 'A terrible name to call out in a room full of nervous ladies.',
 'A braid of scarlet silk has been tied twice around the neck.',
 'The nose goes straight into your pocket. That’s where you kept your breakfast.',
 'A dark, patient stare. You seem to be the only person here without a fish.',
 'The watch pay the cook two coppers a week to put a little milk outside the gate.',
 'A round belly, warm ears, one thread of blue silk between the teeth.'
];
function catLeaf(entry){
 const pet=companion(),f=mousersCourted();
 entry('City cats',f.length+' / '+mousers.length+' met. '+(pet?pet.name+' follows you on foot. Call with Y.':'Look down at a cat and press E. Try the fish market or the royal kitchens.'),pet?'Call '+pet.name:'Find the fish market',pet?()=>{resumeGame();fetchCat()}:()=>markFromStory('Fishmonger’s Square'))
}
function drawCat(o){
 footContact(o.x,o.y+.022,o.z,o.a,.237,.462,.371);
 let {x,y,z,c,a,f,phase,gait}=o,b=sin(time*2.8+f);
 let turn=clamp(angular(atan2(cam.x-x,cam.z-z)-a),-.89,.89);
 let purr=o.purrAt?smooth(2.2,0,time-o.purrAt):0;
 let M=pose(null,x,y+.018*gait*abs(cos(phase)),z,a,-.036*gait+.039*sin(time*3.81+f)*purr,0);
 for(let i=0;i<9;i++)M[i]*=1.185;
 // Shoulder blades and haunches move in opposing pairs, with separate lower forelegs.
 instance(animal('cat'+c,()=>{
  ball(0,.243,-.037,.113,.126,.236,c,12,7);
  ball(0,.257,-.172,.116,.138,.143,tint(c,.97),10,7);
  ball(0,.277,.147,.105,.123,.096,c,9,6);
  ball(0,.241,.158,.077,.114,.076,cream,8,5);
  for(let i=-2;i<=2;i++){
   let r=.109-.0037*abs(i),k=.228+i*.042;
   for(let s of [-1,1])rod([0,.369,i*.056-.012],[r*s,.303,k-.265],.025,tint(c,.608),5,.01)
  }
  frustum(0,.332,.164,.098,.039,.092,12,o.id%3===2?wine:0x255043);
  ball(0,.319,.252,.023,.023,.021,brass,7,5,GILT)
 }),M);
 for(let s of [-1,1])for(let k of [-1,1]){
  let r=phase+(s*k>0?0:PI),swing=.596*gait*sin(r),lift=gait*max(0,cos(r));
  let joint=pose(M,s*.067,.23,k*.158,0,swing-.167*k,.052*s);
  instance(animal('pawhigh'+c,()=>{
   ball(0,-.017,.003,.055,.105,.065,c,7,5);
   rod([0,-.022,0],[0,-.117,0],.043,c,7,.034)
  }),joint);
  instance(animal('pawlow'+c,()=>{
   rod([0,0,0],[0,-.101,.014],.034,c,7,.026);
   ball(0,-.098,.037,.041,.029,.062,cream,7,4)
  }),pose(joint,0,-.109,0,0,.169*k-.64*swing+.749*lift*k))
 }
 let H=pose(M,0,.416+b*.005+.019*purr,.177,turn*.61,-.107-.21*Number(petting===o)+.053*b+.039*gait*sin(phase),-.1*turn+.11*purr);
 instance(animal('kitty'+c,()=>{
  ball(0,-.009,0,.118,.104,.101,c,12,8);
  for(let s of [-1,1]){
   rod([s*.066,.032,-.013],[s*.111,.147,-.034],.06,c,7,.009,0,3);
   tri([s*.053,.055,.039],[s*.106,.134,-.016],[s*.101,.041,.041],0xbd8073);
   ball(s*.017,-.044,.092,.034,.026,.025,cream,8,6);
   ball(s*.067,-.037,.058,.047,.04,.033,tint(c,1.156),8,5);
   for(let j=0;j<4;j++)rod([.029*s,-.044,.117],[.169*s,-.071+j*.021,.09],.0013,cream,4);
   for(let j=0;j<2;j++)rod([s*(j*.031+.014),.051,.079],[s*(j*.036+.023),.09,.008],.005,tint(c,.52),4,.013)
  }
  ball(0,-.07,.085,.043,.021,.023,cream,7,4);
  ball(0,-.031,.117,.017,.012,.011,0x8c4b49,7,4);
  rod([0,-.037,.113],[0,-.06,.113],.002,0x4b211e,4)
 }),H);
 for(let k of [-1,1]){
  const lid=clamp(.956-purr*.817-.88*smooth(.13,.0,abs(fract(.291*time+o.f)-.551)),.14,1);
  let iris=pose(H,.044*k,.001,.084,.26*k);
  for(let j=3;j<6;j++)iris[j]*=lid;
  instance(animal('catseye',()=>{
   ball(0,0,-.003,.026,.023,.012,0x392e20,9,6);
   ball(0,0,.002,.022,.019,.012,0xd1be43,9,6);
   ball(0,.002,.009,.007,.017,.008,ink,7,5);
   ball(.006,.008,.0165,.0047,.005,.003,ivory,7,4)
  }),iris)
 }
 let T=pose(M,0,.264,-.25,.53*b,-.62*gait,.37*b);
 for(let i=0;i<6;i++){
  let a=.189*i;
  instance(animal('cat tail'+c+'.'+i,()=>rod([0,0,0],[0,.082,0],.032-.007*a,i%2===0?tint(c,.83):c,7,.03-.008*a,0,3)),T);
  T=pose(T,0,.078,0,.24,-.44*a,.132*sin(time*2.13+a+f))
 }
}
