const PI=Math.PI, TAU=2*PI, DEG=PI/180, {sin,cos,sqrt,pow,abs,min,max,round,floor,ceil,hypot,atan2,exp}=Math;
const clamp=(a,l=0,h=1)=>a<l?l:a>h?h:a, mix=(a,b,f)=>a+(b-a)*f, fract=a=>a-floor(a), smooth=(a,b,t)=>{t=clamp((t-a)/(b-a));return t*t*(3-2*t)}, angular=x=>atan2(sin(x),cos(x));
let seed=82713;
function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const roll=(a,b)=>a+(b-a)*rng(), ri=(a,b)=>floor(roll(a,b+1)), pick=a=>a[floor(rng()*a.length)], odds=a=>rng()<a;
function fixed(s,f){let old=seed;seed=s>>>0;let ans=f();seed=old;return ans}
function hash(x,y){let n=Math.imul(x,176939)+Math.imul(y,982451653)|0;n=Math.imul(n^n>>>16,0x7feb352d);n=Math.imul(n^n>>>15,0x846ca68b);return ((n^n>>>16)>>>0)/4294967296}
function noise(x,z){let i=floor(x),j=floor(z),s=smooth(0,1,x-i),t=smooth(0,1,z-j);return mix(mix(hash(i,j),hash(i+1,j),s),mix(hash(i,j+1),hash(i+1,j+1),s),t)}
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],plus=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],times=(a,t)=>[a[0]*t,a[1]*t,a[2]*t],unit=a=>times(a,1/(sqrt(dot(a,a))||1)), up=[0,1,0];
const dd=(x,z,a,b)=>(x-a)**2+(z-b)**2;
function tint(rgb,m){return (clamp(round((rgb>>16)*m),0,255)<<16)|(clamp(round(((rgb>>8)&255)*m),0,255)<<8)|clamp(round((rgb&255)*m),0,255)}
function blend(c,d,t){return round(mix(c>>16,d>>16,t))<<16|round(mix(c>>8&255,d>>8&255,t))<<8|round(mix(c&255,d&255,t))}
function mul(a,b){
 let c=new Float32Array(16);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)c[4*i+j]=a[j]*b[4*i]+a[j+4]*b[4*i+1]+a[j+8]*b[4*i+2]+a[j+12]*b[4*i+3];return c
}
function viewMatrix(eye,r,v,d){return [r[0],v[0],-d[0],0,r[1],v[1],-d[1],0,r[2],v[2],-d[2],0,-dot(r,eye),-dot(v,eye),dot(d,eye),1]}
function persp(eye,yaw,pitch,fov,aspect){
 const near=.075,far=2300, q=1/Math.tan(fov*.5),d=[sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch)],r=[cos(yaw),0,sin(yaw)],v=cross(r,d);
 return {eye,r,v,d,zoom:q,aspect,matrix:mul([q/aspect,0,0,0,0,q,0,0,0,0,(far+near)/(near-far),-1,0,0,(2*near*far)/(near-far),0],viewMatrix(eye,r,v,d))}
}
function sunlight(c,dir,w,depth){const d=times(dir,-1),r=unit(cross(d,up)),v=cross(r,d);return mul([1/w,0,0,0,0,1/w,0,0,0,0,-1/depth,0,0,0,0,1],viewMatrix(c,r,v,d))}
function projected(p,c){const a=sub(p,c.eye),z=dot(a,c.d);if(z<=.08)return null;return [innerWidth*.5+innerHeight*.5*c.zoom*dot(a,c.r)/z,innerHeight*.5*(1-c.zoom*dot(a,c.v)/z),z]}
const $=s=>document.querySelector(s), canvas=$('#world'), ui=$('#ui'), qa=/^#(ui;|bench$|(?:city|hall|home|street|sky|gate|keep|pit|sept)(;|$)|-?[0-9.]+,)/.test(location.hash)?location.hash.slice(1):'';
function loading(p,s){$('#rail div').style.width=p+'%';$('#load p').textContent=s}
const pauseFrame=()=>new Promise(r=>setTimeout(r,8));
const cam={x:-3,y:3,z:153,yaw:0,pitch:0,fov:67},player={x:0,y:0,z:0,yaw:0,pitch:0,vy:0,flight:false,last:null,ground:true,speed:0,walk:0};
let mode='start',time=0,day=0,quality=1,lantern=false,showHud=true,focused=null,frameNo=0,tNow=0;
const sunpresets=[
 {name:'Late afternoon',dir:unit([-.69,.70,.39]),key:[1.04,.90,.72],sky:[.47,.535,.62],haze:[.925,.843,.725],zenith:[.19,.415,.60],fog:.0028,dark:0},
 {name:'Dusk',dir:unit([-.89,.32,-.29]),key:[1.23,.68,.34],sky:[.44,.411,.51],haze:[.97,.635,.406],zenith:[.175,.24,.418],fog:.0039,dark:.45},
 {name:'Night',dir:unit([.23,.88,.48]),key:[.31,.39,.51],sky:[.234,.289,.412],haze:[.179,.24,.33],zenith:[.025,.05,.107],fog:.0039,dark:1},
 {name:'Morning',dir:unit([.72,.63,-.64]),key:[1.04,.935,.77],sky:[.52,.565,.645],haze:[.838,.886,.868],zenith:[.183,.49,.72],fog:.0036,dark:0}
];
