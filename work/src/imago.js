// The moth of Myr. The loom and the living insect share the fan curves.
// Millimetres are modelled in decimetres and scaled only at the shoulder.
function myrSilk(s,hind,fine){
 const gold=0xffde73,honey=0xe4902a,scaleBlack=0x21182a,night=0x241934;
 const q=(u,v,r=0)=>{
  const [a,b]=wingPlane(s,hind,u,v);
  const pleat=sin(u*PI*(hind?16:24));
  const wave=sin(v*PI)*(.038+.021*cos(u*3.537));
  return [a*2.064,(hind?-.037:.016)+wave+.018*pleat*v*v+r,(b+.016)*1.999-.076*v*v]
 };
 const paint=(u,v)=>{
  let ring=hind?hypot((u-.531)*3.313,(v-.667)*3.691):hypot((u-.321)*4.06,(v-.667)*5.33);
  if(ring<1.045){
   if(hypot((u-(hind?.48:.278))*19,(v-.704)*24)<1)return 0xfffcdf;
   return ring<.362?0x101228:ring<.488?0x9ffbe4:ring<.672?(hind?0xd44223:0x147786):ring<.771?0x291525:ring<.925?gold:0x622134
  }
  let band=v-.057*sin(u*PI*(hind?2.24:1.41))+.018*sin(u*PI*22);
  let c=hind?blend(0x9f253e,0xff7126,clamp(v*1.25)):blend(0x005154,0x4cf9dc,clamp(v*1.55));
  if(band>.534)c=hind?0xffbb3e:0x0ba699;
  if(band>.651)c=hind?0x0b9187:0x0b5a6e;
  if(band>.754)c=hind?0x075060:0xad3342;
  if(band>.832)c=hind?0x0c282e:0x672739;
  if(band>.89&&sin(u*PI*14)>-.21&&band<.956)c=hind?0x4de5bb:gold;
  if(v<.225)c=blend(0xefb956,c,smooth(.028,.242,v));
  if(v>.949||u<.054||u>.959)c=night;
  if(v>.984||u<.019)c=gold;
  if(abs(v-.424+.031*sin(u*8.2))<.029)c=0xffefac;
  return tint(c,.95+.099*cos(u*PI*(hind?16:24)))
 };
 const m=fine?40:11,n=fine?40:10;
 patchGrid(m,n,(u,v)=>[q(u,v),paint(u,v),0,u,v,1.12],false,s<0);
 if(!fine)return;
 const rib=(U,V,c,r,a=0)=>{
  let last=null;
  for(let j=0;j<=12;j++){
   let u=j/12,b=q(U(u),V(u),.004);
   if(last)rod(last,b,r*(1.19-.66*u),c,4,r*(1.1-.64*u),a);
   last=b
  }
 };
 for(let k=0;k<=(hind?8:12);k++){
  const t=k/(hind?8:12);
  rib(v=>t+.038*sin(v*PI)*(1-2*t),v=>.048+v*.936,k%3?0x3c2426:honey,k%3?.0049:.0075,k%3?0:GILT)
 }
 rib(u=>u,()=>.982,honey,.009,GILT);
 rib(u=>u,()=>.928,scaleBlack,.0054);
 for(let k=0;k<18;k++){
  let u=(k+.5)/18;
  let a=q(u,.962,.002),b=q(u,.995,.003),c=q(u+.026,.98,.006);
  b[0]*=1.033;b[2]*=1.075;
  tri(a,c,b,k%2?0xffbd43:night)
 }
 if(hind){
  // Elongated hindwing, rib and scalloped streamer.
  let p=q(.718,.969),last;
  for(let j=0;j<=19;j++){
   let u=j/19,t=.218+.362*u;
   let x=p[0]+s*(.067*sin(4.39*u)+.081*u),y=p[1]+.127*u*u-.071*u,z=p[2]-.804*u;
   let w=.079-.075*sin(u*2.351)+.064*smooth(.642,.878,u)*smooth(1,.89,u);
   let e=[[x-s*w,y+.021,z],[x,y-.012,z-.021],[x+s*w,y+.009,z]];
   if(last)for(let i=0;i<2;i++)quad(last[i],last[i+1],e[i+1],e[i],u<.74?(i?0x178c87:0xffb848):i?0xffd254:0x902435,0);
   last=e
  }
 }
}
function myrBody(fine){
 const dark=0x251425;
 const fur=0xd18622,top=0xffcd55;
 ball(0,-.006,-.021,.116,.113,.221,fur,fine?14:8,9);
 ball(0,.01,.201,.103,.093,.105,dark,10,6);
 let last=[0,0,-.086];
 for(let i=0;i<9;i++){
  let u=i/8,p=[0,-.027-.176*u*u,-.128-.591*u];
  const a=.093+.024*sin(u*4.273)-.046*u;
  rod(last,p,a+.013,i%3===0?top:i%3===2?0xb94e25:dark,8,a);
  last=p
 }
 if(!fine)return;
 for(let j=0;j<69;j++){
  let l=j/69,a=j*2.398,d=.092*sqrt(1-(2*l-1)**2),s=sin(a),c=cos(a);
  let p=[s*d,.038+.074*abs(c),.185-.357*l];
  tri(p,[p[0]+s*.034+.015,p[1]+.023,p[2]-.087],[p[0]+.022,p[1]-.029,p[2]],j%3===1?0xf9e89c:j%2?fur:dark)
 }
 for(let s of [-1,1]){
  ball(.083*s,.032,.228,.047,.052,.056,0x152734,10,7,GILT);
  ball(.095*s,.077,.246,.014,.013,.012,0xfff6c9,6,4,FIRE);
  let P=[s*.031,.047,.253];
  for(let j=1;j<=17;j++){
   let t=j/17;
   let a=[s*(.032+.339*t*t),.048+.242*sin(t*2.5),.25+.29*sin(t*2.23)];
   let b=.077*sin(PI*t);
   rod(P,a,.0094-.004*t,0xffdc76,5,.009-.004*t);
   for(let d of [-1,1])rod(a,[a[0]+s*(d*b+.023),a[1]-.024*d,a[2]+.062*b*10],.004,0xbd752c,4,.0016);
   P=a
  }
  for(let j=0;j<3;j++){
   let a=[s*.033,-.029,.175-.123*j],b=[s*(.17+.052*j),-.076,.267-.147*j],c=[s*(.189+.039*j),-.205,.307-.196*j];
   rod(a,b,.019,dark,5,.012);
   rod(b,c,.012,fur,5,.009);
   rod(c,[c[0]+s*.053,c[1]+.018,c[2]+.031],.009,dark,4,.004)
  }
 }
}
function livingSilk(p,yaw,pitch,bank,phase,size,fold=0,fine=false){
 let M=pose(null,...p,yaw,pitch,bank);
 for(let i=0;i<9;i++)M[i]*=size*.1;
 instance(animal('myrBody'+fine,()=>myrBody(fine)),M);
 for(let s of [-1,1]){
  for(let j=0;j<2;j++){
   const wave=phase-j*.574;
   let angle=mix(.274+.89*cos(wave),.465+.193*cos(wave*.127),fold);
   let t=j?.81:1,skew=s*(j?.068:.025)*sin(wave+.551);
   let B=pose(M,s*.045,j?-.023:.006,j?-.043:0,skew,.153*sin(wave+1.016)*(1-fold),s*angle*t);
   instance(animal('myr'+s+'/'+j+'/'+fine,()=>myrSilk(s,!!j,fine)),B)
  }
 }
}
