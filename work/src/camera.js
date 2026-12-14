// Photographs are rendered in the game. A second grading pass and the
// GPU depth picker are compiled only the first time the camera is opened.
let lens=null,lensPass=null,pickPass=null;
const pickFragment=commonGL+`
uniform sampler2D depth;
uniform vec2 sampleAt;
out vec4 pixel;
void main(){
 float z=.075/(1.00003261-texture(depth,sampleAt).r);
 float k=clamp((log2(z)+4.)/16.,0.,1.);
 pixel=vec4(floor(k*255.)/255.,fract(k*255.),0.,1.);
}`;
const apertureGL=`
uniform vec4 settings;
vec3 glass(vec3 base,float z,float grain){
 float focus=settings.x,spread=settings.y;
 float circle=min(abs(1.-focus/z),1.);
 float width=spread*circle;
 if(width<.00094)return base;
 vec2 cs=vec2(cos(grain*6.2832),sin(grain*6.2832));
 vec3 total=base;
 float weight=1.;
 for(int j=0;j<32;j++){
  float r=sqrt((float(j)+.63)/32.);
  vec2 loc=uv+cs*vec2(pixel.x/pixel.y,1.)*width*r;
  vec3 c=texture(rgb,loc).rgb;
  float d=Z(loc),blur=abs(1.-focus/d);
  float w=1.;
  if(d<z-.03*z&&z>focus)w=smoothstep(.23,1.,blur/max(.01,r*circle));
  w*=1.+.7*smoothstep(.7,1.,dot(c,vec3(.25,.58,.17)));
  total+=w*c;weight+=w;
  cs=mat2(-.737369,.67549,-.67549,-.737369)*cs;
 }
 return mix(base,total/weight,smoothstep(.00092,.00241,width));
}
vec3 printTone(vec3 c){
 float l=dot(c,vec3(.219,.679,.102));
 if(settings.w>2.5)c=mix(vec3(.091,.073,.056),vec3(1.086,1.037,.923),smoothstep(-.09,1.03,l));
 else if(settings.w>1.5)c=mix(vec3(l),c,.71)*vec3(.921,1.,1.081)+.031;
 else if(settings.w>.5)c=mix(vec3(l),c,1.17)*vec3(1.09,.98,.884)+vec3(.027,.013,.027);
 return c*exp2(settings.z);
}
`;
function openLens(){
 setMode('plate');
 if(!lensPass){
  let source=gradeFrag.replace('void main(){',apertureGL+'void main(){').replace('float l=luminance(c);c=mix','c=printTone(glass(c,z,grain));float l=luminance(c);c=mix');
  lensPass=program(skyVert,source);lensPass.use().i('rgb',4).i('depth',5);
  pickPass=program(skyVert,pickFragment);pickPass.use().i('depth',5)
 }
 lens={origin:{...cam},saved:renderScale,near:[...lastShadow],quality,at:time,day:day+watchFraction,rain:rainLayer,wet:wetLayer,haze:hazeLayer,sky:prefs.weather,focus:5,blur:0,light:0,hue:0,dirty:true,grid:false,taking:false,busy:0,last:[1e5,1e5,1e5]};
 const e=$('#plate');
 e.classList.remove('empty','guide');
 $('#print').disabled=false;$('#print').textContent='Save picture';
 $('#shutterName').textContent=roomName(player.x,player.y,player.z);
 $('#reticule').hidden=true;$('#plateHint').textContent='Click a subject to focus';
 syncLens();
 frameLens(.01);
 meterFocus(.5,.5,false)
}
function closeLens(){
 if(!lens)return;
 let l=lens;
 Object.assign(cam,l.origin);renderScale=l.saved;quality=l.quality;
 shadowTick=-1;shadowDay=-1;streamAt=-1;lens=null;
 resumeGame()
}
function pickerValue(){
 let a=$('#lensFocus');return exp(Number(a.value))
}
const printHues=['Natural','Amber','Steel','Silver'];
function syncLens(){
 if(!lens)return;
 const v=lens;
 let f=cam.fov;
 for(let [name,value,display] of [['angle',f,round(f)+'°'],['lensFocus',Math.log(v.focus),v.focus>=446?'∞':v.focus.toFixed(v.focus<8?1:0)+' m'],['aperture',v.blur,round(100*v.blur)+'%'],['expose',v.light,(v.light>0?'+':'')+v.light.toFixed(1)]]){
  $('#'+name).value=value;$('#'+name+'Out').textContent=display
 }
 $('#colourSet').textContent=printHues[v.hue];
 $('#timeSet').textContent=sunpresets[(round(v.day)+4)%4].name;
 $('#rainSet').textContent=weathers[v.sky];
 $('#showGrid').setAttribute('aria-pressed',String(v.grid));
 v.dirty=true
}
function frameLens(dt){
 if(!lens||lens.taking)return;
 const v=lens,axis=(a,b)=>Number(pressed(a))-Number(pressed(b));
 let forward=axis('KeyW','KeyS'),side=axis('KeyD','KeyA'),rise=axis('Space','KeyC');
 let a=axis('ArrowRight','ArrowLeft'),b=axis('ArrowUp','ArrowDown');
 if(forward||side||rise||a||b){
  let velocity=dt*(pressed('ShiftLeft','ShiftRight')?21.2:pressed('KeyX')?.868:4.77);
  cam.yaw+=a*dt*1.22;cam.pitch=clamp(cam.pitch+b*dt*.862,-1.539,1.539);
  cam.x=clamp(cam.x+velocity*(sin(cam.yaw)*cos(cam.pitch)*forward+cos(cam.yaw)*side),-388,364);
  cam.y=clamp(cam.y+velocity*(rise+sin(cam.pitch)*forward),inLair(player.x,player.y,player.z)?lairDepth+.103:.21,208);
  cam.z=clamp(cam.z+velocity*(-cos(cam.yaw)*cos(cam.pitch)*forward+sin(cam.yaw)*side),-368,331);
  v.dirty=true
 }
 if(v.dirty){
  if(dd(cam.x,cam.z,v.last[0],v.last[2])>2||abs(cam.y-v.last[1])>1.5){
   streamRooms(cam.x,cam.y,cam.z);v.last=[cam.x,cam.y,cam.z]
  }
  render();v.dirty=false
 }
}
function meterFocus(x,y,flag=true){
 if(!lens)return;
 if(lens.dirty)frameLens(.01);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,1,1);gl.disable(gl.DEPTH_TEST);
 bind(5,gBuffer.dep);pickPass.use().xy('sampleAt',clamp(x),clamp(1-y));
 gl.drawArrays(gl.TRIANGLES,0,3);
 const p=new Uint8Array(4);
 gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p);
 lens.focus=clamp(2**((p[0]+p[1]/255)*16/255-4),.22,450);
 if(flag){
  if(lens.blur<=.001)lens.blur=.449;
  let d=$('#reticule');d.hidden=false;d.style.left=x*100+'%';d.style.top=y*100+'%';
  d.getAnimations().forEach(a=>a.cancel());
  d.animate([{opacity:1,transform:'scale(1.66)'},{opacity:1,transform:'scale(1)',offset:.487},{opacity:0}],{duration:735,fill:'forwards'})
 }
 syncLens();frameLens(.001)
}
function makePrint(){
 if(!lens||lens.taking)return;
 let v=lens;v.taking=true;
 const btn=$('#print');btn.disabled=true;btn.textContent='Developing…';
 let name=roomName(player.x,player.y,player.z).normalize('NFD').replace(/[^a-zA-Z0-9 -]/g,'').replace(/\s+/g,'-');
 // Capture before the browser discards its drawing buffer. The HUD is separate.
 let date=new Date().toISOString().slice(0,19).replace(/[:T]/g,'-');
 let path='Kings-Landing-'+name+'-'+date+'.png';
 const done=blob=>{
  if(blob)downloadLocal(blob,path);
  if(lens===v){
   btn.disabled=false;btn.textContent=blob?'Saved  ✓':'Try again';
   $('#plateHint').textContent=blob?v.dims+'   ·   PNG':'Picture unavailable';
   v.taking=false;v.dirty=true;
   setTimeout(()=>{if(lens===v&&!v.taking)btn.textContent='Save picture'},2250)
  }
 };
 try{
  renderScale=1;quality=max(2,v.quality);v.printing=true;render();
  if(quality===3)for(let j=0;j<5;j++)render();
  v.dims=W+' × '+H;
  canvas.toBlob(done,'image/png')
 }catch(e){done(null)}
 finally{v.printing=false;quality=v.quality;renderScale=v.saved}
}
function lensKey(e){
 let k=e.code;
 if(k==='Escape'||k==='KeyK'){closeLens();return}
 if(e.target.tagName==='INPUT'&&k.startsWith('Arrow'))return;
 if(k==='Tab')return;
 e.preventDefault();if(e.repeat)return;
 if(k==='KeyH')$('#plate').classList.toggle('empty');
 else if(k==='Enter')makePrint();
 else if(k==='KeyT')$('#timeSet').click();
 else if(k==='KeyO')$('#rainSet').click();
 else if(k==='KeyR')$('#resetLens').click();
 else keys.add(k)
}
function resetLens(){
 let v=lens;if(!v)return;
 Object.assign(cam,v.origin);
 Object.assign(v,{day:day+watchFraction,rain:rainLayer,wet:wetLayer,haze:hazeLayer,sky:prefs.weather,blur:0,hue:0,light:0});
 syncLens();meterFocus(.5,.5,false)
}
function mountCamera(){
 let root=document.createElement('section');
 root.innerHTML=`<div id="focusArea"><div id="thirds"></div><div id="reticule" hidden></div></div>
 <div id="lensTitle"><div class="kicker">Camera</div><div id="shutterName"></div></div>
 <div id="cameraPanel">
 <div class="lensRow"><h2>The lens</h2><button id="exitLens" aria-label="Close camera">×</button></div>
 <div id="glassInputs"></div>
 <div class="lensRow"><span>Light</span><button id="timeSet"></button></div>
 <div class="lensRow"><span>Sky</span><button id="rainSet"></button></div>
 <div class="lensRow"><span>Tone</span><button id="colourSet"></button></div>
 <div id="fineTools"><button id="showGrid">Thirds</button><button id="resetLens">Reset</button><button id="hideLens" title="H to show">Hide · H</button></div>
 <button id="print">Save picture</button>
 <div id="plateHint"></div>
 </div>
 <p id="plateTips">Drag to aim &nbsp; · &nbsp; W A S D move &nbsp; · &nbsp; Space / C height &nbsp; · &nbsp; Enter save &nbsp; · &nbsp; K exit</p>`;
 root.id='plate';root.className='layer';ui.appendChild(root);
 const range=(id,label,min,max,step,fn)=>{
  let q=document.createElement('label');
  q.innerHTML='<span>'+label+'<output id="'+id+'Out"></output></span><input id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" type="range">';
  $('#glassInputs').appendChild(q);
  let e=$('#'+id);
  e.oninput=()=>{if(lens){fn(Number(e.value));syncLens()}};
  e.onchange=()=>e.blur()
 };
 range('angle','Field of view',16,94,.1,v=>cam.fov=v);
 range('lensFocus','Focus',Math.log(.22),Math.log(450),.001,v=>lens.focus=pickerValue());
 range('aperture','Depth blur',0,1,.01,v=>lens.blur=v);
 range('expose','Exposure',-1.5,1.5,.1,v=>lens.light=v);
 $('#timeSet').onclick=()=>{lens.day=(round(lens.day)+5)%4;shadowTick=-1;syncLens()};
 $('#rainSet').onclick=()=>{
  let i=lens.sky=(lens.sky+1)%3;lens.rain=lens.wet=Number(i===2);lens.haze=Number(i===1);syncLens()
 };
 $('#colourSet').onclick=()=>{lens.hue=(lens.hue+1)%4;syncLens()};
 $('#showGrid').onclick=()=>{lens.grid=root.classList.toggle('guide');syncLens()};
 $('#hideLens').onclick=()=>root.classList.toggle('empty');
 $('#exitLens').onclick=closeLens;$('#resetLens').onclick=resetLens;$('#print').onclick=makePrint;
 const area=$('#focusArea');
 let origin;
 area.onpointerdown=e=>{
  area.setPointerCapture(e.pointerId);
  origin=[e.clientX,e.clientY,cam.yaw,cam.pitch]
 };
 area.onpointermove=e=>{
  if(!origin||!lens)return;
  let m=cam.fov*DEG/innerHeight;
  cam.yaw=origin[2]+(e.clientX-origin[0])*m;
  cam.pitch=clamp(origin[3]-(e.clientY-origin[1])*m,-1.539,1.539);
  lens.dirty=true
 };
 area.onpointerup=e=>{
  if(origin&&lens&&hypot(origin[0]-e.clientX,origin[1]-e.clientY)<4)meterFocus(e.clientX/innerWidth,e.clientY/innerHeight);
  origin=null
 };
 area.onpointercancel=()=>origin=null;
 area.ondblclick=()=>{if(root.classList.contains('empty'))root.classList.remove('empty')};
 area.onwheel=e=>{if(lens){e.preventDefault();cam.fov=clamp(cam.fov+e.deltaY*.044,16,94);syncLens()}}
}
