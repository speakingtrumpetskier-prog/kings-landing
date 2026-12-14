// A grafted citrus nursery on the north terrace. All twigs, leaves and fruit have volume.
const PEEL=55,AUBURN=0xf27d1f,LEMON=0xffc62b;
function curledLeaf(a,angle,rise,length,w,col,twist=.51){
 const c=cos(angle),s=sin(angle),q=rise,h=length;
 const l=[h*c,q*h,h*s],W=w*.5;
 const tip=plus(a,plus(l,[0,-twist*h*.43,0]));
 let n=unit([-s,.341*sin(angle*3),c]);
 const g=m=>plus(a,plus(times(l,m),[0,.151*h*sin(m*PI),0]));
 let R=g(.683),L=g(.317),M=g(.522);
 for(let t of [-1,1]){
  let u=plus(L,times(n,t*W*.84)),v=plus(R,times(n,W*t));
  u[1]-=w*.134;v[1]-=w*.172;
  tri(a,u,M,tint(col,.817),FOLIAGE,[0,0,.27,.72,.53,0],.781);
  tri(M,u,v,tint(col,t>0?.93:1.063),FOLIAGE);
  tri(M,v,tip,tint(col,1.08),FOLIAGE)
 }
}
function lemonBud(p,s,angle,fruit=AUBURN){
 // Slightly flattened peel. The stem and calyx stay visible overhead.
 const c=tint(fruit,.91+.144*hash(round(511*angle),72));
 const x=p[0],y=p[1],z=p[2],r=s*.103,f=fruit===LEMON?1.23:1;
 const center=[x+s*.033*cos(angle),y-r*(1.233*f),z+s*.033*sin(angle)];
 let E=plus(center,[0,r*f*.909,0]);
 ball(...center,r,r*f,r*.989,c,7,5,PEEL,.031);
 detail(2,()=>{
  rod(plus(p,[0,.087*s,0]),E,.011*s,0x6c7532,4,.009*s);
  for(let j=0;j<3;j++){
   let a=angle+j*2.0944;
   const B=b=>plus(E,[r*cos(a+b)*.461,-r*.052,r*sin(a+b)*.461]);
   tri(p,B(.19),B(-.19),0x648125,FOLIAGE)
  }
  if(f===1)ball(center[0],center[1]-r*.995,center[2],.019*s,.009*s,.021*s,0x964925,4,2);
  else ball(center[0],center[1]-r*1.193,center[2],.029*s,.036*s,.03*s,c,5,3,PEEL)
 })
}
function flowerBurst(x,y,z,r,c){
 const centre=[x,y,z];
 for(let i=0;i<5;i++){
  let a=TAU*i/5;
  let pt=(a,d,q)=>[x+cos(a)*r*d,y+q*r,z+sin(a)*r*d];
  quad(centre,pt(a-.441,.683,.121),pt(a,1,.473),pt(a+.455,.74,.31),c,FOLIAGE)
 }
 ball(x,y+.177*r,z,r*.186,r*.193,r*.169,0xf8bd3f,4,2)
}
function leafTuft(p,hue,count=13,scale=1){
 let f=roll(0,TAU);
 for(let i=0;i<count;i++){
  let a=f+i*2.399964+roll(-.071,.081);
  let size=roll(.247,.454)*scale,up=mix(.7,-.581,i/count);
  let v=plus(p,[.104*cos(a)*scale,.093*up,.102*sin(a)*scale]);
  curledLeaf(v,a,up,size,size*roll(.318,.579),tint(hue,roll(.79,1.21)),.7)
 }
}
function orangeTree(x,y,z,s=1,fruit=AUBURN,hit=true,prune=5){
 let yaw=roll(0,TAU),bark=0x754027;
 at(x,y,z,yaw,()=>{
  if(hit)roundSolid(0,0,0,.412,1.958);
  const seam=roll(.74,1.09),S=[.223,1.199,.053],E=[.051,2.264,-.273];
  sweepLine([[0,-.031,0,1.773],[.067,.161,.032,1.292],[.174,.529,-.081,.927],[.132,.983,-.01,.981],[...S,.861],[.267,1.44,.037,.709],[...E,.349]],17,10,.178,.166,bark,OAK);
  detail(2,()=>{
   for(let i=0;i<7;i++){
    let a=i*TAU/7,dx=cos(a),dz=sin(a);
    sweepLine([[.171+.102*dx,.47,-.08+.08*dz,1],[.044+.182*dx,.153,.027+.165*dz,1.42],[.466*dx,.013,.384*dz,.689],[.682*dx,-.02,.572*dz,.022]],7,6,.069,.077,0x643e29,OAK)
   }
  });
  for(let i=0;i<=prune;i++){
   let a=i*2.39996+roll(-.13,.19),end=i===prune;
   let d=roll(1.04,1.51)*(end?.3:1);
   let H=1.844+.112*i+(end?1.075:roll(-.098,.155));
   let P=(u,h,k=0)=>[.138+cos(a+k)*u*d,h,.072+sin(a+k)*u*d];
   let A=P(0,1.141+.122*i),B=P(.42,H-.419,.21),U=P(.716,H-.197,.129),V=P(.99,H,.03);
   let from=i<2?S:A;
   sweepLine([[...from,1.146],[...P(.198,A[1]+.179,.231),.951],[...B,.873],[...U,.584],[...V,.213]],10,7,.099,.092,bark,OAK);
   let shade=pick([0x356430,0x476d29,0x28542b,0x5c782b,0x4b7121]);
   for(let j=0;j<3;j++){
    let a1=a+(j-1)*.814,bend=j===1?0:roll(.281,.643);
    let tip=plus(j===1?V:U,[cos(a1)*bend,roll(.087,.436)+Number(j===1)*.123,sin(a1)*bend]);
    let elbow=mix(.343,.91,bend);
    let mid=plus(U,[cos(a1)*bend*elbow,.082,sin(a1)*bend*elbow]);
    rod(U,mid,.036,bark,5,.024,OAK);
    rod(mid,tip,.026,bark,5,.017,OAK);
    let r=roll(.337,.668);
    leafMass(...tip,r,.74*r,r*.941,tint(shade,roll(.79,1.171)),6,4,FOLIAGE,.36);
    detail(2,()=>{
     for(let k=0;k<5;k++){
      let factor=k*2.399+a*.829;
      let v=plus(tip,[cos(factor)*r*.76,.812*r*(k-2)/3,sin(factor)*r*.811]);
      leafTuft(v,tint(shade,roll(.776,1.374)),8,.891);
      if(k<=2&&odds(.573)){
       let fruitAt=plus(v,[.126*cos(factor),-.161,.132*sin(factor)]);
       lemonBud(fruitAt,roll(.74,1.14),factor,fruit)
      }
      else if(odds(.274))flowerBurst(...plus(v,[.184*cos(factor),.121,.186*sin(factor)]),.083,0xfff2c9)
     }
    });
    if(j<2)lemonBud(plus(tip,[.6*r*cos(a1),-.6*r,.621*r*sin(a1)]),roll(.948,1.26),a1,fruit)
   }
  }
 },s)
}
function ceramicTub(x,y,z,size=1,c=deepTile,plants=1){
 at(x,y,z,roll(0,.377),()=>{
  lathe(0,0,0,[[0,.589],[.091,.617],[.149,.536],[.694,.706],[.793,.691],[.817,.759],[.886,.792],[.906,.689],[.863,.641]],16,c,FLAGS);
  for(let [h,r,col] of [[.127,.573,brass],[.243,.581,ivory],[.642,.709,ivory],[.819,.771,brass]])drum(0,h,0,r,.034,16,col,col===brass?GILT:FLAGS);
  for(let j=0;j<16;j++){
   const u=j*TAU/16;
   let pt=(a,h)=>[(.516+h*.289)*sin(a),h,(.516+h*.289)*cos(a)];
   quad(pt(u,.249),pt(u+.154,.434),pt(u,.651),pt(u-.154,.434),j%2?canalBlue:cream,FLAGS)
  }
  drum(0,.811,0,.679,.047,14,0x734326,EARTH);
  if(plants)detail(2,()=>{
   for(let k=0;k<6;k++){
    let a=k*2.39996;
    let q=[.483*cos(a),.908,.463*sin(a)];
    leafTuft(q,k%2?0x627d2e:0x3d6932,6,.553);
    if(odds(.672))flowerBurst(...plus(q,[0,.142,0]),.094,0xffefa9)
   }
  });
  roundSolid(0,.014,0,.771,.914)
 },size)
}
function jasminStrand(A,B,droop,col=0x535f1f,amount=1,pale=0xffedcd){
 let len=hypot(...sub(B,A));
 let v=(t)=>[mix(A[0],B[0],t),mix(A[1],B[1],t)-sin(PI*t)*droop,mix(A[2],B[2],t)];
 let n=ceil(len/.331);
 for(let i=0;i<n;i++){
  let a=v(i/n),b=v((i+1)/n);
  rod(a,b,.027,0x5a4523,4,.025,OAK);
  let pos=v((i+.5)/n);
  detail(2,()=>{
   leafTuft(pos,tint(col,roll(.853,1.169)),ceil(amount*8),.911);
   if(odds(.794)){
    let count=ri(2,7);
    for(let j=0;j<count;j++){
     let f=j*2.381+.49,r=.128+.044*cos(f);
     let p=plus(pos,[cos(f)*r,-.197-.088*j,sin(f)*r]);
     flowerBurst(...p,.104,pale);
     if(!j)rod(pos,p,.008,0x61823f,4)
    }
   }
  })
 }
}
