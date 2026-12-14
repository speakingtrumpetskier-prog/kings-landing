// Footprint, bearing and signed distance to each road survive the terrain
// raster. One local frame per road aligns setts and cart wear even on a hill.
// Wider avenues win at crossings. Squares interrupt the gutters.
let laneTex;
function lanePlan(n,raster,data){
 const texels=new Uint8Array(4*n*n);
 const colors={
  'Street of Steel':2,'Street of Silver':2,'The Copper Row':2,'The Iron Steps':2,'Rosby Road':2,
  'The Hook':3,'King’s Way':7,'Street of Silk':3,'Street of Looms':3,'Ropemakers’ Lane':3,
  'The Tanneries':4,'Tangletown':4,'The Rag Market':4,'Pigrun Alley':4,'The Shambles':4,
  'Gods’ Way':5,'Seven Bells':5,'The Pipers':5,'Street of the Sisters':5,'Lion’s Way':5,'Street of Flour':5,
  'Muddy Way':6,'River Row':6,'Salt Lane':6,'The Street of Seeds':6,'The Horse Fair':6,'Millers’ Row':6
 };
 for(let r of streets.slice().sort((a,b)=>a.width-b.width)){
  const bearing=round((r.a+PI)*4096/TAU)&4095,kind=colors[r.name]||1;
  const c=round(r.width)+(kind<<4);
  raster(r,1.53,(i,a,b,x,z)=>{
   let edge=max(a,b),k=i>>2,prev=texels[i+3]&15;
   if(edge>1.26||prev&&edge>.21)return;
   let d=round(2048+(x*r.s+z*r.c)*224);
   texels[i]=bearing>>4;texels[i+1]=(bearing&15)*16+(d>>8);
   texels[i+2]=d&255;texels[i+3]=c
  })
 }
 for(let [X,Z,r,Y,name] of squares){
  let material=name==='The Great Sept of Baelor'||name==='The Great Square'?9:name==='Flea Bottom'?10:8;
  raster(rect(X,Z,2*r,2*r),.9,(i,a,b,x,z)=>{
   if(hypot(x,z)>r*.969)return;
   texels[i]=128;texels[i+1]=8;texels[i+2]=0;texels[i+3]=material*16
  })
 }
 for(let o of homes){
  // A paved threshold reaches the nearest lane.
  raster(rect(o.fX+o.s*.847,o.fZ+o.c*.847,2.24,2.67,o.a),1.01,(i,a,b)=>{
   data[i]=max(data[i],round(208*smooth(.91,-.09,max(a,b))))
  })
 }
 laneTex=texture2D(gl.RGBA8,n,n,false);
 gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,n,n,gl.RGBA,gl.UNSIGNED_BYTE,texels)
}

