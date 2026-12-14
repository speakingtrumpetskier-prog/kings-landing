// The great hall and the people who maintain it use the same physical volume.
// All heights here are world heights, including the three exposed stair flights.
const inlayBlue=0x225661,tealPatina=0x3f7e76,driedOak=0x83523b,pitchOak=0x51322a,sunBrass=0xd6a75b;
const flyBase=52,flyStall=60.61,flyTurn=67.655,flyRoof=74.7,flyBridge=78.57;
const loftSurfaces=[],loftDoors=[],loftStops=[],loftStairs=[];

function deckRegister(p,section){
 p.tenement=true;p.loftSection=section;loftSurfaces.push(p);return p
}
function loftyFloor(x,y,z,w,d,col=driedOak,m=OAK,th=.32,zone='roof'){
 return deckRegister(floorslab(x,y,z,w,d,col,m,th),zone)
}
function brassFillet(a,b,d=.037,col=sunBrass){
 rod(a,b,d,col,7,d,GILT)
}
// Rails follow the tangent of each stair, using two rails and a carved X brace.
// The physical barrier follows the same slope without closing off the floor below.
function passageRail(x,y,z,X,Y,Z,type=0,w=.143){
 let dx=X-x,dz=Z-z,l=hypot(dx,dz),dh=Y-y;
 if(l<.08)return;
 let n=max(1,ceil(l/(type===2?2.33:1.84))),step=l/n;
 let cap=type===1?0x825437:type===2?inlayBlue:0x50362c;
 at(x,y,z,atan2(-dz,dx),()=>{
  let A=[0,.053,0],B=[l,dh+.053,0];
  beam(A,B,w*1.19,cap,OAK);
  beam([0,1.052,0],[l,dh+1.052,0],w*.936,cap,OAK);
  brassFillet([0,1.116,0],[l,dh+1.116,0],.0275);
  if(type===2)beam([0,.879,0],[l,dh+.879,0],.061,sunBrass,GILT);
  for(let j=0;j<=n;j++){
   const h=dh*j/n,u=step*j;
   box(u,h-.044,0,w,1.192,w,cap,OAK);
   detail(2,()=>{
    for(let y of [.177,.927,1.102])box(u,h+y,0,w+.048,.061,w+.048,sunBrass,GILT);
    if(!j||j===n)lathe(u,h+1.149,0,[[0,.058],[.072,.102],[.139,.052],[.196,.011]],8,brass,GILT)
   });
   if(j===n)break;
   const Y=h+dh/n;
   if(!type){
    for(let k of [.42,.793])rod([u,h+k,0],[u+step,Y+k,0],.024,0xa87f52,5,.024)
   }else{
    detail(1,()=>{
     for(let s of [-1,1]){
      let off=.024*s;
      beam([u,h+(s<0?.197:.936),off],[u+step,Y+(s<0?.936:.197),off],.059,type===1?0xbd8959:tealPatina,OAK)
     }
     let v=(h+Y)*.5;
     ball(u+.5*step,v+.561,0,.098,.098,.093,brass,7,4,GILT)
    })
   }
  }
  let K=dh?ceil(l/.66):1;
  for(let i=0;i<K;i++)solid((i+.5)*l/K,min(dh*i/K,dh*(i+1)/K)-.087,0,l/K+.014,1.22+abs(dh)/K,w)
 })
}
// Clear, slender steps over a usable space. The underside is planked independently.
function openFlight(x,y,z,X,Y,Z,width,zone='roof',skin=0,rail=3){
 let dx=X-x,dz=Z-z,l=hypot(dx,dz),h=Y-y;
 let n=ceil(h/(skin===1?.17:.183)),r=h/n,d=l/n;
 const c=skin===1?0xf3dbc2:skin===2?0xc3955e:0xcb945d,mat=skin===1?FLAGS:OAK;
 const right=[-dz/l,dx/l];
 loftStairs.push({x,y,z,X,Y,Z,n,width,zone,l});
 at(x,y,z,atan2(-dz,dx),()=>{
  for(let j=0;j<n;j++){
   let u=(j+.5)*d,v=(j+1)*r;
   box(u,v-.226,0,d+.009,.226,width,c,mat,.775,32);
   box(u-.49*d,v-.061,0,.071,.059,width+.026,skin===1?ivory:0xe3bd89,mat,.97,32);
   if(j%6===0)box(u-.487*d,v-.149,0,.038,.061,width*.91,skin===1?inlayBlue:sunBrass,skin===1?0:GILT);
   detail(2,()=>{
    eachSide(k=>{
     box(u,v-.011,k*(width*.5-.284),d+.014,.014,.079,skin===1?inlayBlue:0x7d4328,mat);
     if(j%3===0)drum(u,v+.002,k*(width*.5-.445),.046,.006,6,brass,GILT)
    })
   })
  }
  let w=width*.5;
  quad([0,-.221,-w],[l,h-.221,-w],[l,h-.221,w],[0,-.221,w],skin===1?0xead4bc:0x9f754c,skin===1?STONE:OAK,l/2.6,width/2.6,.772);
  for(let t of [-1,0,1])beam([0,-.204,t*(w-.101)],[l,h-.204,t*(w-.101)],t===0?.23:.304,skin===1?cream:pitchOak,skin===1?STONE:OAK);
  deckRegister(walkPlane(l*.5,y-y,0,l+.012,width,h,1),zone)
 });
 for(let s of [-1,1])if(rail&(s===1?1:2)){
  let u=right[0]*(width/2-.069)*s,v=right[1]*(width/2-.069)*s;
  passageRail(x+u,y,z+v,X+u,Y,Z+v,skin||1)
 }
}
// Split one of the buttress bays. Leave the remaining five pairs of tall windows intact.
function hallFlank(s){
 const hole=s===1?8:-8;
 for(let [a,b] of [[-30.22,hole-2.31],[hole+2.31,30.22]]){
  wall(15.58*s,0,(a+b)/2,1.18,22.12,b-a,roseStone,RED)
 }
 at(15.58*s,0,hole,s*PI/2,()=>{
  wall(0,0,0,4.62,arcadeH,1.18,roseStone,RED);
  gateway(0,arcadeH,0,4.62,22.12-arcadeH,1.18,2.49,3.83,roseStone,RED,ivory,14,1.13);
  loftyFloor(0,arcadeH,0,2.56,2.17,cream,FLAGS,.158,'throat');
  at(0,arcadeH,-.687,PI,()=>{
   arch(0,0,0,2.76,4.08,.146,.18,sunBrass,GILT,15,1.18);
   for(let a of [-1,1]){
    light(a*1.02,1.81,.033,3.6,[1.14,.64,.27],false);
    pillar(a*1.386,0,.016,.113,2.46,inlayBlue,FLAGS,9)
   }
   fanShell(0,4.39,.09,.54);
   for(let i=0;i<7;i++)carpet(0,.021,.079+i*.47,i%2?.73:1.05,.068,i%2?inlayBlue:brass,i%2?0:GILT)
  });
  arch(0,arcadeH,.656,2.691,4.136,.253,.243,ivory,FLAGS,16,1.22)
 })
}
function fanShell(x,y,z,k=1){
 at(x,y,z,0,()=>{
  for(let i=-5;i<=5;i++){
   let a=i*.207;
   let b=[.68*sin(a),.69*cos(a)-.11,.111*cos(a)];
   let v=[.397*sin(a),.34*cos(a)-.061,.161*cos(a)];
   sweepLine([[0,-.183,0,.541],v,[...b,.73]],5,5,.067,.06,tint(0xd9b269,.962+.124*cos(a*14)),GILT);
   ball(...b,.048,.052,.044,i%2?brass:cream,5,3,GILT)
  }
  ball(0,-.156,.074,.158,.134,.074,tealPatina,9,5,GILT)
 },k)
}
function royalPost(x,y,z,h,r=.27){
 let limestone=0xf8d7b0;
 lathe(x,y,z,[[0,r*1.63],[.18,r*1.63],[.263,r*1.238],[.448,r*1.07],[.531,r],[h-.622,r*.828],[h-.55,r*.967],[h-.415,r*1.163],[h-.331,r*1.34],[h-.107,r*1.42],[h,r*1.63]],12,limestone,FLAGS);
 solid(x,y,z,r*2.31,h,r*2.31);
 detail(2,()=>{
  for(let q of [.28,.55,h-.655,h-.261])drum(x,y+q,z, q===h-.261?r*1.48:r*1.118,.062,12,brass,GILT);
  for(let j=0;j<8;j++){
   let a=TAU*j/8;
   rod([x+sin(a)*r*.95,y+.516,z+cos(a)*r*.95],[x+sin(a)*r*.8,y+h-.629,z+cos(a)*r*.8],r*.059,0x9b7553,5,r*.046)
  }
 })
}
function lowerBoardwalk(){
 tile(195,113);
 // The street is kept open under the upper half of the first run.
 openFlight(185,flyBase,114.58,199.7,flyStall,114.58,3.43,'lace',1);
 for(let i=0;i<16;i++){
  let u=(i+.5)/16,h=8.61*u;
  if(h<2.481){
   box(185+14.7*u,51.95,114.58,.923,h+.006,3.42,roseStone,RED);
   solid(185+14.7*u,51.95,114.58,.923,max(.025,h-.188),3.42)
  }
 }
 for(let i=0;i<3;i++){
  let X=191.34+3.327*i,Y=(X-185)*8.61/14.7-.215;
  eachSide(s=>{
   let z=114.58+1.515*s;
   royalPost(X,52,z,Y,.194);
   beam([X,51.82+Y,z],[X+1.77,52.767+Y,z],.206,cream,STONE);
   if(i!==0)beam([X,51.82+Y,z],[X-1.76,50.791+Y,z],.208,cream,STONE)
  })
 }
 for(let s of [-1,1]){
  let z=114.58+1.68*s;
  box(185.138,52,z,.58,1.13,.655,inlayBlue,FLAGS);
  solid(185.138,52,z,.58,1.13,.655);
  lamp(185.138,53.16,z,.928,true);
  at(185.469,52.673,z,-PI/2,()=>fanShell(0,0,0,.484));
  for(let i=1;i<4;i++){
   const u=i/4;
   let p=[185+14.7*u,52+8.61*u,z];
   lamp(p[0],p[1]+1.114,p[2],.63,true);
   if(i===2)light(p[0],p[1]+1.477,p[2],5.31,[1.21,.59,.273],true)
  }
 }
 for(let [x,z] of [[199.913,108.71],[199.913,116.946],[204.047,108.718],[204.047,116.946]]){
  royalPost(x,52,z,8.48,.331);
  if(x>201)royalPost(x,flyStall,z,14.009,.183)
 }
 loftyFloor(202,flyStall,112.687,4.64,9.319,ivory,FLAGS,.376,'lace');
 loftyFloor(202,flyRoof,112.687,4.64,9.319,0xd9ad85,FLAGS,.379,'lace');
 for(let y of [flyStall,flyRoof]){
  passageRail(199.797,y,117.217,204.219,y,117.217,2);
  passageRail(199.797,y,108.431,199.797,y,y===flyStall?112.893:117.199,2);
  if(y===flyStall){
   passageRail(199.797,y,116.29,199.797,y,117.199,2);
   passageRail(204.272,y,112.55,204.272,y,117.199,2);
  }else{
   passageRail(204.272,y,108.431,204.272,y,113.386,2)
  }
  for(let z of [109.06,110.818,112.576,114.334,116.092]){
   at(202,y+.009,z,PI*.25,()=>{
    carpet(0,0,0,1.094,1.094,inlayBlue,FLAGS);
    carpet(0,.007,0,.951,.951,brass,GILT);
    carpet(0,.014,0,.878,.878,ivory,FLAGS);
    for(let i=0;i<8;i++){
     let a=i*PI/4;tri([0,.019,0],[.39*sin(a-.148),.019,.39*cos(a-.148)],[.39*sin(a+.148),.019,.39*cos(a+.148)],i%2?inlayBlue:tealPatina)
    }
   })
  }
  at(202,y,116.91,PI,()=>{
   for(let k of [-1,1])lamp(k*1.65,1.12,0,.916,true)
  })
 }
 openFlight(204.305,flyStall,110.834,220.305,flyTurn,110.834,3.466,'lace',2);
 openFlight(220.305,flyTurn,115.131,204.305,flyRoof,115.131,3.466,'lace',2);
 loftyFloor(222.222,flyTurn,113.04,3.86,8.192,ivory,FLAGS,.436,'lace');
 passageRail(220.297,flyTurn,109.071,224.037,flyTurn,109.071,2);
 passageRail(224.037,flyTurn,109.071,224.037,flyTurn,117.01,2);
 passageRail(220.297,flyTurn,117.01,224.037,flyTurn,117.01,2);
 // A deep arcade in cool green, full of sunlight when viewed from the kitchen yard.
 tile(217,111);
 const pillars=[204.137,209.12,214.19,219.21,224.12];
 eachSide(k=>{
  let Z=k>0?117.267:108.747;
  for(let i=1;i<pillars.length;i++){
   let x=pillars[i],a=pillars[i-1],span=x-a;
   royalPost(x,52,Z,8.114,.272);
   royalPost(x,60.13,Z,9.251,.229);
   let ceiling=77.884-(x-204.137)*.19;
   royalPost(x,69.41,Z,ceiling-69.41,.201);
   let mid=(a+x)/2;
   box(mid,59.848,Z,span+.04,.382,.63,redLight,RED);
   if(k>0)arch(mid,52.381,Z,span-.51,7.474,.321,.541,cream,STONE,11,1.19);
   if(k>0){
    arch(mid,69.39,Z,span-.47,ceiling-69.46,.248,.379,inlayBlue,FLAGS,13,1.06);
    at(x,ceiling-.607,Z+.28,0,()=>fanShell(0,0,0,.607))
   }
   if(k>0&&i%2===1){
    at(x,68.75,Z+.401,0,()=>pennon(0,0,0,1.628,6.36,inlayBlue,cream))
   }
   if(k>0){
    beam([a,77.98-(a-204.137)*.19,Z],[x,ceiling+.1,Z],.254,oak,OAK);
    beam([a,77.62-(a-204.137)*.19,Z],[x,ceiling-.27,Z],.149,sunBrass,GILT)
   }
  }
 });
 for(let X of [220.46,223.899]){
  eachSide(k=>{
   let z=113.04+3.55*k;
   royalPost(X,52,z,15.309,.286)
  })
 }
 for(let z of [109.87,116.105])lamp(223.848,68.841,z,.778,true);
 // Open-rafter roof. A ribbon of sunlight falls down the central slot.
 for(let i=0;i<17;i++){
  let x=200.061+i*1.482,y=min(78.38,78.26-(x-204.137)*.189);
  beam([x,y,108.22],[x,y,118.077],.219,pitchOak,OAK);
  for(let k of [-1,1]){
   let z=k===1?117.62:108.64;
   beam([x,y,z],[x,y+1.291,113.123],.149,driedOak,OAK)
  }
  if(i>2&&i%3===2)lamp(x,y-.967,113.063,1.143,true)
 }
 for(let k of [-1,1]){
  let pt=(x,v)=>[x,min(78.64,78.548-(x-204.137)*.189)+1.246*v,113.123+k*(4.911-4.369*v)];
  for(let [l,r] of [[199.193,203.7],[203.7,224.891]]){
   quad(pt(l,0),pt(r,0),pt(r,1),pt(l,1),0xab8461,TILE,(r-l)/3.27,1.593);
   beam(pt(l,0),pt(r,0),.168,inlayBlue,FLAGS)
  }
 }
}

function archFrameOfLight(side,doorOpen=false){
 const z=92+15.737*side;
 tile(210,z);
 const center=side>0?202:218;
 for(let j=0;j<7;j++){
  let x=186+j*8;
  if(x===center&&(doorOpen||side>0)){
   gateway(x,flyRoof,z,8,4.879,.642,2.617,3.66,redLight,RED,cream,14,1.066);
   for(let s of [-1,1])at(x,flyRoof,z+.436*s,s>0?0:PI,()=>{
    arch(0,.022,0,2.747,3.871,.193,.213,sunBrass,GILT,17,1.151);
    eachSide(k=>{
     box(k*1.98,0,0,.422,4.246,.548,ivory,STONE);
     lamp(k*1.988,2.237,.346,.86,true);
    })
   });
   loftyFloor(x,flyRoof,z,3.068,1.977,ivory,FLAGS,.297);
  }else{
   // Paired lancets with open sky between shaped mullions.
   wall(x,flyRoof,z,8,.986,.55,roseStone,RED);
   box(x,flyRoof+.903,z,8.034,.142,.822,inlayBlue,FLAGS);
   for(let s of [-1,1]){
    let X=x+s*1.96;
    at(X,flyRoof+.986,z,0,()=>{
     gateway(0,0,0,3.98,3.894,.532,3.185,3.237,roseStone,RED,ivory,11,1.049);
     eachSide(k=>{
      at(0,0,k*.321,k<0?PI:0,()=>{
       arch(0,0,0,3.19,3.268,.112,.169,0xeed5a6,STONE,12,1.071);
       for(let t of [-1,1])arch(.772*t,0,0,1.398,2.434,.102,.157,cream,STONE,9,1.28);
       torus(0,2.684,0,.446,.068,sunBrass,14,GILT);
       for(let t=0;t<4;t++)torus(.207*sin(t*PI/2),2.684+.207*cos(t*PI/2),.016,.177,.026,cream,8,FLAGS);
      })
     });
     rod([0,.02,0],[0,1.669,0],.084,ivory,7,.063,FLAGS)
    })
   }
  }
  let centre=x-4;
  wall(centre,flyRoof,z,.58,4.87,1.05,ivory,FLAGS);
  box(centre,flyRoof+4.22,z,.96,.404,1.398,inlayBlue,FLAGS);
  box(x,flyRoof+4.6,z,8.01,.43,1.039,redLight,RED);
  if(j%2)detail(1,()=>{
   at(centre,flyRoof+4.588,z+side*.61,side>0?0:PI,()=>fanShell(0,0,0,.7))
  })
 }
 for(let [x,w] of [[181,2.53],[239,2.59]])wall(x,flyRoof,z,w,4.82,.647,roseStone,RED);
 box(210,flyRoof+4.97,z,61.1,.18,1.63,paleRose,STONE)
}
function roofEye(side){
 const X=210+side*29.771;
 tile(X,92);
 at(X,flyRoof,92,side>0?-PI/2:PI/2,()=>{
  const y=6.09,r=4.901;
  // An open wheel of traceried stone. Ray lines terminate exactly on the gable.
  const angle=Math.atan2(5.07-y,16),low=atan2(.011-y,16);
  const turn=a=>(a+TAU)%TAU;
  let spans=[PI/2,turn(angle),PI-angle,turn(low),PI-low];
  for(let i=0;i<72;i++)spans.push(i*PI/36);
  spans.sort((a,b)=>a-b);spans.push(TAU);
  const edge=(a,z)=>{
   let cs=abs(cos(a)),sn=sin(a),q=min(16/max(cs,.001),(16.02-y)/max(.0001,sn+.684*cs),y/max(.0001,-sn));
   return [q*cos(a),y+q*sn,z]
  };
  let eye=(a,z)=>[r*cos(a),y+r*sin(a),z];
  for(let j=0;j<spans.length-1;j++){
   let a=spans[j],b=spans[j+1];
   if(abs(a-b)<.0001)continue;
   for(let k of [-1,1]){
    let h=.438*k;
    quad(eye(a,h),eye(b,h),edge(b,h),edge(a,h),k===1?0xbf8870:redLight,RED,r*(b-a)/3.88,1.904,.83,.996);
   }
   quad(eye(a,-.438),eye(a,.438),eye(b,.438),eye(b,-.438),cream,FLAGS);
  }
  // Ground-level collision, full height at the window sill. No invisible floor outside.
  solid(0,0,0,32,15.22,.87);
  for(let k of [-1,1])at(0,y,.5*k,k>0?0:PI,()=>{
   for(let [radius,breadth,c,m] of [[5.468,.179,inlayBlue,FLAGS],[5.151,.242,ivory,STONE],[4.936,.083,brass,GILT],[4.779,.104,tealPatina,FLAGS],[3.729,.117,cream,STONE],[1.122,.105,brass,GILT],[.946,.044,cream,STONE]]){
    torus(0,0,0,radius,breadth,c,48,m)
   }
   for(let i=0;i<16;i++){
    let a=i*PI/8,t=a+PI/16,rad=i%4===0?.121:.058;
    let p=(a,r,h=.014)=>[cos(a)*r,sin(a)*r,h];
    let pc=i%4===0?cream:0xbf975d;
    rod(p(a,1.18),p(a,4.862),rad,pc,7,rad*1.44,i%4===0?FLAGS:GILT);
    ball(...p(a,3.75),.149,.149,.142,brass,8,4,GILT);
    // A leaf of glass in each outer light. The inner circle stays open.
    detail(1,()=>{
     let centre=p(t,4.208);
     for(let j=0;j<9;j++){
      let u=j*TAU/9,v=(j+1)*TAU/9;
      let ring=a=>plus(centre,[.386*cos(a),.386*sin(a),.032]);
      tri(plus(centre,[0,0,.086]),ring(u),ring(v),i%3?0x348b8e:0xd27e29,51,[.5,.5,.5+.5*cos(u),.5+.5*sin(u),.5+.5*cos(v),.5+.5*sin(v)])
     }
     torus(...centre,.421,.067,cream,13,STONE);
     torus(...p(t,2.986),.584,.043,sunBrass,13,GILT);
     if(i%2===0){
      let a0=p(a,1.198),b=p(a-.106,2.123),c=p(a+.106,2.123),tip=p(a,3.36);
      for(let w of [b,c]){
       brassFillet(a0,w,.035);brassFillet(w,tip,.035)
      }
     }
    })
   }
   for(let i=0;i<8;i++){
    let a=i*TAU/8;
    rod([.186*cos(a),.186*sin(a),0],[.949*cos(a),.949*sin(a),0],.101,brass,5,.036,GILT)
   }
   ball(0,0,0,.279,.279,.126,sunBrass,13,6,GILT)
  });
  for(let s of [-1,1]){
   pillar(s*6.14,0,.372,.516,10.774,ivory,FLAGS,13);
   box(s*6.14,10.247,.571,1.49,.183,.947,sunBrass,GILT);
   pennon(s*8.12,7.982,.793,2.16,6.44,inlayBlue,sunBrass);
   pillar(s*12.17,0,.293,.33,7.406,driedOak,OAK);
   pillar(s*10.36,-.14,-.583,.626,8.597,paleRose,RED,11);
   box(s*10.36,7.72,-.526,1.726,.247,1.401,ivory,FLAGS);
   at(8.383*s,7.671,-.553,PI,()=>pennon(0,0,0,1.6,5.61,inlayBlue,sunBrass))
  }
  for(let s of [-1,1]){
   box(6.71*s,0,0,11.09,.261,1.28,inlayBlue,FLAGS);
   light(4.524*s,4.022,2.697,8.77,[.76,.984,1.071],false)
  }
  lamp(-1.772,.216,1.064,.951,true);lamp(1.772,.216,1.064,.951,true)
 })
}
function loftyCover(){
 // A hammerbeam roof with an open weather ridge, glazed ventilator and tile skirts.
 const peak=90.776;
 for(let s of [-1,1]){
  tile(210,92+s*11);
  let pt=(x,t,k=0)=>[x,peak-11.984*t+k,92+s*17.629*t];
  for(let j=0;j<8;j++){
   let a=178.519+7.87*j,b=a+7.873;
   for(let [u,v] of [[.106,1]]){
    let large=pt(a,v),p=pt(b,v),q=pt(b,u),r=pt(a,u);
    quad(large,p,q,r,0xe5aa89,TILE,2.319,5.694,.86,1.0,a/3.4);
    quad(pt(a,v,-.284),pt(b,v,-.284),pt(b,u,-.284),pt(a,u,-.284),0x795340,OAK,3.14,7.27,.49,.83);
    quad(large,p,pt(b,v,-.284),pt(a,v,-.284),0x8f4c35,RED)
   }
   for(let i=0;i<6;i++){
    const x=mix(a,b,i/6);
    detail(1,()=>{
     beam(pt(x,.129,-.306),pt(x,.973,-.306),.112,pitchOak,OAK);
     beam(pt(x,.114,.011),pt(x,1,.011),.064,0xbc7656,TILE)
    })
   }
   for(let f of [.115,.341,.58,.794,.961])beam(pt(a,f,-.531),pt(b,f,-.531),.233,0xb38350,OAK);
   beam(pt(a,.984,.121),pt(b,.984,.121),.216,0xcb8363,TILE);
   beam(pt(a,.113,.074),pt(b,.113,.074),.277,inlayBlue,FLAGS)
  }
  box(210,89.238,92+s*1.778,62,.41,.334,tealPatina,FLAGS);
  for(let j=0;j<20;j++){
   let x=180.3+j*3.128;
   box(x,89.444,92+s*1.757,.126,1.622,.16,pitchOak,OAK);
   box(x,89.593,92+s*1.76,.278,.12,.289,brass,GILT);
   if(j===19)continue;
   let p=[x,91.031,92+s*2.327],q=plus(p,[3.131,0,0]),a=[x,92.37,92],b=plus(a,[3.131,0,0]);
   quad(p,q,b,a,0x3d6f73,SLATE,1.43,1.1);
   beam(p,a,.124,tealPatina,FLAGS);
   beam(p,q,.173,pitchOak,OAK)
  }
 }
 tile(210,92);
 beam([179.972,92.38,92],[240.062,92.38,92],.266,inlayBlue,FLAGS);
 for(let i=0;i<9;i++){
  let x=180.28+i*7.429;
  lathe(x,92.22,92,[[0,.21],[.33,.21],[.468,.092],[1.204,.104],[1.537,.012]],8,brass,GILT);
  if(i===0||i===8){
   mast(x,93.358,92,4.62,inlayBlue,3.47)
  }
 }
 for(let x of [182.818,189.8,197.68,205.96,214.04,222.32,230.2,237.182]){
  tile(x,92);
  for(let s of [-1,1]){
   const p=(d,y)=>[x,y,92+s*d];
   let timber=0x794833;
   beam(p(15.368,74.687),p(15.368,79.938),.402,timber,OAK);
   beam(p(15.372,79.177),p(9.36,79.177),.393,timber,OAK);
   beam(p(14.379,79.258),p(.34,89.879),.416,timber,OAK);
   beam(p(10.081,78.859),p(10.081,82.328),.286,timber,OAK);
   beam(p(10.118,82.104),p(4.187,86.18),.349,timber,OAK);
   beam(p(10.101,79.203),p(4.649,85.977),.254,timber,OAK);
   beam(p(10.099,79.203),p(10.099,82.306),.227,timber,OAK);
   box(x,78.666,92+s*9.713,.679,.411,.633,0xbd8854,OAK);
   box(x,78.521,92+s*9.713,.313,.199,.336,brass,GILT);
   // Bent knees below the beam and a hollow trefoil in the spandrel.
   let knee=[p(15.212,75.182),p(15.007,76.125),p(14.655,76.882),p(13.625,78.152),p(12.404,78.79),p(10.651,79.141)];
   for(let j=1;j<knee.length;j++)beam(knee[j-1],knee[j],.271,timber,OAK);
   detail(2,()=>{
    for(let d of [1,-1]){
     let off=[d*.195,0,0];
     brassFillet(plus(p(10.101,79.203),off),plus(p(4.649,85.977),off),.036);
     brassFillet(plus(p(15.358,79.151),off),plus(p(9.36,79.151),off),.036);
    }
    at(x,80.313,92+s*11.638,PI*.5,()=>{
     torus(0,0,0,.947,.088,driedOak,18,OAK);
     for(let j=0;j<3;j++)torus(.426*sin(j*TAU/3),.426*cos(j*TAU/3),0,.358,.056,brass,11,GILT)
    })
   });
   if(x>185&&x<236){
    rod(p(10.123,79.15),p(10.123,77.382),.018,bronze,5);
    lamp(...p(10.123,77.016),.719,true)
   }
  }
  box(x,87.749,92,.383,.347,6.283,pitchOak,OAK);
  box(x,87.725,92,.346,2.39,.368,pitchOak,OAK)
 }
}
function voidDeck(){
 const y=flyRoof,Y=flyBridge;
 tile(210,92);
 const upperTimber=0x9c6847;
 for(let s of [-1,1]){
  let Z=92+s*11.892;
  loftyFloor(210,y,Z,60.89,8.456,upperTimber,OAK,.702);
  loftyFloor(210+s*22.855,y,92,15.183,15.353,upperTimber,OAK,.702);
  let z=92+s*7.83,X=210+s*15.46;
  for(let k of [-1,1]){
   passageRail(210+k*1.691,y,z,210+k*15.334,y,z,0);
   passageRail(X,y,92+k*1.77,X,y,92+k*7.834,0)
  }
  beam([194.74,y-.097,92+s*7.703],[225.26,y-.097,92+s*7.703],.217,sunBrass,GILT);
  beam([210+s*15.302,y-.191,84.394],[210+s*15.302,y-.191,99.606],.241,sunBrass,GILT);
  // The end runs rise through the backbone. Narrower north/south gangways cross them.
  openFlight(210+s*24.832,y,92,210+s*15.266,Y,92,3.52,'ribs',0);
  openFlight(210,y,92+s*10.796,210,Y,92+s*1.664,3.355,'ribs',0);
  for(let k of [-1,1]){
   passageRail(210+s*15.269,Y,92+k*1.683,210+s*1.58,Y,92+k*1.683,1)
  }
  // Fine brass inlay, visible both from the doors and through the ceiling opening.
  carpet(210,y+.013,Z,46.679,.061,brass,GILT);
  for(let i=-8;i<=8;i++){
   const x=210+i*2.67;
   if(abs(i)<1)continue;
   at(x,y+.018,Z,PI/4,()=>{
    carpet(0,0,0,.249,.249,sunBrass,GILT);
    carpet(0,.004,0,.157,.157,inlayBlue)
   })
  }
 }
 loftyFloor(210,Y,92,30.568,3.531,0xa97347,OAK,.313,'ribs');
 for(let k of [-1,1]){
  let z=92+k*1.414;
  beam([194.665,Y-.275,z],[225.335,Y-.275,z],.334,pitchOak,OAK);
  for(let x of [194.871,200.903,205.899,214.101,219.097,225.129]){
   box(x,Y-.51,z,.181,.181,.282,brass,GILT)
  }
 }
 for(let j=0;j<91;j++){
  let x=194.863+j*.336;
  box(x,Y+.001,92,.327,.021,3.452,tint(0xd4a66c,.83+.24*hash(j,431)),OAK,.988,32);
  detail(2,()=>{
   eachSide(s=>{
    box(x,Y+.023,92+s*1.336,.327,.004,.059,brass,GILT);
    if(j%3===0)drum(x,Y+.024,92+s*1.011,.042,.009,7,bronze,GILT)
   })
  })
 }
 // Fall guards for the under-stair corners, leaving the cross aisles open.
 for(let s of [-1,1]){
  let X=210+s*15.287;
  solid(X,flyRoof-.012,92,.221,3.83,3.316);
  solid(210,flyRoof-.012,92+s*7.742,3.257,1.001,.219)
 }
}

function buildFlyLoft(){
 lowerBoardwalk();voidDeck();for(let side of [-1,1]){archFrameOfLight(side,true);roofEye(side)}loftyCover();leviathan();tideCabinet()
}
