const wellVaultPatina=0x4b7873,wellVaultSkin=0x938271,vaultRibColor=0xc8a979,causticGold=0xc7833e;
let fillingCistern=false;
// Two intersecting barrel vaults. Both generating curves are sampled
// with a sine parameter to keep the spring line and the ribs continuous.
function groin(X,Y,Z,w,d,rise,c,edge=0){
 let n=9,R=w*.5,D=d*.5;
 at(X,Y,Z,0,()=>{
  function f(i,j){
   let a=PI*i/(2*n),b=PI*j/(2*n);
   let x=R*sin(a),z=D*sin(b);
   return [x,rise*max(cos(a),cos(b)),z]
  }
  let S=meter[STONE];
  for(let i=-n;i<n;i++)for(let j=-n;j<n;j++){
   let p=f(i,j),q=f(i+1,j),r=f(i+1,j+1),s=f(i,j+1);
   let uv=(...points)=>points.flatMap(([x,y,z])=>[x/S,z/S]);
   let hue=tint(c,.891+.092*hash(i,j));
   if(i+j===-1){
    tri(p,q,s,hue,STONE,uv(p,q,s));tri(q,r,s,hue,STONE,uv(q,r,s))
   }else{
    tri(p,q,r,hue,STONE,uv(p,q,r));tri(p,r,s,hue,STONE,uv(p,r,s))
   }
  }
  for(let a of [-1,1])for(let b of [-1,1]){
   for(let k=1;k<=n;k++){
    let A=f(k*a,k*b),B=f((k-1)*a,(k-1)*b);
    rod(A,B,k<=3?.131:.174,k%4?edge||vaultRibColor:wellVaultPatina,7,.151,STONE)
   }
  }
  lathe(0,rise-.424,0,[[0,.104],[.106,.288],[.17,.301],[.254,.433],[.43,.422]],8,causticGold,GILT)
 })
}
function basinPillar(x,z,index){
 at(x,0,z,PI/8,()=>{
  let y=1.664,h=5.42;
  let foot=index%5?0x715747:0x4d6961;
  let pale=0xdebf85;
  drum(0,y,0,1.151,.426,8,foot,STONE);
  drum(0,y+.4,0,1.084,.203,8,drainFace,FLAGS);
  lathe(0,2.252,0,[[0,.846],[.185,.856],[.318,.707],[.468,.647],[.551,.697],[.618,.595],[2.46,.544],[2.611,.627],[2.715,.591],[2.887,.786],[3.113,.893],[3.221,.967]],12,foot,STONE);
  for(let z of [2.731,2.891,4.745,5.167])drum(0,z,0,z>4.97?.844:.698,.084,12,causticGold,GILT);
  drum(0,h-.213,0,1.035,.287,8,pale,FLAGS);
  around(0,2.854,0,.523,8,()=>{
   frustum(0,0,0,.162,1.912,.139,6,pale,FLAGS,0);
   ball(0,1.886,0,.168,.176,.167,causticGold,6,3,GILT);
   tri([-.14,1.882,.123],[.153,1.882,.114],[0,2.361,.324],wellVaultPatina)
  });
  roundSolid(0,1.514,0,.981,4.11)
 })
}
function setVaultArch(x,z,w,a,h=3.526){
 at(x,5.32,z,a,()=>{
  let R=w*.5-.52;
  for(let i=0;i<15;i++){
   let lo=PI*i/15,hi=PI*(i+1)/15;
   let c=i%5===2?wellVaultPatina:vaultRibColor;
   wedgeArc(0,0,0,R,R+.468,lo,hi,.683,tint(c,roll(.885,1.039)),STONE,h/R);
   wedgeArc(0,0,0,R-.061,R+.051,lo,hi,.764,causticGold,GILT,h/R);
   // Spandrel up to the junction of the vaults.
   let q=(a,s,t)=>[R*cos(a),t?4.17:h*sin(a)+.136,s*.188];
   for(let s of [-1,1])quad(q(lo,s,0),q(hi,s,0),q(hi,s,1),q(lo,s,1),0x855945,STONE)
  }
 })
}
function grandCanopy(){
 // A single clear span over the bell. A square-to-circle transition,
 // inset bronze circles and the long chains are legible from the stairs.
 at(86,0,-88,0,()=>{
  const R=12.033,b=9.287,h=2.876;
  const ringPoint=(a,t,dh=0)=>[R*cos(a)*t,b+h*sqrt(max(0,1-t*t))+dh,R*sin(a)*t];
  let n=56;
  for(let i=0;i<n;i++){
   let a=i*TAU/n,d=a+TAU/n;
   let P=t=>{let v=R/max(abs(sin(t)),abs(cos(t)));return [v*cos(t),b,v*sin(t)]};
   let A=ringPoint(a,1),B=ringPoint(d,1);
   quad(A,P(a),P(d),B,wellVaultSkin,STONE);
   let color=i%4<2?0x905139:0xca7658;
   for(let k=0;k<9;k++){
    let q=cos(k*PI/18),r=cos((k+1)*PI/18);
    let front=ringPoint(a,q),back=ringPoint(a,r);
    quad(front,ringPoint(d,q),ringPoint(d,r),back,color,STONE);
    if(i%4===0)rod(front,back,.178,vaultRibColor,7,.164,STONE);
    if(k===2||k===6||k===8)rod(front,ringPoint(d,q),.098,causticGold,7,.098,GILT)
   }
  }
  for(let r of [R-.36,R,R+.157]){
   drum(0,b-.328,0,r,.372,n,wellVaultPatina,STONE,0);
   loop(0,b-.311,0,r,.151,vaultRibColor,n,STONE)
  }
  for(let i=0;i<28;i++){
   let a=(i+.5)*TAU/28,A=ringPoint(a,.986,-.336);
   let B=ringPoint(a,.634,-.298);
   cord(A,B,.521,.021,bronze,6);
   if(i%2===0)ball(...B,.123,.164,.123,brass,7,4,GILT)
  }
  for(let a of [0,PI/2,PI,1.5*PI])at(0,0,0,a,()=>{
   for(let i of [-1,1]){
    let p=[i*11.85,5.29,11.92],q=[i*7.99,9.249,8.121];
    rod(p,q,.392,vaultRibColor,7,.257,STONE)
   }
  });
  drum(0,11.742,0,1.83,.318,21,wellVaultPatina,FLAGS);
  loop(0,11.731,0,1.73,.082,brass,24,GILT)
 })
}
function cisternVaults(){
 const xs=[66,74,82,90,98,106],zs=[68,76,84,92,100,110];
 let i=0;
 for(let x=0;x<6;x++)for(let z=0;z<6;z++){
  let X=xs[x],U=zs[z],D=zs[z+1]-U;
  tile(X,-U);
  let atRim=x<2||x>3||z<2||z>3;
  if(atRim&&z>0)basinPillar(X,-U,i++);
  if(x<5&&(z<2||z>3||x===0||x===4))setVaultArch(X+4,-U,8,0);
  if(z<5&&(x<2||x>3||z===0||z===4))setVaultArch(X,-U-D*.5,D,PI/2);
  if(x<5&&z<5&&(x===0||x===4||z===0||z===4)){
   groin(X+4,5.471,-U-D*.5,8.097,D+.077,3.692,wellVaultSkin)
  }
 }
 tile(86,-86);grandCanopy();
 // Conceal construction seams outside the vaults.
 box(86,9.513,-72,40.092,.384,8.213,0x423c36,STONE);
 box(86,12.284,-90,40.458,.159,28.76,0x443935,STONE);
 box(86,9.513,-105,40.354,.417,10.281,0x463938,STONE);
 for(let x of [66,106])box(x,9.136,-88,.618,3.06,24.421,0x3e3328,STONE);
 for(let u of [76,100])box(86,9.131,-u,40.397,2.126,.418,0x3e3328,STONE);
 tile(86,-72);
 for(let x of [70,96]){
  arch(x,3.042,-68.351,3.411,5.661,.416,.63,vaultRibColor,STONE,13,1.077);
  box(x,8.447,-67.971,4.15,1.909,.754,basinStone,STONE);
 }
 carpet(86,poolSurface,-89,40.426,42.089,WHITE,42,10,10)
}
function reservoirLights(){
 for(let z of [-76,-84,-92,-100]){
  tile(86,z);
  for(let x of [74,98]){
   let Y=z===-76?4.841:4.031;
   at(x,Y,z,x===74?PI/2:-PI/2,()=>{
    box(0,-.581,.745,.29,.996,.179,iron);
    beam([0,-.38,.768],[0,.056,1.243],.139,bronze);
    at(0,0,1.273,0,()=>fireBowl(0,0,0,.839));
    light(0,.431,1.547,7.304,[2.91,.973,.239])
   })
  }
  if(z>-100){
   for(let x of [67,105]){
    light(x,2.268,z-3.996,6.774,[.111,.862,.902],false)
   }
  }
 }
 for(let u of [76,100]){
  tile(86,-u);
  for(let x of [82,90]){
   let s=u===76?-1:1;
   hangingLight(x,5.291,-u+s*1.058,.568,1.357);
   beam([x,5.283,-u],[x,5.298,-u+s*1.13],.117,bronze);
   light(x,4.683,-u+s*1.717,6.924,[3.128,1.258,.493])
  }
 }
}
