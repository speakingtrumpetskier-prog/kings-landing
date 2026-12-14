// A tile of overlapping leaf midribs for the mass inside the true outer
// branches. RG is a perturbed tangent normal, B is inter-leaf shade and
// A is the volume mask. Write into a torus so mipmaps wrap neatly.
function leafRelief(n){
 const data=new Uint8Array(n*n*4);
 for(let i=0;i<data.length;i+=4){data[i]=128;data[i+1]=128;data[i+2]=57}
 function cut(x,y,len,w,a,pitch,depth){
  const c=cos(a),s=sin(a),d=ceil(len*1.08);
  let i0=floor(x)-d,j0=floor(y)-d;
  const roll=.236*sin(2*x+y);
  for(let i=i0;i<i0+2*d;i++)for(let j=j0;j<j0+2*d;j++){
   let u=((i-x)*c+(j-y)*s)/len;
   if(abs(u)>=1)continue;
   let v=((x-i)*s+(j-y)*c)/w-.33*u*u;
   let r=(1-u*u)*(.744+.22*abs(u))*(1-.31*u);
   if(abs(v)>r)continue;
   let k=4*(((j+n)%n)*n+(i+n)%n);
   let angle=.382*(v<0?-1:1)+v*.215+roll;
   data[k]=128+107*(c*(pitch+u*.18)-s*angle);
   data[k+1]=128+107*(s*(pitch+u*.18)+c*angle);
   data[k+2]=min(255,depth+u*16-22*abs(v)+20*max(0,1-abs(v)*7.3));
   data[k+3]=min(255,138+depth*.71)
  }
 }
 fixed(99517,()=>{
  for(let j=0;j<368;j++){
   let x=roll(0,n),y=roll(0,n),a=roll(0,TAU);
   let q=roll(0,44)+.085*j;
   for(let k=-2;k<=2;k++){
    let t=a+k*.961+.19*sin(j+k),len=roll(11,24);
    cut(x+len*cos(t)*.74,y+len*sin(t)*.74,len,len*roll(.36,.716),t,roll(-.51,.61),91+q+roll(-24,51))
   }
  }
 });
 return data
}
function cupBloom(P,S,c,a){
 let [x,y,z]=P;
 let p=(a,h,r)=>[x+S*cos(a)*r,y+S*h+.26*S*r*sin(a),z+S*sin(a)*r];
 for(let j=0;j<6;j++){
  let b=a+j*TAU/6;
  const tintC=tint(c,1+.123*cos(j*1.73));
  let k=p(b,.57,.628);
  tri(P,p(b-.628,.63,.75),k,tint(tintC,.871),16);
  tri(P,k,p(b+.628,.591,.796),tintC,16);
  quad(p(b-.628,.63,.75),p(b-.285,.816,1),p(b+.29,.939,.958),k,tint(tintC,1.212),16)
 }
 ball(x,y+.53*S,z,.326*S,.217*S,.311*S,0xffc751,6,3)
}
function sprayRose(o){
 let petal=o.c>>16;
 let pink=petal>129?0xffdba1:pick([0xf0817c,0xa82d52,0xf3e8cb,0xd15832,0xf1c565,0xf1a3b1]);
 let col=blend(o.c,0x245538,.474);
 for(let i=0;i<37;i++){
  let a=i*2.399964+.2*hash(i,61),v=roll(.125,1.047),r=1.14*sqrt(1-v*v*.78);
  let base=[r*.234*sin(a),.219,r*.18*cos(a)],k=[.736*r*sin(a),v*.794+.144,.641*r*cos(a)];
  let t=[r*sin(a),.42+v*.91,.93*r*cos(a)];
  rod(base,k,.011,0x58422a,4,.009);rod(k,t,.009,0x746b34,4,.004);
  for(let j=0;j<7;j++){
   let b=a+PI*.5+j*2.41;
   let p=plus(k,times(sub(t,k),j*.153));
   let l=roll(.082,.21),c=tint(col,roll(.719,1.46)+.17*v);
   curledLeaf(p,b,roll(-.331,.681),l,l*.551,c,.497)
  }
  if(i%3!==2&&t[1]>.621){
   let c=tint(pink,roll(.81,1.104));
   cupBloom(t,roll(.042,.079),c,a);
   if(i%2===0)cupBloom(plus(t,[.044,.021,.031]),.038,tint(c,1.16),a+1.12)
  }
 }
}
