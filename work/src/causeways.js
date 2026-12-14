// The lanes turn with the contours. Coordinates in a road frame are across and uphill.
// +X is the traveller's right as they look up. -Z is along the path.
const arterial=[
 [[-15,156],[30,140],[63,112],[102,91]],
 [[-10,0],[27,24],[53,55],[102,91]]
];
function streetFrame(A,B,build){
 let dx=B[0]-A[0],dz=B[1]-A[1],len=hypot(dx,dz);
 tile((A[0]+B[0])/2,(A[1]+B[1])/2);
 at(A[0],0,A[1],atan2(-dx,-dz),()=>build(len))
}
function pavingLevel(x,u){
 let X=ox+x*cc-u*ss,Z=oz-u*cc-x*ss;
 return land(X,Z)
}
function causeway(flight,leg,build){streetFrame(arterial[flight][leg],arterial[flight][leg+1],build)}
// Lay a strip along the triangle surface in short sections. The dressed front and
// return edges are modelled separately so that the lip catches the low sun.
function pavedRibbon(x,a,b,w,h,col,mat=STONE,d=1.2,edge=.1,seed=0){
 let n=ceil((b-a)/d),step=(b-a)/n,l=x-w*.5,r=x+w*.5;
 let p=(x,t)=>[x,pavingLevel(x,t)+h,-t],A=p(l,a),B=p(r,a),k=v=>[v[0],v[1]-edge,v[2]];
 for(let j=1;j<=n;j++){
  let u=a+step*j,C=p(r,u),D=p(l,u);
  let c=tint(col,.87+.13*hash(j+floor(a),seed+floor(ox*17))),m=meter[mat]||1;
  quad(A,B,C,D,c,mat,w/m,step/m,1,1,.037*j,fract(-u/m));
  if(edge){
   quad(A,D,k(D),k(A),c,mat,step/m,edge/m,.8,.52);quad(C,B,k(B),k(C),c,mat,step/m,edge/m,.8,.52);
   if(j===1)quad(k(A),k(B),B,A,c,mat,w/m,edge/m,.62,.94);
   if(j===n)quad(k(C),k(D),D,C,c,mat,w/m,edge/m,.6,.91)
  }
  A=D;B=C
 }
}
function endCourse(x,u,w,d,col,h=.092,mat=FLAGS){
 let v=ceil(w/.64);
 for(let i=0;i<v;i++){
  let a=x+w*(i/v-.5),b=a+w/v;
  let p=(x,z)=>[x,pavingLevel(x,z)+h,-z];
  quad(p(a,u),p(b,u),p(b,u+d),p(a,u+d),col,mat,w/(v*meter[mat]),d/meter[mat],.79,1,i*w/(v*meter[mat]))
 }
}
const whiteRoad=0xffe5b9,brownRoad=0xb87955,blackRoad=0x5e6a6f;
function riseStone(a,b,w,n,style=0,x=0,withTrim=true){
 const l=x-w*.5,r=x+w*.5,c=style===0?0xeacba2:style===1?0xffe7ca:0xefcea3;
 const strips=ceil(w/.67);
 let tread=0;
 const stepAt=(u,v)=>{
  let X=l+w*v/strips;
  return [X,pavingLevel(X,u)+.044,-u]
 };
 let H=Array.from({length:strips+1},(_,i)=>stepAt(a,i));
 let dh=(pavingLevel(x,b)-pavingLevel(x,a))/n;
 const fl=walkPlane(x,0,-.5*(b+a),w+.24,b-a);
 fl.roadRise=clamp(.045+dh*.5,.046,.139);
 for(let j=0;j<n;j++){
  let u=mix(a,b,j/n),v=mix(a,b,(j+1)/n),J=[];
  for(let k=0;k<=strips;k++)J.push(stepAt(v,k));
  const shade=tint(c,.89+hash(j+floor(b*15),34)*.16),mat=style?FLAGS:STONE;
  const nose=(i,du,h)=>[J[i][0],J[i][1]+h,-u+du];
  for(let i=0;i<strips;i++){
   const len=w/(strips*meter[mat]),du=i*len+hash(j,67),dv=j*.093;
   const X=nose(i,0,0),Y=nose(i+1,0,0);
   quad(H[i],H[i+1],Y,X,shade,STONE,len,dh/meter[STONE],.6,.84,du,dv);
   quad(X,Y,J[i+1],J[i],shade,mat,len,(v-u)/meter[mat],1,.81,du,dv);
   detail(2,()=>{
    quad(nose(i,.035,-.051),nose(i+1,.035,-.051),nose(i+1,.035,.008),nose(i,.035,.008),shade,mat,len,.016,.72,1,du,dv);
    quad(nose(i,.035,.008),nose(i+1,.035,.008),nose(i+1,-.058,.008),nose(i,-.058,.008),tint(shade,1.16),mat,len,.021,1,1,du,dv);
   })
  }
  for(let i of [0,strips]){
   let X=nose(i,.004,.01);
   tri(X,J[i],H[i],shade,STONE);
   quad(H[i],[H[i][0],H[i][1]-.26,H[i][2]],[J[i][0],J[i][1]-.26,J[i][2]],J[i],shade,STONE)
  }
  H=J
 }
 if(withTrim){
  eachSide(s=>{
   let p=x+s*(w*.5+.151);
   pavedRibbon(p,a,b,.318,.197,style===0?0xe0bd8a:0xffdfb4,FLAGS,.54,.23);
   pavedRibbon(p+s*.234,a,b,.147,.077,style===0?0x826665:0x9d574f,FLAGS,.59,.12);
   detail(2,()=>pavedRibbon(p,a,b,.066,.211,style===0?0x79533d:0xa14430,0,.54,.018));
  })
 }
}
function pathSteps(){
 // Three runs up from the quays, then a fan at the bronze gate.
 causeway(0,0,()=>{
  riseStone(21.61,36.22,3.24,26);
  riseStone(37.7,45.36,3.24,12);
  for(let j of [20.86,21.28,36.46,37.3,45.61])endCourse(0,j,4.29,.241,j===20.86?brownRoad:whiteRoad)
 });
 causeway(0,1,()=>{
  riseStone(2.71,17,3.67,27);
  riseStone(18.38,38.14,3.67,40);
  for(let j of [2.2,17.1,17.41,17.95,38.47])endCourse(0,j,4.52,.304,j===17.41?brownRoad:whiteRoad)
 });
 causeway(0,2,()=>{
  riseStone(3.06,14.25,4.07,20,1);
  riseStone(15.06,27.39,4.81,33,1);
  riseStone(27.86,33.17,5.49,17,1);
  for(let j of [2.31,2.67,14.43,14.75,33.53])endCourse(0,j,4.75,.298,whiteRoad)
 });
 // A broad carriageway. The two walks are stepped and the middle stays open.
 for(let i=0;i<3;i++)causeway(1,i,()=>{
  const [a,b,n]=[[19.95,37.747,29],[7.31,30.69,43],[6.05,48.37,82]][i];
  eachSide(s=>{
   riseStone(a,b,1.6,n,1,s*3.55,false);
   pavedRibbon(s*2.658,a,b,.22,.151,whiteRoad,FLAGS,.58,.18);
   pavedRibbon(s*2.465,a,b,.162,.063,blackRoad,STONE,.59,.089);
   pavedRibbon(s*4.48,a,b,.319,.173,whiteRoad,FLAGS,.55,.207)
  });
  for(let j of [a-.26,a-.59,b+.11,b+.44])endCourse(0,j,9.26,.214,j<a?brownRoad:whiteRoad)
 })
}
function kerbAllowed(street,x,z,u){
 let X=ox+cc*x-ss*u,Z=oz-cc*u-ss*x;
 if(!inCity(X,Z)||X>98&&Z>21)return false;
 let p=[X,Z];
 for(let s of squares)if(dd(X,Z,s[0],s[1])<(s[2]*.932)**2)return false;
 for(let q of zoning.at(X,Z)){
  if(q===street)continue;
  if(q.kind==='road'&&inside(q,X,Z,.18))return false;
  if(q.kind==='building'&&inside(q,X,Z,.66))return false
 }
 return true
}
function margins(){
 for(let r of streets){
  if(r.width<5.2||r.name==='King’s Way'||r.name==='The Hook')continue;
  streetFrame(r.start,r.end,len=>{
   let X=r.width*.376;
   layer(1);
   for(let s of [-1,1]){
    let x=s*X,k=0;
    function span(t,u){
     if(u-t<2.1)return;
     let a=t+.28,b=u-.28;
     pavedRibbon(x,a,b,.264,.086,0xe3c7a4,STONE,.948,.123);
     pavedRibbon(x-.23*s,a,b,.215,.039,0x5d514d,STONE,.92,.058);
    }
    let start=null;
    for(let j=.4;j<len;j+=.75){
     let ok=kerbAllowed(r,x,0,j);
     if(ok&&start==null)start=j;
     if(start!=null&&(!ok||j+.75>=len)){span(start,j);start=null}
    }
   }
  })
 }
}
function gradeStreets(){
 pathSteps();margins();tideGate();highSouk();hookTrading();honoursSteps();fiveWays();wayOfKings()
}
