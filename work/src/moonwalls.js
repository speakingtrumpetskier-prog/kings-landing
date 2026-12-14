// The sweet-pea tendrils occupy the unused space above the two drains.
// Each flower has a pollination point in the clear air in front of its style.
const nightFlowers=[
 [216.122,2.961,-1,'Sea lavender',0x81224a,0xff86b8],
 [209.956,1.375, 1,'Honey sun',0x9c3821,0xffbe37],
 [204.683,3.221, 1,'Lady in white',0x2c587f,0xe5fbff],
 [201.297,1.978,-1,'Myrish star',0x2a3079,0xb395ff]
].map(([x,h,s,name,low,high],i)=>{
 const y=arborTop+h,z=70.384+1.764*s,a=atan2(.554,-s),k=.857+.157*(i%2);
 return {x,y,z,s,a,k,name,low,high,centre:[x,y,z],heart:[x+.265*k,y+.107*k,z-.513*s*k],scent:[x+.477*k,y+.189*k,z-.906*s*k]}
});
function jardinLeaf(col,n){
 patchGrid(8,12,(u,v)=>{
  let a=u*2-1,b=sin(v*PI),x=a*(.218+.047*n)*b**.673*(.9+.115*sin(21*v));
  let y=.284*v+.095*b-.212*v*v*v;
  let z=.738*v;
  let r=abs(a);
  return [[x,y+.12*b*r*r+.057*sin(v*6.8)*a,z-.08*b*abs(a)],blend(col,0x88a73b,.43*(1-r)+.097*sin(18*v+r*6.38)),0]
 });
 for(let j=0;j<10;j++){
  let p=u=>[0,.284*u+.095*sin(u*PI)-.212*u*u*u,.738*u];
  rod(p(j/10),p((j+1)/10),.011-.0008*j,0x96ac41,5,.009-.0007*j)
 }
}
function plantingPots(){
 // Woody stems are baked. Leaves, flower heads and wings are animated separately.
 for(let [i,b] of nightFlowers.entries()){
  const {x,y,z,s}=b;
  tile(x,z);
  let foot=[x-.289,arborTop+.366,70.384+2.536*s];
  at(...foot,0,()=>{
   lathe(0,0,0,[[0,.163],[.052,.209],[.079,.159],[.249,.22],[.275,.214],[.288,.269],[.317,.251]],14,0x295361,FLAGS);
   drum(0,.286,0,.247,.024,16,arborBrass,GILT);
   drum(0,.316,0,.219,.019,16,0x483431,EARTH)
  });
  let stalk=t=>[mix(foot[0],x,t)+.22*sin(4*PI*t)*(1-t)-.21*sin(t*PI),mix(foot[1]+.29,y,t)+.163*sin(t*PI),mix(foot[2],z,t**3)+s*.123*sin(t*PI)];
  for(let j=0;j<34;j++){
   let u=j/34,p=stalk(u),q=stalk((j+1)/34);
   let twist=(b,t)=>plus(b,[.064*sin(t*29),.01,.064*cos(t*29)]);
   rod(p,q,.031-.012*u,0x35532a,6,.03-.012*u);
   rod(twist(p,u),twist(q,(j+1)/34),.008,0x83a143,4,.0081);
   if(j%4===2&&j<29){
    let yaw=-s*PI*.5+(j%8===6?PI-.421:.314);
    at(...p,yaw,()=>jardinLeaf(j%3?0x285b3b:0x417035,j%3),j<18?1.19:.84)
   }
  }
  let p=stalk(.58);
  for(let n=0;n<21;n++){
   let a=n*.5,r=.191*(1-n*.034);
   let q=[x-.534+r*cos(a),y-.157+r*sin(a),z+.347*s];
   rod(p,q,.012,0x679435,5,.012);
   p=q
  }
  for(let j=0;j<5;j++){
   let p=plus(b.centre,[-.115,.026,.14*s]);
   rod(p,[x-.196+.127*cos(1.24*j),y+.16*sin(1.24*j),z+s*.121],.048,0x4c733f,6,.009)
  }
 }
}
function silkPetal(b,outer,fine){
 let {low,high}=b;
 let base=outer?0xfa7719:0xffbe32;
 let skin=(u,v)=>{
  let a=u*2-1,e=sin(v*PI),curl=sin(u*PI);
  let side=pow(max(.00001,e),.44),w=(outer?.261:.176)*(.56+.7*v)*side;
  let x=a*w*(1+.035*sin(v*20.63+u));
  let lip=.036*cos(a*PI*4.927)*v*v*v;
  let y=.116*a*a*e+.159*e-.136*v*v+.008*cos(a*PI*5.213)*e+lip;
  let z=(outer?.783:.587)*v+.045*curl*Math.sin(v*PI)-.061*a*a*e+.094*v*v*(1-abs(a));
  return [x,y,z]
 };
 const w=fine?16:6,h=fine?14:7;
 patchGrid(w,h,(u,v)=>{
  let p=skin(u,v),a=abs(u*2-1);
  let c=blend(low,high,smooth(.101,.882,v));
  if(a>.895||v>.899)c=blend(c,0xffeed2,.317);
  if(v<.337)c=blend(base,c,smooth(.037,.337,v));
  let vein=cos(7*PI*a+sin(6.722*v)*.443);
  return [p,tint(c,(outer?.904:1.042)+.091*vein),0,u,v,1]
 });
 if(!fine)return;
 for(let j=-2;j<=2;j++){
  const A=abs(j);
  let point=v=>{
   let a=skin(.5+j*(.091+.099*v),v);a[1]-=.002;
   return a
  };
  for(let k=0;k<7;k++){
   let t=k*.119;
   rod(point(t),point(t+.119),.0036-k*.00037,blend(low,0xffffbb,t*.95),4,.0031-k*.00037)
  }
 }
}
function moonStamen(fine){
 let n=fine?37:12;
 for(let i=0;i<n;i++){
  let a=2.39996*i,r=sqrt((i+1)/n),x=cos(a)*r,y=sin(a)*r;
  let c=[x*.127,y*.127,.257+.159*(1-r)+.043*cos(i*17.611)];
  let o=[x*.058,y*.058,.181];
  rod([x*.041,y*.041,0],o,.007,0xff8a39,4,.0057,0);
  rod(o,c,.0057,0xffdfa1,4,.0051,0);
  ball(...c,.016,.021,.012,i%6?0xfab42b:0xffe38b,5,4,i%6?GILT:FIRE)
 }
}
function myrFlower(b,i,openness,active){
 let {centre:p,a,k,s}=b;
 let d=hypot(cam.x-p[0],cam.y-p[1],cam.z-p[2]),fine=d<2.94;
 let root=pose(null,...p,a+.022*sin(time*1.7+i),-.211-.032*cos(time*1.9+i));
 for(let j=0;j<9;j++)root[j]*=k;
 for(let outer=1;outer>=0;outer--){
  const n=outer?8:6;
  let petal=animal('myrPetal'+i+'/'+outer+'/'+fine,()=>silkPetal(b,outer,fine));
  for(let j=0;j<n;j++){
   let arm=j*TAU/n+(outer?.352:.026);
   let pv=smooth(.033+.181*fract(.731*j+.77*outer),.77+.229*fract(.616*j),openness);
   let angle=(outer?.363:.166)+pv*(outer?1.249:.943)+.051*sin(arm*2.137+time*1.89+i);
   let M=pose(root,0,0,outer?-.035:.037,0,0,arm);
   instance(petal,pose(M,0,.025,0,0,-angle))
  }
 }
 instance(animal('myrStamen'+fine,()=>moonStamen(fine)),root);
 if(openness>.011||active){
  const st=active?1:openness;
  let count=active?27:10;
  for(let n=0;n<count;n++){
   let r=fract(n*.7193+time*.438),a=n*2.399+r*4+time*1.29;
   let w=(.109+.136*sin(PI*r))*(1+.79*openness);
   let t=pose(root,w*cos(a),w*sin(a)+.246*r*r,.449+r*(.421+openness*.253));
   let l=(.003+.0075*sin(r*PI))*st;
   ball(...t.slice(9),l,l*1.34,l,n%2?0xffc131:0xfff996,4,3,FIRE)
  }
  travellersLights.push({p:b.heart,r:1.384,rgb:[.894*st,.418*st,.176*st],pulse:false})
 }
}
