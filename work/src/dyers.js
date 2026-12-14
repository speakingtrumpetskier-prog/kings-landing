// Collars, hats, aprons and sleeves carry identity across distance changes.
// Every neckline is fitted to the shirt's own cross-section before adding trim.
function tailoring(o){
 let A=o.look,c=A.cloth,t=A.trim,w=A.woman,s=A.key||o.id,n=o.name;
 let linen=blend(0xe0d2b5,t,.126),rank=A.guard?'gorget':A.rich?'chain':A.apron?'gather':'';
 if(n==='Lysa')return {cut:'storm',neck:0x984322,lace:0xd49e64,arms:0x375857,hem:t,shawl:true};
 if(n==='Una Lye')return {cut:'square',neck:0xe2d4ae,lace:0xcca164,arms:0x7a4141,hem:t,shawl:false};
 if(n==='Tansy')return {cut:'chain',neck:0x431e35,lace:0xe0bc74,arms:0x633151,hem:t};
 if(n==='Ralf of the Steps')return {cut:unlocks.seaLetters?'gather':'muffler',neck:unlocks.seaLetters?linen:0xe9a924,lace:0x916237,arms:0x344658,hem:0x83664a};
 if(n==='Pella'||n==='Mella'||A.hat===4||A.hat===5)return {cut:'fold',neck:linen,lace:t,arms:n==='Pella'?0x574350:c,hem:t};
 if(/Sailor|Fisher|Boatman|Messenger|Porter|Courier|Rider/.test(o.role))rank=hash(s,33)<.5?'storm':'muffler';
 if(/Scribe|Steward|Herald|Septon|Bailiff|Surveyor|Clerk/.test(o.role))rank='standing';
 if(!rank)rank=(w?['square','fold','standing','gather','square']:['shirt','standing','gather','shirt','muffler'])[floor(hash(s,71)*5)];
 const neck=['gather','square','fold'].includes(rank)?linen:rank==='gorget'?0x615645:rank==='chain'?tint(c,.711):rank==='standing'?blend(t,c,.47):rank==='shirt'?tint(c,.951):t;
 let arms=rank==='square'?blend(c,linen,.56):rank==='gather'?blend(c,linen,.279):rank==='chain'?blend(t,c,.594):hash(s,543)<.733?c:blend(t,c,.427);
 return {cut:rank,neck,lace:rank==='chain'||rank==='standing'&&A.rich?brass:t,arms,hem:t,shawl:!A.bride&&(A.guard||A.rich||o.role==='Messenger')}
}
function cutCollar(o,D,B,street){
 const A=o.look,cut=D.cut,skin=A.skin,w=A.build*(A.woman?.89:.976);
 const c=D.neck,b=D.lace,shoes=A.shoes;
 let N=street?16:54,H=street?4:13;
 let cover=['storm','fold','muffler'].includes(cut);
 let r=i=>hash(A.key,i+893);
 const dim=street?.7:1;
 function ring(pts,r,m,col){
  sweepLine(pts,street?max(7,floor(pts.length*.7)):pts.length,street?4:6,r,r*.847,col,m,[0,1,0])
 }
 const cord=(f,a,width,m,col,from=0,to=TAU)=>{
  let P=Array.from({length:N+1},(_,i)=>f(mix(from,to,i/N),a));
  ring(P,width,m,col)
 };
 function disc(pt,R,colour){
  let [x,y,z]=pt;
  ball(x,y,z,R,R,.008,bronze,street?6:11,street?3:6,GILT);
  if(!street){
   torus(x,y,z+.007,R*.832,.00347,b,13,GILT);
   ball(x,y,z+.011,R*.561,R*.663,.0077,colour,9,5,GILT)
  }
 }
 // Fold the fabric over a rounded neck. Front and back tracing use distinct
 // hemlines. Reach for the base of the throat, then roll over the shoulder.
 function fold(a,t){
  let ca=cos(a),sa=sin(a),front=max(0,ca),V=pow(front,4.6),angle=sin(a+.294);
  let q=.00291*cos(5*a+A.key*.213+t*5);
  let y=1.414+.052*t-.052*V*(1-t),radius=mix(.148,.069,t);
  let depth=.148*(1-t)+.077*t,free=.0;
  if(cut==='fold'){
   y-=.096*V*(1.-t);radius+=.042*(1.-t);free=.016
  }else if(cut==='storm'){
   y-=.172*pow(max(0,cos(a+.157)),2.43)*pow(1.-t,1.146)+.021*(1.-t);
   y+=.009*cos(3*a+.62)+.032*t;
   radius+=.036*(1.-t)+.021;
   depth+=.016;free=.029
  }else if(cut==='muffler'){
   let scallop=pow(max(0,cos(a-.216)),3.41);
   y=1.392+.119*t-.069*scallop*(1-t)+.016*sin(a*2+1.571);
   radius=.13-.046*t+.012*sin(t*PI)+q;
   depth=.141-.049*t;free=.033
  }else if(cut==='gather'){
   y-=.047*V*(1.-t);
   radius-=.024*(1.-t);free=.007
  }
  let ripple=.0029*sin(t*18.2+sin(a*3+t*4)*1.49+.731*sa)+q;
  if(cover)ripple*=1.943;
  let x=sa*(radius+ripple)*w,z=ca*(depth+ripple)-.003;
  // Pin the bottom of the drape just outside the fitted upper garment.
  let [bx,by,bz]=B(a,clamp(y,1.16,1.44),.011+free*(1.-t));
  let ease=smooth(1.452,1.387,y);
  if(abs(bx)>abs(x))x=mix(x,bx,ease);
  if(abs(bz)>abs(z))z=mix(z,bz,ease);
  let over=(.0031+abs(free)*.49+foldValue(t))*(1.-t);
  function foldValue(k){return .0042*sin(19*k+2.62*ca)}
  z+=ca*over+(front>0?.016:0)*V*(1.-t);
  x+=sa*(.012+.0061*ease)*(1-t);
  return [x,y,z]
 }
 if(cover||cut==='gather'){
  patchGrid(N,H,(u,t,i,j)=>{
   let a=u*TAU,p=fold(a,t);
   let tonal=.9+.106*sin(17*t+sin(a*3+t*4)*1.49)+.043*cos(a*8+t*3);
   return [p,tint(c,tonal),TWILL,u*1.64,t*.481,.89+.10*t]
  },true);
  cord(fold,0,cover?.0046:.0033,TWILL,tint(c,.69));
  if(!street)cord(fold,.137,.00256,TWILL,cover?b:tint(c,.84));
  if(cover)cord(fold,.982,.0036,TWILL,blend(c,ivory,.307));
  if(cut==='storm'||cut==='muffler'){
   const tie=cut==='storm'?.631:-.684;
   const place=fold(tie,.276);
   for(let k of [0,1]){
    const tail=(u,t)=>{
     let [a,y,z]=place,d=k?.221:.167,v=2*u-1;
     let x=a+v*(.033+.009*t)+t*(k?.041:-.083)+.006*sin(10*t+k);
     let h=y-d*t+.024*t*t*v;
     let depth=B(Math.asin(clamp(x/(.196*w),-.961,.961)),h,.031)[2];
     return [x,h,max(depth,z-.037*t)+.021*k+.009*sin(v*3.+5.1*t)+.003]
    };
    patchGrid(street?3:9,street?6:12,(u,v)=>[tail(u,v),v>.872&&v<.96?b:tint(c,.87+.117*cos(u*7.+4.9*v)),TWILL,.2*u,.43*v,.91]);
    if(!street)for(let l=0;l<11;l++){
     let p=tail(l/10,1);
     rod(p,plus(p,[.003*rn(l),-.021-.016*r(l),.007*r(l+16)]),.0026,tint(c,.917),4,.0017,TWILL)
    }
   }
   function rn(i){return r(i)*2-1}
   if(cut==='storm')disc([place[0],place[1],place[2]+.029],.0241,0x347472)
  }
  return
 }
 // Closely fitted tunics, a high collar with frog fastenings, square-cut kirtles,
 // and a short mantle that carries the heavy chain of a house officer.
 function collar(a,t){
  let s=sin(a),c=cos(a),f=pow(max(0,c),5);
  let y=1.407+.063*t-.024*f*(1.-t),w0=.144,r=.075;
  if(cut==='standing'||cut==='gorget'){
   let widen=pow(1-t,3);
   let d=widen*.049+.078+(cut==='gorget'?.017:0)+.003*cos(2*a+5*t);
   y=1.408+.112*t-.026*f*(1.-t)+.007*sin(a*2);
   return [d*s,y,(d+.012)*c-.007]
  }
  if(cut==='square'){
   y=1.402+.046*t-.127*(1.-t)*smooth(.62,.829,c);
   let p=B(a,min(y,1.441),.009);
   let v=smooth(1.377,1.448,y);
   return [mix(p[0],.066*s,v),y,mix(p[2],.079*c-.006,v)]
  }
  if(cut==='chain'){
   w0=.214;r=.073;y-=.107*pow(max(c,0),1.671)*(1.-t);y+=.026*t
  }
  if(cut==='shirt'){
   w0=.092;r=.069;y+=.005*t
  }
  let d=mix(w0,r,t),q=.004*sin(a*11.21+cos(t*4));
  return [(d+q)*s,y+(cut==='chain'?.012*s:0),(d+.009+q)*c-.006]
 }
 const colour=cut==='square'?c:cut==='gorget'?0x554c42:c;
 patchGrid(N,H,(u,t)=>[collar(u*TAU,t),colour,cut==='gorget'?0:TWILL,u,t*.347,.85+.144*t],true);
 if(cut==='chain'){
  // Alternating oval and round links lie along the actual curve of the cape.
  const f=a=>{let p=collar(a,.173);return [p[0]*1.04,p[1]+.016*abs(sin(a*3)),p[2]*1.024]};
  if(street)ring(Array.from({length:14},(_,i)=>f(-1.218+2.436*i/13)),.006,GILT,brass);
  else for(let i=0;i<=30;i++){
   let a=(i-15)*.084,p=f(a);
   at(...p,a,()=>{
    if(i%2)torus(0,0,0,.0077,.00233,brass,9,GILT);
    else ball(0,0,0,.0081,.0061,.005,0xe7cb91,7,4,GILT)
   })
  }
  disc(f(0),.0237,o.name==='Tansy'?0x6ca18c:0x902539)
 }
 if(cut==='standing')for(let i=0;i<(street?1:3);i++){
  let t=.261*i+.216,p=collar(-.26,t),q=collar(.26,t);
  rod(p,q,.00416,b,7,.004,TWILL);ball(...q,.006,.006,.006,brass,5,4,GILT)
 }
 cord(collar,cut==='square'?0:.927,.00371,cut==='chain'||cut==='gorget'?GILT:TWILL,cut==='gorget'?bronze:b);
 if(cut==='square'&&!street){
  for(let j=-10;j<=10;j++){
   let a=j*.074,p=collar(a,.088);p[2]+=.006;
   ball(...p,.0037,.0042,.0036,j%2?b:ivory,6,4,GILT)
  }
  if(o===grinder){
   // A pair of ground sample lenses hung on a cord at the throat.
   for(let side of [-1,1]){
    let [x,y,z]=[side*.018,1.306,.197];
    torus(x,y,z,.0178,.0021,brass,13,GILT);
    ball(x,y,z,.0152,.0152,.003,0x386564,9,5,GLASS);
    let q=collar(side*.791,.74);
    rod(q,[x,y+.016,z],.0027,0x633021,6,.0023,TWILL)
   }
  }
 }
}
function commonClothes(o,D,B){
 let A=o.look,{guard,gown,trim,shoes,rich,apron,cloth,pack}=A;
 let y=A.woman?1.028:1.012,w=A.build*(A.woman?.89:.975);
 let twill=guard?GILT:TWILL;
 const ring=(y,h,d,c,m=TWILL)=>{
  patchGrid(18,2,(u,v)=>[B(u*TAU,y+h*v,d),c,m,u,v*.173,.9+.084*v],true)
 };
 if(gown){
  const hem=(a,u)=>{
   let k=cos(a),s=sin(a);
   let flare=.009+.084*u+.054*u*u;
   let fold=(.012*sin(14*a+.52*u)+.009*sin(9*a+2.61*u))*(.332+1.27*u);
   return [(w*.165+flare+fold)*s,mix(y+.009,.085,u)+.016*u*u*cos(5*a),-.013-.029*u+(.129+.99*flare+fold+.037*u)*k]
  };
  patchGrid(31,7,(u,v,i,j)=>{
   let a=u*TAU,h=j===6?.924:v,p=hem(a,h);
   return [p,tint(j===7?trim:cloth,.91+.116*sin(14*a+.45*v)),TWILL,u*2,v*2,.821+.104*sin(v*2)]
  },true)
 }
 if(A.bride)bridalCape(A);
 cutCollar(o,D,B,true);
 if(guard){
  for(let i=0;i<3;i++)ring(.791+.062*i,.045,.019,bronze,GILT);
 }else if(apron){
  let c=o.role==='Smith'?0x674431:/Tanner|Fisher|Cook/.test(o.role)?0x9b7a5a:0xd8bd92;
  patchGrid(11,9,(u,t)=>{
   let k=2*u-1,s=smooth(.21,.46,t);
   let a=(.54+.51*s+.089*sin(t*5))*k,y=1.32-.716*t+.014*cos(k*6+.53)*t,p=B(a,max(y,.71),.017+.009*cos(a*9+t)*t);
   p[1]=y;p[0]*=1+.081*t;p[2]+=.03*s*t+.012;
   return [p,tint(c,.926+.068*cos(16*u)),TWILL,u,t,.959]
  });
  for(let s of [-1,1])rod(B(.447*s,1.31,.029),B(.829*s,1.417,.029),.0173,c,4,.014,TWILL)
 }else{
  for(let s of [-1,1]){
   let j=t=>B(s*(.12+smooth(.44,1,t)*.76),1.044+t*.374,.012);
   sweepLine(Array.from({length:12},(_,k)=>j(k/11)),11,4,.0106,.0098,trim,TWILL)
  }
  if(!rich&&(pack||o.role==='Courier'||hash(A.key,4222)<.73)){
   patchGrid(2,11,(u,t)=>[B(-1.124+2.163*t+(u-.5)*.224,1.011+.396*t,.026),blend(shoes,0xb0713e,.34),TWILL,u,t,.914])
  }
 }
 let leather=blend(shoes,0xb27044,.26);
 ring(y-.006,apron?.042:.064,apron?.05:.026,leather);
 box(0,y+.007,apron?.181:.15,.073,.042,.018,brass,GILT);
 box(0,y+.015,apron?.193:.161,.047,.026,.007,leather,TWILL);
 if(!rich||pack)ball(-.18*w,.925,.085,.074,.081,.069,leather,7,5,TWILL);
 if(pack){
  if(o.role==='Porter'||o.role==='Water carrier')cutForm([[.889,.069,.068,-.205],[.938,.143,.113,-.24],[1.194,.141,.125,-.23],[1.33,.054,.057,-.219]],9,6,0xa66344,TWILL);
  else {
   let c=0x977351;
   cutForm([[.88,.09,.065,-.21],[.954,.162,.089,-.211],[1.198,.165,.102,-.211],[1.31,.061,.038,-.211]],10,7,c,TWILL);
   rod([-.193,1.257,-.23],[.193,1.257,-.23],.061,blend(trim,cloth,.61),8,.061,TWILL,3)
  }
 }
 if(!A.bride&&D.shawl){
  let l=guard?1.116:.689+.167*hash(A.key,5170);
  patchGrid(13,7,(u,v)=>{
   let a=u*2-1,k=sin(a*15+.63*sin(v*6))+sin(a*31+5*v)*.31;
   let p=[a*(.194+.115*v),1.411-l*v-.046*a*a-.021*cos(a*10)*v*v,-.112-.189*v+.065*a*a-.052*sin(PI*v)+(.019+.016*v)*k];
   return [p,trim,TWILL,u,v,.83]
  })
 }
}
function travellingSleeve(A,D,lower){
 let w=A.woman?.84:.963,c=A.guard?0x756b62:D.arms,m=A.guard?GILT:TWILL;
 let bare=A.apron||A.pack;
 if(!lower){
  cutForm([[-.328,.044,.044],[-.273,.071,.067],[-.249,.089,.089],[-.179,.083,.084],[-.044,.091,.095],[.021,.082,.089],[.056,.059,.063],[.074,.006,.008]],10,10,c,m,(p,a,u)=>{
   p[0]*=w;p[2]*=w;
   return [u<.16?A.trim:c,m,a*.42,u,.876+.121*u]
  });
  if(A.guard)for(let j=0;j<3;j++){
   let x=.111-.007*j;
   frustum(0,-.006-j*.058,0,x,.078,x-.024,10,tint(c,1.24-.07*j),GILT,3)
  }
 }else{
  cutForm([[-.261,.039,.042],[-.169,.051,.052],[-.101,.058,.061],[.022,.067,.062]],9,6,bare?A.skin:c,bare?30:m);
  drum(0,bare?-.037:-.255,0,bare?.074:.055,.039,9,bare?0xeee5ce:A.guard?brass:A.trim,m);
  let colour=A.guard?A.shoes:A.skin;
  cutForm([[-.4,.011,.019,.012],[-.352,.029,.047,.009],[-.291,.032,.055,.0],[-.234,.034,.039,.0]],8,5,colour,A.guard?TWILL:30);
  rod([.01,-.298,.037],[.023,-.34,.068],.017,colour,6,.013,A.guard?TWILL:30,3)
 }
}
