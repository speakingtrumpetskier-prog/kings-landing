// The big clusters catch broad light. Fine twig geometry enters in the
// nearer band, including compound leaves, branch forks and sprays of fruit.
const arbours=[],foliageNow=new Set();
function plantRecord(x,y,z,type,c,range=1){
 let [X,Y,Z]=point(x,y,z);
 let o={x:X,y:Y,z:Z,type,c,angle:ang,r:scale*range,branches:[],seed:round(X*7311+Z*276.52+Y*57.295)};
 arbours.push(o);
 return o
}
function leafMass(x,y,z,rx,ry,rz,col,n=8,h=5,m=40,rough=.25){
 let row,prev;
 for(let j=0;j<=h;j++){
  const lat=(j/h-.5)*PI,cl=cos(lat),sl=sin(lat);
  prev=row;row=[];
  for(let i=0;i<n;i++){
   let t=roll(-1,1),k=rough?1+rough*t:1,a=i*TAU/n+.32*j;
   let p=[x+rx*cl*sin(a)*k,y+ry*sl*(j===0||j===h?1:k),z+rz*cl*cos(a)*k];
   let U=[sin(a)*cl*1.32,sl*.77+.288,cos(a)*cl*1.32];
   let N=unit(plus(U,[.128*t,.193*t,.021*t]));
   let q=(.68+.415*j/h)*(j===0||j===h?1:1+.132*t);
   row.push([p,N,(p[0]+.83*p[2])*.368,(p[1]+.75*p[2])*.448,tint(col,q),40,.567+.427*j/h])
  }
  if(j===0)continue;
  for(let i=0;i<n;i++){
   let k=(i+1)%n;
   if(j===1){vertex(...prev[i]);vertex(...row[k]);vertex(...row[i]);mesh.face(false)}
   else if(j===h){vertex(...prev[i]);vertex(...prev[k]);vertex(...row[i]);mesh.face(false)}
   else{vertex(...prev[i]);vertex(...prev[k]);vertex(...row[k]);vertex(...row[i]);mesh.face(true)}
  }
 }
}
function tips(X,Y,Z,R,H,D,col,k,amount,fruit=0){
 let count=ceil(amount*.629);
 for(let i=0;i<count;i++){
  let a=i*2.39996+k+.261*rng();
  let v=2*((i+.41)/count)-1,rad=sqrt(1-v*v),r=roll(.917,1.24);
  let dx=sin(a)*rad*R,dz=cos(a)*rad*D,dy=H*v;
  let start=[X+.579*dx,Y+.42*dy,Z+.548*dz];
  let end=[X+dx*r,Y+dy*r+.047,Z+dz*r];
  let c=tint(col,(.99+.227*v)*roll(.898,1.3));
  let twig=odds(.45);
  if(twig){
   let mid=plus(times(plus(start,end),.5),[.036,.119,-.063]);
   rod(start,mid,.016,0x514024,4,.012);
   rod(mid,end,.011,0x625437,3,.003)
  }
  for(let j=0;j<6;j++){
   let b=a+.57*PI+(j-2.5)*.816;
   let h=roll(-.238,.233)+v*.154,l=roll(.152,.367);
   let p=plus(end,[-(j/6)*.318*dx,roll(-.06,.062)-.079*j*v,-(j/6)*.347*dz]);
   curledLeaf(p,b,clamp(h/l,-.72,1.1),l*.745,l*roll(.366,.652),tint(c,roll(.819,1.251)),.417);
   if(j===4&&fruit&&odds(.273)){
    rod(p,plus(p,[.022,-.096,.024]),.008,0x827142,3);
    ball(p[0]+.029,p[1]-.155,p[2]+.032,.073,.086,.079,tint(fruit,roll(.821,1.193)),6,3)
   }
  }
 }
}
function fineTree(o){
 const c=o.c;
 if(o.type==='shrub'){
  tips(0,.468,0,.982,.749,.885,c,2,64,0);
  if(o.petals||abs(o.seed)%3!==0)sprayRose(o);
  return
 }
 if(o.type==='cypress'){
  for(let i=0;i<161;i++){
   const a=2.39996*i+roll(-.029,.329),y=roll(1.341,6.454),p=(y-1.3)/5.2;
   const r=(.655+.102*sin(p*4.123)-.478*p**1.52)*roll(.746,1.23);
   let x=r*sin(a),z=r*cos(a),s=1-.666*p,b=PI/2-a;
   let tone=tint(c,(.875+.256*p)*roll(.87,1.4));
   rod([x*.519,y-.384*s,z*.538],[x,y,z],.033*s,tone,4,.047*s,FOLIAGE);
   for(let k=0;k<7;k++){
    let j=(k-3)*.513; 
    curledLeaf([x,y-.023,z],b+j,roll(.629,1.764),roll(.137,.223)*s,roll(.058,.095)*s,tint(tone,roll(.836,1.291)),.25)
   }
  }
  return
 }
 if(o.type==='spire'){
  for(let j=0;j<8;j++){
   let y=1.423+j*.681,r=1.124-.069*j;
   tips(0,y,0,r,1.041,r,tint(c,.87+j*.071),j,53);
  }
 }else{
  let j=0;
  let fruit=odds(.333)?pick([0xe27925,0xffb847,0xd43f25]):0;
  if(o.type==='weir')fruit=0;
  for(let [x,y,z,col] of o.branches){
   tips(x,y,z,1.563,1.248,1.492,col,j++,o.type==='weir'?108:58,fruit);
   for(let i=-1;i<=1;i++){
    let a=j*2.39956+i*1.753,h=roll(-.48,.76);
    let L=[x*.46,y-1.25,z*.46],P=[x+.594*sin(a),y-1.023+.313*h,z+.62*cos(a)],Q=[x+1.271*sin(a),y-.769+.463*h,z+1.215*cos(a)];
    let bark=o.type==='weir'?0x8d644b:0x633f2b;
    rod(L,P,.056,bark,6,.037,OAK);rod(P,Q,.037,bark,5,.015,OAK);
    for(let l=0;l<7;l++)twigLeaf(...Q,a+l*.925,roll(-.386,.569),roll(.112,.228),.062,tint(col,roll(.78,1.42)),.067)
   }
  }
 }
}
function streamLeaves(x,y,z,dead){
 let reach=quality===3?81:quality===2?54:quality===1?41:28;
 for(let t of foliageNow){
  if(dd(x,z,t.x,t.z)+(t.y+2-y)**2>(reach+16)**2){
   dead.add(t.model);t.model.dispose();t.model=null;foliageNow.delete(t)
  }
 }
 for(let t of arbours){
  if(t.model||dd(x,z,t.x,t.z)+(t.y+2-y)**2>(reach+3*t.r)**2)continue;
  dressingQueue.push({key:dd(x,z,t.x,t.z)+(t.y+2-y)**2+24,place:t})
 }
}
