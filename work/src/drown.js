// Counterweights share the load. Each turns through two revolutions, while
// the length of the chain below the pulley follows the headstock.
const waterWheels=[{bit:1,x:78,name:'West',start:-40,t:0},{bit:2,x:94,name:'East',start:-40,t:0}];
let strikeMoment=-100,wheelModel=null,hammerModel=null,loadLink=null;
function sluiceWorks(){
 tile(bellX,-80);
 for(let w of waterWheels){
  let s=w.bit===1?-1:1;
  at(w.x,poolWalk,-80.86,0,()=>{
   let verde=wellVaultPatina,crown=paleMetal;
   solid(0,-.366,.047,1.964,2.364,1.211);
   box(0,-.072,0,2.013,.267,1.269,basinStone,FLAGS);
   for(let h of [-1,1]){
    let x=h*.766;
    box(x,.072,0,.275,.408,.861,verde,STONE);
    beam([x,.23,0],[x*.7,1.279,0],.19,walnut,OAK);
    beam([x*.7,.24,-.498],[x*.7,1.235,0],.174,walnut,OAK);
    for(let y of [.221,.416])box(x,y,0,.326,.054,.899,crown,43);
    box(x*.7,1.032,0,.348,.462,.284,brass,43);
    ball(x*.7,1.255,.137,.097,.091,.079,iron)
   }
   rod([0,1.246,-.71],[0,1.246,.526],.132,0x613829,13,.132,OAK);
   rod([0,1.246,-.641],[0,1.246,-.273],.398,walnut,19,.398,OAK);
   for(let i=0;i<7;i++)torus(0,1.246,-.585+i*.043,.405,.028,iron,28);
   torus(0,1.246,-.605,.428,.052,bronze,24);
   let t=s*.4;
   rod([t,1.254,-.521],[t,6.417,-.521],.038,brass,7);
   rod([t,6.415,-.52],[t,6.415,-10.727],.038,brass,7);
   rod([t,6.414,-10.727],[s*4.071,6.36,-10.743],.038,brass,7);
   for(let z of [-.521,-10.744]){
    box(t,6.469,z,.192,1.224,.171,oak,OAK);
    torus(t,6.253,z,.221,.079,bronze,14);
    rod([t-.145,6.253,z],[t+.141,6.253,z],.201,brass,11);
   }
   light(0,1.784,1.799,6.432,[2.163,.887,.216]);
   light(0,2.573,-.593,5.649,[.111,.546,.717],false)
  });
  at(86+12.04*s,0,bellZ,0,()=>{
   for(let p of [[0,8.35,0],[0,6.32,.005]]){
    ball(...p,.441,.376,.389,bronze,12,7,43);
    torus(p[0],p[1],.271,.345,.051,brass,19)
   }
   rod([0,8.358,.332],[0,6.416,.314],.088,bronze,8)
  })
 }
}
function windWheel(){
 let rim=0xefba6f,green=0x508a82,burnt=0x864328;
 for(let i=0;i<22;i++){
  let a=TAU*i/22,t=TAU*(i+1)/22;
  const P=(a,r,z=0)=>[sin(a)*r,cos(a)*r,z];
  if(!(i%2)){
   rod(P(a,.081),P(a,.844),.061,burnt,8,.048,OAK);
   rod(P(a,.768),P(a,.97),.051,brass,8,.075,GILT,3);
   ball(...P(a,.958),.084,.091,.09,rim,9,4,GILT);
   rod(P(a,.671,-.065),P(a,.671,.115),.039,bronze,6,.049,43,3)
  }
  rod(P(a,.679),P(t,.679),.089,i%2?green:brass,8,.088,43);
  for(let r of [.646,.692])rod(P(a,r,.081),P(t,r,.081),.019,rim,6,.019,GILT)
 }
 torus(0,0,.119,.213,.054,rim,24,43);
 rod([0,0,-.104],[0,0,.135],.252,green,16,.251,43);
 ball(0,0,.152,.145,.145,.124,rim,12,6,GILT);
 rod([0,.68,.096],[0,.68,.423],.044,bronze,9,.058,43,3);
 rod([0,.68,.158],[0,.68,.391],.068,burnt,9,.071,OAK,3)
}
function makeHammer(){
 // The tongue carries a recessed iron ball and an eye for a rope pull.
 let hot=0xc37f3e;
 torus(0,-.165,0,.247,.083,brass,16,43);
 lathe(0,-4.865,0,[[0,.107],[.227,.108],[.289,.157],[.537,.169],[.916,.091],[1.014,.079],[2.114,.137],[2.347,.141],[2.475,.096],[4.656,.131],[4.747,.154]],14,bronze,43);
 ball(0,-4.626,0,.434,.448,.413,iron,17,9,43);
 for(let h of [-4.731,-4.45])loop(0,h,0,.396,.028,brass,19,GILT);
 for(let [y,r] of [[-.522,.154],[-2.587,.155],[-2.708,.146],[-3.626,.117],[-4.147,.211],[-5.077,.151]])drum(0,y,0,r,.059,13,hot,GILT);
 rod([0,-4.932,0],[0,-6.185,0],.043,brass,8);
 for(let i=0;i<7;i++)drum(0,-6.091+.032*i,0,.071,.028,9,i%2?hot:cream);
 torus(0,-6.397,0,.219,.043,paleMetal,26,GILT);
 for(let s of [-1,1]){
  let x=s*.194;
  rod([0,-6.02,0],[x,-6.357,0],.024,bronze,8);
  ball(x,-6.367,0,.062,.084,.062,brass,9,4,GILT)
 }
}
function tickDrowned(immediate=false){
 raisedLip=0;
 for(let w of waterWheels){
  if(immediate)w.start=-40;
  w.t=(unlocks.sluice&w.bit)?smooth(0,2.751,time-w.start):0;
  raisedLip+=w.t*fallChain*.5
 }
 if(bellSkirt){bellSkirt.y=lowLip+raisedLip;bellSkirt.top=bellSkirt.y+5.822}
}
function animateLift(){
 if(!cisternInside(cam.x,cam.y-1.331,cam.z))return;
 if(!wheelModel){
  wheelModel=model(windWheel);hammerModel=model(makeHammer);
  loadLink=model(()=>torus(0,0,0,.108,.031,brass,10,43))
 }
 for(let w of waterWheels){
  let s=w.bit===1?-1:1;
  instance(wheelModel,pose(null,w.x,poolWalk+1.246,-80.387,0,0,s*w.t*TAU*2));
  let h=lowLip+raisedLip+6.148;
  for(let i=0;h+.144*i<11.132;i++)instance(loadLink,pose(null,86+1.651*s,h+.144*i,bellZ,i%2?1.461:.065));
  if(w.t)ball(w.x,poolWalk+1.246,-80.154,.067,.069,.066,0x79b8a1,8,4,FIRE)
 }
 let d=time-strikeMoment;
 let a=d<=0?0:.786*sin(d*3.016)*Math.exp(-.194*d);
 instance(hammerModel,pose(null,bellX,lowLip+raisedLip+4.807,bellZ,.3,0,a));
 if(raisedLip>0)lightCastAtBell(d)
}
function lightCastAtBell(d){
 // Drops shaken from the rim during the lift. Each falls under gravity.
 let moving=waterWheels.find(w=>w.t>0&&time-w.start<4.098);
 if(moving&&raisedLip>1.165){
  for(let i=0;i<159;i++){
   let k=i*1.617,age=fract(hash(i,611)+time*.858)*1.165,r=3.571+age*(.034+.359*hash(i,12));
   let y=lowLip+raisedLip-4.9*age*age-.125*age;
   if(y<poolSurface)continue;
   ball(bellX+sin(k)*r,y,bellZ+cos(k)*r,.021,.037+.086*age,.021,0x91baa2,4,2,GILT)
  }
 }
 if(d<.49||d>6.07)return;
 for(let i=0;i<129;i++){
  let t=d-.52-2.491*hash(i,44)-hash(i,829)*.727;
  if(t<0||t>1.238)continue;
  let r=.9+(d-t-.52)*5.277+.224*t,y=poolSurface+.046+t*(1.02+3.71*hash(i,16)-4.91*t);
  if(y<poolSurface)continue;
  ball(bellX+r*sin(i*6.713),y,bellZ+r*cos(i*6.713),.024,.048,.024,0x9dffe8,5,2,FIRE)
 }
}
function cisternPrompt(consider){
 for(let w of waterWheels)if(!(unlocks.sluice&w.bit)){
  let z=player.z+80.81>=0?-80.086:-81.522;
  consider(w,w.x,poolWalk+1.326,z,3.192,'winch','Turn the '+w.name.toLowerCase()+' wheel',.941)
 }
 if(raisedLip>3.876&&time-strikeMoment>3.113)consider(null,bellX,poolFloor+1.579,bellZ,2.916,'pull','Ring the Drowned Bell',1.758)
}
function windHoist(w){
 if(unlocks.sluice&w.bit)return;
 unlocks.sluice=(unlocks.sluice||0)|w.bit;w.start=time;
 if(ac){
  let t=ac.currentTime;
  for(let j=0;j<=17;j++){
   let u=t+.084+2.54*(.5+Math.asin((j-8.5)/8.61)/PI);
   burst(u,1118+j*2,.191,.141,.88);
   tone(177+j*3.7,u,.299,.037,'triangle',112);
   tone(846-j*4.7,u,.306,.033)
  }
  burst(t+.277,467,2.693,.31,.49);tone(62,t+.074,2.949,.097,'sine',88)
 }
 notify(w.name+' hoist',(unlocks.sluice&3)===3?'Walk under the bell and pull the ring.':'Turn the '+(w.bit===1?'east':'west')+' wheel across the causeway.');
 remember()
}
function wakeCistern(){
 if(raisedLip<3.876||time-strikeMoment<3.1)return;
 strikeMoment=time;
 if(ac){
  let t=ac.currentTime+.518;
  burst(t,1326,.45,.357,.72);
  bell(1.448,t,84);bell(.591,t+.176,84.293);bell(.39,t+.35,84.6);
  for(let f of [42,84,84.43,168.08,209.14])tone(f,t,13.84,f<85?.066:.035);
  for(let [i,h] of [126,168,200.8,252.42,336,400.6,503.7].entries())bell(.231,t+1.613+i*.438,h)
 }
 if(!(unlocks.sluice&4)){
  record('The Drowned Bell','Water rose in a ring at my ankles. Seven smaller bells answered, one after the other. The last came from the book beyond the bell, by the little ships against the north wall.','The Drowned Bell');
  unlocks.sluice|=4;unlocks.purse=cash()+3;
  notify('Seven echoes','Three coppers   ·   Look for the model ships beyond the bell.')
 }
 remember()
}
function waterFolk(){
 fixed(713219,()=>{
  resident(82.167,landingBase,-72.165,1.23,'Keeper of the sluice','Bess Halfpenny',[
   'We used to give a penny to the first child heard the bell. One year a little girl came all the way down in her nightgown and said the cobbles had woken her up.',
   'How do you get it to ring?',
   'Turn both brass wheels, one on each side of the steps. Once the lip clears your head, you can go under and give the ring a good hard pull. Then I’d look down at your feet.',
   'The Drowned Bell'
  ],{woman:true,gown:true,cloth:seaGreen,trim:almond,hat:2,beard:false})
 })
}
