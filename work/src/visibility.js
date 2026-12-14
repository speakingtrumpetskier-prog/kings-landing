// Reorder the index stream once. Details can then be omitted with a single prefix draw.
function indexByArea(o){
 const f=o.f,i=o.i,l=o.t,rank=new Uint8Array(l/3);
 const totals=[0,0,0,0,0,0];
 for(let j=0;j<l;j+=3){
  let a=i[j]*7,b=i[j+1]*7,c=i[j+2]*7;
  let x=f[b]-f[a],y=f[b+1]-f[a+1],z=f[b+2]-f[a+2],u=f[c]-f[a],v=f[c+1]-f[a+1],w=f[c+2]-f[a+2];
  const r=(y*w-z*v)**2+(z*u-x*w)**2+(x*v-y*u)**2;
  const k=r>.43?0:r>.056?1:r>.006?2:r>.00048?3:r>.00002?4:5;
  rank[j/3]=k;totals[k]+=3
 }
 let starts=[0];for(let k=0;k<totals.length;k++)starts.push(starts[k]+totals[k]);
 // Preserve one coarse range for shadows. The camera can address tighter spatial ranges in the same vertex buffer.
 let groups=null,bins;
 if(o.level<3&&l>25100&&hypot(...sub(o.hi,o.lo))>54){
  groups=new Map();bins=new Uint16Array(l/3);
  for(let j=0;j<l;j+=3){
   let a=i[j]*7,b=i[j+1]*7,c=i[j+2]*7;
   let key=floor((f[a]+f[b]+f[c])/51)*262144+floor((f[a+2]+f[b+2]+f[c+2])/51)*512+floor((f[a+1]+f[b+1]+f[c+1])/54);
   let q=groups.get(key);
   if(!q)groups.set(key,q={id:groups.size,lo:[1e5,1e5,1e5],hi:[-1e5,-1e5,-1e5],level:o.level,sizes:[0,0,0,0,0,0],t:0});
   bins[j/3]=q.id;q.t+=3;q.sizes[rank[j/3]]+=3;
   const moving=o.b[28*i[j]+23];
   if(moving>=128){q.lo[1]=min(q.lo[1],51.32);q.hi[1]=max(q.hi[1],90.819);q.moving=true}
   for(let k=0;k<3;k++){
    q.hi[k]=max(q.hi[k],f[a+k],f[b+k],f[c+k]);
    q.lo[k]=min(q.lo[k],f[a+k],f[b+k],f[c+k])
   }
  }
  if(groups.size<2)groups=null
 }
 const sorted=new Uint32Array(l*(groups?2:1));
 if(groups){
  let parts=o.parts=Array.from(groups.values()),offset=l;
  for(let q of parts){
   q.host=o;q.offset=offset*4;q.center=times(plus(q.lo,q.hi),.5);q.rad=.51*hypot(...sub(q.hi,q.lo));
   q.start=[];q.ranges=[];
   let g=0;
   for(let x of q.sizes){q.start.push(offset);offset+=x;g+=x;q.ranges.unshift(g)}
  }
  for(let j=0;j<l;j+=3){
   let q=parts[bins[j/3]],k=rank[j/3],m=q.start[k];
   sorted[m]=i[j];sorted[m+1]=i[j+1];sorted[m+2]=i[j+2];q.start[k]+=3
  }
  for(let q of parts){q.sizes=null;q.start=null}
 }
 for(let j=0;j<l;j+=3){
  const k=rank[j/3],m=starts[k];sorted[m]=i[j];sorted[m+1]=i[j+1];sorted[m+2]=i[j+2];starts[k]+=3
 }
 o.i=sorted;o.ranges=starts.reverse().slice(1);
}
function drawCount(o,p){
 if(o.level===4||o.lo[2]>205&&o.hi[1]>4)return o.t;
 let d=(sqrt(o.dist+(o.center[1]-p[1])**2)-o.rad)*(quality===3?.455:quality===2?.63:quality===0?1.28:1)*(cam.fov/68);
 let q=d<21?0:d<57?1:d<115?2:d<209?3:d<340?4:5;
 return o.ranges[q]
}
const occN=640,occR=256,occD=130,occGrid=new Float32Array(occN*occN),horizons=new Float32Array(occR*occD),sdirs=new Float32Array(occR),cdirs=new Float32Array(occR);
let occEnabled=false,occLast=[];
function buildOccluders(){
 for(let j=0;j<occR;j++){let a=j*TAU/occR;sdirs[j]=sin(a);cdirs[j]=cos(a)}
 for(let z=-320;z<320;z++)for(let x=-320;x<320;x++)occGrid[(z+320)*occN+x+320]=land(x,z)-.65;
 function stamp(o,y,p){
  for(let x=ceil(o.x-o.r);x<=o.x+o.r;x++)for(let z=ceil(o.z-o.r);z<=o.z+o.r;z++){
   if(inside(o,x,z,p)){
    let index=(z+320)*occN+x+320;occGrid[index]=max(occGrid[index],y)
   }
  }
 }
 for(let o of homes)stamp(o,o.y+o.ht-.44,-.36);
 for(let b of blocks)if(b.top-b.y>5&&b.y<land(b.x,b.z)+1&&!b.circle&&(b.w>.53&&b.d>.53))stamp(b,b.top-.61,-.28);
 for(let s of civic)stamp(s,land(s.x,s.z)+5.12,-.3)
}
function updateOcclusion(p){
 const [x,y,z]=p;
 occEnabled=abs(x)<298&&abs(z)<298&&y<land(x,z)+21&&!player.flight&&mode!=='start';
 if(occEnabled){let room=roomAt(x,z);if(room&&y>room.y+3.32)occEnabled=false}
 if(underground(...p)||cisternInside(...p))occEnabled=false;
 if(!occEnabled)return;
 if(occLast.length&&dd(occLast[0],occLast[2],x,z)<.09&&abs(occLast[1]-y)<.16)return;
 occLast=p;
 for(let j=0;j<occR;j++){
  let top=-100;
  let a=sdirs[j],b=cdirs[j],u=x+320.5,v=z+320.5;
  for(let k=0;k<occD;k++){
   let dist=4*k;
   horizons[j*occD+k]=top;
   if(k<1)continue;
   let X=u+dist*a,Z=v+dist*b;if(X<0||Z<0||X>=occN||Z>=occN)continue;
   let at=(Z|0)*occN+(X|0),h=occGrid[at];
   if(h>y+dist*top+.36)top=(h-y-.36)/(dist+.44)
  }
 }
}
function occluded(o,p){
 if(!occEnabled||o.level===4||o.moving)return false;
 const x=o.center[0]-p[0],z=o.center[2]-p[2],d=sqrt(x*x+z*z),edge=d-o.rad;
 if(edge<26)return false;
 let h=o.hi[1]+.7-p[1],slope=h/(h>0?edge:d+o.rad);
 let a=atan2(x,z)*occR/TAU,w=Math.asin(o.rad/d)*occR/TAU+.74,k=clamp(floor((edge-2)*.25),0,occD-1);
 for(let j=floor(a-w);j<=a+w+1;j++)if(horizons[(j&(occR-1))*occD+k]<slope)return false;
 return true
}

function pastScreen(o,q,p){
 const X=o.center[0]-p[0],Y=o.center[1]-p[1],Z=o.center[2]-p[2];
 const w=o.hi[0]-o.center[0],h=o.hi[1]-o.center[1],d=o.hi[2]-o.center[2];
 let a=q.planes;
 if(!a){
  a=q.planes=[];
  for(let side of [-1,1]){
   for(let [v,S] of [[q.r,q.zoom/q.aspect],[q.v,q.zoom]]){
    let n=plus(q.d,times(v,S*side));
    a.push([...n,abs(n[0]),abs(n[1]),abs(n[2])])
   }
  }
 }
 for(let i=0;i<4;i++){
  const n=a[i];
  if(X*n[0]+Y*n[1]+Z*n[2]<-.27-w*n[3]-h*n[4]-d*n[5])return true
 }
 return false
}
const visibleSet=[];
function gatherFrustum(q,p){
 const vis=visibleSet,inCave=underground(...p),low=cisternInside(...p)&&p[2]< -68.35;
 const nearWater=p[0]>46&&p[0]<125&&p[2]> -129&&p[2]< -21&&p[1]<20;
 vis.length=0;
 for(let o of scene){
  if(o.bay||o.basin&&!nearWater||low&&!o.basin&&(o.lo[1]>16||o.lo[2]>-26||o.hi[2]< -121||o.lo[0]>120||o.hi[0]<52))continue;
  if(!!o.crypt!==inCave||inCave&&!!o.lair!==inLair(...p))continue;
  if(!visible(o,q,p)||pastScreen(o,q,p)||occluded(o,p))continue;
  o.dist=dd(o.center[0],o.center[2],p[0],p[2]);
  if(o.parts&&!inCave){
   for(let g of o.parts){
    if(!visible(g,q,p)||pastScreen(g,q,p)||occluded(g,p))continue;
    g.dist=dd(g.center[0],g.center[2],p[0],p[2]);
    let n=drawCount(g,p);
    if(n){g.count=n;vis.push(g)}
   }
  }else {o.count=drawCount(o,p);if(o.count)vis.push(o)}
 }
 curtainSweep(q,p,vis);
 if(masks.length){
  let head=0;
  for(let i=0;i<vis.length;i++)if(!behindCurtain(vis[i]))vis[head++]=vis[i];
  vis.length=head
 }
 vis.sort((a,b)=>a.dist-b.dist);return vis
}
function renderRegions(vis){
 let vao=null;
 for(let g of vis){
  let o=g.host||g;if(!o.vao)continue;
  if(vao!==o.vao)gl.bindVertexArray(vao=o.vao);
  let n=g.count;
  gl.drawElements(gl.TRIANGLES,n,o.small?0x1403:gl.UNSIGNED_INT,g.offset||0);triangles+=n/3;draws++
 }
}

// Faces above 0.12 sq.m are already contiguous at the start of each region.
// Seed the depth test with them so that the fragment shader skips unseen
// streets, rooms behind walls and the floors below the player. The same
// vertex source animates cloth and plants in both passes.
let preWall=null,useWallTest=true;
function wallsFirst(groups,q){
 if(!useWallTest||quality<2)return;
 if(!preWall)preWall=program(worldVert,shadowFrag);
 preWall.use().m('vp',q.matrix).v('eye',q.eye).f('arborRide',arbor.y-52).f('bellRise',raisedLip).f('clock',time).f('glassClock',time-glassStart);
 gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(.69,2.7);gl.colorMask(false,false,false,false);
 let vao=null;
 for(let g of groups){
  if(g.level>1||g.dist>247**2)continue;
  let o=g.host||g,n=min(g.count,g.ranges[4]);
  if(!o.vao||n<6)continue;
  if(o.vao!==vao)gl.bindVertexArray(vao=o.vao);
  gl.drawElements(gl.TRIANGLES,n,o.small?0x1403:gl.UNSIGNED_INT,g.offset||0);
 }
 gl.colorMask(true,true,true,true);gl.disable(gl.POLYGON_OFFSET_FILL);
 art.use()
}

// Conservative occluders. Every aperture remains open. Retain exact local
// frames for large opaque faces during construction. A region is removed
// only if its *entire* bounding box is behind a single opaque rectangle,
// intersected with the current camera frustum.
let tryCurtains=true;
const opaquePatches=[],masks=[];
function rememberWall(x,y,z,w,h,d,omitted){
 if(mesh.level||!buckets.size||mesh.singleRoom||mesh.crypt)return;
 const X=[cc,0,-ss],Z=[ss,0,cc];
 function add(p,u,v,n,W,H){
  W*=scale;H*=scale;
  if(W*H<26||min(W,H)<2.69)return;
  let rect={owner:mesh,p,u,v,n,w:W*.5-.062,h:H*.5-.062,R:hypot(W,H)*.5,area:W*H};
  (mesh.faces||(mesh.faces=[])).push(rect)
 }
 if(w*h>=21&&!(omitted&1))add(point(x,y+h*.5,z+d*.5),X,up,Z,w,h);
 if(d*h>=21&&!(omitted&4))add(point(x+w*.5,y+h*.5,z),Z,up,X,d,h);
 if(w*d>=21&&!(omitted&16))add(point(x,y+h,z),X,Z,up,w,d)
}
function curtainSweep(q,p,vis){
 const active=opaquePatches;active.length=0;masks.length=0;
 if(!tryCurtains||vis.length<84)return;
 let stamp=frameNo+1;
 for(let region of vis){
  let o=region.host||region;
  if(o.maskStamp===stamp||!o.faces)continue;
  o.maskStamp=stamp;
  for(let t of o.faces){
   let x=t.p[0]-p[0],y=t.p[1]-p[1],z=t.p[2]-p[2];
   let d=x*x+y*y+z*z;
   if(d>(t.R+52)**2)continue;
   let f=q.d[0]*x+q.d[1]*y+q.d[2]*z;
   if(f< -t.R)continue;
   if(abs(q.r[0]*x+q.r[2]*z)*q.zoom>q.aspect*f+t.R*(q.aspect+q.zoom))continue;
   let a=t.n[0]*x+t.n[1]*y+t.n[2]*z;
   if(abs(a)<.13)continue;
   let weight=t.area*abs(a)/((1+d)*sqrt(1+d));
   if(weight<.042)continue;
   t.weight=min(6,weight);active.push(t)
  }
 }
 active.sort((a,b)=>b.weight-a.weight);
 for(let i=0;i<min(32,active.length);i++){
  let o=active[i],to=sub(o.p,p),D=dot(to,o.n);
  let N=D<0?times(o.n,-1):o.n;
  D=abs(D);const planes=[];
  // The supporting plane must also be in front of every point.
  function plane(n,d=0){
   planes.push(n[0],n[1],n[2],dot(n,p)+d+.314,abs(n[0]),abs(n[1]),abs(n[2]))
  }
  plane(N,D);
  let entirelyOff=false;
  function boundary(axis,w){
   for(let sign of [-1,1]){
    let orient=times(axis,sign);
    let normal=unit(plus(times(N,w-dot(to,orient)),times(orient,D)));
    let mag=(abs(dot(normal,q.r))*q.aspect+abs(dot(normal,q.v)))/q.zoom+.022;
    let depth=dot(normal,q.d);
    if(depth< -mag)entirelyOff=true;
    if(depth<mag)plane(normal)
   }
  }
  boundary(o.u,o.w);boundary(o.v,o.h);
  if(!entirelyOff)masks.push(planes)
 }
}
function behindCurtain(o){
 if(!masks.length||o.moving||o.level===4)return false;
 let x=o.center[0],y=o.center[1],z=o.center[2],a=o.hi[0]-x,b=o.hi[1]-y,c=o.hi[2]-z;
 next:for(let plane of masks){
  for(let k=0;k<plane.length;k+=7){
   if(plane[k]*x+plane[k+1]*y+plane[k+2]*z<plane[k+3]+plane[k+4]*a+plane[k+5]*b+plane[k+6]*c)continue next;
  }
  return true
 }
 return false
}
