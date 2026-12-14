// A small freeform modeller. Shared indices keep smooth anatomical surfaces cheap to pose.
// Coordinates of all patches are local. The renderer already supports signed normals.
function patchGrid(nx,ny,fn,wrapX=false,flip=false) {
 const stride=nx+1, samples=new Array(stride*(ny+1)),start=mesh.n;
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)samples[i+stride*j]=fn(i/nx,j/ny,i,j);
 let needed=mesh.t+nx*ny*6;
 if(needed>mesh.i.length){let arr=new Uint32Array(max(needed+16,mesh.i.length*2));arr.set(mesh.i);mesh.i=arr}
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  const k=i+j*stride,s=samples[k];
  let r=i===nx?wrapX?k-nx+1:k:k+1,l=i===0?wrapX?k+nx-1:k:k-1;
  let du=sub(samples[r][0],samples[l][0]),dv=sub(samples[j===ny?k:k+stride][0],samples[j===0?k:k-stride][0]);
  let n=unit(flip?cross(dv,du):cross(du,dv));
  if(dot(n,n)<.2)n=j===0?[0,-1,0]:up;
  // Feather the edge of a small patch into its supporting surface.
  if(s[6]){
   let a=s[7]??1;
   if(dot(n,s[6])<0)n=times(n,-1);
   n=unit(plus(times(n,1-a),times(s[6],a)))
  }
  vertex(s[0],n,s[3]??i/nx,s[4]??1-j/ny,s[1],s[2]||0,s[5]??1);
  if(i===nx||j===ny)continue;
  const p=start+k,I=mesh.i;
  let b=flip?p+stride:p+1,d=flip?p+1:p+stride,c=p+1+stride;
  let t=mesh.t;
  I[t++]=p;I[t++]=b;I[t++]=c;I[t++]=p;I[t++]=c;I[t++]=d;mesh.t=t
 }
}
// Cubic interpolation on a non-uniform, sparse longitudinal section.
function shapeAt(sections,x){
 let j=1;
 while(j<sections.length-1&&sections[j][0]<x)j++;
 let p=sections[j-1],q=sections[j],a=sections[max(0,j-2)],b=sections[min(sections.length-1,j+1)];
 let w=q[0]-p[0],t=clamp((x-p[0])/w),v=1-t;
 let k=t*t*(3-2*t),h=t*v*v*w/(q[0]-a[0]),l=-v*t*t*w/(b[0]-p[0]),values=[];
 for(let i=1;i<p.length;i++)values.push(p[i]*(1-k)+q[i]*k+(q[i]-a[i])*h+(b[i]-p[i])*l);
 return values
}
// A swept, tapered elliptical surface with a stable frame. Optional colour knots.
function sweepLine(pts,steps,n,w,h,col,mat=0,axis=[0,0,1],ao=.85){
 const keys=pts.map((p,i)=>[i/(pts.length-1),p[0],p[1],p[2],p[3]??1,p[4]??1]);
 let frames=[],last=axis;
 for(let j=0;j<=steps;j++){
  let t=j/steps,p=shapeAt(keys,t);
  const a=shapeAt(keys,t-.002),b=shapeAt(keys,t+.002),d=unit(sub(b,a));
  let e=cross(last,d);
  if(dot(e,e)<.001)e=cross(abs(d[1])>.8?[1,0,0]:up,d);
  e=unit(e);let f=cross(d,e);
  last=f;frames.push([p,e,f])
 }
 patchGrid(n,steps,(u,t,i,j)=>{
  let [p,e,f]=frames[j],angle=u*TAU,rx=w*cos(angle)*max(.015,p[3]),ry=h*sin(angle)*max(.015,p[3])*p[4];
  return [plus(plus(p,times(e,rx)),times(f,ry)),typeof col==='function'?col(u,t):col,mat,u,t,ao+(1-ao)*(.5+.5*sin(angle))]
 },true)
}
function softenColor(c,x){return blend(c,x,c>0xaaaaaa?.07:.14)}
const VELLUM_SKIN=30,IRIS=45,LID=46,MOUTH=47,TRESS=48,TWILL=49;
const suitDesign={
 'Lady Cerys':{age:3,build:.997,skin:0xcc845b,hat:0,hair:0x422429,cloth:0x892b40,trim:0xe5ad4d,braid:1,rich:true,size:.997},
 'Adel':{age:3,hat:0,hair:0x211827,cloth:0x205665,trim:0xf1c469,braid:1,rich:true},
 Lysa:{cloth:0x24605f,trim:0xb2532e,skin:0xd39572,hair:0x552a20,hat:0,build:.968,age:1,braid:1,fleck:1},
 Tansy:{cloth:0x713456,trim:0xbb8243,hair:0x853a1b,skin:0xe7ac86,age:2,hat:3,build:.948},
 Pella:{cloth:0x343c5a,trim:0xb7a776,skin:0xa96f52,hair:0x211c1c,age:2,hat:5,build:.958},
 Pate:{age:0,hat:0,build:.97,cloth:0x866042,trim:0x4b664b},
 Noll:{hat:2,hair:0x584039,age:4},
 Mella:{hat:1,hair:0x81736c,age:4,build:1.098},
 Jonnel:{hat:1,hair:0x512f26,skin:0xb87653,age:3,beard:true},
 'Wisdom Muncel':{age:4,hair:0xc3b3a2,beard:true,cloth:0x353d33},
 'Willa of the Seven Bells':{hat:0,woman:true,beard:false,age:1,hair:0x49291e,skin:0xc07753,braid:2},
 'Pate Potmend':{age:1,hat:0,hair:0x85462a,beard:false}
};
function setVisage(o){
 const A=o.look;
 A.key=o.seed||o.id;A.character=o.name;
 const custom=suitDesign[o.name];
 if(custom&&(!o.route||o.nupts)&&!o.homestead)Object.assign(A,custom);
 if(A.age===4&&!custom)A.hair=blend(A.hair,0xb3a696,.28+.53*hash(A.key,22));
 if(A.woman)A.beard=false;
 A.template=(A.key&65535)+o.id*7;
}
// Offsets from a neutral adult skull in millimetres. These controls also shape
// the low-detail face. Named residents keep their features and family traits.
const faceStudy={
 'Lady Cerys':[.992,.981,1.01,.64,.967,1.02,2.63,1.127,1.944,.04,-.267,1.023,2,1],
 'Adel':[.964,.965,.996,1.014,1.097,.924,2.214,1.042,1.976,1.37,.3,.973,3,1],
 // width, mandibular breadth, height, canthi, nasal wings, projection,
 // mouth, fullness, cheek pad, brow, profile, upper eyelid, hair type, ornament
 'Lysa':[.983,1.018,.989,.1,.978,.994,.21,1.061,2.533,.14,-.62,.998,1,0],
 'Una Lye':[1.028,1.037,.961,1.28,.943,1.041,1.1,.951,6.376,-.91,1.71,.933,2,1],
 'Ralf of the Steps':[1.067,1.147,.979,1.73,1.068,1.17,3.141,.763,1.446,3.056,4.464,.733,4,0],
 'Tansy':[.957,.947,1.021,-1.73,.861,1.134,3.73,1.15,1.819,2.138,-1.243,.852,0,1],
 'Pella Cress':[1.039,1.029,1.013,1.017,1.058,1.06,.874,1.116,2.94,.871,1.186,.986,5,1],
 'Pella':[.982,1.066,.989,1.968,1.05,.907,1.34,.918,4.276,.864,1.183,1.033,5,0],
 'Mella':[1.036,1.152,.953,-.689,.99,1.119,3.884,.874,7.127,.589,-1.313,.946,2,1],
 'Pate':[.99,1.009,1.028,-.681,1.161,.926,2.211,1.106,2.49,1.44,-1.327,1.033,3,0],
 'Lark the Dyer':[.923,.946,1.01,-.13,1.029,1.119,1.47,.919,-.36,1.838,3.401,.789,2,0]
};
function facialStructure(A){
 let n=i=>hash(A.template,i+72)*2-1,f=!!A.woman,old=clamp((A.age-1)/3);
 let record=faceStudy[A.character];
 let h=record||[
   (f?.944:.988)+.071*n(0),.988+.146*n(2),.989+.063*n(3),n(4)*3.21,
   1+.204*n(5),1+.192*n(6),4.491*n(7)+1.714,1+.274*n(8),3.192*n(9)+1.622,
   n(10)*2.22+(f?0:1.5),n(12)*4.116-old*.436,.952+.168*n(11),
   f?floor(4.999*hash(A.key,944)):floor(5.999*hash(A.key,943)),n(13)>.63?1:0
 ];
 return {width:h[0],jaw:h[1]-(f?.077:0),tall:h[2],eyes:h[3],wings:h[4],nose:h[5],mouth:h[6],lip:h[7],cheeks:h[8],brow:h[9],bridge:h[10],lid:h[11],style:h[12],jewel:h[13]}
}
function sculptFace(A,street=false){
 // The whole profile, from the shelf beneath the jaw to the crown, is one
 // continuous surface. Units below are millimetres. There is no separate nose.
 const {skin,hair,guard,woman,age,beard,rich}=A,id=A.template;
 const r=j=>hash(id,j+2811),rn=j=>r(j)*2-1;
 const female=woman?1:0,old=clamp((age-1)*.333),adult=clamp(age*.63);
 const F=facialStructure(A),{width,jaw,tall}=F;
 const jawY=4.21*rn(7),jawZ=5.91*rn(6)+2-2*female;
 const eyeX=37.1+F.eyes,eyeY=142+4*rn(18),eyeWide=17.21+1.15*rn(13)+.604*female;
 const lidTilt=1.09+1.433*rn(20)+.648*female-1.381*old,eyeDepth=6.491+2.1*rn(12);
 const noseX=F.wings-.034*female,noseZ=F.nose-.083*female+.076*old;
 const noseY=94.1+5.41*rn(10)-old*3.15,corner=31.43+F.mouth,mouthY=62.71+3.92*rn(14);
 const smile=rn(15)*2.643+1.31-old*2.051+(A.character==='Lysa'?2.27:A.character==='Pella Cress'?4.36:0),lip=(.932+.216*female)*F.lip*(1-.19*old);
 const blush=blend(skin,0xad392c,.28+.08*female),creas=blend(skin,0x732f2b,.53);
 const faceShadow=blend(skin,0x652b31,.39),stubble=blend(skin,hair,.26+.16*r(21));
 const chin=12+jawY,lowCheek=87+9*rn(48),chinWidth=(54.327+rn(155)*5.333)*jaw;
 const sections=[
  [-4,4,77,62],[.6,24,96+jawZ*.48,29],[chin,chinWidth*.791,105+jawZ,1],
  [24,chinWidth*1.113,107+jawZ,-31],[43,79*jaw,103+jawZ*.57,-68],
  [60,88*jaw,105,-83],[81,93*mix(jaw,1,.43),106,-96],[99,95+F.cheeks*.421,103,-105],
  [114,98+1.7*rn(41),102,-111],[127,99.2,99.77,-115],[143,98.61,99.81,-118],
  [161,99.4,103,-119],[181,101,106,-119],[214,100,101,-113],
  [238,94,90,-103],[261,77,70,-89],[276,56,49,-64],[286,33,25,-44],[291,1,-6,-9]
 ];
 const nasal=[[-42,0,9],[-15,0,11],[-8,2,11],[-3,16,13],[3,32.11,14.411],[9,39.29,14.139],[16,36+F.bridge*.417,11.766],[26,27.82+F.bridge,10.804],[39,20.6+F.bridge,10.521],[53,11.811,11.634],[67,5.3,16],[87,0,18]];
 const G=x=>exp(-x*x),g=(x,y)=>exp(-x*x-y*y);
 function relief(x,y){
  let u=abs(x),b=y-noseY,n=(x+(rn(24)*2.251+F.bridge*.329)*G((b-16)/24))/noseX;
  let [high,wide]=shapeAt(nasal,b);
  let slope=.57*G(n/wide)+.43*G(n/(wide*1.63));
  let z=high*slope*noseZ*.87;
  z+=noseZ*(15.21*g((abs(n)-15)/6.914,(b-3.1)/7.431)+2.62*g(n/7,(b-6)/4)-4.221*g((abs(n)-11)/4,(b+.43)/2.213));
  z-=(2.03+old*1.99)*g((abs(n)-21.8)/2.76,(b-2)/6.04);
  const ex=(u-eyeX),ey=y-eyeY-lidTilt*ex/eyeWide;
  z-=eyeDepth*g(ex/20.341,(ey-.5)/15.79);
  z+=(7.11-1.917*female+1.971*adult+F.brow)*g(ex/28.83,(ey-17.61+1.31*ex/26+.0067*ex*ex)/14.31);
  z+=1.86*g(u/20,(y-164)/14)-1.61*old*g((u-4)/2.28,(y-166)/9.783);
  z+=(6.113+F.cheeks*.83+rn(43)*1.942)*g((u-51)/32,(ey+23)/21.213);
  z+=2.834*g((u-40)/17.1,(ey+8)/7.6);
  z+=(4.396+F.cheeks*.79)*g((u-64)/23,(y-lowCheek-8)/23);
  z-=(4.122+2.514*old-F.cheeks*.56)*g((u-64)/18,(y-lowCheek+13)/21);
  z+=3.389*g((u-49)/17,(y-mouthY+3)/16)+4.282*g(u/21,(y-chin-6)/12);
  const chinLine=mouthY-16;
  z+=7.836*g(u/33,(y-mouthY)/21)-4.241*g(u/26,(y-chinLine)/5.796);
  z+=2.417*g((u-5.26)/2.947,(y-mouthY-13)/8.561)-1.67*g(u/3.2,(y-mouthY-13)/8.311);
  z-=(1.26+old*2.713)*g((u-24+.499*(y-noseY+5))/3.891,(y-74)/21);
  z-=2*g((u-corner)/3.8,(y-mouthY)/5);
  if(old>.21)z+=old*(2.26*g(ex/19,(ey+9.7)/5.9)-2.363*g((ex+5)/20,(ey+14.1+ex*.11)/3.12));
  return z;
 }
 function front(x,y){
  let [a,f,b]=shapeAt(sections,y),u=x/(a*width);
  let c=sqrt(max(.0001,1-u*u));
  return (f+b)*.5+(f-b)*.5*pow(c,.749+.089*G((y-116)/21))+relief(x,y)*smooth(.06,.66,c)
 }
 function world(x,y,z){
  return [(x+rn(32)*.91*sin(y*.03))*1e-3,(y*tall+(x*rn(36)*.022))*1e-3,z*1e-3]
 }
 const pt=(x,y,d=0)=>world(x,y,front(x,y)+d);
 function makeFace(x,y,z,t,c,i,j){
  let u=abs(x),b=y-noseY,ex=u-eyeX,ey=y-eyeY-lidTilt*ex/eyeWide;
  let hue=skin,ao=.915+.076*smooth(27,116,y);
  if(c>0){
   let cheeks=g((u-54)/28,(y-112)/23),nostril=g(x/22,(b-6)/11);
   hue=blend(hue,blush,clamp((cheeks*.92+nostril*.86)*c));
   let socket=1.15*g(ex/21,(ey-2)/12.25)+.372*g((ex-1)/24,(ey+9)/8.3);
   let shadow=.562*g(u/21,(y-mouthY+14)/4.93)+.638*g(x/18,(b+2.618)/4.32);
   shadow+=.418*g((abs(x/noseX)-16)/5.9,(b-5)/9.81)+.491*g((u-22)/6.7,(b-24)/27.19);
   let crease=(.37+old)*g((u-24+.499*(y-noseY+5))/3.806,(y-74)/21)+.413*old*g((ex+5)/20,(ey+14.1+ex*.11)/3.12);
   hue=blend(hue,0x7c4637,.093*old*g((u-68)/13,(y-123)/67));
   hue=blend(hue,faceShadow,clamp(.671*socket+.573*shadow+.365*crease));
   ao*=1-clamp(.096*socket+.149*shadow+.096*crease,0,.37);
   if(!woman&&(beard||age>1&&r(61)>.2)){
    let growth=(1-smooth(41,64,y-abs(x)*.43))*(1-.97*g(x/32,(y-69)/13));
    growth=max(growth,(1-smooth(15,33,u))*g(0,(y-mouthY-13)/7)*.44);
    hue=blend(hue,stubble,clamp(growth*(beard?.92:.58)))
   }
   let frown=(.41+old*.53)*g(x/24,(y-170)/19);
   ao*=1-.029*frown+.036*g(x/47,(y-184)/25);
   hue=tint(hue,.977+.024*r(j*164+i+820)+.053*g(x/51,(y-178)/28))
  }
  return [world(x,y,z),hue,30,x*.0032+.66,y*.00312,ao*(.6+.4*smooth(1,28,y))]
 }
 // Concentrate more vertices across the nose, orbit, cheek and lips.
 const px=street?26:84;
 let ys=[-4,1,5,9,14,19,23,28,34,39,44,49,53,56,59,62,65,68,71,74,77,80,83,86,89,noseY-6,noseY-4,noseY-2,noseY,noseY+2,noseY+4,noseY+6,noseY+8,noseY+11,noseY+14,noseY+17,120,124,128,132,136,140,144,148,152,156,161,166,173,181,193,207,222,238,253,267,278,286,290].sort((a,b)=>a-b);
 if(street)ys=[-4,6,24,39,53,mouthY,73,84,noseY-3,noseY+3,noseY+9,113,128,136,142,149,159,173,191,222,261,287];
 else ys=ys.concat([noseY+1,noseY+3,noseY-.5,eyeY-11,eyeY+2,eyeY+9,eyeY+15,eyeY+21,mouthY-4,mouthY+1,mouthY+4,185,198,214.6]).sort((a,b)=>a-b).filter((v,i,a)=>!i||v-a[i-1]>.328);
 patchGrid(px,ys.length-1,(u,t,i,j)=>{
  let k=2*u-1,a=k*(.924+2.21759265359*pow(abs(k),3.58)),c=cos(a),y=ys[j];
  let [rx,f,b]=shapeAt(sections,y),x=rx*width*sin(a);
  let z=c>0?front(x,y):(f+b)*.5+(f-b)*.5*c;
  let v=makeFace(x,y,z,t,c,i,j);
  // Uneven spacing around the bridge can make strips of shadow. Evaluate
  // the local tangent plane with a centred, constant aperture at the orbit.
  if(!street&&c>.34&&y>99&&y<209){
   let d=4.176;
   let n=unit(cross(sub(pt(x+d,y),pt(x-d,y)),sub(pt(x,y+d),pt(x,y-d))));
   v[6]=n;v[7]=smooth(.34,.729,c)*smooth(99,129,y)*smooth(209,177,y)
  }
  return v
 },true);
 const brows=tint(hair,.66),lash=blend(0x1b1114,hair,.27);
 const eyes=[0x644029,0x805328,0x866a42,0x5c714e,0x53676b,0x3d5059,0x402a22,0x44271c,0x613D22,0x775448];
 const iris=eyes[floor(r(27)*eyes.length)];
 eachSide(s=>{
  const eyeHeight=(5.426+rn(26)*.709-.461*old+.467*female)*F.lid*(.981+.053*rn(71+s));
  const edge=(u,upLine)=>{
   const q=max(0,1-u*u),crease=pow(q,.68);
   let x=s*(eyeX+u*eyeWide),y=eyeY+lidTilt*u+rn(71)*s*.71;
   let curve=upLine?(1.056-.129*u)*crease*eyeHeight:-.691*(1+.16*u)*crease*eyeHeight;
   let z=front(x,y)+.597+q*(7.127+eyeDepth*.185)-curve*curve*.036;
   return [x,y+curve,z,curve,y]
  };
  patchGrid(street?8:20,street?2:6,(u,v)=>{
   let k=u*2-1,[x,y,z,a,Y]=edge(k,0),top=edge(k,1),H=mix(a,top[3],v);
   let depth=mix(z,top[2],v)+1.22*sin(v*PI)*(1-k*k);
   return [world(x,Y+H,depth),iris,IRIS,k*eyeWide*s/7.42,H/7.42,1]
  });
  for(let upper of [0,1]){
   let sign=upper?1:-1;
   patchGrid(street?8:20,street?3:6,(u,v,i,j)=>{
    if(street)j=[0,2,4,6][j];
    const k=u*2-1,[x,y,z,a,Y]=edge(k,upper),q=max(0,1-k*k);
    let breadth=(.38+.62*sqrt(q)),X=x+s*k*4.15*v;
    let t=[0,.126,.33,.56,.647,.794,1][j],y2=y+t*sign*breadth*(upper?13.9:10.6);
    let plane=front(X,y2),depth=z-front(x,y);
    let z2=plane+mix(depth,-.746,smooth(.081,.968,t))+[.11,.821,.85,.42,-.216,.026,-.32][j]*breadth;
    // The lid must meet the upper cheek even on a very deep socket.
    let fall=smooth(upper?.352:.055,.798,t);
    let nor=street||fall===0?null:unit(cross(sub(pt(X+1,y2),pt(X-1,y2)),sub(pt(X,y2+1),pt(X,y2-1))));
    let target=fall>0?makeFace(X,y2,plane,0,.9,1,1):null;
    let color=upper?[creas,blush,skin,blush,faceShadow,skin,skin]:[creas,blush,skin,skin,blush,skin,skin];
    let h=1-smooth(.18,.91,t);
    let tint2=target?blend(color[j],target[1],fall):color[j],ao0=j===0?.742:j===4&&upper?.826:.923;
    return [world(X,y2,z2),tint2,LID,x*.0032+.66,a/7.42*h,target?mix(ao0,target[5],fall):ao0,nor,fall]
   });
   // Each edge is a folded strip. The eyelids close over a moving iris.
   patchGrid(street?6:20,street?1:2,(u,v)=>{
    let k=u*2-1,[x,y,z,a]=edge(k,upper),w=(upper?1.166:.499)*pow(max(.02,1-k*k),.51)*(.87+.34*u);
    let Y=y+sign*w*(v-.24);
    return [world(x,Y,z+.82+v*.71),upper?lash:blend(creas,lash,.44),LID,0,a/7.42,.86]
   });
  }
  // Narrow lashes and a curved point of light on the wet lower margin.
  if(!street){
   for(let j=0;j<17;j++){
    let t=(j+.21*r(j+831))/17,k=-.84+t*1.784;
    let [x,y,z,a]=edge(k,1);
    let w=(1.487+1.56*r(j+622)+1.393*t)*sqrt(1-k*k);
    patchGrid(1,3,(u,v)=>{let X=x+s*((u-.5)*(.734-.61*v)+w*(.27+.68*t)*v);
     return [world(X,y+.479+w*(.17*v+.77*v*v),z+1.19+v*w*.743),lash,LID,0,a/7.42,.825]})
   }
   patchGrid(14,1,(u,v)=>{
    let k=u*1.351-.825,[x,y,z,a]=edge(k,0);
    return [world(x,y+.255+.367*v*sin(PI*u),z+.668),blend(blush,0xf9ebe0,.442*sin(PI*u)),LID,0,a/7.42,.973]
   })
  }
  const upBrow=15.391+3.24*rn(23)+2.7*female+rn(37)*s*1.531+F.brow*.31;
  const bend=(female?5.991:3.212)+rn(82)*3.446;
  function browPoint(t,r){
   let X=eyeX-21+46.4*t;
   let y=eyeY+upBrow+bend*sin(t*PI*.96)-t*t*5.8+6*t*rn(22);
   let radius=(woman?2.72:4.11)*(.64+.41*sin(t*PI))*(.231+.769*smooth(0,.092,t))*(1-smooth(.721,1,t))+.23;
   return pt(s*X,y+r*radius,1.18+1.01*(1-r*r))
  }
  patchGrid(street?7:21,street?1:4,(t,v)=>[browPoint(t,2*v-1),blend(brows,skin,abs(v-.5)*.52),TRESS,t,v,.92]);
  if(!street)for(let j=0;j<12;j++){
   let a=j/13,p=browPoint(a,-.62),q=browPoint(a+.056,.39+.53*r(320+j));
   p[2]+=.00052;q[2]+=.00049;
   rod(p,q,.00062,tint(brows,.93+.38*r(j+190)),3,.00012)
  }
  // Dark alar fold and recessed nostril. Sample the nose itself for each lip of the opening.
  patchGrid(street?4:11,street?1:4,(u,v)=>{
   let w=2*u-1,x=s*noseX*(11.858+w*4.832),y=noseY-.15+1.17*w+1.623*(2*v-1)*sqrt(max(0,1-w*w));
   return [pt(x,y,1.46),blend(0x351919,creas,v*.582),30,x*.004,y*.004,.835]
  });
  // Ears have an inset concha, rolled helix and lobe.
  let ex=(96*width+4);
  patchGrid(street?7:18,street?3:8,(a,v)=>{
   let k=a*TAU,w=v*PI;
   let X=s*(ex+sin(w)*(13.3+3.1*cos(k))*sin(k)+4.6*cos(k));
   let y=119+sin(w)*32*cos(k);
   return [world(X,y,3+10.7*cos(w)+6*sin(k)),blend(blush,skin,v*.69),30,a,v,.93]
  },true);
  const helix=[];
  for(let i=0;i<11;i++){
   let a=-1.27+i*.46;
   helix.push(world(s*(ex+4.5*cos(a)+11.8*sin(a)),120+28.2*cos(a),14.1+4.71*sin(a)).concat(i===0||i===10?.2:1))
  }
  if(!street)sweepLine(helix,14,6,.0029,.0028,skin,30);
  if(!street&&(woman||rich)&&r(90)>.26){
   let [x,y,z]=world(s*(ex-1),91,12);
   torus(x,y-.009,z,.0106,.00157,brass,13,GILT);
   ball(x,y-.021,z,.0046,.007,.0045,rich?0x258c84:0xf6cf94,8,4,GILT)
  }
 });
 // Lips are built as two independently posed rolls, with an inset mouth behind them.
 const upperLip=blend(skin,0x6a2a22,woman?.55:.46),lowerLip=blend(skin,0xa64948,woman?.47:.36);
 function line(u){
  const k=abs(u);
  return mouthY+smile*k*k+1.423*sin(k*PI*1.74)*G(k/.45)-.547*G(k/.154)+rn(34)*1.493*u;
 }
 patchGrid(street?8:24,street?1:3,(t,v)=>{
  let u=t*2-1,k=abs(u),x=corner*u,y=line(u),p=pt(x,y,1.96+.86*(1-k*k));
  p[1]+=(v-.5)*.0022*(1-k*k);
  return [p,v>.66?0x67312a:0x311515,MOUTH,u,1-v,.84]
 });
 for(let a=0;a<2;a++){
  patchGrid(street?9:28,street?2:5,(t,v,i,j)=>{
   if(street)j=[0,2,5][j];
   let u=t*2-1,k=abs(u),x=corner*u;
   let thickness=lip*(a?6.926+1.679*G((k-.245)/.171)-.76*G(k/.164):8.611)*pow(1-k*k,a?1.33:1.06);
   let y=line(u)+(a?1:-1)*(.72*(1-k*k)+thickness*v);
   let d=(a?4.611:5.22)*(.77+.23*sin(v*PI))*(1-smooth(.67,1,v))*(1-k*k)+.69;
   const c=a?[0x6f3026,upperLip,upperLip,tint(upperLip,1.15),lowerLip,blush]:[upperLip,lowerLip,tint(lowerLip,1.15),tint(lowerLip,1.08),lowerLip,skin];
   return [pt(x,y,d),blend(c[j],skin,smooth(.85,1,k)*.48),a?32:33,u,v,.87+.13*sin(v*PI)]
  })
 }
 if(!street&&(A.fleck||r(17)>.71)){
  for(let j=0;j<47;j++){
   let x=rn(211+j)*71,y=114+rn(354+j)*12-abs(x)*.065;
   if(abs(x)<23)continue;
   let [a,b,c]=pt(x,y,.633);
   let w=.00018+.000758*r(571+j);
   ball(a,b,c,w,w*.786,w*.44,blend(skin,0x77332a,.166+r(j+429)*.221),5,3,30)
  }
 }
 if(!street&&old>.35){
  for(let j of [0,1,2])patchGrid(18,1,(u,v)=>{
   let k=2*u-1,x=57*k,y=180+j*6.4+3*k*k+1.24*sin(x*.073+j*.88)+v*.81;
   return [pt(x,y,.67),blend(skin,creas,.47*old*(1-k*k)),30,u,v,.92+.07*v]
  });
  eachSide(s=>{for(let j of [0,1,2])patchGrid(9,1,(u,v)=>{
   let x=s*(eyeX+eyeWide+18*u),y=eyeY+lidTilt-3.4+(j-1)*5.9*u+v*(1-u)*1.22-1.5*sin(u*2.2);
   return [pt(x,y,.69),blend(skin,creas,old*.5*(1-u)),30,u,v,.94+.05*v]
  })})
 }
 if(beard&&!woman){
  // Set the roots on this person's jawline. Following the local profile prevents
  // wide jaws showing through the sides of the beard, even in one-quarter view.
  const cut=floor(3*r(109)),fall=(cut===1?16:cut===0?48:81)+rn(88)*9;
  const brim=(a,t,off=0)=>{
   let s=sin(a),c=cos(a),d=abs(s);
   let root=mouthY-16+62*pow(d,2.22)+2*sin(19*a);
   let y=clamp(root*(1-t)+t*15,14,111),Y=root*(1-t)+(4-fall+(fall*.817+32)*d*d)*t;
   let [R,frontY,backY]=shapeAt(sections,y);
   let jawW=width*max(R,(1.-t)*89*jaw+t*59.63*jaw);
   let X=s*jawW;
   let depth=front(X,y);
   let baseY=shapeAt(sections,clamp(root,42,106))[0]*width;
   let anchor=s*baseY;
   let anchorZ=front(anchor,root);
   let lower=112-(79+13*jaw)*d**2.251;
   let Z=max(depth,mix(anchorZ,lower,t));
   if(Y<20)Z=mix(Z,lower,smooth(20,-4,Y));
   if(Y<38&&t>.37)X=mix(X,s*(83*jaw-20*t),smooth(38,-8,Y));
   let curls=(3.686+rn(67)*1.67)*sin(27*a+3*t+.966*sin(8*t+62*a))*smooth(.18,.67,t);
   let vol=off+(3.44+4.18*sin(t*2.711)+curls)*smooth(-.11,.42,t);
   let p=world(X+s*vol,Y+1.387*sin(22*a+6*t),Z+c*vol);
   return p
  };
  const end=1.511,span=street?19:59;
  patchGrid(span,street?6:15,(u,t,i,j)=>{
   let a=(2*u-1)*end,p=brim(a,t,.929);
   let c=tint(hair,.69+.294*r(i+184));
   return [p,c,TRESS,5*u,t,.72+.194*sin(PI*t)]
  });
  patchGrid(span,street?3:7,(u,t,i)=>{
   let a=(2*u-1)*end,p=brim(a,1);
   p[2]-=(.068-.037*abs(sin(a)))*t;
   p[0]*=1-.29*t;p[1]+=(.036+.687*max(0,fall)*.001)*t*t;
   return [p,tint(hair,.62+.311*r(i+184)),TRESS,u*4,t,.61]
  });
  if(!street){
   for(let j=0;j<73;j++){
    const q=j/72,a=end*(-1+2*q)+.014*rn(311+j),side=Math.sign(a);
    let pts=[];
    for(let i=0;i<7;i++){
     let t=i/6,f=a+.043*sin(5.21*t+j*.768)*sin(PI*t)+.012*(1-t)*side;
     let h=brim(f,t,2.651+3.128*sin(PI*t)+.5*rn(131+j));
     h[1]-=(.0032+.0092*r(412+j))*t*t;
     h[2]-=.009*pow(t,7);
     pts.push([...h,i===0?.189:i===6?.01:.64+.414*sin(t*PI)])
    }
    let colour=tint(hair,.768+.469*r(721+j));
    sweepLine(pts,10,5,.0044,.0043,colour,TRESS,[sin(a),0,cos(a)]);
    if(j%2){
     let add=pts.map(([x,y,z,d],k)=>[x+.0018*cos(k*1.21+j)+.003*sin(a),y+.0014,z+.0048*cos(a),d]);
     sweepLine(add,10,4,.00089,.00103,tint(colour,1.14),TRESS,[sin(a),0,cos(a)])
    }
   }
  }
  eachSide(s=>{
   let side=brim(s*1.192,.164,4.1);
   let q=[[s*width*.094,.151*tall,.031,.169],[s*.098*width,.127*tall,.03,.786],[...side,.91],[...brim(s*1.192,.636,4.1),.109]];
   sweepLine(q,street?5:12,street?4:7,.015,.0098,tint(hair,.891),TRESS,[s,.14,.2]);
   let count=street?2:9;
   for(let i=0;i<count;i++){
    let v=i/(count-1),knots=[];
    for(let j=0;j<=7;j++){
     let u=j/7,x=1.251+(.93*corner+13.77*v)*u;
     let y=mouthY+15.193-(9.26*v)+(5.784*v-3.432)*u-13.915*pow(u,3.274)+rn(861+i)*1.278;
     let p=pt(s*x,y,2.349+7.781*sin(PI*u)+1.27*v);
     knots.push([...p,j===0?.39:j===7?.027:.984])
    }
    sweepLine(knots,street?4:9,street?4:5,street?.006:.0034,street?.006:.0039,tint(hair,.722+.418*r(i+115)),TRESS,[0,0,1])
   }
  })
 }
}
