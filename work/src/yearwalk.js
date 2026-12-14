// A year around the garden. The ivory stair makes a full turn, returning to the same
// horizontal point one storey higher. Flat arcs give room for two lookout platforms.
const yearWalk={x:235.54,z:54.26,rx:12.183,rz:10.253,width:3.693,n:144,start:74.7,end:86.36};
const yearHeights=(()=>{
 let r=[0],h=0,y=yearWalk;
 for(let i=0;i<y.n;i++){
  const steps=i>=4&&i<140&&(i<33||i>=39)&&(i<64||i>=80)&&(i<105||i>=111);
  r.push(h+=Number(steps))
 }
 return r.map(t=>mix(y.start,y.end,t/h))
})();
function turnPoint(j,rad=0,offset=0,shelf=false){
 const Y=yearWalk,u=clamp(j,0,Y.n),i=min(floor(u),Y.n-1),f=shelf?1:u-i;
 const a=u*TAU/Y.n;
 let x=Y.x-(Y.rx+rad)*cos(a),z=Y.z-(Y.rz+rad)*sin(a);
 return [x,mix(yearHeights[i],yearHeights[i+1],f)+offset,z]
}
function stoneStep(j){
 let Y=yearWalk,g=Y.width*.5,a=turnPoint(j),b=turnPoint(j+1),h=b[1]-a[1];
 if(j%12===0)tile(a[0],a[2]);
 const floorPoint=(r,t,y=0)=>{
  let p=turnPoint(j+t,r);
  return [p[0],b[1]+y,p[2]]
 };
 const tread=(r,R,t,T,y,c,m)=>{
  let P=(a,v)=>floorPoint(a,v,y);
  quad(P(r,t),P(r,T),P(R,T),P(R,t),c,m)
 };
 let corner=(r,s)=>turnPoint(j+s,r,-.494);
 let span=(r,t)=>floorPoint(r,t);
 let top=span(-g,0),top2=span(g,0),left=corner(-g,0),right=corner(g,0);
 quad(left,corner(-g,1),corner(g,1),right,0xc99367,STONE);
 const apron=j%2?0xe7c188:0xffe1b9;
 for(let s of [-1,1]){
  let r=s*g;
  quad(span(r,0),span(r,1),corner(r,1),corner(r,0),apron,FLAGS,.216,.157,.722);
  for(let offset of [-.431,-.299]){
   let c=offset<-.36?plumTile:arborBrass;
   beam(turnPoint(j,r,offset),turnPoint(j+1,r,offset),offset<-.36?.134:.048,c,offset<-.36?FLAGS:GILT)
  }
 }
 if(h>.015){
  quad(top,top2,turnPoint(j,g,-.004),turnPoint(j,-g,-.004),j%12?0xe6b779:deepTile,FLAGS);
  beam(floorPoint(-g,0,-.031),floorPoint(g,0,-.031),.052,ivory,FLAGS)
 }
 let base=j>=64&&j<80?0xead1a1:tint(0xefd9be,.917+.133*hash(j,422));
 tread(-g,g,0,1,0,base,FLAGS);
 for(let s of [-1,1]){
  let r=s*(g-.133),v=s*(g-.466);
  tread(r,v,0,1,.005,j%3===1?inlayBlue:plumTile,FLAGS);
  tread(v,v-.04*s,.0,1,.008,arborBrass,GILT);
  let A=floorPoint(.5*(r+v),.507,.014);
  if(j%12===0)drum(A[0],A[1],A[2],.117,.008,10,marbleVein,FLAGS);
  else if(j%2===1)tri(floorPoint(r,.03,.01),floorPoint(v,.487,.01),floorPoint(r,.973,.01),brass,GILT)
 }
 if(j%6===0){
  let p=floorPoint(0,.511,.008);
  at(...p,-j*TAU/Y.n,()=>fruitTile(0,0,0,.202,arborBrass,5))
 }
 // Each tangent extends to the wider edge of its tread. Adjacent contacts overlap only
 // in height by a few centimetres at the inner edge.
 let dx=b[0]-a[0],dz=b[2]-a[2],len=hypot(dx,dz),yaw=atan2(-dz,dx);
 let wide=1.282;
 at(.5*(a[0]+b[0]),a[1]-.5*(wide-1)*h,.5*(a[2]+b[2]),yaw,()=>{
  deckRegister(walkPlane(0,0,0,len*wide,2*g+.032,h*wide,1),'The Ivory Stair')
 })
}
function turnFence(s){
 let Y=yearWalk,rt=(Y.width*.5-.086)*s;
 for(let j=0;j<Y.n;j++){
  if(j%12===0){
   let A=turnPoint(j,rt);
   tile(A[0],A[2])
  }
  if(s>0&&j>=68&&j<76)continue;
  let A=turnPoint(j,rt),B=turnPoint(j+1,rt);
  let [x,y,z]=A,u=B[0]-x,v=B[2]-z;
  let len=hypot(u,v),h=B[1]-y;
  solid(x+u*.5,y-.154,z+v*.5,len+.043,1.453+h,.147,atan2(-v,u));
  beam(plus(A,[0,.096,0]),plus(B,[0,.096,0]),.193,ivory,FLAGS);
  beam(plus(A,[0,1.104,0]),plus(B,[0,1.104,0]),.129,0xcaae88,FLAGS);
  beam(plus(A,[0,1.173,0]),plus(B,[0,1.173,0]),.052,arborBrass,GILT);
  if(j%4===0){
   lathe(x,y,z,[[0,.191],[.223,.183],[.304,.117],[.91,.106],[.993,.163],[1.183,.152],[1.24,.117]],8,j%12?peachPlaster:plumTile,FLAGS);
   drum(x,y+1.179,z,.183,.064,8,sunBrass,GILT);
   if(j%12===0){
    lathe(x,y+1.228,z,[[0,.081],[.121,.148],[.327,.105],[.411,.027]],8,brass,GILT);
    if(s===1){
     lamp(x,y+1.572,z,.856,true)
    }
   }
  }else{
   detail(2,()=>{
    let a=turnPoint(j-.52,rt,.766),b=turnPoint(j+.52,rt,.766);
    let c=plus(A,[0,.152,0]),tip=plus(A,[0,1.043,0]);
    rod(c,a,.024,brass,6,.04,GILT);rod(c,b,.024,brass,6,.04,GILT);
    rod(a,tip,.036,brass,6,.02,GILT);rod(b,tip,.036,brass,6,.02,GILT);
    rod(c,tip,.021,0x663923,6,.019,OAK);
    let f=turnPoint(j,rt,.635);ball(...f,.064,.098,.064,tealPatina,7,4,GILT)
   })
  }
 }
}
function stairSpring(x,y,z,s=1){
 // A cluster of slender shafts reads as one pier from street level.
 lathe(x,52,z,[[0,.794],[.261,.794],[.392,.694],[.483,.717],[.716,.603],[.892,.574],[1.14,.518],[1.516,.446],[y-53.918,.382],[y-53.402,.475],[y-52.873,.545],[y-52.378,.664],[y-52,.852]],12,0xf1c89b,FLAGS);
 solid(x,52,z,1.071,y-52,1.061);
 for(let h of [52.531,53.424,y-2.211,y-.936,y-.211])drum(x,h,z,h>y-.631?.869:h<53?.72:.528,.094,12,h<54?castCopper:arborBrass,GILT);
 for(let i=0;i<6;i++){
  let a=(TAU*i/6)+s*.31,b=x+.456*cos(a),d=z+.456*sin(a);
  rod([b,53.036,d],[b,y-.938,d],.104,peachPlaster,7,.093,STONE);
  if(i%2===0)for(let h=56.94;h<y-2.314;h+=4.24)drum(x,h,z,.564,.136,12,deepTile,FLAGS)
 }
}
function orbitFrames(){
 // The staircase is held by six elevated voussoir arches and two flying corbels.
 const piers=[0,12,24,36,48,60,72,84,96,108,120,132];
 for(let j of piers){
  let A=turnPoint(j,0,-.511),B=turnPoint(j+12,0,-.511);
  let [x,y,z]=A,d=turnPoint(j,0),m=turnPoint(j+6,0,-.584);
  tile(x,z);
  if(j===0)continue;
  // Only four members land in the planted court. The rest split off them in pairs.
  let base=j===12||j===132?60.112:y-5.44;
  if(j%24===0){
   stairSpring(x,y-.15,z,j);
   for(let i of [-1,1]){
    let top=turnPoint(j+12*i,0,-.621);
    if(j===24&&i===-1)top=turnPoint(12,0,-.671);
    if(j===120&&i===1)top=turnPoint(132,0,-.671);
    let start=[x,.5*(y+top[1])-6.923,z];
    let pt=(t,h)=>[mix(start[0],top[0],t),mix(start[1],top[1],h),mix(start[2],top[2],t)];
    const elbows=[pt(0,0),pt(.034,.224),pt(.143,.513),pt(.397,.814),pt(.695,.947),pt(1,1)];
    for(let q=1;q<elbows.length;q++){
     beam(elbows[q-1],elbows[q],.511,0xd7a272,STONE);
     beam(plus(elbows[q-1],[0,-.263,0]),plus(elbows[q],[0,-.263,0]),.134,deepTile,FLAGS)
    }
   }
  }
  for(let i of [-1,1]){
   let top=turnPoint(j,i*1.824,-.534);
   beam([x,y-.171,z],top,.298,0xbd8256,STONE);
   beam([x,y-.048,z],top,.158,ivory,FLAGS)
  }
  if(j%24)lathe(x,y-.771,z,[[0,.091],[.186,.196],[.392,.267],[.811,.359]],9,bronze,GILT)
 }
 // The west bay has two heights at one column line. Piers flank the entrance.
 let x=yearWalk.x-yearWalk.rx,z=yearWalk.z;
 for(let i of [-1,1]){
  const u=x+2.016*i;
  royalPost(u,52,z,22.53,.291);
  royalPost(u,74.026,z,11.991,.251);
  box(u,74.039,z,.95,.342,.967,marbleVein,FLAGS);
  box(u,85.615,z,.963,.641,.897,ivory,FLAGS)
 }
 porchArch(x,74.7,z,3.421,10.344,0,redLight,cream,.25,.342)
}
// White wings, green columns, abrupt release over the water.
function windPoint(){
 const Y=yearHeights[72],Z=yearWalk.z,name='The Swallow’s Beak';
 tile(254,Z);
 let bound=turnPoint(68,yearWalk.width/2),xi=bound[0]-.147,xe=269.741,w=Z-bound[2];
 loftyFloor((xe+xi)*.5,Y,Z,xe-xi,w*2+.089,0xb46b44,OAK,.453,name);
 for(let s of [-1,1]){
  const z=Z+w*s;
  passageRail(xi+.063,Y,z,xe-.058,Y,z,2);
  let C=0x97603f;
  for(let d of [.379,1.326]){
   const f=Z+s*d;
   beam([248.189,Y-.473,f],[269.845,Y-.473,f],.264,0x522923,OAK);
   beam([248.198,Y-.543,f],[269.834,Y-.543,f],.107,brass,GILT)
  }
  // A fork of masonry rises outside the curtain. Two tension members carry the nose.
  const x=253.538;
  let beamZ=z+s*.218;
  lathe(x,31.07,beamZ,[[0,1.31],[4.36,1.318],[4.911,1.016],[27.74,.822],[27.931,.982],[29.874,.822],[30.436,.701],[31.371,.599],[45.712,.567],[46.871,.614],[48.217,.981],[49.238,1.162]],12,roseStone,RED);
  roundSolid(x,31.07,beamZ,.846,48.998);
  for(let y of [37.682,58.936,61.196,62.534,77.951,79.416]){
   drum(x,y,beamZ,y<60||y>79?1.192:.886,.346,12,paleRose,FLAGS)
  }
  for(let k of [-1,1]){
   beam([x,68.824,beamZ],[k>0?263.338:248.839,Y-.624,z],.431,C,OAK);
   beam([x,73.114,beamZ],[k>0?266.416:249.176,Y-.492,z],.319,0x713e2b,OAK)
  }
  for(let j=0;j<=8;j++)box(253.073+j*1.921,Y-.694,z-s*.144,.21,.277,.721,0xd49658,OAK);
  // A high fork frames the line of the horizon.
  lathe(254,Y,z,[[0,.302],[.369,.341],[.6,.287],[.79,.236],[5.909,.162],[5.984,.26],[6.413,.179],[6.768,.121],[7.11,.18],[7.433,.068],[8.459,.014]],9,C,OAK);
  solid(254,Y,z,.483,8.119,.483);
  for(let y of [Y+.534,Y+1.124,Y+4.871,Y+5.851,Y+6.292,Y+7.04])drum(254,y,z,y>Y+2?.218:.394,.102,10,arborBrass,GILT);
  for(let i of [0,1]){
   let pt=[254,Y+5.98-i*.356,z],q=[i?263.72:269.52,Y-.084,z+s*.062];
   rod(pt,q,i?.048:.066,0x9a6d48,7);
   rod(pt,[249.395,Y+.023,z],.063,0x9c6743,7)
  }
  lamp(268.923,Y+1.158,z,.637,true);
  for(let a of [.497,.569,.674])carpet(259.709,Y+.015,Z+s*(w-a),19.966,.039,a<.52?saltIvory:brass,GILT);
  for(let i=0;i<51;i++){
   let x=249.576+i*.392;
   box(x,Y-.01,Z+s*w*.5,.384,.019,w-.023,tint(0xc38754,.872+.271*hash(i,6)),OAK);
   detail(2,()=>{
    for(let k of [.239,1.008]){
     drum(x,Y+.012,Z+s*(w-k),.031,.008,6,bronze)
    }
   })
  }
 }
 passageRail(xe-.077,Y,Z-w,xe-.077,Y,Z+w,2);
 buildSurveyor(Y,Z);
 for(let k of [255.53,261.55,267.57])fruitTile(k,Y+.029,Z,k===267.57?1.202:.759,arborBrass,8);
 beam([254,Y+5.243,Z-2.52],[254,Y+5.243,Z+2.52],.136,orangeWood,OAK);
 at(254,Y,Z,PI/2,()=>{
  for(let s of [-1,1])pennon(s*1.984,5.243,0,.616,2.733,s>0?canalBlue:roseDusk,ivory)
 })
}
function northBridges(){
 const X=yearWalk.x-yearWalk.rx,Z=yearWalk.z,Y=arborTop,deck='The Rain House',W=yearWalk.width;
 tile(X,Z);
 // Low passage onto the first tread. The exit is high above it.
 loftyFloor(X,flyRoof,(Z+67.836)*.5,W,67.836-Z+.041,marbleVein,FLAGS,.482,'The Fruit Walk');
 for(let s of [-1,1]){
  let x=X+s*(W*.5-.088);
  passageRail(x,flyRoof,Z,x,flyRoof,67.726,2);
  let z=Z+8.716;
  royalPost(x,52,z,22.389,.331);
  for(let j=0;j<3;j++)box(x,73.75+j*.164,z,.891+j*.187,.189,.612+j*.131,marbleVein,STONE);
  porchArch(x,52,(z+Z)*.5,z-Z-.692,21.441,PI/2,roseDusk,marbleVein,.371,.592);
  lamp(x,flyRoof+1.189,z,1.023,true);
  for(let i=0;i<5;i++){
   let u=Z+1.447+i*2.754;
   if(s>0)fruitTile(X,flyRoof+.016,u,i%2?.519:.97,arborBrass,8);
   carpet(X+s*1.219,flyRoof+.008,u,.069,2.759,inlayBlue,FLAGS)
  }
 }
 loftyFloor(X,Y,(Z+47.111)*.5,W,Z-47.111+.061,0xf4d3a2,FLAGS,.395,deck);
 for(let s of [-1,1])passageRail(X+s*(W*.5-.089),Y,Z,X+s*(W*.5-.089),Y,47.158,2);
 // A walled garden with an empty central run. No long stair is the only way back.
 let l=200.331,r=225.472,b=36.317,f=47.163;
 tile(210,45);
 loftyFloor((l+r)/2,Y,(f+b)/2,r-l,f-b,0xe4bb8c,FLAGS,.942,'The Summer Nursery');
 for(let x of [l+.363,207.342,216.528,r-.368]){
  for(let z of [b+.366,f-.377]){
   if(z>45&&x>219)continue;
   for(let [p,q] of [[52,63.871],[63.871,75.746],[75.746,85.89]]){
    royalPost(x,p,z,q-p,x>210?.403:.372);
    box(x,q-.491,z,1.322,.441,1.274,ivory,FLAGS)
   }
  }
 }
 for(let [p,q] of [[52,63.871],[63.871,75.746],[75.746,85.89]]){
  for(let z of [b+.366,f-.377]){
   let spans=z>45?[l+.363,207.342,216.528,X]:[l+.363,207.342,216.528,r-.368];
   for(let i=1;i<spans.length;i++){
    let a=spans[i-1],x=spans[i],m=(a+x)*.5;
    box(m,q-.641,z,x-a+.47,.684,.792,redLight,RED);
    porchArch(m,p,z,x-a-.878,q-p-.825,0,roseDusk,marbleVein,.356,.544)
   }
  }
  for(let x of [l+.363,207.342,216.528]){
   box(x,q-.591,41.74,.837,.531,10.732,roseStone,RED);
   porchArch(x,p,41.71,9.377,q-p-.842,PI/2,roseDusk,marbleVein,.319,.627)
  }
 }
 for(let x of [l+.158,r-.158])passageRail(x,Y,b+.133,x,Y,f-.154,2);
 passageRail(l+.166,Y,b+.133,r-.163,Y,b+.133,2);
 passageRail(l+.161,Y,f-.162,204.437,Y,f-.162,2);
 passageRail(208.564,Y,f-.161,X-W*.5+.062,Y,f-.161,2);
 // The orchard return crosses over the crown of the old tree.
 loftyFloor(206.5,Y,(f+66.912)*.5,4.264,66.912-f+.081,marbleVein,FLAGS,.549,deck);
 for(let s of [-1,1]){
  const x=206.498+s*2.042;
  passageRail(x,Y,f-.089,x,Y,66.923,2);
  let Z=57.133;
  for(let z of [47.12,Z,67.3]){
   royalPost(x,52,z,33.967,.434);
   box(x,85.322,z,1.422,.574,1.283,roseStone,RED);
   if(z===Z){for(let r of [-2.104,2.104])lamp(x,Y+1.179,z+r,.813,true)}else lamp(x,Y+1.179,z,1.103,true)
  }
  for(let z of [52.126,62.127]){
   porchArch(x,71.63,z,8.95,13.65,PI/2,roseDusk,ivory,.411,.463);
   box(x,85.706,z,.664,.417,9.523,redLight,RED)
  }
  carpet(206.5+s*1.447,Y+.021,57,.176,19.735,deepTile,FLAGS)
 }
}
function buildYearWalk(){
 northBridges();
 for(let j=0;j<yearWalk.n;j++)stoneStep(j);
 turnFence(1);turnFence(-1);
 orbitFrames();windPoint()
}
