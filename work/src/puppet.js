// Each vertex belongs to a rigid part. Keep the high-resolution body and clothing buffers resident,
// changing only a small matrix palette when the person moves, breathes or turns.
const cast=[];
function newPuppet(outfit,A){
 let {body,head,legs,boots,sleeves,lower}=outfit;
 let parts=[body,head,A.gown?null:legs,boots,sleeves,lower,A.gown?null:legs,boots,sleeves,lower];
 if(outfit.shoe)parts.push(outfit.shoe,outfit.shoe);
 let n=parts.reduce((a,p)=>p?a+p.n:a,0),q=new Mesh(0,n+4),indices=new Uint8Array(n);
 const ni=parts.reduce((a,p)=>a+(p?p.t:0),0);
 if(q.i.length<ni)q.i=new Uint32Array(ni);
 let mat=new Float32Array(12*16);
 for(let i=0;i<parts.length;i++){
  let p=parts[i];if(!p)continue;
  indices.fill(i+1,q.n,q.n+p.n);
  q.b.set(p.b.subarray(0,p.n*28),q.n*28);
  for(let j=0;j<p.t;j++)q.i[q.t+j]=q.n+p.i[j];
  q.n+=p.n;q.t+=p.t
 }
 q.upload(true);q.buf=q.f=q.i=q.b=null;
 // The GPU holds the finished rig. No additional copy of each fitted garment is needed.
 for(let p of parts)if(p)p.buf=p.f=p.i=p.b=null;
 let vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,indices,gl.STATIC_DRAW);
 gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,1,gl.UNSIGNED_BYTE,false,1,0);gl.bindVertexArray(null);
 return {q,mat,mood:new Float32Array(4),acting:new Float32Array(4),dispose(){q.dispose();gl.deleteBuffer(vb)}}
}
function queuePuppet(outfit,A){
 if(!outfit.puppet)outfit.puppet=newPuppet(outfit,A);
 let b=outfit.puppet;cast.push(b);
 return (i,p,T)=>{
  let m=b.mat,k=i*16;
  m[k]=T[0];m[k+1]=T[1];m[k+2]=T[2];
  m[k+4]=T[3];m[k+5]=T[4];m[k+6]=T[5];
  m[k+8]=T[6];m[k+9]=T[7];m[k+10]=T[8];
  m[k+12]=T[9];m[k+13]=T[10];m[k+14]=T[11];m[k+15]=1
 }
}
function drawCrowd(pass){
 for(let b of cast){
  pass.m('joints[0]',b.mat);if(pass===art)pass.q('mood',b.mood).q('acting',b.acting);b.q.draw()
 }
}
function inSightOfPlayer(o,d2){
 if(o.focus||d2<6.72)return true;
 if(!characterVisible(o,1.13))return false;
 if(d2>17**2&&occEnabled){
  let x=o.x-cam.x,z=o.z-cam.z,r=hypot(x,z);
  if(r<6)return true;
  let a=round(atan2(x,z)*occR/TAU);
  let k=min(occD-1,floor((r-1)*.25)),s=(o.y+2.1-cam.y)/r;
  for(let i=-1;i<=1;i++)if(horizons[((a+i)&(occR-1))*occD+k]<s)return true;
  return false
 }
 return true
}
