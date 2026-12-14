// Reusable architectural and household pieces. Each assembly emits actual solids.
function wedgeArc(x,y,z,r0,r1,a,b,depth,c,m=0,th=1){
 const p=(r,t,k)=>[x+cos(t)*r,y+sin(t)*r*th,z+k*depth/2];
 let u=p(r0,a,1),v=p(r1,a,1),w=p(r1,b,1),q=p(r0,b,1),U=p(r0,a,-1),V=p(r1,a,-1),W=p(r1,b,-1),Q=p(r0,b,-1);
 quad(u,v,w,q,c,m);quad(Q,W,V,U,c,m);quad(q,Q,U,u,c,m);quad(v,V,W,w,c,m);
 quad(u,U,V,v,c,m);quad(w,W,Q,q,c,m)
}
function arch(x,y,z,w,h,band,depth,c,m=0,n=13,tall=1){
 let r=w/2,H=h-r*tall;
 eachSide(s=>box(x+s*(r+band/2),y,z,band,H,depth,c,m,.73));
 for(let i=0;i<n;i++)wedgeArc(x,y+H,z,r,r+band+(i===floor(n/2)?.12*band:0),PI*i/n,PI*(i+1)/n,depth,tint(c,[.97,1,.91,.96][i%4]),m,tall)
}
function archFill(x,y,z,w,h,c,m=0,n=9,tall=1){
 let r=w/2,H=h-r*tall;
 const P=a=>[x+r*cos(a),y+H+r*tall*sin(a),z];
 panel(x,y,z,w,H,c,m,1,1);
 for(let i=0;i<n;i++){
  let a=i*PI/n,b=(i+1)*PI/n;tri([x,y+H,z],P(a),P(b),c,m,[.5,1,.5+cos(a)*.5,1-sin(a)*.5,.5+cos(b)*.5,1-sin(b)*.5])
 }
}
function gateway(x,y,z,width,height,depth,clear,h,c=WHITE,m=STONE,trim=cream,n=13,tall=1){
 // Continuous wall with an open vaulted passage.
 let r=clear*.5,H=h-r*tall,s=(width-clear)/2;
 eachSide(k=>wall(x+k*(s+r*2)/2,y,z,s,height,depth,c,m));
 solid(x,y+h,z,clear,height-h,depth);
 for(let i=0;i<n;i++){
  let a=i*PI/n,b=(i+1)*PI/n,u=x+r*cos(a),v=x+r*cos(b),j=y+H+r*tall*sin(a),k=y+H+r*tall*sin(b);
  let F=z+depth/2,B=z-depth/2;
  quad([v,k,F],[u,j,F],[u,y+height,F],[v,y+height,F],c,m,(u-v)/meter[m],(height-h)/meter[m],.9,1,(v-x)/meter[m]);
  quad([u,j,B],[v,k,B],[v,y+height,B],[u,y+height,B],c,m,(u-v)/meter[m],(height-h)/meter[m],.9,1,(v-x)/meter[m]);
  quad([v,k,B],[u,j,B],[u,j,F],[v,k,F],c,m);
 }
 box(x,y+height-.08,z,clear,.08,depth,c,m,1,47);
 arch(x,y,z,clear-.03,h,.12*clear,depth+.26,trim,STONE,n,tall);
 eachSide(k=>box(x+k*(r+clear*.07),y+H-.12,z,.22*clear,.25,depth+.45,trim,STONE))
}
function lancet(x,y,z,w,h,trim=cream,fill=0x684d31,m=GLASS,lux=0){
 archFill(x,y,z,w,h,fill,m,8,1.25);
 arch(x,y,z+.055,w,h,w*.105,.18,trim,STONE,9,1.25);
 box(x,y-.12,z+.12,w*1.43,.16,.32,trim,STONE);
 box(x,y,z+.03,.045*w,h,.08,bronze,GILT);
 box(x,y+h-.63*w,z+.07,w,.062*w,.11,bronze,GILT);
 if(lux){
  for(let k of [.3,.61])box(x,y+h*k,z+.04,w,.05,.07,brass,GILT);
  eachSide(s=>{box(x+s*w*.26,y,z+.048,.042*w,h-w*.13,.07,bronze,GILT);arch(x+s*w*.255,y+h*.52,z+.11,w*.43,h*.4,w*.04,.11,trim,0,7)});
 }
}
function pillar(x,y,z,r,h,c=cream,m=FLAGS,n=12,rich=true){
 let C=rich?brass:c,M=rich?GILT:m;
 box(x,y,z,r*3.12,.36*r,r*3.12,c,m);
 lathe(x,y,z,[[.34*r,1.48*r],[.58*r,1.48*r],[.71*r,1.13*r],[.88*r,1.25*r,C,M],[1.08*r,1.05*r],[h-1.16*r,.85*r],[h-.99*r,1.02*r,C,M],[h-.85*r,1.02*r],[h-.41*r,1.49*r],[h-.3*r,1.49*r,C,M]],n,c,m);
 box(x,y+h-.3*r,z,r*3.2,.31*r,r*3.2,c,m)
}
function pennon(x,y,z,w,h,col=wine,gold=brass,local=false){
 beam([x-w*.68,y,z],[x+w*.68,y,z],.08,bronze,GILT);
 for(let i=0;i<8;i++){
  let a=i/8-.5,b=a+.125,dep=k=>z+.09*w*cos(k*PI*5);
  let u=y-h*(1-.67*abs(a)),v=y-h*(1-.67*abs(b));
  let l=x+a*w,r=x+b*w;
  quad([l,u,dep(a)],[r,v,dep(b)],[r,y,dep(b)],[l,y,dep(a)],col,LINEN,1/8,1,.94,1,a+.5);
  quad([l,u,dep(a)+.02],[r,v,dep(b)+.02],[r,v+h*.028,dep(b)+.02],[l,u+h*.028,dep(a)+.02],gold,GILT)
 }
 if(w>=1){
  at(x,y-.4*h,z+w*.106,0,()=>{
   let R=w*.255;torus(0,0,0,R,.022*w,gold,17,GILT);
   for(let j=0;j<7;j++){let a=TAU*j/7,b=TAU*(j+3)/7;rod([sin(a)*R,cos(a)*R,0],[sin(b)*R,cos(b)*R,0],.016*w,gold,4,.016*w,GILT)}
  });
 }
}
function mast(x,y,z,h,color=wine,w=2){
 drum(x,y,z,.075,h,7,bronze,GILT);ball(x,y+h,z,.15,.2,.15,brass,7,4,GILT);
 for(let i=0;i<8;i++){
  let u=i/8,v=(i+1)/8,k=y+h-.22;
  let p=(u,t)=>[x+w*u,k-(.78-.57*u)*w*t-.11*w*u,z+.12*w*sin(u*7)];
  quad(p(u,1),p(v,1),p(v,0),p(u,0),i===1||i===6?0xffbd47:color,SILK,.125,1,1,1,u)
 }
}
function lamp(x,y,z,s=1,lit=true){
 at(x,y,z,0,()=>{
  drum(0,0,0,.17,.07,6,iron);drum(0,.06,0,.135,.32,6,0xffaf4e,FIRE);
  frustum(0,.38,0,.19,.14,.05,6,bronze,GILT);
  for(let j of [-1,1])box(.134*j,.06,0,.034,.33,.045,iron);
  if(lit)light(0,.2,.1,4.6,[1.4,.68,.24])
 },s)
}
function candle(x,y,z,h=.26,bright=false){
 drum(x,y,z,.055,h,7,0xffefcb);
 frustum(x,y+h,z,.04,.122,0,6,0xffbd60,FLAME);
 if(bright)light(x,y+h+.13,z,3,[1.5,.78,.32])
}
// A flame is a curled stack of elliptical rings. The first UV coordinate
// keeps all vertices of a single plume moving together in the vertex pass.
function lick(x,y,z,r,h,phase,bend,n=6){
 const U=[0,.17,.372,.626,.827,1],W=[.773,1,.776,.49,.249,.018];
 let pointAt=(j,a)=>{
  const u=U[j],b=sin(phase+.5+u*5.261)*r*.433*u+u*u*bend;
  return [x+cos(phase)*b+r*cos(a)*W[j],y+h*u,z+sin(phase)*b+r*.73*sin(a)*W[j]]
 };
 for(let j=0;j<5;j++)for(let i=0;i<n;i++){
  let a=i*TAU/n,b=(i+1)*TAU/n,l=pointAt(j,a),m=pointAt(j,b),q=pointAt(j+1,b),t=pointAt(j+1,a);
  tri(l,m,q,0xff8828,35,[phase,U[j],phase,U[j],phase,U[j+1]]);
  tri(l,q,t,0xff8828,35,[phase,U[j],phase,U[j+1],phase,U[j+1]])
 }
}
function fireBowl(x,y,z,s=1,lit=true){
 if(!furnishingOnly)effects.push({p:point(x,y+1.43*s,z),type:'coal',size:s*scale});
 at(x,y,z,0,()=>{
  lathe(0,0,0,[[0,.45],[.13,.45],[.23,.18],[.79,.12],[.83,.25,brass,GILT],[.95,.25],[1.26,.54],[1.33,.55,brass,GILT]],9,iron);
  drum(0,1.317,0,.45,.06,9,0x8e2b13,FIRE);
  for(let j=0;j<8;j++){
   let a=TAU*j/8,h=roll(.27,.65),u=sin(a),v=cos(a),p=a*2.215;
   detail(2,()=>{
    rod([.421*u,1.358,.421*v],[-.052*u,1.391+.033*cos(j),-.052*v],.078,j%2?0x412c24:0x622910,6,.094);
    ball(u*.354,1.436,v*.354,.041,.029,.064,j%2?0xdf2c14:0x8c2a0e,6,4,FIRE);
    lick(.259*u,1.386,.259*v,.091+.047*h,h,p,.289*sin(j*.814),5)
   })
  }
  lick(.001,1.361,-.005,.209,.649,1.723,.134,7);
  if(lit)light(0,1.7,0,7.1,[2.13,.938,.248]);
  roundSolid(0,0,0,.42,1.5)
 },s)
}
function barrel(x,y,z,s=1,hit=false){
 at(x,y,z,0,()=>{
  lathe(0,0,0,[[0,.345],[.12,.372],[.53,.415],[.86,.378],[.98,.34]],10,0xe0b488,OAK);
  for(let k of [.085,.285,.704,.89])drum(0,k,0,k<.1||k>.8?.388:.414,.055,10,0x544842,0,0);
  if(hit)roundSolid(0,0,0,.395,1)
 },s)
}
function crate(x,y,z,s=1,hit=false){
 at(x,y,z,0,()=>{
  box(0,0,0,.94,.76,.81,0xf4d2ad,OAK,.58);
  for(let k of [.01,.68])box(0,k,0,1,.08,.87,0xb89164,OAK);
  eachSide(a=>{box(a*.441,0,0,.09,.75,.88,0xbe965e,OAK);beam([-.4,.09,a*.424],[.4,.7,a*.424],.081,0xa57949)});
  if(hit)solid(0,0,0,1,.75,.86)
 },s)
}
function amphora(x,y,z,s=.7,c=0xa85c38,handles=true){
 at(x,y,z,0,()=>{
  lathe(0,0,0,[[0,.14],[.095,.16],[.54,.32],[.69,.305],[.78,.155],[.95,.118],[.97,.156],[1.02,.148]],10,c);
  drum(0,1.022,0,.105,.006,10,ink);
  if(handles)eachSide(k=>{rod([.12*k,.96,0],[.36*k,.89,0],.035,c,5);rod([.36*k,.89,0],[.27*k,.6,0],.034,c,6)})
 },s)
}
function crock(x,y,z,s,c=0x96482d){frustum(x,y,z,.17*s,.19*s,.31*s,10,c);drum(x,y+.19*s,z,.27*s,.012*s,10,0x462f1f)}
function chair(x,y,z,a=0,rich=false,stool=false){
 at(x,y,z,a,()=>{
  let c=rich?0x814832:0x926540;
  for(let k of [-1,1])eachSide(t=>box(.225*k,0,.19*t,.063,stool||t>0?.45:1.06,.065,c));
  box(0,.42,0,.56,.09,.52,c,OAK);
  if(!stool)box(0,.69,-.208,.51,.29,.076,rich?WHITE:c,rich?BROCADE:OAK);
  if(rich){box(0,.515,0,.54,.079,.5,WHITE,BROCADE);eachSide(k=>ball(.22*k,1.115,-.19,.055,.077,.055,brass,6,4,GILT))}
  solid(0,0,0,.51,.58,.45)
 })
}
function table(x,y,z,w,d,h=.83,rich=false,hit=true){
 let c=rich?0xbc926b:0xffdfb8;
 box(x,y+h-.12,z,w,.12,d,c,OAK);
 box(x,y+h-.19,z,w-.06,.071,d-.06,rich?brass:oak,rich?GILT:0);
 for(let i of [-1,1])eachSide(j=>{
  if(rich)lathe(x+i*(w*.5-.17),y,z+j*(d*.5-.14),[[0,.13],[.12,.1],[.31,.065],[h-.28,.11],[h-.17,.08]],7,0x573325);
  else box(x+i*(w*.5-.125),y,z+j*(d*.5-.108),.13,h-.18,.13,c,OAK)
 });
 if(hit)solid(x,y,z,w,h,d)
}
function feast(x,y,z,w,d,rich=false){
 for(let k=0;k<max(1,floor(w*.82));k++){
  let X=x-w*.5+.45+k*1.1;
  for(let j of [-1,1]){
   drum(X,y,z+j*(d*.5-.29),.184,.026,9,rich?brass:0xc6b8a0,rich?GILT:0);
   ball(X,y+.06,z+j*(d*.5-.29),.13,.062,.087,0xc48e45,6,4);
   frustum(X+.27,y,z+j*(d*.5-.3),.057,.16,.082,7,rich?brass:0xa06643,rich?GILT:0)
  }
 }
 if(w>=2)amphora(x+.14,y,z,.44,rich?0xa5742e:0x486756);candle(x-.33,y,z,.32,true)
}
function bookcase(x,y,z,w,h){
 box(x,y,z,w,h,.33,0xa97b51,OAK);
 let n=floor(h/.45);
 for(let j=0;j<n;j++){
  let Y=y+j*h/n;
  box(x,Y,z+.17,w,.067,.39,oak,OAK);
  for(let i=-w*.48;i<w*.43;i+=.13){
   let c=pick([0x493335,0x4b6357,0x8f4b2c,0x47241d,0x7d632e,0x825243,0x473833,0x333d47]),len=roll(.24,.39);
   box(x+i,Y+.065,z+.26,.12,len,.22,c);if(odds(.36))box(x+i,Y+.12,z+.38,.114,.022,.014,bronze,GILT)
  }
 }
 solid(x,y,z+.1,w,h,.56)
}
function bed(x,y,z,w=1.56,rich=false){
 let c=rich?wine:0x756956;
 box(x,y+.18,z,w,.26,2.24,0xb48b69,OAK);box(x,y+.41,z,w-.08,.21,2.15,0xd9bfa0,LINEN);
 box(x,y+.56,z+.29,w+.025,.15,1.62,rich?WHITE:c,rich?BROCADE:LINEN);
 for(let k of [-1,1]){
  ball(x+k*w*.228,y+.69,z-.76,w*.245,.102,.25,cream,7,4,LINEN);
  eachSide(t=>box(x+k*w/2,y,z+1.14*t,.086,rich?2.67:.81,.09,0xbd986f,OAK));
  if(rich){box(x+k*w*.52,y+.4,z-.75,.07,2.16,.63,WHITE,BROCADE);box(x+k*w*.52,y+.4,z+.9,.07,2.16,.42,WHITE,BROCADE)}
 }
 box(x,y+.2,z-1.12,w,1.02,.1,rich?WHITE:oak,rich?BROCADE:OAK);
 if(rich){box(x,y+2.56,z,w+.25,.17,2.47,WHITE,BROCADE);box(x,y+2.48,z,w+.3,.08,2.52,brass,GILT)}
 solid(x,y,z,w+.08,.74,2.4)
}
function rug(x,y,z,w,d,rich=false){
 carpet(x,y+.013,z,w,d,rich?0x592123:0x622a22);carpet(x,y+.018,z,w-.085,d-.085,brass,GILT);
 carpet(x,y+.022,z,w-.15,d-.15,rich?WHITE:0xccaa74,BROCADE);
 if(w>2&&d>2)carpet(x,y+.027,z,min(w,d)*.58,min(w,d)*.58,WHITE,FLOW,1,1)
}
function fountain(x,y,z,s=1,statue=false){
 at(x,y,z,0,()=>{
  roundSolid(0,0,0,2.55,1.2);drum(0,-.2,0,2.92,.36,16,ivory,STONE);drum(0,.16,0,2.53,.54,16,cream,STONE);
  drum(0,.705,0,2.32,.012,20,WHITE,POOL);
  loop(0,.736,0,2.46,.145,ivory,16,FLAGS);
  lathe(0,.71,0,[[0,.7],[.15,.73],[.27,.52],[.96,.35],[1.13,.55],[1.3,1.36],[1.46,1.43],[1.52,1.4,brass,GILT]],16,ivory,STONE);
  drum(0,2.24,0,1.29,.01,16,WHITE,POOL);
  if(statue){
   pillar(0,2.23,0,.5,2.1,ivory);
   frustum(0,4.28,0,.63,1.4,.29,10,0x81988b,GILT);
   ball(0,5.91,0,.39,.54,.275,0x849388,9,6,GILT);
   ball(0,6.55,0,.223,.34,.24,0x879b87,9,5,GILT);
   eachSide(k=>rod([k*.29,6,0],[k*.78,5.64,.24],.178,0x93a08b,8,.12,GILT));
   drum(0,6.72,0,.24,.13,12,brass,GILT)
  }else lathe(0,2.22,0,[[0,.29],[.62,.18],[.78,.64],[.91,.69],[1,.3],[1.45,.11]],10,cream,STONE);
  around(0,0,0,0,8,()=>{
   for(let j=0;j<7;j++){
    let p=k=>[0,2.24+.71*k-2.22*k*k,1.34+.82*k];
    rod(p(j/7),p((j+1)/7),.027,0x9bc8ce,4,.035,GILT)
   }
  });effects.push({p:point(0,1.2,0),type:'water',size:scale})
 },s)
}
function tree(x,y,z,s=1,kind=0,hit=true){
 at(x,y,z,0,()=>{
  const bark=kind===3?0x8b725b:0x664536;
  if(hit)roundSolid(0,0,0,.32,3);
  frustum(0,-.36,0,.37,3.35,.174,8,bark,OAK);
  if(hit)detail(3,()=>rootCrown(kind===3));
  let arbor=plantRecord(0,0,0,kind===1?'spire':kind===3?'weir':'fruit',0x47602e);
  if(kind===1){
   for(let i=0;i<4;i++)leafMass(0,2.1+i*1.24,0,1.04-i*.158,1.95,1-i*.14,[0x253f30,0x2d4a31,0x3b5531,0x506428][i],8,5,FOLIAGE,.21);
  }else{
   const colors=kind===2?[0xaa3922,0xdb8028,0xb7a037,0xa65f22]:kind===3?[0x405829,0x515625,0x7b7629,0x7c8931]:[0x485b25,0x616b29,0x6f7f32,0x8c8a43,0x879747];
   for(let i=0;i<9;i++){
    let a=i*2.4,r=roll(.75,2.26),h=roll(3.33,5.17),X=cos(a)*r,Z=sin(a)*r;
    let c=pick(colors),p=[X*.6,h-.78,Z*.6];rod([0,1.67+i*.1,0],p,.164,bark,6,.081);rod(p,[X,h,Z],.085,bark,5,.025);
    arbor.branches.push([X,h,Z,c]);
    leafMass(X,h,Z,roll(.99,1.62),roll(.92,1.56),roll(1,1.66),c,7,4,FOLIAGE,.27);
    if(targetLod===0||targetLod===1)detail(2,()=>{

     for(let j=0;j<12;j++){
      let a=j*2.4,u=roll(.74,1.48),v=roll(-.85,1.12);
      leafMass(X+u*cos(a),h+v,Z+u*sin(a),.38,.29,.42,tint(c,roll(.81,1.39)),4,2,FOLIAGE,.34)
     }
    })
   }
  }
 },s)
}
function pot(x,y,z,s=1,flower=true){
 at(x,y,z,0,()=>{
  crock(0,0,0,1.3,0xb15932);
  for(let j=0;j<12;j++){
   let a=j*2.4,h=roll(.33,.76),u=cos(a)*roll(.21,.44),v=sin(a)*.34,p=[u,h,v];
   tri([0,.16,0],[u*.65-.095,h*.83,v*.62],p,pick([0x546c37,0x6c8538,0x797836]),FOLIAGE);
   if(flower&&j%2){let c=pick([0xea9365,0xeab339,0xa22839,0xd53f4c]);cupBloom(p,.089,c,a)}
   curledLeaf([u*.36,.211,v*.32],a+.067,.963,.275,.133,0x396846,.286);
   if(flower&&j%2)rod([0,.146,0],p,.008,0x527037,4,.006)
  }
 },s)
}
function brazierWall(x,y,z,s=1){
 at(x,y,z,0,()=>{
  box(0,0,0,.16,.44,.13,iron);rod([0,.12,0],[0,.42,.46],.065,iron);
  frustum(0,.39,.47,.1,.26,.23,9,iron);
  drum(0,.627,.464,.212,.05,8,0x952708,FIRE);
  lick(0,.641,.456,.109,.392,.753,.066,5);
  for(let j=0;j<5;j++){
   let a=j*TAU/5,x=.123*sin(a),z=.472+.121*cos(a);
   lick(x,.66,z,.062,.242+.16*cos(a*4),a*4,.053*sin(a*2),4);
   rod([0,.415,.457],[1.7*x,.729,.464+.202*cos(a)],.021,bronze,5);
  }
  loop(0,.623,.47,.239,.019,brass,11);loop(0,.710,.47,.226,.015,bronze,11);
  box(0,.213,.033,.215,.416,.132,walnut,OAK);
  light(0,.86,.6,5.7,[1.96,.85,.32])
 },s)
}
function standing(x,y,z,yaw,role,name=null,lines=null,act=null){
 let p=point(x,y,z);let o={x:p[0],y:p[1],z:p[2],a:ang+yaw,role,name,lines,act,seed:ri(1,999999)};
 stationary.push(o);return o
}
function exhibit(x,y,z,title,text,extra=null){
 let p=point(x,y,z);treasures.push({x:p[0],y:p[1],z:p[2],title,text,extra})
}
function shopShade(x,y,z,w,d,c=wine,c2=0xffe5af){
 let n=ceil(w/.47);for(let j=0;j<n;j++){
  let u=x-w/2+j*w/n,v=u+w/n,k=j%2?c:c2;
  for(let i=0;i<4;i++){
   let H=t=>y-.52*t-.19*sin(PI*t);
   quad([u,H((i+1)/4),z+d*(i+1)/4],[v,H((i+1)/4),z+d*(i+1)/4],[v,H(i/4),z+d*i/4],[u,H(i/4),z+d*i/4],k,LINEN)
  }
  panel((u+v)/2,y-.79,z+d,v-u,.28,k,LINEN);
  tri([u,y-.78,z+d],[(u+v)/2,y-.91,z+d],[v,y-.78,z+d],k,LINEN)
 }
 eachSide(s=>{
  let u=x+s*(w/2-.09);
  box(u,y-3.38,z+d-.07,.078,2.98,.078,0x734023);
  rod([u,y,z],[u,y-.52,z+d],.055,oak,6)
 });
 beam([x-w/2,y-.55,z+d],[x+w/2,y-.55,z+d],.098,oak)
}
function market(x,y,z,a,type=0,color=wine,named=null,town=false){
 at(x,y,z,a,()=>{
  let w=3.48;
  shopShade(0,town&&type===0?3.53:3.14,-1.34,w,2.82,color);
  eachSide(k=>box(k*1.59,-.31,-1.31,.11,3.52,.11,0x573520));
  table(0,0,.7,w-.14,1.08,.82);panel(0,.06,1.24,w-.18,.75,color,LINEN);
  panel(0,.17,1.254,w-.18,.043,0xebc877);
  let role=['Fishmonger','Greengrocer','Baker','Potter','Vintner','Draper','Spice merchant'][type];
  let seller=standing(.06,.016,-.26,0,role,named?.[0],named?.[1],'sell');
  if(town){
   // Preserve the historical stream so the households and doors remain in place.
   for(let j=0;j<[0,57,57,12,12,7,57][type];j++)rng();
   let id=morningTrade.length;
   morningTrade.push({id,seller,kind:type,color});
   fixed(385472+id,()=>saltStand(type,color,seller))
  }else if(type===0){
   for(let i=0;i<9;i++){
    let x=-1.33+i*.324;
    ball(x,.907,.64,.12,.091,.39,i%2?0x70898b:0x999d8f,8,5,GILT);
    eachSide(s=>tri([x,.92,.32],[x+.13*s,.936,.15],[x,.912,.21],0x505959));
    ball(x+.067,.949,.921,.022,.02,.023,ink,5,3)
   }
  }else if(type===3||type===4){
   for(let i=0;i<6;i++)amphora(i*.48-1.24,.83,.53,roll(.52,.84),pick([0xab623c,0xbe8747,0x384e56,0xd7ae78]));
   for(let i=0;i<5;i++)crock(i*.5-1,.83,1,.61)
  }else if(type===5){
   for(let i=0;i<7;i++){
    let color=pick([0x723051,0x187074,0xe2a532,0x911f32]);
    rod([i*.42-1.29,.99,.22],[i*.42-1.29,.99,1.18],.165,color,10,.18,LINEN,3)
   }
  }else{
   for(let i=0;i<3;i++){
    let X=(i-1)*1.03,c=type===2?0xd79242:type===6?[0x96251e,0xe0851f,0x684530][i]:[0xd74d28,0x94a732,0xffb232][i];
    box(X,.82,.69,.99,.124,.84,0xe0bd88,OAK);
    for(let j=0;j<19;j++){
     let r=1-j/23,k=j*2.4;
     ball(X+cos(k)*r*.377,.943+j*.011,.69+sin(k)*r*.34,type===2?.17:.096,.088,.106,tint(c,roll(.83,1.12)),6,3)
    }
   }
  }
  crate(-1.18,-.08,-.94,.72,true);barrel(1.24,0,-.84,.96,true);
  if(town&&type===0)lamp(1.475,2.212,-.914,.72,true);else lamp(1.33,1.91,1.35,.71,true)
 })
}
