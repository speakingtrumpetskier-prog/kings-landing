// The Five Ways. Open on all four sides where the Stony Way and Rosby
// Road converge. Four dials are driven by the same watch as the occupants.
const crossingX=27.541,crossingZ=24.147,crossingYaw=-131.22*DEG,crossingY=17.135;
const lapis=0x204865,goldLeaf=0xe7b147,blueTile=0x284e56;
function polarFace(r,z,a){return [r*sin(a),r*cos(a),z]}
function sunMedal(x,y,z,r,night=false){
 at(x,y,z,0,()=>{
  if(night){
   for(let j=0;j<16;j++){
    const p=t=>[.91*sin(t),.91*cos(t),.048],q=t=>[.772*sin(t)+.276,.891*cos(t),.062];
    let a=PI*j/16,b=PI*(j+1)/16;
    quad(q(-a),p(-a),p(-b),q(-b),paleMetal,GILT);
   }
   // A tiny star on the hollow of the moon
   tideStar(.426,.089,.029,.32,5,goldLeaf,lapis,false)
  }else{
   for(let j=0;j<11;j++){
    let a=j*TAU/11,p=(o,t,h)=>polarFace(t,h,a+o);
    tri(p(-.227,.34,.111),p(.226,.34,.111),p(.132,.935,.022),goldLeaf,GILT)
   }
   ball(0,0,.123,.478,.478,.141,paleMetal,12,5,GILT)
  }
 },r)
}
function faceBand(x,y,z,r,base=lapis){
 at(x,y,z,0,()=>{
  for(let i=0;i<48;i++){
   let a=i*TAU/48,b=(i+1)*TAU/48,n=[0,0,.046];
   tri(n,polarFace(1,0,b),polarFace(1,0,a),base);
   quad(polarFace(.771,.017,b),polarFace(.984,.027,b),polarFace(.984,.027,a),polarFace(.771,.017,a),i%2?0x544231:0x643e29);
   let P=polarFace(.809,.054,a),Q=polarFace(.953,.054,a);
   detail(1,()=>{
    if(i%4===0){
     ridgeScale(P,polarFace(.895,.067,a-.071),Q,polarFace(.895,.067,a+.071),[0,0,.027],paleMetal,GILT)
    }else rod(polarFace(.862,.052,a),Q,.0118,goldLeaf,5,.008,GILT)
   });
  }
  torus(0,0,.055,1,.045,brass,44,GILT);
  torus(0,0,.046,.772,.031,goldLeaf,36,GILT);
  torus(0,0,.057,.38,.015,paleMetal,27,GILT);
  sunMedal(0,0,.041,.342);
  for(let k=0;k<4;k++){
   let p=polarFace(.588,.061,k*PI/2);
   sunMedal(...p,.189,k===2)
  }
 },r)
}
function hourPointer(t,r=.98){
 // Opposing crescent counterweight and a radiant pointer
 let a=t*TAU;
 const P=(q,u,z=.118)=>polarFace(u*r,z,q+a);
 rod(P(PI,.365),P(0,.799),r*.0241,paleMetal,7,r*.024,GILT);
 let v=P(0,.699);
 ball(...v,.068*r,.073*r,.079*r,goldLeaf,7,4,GILT);
 ridgeScale(P(0,.584),P(.097,.723),P(0,.893),P(-.097,.723),[0,0,.066],paleMetal,GILT);
 ball(...P(PI,.329),.075*r,.075*r,.057*r,goldLeaf,7,4,GILT);
 ball(0,0,.139,.091*r,.091*r,.062*r,brass,9,5,GILT)
}
function setClockHands(){
 if(dd(cam.x,cam.z,crossingX,crossingZ)>195**2)return;
 const phase=(lens?.day??day+watchFraction)*.25;
 at(crossingX,crossingY,crossingZ,crossingYaw,()=>{
  around(0,15.46,0,4.069,4,()=>hourPointer(phase,2.446));
 })
}
function watchCap(){
 // A hollow vault and a double ring of pendants visible from the paving.
 at(0,11.593,0,0,()=>{
  box(0,-.235,0,11.234,.324,11.234,ivory,FLAGS);
  box(0,.062,0,11.733,.204,11.733,brass,GILT);
  box(0,.221,0,12.029,.333,12.029,ivory,FLAGS);
  box(0,.554,0,11.376,.158,11.376,ebonyStone,FLAGS);
  box(0,.647,0,8,6.611,8,0xf9cb8c,RED);
  box(0,6.886,0,8.476,.323,8.476,blueTile,FLAGS);
  box(0,7.117,0,8.819,.243,8.819,ivory,FLAGS);
  for(let i=0;i<4;i++){
   at(0,0,0,i*PI*.5,()=>{
    faceBand(0,3.867,4.013,2.446);
    light(0,4.316,5.778,6.51,[1.438,.926,.42],false);
    for(let k of [-1,1]){
     pillar(k*3.176,.717,4.061,.336,6.189,cream,FLAGS,10);
     let X=k*2.505;
     for(let j of [1.328,6.36])tideStar(X,j,4.034,.446,8,brass,lapis)
    }
    for(let j=-6;j<=6;j++){
     let x=.829*j;
     box(x,-.381,5.39,.315,.499,.566,cream,FLAGS);
     box(x,-.352,5.557,.219,.291,.286,brass,GILT)
    }
    at(4.989,.622,4.989,PI*.25,()=>{
     lathe(0,0,0,[[0,.741],[.23,.748],[.348,.588],[.562,.448],[1.362,.446],[1.486,.626],[1.632,.649],[1.774,.264],[2.304,.181],[2.823,.036]],10,ivory,FLAGS);
     ball(0,1.879,0,.408,.511,.408,brass,9,5,GILT);
     tideStar(0,.904,.453,.331)
    });
    for(let k=-4;k<=4;k++)box(k*.866,6.688,4.178,.318,.368,.461,saltLight,FLAGS)
   })
  }
  const R=4.238;
  drum(0,7.24,0,R,.612,36,blueTile,FLAGS);
  loop(0,7.792,0,R,.121,brass,40,GILT);
  // The copper roof is convex low down then draws in sharply at the throat.
  let rings=[[0,4.238],[.31,4.375],[.88,4.411],[1.45,4.31],[2.21,4.071],[3.22,3.448],[4.113,2.49],[4.876,1.44],[5.5,1.152]];
  for(let i=1;i<rings.length;i++){
   let [y,r]=rings[i-1],[t,b]=rings[i];
   frustum(0,7.817+y,0,r,t-y,b,48,i<2?brass:0x578878,i<2?GILT:BURNISH,0);
   around(0,7.817,0,0,16,()=>rod([0,y,r],[0,t,b],.073,goldLeaf,7,.059,GILT));
  }
  lathe(0,13.269,0,[[0,1.093],[.221,1.426],[.393,1.446],[.56,1.11],[1.69,.968],[1.829,1.234],[1.925,1.184],[2.769,.36],[3.174,.282],[4.912,.028]],14,brass,GILT);
  ball(0,16.39,0,.426,.47,.426,paleMetal,12,7,GILT);
  around(0,13.683,0,1.078,10,()=>{
   archFill(0,.098,0,.436,.943,ink);
   arch(0,.079,.016,.433,.968,.071,.122,cream,FLAGS,7,1.34);
   rod([0,.036,.047],[0,.869,.047],.022,brass,5,.022,GILT)
  });
  // Stars and medallions applied to the underside of the vault
  drum(0,-.411,0,4.786,.187,36,lapis,0);
  loop(0,-.408,0,4.737,.157,brass,36,GILT);
  loop(0,-.457,0,3.589,.079,saltLight,32,FLAGS);
  around(0,-.491,0,0,24,i=>{
   tri([-.357,0,2.542],[.349,0,2.542],[0,.031,3.53],i%2?ivory:goldLeaf,GILT);
   ball(0,0,4.173,.133,.159,.133,paleMetal,7,5,GILT)
  });
  loop(0,-.483,0,2.46,.081,brass,28,GILT);
  drum(0,-.547,0,2.363,.164,30,0x873a32);
  loop(0,-.616,0,1.744,.12,cream,16,FLAGS);
  box(0,-.684,0,1.68,.199,1.68,brass,GILT);
 })
}
function watchVault(){
 const r=3.86,H=6.05,d=4.634,bend=1.167;
 // One quadrant of a groined vault with a gently tapering soffit.
 for(let i=0;i<18;i++){
  let a=PI*i/18,b=PI*(i+1)/18,l=r*cos(a),u=r*cos(b),y=H+r*bend*sin(a),h=H+r*bend*sin(b);
  for(let s of [-1,1]){
   let z=d+s*.759;
   quad([l,y,z],[u,h,z],[u,11.406,z],[l,11.406,z],0xece4c1,FLAGS,(l-u)*.25,.948,.824,.984,u*.25)
  }
  quad([u,h,3.875],[l,y,3.875],[l,y,5.393],[u,h,5.393],crownRock,STONE);
  let Z=max(.008,abs(l)),U=max(.008,abs(u));
  quad([l,y,3.875],[l,y,Z],[u,h,U],[u,h,3.875],i%2?0x994738:0x984f3e,LIME);
  // Slender radial coffers follow the spring curve.
  if(i%2===0)beam([l,y,3.875],[l,y,Z],.127,brass,GILT)
 }
 arch(0,6.041,d,7.713,4.53,.146,1.841,ebonyStone,FLAGS,19,bend);
 arch(0,5.999,d,8.011,4.774,.283,1.771,crownRock,STONE,19,bend);
 arch(0,5.966,d,8.663,5.154,.136,1.873,goldLeaf,GILT,19,bend);
 for(let k of [-1,1]){
  let x=4.633*k;
  box(x,H,d,1.558,5.443,1.558,0xffdeb7,FLAGS);
  pennon(x,10.635,5.814,1.412,6.292,k<0?wine:lapis);
  tideStar(3.236*k,9.953,5.413,.664,7,goldLeaf,lapis);
  tideStar(3.88*k,10.614,5.419,.243);
 }
 beam([0,10.5,.009],[3.86,H,3.869],.157,brass,GILT);
 tideStar(0,10.671,5.69,.707,10,goldLeaf,blueTile);
 // Plinth and column are shared by adjacent arch bays.
 const y=pavingLevel(d,-d)-crossingY;
 const h=H-y-1.376;
 box(d,y-1.157,d,1.895,2.091,1.895,ivory,FLAGS);
 box(d,y+.238,d,1.954,.327,1.954,ebonyStone,FLAGS);
 box(d,y+.926,d,2.096,.284,2.096,saltRock,FLAGS);
 pillar(d,y+1.199,d,.637,h,crownRock,FLAGS,16);
 around(d,y+1.222,d,.59,12,()=>{
  rod([0,.589,0],[0,h-.64,-.061],.076,ivory,6,.062,FLAGS)
 });
 box(d,H-.344,d,2.161,.419,2.161,cream,FLAGS);
 solid(d,y-1.44,d,1.831,H-y+1.563,1.831);
 at(d,y+1.21,d,PI*.25,()=>{
  box(0,.278,.93,.673,.153,.591,ebonyStone,FLAGS);
  lamp(0,.39,.939,1.676);
 });
}
function watchChain(){
 // The counterweight and hanging bell above the intersection.
 box(0,9.602,0,2.807,.31,.271,walnut,OAK);
 eachSide(k=>{
  box(k*1.261,9.144,0,.214,1.829,.319,walnut,OAK);
  beam([k*1.266,9.598,0],[k*2.156,10.497,0],.163,brass,GILT)
 });
 tideBell(0,7.913,0,1.091,0xb39353,26);
 around(0,0,0,0,8,i=>{
  let r=2.281;
  rod([0,10.414,2.987],[0,6.943,r],.031,iron,5);
  rod([0,7.01,r],[0,7.6,r],.043,brass,5,.043,GILT);
  lamp(0,6.701,r,1.457,i%4===0);
 });
 loop(0,7.064,0,2.279,.067,brass,27,GILT);
 loop(0,7.5,0,2.279,.035,brass,27,GILT);
 light(0,4.573,0,10,[3.26,1.822,.883])
}
function fiveWays(){
 tile(crossingX,crossingZ);
 at(crossingX,crossingY,crossingZ,crossingYaw,()=>{
  around(0,0,0,0,4,watchVault);
  watchCap();watchChain();
  exhibit(.472,1.087,.539,'The four watches','The boy who winds the clock has marked the night watch with two little moons. He gets paid double after dark.','fiveWays');
 })
}
function crossingDial(){
 storyPanel('The Five Ways','Beneath the clock','Choose a watch to wait for under the arches. When the bell sounds, the markets change hands and the streets fill again.',[
  ...[3,0,1,2].map(i=>[sunpresets[i].name+(i===day?'   ·   Now':''),()=>{
   day=i;watchFraction=0;shadowDay=-1;changeShift();clipSound('cloth-2',.21,{pan:-.32,rate:.87});resumeGame()
  }]),['Keep walking',resumeGame]
 ])
}
