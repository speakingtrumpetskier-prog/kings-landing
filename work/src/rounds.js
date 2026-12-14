// People bring different baskets and make the circuit at different speeds.
// Queue at the price board. The lane has two detours, one round the fountain
// and the other round the two friends who usually stand by the fish.
const roundTheSquare=[],saltRegulars=[],saltNames=['a sprat','pears','a split loaf','a glazed cup','a bottle of red','a bolt end','pepper'];
let countSales=0,marketElapsed=0,saltCircumference=0;
function openSquare(){
 const route=[];
 function corner(x,z,stall=null){route.push({x,z,stall})}
 function stop(n){
  let row=morningTrade[n],o=row.seller;
  o.counter=row;row.board=.689;row.turn=0;row.pending=null;
  let x=o.x+1.986*sin(o.a),z=o.z+1.986*cos(o.a);
  corner(x,z,row)
 }
 stop(0);corner(-19.878,148.94);stop(1);corner(-19.463,154.383);corner(-19.087,156.352);stop(2);
 corner(-19.119,160.246);stop(3);
 corner(-18.068,165.685);corner(-14.849,165.834);corner(-11.795,165.556);stop(7);
 corner(-10.765,160.89);stop(6);corner(-10.88,156.351);corner(-10.558,154.546);stop(5);corner(-10.153,149.118);stop(4);
 corner(-11.334,146.854);corner(-11.722,148.308);corner(-12.592,149.856);corner(-15.907,149.779);corner(-18.146,148.958);corner(-18.651,146.822);
 for(let i=0;i<route.length;i++){
  let s=route[i],e=route[(i+1)%route.length];
  s.seg=hypot(e.x-s.x,e.z-s.z);s.at=saltCircumference;saltCircumference+=s.seg;
  s.i=i;s.next=e;s.heading=atan2(e.x-s.x,e.z-s.z);
  if(!s.stall)continue;
  let o=s.stall.regular,n=s.stall.id;
  let q={o,lap:0,stop:s.at,seg:s,at:s.at,speed:.87+hash(o.id,661)*.529,turns:0,last:null,paid:0,skip:0};
  o.client=q;saltRegulars.push(q);
  o.x=s.x;o.z=s.z;o.y=floorAt(s.x,s.z);o.a=s.stall.seller.a+PI;
  startBargain(q,0);
  s.stall.pending.age=[3.843,6.267,.97,2.33,5.767,1.936,4.06,5.189][n];
 }
 for(let i=0;i<saltRegulars.length;i++)saltRegulars[i].next=saltRegulars[(i+1)%saltRegulars.length];
 roundTheSquare.push(...route)
}
function startBargain(q,visit){
 const st=q.seg.stall;
 if(st.pending)return;
 q.transaction=st;st.turn++;q.turns++;
 st.pending={q,age:0,duration:7.82+2.98*hash(q.o.id,q.turns+583),sold:false,chat:false,reply:false,seen:false}
}
function saltStep(q,dt){
 let o=q.o,s=q.seg,v=q.speed,r=q.transaction,want=0;
 let px=o.x,pz=o.z;
 if(r){
  let sale=r.pending;
  if(!r.seller.fielding)sale.age+=dt*(day===2?.712:day===3?1.127:1);
  want=r.seller.a+PI;
  if(sale.age>sale.duration){
   q.transaction=null;r.pending=null;
   r.seller.talking=false;o.talking=false;
   q.skip=hash(o.id,q.turns*119)>.697?1:0;
   q.leaveAt=.206+hash(o.id,q.turns*223)*1.81
  }
 }else if(q.leaveAt>0){
  q.leaveAt-=dt;want=s.heading
 }else{
  let gap=(q.next.at-q.at+saltCircumference)%saltCircumference;
  let remaining=s.seg-(q.at-s.at);
  let ds=dt*v*smooth(1.152,1.984,gap)*mix(1,.519,s.next.stall&&!q.skip?smooth(1.14,.042,remaining):0);
  ds=clamp(ds,0,min(remaining,max(0,gap-1.134)));
  q.at+=ds;
  let f=clamp((q.at-s.at)/s.seg);
  o.x=mix(s.x,s.next.x,f);o.z=mix(s.z,s.next.z,f);
  let a=s.next.stall&&!q.skip?s.next.stall.seller.a+PI:s.next.heading;
  want=s.heading+.533*angular(a-s.heading)*smooth(.578,1,f);
  if(remaining-ds<.0001){
   s=q.seg=s.next;q.at=s.at;
   if(s.i===0)q.lap++;
   if(s.stall){if(q.skip)q.skip--;else startBargain(q,q.turns)}
  }
 }
 let ds=hypot(o.x-px,o.z-pz);
 o.y=floorAt(o.x,o.z);o.phase+=ds*5.23;
 o.walk=mix(o.walk,clamp(ds/dt),min(1,dt*8));
 o.a+=angular(want-o.a)*min(1,dt*5.06)
}
function counterPoint(row,x,y,z){
 let p=row.seller,c=cos(p.base),s=sin(p.base);
 return [p.x+x*c+z*s,p.y+y,p.z+z*c-x*s]
}
function counterPlans(row,dt){
 let sale=row.pending,seller=row.seller;
 if(seller.fielding){row.lot=null;return}
 seller.aimHand=null;seller.lean=0;
 row.lot=null;
 if(!sale){
  row.board=mix(row.board,.689,min(1,dt*3.9));
  seller.a+=angular(seller.base+.204*sin(marketElapsed*.84+seller.id)-seller.a)*min(1,dt*2.01);
  return
 }
 seller.a+=angular(seller.base-seller.a)*min(1,dt*5.97);
 let q=sale.q,o=q.o;
 let t=sale.age*8/sale.duration;
 const k=(a,b)=>smooth(a,b,t);
 const pickUp=k(.893,1.864),push=k(2.137,3.717),lift=k(4.14,4.661),carry=k(4.63,5.812),back=k(5.731,6.788);
 const weight=k(.43,1.132)*k(4.244,3.63);
 const take=k(3.283,4.08)*k(6.232,5.746);
 row.board=.689+.573*(push-back);
 let x=mix(.366,0,pickUp)+.203*carry;
 let y=(.978+(.091*(1-pickUp)))+.215*sin(PI*pickUp)+.178*lift-.485*carry-.025*carry;
 let z=mix(.353,row.board,pickUp)+.385*carry;
 if(t>.42&&t<5.807)row.lot=counterPoint(row,x,y,z);
 let hand=counterPoint(row,x+.042+.042*push,y+.068-.075*push,z-.048-.199*push);
 if(weight>.001)seller.aimHand={hand,weight};
 seller.lean=(.157+.183*push)*weight;
 if(take>.001)o.aimHand={hand:counterPoint(row,x-.059,y+.063,z+.049),weight:take};
 o.lean=.343*take;
 seller.talking=t>.16&&t<1.35||t>4.14&&t<5.531;
 o.talking=t>1.705&&t<3.247||t>5.965&&t<7.25;
 if(!sale.sold&&t>=5.776){q.last=row.kind;q.paid++;sale.sold=true;countSales++}
}
function merchantsWalk(dt){
 marketElapsed+=dt;
 for(let q of saltRegulars){
  q.o.aimHand=null;q.o.lean=0;
  saltStep(q,dt)
 }
 for(let row of morningTrade){counterPlans(row,dt);if(!row.seller.fielding)voiceTrade(row)}
}
function localHand(upper,target){
 const d=sub(target,upper.slice(9)),q=1/(dot(upper,upper)||1);
 return [0,3,6].map(i=>q*(upper[i]*d[0]+upper[i+1]*d[1]+upper[i+2]*d[2]))
}
function meetHand(A,s,upper,fore,action){
 const target=localHand(upper,action.hand),start=localHand(upper,pose(fore,0,-.344,0).slice(9));
 let position=target.map((v,i)=>mix(start[i],v,action.weight));
 const centre=[s*(A.woman?.181:.203)*A.build,1.355,.002];
 const reach=sub(position,centre);
 if(hypot(...reach)>.636)position=plus(centre,times(unit(reach),.636));
 const pole=action.pole||[s*.98,-.732,-.28];
 return aimedArms(A,s,upper,position,pole,action.palm||[s*.48,.723,.113])
}
function trayOfGoods(){
 // The rail is 0.6 m wide. A worn raised lip and a folded square of linen.
 box(0,0,0,.493,.051,.403,0xc88b49,OAK);
 box(0,.038,0,.452,.013,.366,0xf3dab4,LINEN);
 for(let j of [-1,1]){
  box(j*.231,.041,0,.037,.053,.407,0x98572c,OAK);
  box(0,.042,j*.186,.469,.046,.035,0x995d35,OAK);
  ball(.143*j,.048,.206,.018,.019,.024,brass,6,4,GILT)
 }
}
function showExchange(){
 if(dd(cam.x,cam.z,-15,156)>65**2||cam.y>57)return;
 for(let row of morningTrade){
  const seller=row.seller;
  if(dd(cam.x,cam.z,seller.x,seller.z)>42**2)continue;
  let p=counterPoint(row,0,.926,row.board);
  instance(animal('slidingBoard',trayOfGoods),pose(null,...p,seller.base));
  if(row.lot)instance(animal('sale'+row.kind,()=>saltGoods(row.kind)),pose(null,...row.lot,seller.base))
 }
}
function marketBasket(){
 const c=0xac773e;
 frustum(0,-.466,0,.126,.233,.207,12,0xba8445,TWILL,2);
 drum(0,-.421,0,.139,.019,12,0x553425);
 for(let j=0;j<=8;j++)loop(0,-.467+j*.0296,0,.129+j*.01,j===8?.019:.007,j===4?0x815331:c,12);
 for(let j=0;j<14;j++){
  let a=j*TAU/14;
  rod([.129*sin(a),-.472,.129*cos(a)],[.214*sin(a),-.217,.214*cos(a)],.009,0xb6884b,4)
 }
 torus(0,-.217,0,.216,.012,c,13,0,0,PI)
}
function boughtGoods(o,fore,yaw,f,walk,near){
 let q=o.client;
 let wrist=pose(fore,near?-.019:0,near?-.344:-.302,near?.003:.012);
 let m=pose(null,...wrist.slice(9),yaw,.036+.077*sin(f)*walk,.044*cos(f*.5));
 instance(animal('roundBasket',marketBasket),m);
 if(q.last!==null){
  let n=pose(m,0,-.287,0,-.311);
  for(let j=0;j<9;j++)n[j]*=.768;
  instance(animal('sale'+q.last,()=>saltGoods(q.last)),n)
 }
}
