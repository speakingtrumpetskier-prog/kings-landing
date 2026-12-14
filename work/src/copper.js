// The sailmaker was raised piece by piece between Copper Row and the Street of Silver.
// The left palm and the outer scaffold are one playable route. Local +Z runs to the river.
const CUPRIC=41,vermil=0xd5933e,shellGold=0xffcb64;
const needleSite=[-68.18,13.035,76.53,-.52],palmHeight=19.92;
function copperPoint(x,y,z){
 let [X,Y,Z,a]=needleSite;return [X+cos(a)*x+sin(a)*z,Y+y,Z+cos(a)*z-sin(a)*x]
}
// Work in a temporary frame, then cast and tilt a sculpt in a single material.
// Use the ordinary mesh accumulator for bounds and the full source index buffer.
function castPiece(fn,scaleFactor,a,b,c,x,y,z,recolour){
 let piece;absolute(()=>piece=model(fn));
 let v=piece.f,h=piece.b,base=mesh.n,R=pose(null,x,y,z,a,b,c);
 const apply=(p,q,r)=>[p*R[0]+q*R[3]+r*R[6],p*R[1]+q*R[4]+r*R[7],p*R[2]+q*R[5]+r*R[8]];
 for(let i=0;i<piece.n;i++){
  let j=i*7,k=j*4+20;
  let p=plus([x,y,z],times(apply(v[j],v[j+1],v[j+2]),scaleFactor));
  let n=apply((h[k]-128)/126,(h[k+1]-128)/126,(h[k+2]-128)/126);
  let col=(h[k+4]<<16)+(h[k+5]<<8)+h[k+6],m=h[k+3],u=v[j+3],w=v[j+4];
  if(recolour)[col,m]=recolour(col,m,u,w,p);
  vertex(p,n,u,w,col,m,h[k+7]/255)
 }
 let need=mesh.t+piece.t;
 if(mesh.i.length<need){let next=new Uint32Array(need+640);next.set(mesh.i);mesh.i=next}
 for(let i=0;i<piece.t;i++)mesh.i[mesh.t++]=base+piece.i[i]
}
function oldSailmaker(){
 let A={template:319,key:637,age:4,woman:true,guard:false,hat:0,skin:0xe2b384,hair:0x60341e,braid:2,trim:shellGold};
 const colour=(col,m,u,v,p)=>{
  let f=(col>>16)*.38+(col>>8&255)*.51+(col&255)*.11;
  if(m===GILT)return [shellGold,GILT];
  if(m===IRIS){
   return [0x74ac8b,44]
  }
  if(m===TRESS)return [tint(0x306959,.67+f*.005),CUPRIC];
  if(m===MOUTH)return [0x203128,0];
  return [tint(0x6ba692,clamp(.239+f*.00436,.31,1.118)),CUPRIC]
 };
 // Neck and head share a forward shift. The sightline falls directly on the visitor.
 sweepLine([[-.19,22.68,-.28,1.57],[-.07,23.63,-.03,1.22],[0,24.71,.38,1.11],[.04,25.71,.72,1.22]],16,32,1.08,1.34,0x579581,CUPRIC);
 castPiece(()=>{sculptFace(A);dresser(A)},18.42,.228,.581,.056,0,24.64,.49,colour);
 // Earrings: doubled bent wire with three chased pendants on each side.
 eachSide(s=>{
  let x=2.021*s+.236,z=1.219-.468*s;
  torus(x,25.43,z,.433,.067,vermil,18,GILT);
  torus(x,25.46,z,.277,.029,shellGold,16,GILT);
  for(let i=-1;i<2;i++){
   let X=x+i*.253,h=24.75+abs(i)*.243;
   rod([X,25.17,z],[X,h,z],.036,shellGold,6,.042,GILT);
   lathe(X,h-.414,z,[[0,.028],[.218,.138],[.414,.022]],7,shellGold,GILT)
  }
 });
 // Circle of gilt sail needles and a broad back plate, seen against the sky.
 at(-.14,29.941,-.626,.195,()=>{
  torus(0,0,0,3.31,.128,0xb66e2d,60,GILT);
  torus(0,0,0,3.155,.057,shellGold,60,GILT);
  torus(0,0,0,3.79,.042,shellGold,72,GILT);
  for(let i=0;i<47;i++){
   let a=i*TAU/47,t=i%3===0?5.09:4.37+.19*cos(a*6);
   let g=(r,w=0,z=0)=>[r*cos(a)-w*sin(a),r*sin(a)+w*cos(a),z];
   rod(g(2.6),g(t),.117,vermil,5,.018,GILT);
   for(let s of [1,-1]){
    tri(g(2.51),g(3.55,.166*s),g(t),s>0?shellGold:0xbd792d,GILT);
    tri(g(2.71,0,-.18),g(3.55,.166*s),g(t),s<0?shellGold:0xbd792d,GILT)
   }
   if(i%3===0)ball(...g(4.78),.117,.117,.117,shellGold,7,4,GILT)
  }
  for(let j=0;j<10;j++)rod([0,-6.83,.11],[2.93*sin(j*.57),2.91*cos(j*.57),0],.075,vermil,5,.034,GILT)
 })
}
function sailcloth(){
 // Asymmetric weight shift. Broad folds pulled diagonally towards the sash.
 const profile=[
  [1.3,3.15,2.75,.08,-.11],[2,3.39,2.8,.06,-.19],[2.7,3.26,2.85,.031,-.14],
  [4.9,2.95,2.67,-.29,.03],[7.02,2.82,2.58,-.42,.15],[10.3,2.83,2.24,-.46,.2],
  [13.27,2.83,2.26,-.44,.12],[14.84,2.61,2.13,-.38,.06],[15.4,2.27,1.89,-.33,.017],
  [16,2.51,2.11,-.25,.0],[17.8,2.64,2.18,-.179,.112],[19.6,2.88,2.07,-.03,.161],
  [20.5,3.17,2.34,.049,.175],[21.36,3.38,2.19,.064,.082],[22.74,3.42,1.94,0,-.086],
  [23.36,3.11,1.64,-.017,-.043],[23.96,1.88,1.35,-.14,-.024],[24.36,1.019,1.08,-.107,.069]
 ];
 function drape(a,y,extra=0){
  let [rx,rz,x,z]=shapeAt(profile,y),t=a+.028*y+.057*sin(.418*y+3*a)+.17*smooth(3,15,y)*sin(a);
  let d=sin(t*17+.27*sin(a*6))+.53*sin(t*8-.15*y)+.24*cos(29*t);
  let pull=sin(y*3.53+cos(a+.1)*5-.42*y*sin(a-.2))*smooth(15,17,y)*smooth(21.5,19,y);
  let r=extra+d*(.091+.098*smooth(16,3,y))+.108*pull;
  return [x+(rx+r)*sin(a),y,z+(rz+r)*cos(a),d]
 }
 patchGrid(124,82,(u,v)=>{
  let y=1.29+v*23.06,a=TAU*u,[x,h,z,d]=drape(a,y);
  let c=y<15.54?0x448673:0x519581;
  return [[x,h,z],tint(c,1+.133*d),CUPRIC,u*7,y/3,.76+.115*d]
 },true);
 // Gilded selvedges, horizontal casting seams and hammered studs.
 for(let [Y,w,m] of [[2.23,.32,1],[2.69,.099,1],[3.18,.045,1],[7.1,.057],[11.51,.057],[14.87,.15,1],[15.61,.12,1],[17.74,.057],[21.03,.063],[23.54,.105,1]]){
  let c=m?0xeab361:0x1d4a43;
  patchGrid(152,3,(u,t)=>[drape(TAU*u,Y+w*t+.09*cos(u*TAU*3),.067+.016*sin(PI*t)),c,m?GILT:CUPRIC],true);
  if(m&&w>.11)for(let k=0;k<33;k++){
   let a=k*TAU/33,[x,h,z]=drape(a,Y+.5*w+.09*cos(a*3),.115);
   ball(x,h,z,.085,.085,.085,0xf5ca6a,5,3,GILT)
  }
 }
 // Gussetted strips trailing from the hip.
 for(let k=0;k<3;k++)patchGrid(10,43,(u,t)=>{
  let y=15.47-t*(10.1-k*1.92),a=-.44+k*.18-.249*sin(t*4.55)+u*.314;
  let p=drape(a,y,.225+k*.103+.082*sin(8*t+9*u));
  let gold=u<.102||u>.898||t>.962;
  return [p,gold?0xda9d42:0x235047,gold?GILT:CUPRIC]
 });
 // Mantle over the back, rolled edges and deep folds under the brooches.
 for(let s of [-1,1]){
  const shawl=(u,t)=>{
   let y=mix(23.97,3.481+2.8*cos(3.676*u)+2.1*u,t),a=s*(.413+u*2.78+.528*sin(t*PI*.856));
   let p=drape(a,y,.321+.386*sin(.65+u*2.9)+.11*cos(44*u+sin(t*9))+.234*sin(19*u-1.4*t));
   p[1]+=sin(18*u+.39)*.32*t+.22;
   return p
  };
  patchGrid(51,45,(u,t)=>[shawl(u,t),tint(0x367569,.94+.26*sin(u*19-1.4*t)),CUPRIC],false,s>0);
  for(let u of [0,.048])sweepLine(Array.from({length:34},(_,k)=>shawl(u,k/33).slice(0,3)),52,7,u?.04:.117,u?.04:.117,vermil,GILT);
  let P=[s*2.07,22.549,1.963];
  ball(...P,.713,.736,.304,0x265946,14,8,CUPRIC);
  torus(P[0],P[1],P[2]+.25,.62,.117,shellGold,18,GILT);
  for(let i=0;i<9;i++)rod([P[0],P[1],P[2]+.44],[P[0]+.57*sin(i*TAU/9),P[1]+.57*cos(i*TAU/9),P[2]+.31],.13,vermil,5,.044,GILT)
 }
 for(let i=0;i<3;i++){
  let y=19.846+i*.751, chain=[[-2.02,22.58,2.31],[-1.656,mix(22.58,y,.536),2.878],[0,y,3.109],[1.643,mix(22.58,y,.536),2.878],[2.02,22.58,2.31]];
  sweepLine(chain,34,6,.06,.06,shellGold,GILT,up)
 }
}
function raisedPalm(){
 // On the rig the palm is up, the thumb points outwards and the middle finger
 // extends above the street. The joints have distinct taper and a slight curl.
 let y=palmHeight;
 const bones=[[6.42,.41,.4,2.74,-.99],[6.97,.683,.479,2.64,-.762],[7.43,.91,.54,2.47,-.542],[7.9,1.004,.509,2.32,-.499],[8.44,1.099,.443,2.151,-.421],[8.99,1.043,.358,2,-.309],[9.238,.989,.297,1.957,-.268],[9.384,.435,.162,1.926,-.316],[9.44,.011,.016,1.931,-.33]];
 patchGrid(44,29,(u,t)=>{
  let z=6.42+t*3.02,[rx,ry,x,h]=shapeAt(bones,z),a=u*TAU;
  let l=sin(a),r=cos(a),side=exp(-((l-.48)**2)*11-((z-8.1)**2)*1.81);
  let loft=ry*r+.031*cos(a*3)-.07*(1-l*l)+.131*side;
  return [[x+rx*l,y+h+loft,z],tint(0x69a691,.95+.121*cos(a*3)),CUPRIC]
 },true,true);
 for(let i=0;i<4;i++){
  let x=1.24+.471*i,z=9.073+.097*sin(PI*i/3);
  let w=[.215,.237,.275,.281][i],l=[1.29,1.69,1.996,1.882][i],bow=[.566,.374,.253,.374][i];
  let k=[-.474,-.348,-.199,.014][i];
  const p=(t,sz=1)=>[x+k*t,y-.301+.256*t+bow*t*t*t,z+l*t,sz];
  sweepLine([p(-.194,.67),p(.049,1.035),p(.382,.89),p(.457,.978),p(.566,.809),p(.738,.844),p(.829,.735),p(.916,.724),p(.975,.52),p(1,.05)],33,15,w,w*.903,0x70ae92,CUPRIC,up);
  for(let t of [.423,.744]){
   let P=p(t);P[1]+=.012;
   rod(P,plus(P,[k*.047,.029,.046]),w*.96,0x2c6352,10,w*.913,CUPRIC)
  }
  ball(...p(.939).slice(0,3).map((v,j)=>v-(j===1?.116:0)),w*.612,.065,w*.69,vermil,10,5,GILT);
  if(i===1){
   rod(p(.149),p(.294),w*1.23,shellGold,18,w*1.176,GILT,3);
   ball(x-.11,y-.501,z+.408,.174,.189,.151,0x982722,9,6,GILT)
  }
 }
 // Thenar mound and the two joints of the thumb.
 let thumb=[[2.48,y-.637,7.319,.466],[2.998,y-.494,7.76,1.173],[3.31,y-.326,8.16,1.038],[3.663,y-.19,8.334,.77],[3.939,y+.133,8.59,.741],[4.012,y+.531,8.811,.601],[3.981,y+.666,8.901,.357],[3.924,y+.721,8.926,.035]];
 sweepLine(thumb,31,16,.398,.414,0x5e9c85,CUPRIC,up);
 ball(4.188,y+.461,8.8,.063,.185,.166,vermil,9,6,GILT);
 // Partly worn palm creases. Thread catches in the groove below the thumb.
 for(let i=0;i<3;i++)sweepLine([ [1.344+i*.061,y-.071,8.73-i*.416],[1.797,y-.043,8.866-i*.463],[2.169,y-.067,8.841-i*.481],[2.621,y-.018,8.704-i*.241],[2.973,y-.054,8.491-i*.187]],16,5,.023,.018,0x344e42,CUPRIC);
 stagePlane(2.268,y-.036,8.367,1.989,2.11);
 stagePlane(1.996,y-.031,9.683,1.873,1.044,.133);
 stagePlane(1.944,y+.096,10.458,1.377,.711,.176);
 stagePlane(2.093,y+.236,10.993,.865,.5,.279);
 stagePlane(3.333,y+.009,8.436,1.17,.669,.227,1);
 stagePlane(2.584,y-.499,7.087,1.551,.741,.464);
 solid(2.244,y-.491,8.512,1.992,.4,1.978);
}
function sleevedArms(){
 // The elbow changes direction under the loose sleeve.
 for(let s of [-1,1]){
  let X=s===1;
  let line=X?[[2.19,22.879,.03,.43],[3.038,21.989,.091,1.02],[3.504,20.385,.307,.961],[3.801,18.316,.69,.866],[3.821,16.622,1.479,.918],[3.573,16.911,2.479,.861],[3.468,17.587,3.762,.779],[3.247,18.053,4.728,.6]]:[[-1.82,22.88,-.361,.42],[-3.354,22.046,-.07,1.035],[-3.674,20.77,.46,.969],[-3.977,18.91,1.029,.831],[-4.433,17.94,1.874,.97],[-4.47,18.17,2.316,.896],[-4.43,19.62,2.97,.737],[-4.31,20.694,3.41,.613]];
  sweepLine(line,48,37,1.54,1.51,(u,t)=>tint(0x437e71,1+.173*sin(u*TAU*12+17*t)),CUPRIC,[1,0,0]);
  let keys=line.map((p,i)=>[i/(line.length-1),...p]);
  for(let j=0;j<16;j++){
   let rib=[];
   for(let i=0;i<28;i++){
    let t=i/27,d=shapeAt(keys,t),D=unit(sub(shapeAt(keys,t+.003),shapeAt(keys,t-.003)));
    let a=j*TAU/16+sin(t*4)*.24,e=unit(cross(D,[1,0,0])),f=unit(cross(D,e));
    rib.push([...plus(d,times(plus(times(e,sin(a)),times(f,cos(a))),1.48*d[3])),.952+.18*sin(9*t+j)])
   }
   sweepLine(rib,35,7,.154,.158,j%4?0x569180:0x699886,CUPRIC)
  }
  let A=line[6],B=line[7];
  let rim=(u,r,t,col,m)=>rod(plus(A,times(sub(B,A),u)),plus(A,times(sub(B,A),u+t)),r,col,26,r,m,3);
  rim(.033,1.27,.96,0x215148,CUPRIC);rim(.021,1.33,.128,vermil,GILT);rim(.759,1.317,.062,shellGold,GILT);rim(.911,1.33,.133,shellGold,GILT)
 }
 sweepLine([[3.37,17.71,4,1.522],[3.195,18.261,5.08,1.218],[2.964,18.616,6.051,.757],[2.671,19.039,7.144,.826],[2.536,19.427,7.71,.674]],22,21,.866,.751,0x75aa8c,CUPRIC,up);
 rod([2.978,18.55,5.798],[2.918,18.653,6.144],.792,vermil,25,.778,GILT,3);
 raisedPalm();
 // The other hand pinches an upright sail needle. Its thread runs down over
 // the pavilion and out over the lane.
 sweepLine([[-4.438,20.02,3.281,1.995],[-4.276,21.095,3.517,.901],[-4.32,21.666,3.764,1.017],[-4.264,22.226,3.941,1.05],[-4.271,22.711,4.063,.92],[-4.261,22.894,4.142,.1]],19,18,.711,.426,0x619b86,CUPRIC);
 for(let i=0;i<4;i++){
  let x=-4.823+.354*i,h=22.451+.119*i;
  sweepLine([[x,22.26,3.91,.792],[x,h,4.091,1.04],[x+.051,h+.566,4.142,.93],[x+.14,h+.841,3.91,.879],[x+.21,h+.792,3.611,.679],[x+.228,h+.71,3.519,.056]],21,11,.211,.198,0x609783,CUPRIC)
 }
 sweepLine([[-4.271,21.671,3.582,1],[-3.839,22.14,3.316,1.07],[-3.773,22.778,3.344,.907],[-4.149,23.113,3.474,.75],[-4.291,23.123,3.477,.031]],17,12,.308,.301,0x75ad93,CUPRIC);
 let needle=(y,d=0)=>[-4.231-.255*(y-23)+d,y,3.664];
 rod(needle(16.746),needle(25.75),.014,shellGold,10,.153,GILT);
 for(let s of [-1,1])sweepLine([needle(25.7),needle(26.04,s*.172),needle(26.6,s*.213),needle(27.28,s*.179),needle(27.394)],18,7,.079,.078,shellGold,GILT);
 let coil=[[-4.82,26.16,3.65],[-5.021,26.08,3.081],[-5.91,25.885,2.954],[-6.67,25.078,3.79],[-6.47,24.41,4.08],[-5.277,24.677,4.122],[-4.84,26.091,3.97],[-4.81,26.177,3.59],[-5.221,25.835,3.592],[-5.65,21.77,4.07],[-5.493,16.11,5.318],[-5.11,11.39,6.04],[-5.634,7.233,6.713],[-5.386,4.739,6.359]];
 sweepLine(coil,108,7,.058,.057,0xf3bf56,GILT)
}
function buildNeedleYard(){
 let [x,y,z,a]=needleSite;
 tile(x,z);
 at(x,y,z,a,()=>{
  lathe(0,-1.22,0,[[0,3.54],[1.5,3.54],[1.73,3.336],[2.511,3.336,0x788376,STONE],[2.681,3.418,vermil,GILT],[2.84,3.502]],20,0xebcba0,FLAGS);
  roundSolid(0,-1.21,0,3.568,3.45);
  for(let i=0;i<6;i++)roundSolid(-.189,1.99+i*3.53,0,3.382-i*.123,3.53);
  around(0,.968,0,3.317,20,(i)=>{
   box(0,-.446,0,.721,.739,.26,0xf9ddb4,FLAGS);torus(0,-.044,.171,.229,.039,vermil,10,GILT);
   for(let s of [-1,1])rod([-.192*s,.144,.22],[.192*s,-.217,.21],.034,vermil,6,.033,GILT)
  });
  sailcloth();oldSailmaker();sleevedArms();
  light(.54,25.48,4.437,9.46,[2.03,1.16,.39],false);
  for(let a of [-1.32,0,1.32]){
   at(0,0,0,a,()=>{
    lamp(0,1.775,3.664,1.42,true);light(0,5.7,3.812,8.747,[1.26,.593,.19])
   })
  }
 });
 buildScaffold();clothYard()
}
