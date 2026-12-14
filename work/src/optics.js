// The Ultra pipeline stays asleep until the player selects it. All intermediates
// are linear-filterable RGBA8 so the renderer doesn't depend on float extensions.
// Textures 13,14,15 are used only after the opaque city, bay and rain passes.
let projectionRoll=null,film=null,cinema=null,opticsTier=-1,recoverOptics=false;
const framePattern=[
 [0,0],[-.375,-.125],[.125,.375],[.375,-.375],[-.125,.125],
 [-.3125,.3125],[.1875,-.1875],[.4375,.0625],[-.0625,-.4375],
 [-.4375,-.3125],[.0625,.1875],[.3125,-.0625],[-.1875,.4375]
];
function plainTarget(w,h){
 let fb=gl.createFramebuffer(),image=texture2D(gl.RGBA8,w,h);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,image,0);
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){
  discardTarget({fb,image});throw Error('Frame surface unavailable')
 }
 return {fb,image,w,h}
}
function discardTarget(target){
 if(!target)return;
 if(target.dep)gl.deleteTexture(target.dep);
 if(target.image)gl.deleteTexture(target.image);
 if(target.fb)gl.deleteFramebuffer(target.fb)
}
function clearOptics(){
 if(film)for(let k of film.all)discardTarget(k);
 projectionRoll=film=null;
 gl.bindFramebuffer(gl.FRAMEBUFFER,null)
}
function selectOptics(){
 if(quality!==opticsTier){
  clearOptics();shadowTick=shadowDay=-1;
  const ext=gl.getExtension('EXT_texture_filter_anisotropic');
  if(ext&&mats){
   gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,mats);
   gl.texParameterf(gl.TEXTURE_2D_ARRAY,ext.TEXTURE_MAX_ANISOTROPY_EXT,min([2,4,4,8][quality],gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))
  }
  const desired=min(quality===3?4096:2048,gl.getParameter(gl.MAX_TEXTURE_SIZE));
  if(nearMap.w!==desired){
   let old=nearMap;
   nearMap=buffer(desired,desired,true);
   discardTarget(old)
  }
  opticsTier=quality;
 }
 if(quality!==3)return;
 if(!cinema){
  cinema={
   air:program(skyVert,scatteringFrag).use().i('depth',5).i('nearby',1).i('skyline',2),
   spread:program(skyVert,spreadFrag).use().i('source',4),
   soften:program(skyVert,softenFrag).use().i('source',4).i('base',13),
   fold:program(skyVert,resolveTemporal).use().i('source',4).i('depth',5).i('previous',13),
   print:program(skyVert,showTemporal).use().i('source',4)
  }
 }
 if(film&&(film.w!==W||film.h!==H))clearOptics();
 if(!film){
  film={all:[],w:W,h:H,ready:0,cursor:0};
  const target=(w,h)=>{let t=plainTarget(w,h);film.all.push(t);return t};
  film.air=target(ceil(W/3),ceil(H/3));
  film.down=[2,4,8,16,32].map(d=>target(max(1,ceil(W/d)),max(1,ceil(H/d))));
  film.up=film.down.slice(0,-1).map(t=>target(t.w,t.h));
  film.current=target(W,H);film.hist=[target(W,H),target(W,H)];
  gl.bindFramebuffer(gl.FRAMEBUFFER,null)
 }
}
// A cut, lens change or teleport invalidates previous colour and depth.
// Keep the unjittered camera for history lookup and all player-facing controls.
function openFrame(q,s){
 try{selectOptics()}catch(e){
  if(quality!==3)throw e;
  console.warn('Ultra unavailable, returning to High',e);
  quality=2;opticsTier=-1;recoverOptics=true;
  clearOptics();resize();selectOptics();
  if($('#quality'))$('#quality').selectedIndex=2;
  notify('Switched to High','The larger lighting surfaces are unavailable on this device.');
  return false
 }
 if(quality!==3)return false;
 const o=projectionRoll;
 let cut=!o||o.mode!==mode||o.scope!==!!glassWatch||o.lens!==!!lens||o.printing!==!!lens?.printing||
   Math.abs(o.day-s.phase)>3||Math.abs(o.wet-s.wet)>.156||
   o.target!==heldFocus||time<o.at||time-o.at>.297||warpTime!==o.jump||
   abs(o.fov-cam.fov)>4||dot(o.d,q.d)<.965||
   dd(o.p[0],o.p[2],q.eye[0],q.eye[2])+(o.p[1]-q.eye[1])**2>15;
 if(cut){film.ready=0;film.cursor=0}
 let j=framePattern[film.cursor];
 film.cursor=(film.cursor%12)+1;
 film.C={mode,scope:!!glassWatch,lens:!!lens,printing:!!lens?.printing,day:s.phase,wet:s.wet,at:time,jump:warpTime,target:heldFocus,
  fov:cam.fov,d:q.d,p:q.eye,matrix:q.matrix,j};
 // Clip-space offset is a multiple of W, so it is independent of the depth.
 let m=q.matrix=q.matrix.slice();
 for(let c=0;c<16;c+=4){
  m[c]+=2*j[0]/W*m[c+3];m[c+1]+=2*j[1]/H*m[c+3]
 }
 return true
}
function frameTarget(t){
 gl.bindFramebuffer(gl.FRAMEBUFFER,t?.fb||null);
 gl.viewport(0,0,t?.w||W,t?.h||H)
}
function developFrame(q){
 const f=film,prev=projectionRoll||f.C;
 let result=f.hist[1],keeptime=f.ready/(1+f.ready);
 frameTarget(result);bind(4,f.current.image);bind(13,f.hist[0].image);
 cinema.fold.use().f('mixWeight',min(.884,keeptime)).v('eye',q.eye).m('reproject',prev.matrix)
 .v('front',q.d).v('right',times(q.r,q.aspect/q.zoom)).v('topAxis',times(q.v,1/q.zoom))
 .xy('texel',1/W,1/H).f('telescope',glassWatch&&!lens?1:0);
 gl.drawArrays(gl.TRIANGLES,0,3);
 frameTarget(null);bind(4,result.image);
 cinema.print.use().xy('texel',1/W,1/H).f('strength',lens?.blur>.05?.035:.124);
 gl.drawArrays(gl.TRIANGLES,0,3);
 f.hist[1]=f.hist[0];f.hist[0]=result;f.ready=min(f.ready+1,10);
 projectionRoll=f.C
}
function snapLight(vp,n){
 // Fix XY against the shadow texel grid, even when walking diagonally.
 vp[12]=round(vp[12]*n*.5)*2/n;
 vp[13]=round(vp[13]*n*.5)*2/n;
 return vp
}
const resolveTemporal=commonGL+`
in vec2 uv;out vec4 colour;
uniform sampler2D source,previous,depth;
uniform float mixWeight,telescope;
uniform mat4 reproject;
uniform vec3 eye,front,right,topAxis;
uniform vec2 texel;
vec3 decorate(vec3 C){
 return vec3(dot(C,vec3(.25,.5,.25)),.5*(C.r-C.b),.5*C.g-.25*(C.r+C.b));
}
vec3 restore(vec3 C){
 return vec3(C.x+C.y-C.z,C.x+C.z,C.x-C.y-C.z);
}
void main(){
 vec4 art=texture(source,uv);
 float z=.075/(1.00003261-texture(depth,uv).r);
 float logD=clamp((log2(z)+4.)*.0625,0.,1.);
 vec3 ray=front+right*(2.*uv.x-1.)+topAxis*(2.*uv.y-1.);
 vec4 clip=reproject*vec4(eye+ray*z,1.);
 vec2 key=.5+.5*clip.xy/max(clip.w,.01);
 colour=vec4(art.rgb,logD);
 if(mixWeight<.01||clip.w<.01||any(lessThan(key,texel*.5))||any(greaterThan(key,1.-.5*texel)))return;
 vec4 old=texture(previous,key);
 // Store log camera depth in the fourth channel. Nearest Z stays valid near
 // silhouettes, while the history colour uses the fractional velocity.
 float h=texelFetch(previous,ivec2(key*vec2(textureSize(previous,0))),0).w;
 float dz=abs(log2(clip.w)+4.-16.*h);
 float speed=length((key-uv)/texel);
 float weight=mixWeight*(1.-smoothstep(.04,.135,dz)*mix(.153,1.,smoothstep(.18,3.,speed)));
 if(weight<.008)return;
 vec3 current=decorate(art.rgb),prior=decorate(old.rgb);
 vec3 sum=vec3(0.),squares=vec3(0.),low=current,high=current;
 for(int j=-1;j<=1;j++){
  for(int i=-1;i<=1;i++){
   vec3 c=decorate(texture(source,uv+vec2(i,j)*texel).rgb);
   sum+=c;squares+=c*c;low=min(low,c);high=max(high,c);
  }
 }
 vec3 mean=sum/9.;
 vec3 dev=sqrt(max(squares/9.-mean*mean,vec3(.0)));
 float soft=smoothstep(.37,18.,speed);
 vec3 span=mix(1.48,1.09,soft)*dev+vec3(.011,.007,.007);
 low=min(current,max(low-.007,mean-span));
 high=max(current,min(high+.007,mean+span));
 vec3 mid=.5*(high+low),extent=max(.5*(high-low),vec3(.002));
 vec3 deviation=abs(prior-mid)/extent;
 float ratio=max(1.,max(deviation.x,max(deviation.y,deviation.z)));
 prior=mid+(prior-mid)/ratio;
 float change=abs(prior.x-current.x);
 float moving=art.a<.982?1.:0.;
 // Skin, lashes, ripples and spray respond more quickly than stone.
 float flicker=smoothstep(.032,.322,change)*(.096+.548*moving);
 float losses=clamp((dz-.024)*2.7,.0,.21)*smoothstep(.3,2.86,speed)+mix(.04,.24,moving)*soft;
 weight*=max(.072,1.-losses-flicker-.041*moving);
 if(telescope>.5){
  float r=length((uv-.5)*vec2(texel.y/texel.x,1.));
  weight*=1.-smoothstep(.417,.46,r);
 }
 colour.rgb=restore(mix(current,prior,weight));
}`;
const showTemporal=commonGL+`
in vec2 uv;out vec4 colour;
uniform sampler2D source;
uniform float strength;
uniform vec2 texel;
void main(){
 vec2 x=vec2(texel.x,0.),y=vec2(0.,texel.y);
 vec3 c=texture(source,uv).rgb;
 vec3 l=texture(source,uv-x).rgb,r=texture(source,uv+x).rgb;
 vec3 u=texture(source,uv+y).rgb,d=texture(source,uv-y).rgb;
 vec3 m=(l+r+u+d)*.25;
 vec3 e=max(max(u,l),max(d,r))-min(min(u,l),min(d,r));
 c+=clamp(strength*(c-m)*1.87,-.009-.057*e,.009+.057*e);
 colour=vec4(c,1.);
}`;

// Sunlit air is sampled in world space. Integrate only as far as the opaque
// intersection. Each sample sees the same two depth maps as the receiver.
const scatteringFrag=commonGL+`
in vec2 uv;out vec4 colour;
uniform sampler2D depth;
uniform sampler2DShadow nearby,skyline;
uniform vec3 eye,axisX,axisY,axisZ,sun,key;
uniform mat4 nearSun,farSun;
uniform float ticket,cloud,night,seaMist;
uniform int litPoints;
uniform vec4 sparks[10];
uniform vec3 colours[10];
float checkSun(vec3 sampleAt){
 vec3 n=(nearSun*vec4(sampleAt,1.)).xyz*.5+.5;
 if(max(abs(n.x-.5),abs(n.y-.5))<.479&&n.z<1.&&n.z>.001){
  n.z-=.00005;
  return texture(nearby,n);
 }
 vec3 f=(farSun*vec4(sampleAt,1.)).xyz*.5+.5;
 if(max(abs(f.x-.5),abs(f.y-.5))>.498)return 1.;
 f.z-=.00017;
 return texture(skyline,f);
}
float linearZ(vec2 p){
 return .075/(1.00003261-texture(depth,p).r);
}
void main(){
 float z=linearZ(uv);
 vec3 ray=axisZ+axisX*(2.*uv.x-1.)+axisY*(2.*uv.y-1.);
 float lengthRay=length(ray);
 vec3 rd=ray/lengthRay;
 float limit=lengthRay*z;
 float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+ticket);
 vec3 air=vec3(0.);
 float meters=min(limit,131.);
 if(dot(key,key)>.016){
  float light=0.;
  float dd=0.;
  for(int i=0;i<28;i++){
   float u=(float(i)+noise)*(1./28.);
   float t=meters*u*(.42+.58*u);
   vec3 p=eye+rd*t;
   float h=clamp(1.18-.0062*max(0.,p.y-18.),.37,1.16);
   float density=(.42+1.16*u)*h*exp(-t*.0173);
   light+=density*checkSun(p);
   dd+=density;
  }
  float k=dot(rd,sun);
  float facing=.417+.253*(1.+k)+2.385*pow(max(.0,k),8.);
  float shafts=max(.0,light-.186*dd)*meters*.0000643*facing;
  air+=key*shafts*(1.-.42*night)*(1.+seaMist*1.61);
 }
 // For a nearby source integrate a Gaussian around the point of closest
 // approach. Project the source back to test for intervening walls first.
 vec3 I=vec3(0.);
 for(int i=0;i<10;i++){
  if(i>=litPoints)break;
  vec4 lamp=sparks[i];
  vec3 from=lamp.xyz-eye;
  float d=dot(from,rd);
  if(d<.0||d>limit+lamp.w)continue;
  vec3 off=from-d*rd;
  float r2=dot(off,off)/(lamp.w*lamp.w);
  if(r2>3.1)continue;
  vec3 atLamp=vec3(dot(from,axisX)/dot(axisX,axisX),dot(from,axisY)/dot(axisY,axisY),dot(from,axisZ));
  vec2 check=.5+.5*atLamp.xy/max(.08,atLamp.z);
  float mask=smoothstep(-lamp.w,.06,limit-d);
  float visible=smoothstep(-.38,-.056,linearZ(check)-atLamp.z);
  float edge=min(min(1.-check.x,check.x),min(1.-check.y,check.y));
  visible*=smoothstep(.001,.08,edge);
  float aura=exp(-2.41*r2)*.032+exp(-19.*r2)*.048;
  I+=colours[i]*aura*mask*visible;
 }
 air+=I*(.68+.47*night+.487*cloud);
 colour=vec4(sqrt(min(vec3(1.),2.73*air)),clamp((log2(z)+4.)/16.,0.,1.));
}`;
const spreadFrag=commonGL+`
in vec2 uv;out vec4 colour;
uniform sampler2D source;
uniform vec2 radius;
uniform float lift;
vec3 sampleFire(vec2 p){
 vec3 c=texture(source,p).rgb;
 if(lift<.5)return c;
 float b=dot(c,vec3(.289,.588,.123));
 float hot=max(max(c.x,c.y),c.z);
 float select=.68*b+.32*hot;
 return c*c*(.68*smoothstep(.551,.924,select)+.32*smoothstep(.814,.996,hot));
}
void main(){
 vec2 dx=vec2(radius.x,0.),dy=vec2(0.,radius.y);
 vec3 light=.1875*(sampleFire(uv+dx+dy)+sampleFire(uv+dx-dy)+sampleFire(uv-dx+dy)+sampleFire(uv-dx-dy));
 light+=.25*sampleFire(uv);
 colour=vec4(light,1.);
}`;
const softenFrag=commonGL+`
in vec2 uv;out vec4 colour;
uniform sampler2D source,base;
uniform vec2 radius;
uniform float factor;
void main(){
 vec2 x=vec2(radius.x,0.),y=vec2(0.,radius.y);
 vec3 outer=texture(source,uv-x-y).rgb+texture(source,uv+x-y).rgb+
            texture(source,uv-x+y).rgb+texture(source,uv+x+y).rgb;
 vec3 inner=texture(source,uv-x).rgb+texture(source,uv+x).rgb+
            texture(source,uv-y).rgb+texture(source,uv+y).rgb;
 vec3 wide=.073*outer+.132*inner+.18*texture(source,uv).rgb;
 colour=vec4(mix(texture(base,uv).rgb,wide,factor),1.);
}`;

// Never re-sort the simulation's light array, since the stable ordering
// matters to travelling lights elsewhere in the city.
const rayPositions=new Float32Array(40),rayColours=new Float32Array(30);
function localGlows(q,S){
 let source=[];
 const x=q.eye[0],y=q.eye[1],z=q.eye[2];
 function visit(l){
  if(!l.pulse||l.signal&&!hasSignal(l.signal))return;
  const dx=l.p[0]-x,dy=l.p[1]-y,dz=l.p[2]-z;
  const r=dx*dx+dy*dy+dz*dz;
  if(r>55*55||r<.043)return;
  const Z=dx*q.d[0]+dy*q.d[1]+dz*q.d[2];
  if(Z<.081)return;
  let xx=(dx*q.r[0]+dz*q.r[2])/q.aspect,yy=dx*q.v[0]+dy*q.v[1]+dz*q.v[2];
  if(max(abs(xx),abs(yy))*q.zoom>Z)return;
  let wide=clamp(l.r*.202,.347,2.38);
  let energy=max(l.rgb[0],l.rgb[1],l.rgb[2]);
  const weight=wide*energy/sqrt(4+r);
  source.push({l,wide,weight,r})
 }
 for(let l of lamps)visit(l);
 for(let l of travellersLights)visit(l);
 source.sort((a,b)=>b.weight-a.weight);
 let n=min(10,source.length),lim=(source[n]?.weight||0)*.76;
 for(let i=0;i<n;i++){
  let o=source[i],k=o.l;
  rayPositions.set(k.p,4*i);rayPositions[4*i+3]=o.wide;
  let fall=(1-smooth(784,3025,o.r))*smooth(lim,lim+.215*o.weight+.012,o.weight);
  for(let j=0;j<3;j++)rayColours[3*i+j]=min(3.14,k.rgb[j])*fall
 }
 S.i('litPoints',n).q('sparks[0]',rayPositions).v('colours[0]',rayColours)
}
function admitLight(q,s){
 frameTarget(film.air);
 bind(5,gBuffer.dep);bind(1,nearMap.dep);bind(2,farMap.dep);
 let S=cinema.air.use()
  .v('eye',q.eye).v('sun',s.dir).v('key',s.key).v('axisX',times(q.r,q.aspect/q.zoom)).v('axisY',times(q.v,1/q.zoom)).v('axisZ',q.d)
  .m('nearSun',nearVP).m('farSun',farVP).f('ticket',fract(film.cursor*.618034))
  .f('night',s.dark).f('cloud',s.cloud).f('seaMist',clamp((s.fog-.003)*78));
 localGlows(q,S);
 gl.drawArrays(gl.TRIANGLES,0,3);
 let old=gBuffer;
 for(let k=0;k<film.down.length;k++){
  let cur=film.down[k];frameTarget(cur);bind(4,old.image);
  let r=k===0?.653:1.092;
  cinema.spread.use().xy('radius',r/old.w,r/old.h).f('lift',k===0?1:0);
  gl.drawArrays(gl.TRIANGLES,0,3);old=cur
 }
 for(let k=film.up.length-1;k>=0;k--){
  let cur=film.up[k];frameTarget(cur);bind(4,old.image);bind(13,film.down[k].image);
  cinema.soften.use().xy('radius',.915/old.w,.915/old.h).f('factor',k===0?.791:k===1?.71:.574);
  gl.drawArrays(gl.TRIANGLES,0,3);old=cur
 }
 bind(14,film.air.image);bind(15,old.image)
}

// Compact analytic occlusion where moving shoes, hooves and paws touch
// real surfaces. A foot at full stride leaves a smaller, lighter penumbra.
// The fragment test reconstructs the floor. It works on stairs and inclines.
const contactVert=commonGL+`
uniform vec4 centre[64],shape[64];
uniform vec3 eye,r,u,f;
uniform vec2 scale;
flat out vec4 area;
flat out vec4 volume;
void main(){
 int i=gl_VertexID/6,j=gl_VertexID%6;
 area=centre[i];volume=shape[i];
 vec3 q=area.xyz-eye;
 float z=dot(q,f);
 float R=max(volume.x,volume.y);
 vec2 xy=vec2(dot(q,r),dot(q,u));
 vec2 s=vec2(j==0||j==2||j==3?-1.:1.,j==0||j==1||j==4?-1.:1.);
 float closest=max(.06,z-R);
 vec2 p=xy/max(.061,z);
 vec2 delta=R*(1.+abs(p))/closest;
 gl_Position=vec4((p+s*delta)*scale,.0,1.);
}`;
const contactFrag=commonGL+`
flat in vec4 area;
flat in vec4 volume;
out vec4 colour;
uniform sampler2D dep;
uniform vec3 eye,r,u,f;
uniform vec2 scale,pixel,offset;
void main(){
 vec2 uv=gl_FragCoord.xy*pixel;
 float z=.075/(1.00003261-texture(dep,uv).r);
 vec2 p=(uv*2.-1.-offset)/scale;
 vec3 hit=(eye-area.xyz)+z*(f+r*p.x+u*p.y);
 float x=volume.z*hit.x-volume.w*hit.z;
 float y=volume.w*hit.x+volume.z*hit.z;
 vec2 d=vec2(x,y)/volume.xy;
 float h=hit.y/max(.049,.43*volume.x);
 float a=dot(d,d)+h*h;
 float factor=max(0.,1.-a);
 float ring=factor*factor*(.32+.68*factor*factor);
 colour=vec4(vec3(0.),ring*area.w);
}`;
const footCentres=new Float32Array(4*384),footShapes=new Float32Array(4*384);
let footCount=0,footProgram=null;
function footContact(x,y,z,yaw,across,length,amount){
 if(footCount>=384)return;
 let d=dd(x,z,cam.x,cam.z)+(y-cam.y)**2;
 if(d>42**2)return;
 let at=4*footCount++;
 footCentres[at]=x;footCentres[at+1]=y;footCentres[at+2]=z;
 footCentres[at+3]=amount*(1-smooth(22**2,42**2,d));
 footShapes[at]=across;footShapes[at+1]=length;
 footShapes[at+2]=cos(yaw);footShapes[at+3]=sin(yaw)
}
function showFootfall(q,j){
 if(!footCount)return;
 if(!footProgram)footProgram=program(contactVert,contactFrag);
 if(!gBuffer.shade){
  gBuffer.shade=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,gBuffer.shade);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,gBuffer.image,0);
 }else gl.bindFramebuffer(gl.FRAMEBUFFER,gBuffer.shade);
 gl.disable(gl.DEPTH_TEST);
 gl.bindVertexArray(null);gl.enable(gl.BLEND);
 gl.blendFuncSeparate(gl.ZERO,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
 bind(5,gBuffer.dep);
 footProgram.use().i('dep',5).v('eye',q.eye).v('r',q.r).v('u',q.v).v('f',q.d).xy('scale',q.zoom/q.aspect,q.zoom)
 .xy('pixel',1/W,1/H).xy('offset',2*j[0]/W,2*j[1]/H);
 for(let i=0;i<footCount;i+=64){
  let end=min(i+64,footCount);
  footProgram.q('centre[0]',footCentres.subarray(i*4,end*4)).q('shape[0]',footShapes.subarray(i*4,end*4));
  gl.drawArrays(gl.TRIANGLES,0,(end-i)*6)
 }
 gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,gBuffer.fb);gl.enable(gl.DEPTH_TEST)
}
