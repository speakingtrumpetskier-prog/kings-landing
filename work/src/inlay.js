// The cartographer's model is one two-hundredth of the playable city.
// Build a relief from the same surveyed heights, house footprints, streets,
// fortifications and approach axes. Do not add any world-scale colliders.
const atlasRatio=.005,atlasOrigin=[183,UPPER+.08+1.132,56];
let cityInlay=0,wallInlay=0;
function pearlCutter(){
 const line=0x7c461e,rim=0xf2bd5a,old=0xa56c2c;
 const rose=0xad4a32,tab=0xffedbe,sea=0x1a5f70,night=0x1e4046;
 box(0,1.063,0,5.927,.047,2.977,0x663b20,OAK);
 for(let s of [-1,1]){
  box(0,1.103,1.448*s,5.867,.054,.061,rim,GILT);
  box(s*2.888,1.103,0,.052,.054,2.871,rim,GILT);
  box(s*1.56,1.103,0,.067,.083,2.891,rim,GILT);
  box(s*2.214,1.113,0,1.236,.013,2.814,0x2a4d4b,0);
  for(let k of [-1,1]){
   box(1.654*s,1.123,1.293*k,.042,.045,.231,tab,GILT);
   drum(1.657*s,1.123,1.361*k,.069,.082,8,rim,GILT);
   ball(1.657*s,1.204,1.361*k,.049,.052,.049,k===s?0xa51d21:0x50baba,10,6,GILT)
  }
  for(let j=-40;j<=40;j++){
   let q=j/40;
   box(q*1.481,1.128,1.337*s,.0055,.006,j%5===0?.128:.058,j%5===0?tab:rim,GILT)
  }
  for(let j=-25;j<=25;j++)box(s*1.474,1.145,j*.0514,j%5===0?.078:.037,.016,.006,j%5===0?tab:rim,GILT)
 }
 box(0,1.108,0,3.067,.023,2.84,sea,0);
 detail(3,()=>{
  // Mariner's compass, with a threaded ring and inlaid points.
  function mariner(x,z,r,small=false){
   at(x,1.133,z,0,()=>{
    let p=(t,a,h=0)=>[sin(a)*r*t,h,-cos(a)*r*t];
    for(let j=0;j<32;j++){
     let a=j*TAU/32,b=(j+1)*TAU/32;
     rod(p(.968,a),p(.968,b),.005,rim,4,.005,GILT);
     rod(p(.691,a),p(.691,b),.003,tab,4,.003,GILT);
     if(j%2)continue;
     let u=!j?.992:j%8===0?.965:j%4===0?.707:.471;
     tri(p(.04,a,.012),p(.266,a-.379),p(u,a),j%8?0xead2a0:j?rim:0xb92b27,0);
     tri(p(.04,a,.012),p(u,a),p(.266,a+.379),j%8?0x28696a:0xf9e9bd,GILT)
    }
    drum(0,.01,0,r*.193,.015,13,brass,GILT);
    drum(0,.02,0,r*.129,.009,13,sea,GILT)
   })
  }
  mariner(-2.196,-.397,.531);mariner(2.204,.345,.476);
  for(let s of [-1,1]){
   for(let j=0;j<7;j++){
    let x=2.171*s,z=(.317+j*.117)*-s;
    box(x,1.134,z,.924,.006,.009,old,GILT);
    let q=x+.406*sin(3.981*j+s*1.3);
    drum(q,1.135,z,.046,.029,9,j%2?0xeed699:0xbd4334,GILT);
    for(let k of [-1,1])rod([x+.489*k,1.137,z-.046],[x+.489*k,1.137,z+.049],.008,tab,5)
   }
   for(let v of [-1,1])for(let j=0;j<27;j++){
    let z=-1.343+j*.1,x=2.201*s+v*.57;
    let diamond=(w,k)=>[x+w,1.135,z+k];
    quad(diamond(0,.032),diamond(.021,0),diamond(0,-.035),diamond(-.021,0),j%2===0?tab:rim,GILT)
   }
  }
  at(0,1.132,0,0,()=>{
   const xScale=295,zScale=257;
   const peak=(x,z)=>max(0,land(x,z));
   patchGrid(98,87,(u,v,i,j)=>{
    let x=mix(-xScale,xScale,u),z=mix(-zScale,zScale,v);
    let h=peak(x,z),city=inCity(x,z);
    let c=h<.32?0x247681:city?0xd49c5a:h>18?0x9f9652:0x597447;
    let color=blend(c,city?0xf7d88c:0xb1a869,smooth(0,57,h));
    c=tint(color,.865+hash(i,j)*.166);
    return [[x,h-.157,z],c,0,u,v,1]
   },false,true);
   const border=(a,b)=>{
    let d=hypot(b[0]-a[0],b[1]-a[1]),n=ceil(d/6);
    let r=f=>[mix(a[0],b[0],f),mix(a[1],b[1],f)];
    for(let j=0;j<n;j++){
     let [x,z]=r(j/n),[u,v]=r((j+1)/n);
     quad([x,-.47,z],[u,-.47,v],[u,peak(u,v),v],[x,peak(x,z),z],0x9f743c)
    }
   };
   for(let s of [-1,1]){
    border([-295,s*257],[295,s*257]);border([s*295,-257],[s*295,257])
   }
   function block(x,y,z,w,d,h,col,top=0xb65a21,a=0,pitch=2.167){
    at(x,y,z,a,()=>{
     box(0,-4.17,0,w,4.17+h,d,col,0,.768,48);
     let m=w*.51,n=d*.517,A=[-m,h,-n],B=[m,h,-n],C=[m,h,n],D=[-m,h,n];
     let j=[-.82*m,h+pitch,0],k=[.82*m,h+pitch,0];
     quad(A,j,k,B,tint(top,1.14));quad(C,k,j,D,tint(top,.879));
     tri(A,D,j,tint(top,.973));tri(C,B,k,top)
    })
   }
   cityInlay=0;
   for(let o of homes){
    let c=hash(o.seed,191);
    let roof=o.rich?0x287578:o.poor?0x9c4825:c>.812?0xcb7b26:c>.753?0x176976:0xb43825;
    block(o.x,o.y,o.z,o.w*1.956,o.d*1.949,o.ht,blend(0xdaa55c,tab,c),roof,o.a,min(4.49,o.d*.582));cityInlay++
   }
   for(let r of streets){
    let {x,z,a,w,len}=r,n=max(1,ceil(len/4.891));
    for(let j=0;j<n;j++){
     let u=(j/n-.5)*len,v=u+len/n;
     let g=t=>[x+t*cos(a),z-t*sin(a)],p=g(u),q=g(v);
     let k=(p[0]+q[0])*.5,l=(p[1]+q[1])*.5;
     if(abs(k)>289||abs(l)>249)continue;
     let e=(t,s)=>[t[0]+s*sin(a),peak(...t)+.373,t[1]+s*cos(a)];
     let D=min(r.width*.342,2.532);
     quad(e(p,D),e(p,-D),e(q,-D),e(q,D),0xf2d899)
    }
   }
   function roundTower(x,z,y,r,h,peaked=true,c=tab,roof=0x19565c){
    drum(x,y-4.03,z,r,h+4.03,10,c,0,1);
    drum(x,h+y-1.896,z,r*1.157,2.72,10,rim,GILT,1);
    if(peaked)frustum(x,h+y+.823,z,r*1.219,r*1.418,.31,10,roof,0,1)
   }
   wallInlay=0;
   for(let j=0;j<wallPlan.length;j++){
    let A=wallPlan[j],B=wallPlan[(j+1)%wallPlan.length];
    let n=ceil(hypot(B[0]-A[0],B[1]-A[1])/7);
    let p=t=>{let x=mix(A[0],B[0],t),z=mix(A[1],B[1],t);return [x,peak(x,z),z]};
    for(let i=0;i<n;i++){
     let a=p(i/n),b=p((i+1)/n);let u=plus(a,[0,13,0]),v=plus(b,[0,13,0]);
     beam(plus(a,[0,8,0]),plus(b,[0,8,0]),6.81,0xdeb16a,0);
     beam(u,v,2.83,0x9f5429,0);
     if(i%6===0)roundTower(a[0],a[2],a[1],4.712,15.61,true,0xefda99,rose)
    }
    wallInlay++
   }
   for(let g of gates)for(let d of [-5.77,5.77]){
    let x=g.x+cos(g.a)*d,z=g.z-sin(g.a)*d;
    roundTower(x,z,land(x,z),5.58,20.47,true,0xffffcc,rose)
   }
   // Upper and lower courts. The seven tower pins use the full-size tower plan.
   for(let [x,z,w,d,y] of [[141,91,44,122,44],[207,91,89,122,52]]){
    box(x,y-31,z,w,31,d,0xb45730,0,.82,32);
    box(x,y,z,w,1.24,d,0xecbd79);
    for(let s of [-1,1])box(x,y,z+s*61,w,12,3.8,rose)
   }
   for(let [x,z,r,h,top] of [[120,37,7.3,30,1],[120,145,7.35,25,0],[173,32,8.3,32,1],[249,35,8.52,36,1],[250.65,92,9.4,53,1],[247,148,8.21,32,0],[177,149,7.4,25,1]])roundTower(x,z,x<163?44:52,r,h,top,0xb83922,0x86302b);
   for(let [x,z,w,d,y,h,a] of [[141,128,24,22,46,18,0],[140,59,22,18,44,9,0],[183,56,22,22,52,25,0],[217,134,30,33,52,9,0],[210,92,61,33,52,33,0]])block(x,y,z,w,d,h,0xc34721,0xe88d35,a,7);
   box(120,44,92,4,12,106,rose);
   for(let z of [83,101])roundTower(117,z,44,6,19,1,rose,0x912d1c);
   for(let i=0;i<13;i++){
    const a=i*TAU/13,b=a+TAU/13;
    const r=t=>[235.54-12.183*cos(t),74.7+t/TAU*11.66,54.26-10.253*sin(t)];
    beam(r(a),r(b),3.56,rim,GILT)
   }
   for(let x of [199,222])for(let z of [40,71])drum(x,52,z,1.7,34,6,tab);
   for(let z of [41,70])block(212,86,z,31,7.2,6,0xefd798,0x117b78,0,3.19);
   for(let i=0;i<8;i++){
    let x=156.02+2.96*i;
    box(x,44,92,2.96,1.007*(i+1),9.273,i%2?tab:0xf5ca87)
   }
   for(let s of [-1,1]){
    for(let j=0;j<7;j++)box(183+j*9.109,52,92+s*15.73,2.263,24.147,3.064,0x8e251e);
    roundTower(181.92,92+s*12.23,52,3.7,27.319,true,rose,0x267173);
    for(let z of [80.3,103.5])drum(178+s*2.952,51.682,z,1.286,13,6,rim)
   }
   at(178.89,73,92,-PI*.5,()=>{
    torus(0,0,.001,5.44,.743,rim,24,GILT);
    for(let j=0;j<14;j++){
     let a=j*TAU/14,p=t=>[5.366*cos(t),5.366*sin(t),.147];
     tri([0,0,.189],p(a),p(a+TAU/14),j%2?0x2e96ad:0xf4ad32)
    }
   });
   // Visenya's Hill, the Dragonpit, the Sailmaker and lower quays.
   drum(-164,25,-31,22.8,28.81,14,tab);
   drum(-164,53.81,-31,15.346,7.57,14,0xeeb869);
   drum(-164,60.05,-31,15.652,1.03,14,brass,GILT);
   ball(-164,61.29,-31,14.212,13.614,14.212,0x287f89,24,12);
   for(let i=0;i<14;i++){
    let v=i*TAU/14;
    let r=t=>[-164+14.274*cos(t)*sin(v),61.29+13.77*sin(t),-31+14.274*cos(t)*cos(v)];
    for(let k=0;k<5;k++)rod(r(k*PI/10),r((k+1)*PI/10),.31,rim,4,.31,GILT)
   }
   drum(-164,74,-31,2.237,2.861,9,rim,GILT);
   ball(-164,77.219,-31,1.812,2.363,1.812,0xffca42,8,5,GILT);
   for(let j=0;j<7;j++){
    let a=TAU*j/7;
    roundTower(-164+22.72*sin(a),-31+22.72*cos(a),34,3.62,32.1+1.85*(j%3),1,tab,0x287586)
   }
   for(let j=0;j<18;j++){
    let a=j*TAU/18;
    at(33+32*sin(a),28,-137+32*cos(a),a,()=>box(0,0,0,10.79,9+9*noise(j,3),4.19,0xa66a37))
   }
   for(let i=0;i<7;i++){
    let a=i*.89757,l=j=>[33+29.74*cos(a)*cos(j),43+22.971*sin(j),-137+29.74*sin(a)*cos(j)];
    for(let k=0;k<(i%3===2?4:6);k++)rod(l(.172*k),l(.172*(k+1)),1.49,0x6b381c,6,1.29)
   }
   for(let s of [-1,1]){
    box(-15+s*9.22,3,157,3.7,3.43,23,0xc98131);
    for(let j=-3;j<=3;j++)box(-15+s*9.22,6.361,157+j*3.331,4.039,.401,3.332,j%3===2?0x387478:j%3===1?0xc14024:0xe5af3a)
   }
   drum(-15,3.2,144.6,3.42,1.388,13,0x226871);
   frustum(-15,4,144.6,1.1,5,.236,9,rim,GILT);
   at(...needleSite,()=>{
    frustum(0,0,0,7.114,18.34,2.946,8,0x287b72);
    ball(0,22.5,0,3.081,3.481,3.1,0x428377,10,6);
    torus(0,23,-2,5.291,.386,rim,19,GILT);
    for(let u=0;u<23;u++)rod([5.29*cos(u*TAU/23),23+5.29*sin(u*TAU/23),-2],[6.41*cos(u*TAU/23),23+6.41*sin(u*TAU/23),-2],.171,rim,4,.083,GILT);
    rod([1,17,0],[9,24,-3],1.47,0x24776a,5,1.1);
    rod([0,17,0],[-7,13,3],1.56,0x247267,5,1.05)
   });
   for(let u of [-101,-15,69,123]){
    box(u,.19,223,6,1.57,41,0x854223);
    for(let d of [-10.1,10.9]){
     let z=d>0?228:236;
     at(u+d,0,z,d>0?.13:-.07,()=>{
      lathe(0,.06,0,[[0,2.08],[2.89,5],[4,5.31]],7,0x7b3921,0,0,2.048);
      drum(0,4,0,.714,16.35,6,rim);
      tri([-.21,7,-4],[-.19,19,.41],[.25,6,9],tab)
     })
    }
   }
   // The ivory horse was there before the city. Merlon has kept its chipped ear.
   let gate=gates[0];
   at(gate.x-14,peak(gate.x-14,gate.z)+.39,gate.z,PI*.5,()=>{
    drum(0,0,0,5.927,2.166,9,tab);
    ball(0,8,0,3.13,3.29,6.77,tab,8,5);
    for(let k of [-1,1])for(let s of [-1,1])rod([2.1*k,2,4.34*s],[1.591*k,8.225,3.892*s],.812,tab,5,1.226);
    rod([0,8,4],[0,13.724,6.711],2.874,tab,7,1.638);
    ball(0,13.921,7.804,1.918,1.661,2.776,tab,7,5);
    for(let s of [-1,1])frustum(.912*s,15.144,6.491,.728,s>0?1.073:2.177,.073,6,tab);
    rod([0,8,-6],[0,3,-9],1.177,rim,5,.316)
   })
  },atlasRatio)
 })
}
