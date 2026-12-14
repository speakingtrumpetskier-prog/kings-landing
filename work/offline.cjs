// Use the release script through main() including the regular camera, lights, shaders and dynamic meshes.
// For Linux development, run node work/offline.cjs 960x540 quay:18:0 gate:23:3 hall:24:1
const fs=require('node:fs'),path=require('node:path');
const {createCanvas,Image}=require('@napi-rs/canvas');
const gl=require('./egl.node');
const [width,height]=process.argv[2].split('x').map(Number);
const defs={BLEND:0x0be2,CLAMP_TO_EDGE:33071,COLOR_ATTACHMENT0:36064,COLOR_BUFFER_BIT:16384,COMPARE_REF_TO_TEXTURE:34894,COMPILE_STATUS:35713,DEPTH_ATTACHMENT:36096,DEPTH_BUFFER_BIT:256,DEPTH_COMPONENT24:33190,DEPTH_TEST:2929,ELEMENT_ARRAY_BUFFER:34963,FLOAT:5126,FRAGMENT_SHADER:35632,FRAMEBUFFER:36160,FRAMEBUFFER_COMPLETE:36053,LEQUAL:515,LESS:513,LINEAR:9729,LINEAR_MIPMAP_LINEAR:9987,LINK_STATUS:35714,MAX_TEXTURE_SIZE:3379,MIRRORED_REPEAT:33648,NEAREST:9728,NONE:0,ONE:1,ONE_MINUS_SRC_ALPHA:771,POLYGON_OFFSET_FILL:32823,RGBA:6408,RGBA8:32856,SRC_ALPHA:770,STATIC_DRAW:35044,STREAM_DRAW:35040,TEXTURE0:33984,TEXTURE_2D:3553,TEXTURE_2D_ARRAY:35866,TEXTURE_COMPARE_FUNC:34893,TEXTURE_COMPARE_MODE:34892,TEXTURE_MAG_FILTER:10240,TEXTURE_MIN_FILTER:10241,TEXTURE_WRAP_S:10242,TEXTURE_WRAP_T:10243,TRIANGLES:4,UNSIGNED_BYTE:5121,UNSIGNED_INT:5125,VERTEX_SHADER:35633,ZERO:0,ARRAY_BUFFER:34962,NO_ERROR:0};
Object.assign(gl,defs);
const impl={...gl};
gl.getExtension=k=>k==='EXT_texture_filter_anisotropic'?{MAX_TEXTURE_MAX_ANISOTROPY_EXT:0x84ff,TEXTURE_MAX_ANISOTROPY_EXT:0x84fe}:null;
gl.drawBuffers=a=>impl.drawBuffers(a[0]);
gl.texImage2D=(t,i,fmt,c,b,im)=>{
 let x=createCanvas(im.width,im.height).getContext('2d');x.drawImage(im,0,0);
 impl.texImage2D(t,i,fmt,im.width,im.height,0,c,b,x.getImageData(0,0,im.width,im.height).data)
};
for(let m of ['uniform3fv','uniform4fv','uniformMatrix4fv'])gl[m]=(...v)=>{if(Array.isArray(v.at(-1)))v[v.length-1]=Float32Array.from(v.at(-1));impl[m](...v)};
for(let m of ['depthMask','vertexAttribPointer','colorMask'])gl[m]=(...a)=>impl[m](...a.map(Number));
const dummy={focus(){},addEventListener(){},style:{setProperty(){}},dataset:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},replaceChildren(){},querySelectorAll(){return[]},lastElementChild:{},append(){},setAttribute(){},getContext(){return gl}};
const cache={};let document={
 body:dummy,createElement:k=>k==='canvas'?createCanvas(1,1):{...dummy},querySelector:k=>cache[k]??=(['#bearing','#mini','#atlasMap'].includes(k)?Object.assign(createCanvas(820,104),{style:{}}):{...dummy}),querySelectorAll:()=>[]
};
Object.assign(global,{document,location:{hash:''},Image,innerWidth:width,innerHeight:height,devicePixelRatio:1,window:{addEventListener(){}},addEventListener(){},requestAnimationFrame(){},matchMedia:()=>({matches:false})});
const dir=process.env.OUT||'shots';fs.mkdirSync(dir,{recursive:true});
const pix=Buffer.alloc(width*height*4),surface=createCanvas(width,height),ctx=surface.getContext('2d'),flip=ctx.createImageData(width,height);
function capture(name){
 gl.readPixels(0,0,width,height,gl.RGBA,gl.UNSIGNED_BYTE,pix);
 const err=gl.getError();if(err)throw Error('GLES error: '+err+' at '+name);
 for(let i=3;i<pix.length;i+=4)pix[i]=255;
 for(let j=0;j<height;j++)flip.data.set(pix.subarray(j*width*4,(j+1)*width*4),(height-j-1)*width*4);
 ctx.putImageData(flip,0,0);
 if(name==='stdout')fs.writeSync(1,flip.data);
 else fs.writeFileSync(path.join(dir,name+'.jpg'),surface.toBuffer('image/jpeg',94))
}
let arg=process.argv.slice(3);
const run=process.env.PASS?fs.readFileSync(process.env.PASS,'utf8'):`
 mode='walk';for(let i=0;i<36;i++)tickPeople(1/12);time=3;
 for(let line of views){
  const [name,id='7',hour='0',extra='clear',frame='0']=line.split(':');
  let at=performance.now();day=+hour;changeShift();lantern=false;setWeather(extra==='rain'?2:extra==='fog'?1:0,true);
  mode='walk';if(id==='menu'){mode='start';menuView(2)}
  else if(id.includes(',')){
   let [x,y,z,ya,pi,fo]=id.split(',').map(Number);
   if(!y)y=floorAt(x,z)+1.659;
   posAt(x,y-1.659,z,ya*DEG,pi*DEG,false,true);
   Object.assign(cam,{x,y,z,yaw:ya*DEG,pitch:pi*DEG,fov:fo||68});
   Object.assign(player,{x,y:y-1.659,z,yaw:cam.yaw,pitch:cam.pitch})
  }
  else if(sites[+id])visitSite(sites[+id],true);else throw Error('No site '+id);
  if(extra==='parade'){paradePos=+frame;tickParade(0)}
  if(extra==='lamp')lantern=true;
  if(extra==='wedding'){beginVows();showVows(+frame)}
  if(extra==='person'){converse(people.find(o=>o.name===frame))}
  if(extra==='float'){player.flight=true}
  streamRooms(cam.x,cam.y,cam.z);render();capture(name);
  console.error(name,Math.round(performance.now()-at)+'ms',JSON.stringify([cam.x,cam.y,cam.z,cam.yaw/DEG,cam.pitch/DEG].map(x=>+x.toFixed(2))),triangles,draws)
 }
`;
console.error('EGL',gl.init(width,height));
const data=fs.readFileSync(process.env.GAME||path.join(__dirname,'../outputs/Kings-Landing.html'),'utf8');
const start=data.indexOf('const texData='),end=data.lastIndexOf('if(!qa)enterApp();');
if(start<0||end<0)throw Error('Cannot find the game entry');
let code='"use strict";'+data.slice(start,end)+'\n'+run+'\n}\nreturn main();';
new Function('views','capture','fs','ctx','require',code)(arg,capture,fs,ctx,require).catch(e=>{console.error(e);process.exitCode=1});

