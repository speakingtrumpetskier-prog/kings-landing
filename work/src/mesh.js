// Coordinates are in metres. The front of a local building faces +Z.
const STONE=1,TILE=2,COBBLE=3,LIME=4,OAK=5,RED=6,FLAGS=7,BROCADE=8,EARTH=9,MEADOW=10,GLASS=11,FIRE=12,GILT=13,SEA=14,LINEN=15,FOLIAGE=16,SMOKE=17,SLATE=18,STAINED=19,WRITING=20,FLOW=21,WINDOW=22,ROCK=23,FLAME=24,GROUND=25,WING=26,SILK=27,POOL=28,WHITE=0xffffff;
const meter=[1,4.3,3.4,3.3,4.5,2.05,4.2,4,2.6,3,3,1,1,1,1,2,2,1,3.6,1,1,1,1.5,6,1,3.3,1,2,1,1,1];
const bronze=0x9c6e38,brass=0xd49c47, iron=0x423c39,dark=0x292529,oak=0xb18b67,cream=0xffedcf, ivory=0xfff6e3, wine=0x972128,ink=0x251d1c,pine=0x314b3e;
let gl, mesh, mats, scene=[], buckets=new Map(), cellX=0,cellZ=0, targetLod=0;
const CELL=36;
// Static vertex stream. A 64 m cell id plus three 16-bit remainders keep
// the whole city on one submillimetre grid. Shared corners on neighbouring
// mesh batches decode to the same value. Animated meshes retain float joints.
function halfUV(u){
 const a=u&0x7fffffff,s=(u>>>16)&32768;
 if(a<0x38800000){
  if(a<0x33000000)return s;
  let k=126-(a>>>23);
  return s|(((a&0x7fffff)|0x800000)+(1<<(k-1)))>>>k
 }
 return s|min(31743,(a-0x38000000+4096)>>>13)
}
function packCity(o){
 const f=o.f,src=new Uint32Array(o.buf),t=new Uint16Array(o.buf);
 for(let i=0,p=0,u=0;i<o.n;i++,p+=7,u+=10){
  let x=round(f[p]*1024),y=round(f[p+1]*1024),z=round(f[p+2]*1024);
  const page=((x>>16)+32)+64*((z>>16)+32)+4096*((y>>16)+8);
  t[u]=x;t[u+1]=y;t[u+2]=z;t[u+3]=page;
  t[u+4]=halfUV(src[p+3]);t[u+5]=halfUV(src[p+4]);
  src[5*i+3]=src[p+5];src[5*i+4]=src[p+6]
 }
 if(o.n<65535){
  const compact=new Uint16Array(o.i.buffer);
  for(let j=0;j<o.i.length;j++)compact[j]=o.i[j];
  o.i=compact.subarray(0,o.i.length);o.small=true;
  if(o.parts)for(let k of o.parts)k.offset/=2
 }
}
class Mesh{
 constructor(level=0,sz=256){
  this.level=level;this.n=0;this.t=0;this.init(sz);this.i=new Uint32Array(sz*2);
  this.lo=[1e8,1e8,1e8];this.hi=[-1e8,-1e8,-1e8];this.built=false;
 }
 init(n){
  this.buf=new ArrayBuffer(n*28);this.f=new Float32Array(this.buf);this.b=new Uint8Array(this.buf);
 }
 clear(){this.n=this.t=0}
 put(x,y,z,nx,ny,nz,u,v,col,m,a){
  if(this.n*7>=this.f.length){let o=this.b;this.init(this.n*2);this.b.set(o)}
  const l=this.lo,h=this.hi;
  if(x<l[0])l[0]=x;if(y<l[1])l[1]=y;if(z<l[2])l[2]=z;
  if(x>h[0])h[0]=x;if(y>h[1])h[1]=y;if(z>h[2])h[2]=z;
  const j=this.n++*7,f=this.f,b=this.b,k=j*4;f[j]=x;f[j+1]=y;f[j+2]=z;f[j+3]=u;f[j+4]=v;
  b[k+20]=128+nx*126;b[k+21]=128+ny*126;b[k+22]=128+nz*126;b[k+23]=m;
  b[k+24]=col>>16;b[k+25]=col>>8;b[k+26]=col;b[k+27]=clamp(a*255,0,255)
 }
 face(quad){
  if(this.t+6>this.i.length){let old=this.i;this.i=new Uint32Array(this.i.length*2);this.i.set(old)}
  const i=this.i,n=this.n-(quad?4:3);let j=this.t;i[j++]=n;i[j++]=n+1;i[j++]=n+2;
  if(quad){i[j++]=n;i[j++]=n+2;i[j++]=n+3}this.t=j
 }
 upload(dyn=false){
  if(!this.n||!gl)return;
  if(!dyn){airGrid(this);indexByArea(this);packCity(this)}
  if(!this.vao){
   this.vao=gl.createVertexArray();gl.bindVertexArray(this.vao);
   this.vbo=gl.createBuffer();this.ibo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.vbo);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,this.ibo);
   const fields=dyn?[[0,3,gl.FLOAT,0],[1,2,gl.FLOAT,12],[2,4,gl.UNSIGNED_BYTE,20],[3,4,gl.UNSIGNED_BYTE,24]]:[[0,4,0x1403,0],[1,2,0x140b,8],[2,4,gl.UNSIGNED_BYTE,12],[3,4,gl.UNSIGNED_BYTE,16]];
   for(const [i,n,type,off] of fields){
    gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,type,i===3,dyn?28:20,off)
   }
  }else{gl.bindVertexArray(this.vao);gl.bindBuffer(gl.ARRAY_BUFFER,this.vbo)}
  const usage=dyn?gl.STREAM_DRAW:gl.STATIC_DRAW;
  gl.bufferData(gl.ARRAY_BUFFER,this.b.subarray(0,this.n*(dyn?28:20)),usage);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,this.parts?this.i:this.i.subarray(0,this.t),usage);
  this.center=times(plus(this.lo,this.hi),.5);this.rad=.5*hypot(...sub(this.hi,this.lo));this.built=true;
  if(!dyn)this.buf=this.b=this.f=this.i=null;
 }
 dispose(){if(this.vao){gl.deleteBuffer(this.vbo);gl.deleteBuffer(this.ibo);gl.deleteVertexArray(this.vao);this.vao=null}}
 draw(n=this.t){if(n&&this.vao){gl.bindVertexArray(this.vao);gl.drawElements(gl.TRIANGLES,n,this.small?0x1403:gl.UNSIGNED_INT,0);triangles+=n/3;draws++}}
}
function tile(x,z,l=0){
 cellX=floor(x/CELL);cellZ=floor(z/CELL);layer(l)
}
function layer(l=0){
 targetLod=l;
 const k=cellX*100000+cellZ*10+l+(fillingCistern?1e9:0)+(layingLairs?1e8:layingVaults?50000000:0);
 mesh=buckets.get(k);
 if(!mesh){mesh=new Mesh(l);mesh.crypt=layingVaults;mesh.lair=layingLairs;mesh.basin=fillingCistern;scene.push(mesh);buckets.set(k,mesh)}
}
function detail(l,fn){
 // An individual room streamed after finishScene already has its own distance cutoff.
 // Its detail needs to stay in that room's mesh and be released with it.
 if(!buckets.size||mesh?.singleRoom){fn();return}
 const old=targetLod;layer(l);fn();layer(old)
}
function finishScene(){for(let o of scene)if(!o.built&&o.n)o.upload();scene=scene.filter(o=>o.t);buckets.clear()}
let ox=0,oy=0,oz=0,cc=1,ss=0,ang=0,scale=1;
function absolute(fn){
 const x=ox,y=oy,z=oz,a=ang,k=scale,s=ss,c=cc;
 ox=oy=oz=ang=ss=0;cc=scale=1;fn();
 ox=x;oy=y;oz=z;ang=a;scale=k;ss=s;cc=c
}
function at(x,y,z,a,fn,s=1){
 const xx=ox,yy=oy,zz=oz,c=cc,d=ss,b=ang,k=scale;
 ox+=scale*(cc*x+ss*z);oy+=y*scale;oz+=scale*(cc*z-ss*x);
 ang+=a;cc=cos(ang);ss=sin(ang);scale*=s;fn();
 ox=xx;oy=yy;oz=zz;cc=c;ss=d;ang=b;scale=k
}
const point=(x=0,y=0,z=0)=>[ox+scale*(x*cc+z*ss),oy+scale*y,oz+scale*(z*cc-x*ss)];
const vec=(v)=>[cc*v[0]+ss*v[2],v[1],cc*v[2]-ss*v[0]];
function vertex(p,n,u,v,c,m,a=1){
 const x=p[0],y=p[1],z=p[2];
 mesh.put(ox+scale*(x*cc+z*ss),oy+scale*y,oz+scale*(z*cc-x*ss),cc*n[0]+ss*n[2],n[1],cc*n[2]-ss*n[0],u,v,c,m,a)
}
function quad(a,b,c,d,col,m=0,w,h,ao=1,sh=ao,off=0,top=0){
 const ab=sub(b,a),ad=sub(d,a),n=unit(cross(ab,ad)),s=meter[m]||1;
 if(w===undefined)w=sqrt(dot(ab,ab))/s;if(h===undefined)h=sqrt(dot(ad,ad))/s;
 vertex(a,n,off,top+h,col,m,ao);vertex(b,n,off+w,top+h,col,m,ao);vertex(c,n,off+w,top,col,m,sh);vertex(d,n,off,top,col,m,sh);mesh.face(true)
}
function tri(a,b,c,col,m=0,uv,ao=1){
 const ab=sub(b,a),ac=sub(c,a),n=unit(cross(ab,ac));
 if(!uv){const k=meter[m]||1,l=sqrt(dot(ab,ab))||.001;uv=[0,0,l/k,0,dot(ab,ac)/l/k,-sqrt(max(0,dot(ac,ac)-(dot(ab,ac)/l)**2))/k]}
 vertex(a,n,uv[0],uv[1],col,m,ao);vertex(b,n,uv[2],uv[3],col,m,ao);vertex(c,n,uv[4],uv[5],col,m,ao);mesh.face(false)
}
// Axis-aligned boxes in the current local frame. Base is at y. Flags omit faces hidden inside masonry.
function box(x,y,z,w,h,d,col,m=0,ao=1,omit=0){
 if((w*h>=21||w*d>=21||h*d>=21)&&m>=1&&m<=7)rememberWall(x,y,z,w,h,d,omit);
 const l=x-w/2,r=x+w/2,f=z+d/2,b=z-d/2,t=y+h,S=meter[m]||1,U=w/S,V=h/S,D=d/S,A=ao<1?ao:.98;
 const a=[l,y,f],e=[r,y,f],i=[r,t,f],k=[l,t,f],p=[l,y,b],q=[r,y,b],u=[r,t,b],v=[l,t,b];
 if(!(omit&1))quad(a,e,i,k,col,m,U,V,A,1);
 if(!(omit&2))quad(q,p,v,u,col,m,U,V,A,1);
 if(!(omit&4))quad(e,q,u,i,col,m,D,V,A,1);
 if(!(omit&8))quad(p,a,k,v,col,m,D,V,A,1);
 if(!(omit&16))quad(k,i,u,v,col,m,U,D);
 if(!(omit&32))quad(p,q,e,a,col,m,U,D,.82)
}
function panel(x,y,z,w,h,col,m=0,u=1,v=1,ao=1){quad([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],col,m,u,v,ao,1)}
function carpet(x,y,z,w,d,col,m=0,u,v){quad([x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2],col,m,u,v)}
function frustum(x,y,z,r,h,t,n,col,m=0,cap=3,a=0,shade=1,aspect=1){
 let s=TAU/n,f=(r+t)*PI/n/(meter[m]||1),v=h/(meter[m]||1);
 for(let j=0;j<n;j++){
  let l=a+j*s,k=l+s,sl=sin(l),cl=cos(l)*aspect,sk=sin(k),ck=cos(k)*aspect;
  const p=[x+r*sl,y,z+r*cl],q=[x+r*sk,y,z+r*ck],b=[x+t*sl,y+h,z+t*cl],c=[x+t*sk,y+h,z+t*ck];
  if(t>.001)quad(p,q,c,b,col,m,f,v,shade,1,j*f);
  else tri(p,q,b,col,m,[j*f*2,v,(j+1)*f*2,v,(j+.5)*f*2,0]);
  if((cap&1)&&t>.001)tri([x,y+h,z],b,c,col,m,[x,z,x+t*sl/(meter[m]||1),z+t*cl/(meter[m]||1),x+t*sk/(meter[m]||1),z+t*ck/(meter[m]||1)]);
  if(cap&2)tri([x,y,z],q,p,col,m,undefined,.8)
 }
}
function drum(x,y,z,r,h,n,c,m=0,cap=3,a=0,shade=1){frustum(x,y,z,r,h,r,n,c,m,cap,a,shade)}
function lathe(x,y,z,profile,n,col,m=0,a=0,aspect=1){
 for(let i=1;i<profile.length;i++){
  let [lo,r]=profile[i-1],[hi,t,c=col,mat=m]=profile[i];
  frustum(x,y+lo,z,r,hi-lo,t,n,c,mat,(i===1?2:0)|(i===profile.length-1?1:0),a,i===1?.8:1,aspect)
 }
}
function rod(a,b,r,col,n=6,t=r,m=0,cap=0){
 let d=sub(b,a),l=sqrt(dot(d,d));if(l<.0001)return;
 d=times(d,1/l);let e=unit(cross(d,abs(d[1])>.95?[0,0,1]:up)),f=cross(d,e);
 const v=l/(meter[m]||1),u=TAU*r/n/(meter[m]||1);
 const dir=i=>{let x=TAU*i/n;return plus(times(e,cos(x)),times(f,sin(x)))};
 let prev=e;
 for(let i=0;i<n;i++){
  let next=dir(i+1),p=plus(a,times(prev,r)),q=plus(a,times(next,r)),k=plus(b,times(prev,t)),j=plus(b,times(next,t));
  if(t>0)quad(p,q,j,k,col,m,u,v);else tri(p,q,k,col,m);
  if(cap&1)tri(b,k,j,col,m);if(cap&2)tri(a,q,p,col,m);prev=next
 }
}
function beam(a,b,w,c,m=0,cap=3){rod(a,b,w*.7071,c,4,w*.7071,m,cap)}
function ball(x,y,z,rx,ry,rz,col,n=8,h=5,m=0,rough=0){
 let row=[],prev,ang0=0;
 for(let j=0;j<=h;j++){
  const lat=(j/h-.5)*PI,cl=cos(lat),sl=sin(lat);
  prev=row;row=[];
  for(let i=0;i<n;i++){
   let k=rough?roll(1-rough,1+rough):1,a=i*TAU/n+ang0;
   row.push([x+rx*cl*sin(a)*k,y+ry*sl*(j===0||j===h?1:k),z+rz*cl*cos(a)*k])
  }
  if(!j)continue;
  for(let i=0;i<n;i++){
   let k=(i+1)%n;
   if(j===1)tri(prev[i],row[k],row[i],col,m,undefined,.71);
   else if(j===h)tri(prev[i],prev[k],row[i],col,m);
   else quad(prev[i],prev[k],row[k],row[i],col,m,1/n,1/h,mix(.63,1,j/h),mix(.63,1,(j+1)/h),i/n,1-j/h)
  }
 }
}
function torus(x,y,z,r,t,c,n=20,m=0,start=0,end=TAU){for(let i=0;i<n;i++){
 let a=mix(start,end,i/n),b=mix(start,end,(i+1)/n);rod([x+r*cos(a),y+r*sin(a),z],[x+r*cos(b),y+r*sin(b),z],t,c,6,t,m)
}}
function loop(x,y,z,r,t,c,n=12,m=0){for(let i=0;i<n;i++){let a=TAU*i/n,b=TAU*(i+1)/n;rod([x+r*cos(a),y,z+r*sin(a)],[x+r*cos(b),y,z+r*sin(b)],t,c,5,t,m)}}
function segment(a,b,f){let dx=b[0]-a[0],dz=b[1]-a[1];at((a[0]+b[0])*.5,0,(a[1]+b[1])*.5,atan2(-dz,dx),()=>f(hypot(dx,dz)))}
function eachSide(f){f(-1);f(1)}
function around(x,y,z,r,n,f,init=0){for(let i=0;i<n;i++){let a=init+i*TAU/n;at(x+r*sin(a),y,z+r*cos(a),a,()=>f(i,a))}}
function bez(a,b,c,k){return plus(plus(times(a,(1-k)**2),times(b,2*(1-k)*k)),times(c,k*k))}
function cord(a,b,dip,r,col,n=6){let mid=plus(times(plus(a,b),.5),[0,-2*dip,0]);for(let i=0;i<n;i++)rod(bez(a,mid,b,i/n),bez(a,mid,b,(i+1)/n),r,col,4)}
