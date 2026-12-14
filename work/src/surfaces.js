// Stone, terracotta, cobbles, plaster, oak, red masonry, marble and cloth.
async function prepareMaterials(){
 const N=512;
 const imgs=await Promise.all(texData.map(data=>new Promise((ok,fail)=>{let im=new Image();im.onload=()=>ok(im);im.onerror=()=>fail(Error('Could not load material'));im.src=data})));
 const t=gl.createTexture(),T=gl.TEXTURE_2D_ARRAY;
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(T,t);
 gl.texStorage3D(T,10,gl.RGBA8,N,N,14);
 const c=document.createElement('canvas');c.width=c.height=N;const ctx=c.getContext('2d',{willReadFrequently:true});
 function send(i,data){gl.texSubImage3D(T,0,0,0,i,N,N,1,gl.RGBA,gl.UNSIGNED_BYTE,data)}
 for(let i=0;i<8;i++){
  ctx.drawImage(imgs[i],0,0);const data=ctx.getImageData(0,0,N,N).data;
  // The alpha channel holds a relief field. Filter it with the albedo.
  for(let j=0;j<data.length;j+=4)data[j+3]=(data[j]*.36+data[j+1]*.49+data[j+2]*.15);
  send(i+1,data)
 }
 let field=new Uint8Array(N*N*4);
 function tileNoise(x,z,n){
  let u=x*n/N,v=z*n/N,p=floor(u),q=floor(v),i=(p+1)%n,j=(q+1)%n;
  return mix(mix(hash(p,q),hash(i,q),smooth(0,1,u-p)),mix(hash(p,j),hash(i,j),smooth(0,1,u-p)),smooth(0,1,v-q))
 }
 for(let z=0;z<N;z++)for(let x=0;x<N;x++){
  let i=(z*N+x)*4;
  field[i]=255*(.38*tileNoise(x,z,8)+.26*tileNoise(x,z,16)+.17*tileNoise(x,z,32)+.10*tileNoise(x,z,64)+.06*tileNoise(x,z,128)+.03*hash(x,z));
  field[i+1]=hash(x,z)*255;field[i+2]=tileNoise(x,z,32)*255;field[i+3]=hash(z,x)*255
 }
 send(0,field);send(13,leafRelief(N));
 // Hand-leaded glass and heraldic ornaments are built as repeating materials.
 ctx.fillStyle='#38322f';ctx.fillRect(0,0,N,N);
 fixed(533,()=>{
 for(let row=-1;row<=18;row++)for(let j=-1;j<=8;j++){
  let x=j*64+(row%2)*32,y=row*32;
  ctx.beginPath();ctx.moveTo(x,y-29);ctx.lineTo(x+29,y);ctx.lineTo(x,y+29);ctx.lineTo(x-29,y);ctx.closePath();
  ctx.fillStyle=pick(['#b84828','#88413c','#77764f','#f9bd61','#387885','#367e85','#395169','#789fad','#e18a46']);ctx.fill()
 }
 for(let i=0;i<=8;i++){
  ctx.fillStyle=i%4?'#302831':'#c19358';ctx.fillRect(0,i*64-4,512,8);ctx.fillRect(i*64-4,0,8,512)
 }
 ctx.translate(256,256);ctx.strokeStyle='#ffe3a1';ctx.lineWidth=7;
 for(let i=0;i<7;i++){ctx.rotate(TAU/7);ctx.beginPath();ctx.ellipse(0,95,49,103,0,0,TAU);ctx.stroke()}
 ctx.beginPath();ctx.arc(0,0,210,0,TAU);ctx.stroke();ctx.setTransform(1,0,0,1,0,0)
 });
 send(9,ctx.getImageData(0,0,N,N).data);
 ctx.fillStyle='#282b2d';ctx.fillRect(0,0,N,N);
 for(let i=-9;i<10;i++)for(let s of [-1,1]){
  ctx.strokeStyle='#958465';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(i*90,0);ctx.lineTo(i*90+s*450,512);ctx.stroke()
 }
 send(10,ctx.getImageData(0,0,N,N).data);
 ctx.fillStyle='#6e3923';ctx.fillRect(0,0,N,N);
 for(let i=0;i<N;i+=4){
  ctx.fillStyle='rgba(28,14,9,'+(hash(i,6)*.25)+')';ctx.fillRect(0,i,N,4)
 }
 ctx.strokeStyle='#ceac62';ctx.lineWidth=5;ctx.strokeRect(16,25,480,462);
 ctx.fillStyle='#f8d397';
 ctx.font='bold 75px Garamond,serif';ctx.textAlign='center';
 ctx.fillText('THE',256,130);ctx.fillText('GILDED',256,350);ctx.fillText('GULL',256,433);
 ctx.strokeStyle='#e9c187';ctx.beginPath();ctx.moveTo(72,184);ctx.quadraticCurveTo(184,140,256,240);ctx.quadraticCurveTo(328,140,440,184);ctx.lineWidth=17;ctx.stroke();
 send(11,ctx.getImageData(0,0,N,N).data);
 ctx.fillStyle='#793527';ctx.fillRect(0,0,N,N);
 ctx.strokeStyle='#ba8348';ctx.lineWidth=9;ctx.strokeRect(10,9,492,494);ctx.strokeRect(33,36,446,440);
 ctx.translate(256,256);ctx.beginPath();ctx.moveTo(0,-186);
 for(let i=0;i<=7;i++){let a=TAU*i*3/7;ctx.lineTo(186*sin(a),-186*cos(a))}ctx.stroke();
 send(12,ctx.getImageData(0,0,N,N).data);
 gl.generateMipmap(T);gl.texParameteri(T,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(T,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 let ext=gl.getExtension('EXT_texture_filter_anisotropic');if(ext)gl.texParameterf(T,ext.TEXTURE_MAX_ANISOTROPY_EXT,min(4,gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
 mats=t;
 const sky=gl.createTexture(),S=gl.TEXTURE_2D;
 bind(6,sky);gl.texImage2D(S,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,imgs[8]);
 gl.texParameteri(S,gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT);gl.texParameteri(S,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.texParameteri(S,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(S);skyPass.use().i('skydome',6)
}
const commonGL=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DArray;
precision highp sampler2DShadow;
`;
const worldVert=commonGL+`
layout(location=0) in vec4 pos;
vec3 cityPosition(){
 if(pos.w<1.5)return pos.xyz;
 int idCell=int(pos.w);
 vec3 cell=vec3(idCell&63,idCell>>12,(idCell>>6)&63)-vec3(32.,8.,32.);
 return cell*64.+pos.xyz*(1./1024.);
}

layout(location=1) in vec2 tex;
layout(location=2) in vec4 nmat;
layout(location=3) in vec4 colour;
layout(location=4) in float part;
uniform mat4 joints[12];uniform vec4 mood,acting;
uniform mat4 vp; uniform float clock,bellRise,glassClock,arborRide;uniform vec3 eye;
out vec3 P;out vec2 uv;out vec3 N;out vec4 hue;flat out int id;
void main(){
 id=int(nmat.a+.5);N=(nmat.xyz-128.)/126.;P=cityPosition();hue=colour;uv=tex;
 if(id>=192){P.y-=arborRide;id-=192;}else if(id>=128){P.y+=arborRide;id-=128;}else if(id>=64){P.y+=bellRise;id-=64;}
 if(part>.5&&id==13)id=50;
 if(part==2.){
  if(id==45||id==46){
   float dh=uv.y*.00742;
   P.y-=dh*mood.x;
   P.z+=mood.x*(id==45?-.0045:.00058)*min(1.,abs(uv.y)*2.);
   if(id==45)uv=uv*vec2(.945,.951)-acting.xy;
   if(id==46)P.y+=.00031*acting.y;
  }else if(id==33||id==47){
   P.y-=mood.y*(1.-smoothstep(.27,1.,abs(uv.x)))*(id==47?uv.y:1.-.62*uv.y);
  }
  if(P.y>.129&&P.y<.179&&P.z>.04){
   // Both the orbit and brow rise, falling off into the temple.
   float fall=smoothstep(.129,.144,P.y)*(1.-smoothstep(.161,.18,P.y));
   P.y+=fall*acting.z*(.87+.24*sign(P.x))*(1.-smoothstep(.045,.067,abs(P.x)));
  }
  if(P.y<.11&&P.z>.067){
   float m=(1.-smoothstep(.046,.091,P.y))*smoothstep(.019,.049,P.y)*(1.-smoothstep(.009,.041,abs(P.x)));
   P.x*=1.-acting.w*m*34.;P.z+=acting.w*m;
   float lipY=P.y-.061;
   if(id==30)P.y-=mood.y*.484*smoothstep(.002,.014,-lipY)*smoothstep(.0,.016,P.y)*(1.-smoothstep(.013,.041,abs(P.x)));
   P.z-=mood.y*.204*(1.-smoothstep(.021,.043,P.y));
   P.y+=mood.z*smoothstep(.004,.024,abs(P.x))*(1.-smoothstep(.032,.059,abs(P.x)))*(1.-smoothstep(.077,.099,P.y));
   P.y-=mood.y*.64*(1.-smoothstep(.037,.065,P.y));
  }
 }else if(part==1.&&P.y<.7){
  P.z+=mood.w*.087*(1.-smoothstep(.04,.73,P.y))*smoothstep(-.12,.12,P.x)*2.-mood.w*.087*(1.-smoothstep(.04,.73,P.y));
  P.x+=mood.w*.018*sin(P.y*4.6+1.6);
 }
 if(part>.5){mat4 T=joints[int(part)-1];P=(T*vec4(P,1.)).xyz;N=mat3(T)*N;}
 else if(id==14){
  P.xz+=eye.xz;
  vec2 q=P.xz;
  float swell=smoothstep(296.,358.,q.x)+.49*smoothstep(244.,331.,q.y);
  swell=(.26+clamp(swell,0.,1.))*(1.-smoothstep(68.,183.,length(q-eye.xz)));
  vec4 phase=vec4(q.x*.32+q.y*.46,q.x*.54-q.y*.31,q.y*.67+q.x*.08,q.x*1.28-q.y*1.134)+clock*vec4(-1.93,1.631,-2.137,3.536);
  vec4 amp=vec4(.131,.084,.068,.029)*swell;
  P.y+=dot(sin(phase),amp);
  vec4 d=cos(phase)*amp;
  N=normalize(vec3(-dot(d,vec4(.32,.54,.08,1.28)),1.,-dot(d,vec4(.46,-.31,.67,-1.134))));
 }
 else if(id==54){
  float angle=clamp(glassClock,0.,64.)*1.276273;
  float si=sin(angle),co=cos(angle);mat2 crank=mat2(co,si,-si,co);
  vec2 hub=vec2(75.962,100.499);
  P.yz=hub+crank*(P.yz-hub);N.yz=crank*N.yz;
 }else if(id==53){
  // Seven offset schools ascend through the void, circle the mount, dive below court.
  // Curve derivatives orient the bodies and the long tail carries the lateral wave.
  float k=uv.x,r=uv.y,t=glassClock;
  float group=mod(k,7.),seq=floor(k/7.)/120.;
  float q=t*.315+group*1.721-.113+seq*2.077;
  float course=seq*6.2831853+group*1.713+t*(.22+.0041*group);
  float a=course+.214*sin(.51*t+group)+.17*(r-.5);
  float b=cos(a),c=sin(a);
  float zdir=group<4.?1.:-1.;
  float lift=smoothstep(0.,5.1,t-(group+seq)*.672);
  float flare=sin(k*3.171),spread=r-.5;
  float radiusX=17.1+3.1*sin(group)+2.41*spread;
  float radiusZ=5.813+.825*cos(group)+1.844*spread;
  float wave=2.*a+1.78*group+.148*t+flare*.192;
  float shift=sin(q+.41*seq)*.521;
  float aimY=81.71+2.192*sin(wave)+1.33*spread+.557*flare+shift;
  float dive=smoothstep(16.,26.,t+group*1.797)*(1.-smoothstep(36.,47.,t+group*1.372));
  float v=lift*(1.-smoothstep(51.,64.,t+.359*group));
  vec3 center=vec3(210.+radiusX*b,aimY-16.*dive,92.+radiusZ*c*zdir);
  vec3 start=vec3(210.+b*11.41,56.4+6.*r,92.+5.78*c*zdir);
  vec3 pos=mix(start,center,v);
  pos.z+=1.829*sin(a*3.487+t*.216+group)+1.159*flare;
  pos.y+=1.07*cos(a*4.+group*4.)+1.27*cos(a*2.+t*.27);
  vec3 tangent=normalize(vec3(-radiusX*c,4.384*cos(wave)+12.*(1.-lift)-dive*3.,radiusZ*b*zdir+4.124*cos(a*3.487+t*.216+group)));
  vec3 lateral=normalize(cross(tangent,vec3(0.,1.,0.))),sky=cross(lateral,tangent);
  float roll=.44*sin(a+.23*t+group);
  mat3 school=mat3(tangent,sky*cos(roll)+lateral*sin(roll),lateral*cos(roll)-sky*sin(roll));
  float kick=1.-smoothstep(-.36,.08,P.x);
  P.z+=kick*.106*sin(13.*t+P.x*5.74+k);
  P=pos+school*P*((.69+.827*r)*(.8+.21*cos(k*2.3))*smoothstep(.0,1.91,t-2.*r)*(1.-smoothstep(59.4,64.,t+r)));
  N=school*N;
 }
 else if(id==15||id==27){
  float wiggle=sin(P.x*2.5+P.z*1.6+P.y*1.2-clock*2.9)+.4*sin(P.x*5.4+P.z*3.-clock*5.);
  if(id==27&&tex.x>=39.9){
   float weight=tex.x>41.5?0.:sin((tex.x-40.)*3.14159265);
   float pulse=sin(P.x*1.93+P.y*.713+P.z*.85-clock*2.326);
   P+=vec3(.22,.04,.026)*(pulse+.38*sin(P.x*1.27-clock*4.11+P.z*2.1))*weight;
  }else P+=N*wiggle*(id==15?.049:.142)*clamp(uv.y,0.,1.)*(1.-step(.77,abs(N.y)));
 }else if(id==16||id==40)P.x+=.049*sin(P.z*2.+P.x+clock*2.)+.024*sin(clock*1.3+P.y*3.067-P.x);
 else if(id==35){
  float u=tex.y,k=tex.x+P.x*2.1+P.z*3.4;
  float a=k+6.*u-clock*8.8,b=2.4*k+7.*u-clock*13.6;
  P+=vec3(.098*sin(a)+.043*cos(b)+.035,.118*cos(b)+.067*sin(a),.062*cos(a)+.046*sin(b))*u;
 }
 else if(id==24){
  float t=cos(clock*8.+P.z*3.8+P.x*2.)+.38*cos(clock*19.+P.y*7.);
  float k=(1.-smoothstep(.0,.158,tex.y));
  P+=vec3(.052*t,.069*sin(11.*clock+P.z*2.56+P.x*4.22),.037*sin(clock*6.+P.x*9.))*k;
 }
 gl_Position=vp*vec4(P,1.);
}`;
const shadowVert=commonGL+`
layout(location=0) in vec4 pos;
vec3 cityPosition(){
 if(pos.w<1.5)return pos.xyz;
 int idCell=int(pos.w);
 vec3 cell=vec3(idCell&63,idCell>>12,(idCell>>6)&63)-vec3(32.,8.,32.);
 return cell*64.+pos.xyz*(1./1024.);
}
uniform mat4 vp;uniform float bellRise,arborRide;
layout(location=2) in vec4 nmat;
layout(location=4) in float part;uniform mat4 joints[12];
void main(){vec4 v=vec4(cityPosition(),1.);if(nmat.a>=192.)v.y-=arborRide;else if(nmat.a>=128.)v.y+=arborRide;else if(nmat.a>=64.)v.y+=bellRise;if(part>.5)v=joints[int(part)-1]*v;gl_Position=vp*v;}`;
const shadowFrag=commonGL+`void main(){}`;
const skyVert=commonGL+`
out vec2 uv;
void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,1.,1.);}`;
const skyFrag=commonGL+`
in vec2 uv;out vec4 colour;
uniform vec3 fw,rt,vt,zenith,haze,sun;uniform float clock,night;uniform sampler2DArray tx;
uniform sampler2D skydome;uniform float overcast;
float cloud(vec2 p){return texture(tx,vec3(p,0)).r;}
void main(){
 vec3 D=normalize(fw+rt*(uv.x*2.-1.)+vt*(uv.y*2.-1.));
 float h=max(D.y,0.),sd=max(0.,dot(D,sun)),nh=max(.001,h);
 vec3 sky=mix(haze,zenith,pow(smoothstep(-.025,.86,h),.5));
 vec2 p=D.xz/(nh+.06)*.066+vec2(clock*.00068,0.);
 float f=cloud(p)*.6+cloud(p*1.8+vec2(0.,clock*.0006))*.23+cloud(p*5.)*.12+cloud(p*10.)*.05;
 float c=smoothstep(.485,.665,f)*smoothstep(-.02,.23,h);
 vec3 lit=mix(haze,vec3(1.,.98,.94),.82-.76*night);
 sky=mix(sky,lit*mix(.81,1.04,smoothstep(.56,.76,f)),c*.86);
 float longitude=atan(D.x,-D.z)/3.14159265+.495+clock*.00022;
 vec2 st=vec2(longitude,1.03-asin(clamp(D.y,-1.,1.))*1.31);
 vec3 layer=textureLod(skydome,st,0.).rgb;
 float shape=clamp((layer.r-.09+.21*layer.g)*1.45,0.,1.);
 vec3 alt=mix(zenith,layer*vec3(1.,.79,.63),shape);
 layer=mix(layer,alt,smoothstep(.01,.44,night));
 layer=mix(layer,vec3(.12,.16,.22)*(.41+shape*.57),smoothstep(.51,1.,night));
 sky=mix(sky,layer,(1.-smoothstep(.49,.89,h))*smoothstep(.008,.14,h)*.91);
 if(night>.8){
  vec2 stars=(D.xz/(D.y+.48))*3.;
  float s=texture(tx,vec3(stars,0.),-4.).g;
  sky+=smoothstep(.98,1.,s)*.6*smoothstep(.07,.35,h);
 }
 sky+=mix(vec3(1.,.76,.44),vec3(.6,.78,1.),night)*(.28*pow(sd,6.)+.51*pow(sd,52.)+.88*pow(sd,720.)+smoothstep(.99968,.99979,sd)*1.8)*(1.-night*.78);
 if(overcast>.001){
  float depth=smoothstep(.15,.88,f*.85+shape*.23);
  vec3 heavyHaze=mix(haze,zenith,pow(smoothstep(.0,.756,h),.71));
  heavyHaze*=.85+.42*depth;
  sky=mix(sky,heavyHaze+vec3(.075*pow(sd,5.))*(1.-night),overcast);
 }
 colour=vec4(sky,1.);
}`;
const worldFrag=commonGL+`
in vec3 P;in vec2 uv;in vec3 N;in vec4 hue;flat in int id;out vec4 colour;
uniform sampler2DArray tx; uniform sampler2DShadow localShadow,wideShadow;
uniform sampler2D plan,saltPass;uniform int wetGlass;
uniform highp sampler2D lane;
uniform highp sampler2D lampCells,lampTable;
uniform sampler2DShadow ceilings;uniform float wetness,shower;
uniform mat4 localSun,wideSun;uniform float premium;
uniform vec3 eye,sun,key,ambient,haze,zenith;
uniform vec4 lights[12];uniform vec3 lightRGB[12];
uniform vec3 shadeGlass;uniform float clock,fog,night,lamp,bellRise,resonance,glassClock; uniform int nLights;
float random(vec2 p){return texture(tx,vec3(p,0.)).r;}
ivec2 lightTexel(int n){return ivec2(n&1023,n>>10);}
vec4 readLight(int n){return texelFetch(lampTable,lightTexel(n),0);}
float pc(sampler2DShadow sh,vec3 s,float stepX){
 vec2 d=vec2(.75,.36)*stepX;
 return .25*(texture(sh,s+vec3(d,0.))+texture(sh,s+vec3(-d.y,d.x,0.))+texture(sh,s+vec3(-d,0.))+texture(sh,s+vec3(d.y,-d.x,0.)));
}
// A separable tent in texel space. Distance to the nearest pixel centre
// controls the fractional tap. Paired samples share hardware interpolation.
float fineShadow(sampler2DShadow source,vec3 point){
 vec2 size=vec2(textureSize(source,0));
 vec2 cell=point.xy*size-.5;
 vec2 f=fract(cell);
 vec2 base=(floor(cell)+.5)/size;
 // 1,3,4,3,1 kernel convolved with one texel of translation.
 vec2 A=vec2(4.)-3.*f,B=vec2(7.),C=vec2(1.)+3.*f;
 vec2 s0=vec2(-2.)+(3.-2.*f)/A;
 vec2 s1=(3.+f)/B;
 vec2 s2=2.+f/C;
 vec3 kx=vec3(A.x,B.x,C.x),ky=vec3(A.y,B.y,C.y);
 vec3 ix=base.x+vec3(s0.x,s1.x,s2.x)/size.x;
 vec3 iy=base.y+vec3(s0.y,s1.y,s2.y)/size.y;
 float accum=0.;
 for(int j=0;j<3;j++){
  vec3 w=vec3(texture(source,vec3(ix.x,iy[j],point.z)),
              texture(source,vec3(ix.y,iy[j],point.z)),
              texture(source,vec3(ix.z,iy[j],point.z)));
  accum+=dot(w,kx)*ky[j];
 }
 return accum*(1./144.);
}
float shade(vec3 n,float dst){
 vec3 a=(localSun*vec4(P+n*mix(.031,.019,premium),1.)).xyz*.5+.5;
 float range=max(abs(a.x-.5),abs(a.y-.5));
 float k=1.-max(smoothstep(.435,.497,range),smoothstep(54.,80.,dst));
 float ca=abs(dot(n,sun));
 a.z-=(.00010+.00012*(1.-ca))*(1.-.439*premium);
 float f=0.;
 if(k>.001)f=premium>.1?fineShadow(localShadow,a):pc(localShadow,a,1./2048.);
 if(k<.999){
  vec3 b=(wideSun*vec4(P+n*.17,1.)).xyz*.5+.5;
  b.z-=.00018+.00025*(1.-ca);
  float g=1.;
  if(max(abs(b.x-.5),abs(b.y-.5))<.499)g=premium>.1?pc(wideShadow,b,1./float(textureSize(wideShadow,0).x)):texture(wideShadow,b);
  return mix(g,f,k);
 }
 return f;
}
vec3 bump(vec3 n,float a){
 vec3 dp1=dFdx(P),dp2=dFdy(P),r1=cross(dp2,n),r2=cross(n,dp1);
 float k=dot(dp1,r1);
 return normalize(n-clamp((dFdx(a)*r1+dFdy(a)*r2)*sign(k)/(abs(k)+.00000001),vec3(-.51),vec3(.51)));
}
void main(){
 vec3 v=eye-P;float dist=max(.01,length(v));v/=dist;
 vec3 n=normalize(N);if(dot(n,v)<0.)n=-n;
 vec3 base=hue.rgb,emit=vec3(0.);
 float ao=hue.a,shine=.0,relief=0.,tag=1.;
 if(id==61){
  float f=abs(dot(n,v));
  float mixin=.48+.49*random(vec2(dot(P.xz,vec2(.16,.182)),P.y*.115)+clock*.021);
  vec3 shade=hue.rgb*(ambient*.74+key*.41+.32*(1.-night));
  colour=vec4(mix(shade,haze,.137),hue.a*f*f*f*.218*mixin);return;
 }
 if(id==60){
  vec2 q=P.xz;
  float a=random(q*.067+clock*vec2(.015,-.038));
  float r=random(q*.184+vec2(.053,-.041)*clock)+.57*random(q*.426-clock*.069);
  float edge=4.*uv.x*(1.-uv.x);
  float strength=hue.a*(.43+.56*edge)*(.19+1.316*a);
  if(r*strength<.307)discard;
  colour=vec4(hue.rgb*mix(.59,1.102,smoothstep(.4,1.26,r*strength))*(.93-.728*night),1.);return;
 }
 if(id==17){
  float f=clamp(abs(dot(n,v)),0.,1.);
  colour=vec4(mix(hue.rgb*ambient*1.56,haze,.24),hue.a*f*f*.144);
  return;
 }
 vec2 topo=(P.xz+vec2(360.))/720.;
 if(id>=1&&id<=8){
  vec4 al=texture(tx,vec3(uv,float(id)));
  base*=al.rgb*vec3(1.065,1.075,1.095);
  relief=al.a*(id==4?.023:id==7?.028:id==5?.028:id==8?.011:.07);
  if(id==7)shine=.16;
  if(id==1||id==4||id==6){
   float stain=random(P.xz*.027+vec2(P.y*.005,P.y*.036));
   base*=.79+stain*.359;
   if(abs(n.y)<.5&&dist<80.){
    vec2 q=vec2(dot(P.xz,vec2(.683,.914)),P.y);
    float grunge=random(q*vec2(.631,.147)+vec2(.421,.513));
    float craze=random(q*vec2(2.431,.32));
    float rust=smoothstep(.51,.837,grunge+.295*(craze-.471));
    base*=1.-vec3(.179,.23,.259)*rust*(1.-smoothstep(39.,80.,dist));
    if(id==4)relief+=.021*rust;
   }
  }
 }else if(id==30||id==46||id==32||id==33){
  float pores=random(uv*4.18),mottle=random(uv*.913+.146);
  float fine=.96+.071*pores+.019*mottle;
  if(id==30){
   base*=fine;
   base=mix(base,base.ggg*vec3(1.12,.998,.963),.131);
   base*=vec3(1.022,.998,1.047);
   base+=.037*(1.-mottle)*vec3(1.,.713,.527);
   base*=.995+vec3(.035,.016,.006)*(random(uv*7.17)-.5);
  }
  emit=.023*base;
  shine=id==33?.12:id==32?.067:.028;
 }else if(id==45){
  float r=length(uv),a=atan(uv.y,uv.x+.00001);
  float s=sin(41.*a+4.09*r)*cos(15.*a+r*6.)*.106+.074*sin(54.*a);
  vec3 iris=base*(.783+s+.424*smoothstep(-.19,.711,-uv.y));
  float limbal=1.-smoothstep(.772,.971,r);
  iris+=vec3(.141,.073,.016)*(1.-smoothstep(.431,.769,r));
  iris*=.433+.567*limbal;
  vec3 limbus=mix(vec3(.027,.016,.017),iris,smoothstep(.369,.431,r));
  vec3 white=mix(vec3(.707,.657,.583),vec3(.402,.246,.201),smoothstep(.84,2.254,abs(uv.x)));
  base=mix(limbus,white,smoothstep(.934,1.036,r));
  base*=.982-.419*smoothstep(-.187,.576,uv.y);
  vec2 centre=vec2(-.293+.084*sun.x,.216);
  float sparkle=1.-smoothstep(.044,.149,distance(uv,centre));
  sparkle+=.7*(1.-smoothstep(.035,.076,distance(uv,vec2(.016,.343))));
  float damp=.841+.481*min(1.,ambient.b);
  emit=base*.133+damp*(vec3(.871,.937,.996)*sparkle+vec3(.113,.141,.18)*pow(max(0.,uv.y+.182),2.1));
  shine=.041;
 }else if(id==48){
  float fibre=uv.x*149.75+sin(uv.x*43.+uv.y*5.6)*.655+uv.y;
  float stripe=sin(fibre)*.093+.072*cos(fibre*1.88)+.04*sin(fibre*3.1+.3);
  float fade=1.-smoothstep(.87,3.25,fwidth(fibre));
  base*=.94+fade*stripe;
  emit=base*.081;
  shine=.065;
 }else if(id==49){
  vec2 xy=uv*vec2(158.,240.);
  float weave=sin(xy.x)*cos(xy.y);
  float amount=1.-smoothstep(1.3,3.94,length(fwidth(xy)));
  base*=.94+.12*random(uv*1.61)+.058*weave*amount;
  emit=base*.029;
 }else if(id==25||id==9||id==10){
  vec4 m=texture(plan,topo);
  if(id==25&&m.g>.55)discard;
  float grain=random(P.xz*.627),g=random(P.xz*.071),cloud=random(P.xz*.0137);
  float detailNoise=random(P.xz*4.621);
  vec3 dirt=mix(vec3(.291,.199,.116),vec3(.768,.628,.462),.52*grain+.28*g+.2*detailNoise);
  vec3 grass=mix(vec3(.133,.219,.072),vec3(.73,.715,.37),.44*cloud+.3*g+.26*grain);
  float s=(id==25?m.r:(id==10?0.:.38));
  float lich=smoothstep(.553,.816,g+.48*(grain-.5)+.135*(detailNoise-.517));
  vec3 soil=mix(grass,dirt,smoothstep(.127,.37,s-.21*lich));
  float road=smoothstep(.418,.824,s+.563*(grain-.5)+.21*(detailNoise-.48));
  ivec4 frame=ivec4(texture(lane,topo)*255.+.5);
  int kind=frame.w>>4;
  float theta=float(frame.x*16+(frame.y>>4))*.001533980787-3.14159265;
  vec2 crossFall=vec2(sin(theta),cos(theta));
  vec2 axis=vec2(crossFall.y,-crossFall.x);
  float offset=float((frame.y&15)*256+frame.z-2048)/224.;
  vec2 residual=(fract(topo*1536.)-.5)*.46875;
  float gauge=float(frame.w&15);
  float longPos=dot(P.xz,axis);
  vec2 street=vec2(longPos,dot(P.xz,crossFall));
  if(kind==0)street=P.xz;
  bool chalk=kind==5||kind==7||kind==9;
  bool cart=kind==4||kind==6;
  bool trade=kind==3;
  float scale=chalk?5.741:kind==4?2.786:trade?3.436:kind==6?3.118:4.16;
  vec2 st=street/(scale*vec2(1.,trade?.792:1.));
  vec4 c=texture(tx,vec3(st,3.));
  vec3 stone=kind==2?vec3(.664,.764,.839):kind==4?vec3(.734,.638,.537):trade?vec3(1.15,.816,.635):kind==7?vec3(1.19,1.118,1.08):kind==5?vec3(1.17,1.181,1.28):vec3(.952,.982,1.054);
  vec4 marble=texture(tx,vec3(st*.772,7.));
  if(chalk||kind==8) c=mix(c,marble,kind==8?.197:kind==5?.483:.851);
  float wheel=0.,drain=0.;
  if(kind>0&&kind<8){
   float u=abs(offset+dot(crossFall,residual)),v=u-.376*gauge;
   float laneWidth=(gauge<5.?.612:.796)+.064*sin(longPos*.431)+.218*(g-.51);
   float d=abs(u-laneWidth);
   float f=abs(dFdx(u))+abs(dFdy(u));
   wheel=(1.-smoothstep(.033,.243+f,d+.082*(grain-.5)))*(cart?1.:kind==2?.61:.24);
   drain=1.-smoothstep(.057,.207+f,abs(v+.207));
   if(v>-.068){
    stone=mix(stone,vec3(.884,.829,.733),.33);
    c=mix(c,marble,.39);
   }
   float side=smoothstep(-.18,.236,v);
   if(kind==4||kind==6){
    float tear=kind==4?.764:.416;
    float wear=smoothstep(.29,.677,grain*.43+g*.449+detailNoise*.121+.195*wheel);
    road*=1.-tear*wear*(1.-.72*side);
   }
   if(kind==4)stone*=1.-.146*(1.-side);
   if(kind==7||kind==3||kind==5){
    float seam=1.-smoothstep(.023,.066+f,abs(v+.475));
    stone=mix(stone,kind==3?vec3(1.71,1.441,.966):vec3(.46,.533,.603),seam*.867);
   }
  }
  if(kind==10){
   road*=smoothstep(.28,.611,g*.574+grain*.43+detailNoise*.106);
   stone*=vec3(.777,.657,.543);
  }
  float chip=mix(.82+.372*detailNoise,1.,smoothstep(9.,39.,dist));
  base*=mix(soil*(.652+.539*grain),c.rgb*stone*(.678+cloud*.23+.229*g+.149*grain),road);
  base*=chip*(1.-.367*drain-(cart?.312:.147)*wheel);
  relief=mix(grain*.061+detailNoise*.011,c.a*(chalk?.074:.115),road)-.033*wheel-.036*drain;
  if(id==25){
   ao*=.474+.526*m.b;
   base*=.74+.26*m.b;
   base=mix(base,base*vec3(.651,.807,.493),.659*lich*(1.-m.b));
   if(m.a<.971){
    float rows=abs(fract(P.x*.792+.073*sin(P.y*.281))-.5);
    float blend=smoothstep(.04,.26,rows);
    vec3 crop=m.a<.36?vec3(.796,.553,.157):m.a<.49?vec3(.516,.549,.163):vec3(.269,.374,.124);
    base*=mix(.693+crop*.63,mix(vec3(.618,.459,.226),crop,.47+.53*blend)*1.36,(1.-smoothstep(.80,.96,m.a)));
    relief+=.019*blend;
   }
  }
  shine=road*(chalk?.174:.078)+.128*wheel+.121*drain;
 }else if(id==23){
  vec4 stone=texture(tx,vec3(uv,4.));float g=random(P.xz*.092+P.y*.08);
  base*=stone.rgb*(.48+.93*g);relief=.11*stone.a;
 }else if(id==18){
  vec4 t=texture(tx,vec3(uv,2.));base*=.52+vec3(dot(t.rgb,vec3(.41,.42,.17)));relief=t.a*.08;
 }else if(id==11||id==22){
  vec3 lead=texture(tx,vec3(uv,10.)).rgb;
  float warm=id==11?1.:smoothstep(.29,.65,random(floor(P.xz*.3)*.29));
  base*=lead*(id==11?1.75:1.);
  emit=lead*vec3(2.65,1.41,.62)*(.05+night*warm);
  shine=.4;
 }else if(id==35){
  float a=uv.y+.062*sin(uv.x-clock*8.+P.y*18.)+.054*sin(dot(P,vec3(38.91,10.,53.))-.62*clock);
  emit=mix(vec3(1.31,.899,.373),vec3(1.08,.282,.023),smoothstep(.14,.469,a));
  emit=mix(emit,vec3(.927,.089,.022),smoothstep(.41,.98,a));
  emit+=vec3(.062,.111,.038)*cos(a*6.29+uv.x+2.63*clock);
  base=vec3(0.);
 }else if(id==12||id==24){
  if(id==24){
   float glow=mix(.51,1.44,smoothstep(.003,.28,uv.y));
   emit=base*vec3(1.78,1.26,.73)*glow*(1.12+.18*sin(P.y*12.+clock*19.+P.z*5.));
  }else emit=base*(1.35+.26*sin(P.y*13.+clock*14.+P.z*4.));
 }
 else if(id==13){shine=1.35;}
 else if(id==44){
  float h=length(uv+vec2(.014,.048));
  vec3 jade=base*(.721+.423*random(uv*.887));
  vec3 iris=mix(vec3(.041,.068,.052),vec3(.837,.522,.141),smoothstep(.359,.405,h));
  iris*=1.-.66*smoothstep(.669,.78,h);
  base=mix(iris,jade,smoothstep(.792,.853,h));
  shine=.531;
  emit=vec3(.935,.578,.169)*smoothstep(.375,.55,h)*(1.-smoothstep(.571,.833,h))*(.201+.792*night);
 }
 else if(id==31){
  float gloss=random(uv*.345+P.xz*.351);
  base*=.91+.18*gloss;
  emit=base*(vec3(.152,.113,.073)+vec3(.121,.12,.067)*(1.-max(0.,dot(n,v))));
  shine=.48+gloss*.286;
  relief=.0027*gloss;
 }
 else if(id==63){
  vec2 q=P.xz*1.742+P.y*vec2(.826,.637);
  float e=random(q*.619),v=random(q*2.92),p=random(q*8.437),l=random(q*vec2(1.,.14)+P.xz*3.031);
  float pit=1.-smoothstep(.132,.249,p+.081*v);
  float scar=1.-smoothstep(.013,.052,abs(v+.088*e+.022*p-.233));
  base*=vec3(.64,.601,.574)+.373*e+.251*v+.24*p+.092*l-.336*pit-.304*scar;
  float pore=smoothstep(.63,.857,p*.65+e*.32+v*.134);
  float soot=smoothstep(.488,.757,e*.41+v*.291+l*.316);
  base=mix(base,vec3(.116,.104,.093),soot*.538);
  base=mix(base,vec3(.879,.829,.721),pore*.227);
  relief=.009*p+.012*v+.014*l-.008*pit-.009*scar;
  emit=base*(.139+.024*max(.0,n.y));
  shine=.181+.163*p;
 }
 else if(id==41){
  // Verdigris. Vertical leaching, pitted copper, exposed high points.
  vec2 p=P.xz+.392*P.zx+P.y*vec2(.391,.896);
  float cloud=random(p*.492+.34),flaw=random(p*3.74),pin=random(p*15.874);
  float run=random(P.xz*1.933+vec2(.055,.092)*P.y+flaw*.013);
  float glint=pow(max(0.,dot(n,normalize(vec3(-.45,.9,.68)))),5.);
  float moss=smoothstep(.274,.619,.501*cloud+.268*run+.227*flaw+.075*pin-.063*n.y-.062*glint);
  vec3 bare=vec3(.642,.334,.148)*(.803+.441*pin);
  float tone=clamp(dot(base,vec3(.249,.611,.14))*1.97,.14,1.36);
  base=mix(bare*min(1.,tone),base*(.771+.39*run+.288*pin),moss)*(.758+.39*flaw);
  float pit=1.-smoothstep(.103,.22,pin+.172*flaw);
  base*=1.-.52*pit;
  vec3 r=reflect(-v,n);
  float fr=pow(1.-max(.0,dot(n,v)),3.);
  emit=base*(.126+.24*max(0.,r.y))*ambient+fr*mix(haze,zenith,clamp(r.y,.0,1.))*.239;
  shine=.34+1.21*(1.-moss)+.17*pin;
  relief=.009*flaw+.005*pin-.007*pit+.007*run;
 }
 else if(id==57||id==58){
  float coarse=random(uv*1.842);
  float fleck=random(uv*4.624+vec2(.127,.341));
  float fine=random(uv*15.133+coarse*.018);
  float scuff=smoothstep(.823,.986,coarse*.419+fleck*.58);
  base*=.701+.29*coarse+.334*fine;
  base=mix(base,vec3(.567,.628,.645),scuff*.626);
  relief=.011*coarse+.006*fleck+.003*fine;
  shine=.324-.099*fleck;
 }
 else if(id==56){
  float glint=pow(max(0.,sin(18.*P.y+2.7*P.z+clock*7.384+P.x*5.519)),5.);
  vec3 ray=reflect(-v,n);
  emit=mix(haze,zenith,.5+.48*ray.y)*(.324+.16*ray.y)+.144*base+(.27+glint*.61)*key*.23;
  shine=.66;
 }
 else if(id==55){
  vec2 q=P.xz*2.54+P.y*vec2(1.43,.539);
  float f=random(q);
  base*=.847+.27*f;shine=.29;relief=.003*f;
  emit=base*vec3(.32,.183,.088)*(.81-.53*night);
 }
 else if(id==51){
  float grain=random(P.xz*1.121+P.y*.571);
  emit=base*(.971+.574*grain-.43*night);shine=.839;
 }else if(id==52){
  vec2 grain=vec2(P.x+P.y*.831,P.z+P.y*.183);
  float pores=random(grain*.997);
  float darks=random(grain*.16+.017);
  float striae=random(uv*vec2(.331,1.641));
  float pit=1.-smoothstep(.092,.153,pores);
  base*=vec3(.799,.737,.663)+.247*darks+.161*pores+.09*striae-.224*pit;
  relief=.018*pores+.044*darks+.009*striae-.011*pit;
  shine=.137;
 }
 else if(id==50){base*=.89+.125*random(uv*.93);shine=.396;}
 else if(id==29){
  vec3 env=reflect(-v,n);
  float pits=random(P.xy*3.+P.z*.11),edge=pow(1.-max(dot(v,n),0.),2.4);
  float streak=.12+.74*pow(abs(env.x),10.)+.43*pow(max(0.,env.y),4.);
  base*=.49+.349*pits;
  emit=(.57+.39*pits)*(vec3(.127,.156,.18)*streak+vec3(.08,.055,.02)*pow(abs(env.z),9.)+edge*.078);
  shine=1.25;
 }
 else if(id==42){
  vec2 shore=P.xz-vec2(86.,-91.6);
  float rad=length(shore);
  vec2 q=P.xz*vec2(.456,.51);
  float grain=random(q+vec2(clock*.038,-clock*.01));
  float ripple=sin(rad*6.2-clock*1.731+3.7*grain)+.47*sin(4.2*rad+5.21*grain-clock*1.49);
  float h=.157*(grain-.5)+.019*ripple+.057*(random(q*2.6+clock*.029)-.5);
  n=bump(n,h);
  vec3 R=reflect(-v,n);
  float fr=pow(1.-clamp(dot(n,v),0.,1.),3.);
  vec3 texel=texture(tx,vec3(P.xz*.265+h*.068,3.)).rgb;
  base=vec3(.024,.216,.237)*(.46+.75*grain);
  shine=.755;
  emit=vec3(.016,.247,.278)*(.63+.51*texel)*(.31+fr)*(.61+grain);
  tag=clamp(.348+.66*h,.09,.669);
 }
 else if(id==14||id==28){
  vec2 p=P.xz*.047;
  float g=random(p*vec2(.72,1.29)+clock*.015)+random(p*vec2(1.41,3.1)-clock*.021)*.35;
  float spark=random(p*vec2(7.74,13.12)+clock*.057);
  g+=.102*(spark-.5);
  if(id==14){
   // Finer waves run obliquely to the long swell. Filter their slopes over the
   // individual pixel footprint, so the distant harbour has no stair-step pattern.
   vec2 q=P.xz;
   float r=random(q*.037+clock*.026);
   vec2 uvw=mat2(.793,.609,-.609,.793)*q;
   float h=random(uvw*vec2(.112,.217)+vec2(clock*.033,-clock*.089));
   float ry=random(uvw.yx*vec2(.226,.136)+vec2(-clock*.083,clock*.021));
   float fade=smoothstep(.18,1.17,length(fwidth(q)));
   vec2 dn=vec2(h-.487,ry-.472);
   n=normalize(n+vec3(dn.x,.0,dn.y)*(.746-.54*fade));
   float swellBand=.53*sin(uvw.x*2.98+r*4.42-clock*1.91)+.34*cos(uvw.y*4.193+2.781*h+clock*1.79);
   g=mix(.682,g,.54)+.149*(h+ry-1.)+.051*swellBand*(1.-fade);
  }else n=bump(n,g*.141+.042*random(p*vec2(2.13,10.8)+clock*vec2(.019,-.061)));
  vec3 refl=reflect(-v,n);
  float fres=pow(1.-clamp(dot(n,v),0.,1.),3.);
  vec3 surf=mix(vec3(.011,.122,.16),vec3(.135,.469,.52),.49*g+.18*random(p*.15));
  base=surf*.84;
  emit=mix(haze,zenith,clamp(refl.y,0.,1.))*mix(.071,.48,fres);
  emit+=pow(max(0.,dot(refl,sun)),200.)*key*1.4;
  if(id==14){
   tag=clamp(.32+(g-.64)*.72,.05,.66);
   float foam=smoothstep(.88,1.12,g)*.16;
   emit+=foam*(1.-.7*night);
  }
 }else if(id==27&&uv.x>41.5){
  float shineSilk=smoothstep(.482,.968,sin(uv.y*628.3185));
  emit=base*(.299+.211*shineSilk+.18*night);shine=.098;
 }else if(id==27&&uv.x>39.9){
  float q=abs(2.*(uv.x-40.)-1.);
  float facing=smoothstep(-.44,.77,v.x);
  float sheen=pow(1.-max(dot(v,n),.0),2.15);
  float hot=(base.r+base.g*.79+base.b*.839)/2.32;
  vec3 lining=mix(vec3(.906,.093,.126),vec3(1.,.733,.21),smoothstep(.12,.74,hot));
  base=mix(lining*(.37+hot*1.23),base,facing);
  float silk=smoothstep(.3,.89,sin(uv.y*35.911+sin(q*11.51)));
  float trim=smoothstep(.84,.894,q);
  base=mix(base,vec3(.938,.596,.147),clamp(trim+.17*silk*q*q,0.,1.));
  float ridge=.5+sin(dot(n,vec3(.38,.91,.77))*8.+P.y*4.411)*.62;
  base*=.81+.198*ridge+.132*random(P.zy*6.);
  shine=.134+sheen*.286;
  emit=base*(.34+.81*night+.221*sheen+.151*ridge+trim*.319);
 }else if(id==15||id==27){base*=.84+.25*random(uv*1.6);}
 else if(id==37||id==43){
  vec2 q=P.xz*2.17+(P.y-(id==43?bellRise:0.))*vec2(.51,.76);
  float stain=random(q)+.37*random(q*3.77);
  float verd=smoothstep(.61,1.127,stain);
  base=mix(base,vec3(.076,.315,.258),.57*verd);
  base*=.856+.223*random(q*17.);
  relief=.0123*random(q*13.42);
  vec3 r=reflect(-v,n);
  float fr=pow(1.-max(0.,dot(n,v)),3.);
  emit=base*(.055+.113*max(0.,r.y))*ambient+fr*mix(haze,zenith,clamp(r.y,0.,1.))*.181;
  shine=1.09-.477*verd;
  if(id==43){
   float streak=random(P.xz*18.633+q*.222);
   float flake=random(q*12.132);
   relief+=.029*streak*(.26+verd);
   base=mix(base,vec3(.098,.424,.316),.26*smoothstep(.916,1.312,streak+.443*flake));
   float stripe=smoothstep(.63,.93,sin(atan(r.x,r.z)*3.+r.y*2.));
   emit=base*(.14+.119*r.y+stripe*.19)+fr*vec3(.42,.627,.491)*.391;
   emit+=vec3(.212,.536,.593)*max(0.,-r.y)*(.1+.16*flake)+stripe*pow(abs(r.y),7.)*.261;
  }
 }
 else if(id==38||id==39){
  vec2 q=vec2(uv.x*14.,P.y*2.49+clock*5.54);
  float f=random(q)+.47*random(q*1.7+vec2(.13,-1.7*clock));
  float s=smoothstep(.84,1.157,f);
  n=bump(n,f*.119);
  float fr=pow(1.-max(0.,dot(n,v)),2.);
  vec3 r=reflect(-v,n);
  base=mix(vec3(.127,.443,.543),vec3(.73,.973,.895),id==39?.862:clamp(s*.86+.177+.296*fr,0.,1.));
  emit=mix(haze,zenith,clamp(.48*r.y+.59,0.,1.))*(.318+.393*fr)+base*.069;
  shine=.859+s;
 }
 else if(id==36){base*=.92+.12*random(uv*27.);emit=base*(.31+1.117*night);shine=.149;}
 else if(id==34){base*=.95+.129*random(uv);emit=base*ambient*.819;}
 else if(id==40){
  vec3 p=P;
  // Follow the branch as the crown sways. A sample from each face of a
  // cube avoids radial streaks on spires and clipped undersides.
  p.x-=.049*sin(P.z*2.+P.x+clock*2.)+.024*sin(clock*1.3+P.y*3.067-P.x);
  vec3 an=abs(N);an*=an;an/=max(.01,an.x+an.y+an.z);
  vec3 R=p*.498;
  vec4 a=texture(tx,vec3(R.zy,13.));
  vec4 b=texture(tx,vec3(R.xz,13.));
  vec4 c=texture(tx,vec3(R.xy,13.));
  vec4 leaf=a*an.x+b*an.y+c*an.z;
  vec3 variation=vec3(0.,a.g-.5,a.r-.5)*an.x+vec3(b.r-.5,0.,b.g-.5)*an.y+vec3(c.r-.5,c.g-.5,0.)*an.z;
  float f=random(p.xz*.157+p.y*vec2(.091,-.29));
  float crown=clamp(.57+.46*N.y,0.,1.);
  float interior=mix(.71,1.,smoothstep(.15,.715,leaf.a));
  n=normalize(n*.526+variation*1.91+vec3(.04,.219,.08));
  base=mix(base*vec3(.486,.681,.714),base*vec3(1.51,1.42,1.09),smoothstep(.211,.898,leaf.b));
  base*=interior*(.669+.219*crown+.46*f);
  emit=base*key*((.125+.308*crown)*pow(max(0.,-dot(v,sun)),2.)+.042);
  shine=.073*leaf.b;
 }else if(id==16){
  vec2 q=vec2(dot(P.xz,vec2(.249,.293))+.418*P.y,dot(P.xz,vec2(.332,-.253))-.278*P.y);
  float v1=random(q),v2=random(q*3.03),v3=random(q*13.744);
  vec3 variation=vec3(.621*(v1-.42),v2*.19+.361,.624*(v3-.55));
  n=normalize(n+variation);
  base*=.648+.37*v1+.222*v2+.242*v3;
  float transmission=pow(max(0.,-dot(v,sun)),3.)*(.067+v2*.241);
  emit+=base*key*(transmission+.044);shine=.046;
 }
 else if(id==19){vec3 pat=texture(tx,vec3(uv,9.)).rgb;base*=pat;emit=base*(.78-.35*night);shine=.44;}
 else if(id==20){base*=texture(tx,vec3(uv,11.)).rgb;}
 else if(id==21){base*=texture(tx,vec3(uv,12.)).rgb;shine=.17;}
 if(wetness>.001&&dist<136.&&(id<=10||id==25||id==14||id==23)){
  float rain=texture(ceilings,vec3(P.xz/832.+.5,(85.-P.y-.195)/360.+.5));
  float cover=rain*wetness*(1.-smoothstep(88.,136.,dist));
  if(id!=14){
   base*=1.-cover*(.118+.127*max(n.y,0.));
   shine+=.294*cover;
  }
  if(n.y>.69&&cover>.075){
   float patches=random(P.xz*.167)+.22*random(P.xz*.529);
   float puddle=smoothstep(.477,.717,patches)*cover*smoothstep(.83,1.,n.y);
   if(id==14)puddle=shower;
   vec2 point=P.xz*1.73;
   vec2 cell=floor(point);
   float off=textureLod(tx,vec3((cell+.5)/512.,0.),0.).g;
   float t=fract(clock*1.32+off*6.431);
   vec2 v2=fract(point)-.5-.42*(fract(off*vec2(6.1,3.3))-.5);
   float ring=length(v2)-.31*t;
   float crest=(1.-smoothstep(.003,.033,abs(ring)))*(1.-t)*smoothstep(.0,.12,t)*(1.-smoothstep(5.,23.,dist))*shower;
   emit+=puddle*crest*.196*haze;
   if(puddle>.024&&id!=14&&dist<62.){
    float sm=smoothstep(.01,1.,puddle);
    shine+=sm*.54;
    relief*=1.-sm*.84;
    emit+=haze*(.035+.158*pow(1.-clamp(dot(v,n),0.,1.),2.))*sm;
    tag=.735+.122*sm+.018*crest;
   }
  }
 }
 if(dist<48.&&relief!=0.)n=bump(n,relief*(1.-smoothstep(12.,48.,dist)));
 float a=shade(normalize(dot(N,v)<0.?-N:N),dist);
 float cost=max(0.,dot(n,sun));
 vec3 light=ambient*(.82+.21*n.y)*ao+vec3(.069,.036,.009)*(1.-night)*(1.-n.y);
 light+=a*key*(cost*.71+.06)*(.8+.2*ao);
 float reservoir=0.;
 if(P.x>65.4&&P.x<106.6&&P.z< -67.3&&P.z> -110.81&&P.y>1.28&&P.y<12.72){
  reservoir=smoothstep(67.38,70.,-P.z);
  vec3 aqua=vec3(.125,.479,.522);
  float waterline=smoothstep(1.72,2.94,P.y);
  float depth=max(0.,P.y-1.84);
  vec2 q=P.xz+P.y*vec2(.654,.422);
  float swirl=random(.319*q+vec2(.032,-.061)*clock);
  float radiance=.457*sin(q.x*4.724+swirl*13.21+clock*1.28)+.542*cos(q.y*3.259+swirl*16.51+clock*.862);
  float cut=pow(max(0.,1.-abs(radiance)),6.0);
  light=mix(light,vec3(.118,.158,.183)*(.82+.194*n.y)*ao+vec3(.018,.078,.11),reservoir);
  light+=aqua*(.146+.613*cut)*exp(-depth*.266)*(.861-.586*n.y)*reservoir;
  base*=.61+.39*waterline;
  vec2 hall=P.xz-vec2(86.,-91.6);
  float eyelet=1.-smoothstep(1.95,7.4,length(hall));
  light+=eyelet*vec3(.391,.544,.548)*max(0.,dot(n,normalize(vec3(-hall.x*.17,1.,-hall.y*.17))));
  if(resonance>0.&&resonance<12.){
   float d=length(hall);
   float u=d-resonance*7.21;
   float force=exp(-.173*resonance);
   float trail=exp(-.44*abs(u))+.75*exp(-abs(u+7.)*.6)+.5*exp(-abs(u+14.)*.34)+.36*exp(-abs(u+26.)*.19);
   float ripple=trail*force;
   float spark=pow(.5+.5*cos(4.*u+swirl*1.514),4.);
   light+=vec3(.211,.963,1.19)*(ripple*(.84+2.3*cut+spark)+force*.262);
   if(id==42)emit+=vec3(.35,1.,1.3)*(.49+1.4*spark)*ripple;
   if(id==43)emit+=vec3(.933,.474,.193)*(force+ripple)*.62;
  }
  if(id==42)light+=aqua*(.511+.334*radiance)+vec3(.735,.412,.152)*cut*.33;
 }
 vec3 hv=normalize(sun+v);
 float spec=pow(max(.0,dot(n,hv)),33.);
 vec3 specular=shine*(key*a*spec*.73+(.05+.17*pow(1.-max(0.,dot(n,v)),3.))*ambient);
 if(dist<154.){
  ivec3 bin=ivec3(floor(P/6.))+ivec3(64,6,64);
  int j=bin.x+bin.z*128+bin.y*16384;
  ivec4 entry=ivec4(texelFetch(lampCells,lightTexel(clamp(j,0,458751)),0)*255.+.5);
  int off=2*(entry.x+entry.y*256+entry.z*65536);
  if(any(lessThan(bin,ivec3(0)))||any(greaterThanEqual(bin,ivec3(128,28,128))))entry.w=0;
  float fade=(1.-smoothstep(106.,154.,dist))*(.754+.583*night);
  for(int i=0;i<16;++i){
   if(i>=entry.w)break;
   vec4 a=readLight(off+2*i);vec3 ray=a.xyz-P;
   float d2=dot(ray,ray);
   if(d2>a.w*a.w)continue;
   vec4 data=readLight(off+2*i+1);
   float fall=1.-d2/(a.w*a.w);
   float att=fade*fall*fall/(.989+d2*.235);
   vec3 l=ray*inversesqrt(d2+.0001);
   vec3 energy=data.rgb*att*(1.+data.a*.046*sin(a.x*1.019+clock*7.7+a.z*.48));
   light+=energy*(.267+.765*max(0.,dot(n,l)));
   if(shine>0.)specular+=energy*shine*.387*pow(max(0.,dot(n,normalize(l+v))),18.);
  }
 }
 if(dist<48.){
  for(int i=0;i<12;++i){
   if(i>=nLights)break;vec3 lv=lights[i].xyz-P;
   float dd=dot(lv,lv),rad=lights[i].w;
   float intensity=max(0.,1.-dd/(rad*rad));
   if(intensity>0.){
    vec3 l=lv*inversesqrt(dd+.0001);
    float att=intensity*intensity/(1.+dd*.32);
    light+=lightRGB[i]*att*(.27+.8*max(0.,dot(n,l)));
    specular+=lightRGB[i]*shine*att*.36*pow(max(0.,dot(n,normalize(l+v))),18.);
   }
  }
  if(lamp>.01)light+=shadeGlass*lamp*max(0.,dot(n,v))/(1.+dist*dist*.12);
 }
 if(eye.y< -1.){
  // Model the oculus as a cool cylindrical shaft. Its apparent intensity depends on
  // how far this view ray travels through the aperture before touching solid stone.
  vec2 c=vec2(33.,-137.);
  vec2 offset=P.xz-c;
  float r=length(offset);
  vec3 cold=vec3(.38,.74,.96);
  float sw=asin(clamp(offset.y/max(.1,r),-1.,1.));
  float glass=1.-.65*smoothstep(.88,1.,cos(20.*sw))*smoothstep(2.,4.,r);
  float pool=1.-smoothstep(6.,14.,r);
  float d=clamp(dot(c-eye.xz,-v.xz)/max(.01,dot(v.xz,v.xz)),0.,dist);
  vec3 closest=eye-v*d;
  float core=length(closest.xz-c);
  float shaft=(1.-smoothstep(2.,8.4,core))*smoothstep(0.,12.,dist)*smoothstep(0.,10.,d);
  float direction=max(0.,dot(n,normalize(vec3(-offset.x,5.-P.y,-offset.y))));
  vec3 up=normalize(vec3(.36,.83,.49));
  light+=cold*(.082+direction*.21+glass*pool*(.14+max(0.,dot(n,up))*.87));
  float ring=1.-smoothstep(2.,6.,abs(r-34.));
  float tongue=.39+.141*cos(10.*sw)+.021*sin(clock*8.+P.y);
  light+=vec3(1.34,.55,.147)*ring*tongue*(1.-smoothstep(0.,10.,abs(P.y+20.)));
  emit+=cold*shaft*.12;
 }
 // Reproject the sixteen panes into the sanctuary. The lead tracery
 // interrupts each beam. Cut-glass pendants split the light into bands.
 vec2 sanctum=P.xz-vec2(186.,16.5);
 if(dot(sanctum,sanctum)<70.3 && P.y>52.1 && P.y<64.7 && night<.97){
  vec2 ray=normalize(sun.xz);
  float d=dot(sanctum,ray),t=sqrt(max(0.,d*d+75.34-dot(sanctum,sanctum)))-d;
  vec2 hit=sanctum+ray*t;
  float angle=atan(hit.x,hit.y)/.39269908;
  float a=(fract(angle+.5)-.5)*3.396;
  float b=t*sun.y/length(sun.xz)+P.y-60.32;
  bool rose=abs(mod(floor(angle+.5),4.))<.45;
  vec2 aperture=vec2(a,b);
  float r=length(aperture);
  float gap=rose?1.466-r:min(.481-abs(abs(a)-.652),1.78-abs(b)-abs(abs(a)-.652)*1.15);
  float radius=rose?r*2.1:abs(a)*1.8+b*.66;
  float panel=rose?sin(atan(b,a)*6.):sin(a*9.+b*3.2)*sin(a*9.-b*3.2);
  float iron=.19+.81*smoothstep(.02,.32,abs(panel))*smoothstep(.03,.153,abs(sin(7.*radius)));
  float f=radius*5.+panel*2.+angle*1.72;
  vec3 pane=.55+.48*cos(f+vec3(-1.,1.38,2.99));
  float rim=smoothstep(-.154,.154,gap);
  float vis=pow(max(0.,1.-night),1.35)*(1.-.73*shower)*(.34+.66*max(dot(n,sun),0.));
  light+=pane*pane*rim*(.52+1.58*iron)*vis;
  vec2 rev=vec2(-ray.y,ray.x);
  float ca=dot(rev,sanctum)+.299*sin(1.38*d+P.y*.12);
  float fan=fract(ca/4.761+.538)-.5;
  float beam=(1.-smoothstep(.015,.089,abs(fan)))*(1.-smoothstep(2.8,5.8,abs(d)))*(1.-smoothstep(52.36,53.41,P.y));
  light+=beam*(.61+.52*cos(36.*fan+vec3(-1.87,.38,2.13)))*vis*1.18;
 }
 if(P.y>72.9&&P.y<90.91&&abs(P.x-210.)<30.23&&abs(P.z-92.)<16.1){
  vec3 hall=P-vec3(210.,80.79,92.);
  float gate=(1.-smoothstep(15.24,16.1,abs(hall.z)))*smoothstep(72.95,74.72,P.y);
  float through=1.-smoothstep(69.,93.,P.y);
  float ridge=exp(-.106*max(0.,abs(hall.z)-1.6));
  float day=1.-.82*night;
  float falloff=day*(.98-.5*shower);
  vec3 glass=vec3(.51,.76,1.);
  vec3 bounce=glass*ridge*(.16+.062*max(n.y,0.))+.106*vec3(.89,.573,.39);
  vec2 Q=vec2(hall.y+.192*(29.-abs(hall.x)),hall.z-.15*(29.-abs(hall.x)));
  float w=length(Q);
  float theta=atan(Q.x,Q.y);
  float pane=(.15+.85*smoothstep(.0,.384,abs(sin(theta*8.))))*smoothstep(.18,.45,w)*(1.-smoothstep(4.74,5.42,w));
  vec3 lightPane=mix(vec3(1.,.591,.224),vec3(.19,.72,.812),smoothstep(-.321,.359,sin(theta*12.-w)));
  float slats=smoothstep(.11,.239,abs(sin(.404*hall.x+1.712-.169*hall.y)));
  float raking=smoothstep(3.,14.83,abs(hall.z))*slats*max(.032,n.y);
  light+=gate*(bounce*day*.887+(vec3(.954,.642,.344)*raking*.62+lightPane*exp(-.071*(29.-abs(hall.x)))*pane*1.101)*falloff);
  if(id==52){
   float rim=pow(max(0.,1.-dot(n,v)),2.);
   light+=gate*(vec3(.191,.161,.122)*(.686+.31*n.y)+vec3(.099,.177,.191)*ridge)*(.52+.48*day);
   light+=.314*rim*glass*(.42+.58*falloff);
   specular+=.147*rim*lightPane*step(.13,pane);
  }
 }
 if(id==30||id==32||id==33||id==46||id==45||id==48||id==49){
  // Preserve the scale of small features. Large-radius ambient occlusion gives a
  // false beard to a face, so the post pass uses a separate mask for the cast.
  tag=.941;
  float front=clamp(dot(n,v),0.,1.);
  float rim=pow(1.-front,2.);
  if(id==30||id==32||id==33||id==46){
   // Wrap red light further around curved tissue than blue. This approximation
   // needs only the normal, immediately after local lanterns have been accumulated.
   float softN=dot(n,sun);
   vec3 width=vec3(.38,.221,.149);
   vec3 wrapped=max(vec3(0.),(softN+width)/(1.+width));
   float diffuse=max(0.,softN);
   vec3 fill=vec3(.125,.104,.1)*(.97-.43*night);
   vec3 bounced=(ambient*vec3(.584,.521,.462)+fill)*(.629+.371*front);
   float wrapDown=clamp((1.-n.y)*.56,.0,1.);
   light+=key*a*vec3(.64,.59,.56)*(wrapped-diffuse);
   light*=vec3(.8,.82,.844);
   light+=bounced*(.39+.61*ao)*(.846-.123*wrapDown);
   float diffuseEdge=smoothstep(.06,.67,softN)*a;
   vec3 transmission=vec3(.139,.039,.021)*(.72+.31*a);
   light+=rim*(transmission*(1.-night)+ambient*.138);
   float film=.032+.101*pow(1.-front,3.2);
   float broad=pow(max(.0,dot(n,hv)),21.41),pin=pow(max(.0,dot(n,hv)),86.);
   specular=specular*.54+film*key*(.743*broad+.51*pin)*diffuseEdge;
   specular+=rim*ambient*.083+vec3(.024,.027,.031)*(.46+front*.54)*ao*(1.-night*.43);
   vec3 side=normalize(cross(vec3(.0001,1.,.001),v));
   vec3 studio=normalize(v*.31+side*.78+vec3(-.116,.816,.018));
   float form=clamp(dot(n,studio)*.612+.389,.03,1.);
   vec3 model=vec3(.65,.626,.628)+vec3(.54,.515,.484)*form;
   light*=model;
   light+=vec3(.111,.132,.149)*max(0.,dot(n,-side))*(.33+.67*ao)*(.93-.59*night);
   float portraitSpec=pow(max(0.,dot(n,normalize(studio+v))),25.);
   specular+=vec3(.059,.055,.052)*portraitSpec*ao*(.87-.44*night);
  }else if(id==48){
   // Local transverse tangent from the cylindrical strand parameterisation.
   vec3 dx=dFdx(P),dy=dFdy(P);
   vec3 T=dx*dFdy(uv.x)-dy*dFdx(uv.x);
   T*=inversesqrt(max(1.e-20,dot(T,T)));
   if(dot(T,vec3(.143,1.,.097))<0.)T=-T;
   float f=uv.x*87.+uv.y*7.1;
   float lift=.06*sin(f)+.042*sin(f*3.13);
   float s1=clamp(dot(normalize(T+n*(.122+lift)),hv),-1.,1.);
   float s2=clamp(dot(normalize(T-n*(.282+lift)),hv),-1.,1.);
   float s=pow(max(.0,1.-s1*s1),37.)*.146;
   float w=pow(max(.0,1.-s2*s2),15.)*.483;
   float sheen=.44*max(.0,dot(n,sun))+.37*rim+.07;
   specular=vec3(s)*(.138*ambient+.592*key*a)*sheen+base*w*key*a*sheen*.715+base*rim*ambient*.461;
   light+=vec3(.037,.031,.029)+.192*ambient;
  }else if(id==45){
   light+=vec3(.201,.194,.187)*(.931-.371*night);
   light*=vec3(.86,.879,.914);
  }else{
   specular+=base*rim*ambient*.191;
  }
 }
 vec3 rgb=base*light+emit+specular;
 if(id==30||id==32||id==33||id==46){
  float high=max(max(rgb.r,rgb.g),rgb.b);
  if(high>.634)rgb*=(.634+.302*(1.-exp(-2.921*(high-.634))))/high;
  rgb+=.025*base;
 }
 if(id==52){
  rgb*=.83;
  float hot=max(rgb.r,max(rgb.g,rgb.b));
  if(hot>.61)rgb*=(.61+.43*(1.-exp(-2.*(hot-.61))))/hot;
 }
 if(id==57||id==58){
  // Dermal markings retain the same coordinates as the animal moves.
  float sheen=pow(1.-clamp(dot(n,v),0.,1.),2.);
  float glint=pow(max(0.,dot(n,normalize(sun+v))),74.)*a;
  vec3 sky=mix(haze,zenith,clamp(reflect(-v,n).y,.0,1.));
  rgb=base*(light*.821+ambient*.41+vec3(.077,.115,.146)*(.96-.61*night))+specular+sky*(.082+sheen*.327)+glint*key*.484;
  float waterline=.12*sin(.64*P.x+clock*2.175)+.107*cos(.44*P.z-clock*1.359);
  float depth=waterline-P.y;
  if(depth>-.52){
   vec2 q=P.xz*.15;
   float foam=random(q*1.23+clock*.144)+.416*random(q*3.13-clock*.098);
   float rim=(1.-smoothstep(.069,.404,abs(depth)))*smoothstep(.439,.94,foam);
   rgb=mix(rgb,vec3(.616,.798,.822)*(.871-.648*night),rim);
   if(P.y<.309)tag=clamp(max(0.,-P.y)*.02381,.0039,.274);
  }
 }
 if(id==62){
  float thread=.037*sin(uv.x*611.)+.017*sin(uv.y*515.);
  rgb=base*(.883+thread+.106*abs(dot(n,sun))+.064*random(P.xz*.693))*(.991-.317*night)+.091*key;
 }
 if(id==59)rgb=base*(.573+.354*max(n.y,.0))*(.921-.673*night)+ambient*.219;
 if(id==14){
  float f=pow(1.-clamp(dot(n,v),0.,1.),3.);
  vec3 refl=reflect(-v,n);
  vec3 reflections=mix(haze,zenith,smoothstep(.0,.83,refl.y));
  float sunPath=pow(max(.0,dot(refl,sun)),514.);
  rgb=mix(rgb,reflections,.049+.243*f)+sunPath*key*.68;
  rgb+=vec3(.007,.053,.068)*(.61+.3*n.y)*(1.-night*.89);
  if(wetGlass==1){
   // The alpha channel encodes optical depth in the swimming geometry only.
   ivec2 size=textureSize(saltPass,0);
   vec2 lens=(n.xz*.81+vec2(sin(P.z*3.2-clock*3.),cos(P.x*4.13+clock))*.084);
   vec2 ix=gl_FragCoord.xy+lens*min(13.,float(size.y)*.011);
   vec4 under=texelFetch(saltPass,clamp(ivec2(ix),ivec2(0),size-1),0);
   if(under.a>.001&&under.a<.28){
    float depth=under.a*42.;
    float weight=exp(-.462*depth)*(.874-.761*f);
    vec3 filtered=mix(under.rgb,under.rgb*vec3(.172,.774,.799)+vec3(.018,.146,.18),min(1.,depth*.72));
    rgb=mix(rgb,filtered,weight);
   }
  }
 }
 if(glassClock>0.&&glassClock<64.&&P.x>179.86&&P.x<240.14&&P.z>76.16&&P.z<107.84&&P.y>51.9&&P.y<91.){
  float t=glassClock;
  float height=75.-P.y;
  float f=smoothstep(.0,4.41,t-.035*abs(P.y-79.))*(1.-smoothstep(54.,64.,t));
  vec2 h=vec2(P.x-210.,P.z-92.);
  float edge=(1.-smoothstep(13.92,15.8,abs(h.y)))*(1.-smoothstep(27.53,30.,abs(h.x)));
  float x=h.x+.286*height,y=h.y+.437*height;
  float l=sin(x*.637+sin(y*.5+t*.537)*2.74+t*.61);
  float m=cos(y*.938+cos(x*.713-t*.471)*1.983-t*.461);
  float fine=sin(x*2.593-t*.639+y*.851)*.168+cos(y*2.619-.513*t)*.128;
  float caustic=pow(max(0.,1.-abs(.467*l-.489*m+fine)),11.);
  float bounce=pow(max(0.,1.-abs(.489*l+.517*m+fine)),8.);
  float b=.147+.68*caustic+.178*bounce;
  float cy=smoothstep(-.89,.34,n.y);
  vec3 deep=base*vec3(.079,.278,.479)*(.462+.267*cy)+light*vec3(.019,.068,.126);
  vec3 wash=mix(vec3(.092,.839,1.),vec3(.218,.561,.944),.4+.389*sin(t*.418+h.x*.149+height*.332));
  vec3 pool=deep+wash*b*(.174+.783*cy)*(.248+.838*base)+specular*.386+emit*.494;
  if(id==52)pool+=vec3(.137,.441,.402)*(.65+.35*cy)+.169*wash*(.56+.434*sin(t*2.83+x));
  if(id==51||id==54)pool+=.561*base;
  rgb=mix(rgb,pool,f*edge);
  if(id==53){
   float tilt=pow(1.-abs(dot(n,v)),2.);
   vec3 m=base*vec3(1.,1.09,1.211);
   rgb=m*(.76+.629*tilt+.2*sin(P.y*3.426+t))+.121*wash;
   if(base.r<.19&&base.b<.49)rgb*=.247;
  }
  rgb=mix(rgb,vec3(.044,.169,.276),f*(1.-exp(-.01667*max(0.,dist-2.))));
 }
 float density=.65+.48*smoothstep(25.,310.,dist);
 float air=1.-exp(-fog*max(0.,dist-3.)*density*(1.-premium*.146));
 vec3 mist=mix(haze,zenith,.20+.26*max(0.,-v.y))+key*pow(max(0.,-dot(v,sun)),6.)*.135;
 rgb=mix(rgb,mist,air);
 if(reservoir>0.){
  float air=1.-exp(-.0147*max(dist-1.67,0.));
  vec3 underSea=vec3(.032,.107,.145);
  rgb=mix(rgb,mix(base*light+emit+specular,underSea,air),reservoir);
 }
 if(premium>.5){
  // Compress sunlit plaster and lamp cores at source, before the first
  // 8-bit surface. Leave midtones alone and preserve the colour of the light.
  float peak=max(max(rgb.r,rgb.g),rgb.b);
  if(peak>.664){
   bool source=(id==12||id==24||id==35||id==11||id==19||id==22||id==36||id==51||id==54);
   vec3 thermal=1.-exp(-max(rgb,vec3(.0))*1.481);
   vec3 heated=min(vec3(1.),thermal*(1.+smoothstep(1.47,3.,peak)*.27)+.104*rgb);
   float shoulder=.664+.332*(1.-exp(-3.012*(peak-.664)));
   rgb*=shoulder/peak;
   rgb=mix(rgb,vec3(shoulder),.154*smoothstep(1.1,2.88,peak));
   if(source)rgb=mix(rgb,heated,.848);
   else if(id==13||id==50||id==31)rgb=mix(rgb,min(vec3(1.),thermal+.13*rgb),.365);
  }
 }
 colour=vec4(rgb,tag);
}`;
const gradeFrag=commonGL+`
in vec2 uv;out vec4 colour;
uniform sampler2D rgb,depth;uniform float premium;uniform vec2 pixel;uniform float zoom,amount,tilt,clock,scope;
uniform sampler2D scatter,bloom;
uniform float cinemaIndex;
vec3 liftAir(float z){
 vec2 size=vec2(textureSize(scatter,0));
 vec2 f=uv*size-.5;
 vec2 lower=floor(f);
 vec2 position=f-lower;
 float target=(log2(z)+4.)*.0625;
 vec3 light=vec3(0.);float sum=0.;
 for(int j=0;j<2;j++)for(int i=0;i<2;i++){
  vec2 c=vec2(i,j);
  vec4 b=texture(scatter,(lower+c+.5)/size);
  vec2 d=1.-abs(position-c);
  float w=1.+abs(target-b.a)*143.;
  float alpha=(.035+d.x*d.y)/(w*w);
  light+=b.rgb*b.rgb*alpha;sum+=alpha;
 }
 return light*(1./(2.73*max(.021,sum)));
}
float Z(vec2 p){return .075/(1.00003261-texture(depth,p).r);}
float luminance(vec3 c){return dot(c,vec3(.25,.61,.14));}
float rng(vec2 x){return fract(52.982*fract(dot(x,vec2(.06711056,.00583715))));}
// Project a reflected view-space ray, then interpolate reciprocal depth between its endpoints.
// Only pixels tagged as wet stone or seawater enter this loop. Misses keep the environmental light.
vec3 reflectBay(vec3 surface,float z,float tag,float grain){
 vec2 plane=vec2(pixel.y/pixel.x,1.)/zoom;
 vec3 v=vec3((uv-.5)*2.*plane,1.);
 bool puddle=tag>.709;
 float mask=puddle?clamp((tag-.729)*7.4,.07,1.):1.;
 if(puddle)tag=.33+sin(uv.x*162.36+uv.y*217.47+tag*45.)*.053;
 float swell=(puddle?.107:1.)*sin(uv.y*211.+clock*1.8+tag*3.2)*.016;
 vec3 norm=normalize(vec3((tag-.33)*.22+swell,cos(tilt),sin(tilt)+(tag-.33)*.23+swell));
 vec3 dir=reflect(normalize(v),norm);
 vec3 origin=v*z,farPt=origin+dir*(dir.z<0.?min(176.,(.3-z)/dir.z):176.);
 vec2 end=.5+.5*farPt.xy/(farPt.z*plane);
 float range=min(1.,max(.065,.73/(length(uv-end)+.01)));
 float last=0.;float fres=pow(1.-clamp(-dot(normalize(v),norm),0.,1.),3.);
 for(int i=1;i<=21;i++){
  float u=(float(i)+.53*(grain-.49))/21.;
  u=u*(.28+.72*u)*range;
  vec2 s=mix(uv,end,u);
  if(s.x<.002||s.x>.998||s.y<.002||s.y>.998)break;
  float rz=1./mix(1./z,1./farPt.z,u),sz=Z(s);
  float dz=rz-sz;
  if(dz>=-.048&&dz<max(.43,.117*rz)&&texture(rgb,s).a>.92){
   float lo=last,hi=u;
   for(int j=0;j<3;j++){
    float f=(lo+hi)*.5;
    vec2 h=mix(uv,end,f);
    if(1./mix(1./z,1./farPt.z,f)>Z(h)&&texture(rgb,h).a>.9)hi=f;
    else lo=f;
   }
   vec2 p=mix(uv,end,hi);
   vec3 col=texture(rgb,p).rgb;
   float edge=min(min(s.x,1.-s.x),1.-s.y);
   float strength=(.076+.59*fres)*smoothstep(.0,.066,edge)*(1.-smoothstep(.41,1.,u));
   return mix(surface,col*vec3(.81,.914,.968),strength*mask);
  }
  last=u;
 }
 return surface;
}
void main(){
 vec4 sampled=texture(rgb,uv);vec3 c=sampled.rgb;
 vec3 a=texture(rgb,uv+vec2(-1.,-1.)*pixel).rgb,b=texture(rgb,uv+vec2(1.,-1.)*pixel).rgb;
 vec3 d=texture(rgb,uv+vec2(-1.,1.)*pixel).rgb,e=texture(rgb,uv+pixel).rgb;
 float la=luminance(a),lb=luminance(b),ld=luminance(d),le=luminance(e);
 float lmax=max(max(la,lb),max(ld,le)),lmin=min(min(la,lb),min(ld,le));
 if(lmax-lmin>.072){
  vec2 dir=vec2((ld+le)-(la+lb),(la+ld)-(lb+le));
  dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+.09),vec2(-3.),vec2(3.))*pixel;
  vec3 s=(texture(rgb,uv+dir*.19).rgb+texture(rgb,uv-dir*.19).rgb)*.5;
  c=mix(c,s,mix(.73,.375,premium));
 }
 float z=Z(uv),grain=rng(gl_FragCoord.xy);
 if(sampled.a<.884&&amount>.5&&z<352.)c=reflectBay(c,z,sampled.a,grain);
 if(z<125.&&amount>.05){
  int ns=6;float rad=clamp(zoom*.30/(pixel.y*z),3.,54.);
  float ao=0.;float theta=fract(grain+.45671*cinemaIndex)*6.283185;
  vec2 r=vec2(cos(theta),sin(theta));
  for(int i=0;i<6;++i){
   float rr=(.12+.17*float(i))*rad;
   float diff=rr*pixel.y*z*2./zoom;
   vec2 o=r*pixel*rr;
   float da=(z-Z(uv+o))/diff,db=(z-Z(uv-o))/diff;
   float k=clamp(da*inversesqrt(1.+da*da)+db*inversesqrt(1.+db*db)-.055,0.,1.);
   ao+=k*(1.-smoothstep(.5,1.6,min(abs(da),abs(db))*diff))*(1.-smoothstep(2.,5.,max(da,db)*diff));
   r=mat2(-.737,.676,-.676,-.737)*r;
  }
  float local=(sampled.a>.918&&sampled.a<.969)?.14:1.;
  c*=1.-clamp(ao*mix(.092,.101,premium),0.,.436)*amount*local*(1.-smoothstep(32.,125.,z));
 }
 if(premium>.5){
  vec3 shaft=liftAir(z);
  vec3 light=texture(bloom,uv).rgb;
  c+=shaft*(1.-c*.748)+light*vec3(.238,.22,.204)*(1.-c*.946);
  c+=.138*(light.r-light.b)*vec3(.221,.078,.024);
  c=mix(c,pow(max(c,vec3(0.)),vec3(.928,.942,.95)),.493);
 }
 float l=luminance(c);c=mix(vec3(l),c,mix(1.075,1.028,premium));
 c=(c-.42)*1.055+.425;
 c*=1.-.34*dot(uv-.5,uv-.5);
 c+=(grain-.5)*.009;
 if(scope>.0){
  vec2 local=(uv-.5)*vec2(pixel.y/pixel.x,1.);
  float radius=length(local),angle=atan(local.x,local.y);
  float f=abs(fract(angle*19.09859+.5)-.5);
  float h=abs(fract(angle*3.8197186+.5)-.5);
  float metal=.61+.286*cos(angle-1.1)+.123*sin(7.*angle);
  float line=1.-smoothstep(.0003,.00181,abs(radius-.491));
  float inner=1.-smoothstep(.0003,.00149,abs(radius-.462));
  float ticks=(1.-smoothstep(.017,.054,f))*smoothstep(h<.05?.439:.453,.462,radius)*(1.-smoothstep(.463,.467,radius));
  vec3 brass=vec3(.887,.656,.353)*metal;
  float distort=smoothstep(.28,.514,radius);
  c.r=mix(c.r,texture(rgb,uv+pixel*local*4.361).r,distort*.481);
  c.b=mix(c.b,texture(rgb,uv-pixel*local*4.316).b,distort*.579);
  c*=1.-.363*distort;
  vec3 field=vec3(.027,.019,.014)+brass*(.038+.157*exp(-178.*abs(radius-.477)));
  c=mix(c,field,smoothstep(.462,.491,radius));
  c=mix(c,brass,max(max(ticks,line),inner*.684));
  float edge=smoothstep(.487,.516,radius);
  c*=1.-.69*edge;
 }
 colour=vec4(c,mix(1.,sampled.a,premium));
}`;
