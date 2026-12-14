// The Arbor, a four-stop carrier on the north face of the hall.
// The cage, the counterweight and their shadows move by equal and opposite amounts.
// The landing doors remain solid at every floor the carrier isn't serving.
const cageX=229.19,cageZ=70.899,cageW=4.486,cageD=4.329,doorX=cageX-cageW*.5,arborTop=86.36;
const stopsY=[52,flyStall,flyRoof,arborTop],stopNames=['Godswood','Minstrels’ Gallery','High Loft','The Rain House'];
const arbor={deck:null,doors:[],index:0,y:52,u:0,dest:0,from:0,moving:false,beat:0,box:null,open:true,rider:false};
const orangeWood=0xa15732,castCopper=0x77412c,deepTile=0x1f4562,canalBlue=0x23879e,marbleVein=0xfaddae;
function arborSide(i,src=1.542){
 return {x:doorX-src,z:cageZ,y:stopsY[i],name:stopNames[i]}
}
function byCarrier(x,y,z,pad=.08){
 return abs(x-cageX)<cageW*.5+pad&&abs(z-cageZ)<cageD*.5+pad&&abs(arbor.y-y)<.922
}
function carryHome(p){
 if(p.flight||!byCarrier(p.x,p.y,p.z))return null;
 const a=arborSide(arbor.index);
 return [a.x,a.y,a.z,-PI/2,0]
}
function arborSet(y,opening){
 arbor.y=y;arbor.deck.y=y;
 arbor.box.top=y-.118;arbor.bar.y=y;arbor.bar.top=y+(opening?0:1.27);
 if(opening!==arbor.open||opening&&arbor.doors[arbor.index].top>y){
  arbor.open=opening;
  for(let i=0;i<stopsY.length;i++){
   let o=arbor.doors[i];
   o.top=o.y+(i===arbor.index&&opening?0:2.12)
  }
 }
}
function carrierStart(to,p=player){
 const a=arbor;
 if(a.moving||to===a.index||to<0||to>3||!Number.isInteger(to))return false;
 const near=byCarrier(p.x,p.y,p.z);
 if(abs(p.x-doorX)<.421&&abs(p.z-cageZ)<2.182&&abs(a.y-p.y)<1.1&&!p.flight)return false;
 a.rider=near&&!p.flight;
 a.start=a.y;a.u=0;a.moving=true;a.dest=to;a.from=a.index;
 a.duration=1.524+abs(stopsY[to]-a.y)/4.573;
 a.beat=-1;arborSet(a.y,false);activeRoute=null;
 return true
}
function rideArbor(dt,p=player,sound=true){
 const a=arbor;
 if(!a.moving)return;
 const prev=a.y,U=a.u+=dt,span=a.duration,travel=clamp(U-.541,0,span),d=.921;
 const dist=s=>s<d?s*s/(2*d):s>span-d?span-d-(span-s)**2/(2*d):s-d/2;
 const y=mix(a.start,stopsY[a.dest],dist(travel)/(span-d));
 const riding=!p.flight&&byCarrier(p.x,p.y,p.z,.047);
 const stop=U>=span+1.082;
 if(stop){a.index=a.dest;a.moving=false;a.u=0;}
 arborSet(stop?stopsY[a.dest]:y,stop);
 if(riding){
  p.y+=a.y-prev;p.vy=0;p.ground=true;
  if(p===player)cam.y+=a.y-prev;
 }
 if(sound&&ac&&prefs.audio){
  const gain=clamp(1-hypot(p.x-cageX,p.z-cageZ,p.y-a.y)/30),tick=floor(abs(a.start-a.y)/.884);
  if(gain>.02&&tick!==a.beat){
   a.beat=tick;
   const pt=[cageX+(tick%2?1.87:-1.87),a.y+2.41,cageZ];
   roundSound('wood',3,.292,{pt,rate:betweenSound(.557,.794),range:31});
   if(tick%6===0)roundSound('squeak',2,.194,{pt,range:24,rate:betweenSound(.55,.77)});
   if(tick%3===1)clipSound('metal-clang',.087,{pt,range:27,rate:.613,hz:2770});
   burst(ac.currentTime+.018,116+61*(tick%3),.339,gain*.145,1.41);
   tone(101+.71*tick,ac.currentTime,.194,gain*.047,'triangle',52,.022);
   if(tick%5===2)tone(228+tick*.94,ac.currentTime,.541,gain*.021,'sine',279,.121);
  }
  if(stop&&gain>.02){
   clipSound('plank0',.497*gain,{pan:-.19,rate:.64});
   clipSound('door-close-1',.381*gain,{t:ac.currentTime+.175,pan:.32,rate:.8});
   burst(ac.currentTime+.019,92,.746,.294*gain);
   burst(ac.currentTime+.184,234,.216,.127*gain)
  }
 }
 if(stop){
  activeRoute=null;guideTick=-100;
  if(p===player&&sound&&(riding||dd(p.x,p.z,cageX,cageZ)<81&&abs(a.y-p.y)<3)){
   if(riding){unlocks.arbor=true;remember()}
   notify(stopNames[a.index],riding?'Walk out through the open gate.':'The carrier has arrived.')
  }
 }
}
function carrierHint(){
 if(player.x<222.8||player.x>231.7||abs(player.z-cageZ)>2.342||player.flight||mount)return null;
 const a=arbor;
 if(a.moving)return null;
 if(byCarrier(player.x,player.y,player.z,-.356))return {type:'carrier',label:'Work the carrier',stop:a.index,aboard:true};
 let i=stopsY.findIndex(y=>abs(y-player.y)<.311);
 if(i<0||player.x>doorX+.321||abs(player.z-cageZ)>1.89||player.x<doorX-3.58)return null;
 if(i===a.index)return null;
 if(view?.d[0]<-.524)return null;
 return {type:'carrier',label:'Call the garden lift',stop:i,aboard:false}
}
function carrierPanel(thing){
 if(!thing.aboard){
  if(carrierStart(thing.stop))notify('The Arbor','The counterweight is moving.')
  return
 }
 setMode('story');
 let actions=[];
 for(let j=3;j>=0;j--){
  let i=j;if(i===arbor.index)continue;
  actions.push([(i>arbor.index?'Up to ':'Down to ')+stopNames[i],()=>{
   if(carrierStart(i)){resumeGame();notify(stopNames[i],'The gate will open on arrival.')}
   else{resumeGame();notify('Mind the gate','Take one more step into the carrier.')}
  }])
 }
 actions.push(['Stay here',resumeGame]);
 storyPanel('Garden lift   ·   '+stopNames[arbor.index],'The Arbor','Push one of the four carved fruit into its socket. A second cage full of stones hangs on the other end of the rope.',actions)
}
function gateLiftFactor(i){
 let a=arbor;
 if(!a.moving)return +(i===a.index);
 return i===a.from?1-smooth(0,.53,a.u):i===a.dest?smooth(a.duration+.551,a.duration+1.058,a.u):0
}
function animateArbor(){
 if(abs(cam.x-cageX)>81||abs(cam.z-cageZ)>82)return;
 const a=arbor,T=a.y-52;
 for(let i=0;i<4;i++){
  let h=gateLiftFactor(i);
  // Two cross bars travel in the matching slots above the door.
  at(doorX,stopsY[i]+2.137*h,cageZ,PI/2,()=>{
   for(let u of [.224,.842,1.239])box(0,u,0,3.698,.147,.116,u>.88?0xe0b262:0x7e431f,u>.88?GILT:OAK);
   for(let j=-3;j<=3;j++){
    let x=j*.493;
    box(x,.231,0,.071,1.089,.113,castCopper);
    if(j!==3)rod([x,.29,0],[x+.493,.861,0],.026,brass,5,.026,GILT)
   }
  })
 }
 if(a.moving){
  let up=smooth(0,.514,a.u)*(1-smooth(a.duration+.541,a.duration+1.076,a.u));
  for(let j=0;j<3;j++){
   let w=a.y+.03+(.272+j*.368)*up;
   rod([doorX+.052,w,cageZ-1.976],[doorX+.052,w,cageZ+1.976],.029,0xad8048,7,.029,OAK)
  }
  let phase=a.u<a.duration+.5?smooth(.537,.672,a.u):0;
  let wr=.021*sin(time*19.45)*phase;
  for(let s of [-1,1])rod([cageX,a.y+3.936,cageZ+s*1.717],[cageX+wr,92.742,cageZ+s*1.717],.061,0xc69958,7,.061,OAK)
 }else for(let s of [-1,1])rod([cageX,a.y+3.936,cageZ+s*1.717],[cageX,92.742,cageZ+s*1.717],.061,0xc69958,7,.061,OAK);
 for(let s of [-1,1]){
  let z=cageZ+s*1.717;
  rod([232.874,89.077-T,z],[232.874,92.741,z],.066,0xad8048,7,.066,OAK);
  for(let j=0;j<4;j++){
   let r=T/1.832+j*PI/4;
   let f=h=>[231.032+h*cos(r),92.742+h*sin(r),z];
   rod(f(-1.721),f(1.721),.072,0xaf693a,6,.072,OAK);
   rod(f(-.724),f(.724),.114,brass,6,.114,GILT)
  }
 }
}
function fruitCar(){
 const tag=128;
 tile(cageX,cageZ,1);
 at(cageX,52,cageZ,0,()=>{
  let x=cageW*.5,z=cageD*.5;
  for(let j=-6;j<=6;j++){
   let u=z*2/13;
   box(.004,-.127,u*j,cageW-.041,.127,u-.009,0xd4ab7a,OAK+tag)
  }
  // The floor bears a brass agricultural calendar set with twelve fruits.
  for(let r of [.813,.875,1.112])loop(0,.01,0,r,.019,brass,36,GILT+tag);
  for(let i=0;i<12;i++){
   let a=i*PI/6;
   const corner=(u,b)=>[u*cos(a+b),.017,u*sin(a+b)];
   let c=i%3?brass:inlayBlue;
   for(let k of [-1,1])tri(corner(.972,k*.123),corner(.898,0),corner(1.084,0),c,GILT+tag);
   tri(corner(.031,0),corner(.719,.12),corner(.719,-.12),i%2?inlayBlue:orangeWood,OAK+tag)
  }
  for(let k of [-1,1]){
   let u=(z-.118)*k;
   for(let d of [-1,1]){
    let v=d*(x-.146);
    box(v,-.413,u,.169,3.967,.177,0x8a5038,OAK+tag);
    box(v,.812,u,.217,.278,.217,brass,GILT+tag);
    for(let y of [.186,2.584,3.156]){
     box(v,y,u,.257,.089,.254,brass,GILT+tag)
    }
    rod([v,2.633,u],[v*.626,3.242,u],.075,orangeWood,6,.075,OAK+tag)
   }
   for(let v of [-1,1])for(let p of [0,.6,1.18]){
    let d=v*(.261+p);rod([d,.082,u],[d,1.079,u],.029,brass,6,.029,GILT+tag)
   }
   box(0,-.329,u,cageW-.059,.221,.169,castCopper,OAK+tag);
   box(0,.079,u,cageW-.059,.244,.156,orangeWood,OAK+tag);
   box(0,.981,u,cageW-.059,.117,.168,0xb57747,OAK+tag);
   box(0,1.082,u,cageW-.059,.041,.177,brass,GILT+tag);
   box(0,3.269,u,cageW-.059,.197,.184,0xa36333,OAK+tag);
   box(k*(x-.133),3.276,0,.191,.217,cageD-.045,orangeWood,OAK+tag);
   for(let j=-3;j<=3;j++){
    let l=j*.548;
    for(let t of [-1,1])rod([l,.229,u],[l+.204*t,.736,u],.025,brass,6,.018,GILT+tag);
    ball(l,.654,u,.048,.053,.048,tealPatina,6,4,GILT+tag)
   }
   let h=1.715*k;
   for(let j of [-1,1])rod([2.087*j,3.41,u],[0,3.984,h],.088,0x8b6239,8,.082,OAK+tag);
   drum(0,3.853,h,.179,.274,9,brass,GILT+tag)
  }
  for(let i=-3;i<=3;i++){
   let z=i*.578;
   rod([x-.131,.187,z],[x-.131,1.076,z],.029,brass,6,.034,GILT+tag)
  }
  box(x-.127,.154,0,.168,.121,cageD-.15,orangeWood,OAK+tag);
  box(x-.127,1.001,0,.172,.13,cageD-.15,orangeWood,OAK+tag);
  box(x-.127,1.131,0,.188,.036,cageD-.15,brass,GILT+tag);
  // The operator's board remains inside the moving guardrails.
  at(.748,0,-1.852,0,()=>{
   box(0,.761,0,1.216,.767,.286,0x713c23,OAK+tag);
   box(0,.898,.15,1.074,.489,.018,inlayBlue,tag);
   for(let y of [.779,1.492])box(0,y,0,1.249,.063,.32,brass,GILT+tag);
   for(let i=0;i<4;i++){
    let X=i*.254-.381;
    torus(X,1.172,.166,.103,.018,brass,12,GILT+tag);
    rod([X,1.169,.161],[X,1.312,.341],.023,orangeWood,6,.023,OAK+tag);
    ball(X,1.32,.36,.071,.079,.079,[0x7a9934,0x328a88,0xcf5931,0xf4ba4a][i],8,5,GILT+tag)
   }
  })
 });
 const wt=192;
 at(232.874,86.126,cageZ,0,()=>{
  for(let k of [-1,1]){
   let u=1.718*k;
   box(0,.471,u,.767,2.275,.17,castCopper,OAK+wt);
   box(0,.478,k*1.355,.879,.179,.97,brass,GILT+wt);
   rod([0,2.719,u],[0,3.02,u],.071,bronze,7,.076,GILT+wt)
  }
  for(let j=0;j<6;j++)box(0,.513+j*.331,0,.791,.318,3.447,j%2?0xbea084:0xb59476,STONE+wt);
  for(let j of [.481,1.473,2.436])box(0,j,0,.871,.086,3.604,castCopper,OAK+wt);
  for(let j of [-1.51,-.45,.45,1.51])box(0,.43,j,.881,2.209,.127,bronze,GILT+wt)
 })
}
