// A second, vertical depth atlas records roofs, balconies, trees and tent cloth.
// Falling drops and reflective surfaces consult the same shelter map.
let roofBuffer,drizzle,watchFraction=0,rainLayer=0,hazeLayer=0,wetLayer=0;
const weathers=['Fair skies','Sea mist','Rain'];
const roofMatrix=[1/416,0,0,0,0,0,-1/180,0,0,1/416,0,0,0,0,85/180,1];
function surveyRoofs(){
 if(roofBuffer)return;
 const extent=min(3072,gl.getParameter(gl.MAX_TEXTURE_SIZE));
 roofBuffer=buffer(extent,extent,true);
 gl.bindFramebuffer(gl.FRAMEBUFFER,roofBuffer.fb);
 gl.viewport(0,0,extent,extent);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);
 shadowPass.use().m('vp',roofMatrix);gl.colorMask(false,false,false,false);
 for(let o of scene)if(!o.crypt&&o.level<3&&o.t)o.draw(o.ranges[1]);
 gl.colorMask(true,true,true,true);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindVertexArray(null);
 drizzle=program(rainVert,rainFrag);drizzle.use().i('ceilings',8)
}
function setWeather(id,instant=false){
 prefs.weather=id;
 if(instant){rainLayer=wetLayer=Number(id===2);hazeLayer=Number(id===1)}
}
function nextWeather(){
 setWeather((prefs.weather+1)%weathers.length,mode!=='walk');
 notify(weathers[prefs.weather],'O   ·   Change weather')
}
function tickWeather(dt){
 rainLayer=mix(rainLayer,Number(prefs.weather===2),1-exp(-1.4*dt));
 hazeLayer=mix(hazeLayer,Number(prefs.weather===1),1-exp(-1.037*dt));
 wetLayer=mix(wetLayer,rainLayer,1-exp(-(prefs.weather===2?1:.185)*dt));
 if(rainLayer<.003)rainLayer=0;
 if(hazeLayer<.003)hazeLayer=0;
 if(wetLayer<.003)wetLayer=0;
 if(prefs.cycle){
  watchFraction+=dt/[312,189,311,268][day];
  if(watchFraction>=.5){watchFraction-=1;day=(day+1)%4;changeShift();notify(sunpresets[day].name,'The watch changes.')}
 }
}
function conditions(){
 let raw=lens?lens.day:day+watchFraction,base=(floor(raw)+4)%4;
 if(mode==='start')base=0;
 let f=mode==='start'?0:smooth(0,1,fract(raw)),a=sunpresets[base],b=sunpresets[(base+1)%4];
 let q={...a},L=(u,v,k)=>u.map((x,i)=>mix(x,v[i],k));
 if(f>0){
  // Limit solar matrix changes so the distant shadows can remain cached.
  q.dir=unit(L(a.dir,b.dir,round(f*191)/191));
  for(let k of ['sky','haze','zenith','key'])q[k]=L(a[k],b[k],f);
  q.fog=mix(a.fog,b.fog,f);q.dark=mix(a.dark,b.dark,f)
 }
 q.phase=base*256+round(f*191);
 q.cloud=0;q.rain=0;q.wet=0;
 let h=lens?lens.haze:hazeLayer,r=lens?lens.rain:rainLayer,wet=lens?lens.wet:wetLayer;
 if(mode!=='start'&&(r||h||wet)){
  let night=1-.76*q.dark,overcast=.53*h+.89*r;
  q.cloud=clamp(.82*h+.999*r);q.rain=r;q.wet=wet;
  q.key=times(q.key,1-overcast*.936);
  q.sky=L(q.sky,times([.547,.619,.709],.66+.57*night),overcast);
  q.haze=L(q.haze,times([.74-.153*r,.782-.131*r,.802-.09*r],night),q.cloud);
  q.zenith=L(q.zenith,times([.4-.15*r,.537-.17*r,.625-.15*r],night),q.cloud);
  q.fog+=.0132*h+.0062*r+.0022*h*sin(time*.108);
 }
 return q
}
function drawRain(q,s){
 let n=[3194,6320,10510,16810][quality];
 gl.enable(gl.BLEND);gl.depthMask(false);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
 gl.bindVertexArray(null);
 drizzle.use().m('vp',q.matrix).v('eye',q.eye).v('right',q.r).v('shade',s.haze).f('clock',time).f('amount',s.rain).f('size',1/(H*q.zoom)).f('night',s.dark);
 gl.drawArrays(gl.TRIANGLES,0,n*6);
 gl.depthMask(true);gl.disable(gl.BLEND)
}
const rainVert=commonGL+`
uniform vec3 eye,right;
uniform mat4 vp;
uniform float clock,size,amount;
out vec3 P;
out vec2 ink;
out float opacity;
float h(float x){vec3 p=fract(vec3(x)*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
void main(){
 float i=float(gl_VertexID/6);
 int j=gl_VertexID%6;
 float x=j==0||j==3||j==5?-1.:1.;
 float y=j==0||j==1||j==3?0.:1.;
 float seed=h(i+.9),speed=9.85+3.2*seed;
 float span=seed>.38?26.:10.5;
 vec3 v=vec3(.95+.62*sin(.253*clock)+.39*seed,-speed,.49+.26*seed);
 vec3 r=vec3(h(5.316+i),h(4.413+i),h(6.39+i))*span;
 r+=vec3(clock*(.95+.39*seed)-cos(clock*.253)*2.44,v.y*clock,v.z*clock);
 vec3 d=mod(r-eye+span*.5,span)-span*.5;
 float dist=length(d);
 opacity=(1.-smoothstep(.27,.5,dist/span))*smoothstep(.58,1.9,dist)*(.13+.31*seed)*amount;
 P=eye+d+v*(y-.5)*(.011+.014*h(i+.1))+right*x*max(.0032,dist*size*1.72);
 ink=vec2(x,y);
 gl_Position=vp*vec4(P,1.);
}`;
const rainFrag=commonGL+`
in vec3 P;in vec2 ink;in float opacity;
uniform vec3 shade;
uniform float night;
uniform sampler2DShadow ceilings;
out vec4 col;
void main(){
 if(opacity<.009)discard;
 float high=texture(ceilings,vec3(P.xz/832.+.5,(85.-P.y)/360.+.5));
 float k=opacity*high*(1.-abs(ink.x))*(1.-abs(ink.y-.57));
 col=vec4(shade*1.21+vec3(.18),k*(1.-night*.26));
}`;
