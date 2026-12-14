// Rigid joint rigs. Distances select a full costume, a street silhouette or a distant walking figure.
const firstWomen=['Amabel','Brea','Calla','Dancy','Elinor','Fern','Gillyn','Hella','Illyra','Jeyna','Kella','Linny','Mari','Nan','Olyssa','Palla','Rosey','Sella','Talla','Una','Wyla','Zara','Alys','Nella','Elna','Wenda','Rhea','Dorea','Kyla','Merry','Dysa','Willow','Asta','Morna'];
const firstMen=['Alban','Borys','Cedrik','Daryn','Eddin','Finch','Garth','Hugh','Ivor','Jasper','Kevan','Lem','Myles','Norren','Osney','Perryn','Quent','Ralph','Symon','Tym','Urron','Vickon','Wyl','Yoren','Rufe','Colen','Errol','Osric','Tom','Warrick','Kendall','Tobin','Jon','Bryce'];
const bynames=['Reed','Waters','Stone','the Younger','Hill','of Duskendale','Bramble','Longshanks','Salt','the Red','the Elder','of the Hook','the Tall','Greenhand','of Rosby','by the Gate','Short','of Driftmark','Crook','Fenn','Underhill'];
const cloths=[0x3b6260,0x815436,0xb5784b,0x713536,0xbd8442,0x527777,0x656a48,0x434d5f,0x747052,0x87575f,0x44524b,0x6c423a,0x245460,0x9d754f,0xb8a289,0x8a5b3d];
const headColors=[0xe6a677,0xcd8b60,0xe7a67a,0xe0a276,0xc48861,0xc88056,0x865033,0xad6944,0xf0bc91,0xe1a27a,0x99563a,0xdd8f69];
const hairColors=[0x322521,0x271b16,0x73371d,0x4a3022,0x593528,0x523424,0xa97936,0x99633c,0x6e5141,0x231a18,0x9d9081,0x30211b,0x40271d];
const movingRoles=['Baker','Clerk','Apprentice','Tailor','Sailor','Potter','Fisher','Mender','Shopper','Water carrier','Carter','Merchant','Cooper','Mason','Clothier','Washerwoman','Messenger','Gold cloak','Labourer','Porter','Greengrocer'];
const workfolk=/Baker|Smith|Greengrocer|Fisher|Potter|Draper|Cook|Innkeeper|Fishmonger|Wine|Vintner|Spice|Tanner|Gaoler|Cooper/;
const rigCache=new Map();
function assignFace(o,i){
 fixed(o.seed,()=>{
  let guard=/guard|cloak|Gaoler/.test(o.role),rich=/Courtier|Merchant|Captain|Herald|Steward|Wisdom|Draper/.test(o.role);
  let woman=/Septa|Handmaid|Washerwoman/.test(o.role)||['Marra','Beth','Sella','Tansy','Lady Elyra','Talla','Pella','Mella','Dilly','Bessa','Netty','Lysa','Dalla','Ellyn','Janna','Lady Melarra','Minna','Tora','Cress','Gwen','Liris','Nella Rose','Adel','Lady Mabel','Elia','Wenna','Lady Cerys','Lady Mora','Ysme'].includes(o.name);
  if(!o.name&&!woman&&!guard&&!/Septon|Keeper|Groom|Smith|Mason|Porter|Labourer|Scribe|Wisdom|Steward|Gaoler/.test(o.role))woman=odds(.47);
  if(!o.name)o.name=pick(woman?firstWomen:firstMen)+(odds(.33)?' '+pick(bynames):'');
  let cloth=pick(cloths),trim=pick(cloths),skin=pick(headColors),hair=pick(hairColors),shoes=pick([0x38271f,0x4c3427,0x58382c,0x352b28]);
  let gown=woman||/Septon|Scribe|Courtier|Wisdom|Clerk/.test(o.role);
  if(guard){cloth=o.role==='Kingsguard'?0xe1d7bf:0x434040;trim=o.role==='Kingsguard'?0xf3e7c6:0xd89b32}
  if(/Sept/.test(o.role)){cloth=0xd9c9ae;trim=0x7d8580}
  if(o.role==='Courtier')cloth=pick([0x733451,0x195759,0x4b4259,0x912633]);
  o.look={guard,woman,rich,gown,cloth,trim,skin,hair,shoes,apron:workfolk.test(o.role),hat:guard?6:/Sept/.test(o.role)?4:odds(rich?.29:.37)?ri(1,3):woman&&odds(.26)?5:0,
   size:roll(.93,1.069)*(woman?.969:1)*(guard?1.052:1),build:roll(.935,1.145),beard:!woman&&odds(.52),pack:!guard&&(o.route&&odds(.43)||/Porter|Water carrier|Messenger/.test(o.role)),template:i%57,age:ri(0,4)};
  o.id=i;setVisage(o);o.base=o.a;o.theta=o.a;o.lookAt=0;o.tempo=roll(.82,1.28);o.phase=roll(0,TAU);o.walk=0;o.bob=0;o.wait=0;o.focus=false
 })
}
// Local segment transforms. Each joint is posed around an anatomical pivot.
function pose(M,x,y,z,a=0,b=0,c=0){
 let cy=cos(a),sy=sin(a),cx=cos(b),sx=sin(b),cz=cos(c),sz=sin(c);
 let A=[cy*cz+sy*sx*sz,cx*sz,cy*sx*sz-sy*cz,sy*sx*cz-cy*sz,cx*cz,sy*sz+cy*sx*cz,sy*cx,-sx,cy*cx,x,y,z];
 if(!M)return A;
 let B=[];
 for(let k=0;k<12;k+=3)for(let t=0;t<3;t++)B.push(M[t]*A[k]+M[t+3]*A[k+1]+M[t+6]*A[k+2]+(k===9?M[9+t]:0));
 return B
}
function model(fn,level=0){
 let m=mesh;mesh=new Mesh(level,256);fn();const obj=mesh;mesh=m;return obj
}
// Average neighboring normals on curved pieces of a rig. Keep hard edges on trim and collars.
function softenRig(obj,factor=.86){
 const groups=new Map(),f=obj.f,B=obj.b;
 for(let i=0;i<obj.n;i++){
  let k=i*7,p=i*28+20;
  if(B[p+3]!==0&&B[p+3]!==30)continue;
  let key=(round(f[k]*1e4)+33000)*4294967296+(round(f[k+1]*1e4)+33000)*65536+round(f[k+2]*1e4)+33000;
  let g=groups.get(key);
  if(!g)groups.set(key,g=[]);
  g.push([p,B[p]-128,B[p+1]-128,B[p+2]-128])
 }
 for(let g of groups.values())for(let [p,x,y,z] of g){
  let a=x,b=y,c=z;
  for(let h of g)if(p!==h[0]&&h[1]*x+h[2]*y+h[3]*z>7300){a+=h[1];b+=h[2];c+=h[3]}
  let k=126/(sqrt(a*a+b*b+c*c)||1);
  B[p]=128+mix(x,a*k,factor);B[p+1]=128+mix(y,b*k,factor);B[p+2]=128+mix(z,c*k,factor)
 }
 return obj
}
function instance(o,M,L=mesh){
 const n=L.n,k0=L.t;
 let F=o.f,B=o.b;
 const inv=1/(Math.hypot(M[0],M[1],M[2])||1);
 if((o.n+n)*7>L.f.length){let b=L.b;L.init(max(2*L.n,o.n+n+128));L.b.set(b)}
 if(o.t+k0>L.i.length){let a=L.i;L.i=new Uint32Array(max(k0+o.t+256,L.i.length*2));L.i.set(a)}
 const V=L.f,C=L.b;
 for(let j=0,t=n*7;j<o.n*7;j+=7,t+=7){
  let x=F[j],y=F[j+1],z=F[j+2];
  V[t]=M[0]*x+M[3]*y+M[6]*z+M[9];V[t+1]=M[1]*x+M[4]*y+M[7]*z+M[10];V[t+2]=M[2]*x+M[5]*y+M[8]*z+M[11];
  V[t+3]=F[j+3];V[t+4]=F[j+4];
  let b=j*4+20,d=t*4+20;
  let u=B[b]-128,v=B[b+1]-128,w=B[b+2]-128;
  C[d]=128+(M[0]*u+M[3]*v+M[6]*w)*inv;C[d+1]=128+(M[1]*u+M[4]*v+M[7]*w)*inv;C[d+2]=128+(M[2]*u+M[5]*v+M[8]*w)*inv;
  C[d+3]=B[b+3];C[d+4]=B[b+4];C[d+5]=B[b+5];C[d+6]=B[b+6];C[d+7]=B[b+7]
 }
 for(let j=0;j<o.t;j++)L.i[k0+j]=n+o.i[j];
 L.t+=o.t;L.n+=o.n
}
function buildHead(A,lod){
 if(lod===0){
  sculptFace(A);dresser(A);headDress(A);return
 }
 if(lod===2){farHead(A);return}
 // Median level keeps the same landmarks and eyelids. Shave subdivision
 // where it is least visible. Use a reduced number of continuous lock sweeps.
 sculptFace(A,true);dresser(A,true);hoodAtDistance(A,false)
}
function hoodAtDistance(A,far){
 let {hat,rich,cloth,trim,guard}=A;
 let n=far?7:16;
 if(hat===1||hat===3){
  let watch=hat===1,c=watch?blend(trim,cloth,.14):blend(trim,cloth,.38);
  let m=watch?.148:.179;
  cutForm([[.192,.128,.143,0,0],[.218,.15,.166,0,0],[.242,m,m*1.024,-.014,-.006],[.303,m*.829,m*.823,-.021,-.024],[.357,.009,.007,-.031,-.02]],n,far?4:7,c,TWILL,(p,a,t)=>{
   p[1]+=.013*sin(a)*sin(t*PI);
   if(!watch)p[0]-=.016*t;
   return [t<.309?tint(watch?trim:cloth,.719):c,TWILL,a/TAU,t,t<.324?.771:.94]
  },true);
  if(!watch&&!far){
   sweepLine([[.109,.221,.106,.314],[.124,.284,.131,.72],[.126,.336,.08,1],[.122,.38,.011,.662],[.094,.409,-.059,.04]],10,5,.024,.005,rich?0x368486:0xeed9b3,TWILL);
   ball(.108,.236,.133,.014,.014,.014,brass,5,4,GILT)
  }
 }else if(hat===2){
  frustum(0,.192,0,.267,.035,.146,n,0xc69454,TWILL);
  frustum(0,.228,0,.144,.093,.106,n,0xd7ad60,TWILL,1);
  drum(0,.223,0,.15,.025,n,trim,TWILL,0)
 }else if(hat===4||hat===5){
  let c=hat===5?0xf2dbb6:0xf7f2dc;
  cutForm([[.204,.141,.151,-.003],[.23,.154,.154,-.016],[.308,.113,.14,-.027],[.354,.004,.005,-.044]],n,far?3:6,c,TWILL);
  if(far)eachSide(k=>rod([k*.109,.251,0],[k*.139,-.083,-.034],.05,c,5,.07,TWILL,3));
  else drum(0,.197,.002,.143,.01,n,0xbd9356,GILT,0)
 }else if(hat===6||guard){
  const steel=cloth===0xe1d7bf?0xc4bb9e:0x777d7b;
  cutForm([[.17,.147,.156,0],[.23,.149,.153,-.004],[.285,.126,.132,-.009],[.344,.057,.069,-.008],[.357,.008,.013,0]],n,far?4:7,steel,GILT);
  if(!far){drum(0,.21,0,.154,.012,n,bronze,GILT,0);drum(0,.177,0,.156,.014,n,brass,GILT,0)}
  eachSide(k=>{rod([k*.127,.199,.012],[k*.112,.062,.041],.035,steel,far?4:6,.033,GILT)});
  box(0,.126,.139,.019,.109,.023,brass,GILT)
 }
}
function farHead(A){
 let {width:W,tall:H,jaw:J,style}=facialStructure(A);
 let hair=A.hair,cap=A.hat>0;
 let n=8;
 // Six bands and a few changes of value preserve the eye line, chin and hair
 // colour at less than ten pixels of face width.
 const row=[[.009,.052*J,.095,-.033],[.046,.079*J,.111,-.065],[.107,.098,.112,-.109],[.143,.099,.085,-.122],[.162,.098,.112,-.122],[.209,.105,.106,-.127],[.26,.091,.087,-.101],[.308,.043,.026,-.041]];
 patchGrid(n,row.length-1,(u,t,i,j)=>{
  let [y,r,f,b]=row[j],a=u*TAU,c=cos(a),h=j>4||(j>1&&c<-.1);
  let beard=A.beard&&(j===0||j===1);
  if(!cap&&h)r+=.017;
  if(beard)y-=.024;
  return [[W*r*sin(a),y*H,(f+b)*.5+(f-b)*.5*c],h||beard?hair:tint(A.skin,j===3?.578:j===2?1.08:.936),h?48:30,u,t,.82]
 },true);
 if(A.woman&&!cap)ball(0,.159,-.141,.084,.07,.065,hair,6,3,TRESS);
 if(cap)hoodAtDistance(A,true)
}
function freeRack(){
 if(rigCache.size>=232){
  let last=Infinity,old;
  for(let [k,r] of rigCache)if(r.seen<last&&r.seen<frameNo){last=r.seen;old=k}
  if(old!==undefined){rigCache.get(old)?.puppet?.dispose();rigCache.delete(old)}
 }
}
function costume(o,lod){
 const A=o.look,{skin,guard,cloth,trim,woman,shoes,rich,gown,apron,pack}=A;
 let hi=lod===0,far=lod===2,n=far?5:7;
 const c=cloth,d=trim,m=guard?GILT:0,g=guard?0x817869:cloth;
 let key=o.id*3+lod;
 if(rigCache.has(key)){let cached=rigCache.get(key);cached.seen=frameNo;return cached}
 freeRack();
 const D=tailoring(o);
 let body=model(()=>{
  if(!far){tailoredBody(o,!hi);return}
  let W=A.build*(woman?.91:1);
  lathe(0,0,0,[[.718,.221*W],[.943,.169*W],[1.036,.161*W,shoes],[1.305,.205*W],[1.393,.191*W],[1.44,.107,D.neck]],7,g,m,0,.768);
  frustum(0,1.427,0,.073,.109,.063,6,skin,30);
  if(gown)lathe(0,0,0,[[.093,.313],[.169,.294,trim],[.707,.239],[.981,.181]],6,c,0,0,.941);
  if(apron)quad([-.148,.701,.181],[.148,.701,.181],[.102,1.334,.158],[-.102,1.334,.158],0xc9ae89,TWILL);
  if(D.shawl)quad([-.32,.609,-.277],[.32,.609,-.277],[.212,1.4,-.114],[-.212,1.4,-.114],trim,TWILL)
 });
 let head=model(()=>at(0,.008,.008,0,()=>buildHead(A,lod),.842));
 let legs=model(()=>{if(hi){cutHose(A,false);return}frustum(0,-.43,0,.072,.46,.103,n,tint(shoes,1.38),0,1)});
 let boots=model(()=>{
  if(hi){cutHose(A,true);return}
  frustum(0,-.38,0,.051,.401,.074,n,shoes);
  ball(0,-.397,.046,.069,.057,.139,shoes,5,3)
 });
 let sleeves=model(()=>{
  if(hi){cutSleeves(A,false,D.arms);return}
  if(!far){travellingSleeve(A,D,false);return}
  {
   let shade=guard?g:D.arms;
   frustum(0,-.31,0,.068,.356,.089,n,shade,m);
   if(!far){ball(0,.004,.001,.092,.072,.094,shade,7,4,m);frustum(0,-.275,0,.078,.04,.082,n,trim,m)}
  }
 });
 let lower=model(()=>{
  if(hi){cutSleeves(A,true,D.arms);return}
  if(!far){travellingSleeve(A,D,true);return}
  frustum(0,-.253,0,.045,.279,.067,n,apron?skin:guard?g:c,m);
  if(!far)drum(0,-.267,0,.051,.043,n,guard?brass:trim,m);
  ball(0,-.306,.009,.043, .086,.054,guard?shoes:skin,5,3);
 });

 let shoe=hi?model(()=>cutHose(A,true,true)):null;
 let outfit={body,head,legs,boots,shoe,sleeves,lower,seen:frameNo};rigCache.set(key,outfit);return outfit
}
function drawHuman(o,dist){
 let lod=detailForPerson(o,dist);
 const outfit=costume(o,lod),{body,head,legs,boots,sleeves,lower}=outfit;
 const put=lod===2?(i,m,p)=>instance(m,p):queuePuppet(outfit,o.look);
 let A=o.look,f=o.phase,walk=o.walk,y=o.y,sway=sin(time*1.77+f),breath=sin(time*2.48+o.id),moving=walk>.01;
 if(o.focus)walk=0;
 let turn=clamp(angular(atan2(cam.x-o.x,cam.z-o.z)-o.a),-.91,.91),attention=o.focus?1:dist<4&&abs(turn)<.85?1:0,tilt=attention*.28*turn;
 let yaw=o.focus?atan2(cam.x-o.x,cam.z-o.z):o.a+tilt;
 let greets=passingNod(o);
 if(greets){turn=clamp(angular(faceToward(o,o.greeting.other)-o.a),-1.06,1.06);attention=greets;yaw=o.a+.162*turn*greets}
 if(rally&&!o.focus&&!o.fielding&&!o.aimHand&&dd(o.x,o.z,-15,162)<109&&abs(o.y-3)<.59){
   const angle=atan2(rally.p[0]-o.x,rally.p[2]-o.z);
   turn=clamp(angular(angle-o.a),-1.169,1.169);attention=.938;yaw=o.a+.293*turn*(1-.64*walk)
 }
 if(o.focus){turn=0;attention=1}
 if(o.ceremony||!o.focus&&(o.aimHand||o.talking||o.exchange)){attention=0;yaw=o.a}
 let rolling=o.id===38&&!o.focus;
 if(dist<42)footContact(o.x,y+.052,o.z,yaw,(A.gown?.719:.565)*A.size,(A.gown?.759:.613)*A.size,.214);
 if(o===indigoWoman||o===printMan){dyerMove(o);if(!o.focus){yaw=o.a;attention=0;turn=0}}
 if(rolling){yaw=PI;attention=0;turn=0}
 if(o.inSet){yaw=o.a;turn=0;attention=(o===quadrille?.star ? .657 : 0)}
 let dy=-.009-walk*(.023+.051*sin(f)**2);
 let root=pose(null,o.x,y+A.size*dy,o.z,yaw,0,0);
 for(let j=0;j<9;j++)root[j]*=A.size;
 let upper=flexSpine(o,root,walk,f,breath,sway);
 if(rolling)upper=pose(pose(upper,0,.919,0,0,.206+.11*breadStroke()),0,-.919,0);
 if(o.lean&&!o.focus)upper=pose(pose(upper,0,.919,0,0,o.lean),0,-.919,0);
 put(0,body,upper);
 if(o===jeyneSedge&&unlocks.thread&&dist<14){
  let shoulder=pose(upper,-.203,1.447,.008);
  starPose(shoulder.slice(9),yaw+.89,.05,.073,0,0,1.124)
 }
 let load=dist<18?baggage(o):'';
 let speaking=o.talking||o.focus&&time<speechUntil;
 if(lod!==2)performanceFace(o,outfit.puppet,walk,f,sway,turn,attention,speaking);
 if(load==='lute'){
  instance(animal('lute',stringedLute),pose(upper,.052,1.111,.274,0,-.162,.854))
 }
 put(1,head,regard(o,upper,turn,attention,speaking,breath,sway));
 for(let s of [-1,1]){
  let foot=f+(s===1?0:PI),j=s===1?6:2;
  let [thigh,calf,shoe]=groundedStride(o,root,s,foot,walk,dy,lod===0);
  if(dist<26){
   const p=pose(shoe,0,-.429,.047);
   let h=abs(p[10]-y-.025);
   footContact(p[9],y+.021,p[11],yaw,(.179+h*.43)*A.size,(.317+h*.16)*A.size,.489*(1.-smooth(.02,.204,h)))
  }
  if(!A.gown)put(j,legs,thigh);
  put(j+1,boots,calf);
  if(outfit.shoe)put(s<0?10:11,outfit.shoe,shoe);
  const carry=load&&s===-1,playing=load==='lute';
  let [bend,elbow,side]=everydayGesture(o,s,walk,foot,load,speaking,sway);
  if(o.ceremony){
   let r=o.clasp||0;
   bend=mix(walk*.28*sin(foot)-.11,A.woman?-.709:-.548,r);elbow=mix(-.279,A.woman?-1.051:-1.013,r);side=mix(.124,A.woman?-.043:-.149,r);
   if(o.flower&&s===1){bend=-.87+.881*cos(o.flower);elbow=-.58+.42*cos(o.flower)}
  }
  if(o.holding){
   let grip=s>0;
   bend=grip?-.624:-.166;elbow=grip?-1.637:-1.21;side=grip?-.325:-.298
  }
  if(o.striking){
   bend=-.343+.192*sin(o.stroke)*s;elbow=-1.71-.13*sin(o.stroke)*s;side=-.048
  }
  if(carry){
   let flat=/letter|jug|cup|book|linen/.test(load);
   bend=(flat?-.265:-.189)+.091*walk*sin(foot);elbow=flat?-1.11:-.618;side=.179
  }
  if(o.pair&&!o.focus&&!o.inSet){
   const raised=s===o.pair.k;
   side=raised?.376:.197;bend=raised?-1.061:-.642;elbow=raised?-.622:-.537
  }
  if(playing){bend=s<0?-.33:-.42;elbow=s<0?-1.99:-1.764+.163*sin(time*13.9);side=s<0?.32:.39}
  let arm=pose(upper,s*(A.woman?.181:.203)*A.build,1.355,.002,0,bend,side*s);
  let fore=pose(arm,0,-.3,0,playing?(s<0?.072:-.932):-.185*s,elbow,playing?.04:-.062*s);
  if((o===indigoWoman||o===printMan)&&!o.focus)[arm,fore]=meetHand(A,s,upper,fore,rakeHand(o,s));
  if(rolling)[arm,fore]=meetHand(A,s,upper,fore,pinHand(s));
  if(playing)[arm,fore]=playLute(A,s,upper,f);
  if(o===pella&&s<0)[arm,fore]=silkPerch(o,A,upper,dist);
  if(o.stepHold?.[s]){
   const station=o.stepHold[s];
   if(station.weight>.0001)[arm,fore]=meetHand(A,s,upper,fore,station);
   station.contact=pose(fore,0,-.344,.009).slice(9)
  }
  if(s===(o.castLeft?-1:1)&&o.aimHand&&!o.focus)[arm,fore]=meetHand(A,s,upper,fore,o.aimHand);
  if(s<0&&lod===0){fore=fore.slice();fore[0]*=-1;fore[1]*=-1;fore[2]*=-1}
  put(j+2,sleeves,arm);put(j+3,lower,fore);
  if(o.striking||o.holding)carrySilk(o,upper,fore,s);
  if(carry&&o.client)boughtGoods(o,fore,yaw,f,walk,lod===0);
  else if(carry&&!playing)holdLoad(load,fore,yaw,f,walk,lod===0)
 }
}
function walkRoute(name,points,count,roles=movingRoles,loop=false,height=null){
 // The tip of the upper stair runs past a newly built masonry return.
 if(name==='Crown Steps'&&abs(points[0][0]-84)<.5){
  points=points.map(([x,z])=>[x+1.272,z-.489])
 }
 let dist=0,segs=[];
 for(let i=1;i<points.length;i++){
  let [x,z]=points[i-1],[X,Z]=points[i],l=hypot(X-x,Z-z);
  if(l<.01)continue;segs.push({x,z,X,Z,l,t:dist,a:atan2(X-x,Z-z)});dist+=l
 }
 if(dist<1)return;
 let route={name,len:dist,segs,loop,height};
 for(let j=0;j<count;j++){
  let o={route,t:dist*(j+roll(.07,.93))/count,x:0,y:0,z:0,speed:roll(.78,1.46),dir:odds(.5)?1:-1,lane:roll(-.81,.81),a:0,role:pick(roles),seed:ri(1,999999),wait:0};
  people.push(o);assignFace(o,people.length);updateWalker(o,0,true)
 }
}
// Each street supplies a preferred path. Predict the closest approach along
// it, then blend a lateral step and a change of pace in the path's local frame.
let lastObserverX=1e6,lastObserverZ=1e6,observerVX=0,observerVZ=0;
function predictWalkers(dt){
 const px=player.x,pz=player.z,dx=(px-lastObserverX)/dt,dz=(pz-lastObserverZ)/dt;
 lastObserverX=px;lastObserverZ=pz;
 if(dx*dx+dz*dz>22*22)observerVX=observerVZ=0;
 else{observerVX=mix(observerVX,dx,clamp(dt*16));observerVZ=mix(observerVZ,dz,clamp(dt*16))}
 const nearby=[];
 for(let o of people){
  if(dd(cam.x,cam.z,o.x,o.z)>31*31||abs(cam.y-o.y)>8){if(o.route&&o.drift){o.drift*=.96;o.pace=1}continue}
  o.vx=o.vz=0;
  if(o.route){
   const seg=o.route.segs.find(s=>o.t<=s.t+s.l)||o.route.segs.at(-1);
   o.fx=(seg.X-seg.x)/seg.l;o.fz=(seg.Z-seg.z)/seg.l;
   if(!o.focus&&!o.exchange&&o.wait<=0){
    const speed=o.speed*o.dir*(o.pace??1);
    o.vx=o.fx*speed;o.vz=o.fz*speed
   }
  }
  if(o.troupe){o.vx=o.fx*1.536;o.vz=o.fz*1.536}
  nearby.push(o)
 }
 for(let a of nearby)if(a.route&&!a.focus&&!a.exchange){
  let drift=a.drift||0,change=0,throttle=1,maxSide=a.route.watch?.64:1.42;
  function avoid(x,z,vx,vz,rad,id){
   let dx=a.x-x,dz=a.z-z,d2=dx*dx+dz*dz;
   if(d2>(id<0?146:12.25))return;
   let rx=a.vx-vx,rz=a.vz-vz,tt=clamp(-(dx*rx+dz*rz)/(rx*rx+rz*rz+.0005),0,id<0?.786:.898);
   let xx=dx+rx*tt,zz=dz+rz*tt;
   let gap=sqrt(xx*xx+zz*zz),range=sqrt(d2),side=dx*a.fz-dz*a.fx;
   if(gap>rad&&range>rad)return;
   let future=xx*a.fz-zz*a.fx;
   let turn=abs(side)>.245?side:abs(future)>.093?future:(a.id>id?1:-1);
   let risk=(1-.72*tt)*clamp(1-gap/rad);
   let close=clamp(1-range/rad);
   change+=Math.sign(turn)*max(close,risk)*(id<0?4.73:3.79);
   let advance=-(dx*a.fx+dz*a.fz)*a.dir;
   if(advance>.059&&abs(side)<.71)
    throttle=min(throttle,clamp(1-1.31*max(risk,close),.117,1));
   if(id===-1&&mount&&tt>.185)a.yieldAt=time+.74;
  }
  for(let b of nearby)if(a!==b&&!(a.toMeet&&a.crony===b)&&abs(a.y-b.y)<.769)avoid(b.x,b.z,b.vx,b.vz,.894,b.id);
  if(!player.flight&&abs(a.y-player.y)<1.46)avoid(px,pz,observerVX,observerVZ,mount?1.67:1.041,-1);
  if(rally?.play&&a.z>161&&a.z<174&&abs(a.x+15)<3.6&&abs(a.fz)>.82){
   // Clear a receiving space. The people coming through the gate take the
   // east lane. Those going down to the quay pass on the west.
   const target=a.fz*a.dir>0?-18.145:-13.425;
   const path=a.x-(a.lane+drift)*a.fz;
   maxSide=3.696;
   change+=3.9*clamp((target-path)/a.fz-a.lane-drift,-1.44,1.44);
   if(abs(a.z-handCourt[2])<2.96&&abs(a.x-handCourt[0])<1.86)throttle=min(throttle,.146)
  }
  const rate=mount&&a.yieldAt>time?3.25:rally?.play?2.286:1.63;
  let step=clamp(change-1.137*drift,-rate,rate)*dt;
  let x=a.x+a.fz*step*2,z=a.z-a.fx*step*2;
  if(obstructed(x,a.y,z,.283))step=0;
  a.drift=clamp(drift+step,-maxSide,maxSide);
  a.pace=mix(a.pace??1,throttle,min(1,dt*(throttle<1?9.7:3.2)))
 }
}
function updateWalker(o,dt,initial=false){
 let r=o.route;
 if(!r){o.walk=0;return}
 if(o.focus||o.exchange&&!initial){if(o.focus)o.walk=0;return}
 let wait=o.wait>0;if(wait)o.wait-=dt;
 let ds=wait?0:dt*o.speed*(o.pace??1);
 o.t+=ds*o.dir;
 if(o.t>r.len||o.t<0){
  if(r.loop)o.t=(o.t+r.len)%r.len;
  else {o.t=clamp(o.t,0,r.len);o.dir*=-1;o.wait=roll(1.6,5.8)}
 }
 let a=r.segs.find(s=>o.t<=s.t+s.l)||r.segs.at(-1);
 let p=(o.t-a.t)/a.l,lane=o.lane+(o.drift||0),X=mix(a.x,a.X,p)+cos(a.a)*lane,Z=mix(a.z,a.Z,p)-sin(a.a)*lane,turn=a.a+(o.dir<0?PI:0);
 if(initial){o.a=turn;o.walk=1}else if(!wait||o.wait<.61)o.a+=angular(turn-o.a)*min(1,dt*6)
 let y=r.watch?floorAt(X,Z,90):r.height??floorAt(X,Z,r.name==='Watch'?46:1e4);
 let near=dd(cam.x,cam.z,X,Z)<75**2;
 if(near||initial){
  let s=slide(X,y,Z,.26);
  if(!initial&&dd(s[0],s[1],o.x,o.z)>1.3**2&&dd(X,Z,o.x,o.z)<1.44){o.dir*=-1;o.t=clamp(o.t+o.dir*.16,0,r.len);o.wait=.36;return}
  if(abs(X-s[0])+abs(Z-s[1])<.89){X=s[0];Z=s[1]}
 }
 let stride=hypot(X-o.x,Z-o.z);
 if(!initial&&near){
  let radius=(o.yieldAt>time?3.66:2.318)*dt;
  if(stride>radius){
   let k=radius/stride;
   X=mix(o.x,X,k);Z=mix(o.z,Z,k);
   if(obstructed(X,o.y,Z,.208)){
    if(!wait){o.dir*=-1;o.wait=1.021;o.drift=0}
    X=o.x;Z=o.z
   }
  }
  ds=hypot(o.x-X,o.z-Z)
 }
 if(!initial)o.walk=mix(o.walk,clamp(ds/(dt*1.005)),min(1,dt*7));
 o.x=X;o.z=Z;o.y=r.watch?floorAt(X,Z,90):r.height??floorAt(X,Z,r.name==='Watch'?46:1e4);o.phase+=ds*5.23;
 if(!wait&&odds(.024*dt)&&!initial)o.wait=roll(.97,3.4)
}
function populate(){
 fixed(782,()=>{
  for(let o of stationary){people.push(o);assignFace(o,people.length)}
  // Truncate arterial routes at the temples, fountains and walls. Keep alleys busy at neighbourhood scale.
  const spaces=[[-164,-31,29],[33,-137,34],[83,-48,14],[-10,0,6],[-75,-84,12],[-81,84,15],[-15,144,5.4],[141,-118,14],[140,91,23]];
  for(let r of streets){
   if(r.len<15)continue;
   let intervals=[],start=null;
   for(let i=0;i<=r.len;i+=1.25){
    let t=i/r.len,x=mix(r.start[0],r.end[0],t),z=mix(r.start[1],r.end[1],t),y=floorAt(x,z);
    let ok=!spaces.some(s=>dd(x,z,s[0],s[1])<s[2]**2)&&!obstructed(x,y,z,1.14)&&y>1.2&&x<118;
    if(start===null&&ok)start=i;
    if(start!==null&&(!ok||i+1.25>r.len)){
     if(i-start>12)intervals.push([start,i-1.25]);start=null
    }
   }
   for(let [l,h] of intervals){
    let P=k=>[mix(r.start[0],r.end[0],k/r.len),mix(r.start[1],r.end[1],k/r.len)];
    walkRoute(r.name,[P(l),P(h)],max(1,floor((h-l)/(r.width>7?10:18))))
   }
  }
  walkRoute('Fishmonger’s Square',[[-15,174],[-15,151]],11);
  walkRoute('River Gate',[[-15,202],[-15,172]],8,['Merchant','Sailor','Porter','Gold cloak','Fisher','Labourer']);
  walkRoute('Quays',[[-143,204],[74,204]],33,['Merchant','Porter','Sailor','Mason','Fisher','Labourer','Sailor']);
  walkRoute('Promenade',[[-14,208],[-15,241]],5,['Merchant','Sailor','Carter']);
  walkRoute('Watch',[[98,92],[145,92]],7,['Gold cloak','Courtier','Steward','Scribe']);
  walkRoute('Throne room',[[184,91.3],[213,91.3]],4,['Petitioner','Scribe','Courtier'],false,52.14);
  walkRoute('Bailey',[[173.4,71],[173.4,108]],6,['Steward','Gold cloak','Courtier','Handmaid'],false,52.07);
  walkRoute('The Sept',[[-164,-6],[-164,-26]],5,['Septa','Worshipper','Septon','Merchant']);
  walkRoute('The Dragonpit',[[33,-100],[33,-149]],4,['Scavenger','Gold cloak','Wanderer']);
  walkRoute('The Square',[[-17,9],[-4,9]],5);
  walkRoute('Silk Road',[[122,-118],[140,-118]],4,['Clothier','Draper','Courtier']);
  walkRoute('Procession',[[100,89.32],[114,89.32]],3,['Gold cloak']);
  if(typeof createAnimals==='function')createAnimals();
  settleHouseholds();wallPatrols();
  for(let o of [...shipmates,...retainers]){stationary.push(o);people.push(o);assignFace(o,people.length)}
  addPilot();houseNeighbours();countryWork();marshalCourt();paradeFolk();hillsidePeople();waterFolk();glassmakers();openSquare();knowBySight();clothWorkers();dyersIn();gardenerIn();
  Object.assign(people.find(p=>p.id===38).look,{hat:1,trim:0xfff3d6,cloth:0x586476});
  Object.assign(people.find(p=>p.id===36).look,{hat:1,trim:0xe8dbc4,cloth:0x7e352b})
 })
}
function characterVisible(o,r=1){
 let d=view.d,x=o.x-cam.x,y=o.y+1-cam.y,z=o.z-cam.z,f=d[0]*x+d[1]*y+d[2]*z;
 return f>=-r&&abs(view.r[0]*x+view.r[2]*z)<f*view.aspect/view.zoom+2*r&&abs(view.v[0]*x+view.v[1]*y+view.v[2]*z)<f/view.zoom+2*r
}
function tickPeople(dt){
 changeShift();
 if(dt<=0)return;
 tickParade(dt);merchantsWalk(dt);supperSeconds(dt);introductions(dt);volleyStep(dt);predictWalkers(dt);grazing(dt);paceAtRail(dt);
 for(let o of people)if(o.route)updateWalker(o,dt);else if(o.pair)waltz(o);
 if(typeof tickAnimals==='function')tickAnimals(dt)
}
function animateWorld(){
 cast.length=0;travellersLights.length=0;footCount=0;
 const deep=underground(cam.x,cam.y,cam.z);
 if(audience)for(let a of audience.actors)drawHuman(a,4.67);
 for(let o of people){
  if(ceremony&&(o.nupts||o.route?.name==='North Court'||o.name==='Gerold'&&o.x>180&&o.z<25))continue;
  if(underground(o.x,o.y,o.z)!==deep)continue;
  let d2=dd(o.x,o.z,cam.x,cam.z)+(cam.y-o.y-1)**2;
  if(heldFocus&&o!==heldFocus&&d2<3.2)continue;
  if(dd(o.x,o.z,cam.x,cam.z)<.13&&abs(cam.y-o.y-1.4)<.9)continue;
  if(fitters.on&&mode==='walk'&&d2<92&&!heldFocus&&!lens){
   let r=sqrt(d2);
   askFitting(o,1,13+r);
   if(r<[4,6.52,9.5,11][quality])askFitting(o,0,17+r)
  }
  if(d2>62**2||!inSightOfPlayer(o,d2))continue;
  drawHuman(o,sqrt(d2))
 }
 if(fitters.on)sendFittings();
 if(deep){vapour.clear();if(inLair(cam.x,cam.y,cam.z))drawDen();else drawWheel();drawRoute();return}
 if(dream)drawSailwing();
 if(typeof drawAnimals==='function')drawAnimals();
 if(typeof eddies==='function')eddies()
 tokens();pondLife();lodgingObjects();northMotion();renderFish();drawWish();workingFarms();drawSkiffs();swimmingBay();doublePennants();waveFlag();drawOrbits();drawStrings();paradeHands();setClockHands();yardWildlife();animateLift();tinySailing();animateArbor();drawConduits();nightFlock()
 showExchange();showAtMeeting();displayVolley();showSailBird();drawTransfer();plunge();paintBlock();kitchenActivity();drawRoute();drawSignals();drawGateMark()
}
