// Arc-length table for the carp parade. Return by the same street, with a
// broad sweep around the fountain and a short turn below the temple.
const carpStops=[[-20,-.321],[-16.83,-1.613],[-15.11,-5.6],[-10,-7.908],[-5.27,-6.24],[-2.174,-2.71],[-1.888,2.168],[-3.774,5.064],[-6.787,6.733],[-11.785,7.061],[-15.834,3.936],[-20,.856],[-25.92,-.34],[-35.46,-4.956],[-55.716,-10.145],[-61.837,-11.956],[-66.527,-11.242],[-85.671,-6.71],[-92.75,-5.17],[-99.19,-7.05],[-126.18,-17.811],[-136.06,-21.22],[-139.712,-20.15],[-141.78,-17.833],[-140.903,-14.428],[-137.792,-13.24],[-133.48,-15.45],[-129.41,-17.652],[-122.801,-16.14],[-99.19,-7.05],[-92.75,-5.17],[-85.671,-6.71],[-66.527,-11.242],[-61.837,-11.956],[-55.716,-10.145],[-35.46,-4.956],[-25.92,-.778]];
let carpTrack=[],carpLength=0;
function lineOfMarch(){
 const n=carpStops.length;
 let get=i=>carpStops[(i+n)%n],last;
 for(let i=0;i<n;i++){
  let [a,b,c,d]=[i-1,i,i+1,i+2].map(get),steps=ceil(hypot(b[0]-c[0],b[1]-c[1])*6)+12;
  for(let j=0;j<steps;j++){
   let t=j/steps;
   const point=k=>mix(b[k],c[k],t*t*(3-2*t))+.5*t*(1-t)*((1-t)*(c[k]-a[k])-t*(d[k]-b[k]));
   let x=point(0),z=point(1);
   if(last)carpLength+=hypot(x-last.x,z-last.z);
   last={x,z,h:land(x,z),d:carpLength,seg:i};carpTrack.push(last)
  }
 }
 let o=carpTrack[0];carpLength+=hypot(o.x-last.x,o.z-last.z);carpTrack.push({...o,d:carpLength})
}
function paradePoint(pos){
 let d=(pos%carpLength+carpLength)%carpLength;
 let l=0,r=carpTrack.length-1;
 while(r-l>1){let i=(l+r)>>1;if(carpTrack[i].d<d)l=i;else r=i}
 let a=carpTrack[l],b=carpTrack[r],t=(d-a.d)/(b.d-a.d);
 return {x:mix(a.x,b.x,t),y:mix(a.h,b.h,t),z:mix(a.z,b.z,t),a:atan2(b.x-a.x,b.z-a.z)}
}
const bearers=[],carpGold=0xffcd63,carpBlue=0x1d636b,carpRed=0xca3f1d,carpPaper=36;
let paradePos=27,paradeTime=0,leader,riseStart=-90,kiteColour=0,carpPulse=-1;
const festiveTones=[
 [0xe89222,0xdb431f,0xf7c450,0xc14217,0x7a2025],
 [0x4ac6bf,0x1b7e86,0xdb983a,0x197786,0x242652],
 [0xd886aa,0x902355,0xeab553,0xb13662,0x352046]
];
function paradeFolk(){
 lineOfMarch();
 fixed(16183,()=>{
  const names=['Gill Hal','Sister Esme','Kit Threepence','Nan Reed','Perro','Tilda Green','Petyr Gosling','Bree','Pulley','Marya Bell','Orlan','Ally Finch','Ced the Fair','Nessa Red','Jory Tall','Red Bean','Jasper Young','Penny Pin'];
  for(let i=0;i<names.length;i++){
   let lead=i===0||i===14,strings=i===1||i===15,banner=i>=16;
   let o={x:0,y:0,z:0,a:0,seed:8881+i*883,name:names[i],role:lead?'Drummer':strings?'Minstrel':banner?'Kite runner':'Silk bearer',troupe:true,striking:lead,holding:!lead&&!strings,flag:banner,k:i};
   people.push(o);assignFace(o,people.length);
   Object.assign(o.look,{woman:!!(i%2),gown:i===1||banner,beard:i%4===2,cloth:[0x254e58,0xa43829,0xe2a844,0x216969][i%4],trim:i%3?0xe6b758:0x962d2f,build:1.03,hat:i%3===0?2:0,pack:false,rich:true,apron:false});
   bearers.push(o)
  }
  leader=standing(-13.153,10.04,11.613,1.299,'Kite maker','Lark the Dyer','Every year we make him longer. One day his head will get to the sept while his tail’s still here. I only hope they go to the same sept.');
  people.push(leader);assignFace(leader,people.length);Object.assign(leader.look,{woman:true,beard:false,cloth:0x84362c,trim:0xd5ab3e,hat:3,gown:true,rich:true});
  tickParade(0)
 })
}
function carpSpeed(){return 1.536+.106*sin(.56*paradeTime)+.161*max(0,sin(.171*paradeTime))}
function tickParade(dt){
 if(!carpTrack.length)return;
 if(paradePos+dt*carpSpeed()>=carpLength&&(day===1||day===2)&&paradeTime-riseStart>52){riseStart=paradeTime+16.5;kiteColour=unlocks.fish||0}
 paradePos=(paradePos+dt*carpSpeed())%carpLength;
 paradeTime+=dt;
 for(let o of bearers){
  let i=o.k,off=i===0?-3.481:i===1?-1.894:i>=14?12.684+(i-14)*1.267:(i-2)*1.017;
  let p=paradePoint(paradePos-off),wobble=.067*sin(paradeTime*3.548-i*.68);
  o.a=p.a;o.x=p.x+cos(p.a)*wobble;o.z=p.z-sin(p.a)*wobble;
  o.y=land(o.x,o.z)+.023;o.phase=paradeTime*8.466-i*.964;o.walk=.889;
  o.fx=sin(p.a);o.fz=cos(p.a);
  if(o.striking||o.holding)o.stroke=paradeTime*8.466+(o.k===0?0:PI/2)
 }
}
function strikeTabor(o,upper,fore,s){
 if(s===1)instance(animal('blue tabor',()=>{
  drum(0,.802,.364,.216,.261,16,carpBlue);
  drum(0,1.048,.364,.216,.013,16,0xf0d9ab,LINEN);
  for(let y of [.809,1.044])loop(0,y,.364,.222,.018,carpGold,12,GILT);
  for(let j=0;j<16;j++){
   let pt=j=>[sin(j*PI/8)*.217,j%2?.822:1.024,.364+.217*cos(j*PI/8)];
   rod(pt(j),pt(j+1),.009,cream,5);
  }
  for(let k of [-1,1])rod([k*.159,1.414,.061],[k*.151,.95,.233],.022,0x623126,5)
 }),upper);
 instance(animal('tabor tip',()=>{
  rod([0,0,0],[0,0,.228],.011,0x573627,6);
  ball(0,0,.222,.028,.028,.028,brass,7,4)
 }),pose(upper,.13*s,1.227+.022*sin(o.stroke*s),.211,-.201*s,.316+.298*sin(o.stroke)*s,0))
}
function carrySilk(o,upper,fore,s){
 if(o.striking){strikeTabor(o,upper,fore,s);return}
 const g=pose(fore,0,-.333,.026);
 if(s<0){o.lowerPalm=g;return}
 let p=o.lowerPalm;if(!p)return;
 let x=(p[9]+g[9])*.5,z=(p[11]+g[11])*.5;
 const joint=pose(null,x,o.y,z,o.a);
 instance(animal('reed staff',()=>{
  drum(0,.024,0,.024,2.975,7,0x794627,OAK);
  for(let h of [.077,.874,1.461,2.07,2.51])drum(0,h,0,.033,.063,7,carpGold,GILT);
  drum(0,2.231,0,.045,.197,7,carpRed);
 }),joint);
 if(o.flag){
  const col=o.k===16?carpGold:carpRed;
  instance(animal('parasol'+col,()=>{
   frustum(0,2.739,0,.54,.37,.061,12,col,carpPaper);
   for(let i=0;i<12;i++){
    let x=sin(i*PI/6)*.541,z=cos(i*PI/6)*.541;
    rod([x,2.749,z],[0,3.169,0],.019,brass,5,.012,GILT);
    rod([x,2.744,z],[x,2.48,z],.019,carpRed);
    ball(x,2.443,z,.044,.076,.044,carpGold,6,4,carpPaper)
   }
   ball(0,3.184,0,.071,.136,.071,carpGold,7,4,GILT)
  }),pose(joint,0,0,0,paradeTime*1.712))
 }
}
function carpFace(){
 const red=0xea6626;
 ball(0,0,.293,.648,.643,.891,red,20,12,carpPaper);
 ball(0,-.247,.63,.547,.338,.638,carpGold,15,8,carpPaper);
 for(let s of [-1,1]){
  ball(s*.49,.183,.689,.229,.229,.225,carpGold,14,8,GILT);
  ball(s*.517,.183,.714,.222,.208,.206,0xfff2b9,14,9,carpPaper);
  ball(s*.612,.198,.782,.129,.143,.132,0x1f211c,14,7);
  ball(s*.687,.252,.85,.047,.051,.049,0xfff5d3,9,4,FIRE);
  rod([s*.431,.309,.832],[s*.666,.473,.364],.037,carpRed,9,.071);
  ball(s*.207,.114,1.126,.059,.054,.033,carpBlue,8,5);
  for(let j=0;j<4;j++)ball(s*(.65-.046*j),-.042-.09*j,.271,.031,.043,.174,carpGold,6,3,GILT);
  let pt=k=>[s*(.307+.651*sin(k*1.829)),.01-.433*sin(k*PI),1.196-1.64*k];
  for(let i=0;i<10;i++)rod(pt(i/10),pt((i+1)/10),.034-.002*i,carpGold,7,.032-.002*i,GILT)
 }
 for(let i=0;i<20;i++){
  const lip=k=>[.359*sin(k*PI/10),-.153+.172*cos(k*PI/10),1.271+.034*cos(k*PI/5)];
  rod(lip(i),lip(i+1),.059,carpRed,9,.056);
  tri(lip(i),lip(i+1),[0,-.173,1.205],0x72242a)
 }
 // Five-leaf copper crown.
 loop(0,.565,.184,.268,.047,carpGold,20,GILT);
 for(let j=0;j<5;j++){
  let a=TAU*j/5;
  let v=(a,y,r)=>[r*sin(a),y,.184+r*cos(a)];
  let b=v(a,.873,.346);
  tri(v(a-.69,.555,.287),v(a+.69,.555,.287),b,carpGold,GILT);
  rod(v(a,.532,.274),b,.024,brass,6,.014,GILT);
  ball(...b,.053,.059,.053,carpGold,8,5,FIRE)
 }
}
function ribbonFin(s,end){
 let p=(i,u)=>{
  let a=i/10,w=sin(a*PI);
  return end?[.058*cos(PI*a),.44*(a-.5)+s*u*(1.2*a+.054),-.911*u+.287*u*w-.457*a*u]:
   [s*(.346+u*(.659+.136*w)),.117-.24*a+.295*u*(a-.543),.287-.65*a-.499*u-.51*a*u]
 };
 for(let i=0;i<10;i++){
  quad(p(i,0),p(i,1),p(i+1,1),p(i+1,0),i%2?carpRed:0xe08926,carpPaper);
  rod(p(i,0),p(i,1),.016,carpGold,5,.013,GILT)
 }
}
function vertebra(i,col){
 const palette=festiveTones[col],r=.679-.012*i-.00311*i*i;
 const point=(a,t,k=0)=>[sin(a)*(r+.061*sin(t*PI)+k),cos(a)*(r+.061*sin(t*PI)+k)*1.062,.617-t*1.234];
 const n=16;for(let j=0;j<n;j++){
  let a=j*TAU/n,b=(j+1)*TAU/n;
  let mid=.5*(a+b),back=j<4||j>=12,under=j>=6&&j<10;
  let tone=under?0xfce79d:back?palette[1]:palette[0];
  for(let k=0;k<3;k++){
   let v=k/3,w=(k+1)/3;
   quad(point(a,v),point(b,v),point(b,w),point(a,w),tone,carpPaper,.262,.551,.81,1);
   let l=point(a,v+.021,.012),q=point(b,v+.021,.012),m=point(mid,w-.011,.022);
   tri(l,q,m,palette[(j+k)%3===0?2:3],carpPaper);
   if(!under&&k!==2){
    rod(point(a,v+.062,.021),m,.009,carpGold,4,.014,GILT);
    rod(point(b,v+.062,.021),m,.009,carpGold,4,.014,GILT)
   }
  }
  rod(point(a,.14,.012),point(b,.14,.012),.024,carpGold,6,.025,GILT)
 }
 if(i>0&&i<10){
  let top=[0,r+.271+.086*cos(i),-.391];
  tri([0,r*.76,.437],[0,r*.99,-.596],top,palette[1],carpPaper);
  rod([0,r*.99,.437],top,.019,carpGold,5,.011,GILT)
 }
}
function floatJoints(i){
 const t=paradeTime,q=paradePoint(paradePos-i*1.017+.326);
 let side=.084*sin(t*3.441-i*.68),lift=.096*sin(t*3.41-i*.72);
 return [q.x+cos(q.a)*side,q.y+3.113+lift,q.z-sin(q.a)*side]
}
function renderFish(){
 if(!bearers.length)return;
 const head=bearers[2],sq=dd(head.x,head.z,cam.x,cam.z)+(cam.y-head.y-3.1)**2;
 if(sq>127**2)return;
 const t=paradeTime,colour=unlocks.fish||0,bend=i=>floatJoints(i);
 for(let i=0;i<12;i++){
  let p=bend(i),v=sub(bend(i-.491),bend(i+.491)),roll=.066*sin(t*2.143-i*.462),a=atan2(v[0],v[2]),b=clamp(atan2(-v[1],hypot(v[0],v[2])),-.388,.388);
  let M=pose(null,...p,a,b,roll);
  instance(animal('vertebra'+colour+':'+i,()=>vertebra(i,colour)),M);
  if(!i)instance(animal('king of fish',carpFace),M);
  if(i===3||i===7)for(let s of [-1,1])instance(animal('pectoral'+s,()=>ribbonFin(s,false)),pose(M,0,0,0,0,0,s*.334*sin(t*4.22-i*.588)));
  if(i===11)for(let s of [-1,1])instance(animal('tail'+s,()=>ribbonFin(s,true)),pose(M,0,0,-.285,.491*sin(t*4.943),-.216*s,0));
  if(i%3===0&&sq<755)travellersLights.push({p:[p[0],p[1]-.446,p[2]],r:4.42,rgb:[[1.857,.744,.171],[.343,1.498,1.634],[1.859,.55,.866]][colour],pulse:true})
 }
}
