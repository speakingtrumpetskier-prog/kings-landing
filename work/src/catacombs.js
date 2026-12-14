// The same street coordinates have separate, overlapping floor plans.
function makeBelow(W,H,Left,Top,depth){
 const N=W*H,X=i=>i%W*.5+Left,Z=i=>floor(i/W)*.5+Top;
 let walk,prev,q;
 function init(){
  if(walk)return;
  walk=new Uint8Array(N);prev=new Int32Array(N);q=new Int32Array(N);
  for(let i=0;i<N;i++){
   let x=X(i),z=Z(i),y=floorAt(x,z,depth);
   if(abs(y-depth)<.2&&!obstructed(x,y,z,.346))walk[i]=1
  }
 }
 function start(p){
  let id=round((p.z-Top)*2)*W+round((p.x-Left)*2),best=100,k=-1;
  for(let v=-6;v<=6;v++)for(let u=-6;u<=6;u++){
   let i=id+v*W+u;
   if(walk[i]&&dd(p.x,p.z,X(i),Z(i))<best){k=i;best=dd(p.x,p.z,X(i),Z(i))}
  }
  return k
 }
 function seek(A,B){
  init();let a=start(A),b=start(B);if(a<0||b<0)return null;
  prev.fill(-1);prev[a]=a;q[0]=a;let l=0,r=1;
  while(l<r){
   let i=q[l++];
   if(i===b)break;
   function cross(j){
    if(walk[j]&&prev[j]<0){prev[j]=i;q[r++]=j}
   }
   cross(i+1);cross(i-1);cross(i+W);cross(i-W);
   for(let u of [-1,1])for(let v of [-W,W])if(walk[i+u]&&walk[i+v])cross(i+u+v)
  }
  if(prev[b]<0)return null;
  let left=0,pts=[];
  for(let k=b;;k=prev[k]){
   let x=X(k),z=Z(k);pts.push({x,z,y:floorAt(x,z,depth),left});
   if(k===a)break;
   left+=hypot(x-X(prev[k]),z-Z(prev[k]))
  }
  return pts.reverse()
 }
 return {seek}
}
const belowPath=makeBelow(260,216,134,37,vaultDepth),lairPath=makeBelow(354,354,-55,-225,lairDepth);
function ordinaryLeg(P,s){
 let from=underground(P.x,P.y,P.z);
 if(from){
  if(s.below){
   let pts=belowPath.seek(P,s);
   return pts?.length?{pts,task:''}:null
  }
  let gate=cryptPortals[s.name==='The Postern'?3:s.name==='The Black Cells'||s.z>104&&s.x>116?2:s.x<169?1:0];
  let pts=belowPath.seek(P,gate.up);
  return pts?.length?{pts,task:gate.up.label}:null
 }
 if(s.below){
  let post=P.x>255&&P.z>40&&P.z<158;
  let portal=cryptPortals[post?3:P.y<47&&P.x>166&&P.z>102?2:s.room===0||P.x<155?1:0];
  let t=portal.down;
  let r=firstSurfaceLeg(P,{name:post?'The Postern':'Passage',x:t.x,y:t.y-1.13,z:t.z});
  if(!r)return null;
  if(!r.task)r.task=t.label;
  return r
 }
 return firstSurfaceLeg(P,s)
}
// Draw the vault plan from the very same room and corridor dimensions as the meshes.
function underPlan(c,xy,k,w,h,small=false){
 c.save();c.fillStyle='#4e4a40';c.fillRect(0,0,w,h);
 if(!small){
  c.strokeStyle='#f6eac20f';c.lineWidth=1;
  let n=8*k;
  for(let x=xy(134,39)[0]%n;x<w;x+=n){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}
  for(let z=xy(134,39)[1]%n;z<h;z+=n){c.beginPath();c.moveTo(0,z);c.lineTo(w,z);c.stroke()}
 }
 const stone='#dbbf8c',border='#201f19',mid='#b99b65';
 for(let i=0;i<2;i++){
  c.strokeStyle=i?stone:border;c.lineWidth=4.36*k+(i?0:4);
  for(let [a,b] of vaultWays){
   let A=vaultRooms[a],B=vaultRooms[b];
   c.beginPath();c.moveTo(...xy(A.x,A.z));c.lineTo(...xy(B.x,B.z));c.stroke()
  }
  for(let r of vaultRooms){
   const [x,z]=xy(r.x,r.z),R=k*r.r+(i?0:2);
   c.fillStyle=i?stone:border;c.fillRect(x-R,z-R,2*R,2*R)
  }
 }
 for(let r of vaultRooms){
  let [x,z]=xy(r.x,r.z),R=k*r.r;
  if([5,4].includes(r.i)){
   circle2(c,x,z,R*.63,'#49787a','#79572e',1.41);
   if(r.i===5){c.fillStyle=stone;c.fillRect(x-R,z-k,R*2,2*k);c.fillRect(x-k,z-R,k*2,R*2)}
  }
  for(let s of [-1,1])for(let u of [-1,1])circle2(c,x+R*.74*s,z+R*.74*u,k*.57,'#544330');
  if(r.i===1||r.i===6){
   circle2(c,x,z,R*.48,null,mid,1.44);circle2(c,x,z,R*.35,null,mid,1.44)
  }
  if(r.exit){
   let [u,v]=xy(r.exit.x,r.exit.z);c.fillStyle='#7d3c25';
   for(let j=-2;j<=2;j++)c.fillRect(u-k*(.89+j*.109),v+j*k*.42,k*(1.78+j*.218),max(1,.26*k))
  }
 }
 if(!small){
  c.fillStyle='#e7d2a5';c.textAlign='center';c.font='12px Georgia,serif';
  c.fillText('T H E    P A S S A G E S     /     A E G O N ’ S    H I L L',w*.5,34);
  if(w>580){c.font='italic 14px Garamond,Georgia,serif';c.fillText('Four exits',64,h-37)}
 }
 c.restore()
}
