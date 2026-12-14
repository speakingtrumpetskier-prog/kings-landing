// World-space light grid. Each 6 m cube has its own compact list of lamps.
// Unlike selecting the closest lights to the eye this keeps the lamps on the
// opposite side of a square burning as you walk, ride or look down from a roof.
// Only the moving lights, newly entered rooms and scripted signals stay dynamic.
let lampCells,lampTable,permanentCount=0;
function gatherLamps(){
 const cells=new Map(),size=6,W=128,layers=28;
 const small=(q,w=128)=>clamp(floor(q/size),0,w-1);
 const table=[],meta=new Uint8Array(W*W*layers*4);
 for(let l of lamps){
  if(l.signal)continue;
  let [x,y,z]=l.p,r=l.r+.06;
  l.fixed=true;
  for(let b=small(y-r+36,layers);b<=small(y+r+36,layers);b++){
   let B=(b-6)*size+3;
   for(let k=small(z-r+384);k<=small(z+r+384);k++)for(let j=small(x-r+384);j<=small(x+r+384);j++){
    let X=j*size+3-384,Z=k*size+3-384;
    let ddx=abs(X-x),ddz=abs(Z-z),ddy=abs(B-y);
    let offset=max(0,ddx-3)**2+max(0,ddz-3)**2+max(0,ddy-3)**2;
    if(offset>=r*r)continue;
    let weight=max(...l.rgb)*r/(5+ddx*ddx+ddz*ddz+ddy*ddy);
    let id=j+k*W+b*W*W,a=cells.get(id);
    if(!a)cells.set(id,a=[]);
    a.push({l,weight})
   }
  }
 }
 for(let [id,a] of cells){
  a.sort((x,y)=>y.weight-x.weight);
  const j=4*id,k=table.length/8;
  meta[j]=k&255;meta[j+1]=(k>>>8)&255;meta[j+2]=(k>>>16)&255;meta[j+3]=min(16,a.length);
  for(let i=0;i<meta[j+3];i++){
   let l=a[i].l;table.push(...l.p,l.r,...l.rgb,l.pulse?1:0)
  }
 }
 permanentCount=lamps.length;
 lampCells=texture2D(gl.RGBA8,1024,W*W*layers/1024,false);
 gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,1024,W*W*layers/1024,gl.RGBA,gl.UNSIGNED_BYTE,meta);
 const height=max(1,ceil(table.length/4096)),data=new Float32Array(height*4096);
 data.set(table);
 lampTable=texture2D(0x8814,1024,height,false);
 gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,1024,height,gl.RGBA,gl.FLOAT,data);
 bind(9,lampCells);bind(10,lampTable)
}
