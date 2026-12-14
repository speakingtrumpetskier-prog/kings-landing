// The public reservoir has no scene change. Two excavated stairs run under
// the streets on either side of Pigrun Alley. U is distance north of the quay origin.
const waterPiers=[70,96],basinStone=0x978979,basinBrick=0x9e6049,drainFace=0xb19774;
const poolSurface=1.875,poolFloor=1.672,poolWalk=2.018,landingBase=3.058;
const cascadeFlights=[[38,42.42,15],[42.42,43.43,1],[43.43,49.145,19],[49.145,52,1],[52,60,16],[60,62,1],[62,66.36,6],[66.36,68,1]];
function trenchCell(x,z){
 return (x===68||x===70||x===94||x===96)&&z>=-48&&z< -38||(x===94||x===96)&&z>=-66&&z< -56
}
function cisternInside(x,y,z){
 if(z> -38||z< -110.58||x<65.31||x>106.51)return false;
 if(z<=-68)return y>.33&&y<land(x,z)-1.741;
 return (abs(x-70)<2.189||abs(x-96)<2.189)&&y>1&&y<land(x,z)-.521
}
function stairBase(X,x,u){
 if(u<42.42)return mix(land(x,-38)+.034,10.165,(u-38)/4.42);
 if(u<43.43)return 10.165;
 if(u<49.145)return mix(10.165,6.284,(u-43.43)/5.715);
 if(u<52)return 6.284;
 if(u<60)return mix(6.284,4.059,(u-52)/8);
 if(u<62)return 4.059;
 if(u<66.36)return mix(4.059,landingBase,(u-62)/4.36);
 return landingBase
}
function waterLevel(x,u){
 // The high ledge leads into a single broad stair. Narrow paths over
 // the submerged floor stand just proud of the water. Both are walkable.
 if(u<74)return landingBase;
 if(dd(x,u,86,91.6)<4.45**2)return poolFloor;
 if(u<78.287)return mix(landingBase,poolWalk,min(1,(u-74)*.25));
 return (abs(x-70)<=1.205||abs(x-86)<=1.677||abs(x-102)<=1.205||abs(u-80)<=1.714||abs(u-102)<=1.475||u>107.364||dd(x,u,86,91.6)<5.782**2)?poolWalk:poolFloor
}
function atBasin(x,u,from){
 if(x<65.98||x>106.02||u<38||u>110.014)return;
 if(u>=68){
  if(from<land(x,-u)-2.517)return waterLevel(x,u);
  return
 }
 let X=abs(x-70)<2.032?70:abs(x-96)<2.032?96:0;
 if(!X)return;
 if(u<48||X===96&&u>56&&u<66||from<land(x,-u)-2.04)return stairBase(X,x,u)
}
function drainSteps(X){
 const I=1.871,w=1.897,center=X===70;
 tile(X,-53,0);
 // Exactly match the two-metre terrain cuts at the top of the stairs.
 for(let [a,b,n] of cascadeFlights){
  let p=(x,y,u)=>[x,y,-u],d=(b-a)/n;
  let edges=a===38?[X-2,X,X+2]:[X-2,X+2];
  for(let j=0;j<n;j++){
   let u=a+d*j,v=u+d;
   let shade=tint(0xc5aa83,roll(.73,1.153));
   for(let i=1;i<edges.length;i++){
    let l=edges[i-1],r=edges[i],z=n>1?mix(u,v,.031):u;
    let L=stairBase(X,l,z),R=stairBase(X,r,z),A=stairBase(X,l,v),B=stairBase(X,r,v);
    quad(p(l,L,u),p(r,R,u),p(r,R,v),p(l,L,v),shade,FLAGS,undefined,undefined,.91,.886,.019*i,j*.086);
    if(n>1){
     quad(p(l,A-.039,v),p(r,B-.039,v),p(r,R,v),p(l,L,v),tint(shade,.863),STONE);
     for(let s of [l,r])quad(p(s,5.74,v),p(s,5.74,u),p(s,s===l?L:R,u),p(s,s===l?L:R,v),basinStone,STONE)
    }
    if(n>1)detail(1,()=>{let tone=j%4?0xe6ca95:0xa77641;
     quad(p(l,L+.008,v-.051),p(r,R+.008,v-.051),p(r,R+.009,v),p(l,L+.009,v),tone,FLAGS)
    })
   }
  }
 }
 // Retaining walls and continuous stone edging above the two cuts.
 const openAt=u=>u<48||!center&&u>56&&u<66;
 for(let s of [-1,1]){
  let x=X+2*s;
  for(let j=38;j<68;j+=2){
   let height=u=>openAt(j+.26)?land(x,-u):min(land(x,-u)-.168,10.348);
   let a=j,b=j+2,p=(u,h=0,r=0)=>[x+s*r,height(u)+h,-u];
   let above=openAt(j+.331);
   let A=height(a),B=height(b);
   let y=min(stairBase(X,x,b)-.701,min(A,B)-1);
   // Keep UVs at one scale on the inside wall.
   const inset=above?.14:.12;
   function cutPoint(u,t){return [x-s*inset,t,-u]}
   let q=(u,h=0)=>cutPoint(u,height(u)+h);
   let a0=cutPoint(a,y),a1=cutPoint(b,y),a2=q(b,.012),a3=q(a,.012);
   let f=meter[STONE],col=tint(basinStone,roll(.963,1.087));
   tri(a0,a1,a2,col,STONE,[a/f,-y/f,b/f,-y/f,b/f,-a2[1]/f]);
   tri(a0,a2,a3,col,STONE,[a/f,-y/f,b/f,-a2[1]/f,a/f,-a3[1]/f]);
   if(above){
    quad(q(a,-.009),q(b,-.009),q(b,.622),q(a,.622),drainFace,STONE);
    quad(p(a,-.161,.18),p(b,-.161,.18),p(b,.646,.18),p(a,.646,.18),drainFace,STONE);
    quad(p(a,.638,.18),p(b,.638,.18),q(b,.629),q(a,.629),drainFace,STONE);
    for(let i=0;i<5;i++){
     let lo=a+.4*i,hi=lo+.393;
     let top=(u,r,h)=>[x+s*r,land(x,-u)+h,-u];
     quad(top(lo,-.232,.754),top(hi,-.232,.754),top(hi,.24,.754),top(lo,.24,.754),cream,FLAGS);
     for(let k of [-.231,.24])quad(top(lo,k,.612),top(hi,k,.612),top(hi,k,.754),top(lo,k,.754),cream,FLAGS)
    }
    box(x,A-.261,-j,.438,1.19,.477,drainFace,STONE);
    box(x,A+.85,-j,.535,.158,.552,0xeac291,FLAGS);
    if(j===38&&s<0||j===46&&s>0||j===60&&s<0){
     lamp(x,A+1.003,-j,1.51,true)
    }
   }
   let top=max(A,B)+(above?.841:-.58);
   if(above)top=max(top,y+1.128);
   solid(x,y,-(a+b)/2,.339,max(.222,top-y),2.014);
   if(!above){
    let V=(u,e,l)=>[X+e,land(X,-u)-l,-u];
    // Hide the rough underside of the street above the passage.
    let y=min(10.213,min(A,B)-.074);
    if(s===1)box(X,y,-(a+1),4.12,.277,2.08,basinStone,STONE);
   }
   detail(1,()=>{
    for(let i=0;i<4;i++){
     let u=j+.5*i,t=stairBase(X,x,u);
     let Q=(a,h)=>[X+s*1.718,stairBase(X,x,a)+h,-a];
     rod(Q(u,.78),Q(u+.5,.78),.051,0x8a582b,7);
     if(!i||i===2){
      box(x-s*.278,t-.307,-u,.103,1.132,.091,walnut,OAK);
      rod(Q(u,.63),[x,t+.509,-u],.046,bronze,5);
      box(x-s*.282,t+.665,-u,.127,.053,.127,brass)
     }
    }
   })
  }
 }
 let roof=u=>u<=48?10.121:u<56?10.646:10.326;
 // Fill the rising earth at each bridge edge. The cap follows the street.
 for(let u of (center?[48]:[48,56,66])){
  let s=u===56?1:-1;
  for(let x of [X-2,X]){
   let P=(x,h,t=0)=>[x,land(x,-u)+h,-u+s*t];
   quad([x,9.941,-u+s*.037],[x+2,9.941,-u+s*.037],P(x+2,.584,.037),P(x,.584,.037),drainFace,STONE);
   quad(P(x,-.028,-.366),P(x+2,-.028,-.366),P(x+2,.66,-.366),P(x,.66,-.366),drainFace,STONE);
   quad(P(x,.662,-.37),P(x+2,.662,-.37),P(x+2,.662,.084),P(x,.662,.084),cream,FLAGS);
   for(let i=0;i<6;i++){
    let a=x+i/3,b=a+.326;
    quad(P(a,.662,-.393),P(b,.662,-.393),P(b,.662,.121),P(a,.662,.121),cream,FLAGS);
    quad(P(a,.513,.079),P(b,.513,.079),P(b,.664,.079),P(a,.664,.079),cream,FLAGS)
   }
   solid(x+1,min(land(x,-u),land(x+2,-u))-.423,-u-s*.136,2.032,2,.372)
  }
  for(let x of [X-2,X+2]){
   let h=land(x,-u);
   box(x,h-.179,-u,.476,1.136,.486,drainFace,STONE);
   box(x,h+.907,-u,.613,.155,.628,cream,FLAGS)
  }
 }
}
function reservoir(){
 fixed(4963,()=>{
  for(let X of waterPiers){drainSteps(X);fixed(171+X,()=>markWaterCut(X))}
  fillingCistern=true;tile(86,-89);tankHouse();cisternVaults();reservoirLights();bellWorks();sluiceWorks();littleSound();
  fillingCistern=false
 })
}
function tankHouse(){
 box(86,1.24,-89,40.4,poolFloor-1.24,42.18,0x524939,FLAGS);
 box(86,1.566,-71,40.36,landingBase-1.566,6.018,basinBrick,FLAGS);
 for(let i=0;i<8;i++){
  let y=mix(landingBase,poolWalk,i/8);
  box(86,1.611,-74-.5*(i+.5),40.36,y-1.611,.5,drainFace,FLAGS)
 }
 for(let x of [70,102])box(x,1.667,-94,2.41,poolWalk-1.667,32.02,drainFace,FLAGS);
 for(let [a,b] of [[77.99,86.91],[96.29,110]])box(86,1.667,-(a+b)/2,3.354,poolWalk-1.667,b-a,drainFace,FLAGS);
 for(let [u,d] of [[79.866,3.696],[102,2.95],[108.682,2.636]])box(86,1.661,-u,40.4,poolWalk-1.659,d,drainFace,FLAGS);

 for(let x of [65.86,106.14])wall(x,1.411,-89,.59,10.525,42.68,basinStone,STONE);
 wall(86,1.41,-110.11,40.6,10.693,.674,basinStone,STONE);
 for(let [a,b] of [[65.87,68.131],[71.869,94.131],[97.869,106.131]])wall((a+b)/2,1.418,-67.892,b-a,8.686,.749,basinStone,STONE);
}

// The Lantern Cut is open through the middle. Its room at the head of the cut
// was once the platform of a weighhouse. Dry Stair is a ribbed stone tunnel.
function markWaterCut(X){
 let east=X>74;
 tile(X,-51);
 const h=(u,x=X)=>stairBase(X,x,u);
 const salt=0xc6a57b,ochre=0x975932,sea=0x486c6c;
 let c=east?ochre:sea;
 // Trim follows the downward slope even at the split landings.
 for(let [a,b] of cascadeFlights)for(let s of [-1,1]){
  let x=X+s*1.844;
  let P=(u,h0,d=0)=>[x-s*d,h(u,x)+h0,-u];
  for(let [t,w,k] of [[1.296,.159,c],[1.248,.032,bronze],[1.472,.031,salt]]){
   quad(P(a,t),P(b,t),P(b,t+w),P(a,t+w),k,STONE);
  }
  beam(P(a,1.511,.039),P(b,1.511,.039),.065,brass);
  beam(P(a,.221,.01),P(b,.221,.01),.193,wellVaultSkin,STONE)
 }
 const doorway=(u,top)=>{
  let y=h(u)-.128;
  arch(X,y,-u,3.219,top-y,.24,.316,c,STONE,16,.821);
  arch(X,y,-u,3.441,top-y+.083,.141,.341,salt,FLAGS,16,.821);
  for(let s of [-1,1]){
   let x=X+1.706*s,t=top-1.363;
   for(let [a,b,w] of [[t-.127,.062,.355],[t-.251,.099,.315],[t-.023,.109,.381],[y+.503,.164,.333]]){
    box(x,a,-u,w,b,w+.097,salt,FLAGS)
   }
   ball(x,t-.322,-u+.187,.06,.106,.063,brass,7,4,GILT);
   ball(x,t-.322,-u-.185,.062,.098,.066,brass,7,4,GILT)
  }
 };
 for(let u of east?[48.215,52,55.774,66.231]:[48.215,52,55.774,59.373,63.361,66.231])doorway(u,u<57?9.797:mix(9.749,8.569,(u-57)/10));
 for(let s of [-1,1])at(X+1.842*s,0,-49.857,-PI*s/2,()=>{
  let y=8.036;
  archFill(0,y,0,2.085,1.816,0x423829,STONE);
  arch(0,y,.018,2.084,1.817,.111,.099,c,STONE,9,.72);
  for(let x of [-.798,-.536,-.259,0,.259,.536,.798])box(x,y,.032,.033,.733+sqrt(1-x*x),.042,iron);
  box(0,y-.01,.076,2.421,.17,.273,salt,FLAGS);
  hangingLight(0,y+1.692,.398,.957,.87,brass,true);
  beam([0,y+1.653,.016],[0,y+1.659,.506],.076,bronze)
 });
 for(let u of [48,56])at(X,0,-u,u===48?0:PI,()=>{
  box(0,9.743,.076,3.76,.263,.285,drainFace,STONE);
  box(0,9.93,.079,3.773,.1,.362,salt,FLAGS);
  if(u===56&&!east)return;
  for(let i=-3;i<=3;i++){
   let r=i?.149:.432;
   tideStar(i*.559,10.52-max(0,abs(i)-1)*.109,.132,r,east?7:4,salt,c);
  }
 });
 // Warm sconces near the bottom contrast with the open sky.
 for(let s of [-1,1])at(X+1.84*s,0,-63.94,-s*PI/2,()=>{
  let y=5.132;
  brazierWall(0,y,0,.946);
  box(0,y+.285,.016,.484,.863,.091,c,STONE);
  tideStar(0,y+1.423,.064,.329,east?7:4,paleMetal,c)
 });
 if(east){
  // A timber beam with a worn-off pulley over the light shaft.
  for(let u of [57.068,61.77,65.07]){
   let y=min(land(X-2,-u),land(X+2,-u))-.443;
   box(X,y,-u,4.133,.272,.243,walnut,OAK);
   for(let s of [-1,1]){
    let t=X+s*1.671;
    box(t,y-1.306,-u,.328,1.543,.384,walnut,OAK);
    beam([t,y-1.128,-u],[X+s*.58,y+.029,-u],.229,walnut,OAK);
    for(let j of [0,.919,1.157])box(t,y-j,-u,.376,.077,.436,bronze);
    if(u<64)at(X+1.736*s,y+.111,-u,-s*PI/2,()=>vineFall(0,0,0,1.941,2.513,0xffc86b,.64))
   }
   let v=roll(-.566,.525);
   torus(X+v,y-.251,-u,.294,.038,bronze,12);
   rod([X+v,y-.249,-u-.047],[X+v,y-.252,-u+.047],.284,oak,11,.284,OAK,3);
   rod([X+v-.271,y-.188,-u],[X+v-.273,y-2.004,-u],.036,brass,6);
   cord([X+v+.277,y-.239,-u],[X+1.83,y-1.251,-u],.424,.031,bronze);
   hangingLight(X+v-.273,y-1.945,-u,1.021,1.122);
   light(X,7.591,-u,6.819,[.267,.639,.79],false)
  }
  vineFall(X,min(land(X-2,-66),land(X+2,-66))-.069,-65.877,3.32,1.942,0,.78)
 }else{
  // Four shallow groins beneath a cellar occupied by a copper worker.
  for(let u of [53.936,57.473,61.373,64.813]){
   let h=u<56?8.403:7.644;
   groin(X,h,-u,3.772,u>63?3.17:4.062,1.21,basinStone,salt);
   if(u>56)hangingLight(X,h+1.179,-u,clamp(h+1.179-stairBase(X,X,u)-3.113,.638,2.245),.947,bronze);
   for(let s of [-1,1])at(X+1.826*s,0,-u,-s*PI/2,()=>{
    let y=h-1.007;
    archFill(0,y-.286,0,1.889,1.861,c,STONE,9,.677);
    arch(0,y-.285,.02,1.889,1.861,.153,.13,salt,STONE,11,.677);
    tideStar(0,y+.559,.043,.539,4,brass,c);
    seamDrip(.513,y+.031,.066,.121,1.015)
   })
  }
 }
}
function seamDrip(x,y,z,w,h){
 for(let k=0;k<9;k++){
  let r=roll(.24,1),t=h*roll(.32,1),a=x+w*roll(-1,1);
  tri([a,y,z],[a+.081*r,y,z],[a+.026,y-t,z],tint(wellVaultPatina,roll(.59,.887)),STONE)
 }
}
