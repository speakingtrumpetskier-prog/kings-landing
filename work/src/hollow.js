// The carver's invention. The fossil is assembled from paired bones along a curved spine.
function denHall(){
 const freckle=0xc49e76,sand=0xc4ac8e,oxblood=0x843a2a,basalt=0x403c43;
 // 40 stone fans span the ceiling. The lantern high in the crown is a separate oculus.
 for(let j=0;j<40;j++){
  at(0,0,0,(j+.5)*lairStep,()=>{
   const t=Math.tan(lairStep*.5),p=(r,h,s)=>[s*r*t,h,r];
   tri([0,0,0],p(39.6,0,-1),p(39.6,0,1),j%2?0xc2a78b:0xb39b81,FLAGS,[0,12,-1,0,1,0],.91);
   let nodes=[[39.36,14.21],[36.6,19.41],[31,23.1],[23.5,27.32],[16.65,29.3],[8,30.47]];
   for(let i=1;i<nodes.length;i++){
    let [r,h]=nodes[i-1],[u,k]=nodes[i];
    quad(p(r,h,1),p(r,h,-1),p(u,k,-1),p(u,k,1),j%2?0xaa7958:0xb4876d,RED,2.26,2.71,.74,.97);
    rod([0,h-.17,r],[0,k-.17,u],.324,sand,7,.32,STONE);
    if(i===3||i===5)rod(p(u,k-.11,1),p(u,k-.11,-1),.349,sand,6,.35,STONE)
   }
   for(let [R,band,c] of [[6,.138,brass],[9,.31,oxblood],[10,.18,brass],[16,.27,basalt],[26,.25,oxblood],[27,.07,brass],[34,.47,basalt]]){
    quad(p(R,.011,-1),p(R,.011,1),p(R-band,.011,1),p(R-band,.011,-1),c,GILT)
   }
   if(j%2===0){
    pillar(0,.01,35.24,1.08,16.22,sand,STONE,10,true);roundSolid(0,0,35.24,1.29,16.31);
    box(0,15.67,35.24,3.33,1.37,3.77,freckle,STONE);
    frustum(0,16.98,35.24,2.28,2.79,1.13,8,freckle,STONE);
    if(j%10!==0&&j%10!==8){
     chainDrop(0,16.27,32.65,9.85);
     lathe(0,5.81,32.65,[[0,.11],[.31,.54],[.79,.79],[.97,.83,brass,GILT]],8,iron);
     ball(0,6.82,32.65,.71,.23,.71,0xd05012,8,4,FLAME);
     lick(0,6.91,32.68,.49,1.25,j*3.5,.176,6);
     light(0,7.26,32.2,13.94,[2.2,.957,.367])
    }
   }
  })
 }
 drum(0,30.492,0,8.25,.49,40,0xa5ebfa,FIRE);
 for(let j=0;j<20;j++){
  let a=j*TAU/20;rod([cos(a)*8,30.18,sin(a)*8],[cos(a)*3.6,29.98,sin(a)*3.6],.116,brass,5,.27,GILT)
 }
 for(let s of [-1,1])at(0,0,31.5*s,s===-1?PI:0,()=>{
  wall(0,0,0,3.63,6.11,1.58,0x9b7557,RED);
  box(0,6.04,0,4.14,.396,2.03,freckle,STONE);
  at(0,0,-.825,PI,()=>{
   archFill(0,0,0,2.35,4.76,0x201712);
   arch(0,0,0,2.35,4.76,.347,.52,freckle,STONE);
   for(let i=0;i<8;i++)box(0,.29*i,.082,2.382,.33,1.13-.13*i,0x866b57,STONE);
   for(let u of [-1,1]){lamp(u*1.392,2.494,.264,1.44,false);light(u*1.35,2.95,.75,8.1,[1.75,.86,.42])}
  })
 });
 for(let s of [-1,1]){
  fireBowl(4.87*s,.016,6.21,1.88,false);light(4.63*s,3.21,5.83,13.4,[2.4,1.16,.537]);
  light(10.61*s,5.11,-9,17.3,[.33,1.22,1.39],false)
 }
 light(0,10.64,.29,22.7,[.51,1.039,1.35],false);
 drum(0,0,0,5.087,.215,20,0x835240,RED);
 skull(0,.198,-.281,2.487);solid(0,0,5.69,3.82,2.13,2.71);
 denSkeleton();
 // The curled horn catches the sounds of the four chambers.
 lathe(0,.001,7.274,[[0,.92],[.147,.937],[.237,.68],[.277,.583,brass,GILT],[.82,.376],[.954,.628,brass,GILT],[1.09,.661,brass,GILT]],12,basalt,STONE);
 roundSolid(0,0,7.274,.59,1.21);
 ball(0,1.189,7.274,.298,.234,.298,0x90dbbc,10,6,FIRE);
 for(let j=0;j<4;j++){
  let a=j*TAU/4+.785;
  rod([.574*cos(a),1.093,7.274+.574*sin(a)],[.332*cos(a),1.58,7.274+.332*sin(a)],.095,brass,6,.03,GILT)
 }
 light(0,1.92,7.52,5.47,[.271,1.11,1.18],false);
 exhibit(0,1.31,7.53,'The carver’s dream','The creature is carved. There is a signature inside the last tooth. “Harl the Short, who dreamt that he rode upon its neck. To dream as I did, let the four pipes sound.”','dream')
}
function denSkeleton(){
 const bone=0xccb795,iv=0xebe0be;
 let line=[];
 for(let i=0;i<=46;i++){
  let t=i/46,a=1.74*PI*t,sp=.315*sin(1.5*i);
  let x=i<16?-1.37*sin(i/5):1.22*(i-16)*sin((i-16)*.098);
  let z=i<16?-2.67-i*1.083:-20.01-5.45*sin((i-16)*.168)+.234*(i-16);
  let y=1.28+4.76*exp(-((i-9)**2)/59)+.153*sin(i),r=.97*(1-.868*t)+.383*sin(min(PI,i*PI/18));
  if(i>23)r*=.72;
  let v=[x,y,z];line.push(v);
  if(i){
   let u=line[i-1];rod(u,v,r,bone,8,r*.821,STONE);
   ball(x,y,z,1.34*r,r,r,tint(bone,roll(.86,1.11)),7,4,STONE,.076);
   rod([x,y+.59*r,z],[x,y+2.46*r,z-.96*r],.511*r,iv,5,.067*r,STONE);
   if(i<19||i%2===0)roundSolid(x,0,z,max(.343,r),y+1);
  }
  if(i>4&&i<16)eachSide(s=>{
   const R=4.23-.078*(i-10)**2;
   let nodes=[v,[x+s*R*.72,y+.32,z-.49],[x+s*R,y-1.21,z-1],[x+s*R*.88,y*.46,z-1.27],[x+s*R*.4,y*.125,z-1.751]];
   for(let k=1;k<nodes.length;k++)rod(nodes[k-1],nodes[k],.335-.04*k,bone,7,.37-.065*k,STONE);
   roundSolid(x+s*R*.59,0,z-1.48,.683,2.24)
  })
 }
 eachSide(s=>{
  function drive(seq,r,t){
   for(let j=1;j<seq.length;j++){
    let k=mix(r,t,j/(seq.length-1)),p=seq[j];rod(seq[j-1],p,j===1?r:k+.08,bone,8,k,STONE);
    ball(...p,k*1.35,k*1.22,k*1.31,iv,7,4,STONE);
    if(p[1]<2.48)roundSolid(p[0],0,p[2],k*1.18,1.44)
   }
   return seq.at(-1)
  }
  let hand=drive([line[7],[s*5.41,6.63,-9.25],[s*8.81,10.26,-12.87],[s*13.11,8.65,-5.14],[s*15.39,5.74,-1.88]],.685,.461);
  for(let n=0;n<5;n++){
   let end=[s*(25.81-n*2.68),.31,3.45-n*5.34];
   drive([hand,[s*(20.477-n*1.04),4.24,-.213-n*2.152],[s*(23.417-n*1.877),1.72,1.71-n*4.21],end],.282,.074)
  }
  let heel=drive([line[15],[s*3.27,3.52,-15.2],[s*6.88,1.07,-13.31],[s*8.64,.74,-18.3]],.58,.43);
  for(let j=-1;j<=1;j++)drive([heel,[s*(9.81+.07*j),.55,-18.51+1.07*j],[s*(10.87+.074*j),.242,-18.65+j*1.38]],.31,.12)
 })
}
