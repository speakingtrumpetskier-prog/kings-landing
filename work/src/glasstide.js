// The Glass Tide. A crank-driven optical cabinet made for the knee-high seats at court.
// The pin drum, sheaves and moving keys share one world-space axle.
const SEA_PIN=54,GLASS_SPRAT=53,organX=200.951,organZ=100.499;
let glassStart=-150,glassSong=0,shoalMesh=null,songCue=-3;
function tideCabinet(){
 tile(organX,organZ,1);
 at(organX,flyRoof,organZ,0,()=>{
  // Curved inlay leads away from the stair door.
  const point=(r,a,y=.022)=>[r*cos(a),y,r*sin(a)];
  let line=(r,d,c,m,a=0,b=PI)=>{
   for(let i=0;i<54;i++){
    let u=mix(a,b,i/54),v=mix(a,b,(i+1)/54);
    quad(point(r,u),point(r,v),point(r+d,v),point(r+d,u),c,m)
   }
  };
  for(let k of [-1,1]){
   for(let z of [-.32,.32])at(.986*k,0,z,0,()=>{
    lathe(0,0,0,[[0,.081],[.038,.141],[.076,.131],[.127,.097],[.321,.066],[.483,.129],[.534,.173],[.563,.166]],9,0xb0764d,OAK);
    drum(0,.067,0,.147,.042,10,brass,GILT);
    ball(0,.253,0,.116,.074,.102,brass,8,4,GILT)
   });
   at(.983*k,0,0,PI/2,()=>arch(0,.041,0,.543,.44,.063,.08,tealPatina,FLAGS,11,.176));
   at(.521*k,.478,0,0,()=>fanShell(0,0,.168,.393))
  }
  line(1.922,.04,brass,GILT,.09,PI-.09);line(2.049,.08,inlayBlue,FLAGS,.045,PI-.045);
  line(2.197,.025,brass,GILT,.044,PI-.044);line(2.959,.054,brass,GILT,.174,PI-.174);
  for(let j=1;j<24;j++){
   let a=PI*j/24;
   let outer=j%3===0?2.871:2.499;
   tri(point(2.218,a-.043),point(outer,a),point(2.218,a+.043),j%3===0?brass:inlayBlue,j%3===0?GILT:FLAGS);
   if(j%3===0)tri(point(2.251,a-.032,.028),point(2.74,a,.028),point(2.251,a+.032,.028),inlayBlue,FLAGS)
  }
  // Marquetry fascia on worn pearwood. Twenty-one control levers.
  box(0,.516,0,2.444,.284,1.012,0x944b36,OAK);
  solid(0,-.06,0,2.463,1.336,1.02);
  for(let y of [.516,.761])box(0,y,0,2.507,.044,1.061,brass,GILT);
  box(0,.581,.506,2.393,.148,.017,inlayBlue,0);
  for(let i=0;i<24;i++){
   let x=-1.139+i*.099;
   let pt=(a,b)=>[x+a*.05,.653+b*.06,.519];
   tri(pt(-1,0),pt(0,.89),pt(1,0),brass,GILT);
   tri(pt(-1,0),pt(0,-.89),pt(1,0),i%5?cream:tealPatina,0)
  }
  for(let i=-10;i<=10;i++){
   let x=i*.091;
   box(x,.808,.419,.082,.027,.479,0xf5d6ad,0);
   rod([x,.814,.633],[x,.791,.633],.028,brass,7,.035,GILT);
   if(![1,4].includes((i+10)%7))box(x+.046,.836,.333,.051,.034,.312,0x391e18,OAK);
   // Two banks of pipes, weathered on the outsides.
   let h=.495+.84*Math.pow(abs(i)*.1,1.68)+.042*abs(i%3);
   lathe(x,.801,-.32,[[0,.036],[.051,.052],[.121,.045],[.174,.027],[.219,.033],[h-.091,.038],[h-.044,.05],[h-.019,.051],[h,.041]],8,i%7?0xc49554:0x82b7ab,GILT);
   drum(x,.798+h,-.32,.032,.007,8,0x281910);
   box(x,.801+h-.259,-.281,.047,.016,.011,ink)
  }
  for(let k of [-1,1]){
   box(k*1.022,.819,-.014,.094,.491,.382,0x793626,OAK);
   at(k*1.019,1.264,0,PI/2,()=>torus(0,0,0,.234,.044,brass,22,GILT));
   for(let i=0;i<3;i++){
    let a=i*1.79+.32;
    rod([1.133*k,1.261,0],[1.133*k,1.261+.224*cos(a),.224*sin(a)],.033,brass,6,.029,GILT)
   }
  }
  rod([-1.347,1.262,0],[1.343,1.262,0],.044,brass,12,.044,SEA_PIN,3);
  rod([-1.014,1.262,0],[1.014,1.262,0],.283,0x83542d,36,.283,SEA_PIN,3);
  for(let i=-10;i<=10;i++){
   const x=i*.091;
   rod([x-.042,1.262,0],[x+.042,1.262,0],.286,0x408380,22,.286,SEA_PIN);
   for(let j=0;j<(i%4?4:7);j++){
    let a=TAU*(j/7+hash(i,j)*.116);
    const pt=r=>[x,1.262+r*sin(a),r*cos(a)];
    rod(pt(.274),pt(.326),.022,newGold,6,.025,SEA_PIN,1)
   }
   rod([x,.851,.347],[x,1.103,.244],.021,brass,6,.018,GILT);
   ball(x,1.087,.263,.029,.043,.04,cream,6,4)
  }
  for(let i of [-1,1]){
   let x=i*1.232;
   at(x,1.262,0,PI/2,()=>{
    torus(0,0,0,.213,.03,brass,21,SEA_PIN);
    for(let j=0;j<16;j++){
     let u=j*PI/8,f=r=>[r*sin(u),r*cos(u),0];
     rod(f(j%4?.221:0),f(.263),.019,brass,5,.02,SEA_PIN,1)
    }
   });
   if(i===1){
    rod([1.319,1.262,0],[1.319,1.407,.291],.039,bronze,7,.031,SEA_PIN);
    rod([1.318,1.407,.291],[1.577,1.407,.291],.044,0xeea36b,12,.06,SEA_PIN,3);
    ball(1.553,1.407,.291,.067,.068,.067,brass,9,5,SEA_PIN)
   }
  }
  for(let k of [-1,1]){
   lathe(k*1.083,.811,.39,[[0,.081],[.047,.105],[.08,.06],[.521,.041],[.56,.087]],8,brass,GILT);
   lamp(k*1.083,1.375,.391,.609,true)
  }
  light(0,1.568,.663,2.641,[.791,.464,.282],true);
  exhibit(.048,1.36,.358,'The Glass Tide','A hand has scratched three words into the crank. “For the children.” A small brass lever opens the silver shutters. The oak lever works the pipes.','glassert')
 });
 // A workman's scaffold at the far end. Look closely to see how big a vertebra is.
 at(185.238,flyRoof,85.568,1.088,()=>{
  box(0,.741,0,2.945,.21,1.438,0xb68156,OAK);
  for(let k of [-1,1])for(let q of [-1,1])box(1.28*k,.001,.517*q,.141,.741,.143,driedOak,OAK);
  solid(0,0,0,2.96,.963,1.448);
  for(let i=0;i<6;i++){
   rod([-.41+i*.245,.984,.579],[-.321+i*.245,.987,.212],.017,0x906133,6,.028);
   rod([-.421+i*.245,.984,.587],[-.461+i*.245,.984,.751],.019,bronze,6)
  }
  let pt=[[.471,1.007,.257,.421],[.631,1.018,.097,.79],[1.041,1.171,.048,.981],[1.151,1.311,.151,.78],[1.208,1.331,.164,.131]];
  boneShape(pt,.178,.156,10,9,0xd29f6b);
  at(-.642,1.453,0,.337,()=>{
   boneShape([[-.341,0,0,.714],[-.311,0,0,1.196],[-.168,0,0,1.054],[.117,0,0,.891],[.241,0,0,1.128],[.307,0,0,.594],[.309,0,0,.012]],.436,.445,18,16,0xe6be8b,up,true);
   for(let s of [-1,1])boneShape([[.12,.159,s*.253,1.747],[.118,.541,s*.35,1.192],[.027,.686,s*.327,.71],[-.038,.819,s*.072,1.33],[-.291,1.309,s*.004,.093]],.117,.127,11,9,0xdbb47f,[1,0,0]);
   rod([-.326,0,0],[-.336,0,0],.313,0xa26948,22,.306,WHALE_BONE,3)
  });
  lamp(1.176,.979,-.5,.96,true);
  exhibit(0,1.427,.413,'The woodcarver’s bill','“The master wanted her big enough to swallow a galley. We hung the head where he pointed. When the ribs ran out we left a gap and built a stair through it. I fitted the last joint this morning. The men below cheered, thinking somebody had been pardoned.”','spareJoint')
 })
}
function glassMachine(t){
 let on=time-glassStart<64,acts=[];
 if(on)acts.push(['Close the shutters',()=>{glassStart=-200;resumeGame()}]);
 else{
  acts.push(['Work both levers',()=>crankTide(true)]);
  acts.push(['Open the shutters quietly',()=>crankTide(false)])
 }
 acts.push(['Step away',resumeGame]);
 storyPanel('The High Loft',t.title,on?'The cylinder is turning. Look through the floor to see what the court sees.':t.text,acts)
}
function crankTide(sound){
 glassStart=time;glassSong=sound?1:0;songCue=-1;
 unlocks.glassTide=true;
 resumeGame();if(sound&&ac)burst(ac.currentTime+.01,466,.573,.237);
 record('The Glass Tide','We turned the crank. For one minute the court held its breath.','The High Loft')
}
function tidePage(entry){
 entry('The Glass Tide',unlocks.glassTide?'The crank is ready for another turn. Try looking up from the floor of the Great Hall.':'Climb the Glaziers’ Stair by the Royal Kitchens. Follow the line of pipes at the head of the stairs.','Mark the loft',()=>markFromStory('The High Loft'))
}
function reedCall(f,t,len,strength,out=soundSpace){
 if(!ac)return;
 // Sliding formants, slightly split partials and a long decaying tail.
 for(let i=1;i<5;i++){
  let o=ac.createOscillator(),amp=ac.createGain(),pitch=f*i;
  o.frequency.setValueAtTime(pitch,t);
  o.frequency.exponentialRampToValueAtTime(pitch*(1.243+.006*i),t+len*.246);
  o.frequency.exponentialRampToValueAtTime(pitch*(1.271-.008*i),t+len*.356);
  o.frequency.exponentialRampToValueAtTime(pitch*(.72+.007*i),t+len);
  let gain=amp.gain;
  gain.setValueAtTime(.00001,t);gain.linearRampToValueAtTime(strength/(i*i),t+len*.195);
  gain.setTargetAtTime(.000022,t+len*.447,len*.102);
  o.connect(amp);amp.connect(out);o.start(t);o.stop(t+len)
 }
}
function tideMusic(now){
 const T=time-glassStart,j=floor(T/.478),vol=clamp((49-hypot(player.x-209,player.z-92,.82*(player.y-76)))/24);
 if(T<0||T>=64||!vol||!glassSong||!prefs.audio)return false;
 if(j>songCue){
  songCue=j;
  let t=now+.049;
  if(!prefs.music)return false;
  if([1,30,42,64,81,105,119].includes(j))reedCall(j===42||j===81?110:73.42,t,6.27,.146*vol,ear.live);
  let beat=j%16,bar=floor(j/16);
  let bass=[38,41,35,31,38,43,41,38,38][bar];
  if(beat===0||beat===9){
   if(ear.buf.players)playedNote('viol',bass,t,4.341,.251*vol,-.28,ear.live);
   else tone(440*pow(2,(bass-69)/12),t,3.297,.101*vol,'triangle',440*pow(2,(bass-69)/12),.37,ear.live)
  }
  let phrase=[[62,0,64,65,0,69,0,0,67,0,65,0,62,0,0,0],[57,0,62,0,65,0,0,67,69,0,74,0,72,0,69,0],[77,76,0,74,0,69,67,0,0,65,62,0,0,0,64,65]][bar%3][beat];
  if(phrase&&j<126)pluck(phrase,t,.111*vol,1.327);
  if(j%4===3&&j<115)clipSound('logdrum'+(j%8===3?0:2),.128*vol,{t,pan:.294,rate:.89,out:ear.live})
 }
 return true
}
// The fish are solid, with forked tails and paired fins. Two half-precision attributes
// per sprat carry its route and phase. The mesh stays on the GPU between performances.
function makeShoal(){
 let old=mesh;
 mesh=new Mesh(0,65536);
 const N=840;
 for(let i=0;i<N;i++){
  const start=mesh.n,gold=i%13===0,jade=!gold&&i%3===1;
  const back=gold?0xf9d357:jade?0x3698a1:0x4385ad,belly=gold?0xffecd1:jade?0xa8f6e8:0xd3e9fa;
  const fish=[[.293,.016,.029],[.23,.062,.052],[.124,.089,.067],[-.011,.076,.064],[-.181,.043,.036],[-.274,.016,.019]];
  patchGrid(6,5,(a,t,k,j)=>{
   let [x,h,w]=fish[5-j],v=cos(a*TAU),y=h*v;
   let c=v<-.22?belly:v>.22?back:blend(back,belly,.61);
   return [[x,y,.007+w*sin(a*TAU)],c,GLASS_SPRAT,a,t,.974]
  },true);
  for(let s of [-1,1]){
   let pt=(x,y,z=0)=>[x,y,z*s+.007];
   tri(pt(.294,0,0),pt(.292,.021,.027),pt(.292,-.021,.027),belly,GLASS_SPRAT);
   tri(pt(.181,.062,.056),pt(.254,.018,.054),pt(.181,-.011,.061),0x244c61,GLASS_SPRAT);
   tri(pt(.123,.017,.067),pt(.123,-.043,.063),pt(-.042,-.083,.134),back,GLASS_SPRAT);
   tri(pt(-.191,.023*s,0),pt(-.379,.111*s,0),pt(-.314,-.006*s,0),gold?0xffaf41:0x7eddcb,GLASS_SPRAT);
   tri(pt(-.23,0,0),pt(-.243,-.046*s,.003),pt(-.314,.005*s,0),back,GLASS_SPRAT)
  }
  tri([.104,.071,.007],[.036,.124,.007],[-.061,.067,.007],back,GLASS_SPRAT);
  for(let j=start;j<mesh.n;j++){mesh.f[j*7+3]=i;mesh.f[j*7+4]=hash(i,2198)}
 }
 mesh.upload(false);shoalMesh=mesh;mesh=old
}
function playGlassTide(p){
 let t=time-glassStart;
 if(t<0||t>64||abs(p[0]-210)>63||abs(p[2]-92)>48||abs(p[1]-71)>51)return;
 if(!shoalMesh)makeShoal();
 let amount=quality===0?.45:quality===1?.714:1;
 shoalMesh.draw((shoalMesh.t/840)*floor(840*amount))
}
