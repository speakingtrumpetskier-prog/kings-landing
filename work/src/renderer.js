const lamps=[], effects=[], live=new Mesh(0,8192),vapour=new Mesh(0,1024);
let art,shadowPass,skyPass,gradePass,farMap,nearMap,farVP,nearVP,planTex,gBuffer,W=0,H=0,renderScale=1,draws=0,triangles=0,view,shadowDay=-1,lastShadow=[999,999,999],shadowTick=-1;
function light(x,y,z,r=5,rgb=[1.65,.82,.29],pulse=true){
 let p=point(x,y,z);lamps.push({p,r,rgb,pulse})
}
function program(vert,frag){
 function compile(type,s){
  let h=gl.createShader(type);gl.shaderSource(h,s);gl.compileShader(h);
  if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));return h
 }
 const v=compile(gl.VERTEX_SHADER,vert),f=compile(gl.FRAGMENT_SHADER,frag),pr=gl.createProgram();
 gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));
 gl.deleteShader(v);gl.deleteShader(f);
 let slots={};const loc=s=>slots[s]??(slots[s]=gl.getUniformLocation(pr,s));
 return {
  use(){gl.useProgram(pr);return this},
  m(s,val){gl.uniformMatrix4fv(loc(s),false,val);return this},
  v(s,val){gl.uniform3fv(loc(s),val);return this},
  q(s,val){gl.uniform4fv(loc(s),val);return this},
  f(s,val){gl.uniform1f(loc(s),val);return this},
  i(s,val){gl.uniform1i(loc(s),val);return this},
  xy(s,x,y){gl.uniform2f(loc(s),x,y);return this}
 }
}
function bind(id,tex){gl.activeTexture(gl.TEXTURE0+id);gl.bindTexture(gl.TEXTURE_2D,tex)}
function texture2D(fmt,w,h,lin=true,cmp=false){
 const tex=gl.createTexture(),T=gl.TEXTURE_2D;bind(7,tex);
 gl.texStorage2D(T,1,fmt,w,h);gl.texParameteri(T,gl.TEXTURE_MIN_FILTER,lin?gl.LINEAR:gl.NEAREST);gl.texParameteri(T,gl.TEXTURE_MAG_FILTER,lin?gl.LINEAR:gl.NEAREST);
 gl.texParameteri(T,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(T,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 if(cmp){gl.texParameteri(T,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(T,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL)}
 return tex
}
function buffer(w,h,shadow){
 const fb=gl.createFramebuffer(),F=gl.FRAMEBUFFER;gl.bindFramebuffer(F,fb);
 const dep=texture2D(gl.DEPTH_COMPONENT24,w,h,shadow,shadow);gl.framebufferTexture2D(F,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,dep,0);
 let image=null;
 if(!shadow){image=texture2D(gl.RGBA8,w,h);gl.framebufferTexture2D(F,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,image,0)}
 else{gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)}
 if(gl.checkFramebufferStatus(F)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Could not allocate the lighting buffer.');
 gl.bindFramebuffer(F,null);
 return {fb,dep,image,w,h}
}
function updatePlan(data=null,n=1){
 if(planTex)gl.deleteTexture(planTex);
 planTex=texture2D(gl.RGBA8,n,n,true,false);
 gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,n,n,gl.RGBA,gl.UNSIGNED_BYTE,data||new Uint8Array([255,0,255,255]))
}
function resize(){
 let k=min(devicePixelRatio,1.65,sqrt([1050000,2090000,3600000,5560000][quality]/(innerWidth*innerHeight)))*renderScale;
 if(lens?.printing)k=min(3500/max(innerWidth,innerHeight),max(1,2560/innerWidth),sqrt(5350000/(innerWidth*innerHeight)));
 let w=max(4,round(innerWidth*k)),h=max(4,round(innerHeight*k));
 if(W===w&&H===h)return;
 canvas.width=W=w;canvas.height=H=h;
 if(gBuffer){if(gBuffer.shade)gl.deleteFramebuffer(gBuffer.shade);gl.deleteFramebuffer(gBuffer.fb);gl.deleteTexture(gBuffer.dep);gl.deleteTexture(gBuffer.image)}
 gBuffer=buffer(w,h,false)
}
async function setupRenderer(){
 gl=canvas.getContext('webgl2',{alpha:false,preserveDrawingBuffer:false,antialias:false,powerPreference:'high-performance'});
 if(!gl)throw Error('King’s Landing requires WebGL 2. Open the file in a desktop browser with hardware acceleration enabled.');
 art=program(worldVert,worldFrag);shadowPass=program(shadowVert,shadowFrag);skyPass=program(skyVert,skyFrag);gradePass=program(skyVert,gradeFrag);
 art.use().i('tx',0).i('localShadow',1).i('wideShadow',2).i('plan',3).i('lane',11).i('ceilings',8).i('lampCells',9).i('lampTable',10).i('saltPass',12);
 skyPass.use().i('tx',0);gradePass.use().i('rgb',4).i('depth',5);
 const extent=min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE));
 nearMap=buffer(2048,2048,true);farMap=buffer(extent,extent,true);
 resize();updatePlan();await prepareMaterials()
}
function renderDepth(map,vp,near,p){
 gl.bindFramebuffer(gl.FRAMEBUFFER,map.fb);gl.viewport(0,0,map.w,map.h);gl.clear(gl.DEPTH_BUFFER_BIT);
 gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.colorMask(false,false,false,false);
 gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.35,1.2);
 shadowPass.use().f('arborRide',arbor.y-52).f('bellRise',raisedLip).m('vp',vp);
 for(let o of scene){
  if(o.crypt||!near&&o.level>1)continue;
  if(near&&dd(o.center[0],o.center[2],p[0],p[2])>(o.rad+93)**2)continue;
  if(near&&o.level>=2&&dd(o.center[0],o.center[2],p[0],p[2])>(o.rad+52)**2)continue;
  if(o.level===4)continue;
  o.draw(near?o.ranges[1]:o.ranges[2])
 }
 if(near){live.draw();drawCrowd(shadowPass)}
 gl.colorMask(true,true,true,true);gl.disable(gl.POLYGON_OFFSET_FILL)
}
const lampPos=new Float32Array(48),lampRgb=new Float32Array(36);
function illuminate(p){
 let items=[];
 for(let l of travellersLights){l.distance=dd(l.p[0],l.p[2],p[0],p[2])+(l.p[1]-p[1])**2;if(l.distance<136)items.push(l)}
 for(let l of lamps){
  if(l.fixed||l.signal&&!hasSignal(l.signal))continue;
  let d=dd(l.p[0],l.p[2],p[0],p[2])+(l.p[1]-p[1])**2;
  if(d<1100){l.distance=d;items.push(l)}
 }
 items.sort((a,b)=>a.distance-b.distance);let count=min(12,items.length);
 for(let j=0;j<count;j++){
  let l=items[j],k=l.pulse?.97+.049*sin(time*7+l.p[0])+.059*sin(time*14+l.p[2]):1;
  lampPos.set(l.p,4*j);lampPos[4*j+3]=l.r;
  for(let i=0;i<3;i++)lampRgb[3*j+i]=l.rgb[i]*k
 }
 art.i('nLights',count).q('lights[0]',lampPos).v('lightRGB[0]',lampRgb)
}
function visible(o,q,p){
 const a=o.center,x=a[0]-p[0],y=a[1]-p[1],z=a[2]-p[2],r=o.rad;
 let high=quality===3?1.91:quality===2?1.4:quality===0?.8:1;
 const far=(o.level===3?36:o.level===2?77:o.level===1?185:1420)*high;
 if(x*x+y*y+z*z>(r+far)**2)return false;
 const d=x*q.d[0]+y*q.d[1]+z*q.d[2];
 if(d< -r)return false;
 const rh=1/q.zoom,rw=rh*q.aspect;
 return abs(x*q.r[0]+z*q.r[2])<=d*rw+r*sqrt(1+rw*rw)&&abs(x*q.v[0]+y*q.v[1]+z*q.v[2])<=d*rh+r*sqrt(1+rh*rh)
}
function render(){
 tickDrowned();changeShift();litWhales=0;
 resize();draws=0;triangles=0;
 const p=[cam.x,cam.y,cam.z],sky=conditions(),s=underground(...p)?{...sky,rain:0,cloud:0,wet:0,sky:[.213,.182,.184],key:[0,0,0],haze:[.043,.048,.06],zenith:[.032,.036,.056],fog:.015,dark:1}:sky,q=view=persp(p,cam.yaw,cam.pitch,cam.fov*DEG,W/H);
 const ultra=openFrame(q,s);
 updateOcclusion(p);
 if(typeof animateWorld==='function'){live.clear();mesh=live;animateWorld();live.upload(true)}
 if(s.rain||s.wet)surveyRoofs();
 bind(8,roofBuffer?.dep||farMap.dep);
 const changed=s.phase!==shadowDay;
 if(changed){
  farVP=sunlight([0,22,-6],s.dir,410,610);
  renderDepth(farMap,farVP,false,p)
 }
 if(changed||time-shadowTick>(ultra?.061:quality===2?.1:quality===1?.17:.34)||dot(sub(p,lastShadow),sub(p,lastShadow))>36){
  lastShadow=p;shadowTick=time;
  nearVP=ultra?snapLight(sunlight(p,s.dir,57,205),nearMap.w):sunlight(p.map(v=>round(v/3)*3),s.dir,57,205);
  renderDepth(nearMap,nearVP,true,p);shadowDay=s.phase
 }
 draws=0;triangles=0;
 gl.viewport(0,0,W,H);gl.bindFramebuffer(gl.FRAMEBUFFER,gBuffer.fb);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 bind(1,nearMap.dep);bind(2,farMap.dep);bind(3,planTex);bind(11,laneTex||planTex);
 bind(12,planTex);
 art.use().f('premium',ultra?1:0).f('arborRide',arbor.y-52).f('glassClock',time-glassStart).f('bellRise',raisedLip).f('resonance',time-strikeMoment-.52).m('vp',q.matrix).v('eye',p).m('localSun',nearVP).m('wideSun',farVP).f('clock',time).v('sun',s.dir).v('key',s.key).v('ambient',s.sky).v('haze',s.haze).v('zenith',s.zenith).f('night',s.dark).v('shadeGlass',glassColors[unlocks.glass||0]).f('lamp',lantern?1:0).f('fog',s.fog).f('wetness',s.wet).f('shower',s.rain);
 illuminate(p);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LESS);

 const vis=gatherFrustum(q,p);
 wallsFirst(vis,q);
 drawCrowd(art);live.draw();renderRegions(vis);playGlassTide(p);refractingBay(p);
 gl.bindVertexArray(null);gl.depthFunc(gl.LEQUAL);
 const jj=ultra?film.C.j:[0,0];
 const fw=ultra?sub(q.d,plus(times(q.r,2*jj[0]*q.aspect/W/q.zoom),times(q.v,2*jj[1]/H/q.zoom))):q.d;
 skyPass.use().v('fw',fw).v('vt',times(q.v,1/q.zoom)).v('rt',times(q.r,q.aspect/q.zoom)).v('haze',s.haze).v('zenith',s.zenith).v('sun',s.dir).f('clock',time).f('night',s.dark).f('overcast',s.cloud);
 gl.drawArrays(gl.TRIANGLES,0,3);
 showFootfall(q,jj);
 if(vapour.t){
  vapour.upload(true);art.use();gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
  gl.depthMask(false);vapour.draw();gl.depthMask(true);gl.disable(gl.BLEND);gl.bindVertexArray(null)
 }
 if(s.rain)drawRain(q,s);
 gl.disable(gl.DEPTH_TEST);
 if(ultra)admitLight(q,s);
 else{bind(14,planTex);bind(15,planTex)}
 frameTarget(ultra?film.current:null);
 bind(4,gBuffer.image);bind(5,gBuffer.dep);
 if(lens)lensPass.use().q('settings',[lens.focus,lens.blur*.0227,lens.light,lens.hue]);
 (lens?lensPass:gradePass).use().i('scatter',14).i('bloom',15).f('cinemaIndex',ultra?film.cursor:0).f('premium',ultra?1:0).f('scope',glassWatch&&!lens?1:0).xy('pixel',1/W,1/H).f('zoom',q.zoom).f('amount',quality?1:0).f('tilt',cam.pitch).f('clock',time);
 gl.drawArrays(gl.TRIANGLES,0,3);
 if(ultra)developFrame(q);
 frameNo++;
}
