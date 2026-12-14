// A volumetric carving, extracted once for each resolution. Each active voxel
// contributes a vertex at the mean of the edge intersections. Adjacent cells
// share a quadrilateral wherever a grid edge changes sign.
const FOSSIL=63;
function shellNet(points,unitSize,sample,finish){
 let [x0,x1,y0,y1,z0,z1]=points,d=unitSize;
 const W=ceil((x1-x0)/d)+1,H=ceil((y1-y0)/d)+1,Q=ceil((z1-z0)/d)+1,R=W*H;
 let field=new Float32Array(R*Q),address=new Uint32Array(R*Q),n=0;
 for(let k=0;k<Q;k++){
  let z=z0+k*d;
  for(let j=0;j<H;j++){
   let y=y0+j*d;
   for(let i=0;i<W;i++,n++)field[n]=sample(x0+i*d,y,z,i,j,k)
  }
 }
 const side=[0,1,W,W+1,R,R+1,R+W,R+W+1],sides=[1,W,R],alpha=[0,2,4,6,0,1,4,5,0,1,2,3];
 function tileFace(k,a,b,flip){
  const p=address[k],q=address[k-a],r=address[k-a-b],s=address[k-b];
  if(mesh.t+6>mesh.i.length){
   let v=new Uint32Array(mesh.i.length*2+256);v.set(mesh.i);mesh.i=v
  }
  let I=mesh.i;
  I[mesh.t++]=p;I[mesh.t++]=flip?s:q;I[mesh.t++]=r;
  I[mesh.t++]=p;I[mesh.t++]=r;I[mesh.t++]=flip?q:s
 }
 let values=new Float32Array(8);
 for(let k=0;k<Q-1;k++)for(let j=0;j<H-1;j++)for(let i=0;i<W-1;i++){
  let a=i+j*W+k*R,inside=field[a]<0,f=0;
  for(let t=0;t<8;t++){let h=values[t]=field[a+side[t]];f|=(h<0)<<t}
  if(f===0||f===255)continue;
  let dx=0,dy=0,dz=0,count=0;
  for(let m=0;m<12;m++){
   let b=alpha[m],axis=m>>2,c=1<<axis,e=values[b],g=values[b+c];
   if((e<0)===(g<0))continue;
   let t=e/(e-g);
   dx+=(b&1)+(axis===0?t:0);dy+=((b>>1)&1)+(axis===1?t:0);dz+=(b>>2)+(axis===2?t:0);count++
  }
  let x=x0+(i+dx/count)*d,y=y0+(j+dy/count)*d,z=z0+(k+dz/count)*d;
  let normal=unit([
   values[1]+values[3]+values[5]+values[7]-values[0]-values[2]-values[4]-values[6],
   values[2]+values[3]+values[6]+values[7]-values[0]-values[1]-values[4]-values[5],
   values[4]+values[5]+values[6]+values[7]-values[0]-values[1]-values[2]-values[3]]);
  address[a]=mesh.n;
  let [col,sh]=finish(x,y,z,normal);
  vertex([x,y,z],normal,x+.32*y,z+.47*y,col,FOSSIL,sh);
  if(j&&k&&(values[1]<0)!==inside)tileFace(a,W,R,!inside);
  if(i&&k&&(values[2]<0)!==inside)tileFace(a,R,1,!inside);
  if(i&&j&&(values[4]<0)!==inside)tileFace(a,1,W,!inside)
 }
}
// Longitudinal profiles of the braincase and premaxilla. Cheeks bridge the
// underside of the orbit, nasal bones narrow between the external openings.
const muzzleKeys=[
 [-1.824,.011,1.656,.017],[-1.744,.569,1.609,.339],[-1.527,1.044,1.616,.691],
 [-1.279,1.347,1.673,.921],[-.731,1.446,1.736,1.106],[-.411,1.401,1.811,1.145],
 [.023,1.407,1.776,1.116],[.611,1.236,1.814,.911],[.903,1.108,1.792,.777],
 [1.283,.956,1.762,.657],[1.691,.888,1.801,.519],[2.16,.821,1.781,.497],[2.523,.842,1.822,.511],
 [2.86,.722,1.816,.467],[3.055,.515,1.887,.299],[3.139,.278,1.884,.217],[3.207,.021,1.874,.026]
];
const dentaryKeys=[
 [-1.491,.72,.106,.713,.118],[-1.313,1.05,.281,.648,.314],[-.988,1.271,.278,.586,.473],
 [-.561,1.263,.218,.513,.393],[-.073,1.113,.203,.384,.284],[.53,.849,.15,.309,.219],[1.17,.724,.132,.278,.207],
 [1.83,.643,.13,.284,.162],[2.5,.547,.164,.25,.179],[2.817,.329,.261,.259,.192],
 [2.949,.167,.269,.243,.177],[3.008,.064,.176,.278,.138],[3.07,.021,.013,.284,.017]
];
function lowerRim(z){return 1.033+.191*z+.059*cos(3.117*z)+.087*exp(-((z-1.346)**2)*12)}
function dinosaurCranium(fine){
 let D=fine?.0398:.0676,X=ceil(1.861/D)*D,z0=-2.044;
 let profiles=Array.from({length:ceil(5.769/D)},(_,i)=>{
  let z=z0+i*D;
  let m=shapeAt(muzzleKeys,z),low=shapeAt(dentaryKeys,z);
  return [...m,...low,lowerRim(z)]
 });
 function ov(x,y,z,a,b,c){
  x/=a;y/=b;z/=c;return (sqrt(x*x+y*y+z*z)-1)*min(a,b,c)
 }
 const uni=(a,b,h=.111)=>min(a,b)-max(0,h-abs(a-b))**2/(4*h);
 const cut=(a,b,h=.051)=>-uni(-a,b,h);
 function field(xx,y,z,i,j,k){
  let x=abs(xx),p=profiles[k];
  if(y<-.1||y>3.271||x>1.719||z< -1.897||z>3.244)return .27;
  let head=.39,jaw=.56;
  if(z>=-1.826&&z<=3.207&&y>.256){
   let w=p[0],Y=p[1],ht=p[2],rim=p[7];
   let a=x/w,b=(y-Y)/ht;
   let body=(sqrt(a*a+b*b)-1)*min(w,ht);
   let shelf=(sqrt((a*.971)**2+((y-rim-.144)/.256)**2)-1)*.247;
   head=uni(body,shelf,.116);
   if(z<1.3){
    // Long superciliary keels and deep temporal arches.
    let arch=ov(x-.943+.195*z,y-2.692+.21*z-.287*(x-.72),z-.034,.661,.278,.811);
    head=uni(head,arch,.121);
    head=uni(head,ov(x-1.258,y-1.47+.068*z,z+.103,.391,.382,.954),.147);
    head=uni(head,ov(x-1.28,y-.911+.22*(z+.718),z+.871,.326,.458,.497),.115)
   }
   head=cut(head,y-rim,.067);
   if(z>-.7)head=cut(head,ov(x,y-rim+.166,z-1.184,.635,.351,1.815),.072);
   if(z<1.793){
    // Hollow inner cranial vault and the foramen at the back.
    head=cut(head,ov(x,y-1.868,z+.339,.947,.706,1.196),.066);
    head=cut(head,ov(x,y-1.474,z+1.603,.369,.413,.622),.057);
    // Socket through the zygoma. The rim bulges over the brow on the outside.
    head=cut(head,ov(x-1.147-.261*(z-.41),y-2.049-.182*x+.071,z-.456+.478*(x-1.045),.883,.573,.592),.043);
    head=cut(head,ov(x-1.032,y-2.021-.147*z,z+.873+.23*x-.6*(y-1.919),.819,.444,.335),.066);
    head=cut(head,ov(x-.658+.081*z,y-2.413,z+.879,.276,.711,.408),.052)
   }
   if(z>.334){
    head=cut(head,ov(x-.831,y-1.924+.074*(z-1.34)+.106*(x-.832),z-1.431+.318*(y-1.88),.831,.302,.476),.038);
    head=cut(head,ov(x-.428+.291*(z-2.676),y-1.986+.226*(z-2.678),z-2.783,.256,.344,.737),.037);
    head=cut(head,ov(x,y-1.76,z-2.486,.407,.101,.471),.032)
   }
   if(z<.36)head=cut(head,ov(x-1.231,y-1.263,z+.194,.145,.163,.187),.03)
  }
  if(z> -1.491&&z<3.068&&y<1.447){
   let a=(x-p[3])/p[4],b=(y-p[5])/p[6];
   jaw=(sqrt(a*a+b*b)-1)*min(p[4],p[6]);
   jaw=cut(jaw,ov(x-1.144,y-.463+.144*z,z+.499,.546,.113,.514),.028);
   if(z<.046)jaw=uni(jaw,ov(x-1.122,y-.679,z+.931,.302,.42,.344),.081)
  }
  let g=uni(head,jaw,.053);
  if(g<.1)g+=.008*sin(29.42*xx+.415*sin(17.8*z))*sin(23.1*y+3*xx)+.006*sin(33.7*z+27.3*xx)*sin(y*7.04);
  return g
 }
 let shade=(x,y,z,n)=>{
  let old=noise(x*4+z*5,y*6-.25*x),gold=.186+.521*old+.131*sin(z*5.4+4.8*y);
  let dark=1-.368*clamp(-n[1])-.123*clamp(-z);
  return [blend(0x86614b,0xecd4a6,clamp(gold)),clamp(dark,.43,1)]
 };
 shellNet([-X,X,-.21,3.482,z0,3.414],D,field,shade)
}

// Longitudinal ridges over a tapering keratin sheath. The roots are scarred
// and the cross sections turn from a flattened oval to a three-sided point.
function ribbedHorn(path,r,large,age=0){
 let keys=path.map((p,i)=>[i/(path.length-1),...p]),n=large?24:11,s=large?26:10;
 let rows=[],f=[1,0,0];
 for(let i=0;i<=s;i++){
  let t=i/s,q=shapeAt(keys,t),a=unit(sub(shapeAt(keys,t+.004),shapeAt(keys,t-.004)));
  let u=unit(cross(f,a));f=unit(cross(a,u));rows.push([q,u,f])
 }
 patchGrid(n,s,(a,t,i,j)=>{
  let [p,e,g]=rows[j],q=a*TAU+.57*t;
  let ring=1+.064*cos(t*TAU*10+.636*sin(q*3))*(1-t)+.053*sin(3*q)+.031*sin(7*q+t);
  let R=r*max(.017,p[3])*ring;
  let point=plus(p,plus(times(e,.941*sin(q)*R),times(g,cos(q)*R)));
  let c=blend(0x896041,0x4f3128,clamp(t*.94+.21*age));
  if(t<.197)c=blend(0xc19063,c,t*5);
  return [point,tint(c,.916+.162*cos(11*q+.09*t)+.08*sin(t*61.7)),FOSSIL,a*2.79,t,.951-.212*(1-t)]
 },true);
}
function deepFangs(side,large,jaw=false){
 let spacing=jaw?13:14,base=jaw?-.15:.156,head=jaw?.43:1.129,bright=0xffe0ad;
 for(let i=0;i<spacing;i++){
  let t=i/(spacing-1),z=base+(jaw?3.004:2.706)*t,rnd=hash(i+903,side*721);
  let x=jaw?shapeAt(dentaryKeys,z)[0]:shapeAt(muzzleKeys,z)[0]*.909;
  let y=jaw?sumJaw(z):lowerRim(z)+.143;
  if(!jaw&&t>.902)x*=1-.13*smooth(.92,1,t);
  let scale=.821+.32*rnd,canine=!jaw&&(i===10||i===4);
  let l=(jaw?.212+.231*t:.5+.113*t)*scale;
  if(canine)l+=i===4?.248:.482;
  if(i===(jaw?9:7)&&side===1)l*=.34;
  let d=jaw?1:-1,r=(canine?.122:jaw?.064:.085)*scale;
  let hook=canine?.194:.113,tooth=u=>[side*(x+.041*sin(PI*u)-.074*u*u),y+l*u*d,z-hook*u*u+.052*u];
  let line=[[-.14,.38],[.024,1.029],[.186,.981],[.357,.89],[.712,.499],[.942,.166],[1,.014]];
  let p=line.map(([u,a])=>[...tooth(u),a]);
  sweepLine(p,large?14:8,large?10:6,r,r*.892,(u,t)=>tint(blend(0x9a683d,bright,smooth(.08,.54,t)),.886+.057*sin(43*u)+.093*sin(3.9*t)),FOSSIL);
  if(large)sweepLine([[-.21,.86],[-.063,1.286],[.026,1.22],[.117,.939]].map(([u,a])=>[...tooth(u),a]),7,9,r,r*.878,0x976442,FOSSIL)
 }
 function sumJaw(z){let p=shapeAt(dentaryKeys,z);return p[2]+p[3]*.668}
}
let specimenShell=[];
function museumCast(large,age){
 let i=large?1:0;
 if(!specimenShell[i]){
  let M;absolute(()=>M=model(()=>dinosaurCranium(large)));specimenShell[i]=M
 }
 let o=specimenShell[i],M=pose(null,ox,oy,oz,ang);
 for(let i=0;i<9;i++)M[i]*=scale;
 let start=mesh.n;
 instance(o,M);
 let v=mesh.f;
 for(let i=start;i<mesh.n;i++){
  for(let a=0;a<3;a++){let value=v[i*7+a];mesh.lo[a]=min(mesh.lo[a],value);mesh.hi[a]=max(mesh.hi[a],value)}
  if(age>.41){let q=i*28+24;mesh.b[q]=mesh.b[q]*.856;mesh.b[q+1]=mesh.b[q+1]*.817;mesh.b[q+2]=mesh.b[q+2]*.744}
 }
 let amber=0xbf8a51;
 for(let s of [-1,1]){
  let a=s*.264*age;
  ribbedHorn([[s*.843,2.394,-.433,1.26],[s*1.113,2.706,-.822,1.061],[s*1.504,2.987,-1.421,.789],[s*(1.684+a),3.077,-2.073,.558],[s*(1.683+a),3.469,-2.812,.282],[s*(1.464+a),3.868-age*.229,-2.996,.019]],.424,large,age);
  ribbedHorn([[s*1.144,2.117,-.441,1.13],[s*1.488,2.251,-.748,.857],[s*1.981,2.183,-1.278,.579],[s*2.37,2.293,-1.975,.29],[s*2.317,2.598,-2.49,.021]],.294,large,age);
  ribbedHorn([[s*1.145,1.661,-.553,1.088],[s*1.577,1.714,-.919,.789],[s*1.899,1.469,-1.39,.51],[s*2.263,1.516,-2.183,.023]],.253,large);
  // Bone crest over the eye and the curve of the resilient cheek.
  let brow=[[s*.491,2.469,.932,.346],[s*.709,2.525,.914,.946],[s*1.083,2.636,.607,1.084],[s*1.434,2.928,.167,.742],[s*1.491,2.932,-.361,.347],[s*1.719,3.38,-.811,.022]];
  sweepLine(brow,large?32:12,large?16:7,.149,.186,(u,t)=>tint(0x97724b,.921+.097*sin(u*41+t)),FOSSIL,[1,0,0]);
  for(let j=0;j<6;j++){
   let x=(1.023+.096*j)*s,y=2.621+j*.047,z=.631-j*.146;
   ribbedHorn([[x,y,z,1],[x+.081*s,y+.136,z-.053,.814],[x+s*.223,y+.256+j*.039,z-.091-.027*j,.044]],.094,false)
  }
  ribbedHorn([[s*.303,2.201,1.583,1.021],[s*.317,2.352,1.391,.868],[s*.344,2.539,1.162,.383],[s*.329,2.711,.996,.05]],.118,false);
  deepFangs(s,large);deepFangs(s,large,true);
  // Jaw hinges, pterygoids and the divided roof of the mouth.
  sweepLine([[s*1.32,1.279,-.947,.607],[s*1.14,1.12,-.847,1.13],[s*.888,.989,-.546,.768],[s*.59,1.073,.392,.521],[s*.336,1.196,.727,.08]],17,8,.199,.231,0xb48a57,FOSSIL);
  for(let k=0;k<2;k++){
   let x=s*(.147+.392*k);
   sweepLine([[x,1.843-k*.064,2.931,.671],[x*.946,1.915-k*.026,3.027,.951],[x*.92,2.059-k*.063,3.127,.514],[x*.87,2.206-k*.117,3.166,.013]],11,7,.092,.081,0xc59861,FOSSIL)
  }
 }
 for(let i=0;i<8;i++){
  let z=1.979-i*.472;
  let q=shapeAt(muzzleKeys,z),y=q[1]+q[2]-.113,k=.249+i*.073;
  ribbedHorn([[0,y,z,1.214],[.024,y+.176,z-.046,.972],[.049,y+k*.684,z-.156,.68],[.03,y+k,z-.343-i*.043,.014]],.159+.012*i,false,.12*i)
 }
}
function skull(x,y,z,s=1){
 at(x,y,z,s===1.64?-.132:0,()=>{
  // Preserve the original object's deterministic stream for other rooms.
  for(let i=0;i<254;i++)rng();
  let first=mesh.n;museumCast(s>1.53,clamp(s*.53-.382));hangSkull(first,s);
  solid(0,0,0,3.44,2.7,4.34);if(s===1.64)solid(0,0,2.539,1.461,2.1,1.162)
 },s)
}

// Curl the snout down to the viewer. The jaw stays on its timber support.
// Work in local coordinates and carry the normals with the upper skull.
function hangSkull(first,age){
 let f=mesh.f,b=mesh.b;
 for(let i=first,j=7*first;i<mesh.n;i++,j+=7){
  let dx=(f[j]-ox)/scale,dz=(f[j+2]-oz)/scale,x=dx*cc-dz*ss,y=(f[j+1]-oy)/scale,z=dz*cc+dx*ss;
  let t=smooth(.63,1.005,y+.04*max(-z,0)),angle=(.137+.013*age)*t;
  let w=smooth(.644,2.08,y)*smooth(1.656,.233,z);
  let X=x*(1+.198*w-.126*smooth(1.399,3.22,z));
  let Z=z*cos(angle)+(y-1.22)*sin(angle),Y=1.22+(y-1.22)*cos(angle)-z*sin(angle)-.032*t;
  f[j]=ox+scale*(X*cc+Z*ss);f[j+1]=oy+scale*Y;f[j+2]=oz+scale*(Z*cc-X*ss);
  let k=j*4+20,u=b[k]-128,v=b[k+1]-128,a=b[k+2]-128;
  let q=a*cc+u*ss,Q=q*cos(angle)+v*sin(angle);
  b[k]=128+clamp(u+ss*(Q-q),-126,126);b[k+1]=128+clamp(v*cos(angle)-q*sin(angle),-126,126);b[k+2]=128+clamp(a+cc*(Q-q),-126,126);
  for(let h=0;h<3;h++){mesh.lo[h]=min(mesh.lo[h],f[j+h]);mesh.hi[h]=max(mesh.hi[h],f[j+h])}
 }
}
