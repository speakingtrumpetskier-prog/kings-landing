// A votive fleet, set in the last channel of the cistern. Dimensions here
// are real metres on the table, not the apparent scale through the little helm.
const toyX=78,toyZ=-105.408;
const toyIsles=[[-3.843,.092,1.294,.792],[-.588,-.264,1.21,.686],[2.842,.061,1.295,.772]];
const lakeLamps=[
 [3.017,1.349,'The bronze gate'],[1.033,.172,'The bridge'],[-.553,1.133,'The mill'],
 [-3.427,1.347,'Seven towers'],[-5.744,-.399,'The painted buoy'],[-1.783,-1.425,'The cedar wharf'],[3.817,-1.293,'The salt gate']
];
let pocket=null,littleVessel=null,nightBuoy=null,windPinion=null;
function toyShore(w,d,clr){
 // The scalloped lip wavers about a precise ellipse. The level crease just
 // above the water is a thin band of pitch, followed by a gilded wale.
 let n=36;
 const P=(j,r,y,k=0)=>{let u=j*TAU/n,q=r+k*hash(j%n,24);return [sin(u)*q*w,y,cos(u)*q*d]};
 for(let j=0;j<n;j++){
  let lip=j%2?0x714234:0x8c4425;
  for(let [y,r,t,u,c,f,g] of [
   [-.114,.862,-.015,.961,walnut,.04,.02],[-.015,.961,.043,1,lip,.02,.039],
   [.043,1,.072,.992,0xc0783e,.039,.042],[.072,.992,.097,.987,paleMetal,.042,.018],
   [.097,.987,.151,.934,clr,.018,.028],[.151,.934,.164,.874,0xdca963,.028,0],
   [.164,.874,.213,.686,0x478374,0,.083]]){
   quad(P(j,r,y,f),P(j+1,r,y,f),P(j+1,u,t,g),P(j,u,t,g),tint(c,.92+.175*hash(j%n,661)),c===paleMetal?GILT:0)
  }
  tri(P(j,.686,.213,.083),P(j+1,.686,.213,.083),[0,.213,0],0xb89762);
  if(j%7===3){
   for(let p=0;p<3;p++){
    let q=P(j+p*.211,.882-p*.055,.151);
    ball(...q,.147-p*.017,.059+p*.021,.063+p*.011,tint(0x417266,roll(.6,1.12)),6,3,0,.14)
   }
  }
  if(j%5===0){
   let p=P(j,.9,.158);
   drum(...p,.019,.044,6,deepMetal);
   ball(p[0],.203,p[2],.019,.019,.019,brass,6,3,GILT)
  }
 }
 solid(0,-.179,0,w*1.616,.512,d*1.689)
}
function copperToyTower(x,y,z,r,h,tall=false,red=false,flag=false){
 at(x,y,z,0,()=>{
  let body=red?0xb34a35:0xdfbf91,band=red?0xd38e56:0xf4d092,hat=red?0x397473:0x48526b;
  if(tall)hat=red?0x722e29:0x4b827b;
  lathe(0,0,0,[[0,1.14],[.44,1.14],[.586,.971],[h*.456,.937],[h*.46,1.031,brass,GILT],[h*.53,1.03,band],[h*.571,.938],[h-.822,.923],[h-.393,1.137,band],[h,1.131]],12,body);
  for(let k=0;k<8;k++)at(0,0,0,k*TAU/8,()=>{
   box(0,h-1.941,.911,.192,.821,.093,k%3?0xef9437:0xffb944,FIRE);
   box(0,h-2.041,.897,.324,.121,.167,brass,GILT);
   box(0,h-.723,.979,.17,.472,.156,body);
   if(!tall)box(0,h-.05,.996,.403,.55,.252,band)
  });
  if(tall){
   lathe(0,h,0,[[0,1.317],[.184,1.341,brass,GILT],[.897,.874],[3.724,.106]],12,hat);
   for(let i=0;i<6;i++){
    let a=i*TAU/6;
    rod([sin(a)*.88,h+.864,cos(a)*.88],[0,h+3.791,0],.034,brass,4,.012,GILT)
   }
   ball(0,h+3.747,0,.171,.25,.17,paleMetal,8,4,GILT);
  }else{drum(0,h+.037,0,.949,.07,11,walnut);loop(0,h+.111,0,.879,.069,brass,14)}
  if(flag){
   let t=h+(tall?3.84:.19);
   drum(0,t,0,.042,1.896,7,brass,GILT);
   tri([0,t+.747,0],[0,t+1.848,0],[1.842,t+1.641,-.217],red?wine:seaGreen);
   tri([0,t+1.076,0],[0,t+1.584,0],[1.856,t+1.647,-.214],0xffc654,GILT);
   ball(0,t+1.912,0,.119,.119,.119,paleMetal,6,4,GILT)
  }
 },r)
}
function pocketHouse(x,y,z,w,h,d,yaw=0,red=false){
 const c=red?pick([0x91492e,0xa9462f,0xad5039]):pick([0xd8a053,0xe8be80,0xffdfa2,0x73988a,0xbd643c]);
 let roof=red?0x843928:pick([0x3c5851,0x975338,0x483a42,0xa04826]),g=0xffcb66;
 at(x,y,z,yaw,()=>{
  box(0,0,0,w,h,d,c);
  let f=d*.538,r=w*.532,t=h+.49*min(w,d),v=r*.59;
  let T=(a,b)=>[r*a,h,f*b],U=a=>[a*v,t,0];
  for(let a of [-1,1]){
   quad(T(-1,a),T(1,a),U(1),U(-1),roof);
   tri(T(a,-1),T(a,1),U(a),tint(roof,1.16));
   box(0,h-.018,f*a,w*1.04,.017,.016,red?brass:walnut);
   for(let i=-1;i<=1;i++){
    box(w*.321*i,h*.549,a*d*.503,w*.11,h*.256,.007,i?g:0xdf7f33,i||red?FIRE:GILT);
    box(a*w*.501,h*.449,d*.318*i,.009,h*.331,d*.124,0xffa94a,FIRE)
   }
  }
  rod(U(-1),U(1),.006,brass,5);
  if(!red&&odds(.78))box(w*.226,h,-d*.158,.031,t-h+.037,.031,0x7e4f31)
 })
}
function tinyCypress(x,y,z,h){
 let r=.18*h;
 drum(x,y,z,.017,h*.39,5,walnut);
 lathe(x,y,z,[[h*.194,.446*r],[h*.319,r],[h*.742,r*.767],[h,.096*r]],7,pick([0x164a43,0x3a664e,0x30513b]));
}
function miniatureKeep(){
 // Seven drums on three levels, a square keep, steel-blue pinnacles and a
 // low curtain with little iron doors below the orange glazed tiles.
 const wallColor=0xb35638;
 for(let j=0;j<24;j++){
  let a=j*TAU/24,b=(j+1)*TAU/24;
  let q=(a,y,s=1)=>[sin(a)*1.114*s,y,.548*cos(a)*s];
  let y=.174,t=j%6? .353:.411;
  quad(q(a,y),q(b,y),q(b,t),q(a,t),wallColor);
  quad(q(a,t),q(a,t,.926),q(b,t,.926),q(b,t),tint(wallColor,1.213));
  rod(q(a,.304),q(b,.304),.011,brass,6);
  for(let k=0;k<4;k++){
   let u=mix(a,b,(k+.5)*.25);
   at(...q(u,t-.021,.974),u,()=>box(0,0,0,.041,.069,.047,0xe1a06a))
  }
 }
 for(let k of [-1,1])at(0,0,0,k<0?PI:0,()=>{
  archFill(0,.156,.561,.162,.258,dark);
  arch(0,.156,.573,.162,.258,.041,.038,brass,GILT,9,1);
  for(let i of [-1,1]){
   box(i*.124,.365,.555,.034,.086,.081,0xeda443,FIRE);
   copperToyTower(i*.231,.172,.526,.097,4.1,false,true,false);
   copperToyTower(i*.772,.16,.361,.139,i<0?3.3:4.26,i>0,true,i>0)
  }
 });
 pocketHouse(-.016,.209,0,1.047,.479,.572,0,true);
 for(let [x,z,r,h] of [[-.43,-.12,.19,4.28],[.464,-.11,.153,4.68],[.069,-.055,.196,5.128]]){
  copperToyTower(x,.313,z,r,h,true,true,true)
 }
 for(let s of [-1,1])for(let i=-1;i<=1;i++)tinyCypress(.92*s,.201,i*.154,.176+.056*roll(.5,1.36))
}
function sevenTowerToy(){
 let oldGold=0xebad47;
 drum(0,.188,0,.593,.322,14,0xf1d09a);
 for(let i=0;i<14;i++){
  let a=i*TAU/14;
  at(0,0,0,a,()=>{
   archFill(0,.213,.588,.151,.222,deepMetal);
   arch(0,.213,.598,.151,.222,.036,.024,brass,GILT,7);
   ball(0,.329,.604,.049,.046,.029,0xe58b38,6,4,FIRE)
  })
 }
 lathe(0,.458,0,[[0,.616],[.04,.664],[.12,.618],[.26,.562],[.371,.35],[.417,.151]],28,oldGold,GILT);
 for(let a=0;a<14;a++){
  at(0,0,0,a*TAU/14,()=>{
   rod([0,.578,.619],[0,.718,.564],.011,paleMetal,5,.01,GILT);
   rod([0,.718,.564],[0,.83,.35],.012,paleMetal,5,.009,GILT)
  })
 }
 copperToyTower(0,.834,0,.079,3.12,true,false,true);
 for(let i=0;i<7;i++){
  let a=(.5+i)*TAU/7;
  let x=.931*sin(a),z=.609*cos(a);
  copperToyTower(x,.14,z,.101+i%2*.009,4.9+i%2,true);
  for(let j of [-1,1])tinyCypress(.898*sin(a+j*.206),.163,.56*cos(a+j*.206),.22+.07*i/7)
 }
}
function bronzeWindmill(){
 frustum(0,.151,0,.289,.601,.163,12,cream);
 lathe(0,.751,0,[[0,.241],[.047,.243],[.216,.143],[.31,.036]],11,seaGreen);
 for(let i=0;i<9;i++){
  at(0,0,0,TAU*i/9,()=>{
   box(0,.431,.222,.059,.112,.033,0xe2803a,FIRE);
   box(0,.52,.226,.076,.023,.028,brass,GILT);
   box(0,.686,.211,.149,.027,.035,walnut)
  })
 }
 rod([0,.719,0],[0,.719,.35],.029,bronze,9);
 for(let s of [-1,1]){
  for(let i=0;i<3;i++){
   pocketHouse(.875*s-.129*s*abs(1-i),.143,.269*(1-i),.264,.219+roll(-.06,.11),.215,PI/2);
   tinyCypress(1.034*s,.151,.124*(1-i),.242)
  }
  for(let i=-1;i<=1;i++)pocketHouse(s*.408,.135,i*.292,.286,.219+roll(-.06,.151),.243,PI*.011*i)
 }
 tinyCypress(-.19,.178,.413,.244)
}
function makeTinySails(){
 for(let j=0;j<4;j++){
  let p=(r,t=0,h=0)=>[r*sin(j*PI/2)+t*cos(j*PI/2),r*cos(j*PI/2)-t*sin(j*PI/2),h];
  rod(p(-.03),p(.417),.014,walnut,6);
  quad(p(.103,0,.003),p(.381,0,.003),p(.415,.098,.023),p(.122,.059,.016),0xe5bf7f);
  for(let k=0;k<=6;k++)rod(p(.104+.047*k,0,.014),p(.122+.048*k,.047+.007*k,.021),.004,bronze,4)
 }
 ball(0,0,.016,.06,.061,.036,paleMetal,9,5,GILT)
}
function littleSound(){
 tile(78,-106);
 at(toyX,poolSurface,toyZ,0,()=>{
  for(let i=0;i<3;i++){
   let [x,z,w,d]=toyIsles[i];
   at(x,0,z,0,()=>{
    toyShore(w,d,i===2?0xad502d:0x487063);
    [sevenTowerToy,bronzeWindmill,miniatureKeep][i]();
    light(-.482,1.591,1.128,2.689,[2.991,1.734,.543]);
    light(.359,1.171,-.984,2.682,[.249,1.253,1.529],false)
   })
  }
  // Bridge on a single pointed span. Enough room for a boat beneath.
  for(let i=0;i<19;i++){
   let a=i/19,b=(i+1)/19;
   const p=(u,r,s=1)=>[.405+1.526*u,.191+r+.284*sin(u*PI),-.262+.323*u+s*.128];
   quad(p(a,.061,-1),p(a,.061,1),p(b,.061,1),p(b,.061,-1),i%2?oak:almond);
   quad(p(a,0,-1),p(a,0,1),p(b,0,1),p(b,0,-1),walnut);
   for(let s of [-1,1]){
    quad(p(a,0,s),p(b,0,s),p(b,.064,s),p(a,.064,s),i===9?brass:bronze,GILT);
    if(i%2===0)rod(p(a,.036,s),p(a,.161,s),.009,bronze,5);
    rod(p(a,.146,s),p(b,.146,s),.009,brass,6);
    if(i%6===0)ball(...p(a,.163,s),.021,.021,.021,paleMetal,7,3,FIRE)
   }
  }
  solid(1.184,.128,-.099,1.496,.521,.358,-.227);
  for(let s of [-1,1]){
   let x=s<0?-6.455:6.271;
   // Twin towers and an iron chain indicate the edge of the model.
   for(let z of [-1.489,1.49]){
    drum(x,-.126,z,.219,.336,12,0xa77346,OAK);
    copperToyTower(x,.147,z,.088,5.46,true,true,true);
    roundSolid(x,-.124,z,.219,.854)
   }
   for(let j=-1;j<=1;j+=2){
    let last;
    for(let k=0;k<20;k++){
     let t=k/19,y=(1-4*t*(1-t))*.137+j*.036+.144,z=2.977*(t-.5);
     if(last)rod(last,[x,y,z],.011,brass,5);
     last=[x,y,z]
    }
   }
  }
  for(let x of [-5.633,-2.189,.61,4.63]){
   for(let v of [-1,1]){
    let z=v*1.853;
    for(let s of [-1,1])drum(x+s*.138,-.129,z,.048,.446,8,oak,OAK);
    box(x,.199,z,.581,.071,.236,walnut,OAK);
    lamp(x,.265,z,.369,false)
   }
  }
  // Mooring with a book of instructions and a slotted tiller.
  at(5.14,.143,1.979,0,()=>{
   box(0,0,0,1.166,.141,.553,walnut,OAK);
   for(let k of [-1,1]){
    box(.44*k,0,0,.119,.91,.389,bronze);
    box(k*.44,.701,0,.158,.047,.472,brass,GILT);
    lathe(k*.44,.879,0,[[0,.119],[.044,.098],[.135,.034],[.231,.012]],9,brass,GILT);
    lamp(k*.44,1.052,0,.667,true)
   }
   box(0,.553,0,.829,.318,.199,deepMetal);
   for(let i=-3;i<=3;i++)tideStar(i*.106,.716,.092,.047,7,brass,deepMetal,false);
   box(0,.856,0,.877,.051,.442,walnut,OAK);
   box(0,.903,0,.479,.059,.328,cream);
   for(let v of [-1,1])for(let i=0;i<8;i++)box(.111*v,.962,-.098+.03*i,.162-.047*hash(i,91),.004,.006,bronze);
   solid(0,-.103,0,1.095,1.28,.435);
   exhibit(0,.993,.161,'The Sevenpenny Sea','At the water’s edge a little book lies open. Each page shows a boat passing a different lamp. In the margin, in a child’s best hand, “Pull the big bell to set my ship free.”','pocket')
  })
 })
}
