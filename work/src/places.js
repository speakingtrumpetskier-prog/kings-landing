// Listener survey. Use the walking surface for a ceiling and the moving camera
// for direction. High roofs, a wet cellar and the room above it share X and Z.
function hearingPlace(){
 let {x,y,z}=player,h=land(x,z),loft=skySection(x,y,z),basin=cisternInside(x,y,z),below=basin||underground(x,y,z);
 let home=roomAt(x,z);
 if(home&&(y>=home.y+home.ht-.17||y<home.y-.74))home=null;
 let publicRoom=!below&&y>=h-.66&&y<h+9.4&&civic.find(o=>inside(o,x,z,-.11));
 let air=player.flight||!!dream||!!paperWing,sail=!!sailing;
 let alt=max(0,y-h),hall=x>180&&x<240&&abs(z-92)<16.4&&y>51.1&&y<69.45;
 let nave=dd(x,z,-164,-31)<22.14**2&&y>=SEPT-.6&&y<67;
 let chapel=dd(x,z,186,16.5)<9.33**2&&y>51&&y<68;
 let prison=abs(x-188.5)<23.53&&abs(z-120.27)<17.58&&y>=43.7&&y<51.6;
 let high=loft==='ribs'||loft==='roof';
 let keep=prison||/The Maidenvault|The Royal Stables/.test(zone)||!!wingAt(x,y,z)||/Black Cells|Larder|Royal Kitchens|Serving Stair|Small Council|Holdfast|Tower of the Hand/.test(zone);
 let ship=!!nameShip(x,y,z);
 let cabin=/^Cabin/.test(zone);
 let inn=publicRoom&&publicRoom.name==='The Gilded Gull';
 let grove=(!below&&x>=191&&x<=243&&z>=30&&z<77&&y>51&&!byCarrier(x,y,z));
 let vat=basin&&y<poolSurface;
 let kind=basin?'cistern':below?'crypt':high?'loft':hall?'hall':nave||chapel?'sept':(keep||/Garden Arcade/.test(zone))?'stone':home||publicRoom||cabin?'house':sail?'skiff':air?'air':'lane';
 if((air&&alt>16||sail||paperWing)&&!pocket)kind=sail?'skiff':'air';
 let room=['cistern','crypt','hall','sept','loft','stone','house'].includes(kind);
 let height=room?0:smooth(6,65,alt);
 let rural=!inCity(x,z)&&z<181&&x<258,green=grove||/Garden|Nursery|Orchard|Godswood|Grove|Vineyard|Arbour|Meadow|Farm|Pasture/i.test(zone)||rural;
 let marine=min(216-z,275-x,318-x*.39-z);
 let shore=(sail?1:smooth(87,1,marine)*smooth(118,17,y))*(below?0:room?.088:1);
 let floor=vat?'water':basin||below?'flag':ship||cabin||byCarrier(x,y,z)||high||y<3.9&&z>=214&&x<189?'board':
  hall&&y>58?'board':hall&&abs(z-92)<2.97&&x<229||chapel&&abs(z-16.5)<1?'rug':(inn||home&&y>home.y+2||publicRoom&&y>h+3)?'timber':
  green&&!room&&!roadAt(x,z,.35)&&!grove?'leaf':
  !room&&alt<.91&&x<112&&!roadAt(x,z,.45)&&!squares.some(q=>dd(x,z,q[0],q[1])<(q[2]*1.1)**2)&&z<198?'earth':'flag';
 if(!below&&!ship&&!byCarrier(x,y,z)&&floor!=='rug'&&floor!=='water'&&floor!=='board'){
  let cover=floorGrid.at(x,z);
  for(let o of cover){
   if(o.tread!==OAK||!inside(o,x,z,.041))continue;
   let u=o.axis?((x-o.x)*o.c-(z-o.z)*o.s)/o.w:((x-o.x)*o.s+(z-o.z)*o.c)/o.d;
   let d=o.y+o.dh*clamp(.5+.5*u);
   if(abs(y-d)<.176){floor=room?'timber':'board';break}
  }
 }
 let shade=(!below&&!room&&max(rainLayer,wetLayer)>.008)?rainAbove(x,y+1.59,z):0;
 return {shade,x,y,z,h,home,publicRoom,below,basin,vat,kind,room,green,grove,alt,height,marine,shore,ship,cabin,inn,air,sail,floor,high}
}
const acousticTuning={
 // early wood, late stone, return level, extra path in metres, outside leakage
 cistern:[.221,.858,.29,36,.002],crypt:[.34,.529,.22,18,.006],
 sept:[.19,.736,.17,46,.071],hall:[.25,.586,.198,29,.115],loft:[.293,.63,.21,34,.245],
 stone:[.41,.251,.11,8,.163],house:[.354,.071,.085,4,.215],
 lane:[.123,.042,.062,4,1],air:[.03,.012,.014,7,1],skiff:[.081,.018,.037,6,1]
};
function roomSound(a,t){
 const e=ear,config=acousticTuning[a.kind];
 let [early,tail,edge,path,leak]=config;
 let yaw=cam.yaw,c=cos(yaw),s=sin(yaw);
 // Trace side walls and cast a ray toward the closest doorway in a dwelling.
 let sides=[-1,1].map(side=>soundWall(cam.x,cam.y,cam.z,cam.x+side*24*c,cam.y,cam.z+side*24*s));
 let lane=(1-sides[0]/24)*(1-sides[1]/24);
 if(a.kind==='lane'){early+=.121*lane;tail+=.088*lane;edge+=.059*lane}
 if(a.home){
  let b=a.home,d=hypot(b.fX-cam.x,b.fZ-cam.z,cam.y-b.y-1.51);
  leak+=.501*smooth(4.65,.6,d)
 }
 if(a.publicRoom){
  let o=a.publicRoom;
  leak+=.454*smooth(4,.91,hypot(cam.x-o.x-o.s*o.d,cam.z-o.z-o.c*o.d,cam.y-a.h-1.71))
 }
 a.leak=clamp(leak);a.lane=lane;
 audioAim(e.reflect.gain,early,t,.219);audioAim(roomEcho.gain,tail,t,.236);
 for(let j=0;j<2;j++){
  let r=e.returns[j],d=sides[j];
  // A fixed tap per room avoids continuous pitch slides as a listener walks.
  let delay=(2*path*(j===0?.71:1.079)+(j===0?1:3.8))/343;
  let v=edge*(1-.67*d/24);
  if(r.value!==delay){
   r.value=delay;
   let g=r.gain.gain;g.cancelScheduledValues(t);
   g.setTargetAtTime(0,t,.012);
   r.delay.delayTime.setValueAtTime(delay,t+.064);
   g.setTargetAtTime(v,t+.073,.047);g.lastAim=v
  }else audioAim(r.gain.gain,v,t,.116)
 }
}
function bootSound(landing){
 let a=hearingPlace(),e=ear;
 const side=e.foot++%2?1:-1,t=ac.currentTime+.003;
 const gain=(landing?1.42:mix(.72,1.16,clamp(player.speed*.82)))*betweenSound(.92,1.04);
 const p=.129*side,hz=landing?12800:betweenSound(5900,10100);
 let spec={flag:['stone',4,.32,.941],rug:['rag',3,.117,.978],timber:['duck',3,.294,.856],board:['board',4,.289,1.029],earth:['earth',2,.335,1],leaf:['leaf',3,.38,1.06],water:['puddle',3,.573,.92]}[a.floor];
 let options={t,rate:spec[3]*betweenSound(.927,1.059),pan:p,hz:a.floor==='rug'?1840:hz};
 if(!roundSound(spec[0],spec[1],spec[2]*gain,options)){
  burst(t,435,.11,.15*gain,.66);
  return
 }
 const wet=a.room?0:wetLayer*(a.shade?.145:1);
 if(a.floor==='flag'||a.floor==='earth'){
  clipSound('grass',.145*gain,{pan:p,t:t+.034,rate:betweenSound(.86,1.17),hz:3100,len:.25,fade:.111});
 }else if(a.floor==='board'||a.floor==='timber'){
  roundSound('wood',3,.094*gain,{pan:-p,t:t+.021,rate:betweenSound(.51,.745),hz:2100});
  if(chanceSound()<.143)roundSound('squeak',2,.081,{pan:p,t:t+.049,rate:betweenSound(.62,1.01),hz:4700})
 }
 if(a.vat)roundSound('splash',4,.321,{t:t+.049,pan:p,rate:betweenSound(.92,1.3)});
 else if(wet>.1)roundSound('puddle',3,.306*gain*wet,{t:t+.038,pan:p,rate:betweenSound(1.02,1.34)});
 clipSound('cloth-'+(side>0?1:2),.077*gain,{pan:p*1.67,t:t+.04,rate:betweenSound(.94,1.24),hz:6200});
 if(landing){
  roundSound('rag',3,.35,{pan:-p,t:t+.046,rate:.76,hz:2100});
  clipSound('cloth-1',.139,{pan:-p,t:t+.027,rate:.82})
 }
}
function hoofSound(o,t,race=false){
 let q=ear;
 if(!q||!prefs.audio)return;
 o.footSound=((o.footSound||0)+1)%4;
 let far=race?[o.x,o.y+.36,o.z]:null,out=race?q.field:q.feet;
 let sample='hoof'+[1,4,2,5,6,3][(o.footSound*3+floor(chanceSound()*3))%6];
 let k=(race?.319:.509)*(o.footSound===0?1.079:.904);
 const pan=o.footSound%2?.19:-.19;
 clipSound(sample,k,{t,pt:far,out,range:28,pan,rate:betweenSound(.826,1.062),hz:race?6700:9700});
 if(!race&&wetLayer>.35)roundSound('puddle',3,.29*wetLayer,{t:t+.021,pan,rate:1.09});
 if(!race||o.footSound===0){
  let fast=race||o.drive>4;
  clipSound('hoof'+[3,5,6,1][o.footSound],k*(fast?.61:.39),{t:t+(fast?.071:.123),pan:-pan,pt:far,out,range:28,rate:betweenSound(.894,1.148)})
 }
 if(!race&&o.footSound===3)clipSound('cloth-2',.17,{t:t+.034,pan:-pan,rate:.771});
}
function scenerySound(a,t){
 const {x,y,z,kind,leak,shore,height,room,ship,basin,below,sail}=a;
 const e=ear,light=day===2?.36:day===1?.79:1,r=rainLayer;
 const mist=hazeLayer;
 let flight=!!(a.air&&!below),gust=.54+.223*sin(.29*t+.021*x)+.108*sin(.58*t-.019*z)+.1*sin(.111*t);
 let drift=flight?clamp(player.speed):sail?min(1,abs(sailing.v)*.116):0;
 let sky=(.78+.27*gust)*(1-a.lane*.42);
 for(let [i,o] of e.air.entries()){
  let v=(.061+height*.14+drift*.22+.038*r)*sky*leak+(below?.033:room?.015:0);
  audioAim(o.g.gain,v*(i===0?.93:1.05),t,.31);
  audioAim(o.filter.frequency,195+196*gust+drift*488,t,.23)
 }
 if(height>.12||flight||mist>.15||r>.34||sail||a.high){
  bedSound('whistle','wind',(.122*height+.063*mist+.046*r+.08*drift+(a.high?.023:0))*sky,.36*sin(.188*t),1321,.73+gust*.141)
 }
 // The two breakwaters are independent. Lapping water stays close, surf is off the bow.
 if(shore>.008){
  let normal=275-x<216-z?cos(cam.yaw):sin(cam.yaw);
  let vol=shore*(1+drift*.37)*(1-.2*mist);
  let quay=ship||sail||z>207&&z<249&&x<160;
  bedSound('swell','waves_calm',vol*(.382+.071*gust),.58*normal,room?1840:11200,.955,.4,.13);
  bedSound('foam','waves',vol*(.132+.087*gust),-.75*normal+.071,room?1380:6100,.874,.51,.79);
  bedSound('lap','water',quay?vol*(.136+drift*.187):0,-.61,6550,.906+drift*.23,.242,.55,true);
  if(quay&&dueSound('timber',t,3.7,9.6,.85)){
   let side=chanceSound()<.5?-1:1;
   clipSound('door-creak',.137*vol,{out:e.field,t:t+.069,rate:betweenSound(.42,.73),pan:side*.729,hz:3200});
   roundSound('crack',2,.103*vol,{out:e.field,t:t+.53,rate:.814,pan:side*.556})
  }
  if(quay&&dueSound('canvas',t,2.62,6.1,1.17)){
   clipSound('cloth-1',.152*vol,{out:e.field,pan:betweenSound(-.82,.82),rate:betweenSound(.54,.82)})
  }
  if(sail&&drift>.06&&dueSound('wake',t,.57,1.19)){
   e.wakeside=-(e.wakeside||1);
   let lead=.68*e.wakeside;
   roundSound('splash',4,.342*drift,{pan:lead,t:t+.021,rate:betweenSound(.76,1.096)});
   roundSound('splash',4,.18*drift,{pan:-lead,t:t+.226,rate:betweenSound(.72,.96)})
  }
 }
 if(!room&&day!==2&&max(shore,clamp((z-136)/86))>.194&&dueSound('gull',t,7,18,.925)){
  let pt=null,d=94;
  for(let o of gulls)if(!o.kind){
   let turn=o.f+time*o.speed/o.r,l=[o.u+sin(turn)*o.r,o.h+sin(turn*3+o.f)*2.01,o.v+cos(turn)*o.r*.76];
   let k=hypot(l[0]-cam.x,l[1]-cam.y,l[2]-cam.z);
   if(k<d){pt=l;d=k}
  }
  if(pt){
   let id=chooseSound([0,1,1,2,4]);
   clipSound('gull'+id,(.153+.078*shore)*min(4.56,1+d/11)*(1-.39*r),{pt,range:99,rate:betweenSound(.865,1.053),hz:6700,out:e.field,attack:.079,fade:.36})
  }
 }
 const canopy=(a.green?.89:room?.021:.183)*(1-.83*height)*(1-.69*r)*(1-.28*mist)*leak;
 let dawn=day===3,night=day===2;
 if(!below){
  let u=canopy*(night?.025:day===1?.42:dawn?1.33:.91);
  bedSound('trees','forest',u*.137,.41,5970,.861,.67,.379);
  bedSound('song','birds',u*.196,-.63,10200,.948,.56,.726);
  bedSound('daybreak','birds_dawn',dawn?u*.182:0,.65,8600,1.02,.49,.051);
  let bugs=(day===1?.83:night?1:.026)*canopy;
  bedSound('hedge','crickets',bugs*.106,.73,7960,.826,.548,.621);
  bedSound('hedge2','cicadas',bugs*.053,-.73,4480,.902,.573,.245);
 }
 if(below&&!basin)vaultSound(a,t);
 if(below){
  bedSound('under','cave',basin?.286:.207,.15*sin(t*.34),4900,.79,.45,.267);
  if(basin){
   let point=soundRay([86,2.4,-91],false);
   bedSound('culvert','water',.119*smooth(-50,-78,z),point.pan,4070,.653,.276,.864);
   bedSound('drain','stream_brook',.115*smooth(-64,-92,z),-.56,2420,.727,.36,.54);
   if(pocket){
    bedSound('pearl','waves_calm',.304,.56,8300,1.68,.327,.317,true);
    let drift=clamp(abs(pocket.v)*1.31);
    bedSound('oar','waves',.185*drift,-.391,5900,1.513,.172,.129,true);
    if(drift>.13&&dueSound('rowlocks',t,.58,.92)){
     let side=(e.portside=-(e.portside||1))*.61;
     roundSound('splash',4,.286*drift,{pan:side,rate:1.562,hz:7120});
     roundSound('wood',3,.113*drift,{pan:side,t:t+.124,rate:1.402})
    }
   }
  }
  if(dueSound('drop',t,basin?1.084:2.69,basin?3.416:6.64,.49)){
   let v=betweenSound(0,TAU),d=betweenSound(1.5,7.5);
   clipSound('drip0',betweenSound(.153,.326),{out:e.field,pt:[x+sin(v)*d,y+.34,z+cos(v)*d],len:1.24,range:13,rate:betweenSound(.57,1.42),fade:.38});
   if(chanceSound()<.45)roundSound('bubble',2,.137,{out:e.field,t:t+.235,pan:sin(v)*.75,rate:betweenSound(.69,1.057)})
  }
 }
 if(r>.008&&!below){
  let cloth=a.shade===2,leaves=a.shade===3,roof=room||!!a.shade||a.lane>.5;
  let rainVol=r*(room?.27+.73*leak:cloth?.28:leaves?.631:roof?.518:1);
  bedSound('squall','rain',rainVol*.293,-.49,room?1470:roof?2760:11700,.982,.143,.28);
  bedSound('shower','rainlight',rainVol*.251,.56,room?2150:roof?4570:10200,1.018,.152,.464);
  bedSound('tiles','rainpan',r*(room?.219:cloth?.422:leaves?.194:roof?.222:.087),room?-.13:.11,room?3340:cloth?5830:9730,cloth?.684:leaves?1.31:.943,.134,.347);
  if(a.shade&&dueSound('awning',t,.944,2.37,.191)){
   let side=chooseSound([-1,1]);
   clipSound('drip0',r*.173,{pan:side*.731,rate:betweenSound(1.071,1.442),len:.664,fade:.147,out:e.field});
   if(cloth)clipSound('cloth-1',r*.247,{pan:side*-.48,rate:.572,out:e.field})
  }
  if(dueSound('storm',t,31,69,4.49)){
   e.storm=(e.storm||0)+1;
   clipSound(e.storm%2?'thunder':'storm_far',(.318+.19*gust)*r*(room?.67:1),{out:e.field,pan:betweenSound(-.59,.59),rate:betweenSound(.66,.89),hz:room?822:3530,attack:.135,fade:.76})
  }
 }
 let w=null,dw=21,b=null,db=12;
 for(let obj of effects){
  const p=obj.p;
  if(abs(p[0]-cam.x)>21||abs(p[2]-cam.z)>21)continue;
  let d=hypot(p[0]-cam.x,p[1]-cam.y,p[2]-cam.z);
  if((obj.type==='water'||obj.type==='cataract')&&d<dw){dw=d;w=obj}
  if(obj.type==='coal'&&d<db){db=d;b=obj}
 }
 if(w&&!below){
  let u=soundRay(w.p),volume=smooth(21,2,dw)*u.level;
  bedSound('spout','stream_brook',.367*volume,u.pan,u.hz,1.03,.216,.71);
  bedSound('basin','water',.19*volume,-.31*u.pan,u.hz*.72,.96,.237,.161)
 }
 if(time-conduitTime<51&&y>78&&a.grove){
  let u=soundRay([217.36,88,70.39],false);
  bedSound('lilies','rainpan',.426*smooth(18,1,u.d),u.pan,9300,1.245,.246,.52,true)
 }
 if(b){
  let u=soundRay(b.p),v=smooth(12,1,db)*u.level;
  bedSound('coals','fire',v*(room?.264:.168),u.pan,u.hz,.913,.211,.8);
  if(v>.5&&dueSound('sparks',t,3.316,7.43,1.61))roundSound('crack',2,.067*v,{out:e.field,pt:b.p,rate:betweenSound(.65,1.32),range:9})
 }
}


// Mix groups of passersby. Only the nearest four moving bodies need
// individual footfalls, each taken from its own animation's contact phase.
function streetFolk(a,t){
 const e=ear,{x,y,z,room,below,home,height}=a;
 let total=0,left=0,right=0,near=[],chatter=null,interior=0;
 const daylight=day===2?.31:day===1?.79:1;
 if(!below&&!pocket&&height<.94){
  for(let o of people){
   let dx=o.x-cam.x,dz=o.z-cam.z;
   if(abs(dx)>24||abs(dz)>24)continue;
   let dy=o.y+1.46-cam.y,d2=dx*dx+dz*dz+dy*dy;
   if(d2>=576||abs(dy)>7.4)continue;
   let d=sqrt(d2),amount=smooth(23,1,d)/(1+.045*d);
   if(home&&inside(home,o.x,o.z,-.06))interior++;
   if(room&&d>4.1)amount*=a.leak+.17;
   total+=amount;let side=(dx*cos(cam.yaw)+dz*sin(cam.yaw))/(d+.1);
   left+=amount*(.5-side*.5);right+=amount*(.5+side*.5);
   if(d<8.1&&o.walk>.31&&abs(dy)<2.92)near.push({o,d});
   if(d<10.5&&o.exchange&&!o.focus)chatter=o
  }
  near.sort((a,b)=>a.d-b.d);
  for(let {o,d} of near.slice(0,4)){
   let phase=floor((o.phase+.55)/PI);
   let past=e.heard.get(o.id);e.heard.set(o.id,[phase,t]);
   if(!past||past[0]===phase||t-past[1]>.22||o.focus||o.exchange)continue;
   let isBoot=/cloak|Guard|Knight|Groom|guard/.test(o.role);
   let pt=[o.x,o.y+.31,o.z];
   let range=9,level=(isBoot?.152:.094)*(room?.74:1)*o.walk;
   let sample=a.floor==='board'||a.inn?'board':a.floor==='rug'?'rag':'stone';
   roundSound(sample,sample==='rag'?3:4,level,{out:e.field,pt,range,t:t+.004,rate:(isBoot?.716:.95)+hash(o.id,97)*.16+betweenSound(-.062,.071),hz:6250});
   if(isBoot&&chanceSound()<.18)clipSound('metal-clang',.026,{out:e.field,pt,t:t+.09,range,rate:.762,hz:3210})
  }
 }
 let pub=a.inn,market=max(smooth(42,9,hypot(x+15,z-156)),smooth(37,7,hypot(x+10,z)),smooth(28,7,hypot(x-83,z+48)),smooth(26,6,hypot(x+172,z+144)));
 let density=clamp((total-1.15)/9.3);
 let street=pub?.924:(density*.79+market*.365)*daylight*(1-height)*(room?(a.kind==='hall'?.316:.42):1)*(1-.23*rainLayer);
 if(below||a.sail||pocket)street=0;
 let balance=clamp((right-left)/(total+.31),-.53,.53);
 if(home)street*=.65+min(interior*.091,.35);
 const hz=pub?5950:room?1590:4340;
 bedSound('voices1','crowd',street*.274,clamp(balance-.474,-.89,.78),hz, .942,.38,.404);
 bedSound('voices2','cafe',street*(pub?.313:.248),clamp(balance+.493,-.72,.89),hz*.78,1.021,.39,.626);
 bedSound('voices3','town',street*(pub?.188:.112),balance*.93,2349,.877,.61,.78);
 e.density=street;
 if(chatter&&dueSound('gossip',t,3.235,6.9,.41)){
  let pt=[chatter.x,chatter.y+1.49,chatter.z];
  clipSound('crowd',.197,{out:e.field,pt,range:10,rate:betweenSound(.846,1.13),len:betweenSound(1.41,2.34),skip:betweenSound(.5,21.4),attack:.31,fade:.47})
 }
 let kitchen=(x>205&&x<236&&z>116&&z<141&&abs(y-52)<3.6)||home?.use===1;
 if(kitchen||pub||home?.use===7){
  let u=home?[home.x,home.y+1,home.z]:pub?[-35.12,4.14,154.6]:[223.16,53.18,132.61];
  let g=soundRay(u,false);
  bedSound('cook','kitchen',kitchen?.264:.071,g.pan,5800,.887,.292,.49);
  bedSound('oven','fire',kitchen?.201:.115,-.57,6480,.876,.4,.25);
  if(dueSound('cups',t,2.5,6.7,.63)){
   let pt=[u[0]+betweenSound(-2.4,2.4),u[1]+.26,u[2]+betweenSound(-2.6,2.6)];
   for(let i=0;i<3;i++)clipSound(i===0&&pub?'glass':'pot'+(i%3),(.216-i*.046),{out:e.field,pt,range:18,t:t+[0,.147,.473][i],rate:betweenSound(.77,1.19),hz:8350});
   if(pub)clipSound('dice-throw-1',.237,{out:e.field,pt:[-31.39,4.32,157],t:t+.924,rate:.86})
  }
 }
 if(day!==2&&!below&&!a.air&&!a.sail){
  if(hypot(x+87.56,z-82.81,y-13.61)<37&&dueSound('metal',t,4.4,8.2,.234)){
   let pt=[-87.62,14.2,85.18];
   for(let j=0;j<5;j++){
    let at=t+[0,.531,1.07,1.267,1.95][j],v=[.45,.38,.324,.144,.427][j];
    clipSound('forge'+(j===3?2:j%2),v,{t:at,pt,range:37,rate:betweenSound(.781,.82),hz:11300,out:e.field});
    clipSound('work'+(j%2),v*.57,{t:at+.003,pt,range:34,rate:betweenSound(.65,.78),hz:4130,out:e.field});
   }
  }
  if(market>.27&&!room&&dueSound('barrow',t,2.29,4.92,.57)){
   let side=chanceSound()>.5?-1:1;
   let pt=[x+side*betweenSound(3.5,7),y+1.03,z+betweenSound(-6,3)];
   let level=betweenSound(.127,.256);
   for(let i=0;i<4;i++)roundSound('wood',3,level*[1,.47,.84,.64][i],{pt,t:t+[0,.262,.592,.761][i],rate:betweenSound(.83,1.26),range:16,hz:8650,out:e.field});
   if(chanceSound()<.58)clipSound('glass',.132,{pt,t:t+1.092,out:e.field,rate:.863})
  }
  let silk=hypot(x-147,z+118,y-13)<16||home?.use===2||home?.use===8;
  if(silk&&dueSound('shuttle',t,2.31,4.1,.35)){
   let pt=home?[home.x,home.y+1.4,home.z]:[147.23,18.45,-118.19];
   for(let j=0;j<3;j++){
    let u=t+.584*j;
    clipSound('cloth-'+(j%2+1),.235,{out:e.field,pt,range:21,t:u,rate:1.16});
    roundSound('wood',3,.221,{out:e.field,pt,t:u+.273,range:21,rate:1.215,hz:5200})
   }
  }
  if(home&&dueSound('work',t,4.7,9.24,1.12)){
   let pt=[home.x,home.y+1.37,home.z];
   let sound=['glass','wood2','cloth-1','dice-throw-1','work2','book-flip','cloth-2','pot1','puddle1','wood0','work0','cloth-1'][home.use];
   if(sound)clipSound(sound,.233,{pt,rate:betweenSound(.75,1.04),out:e.field})
  }
 }
 if(!below&&!a.sail){
  for(let o of steeds){
   const r=hypot(cam.x-o.x,cam.y-o.y-1.4,cam.z-o.z);
   if(r>23)continue;
   if(o.race&&time>(o.clop||0)){hoofSound(o,t,true);o.clop=time+.251}
   if(r<11&&dueSound('stables',t,14,34,2.31)){
    const pt=[o.x,o.y+1.54,o.z];
    clipSound(chanceSound()<.75?'snort':'whinny-1',o===mount?.176:.223,{pt,range:18,rate:betweenSound(.862,1.068),out:e.field})
   }
  }
  for(let o of flock)if(o.jump>0&&o.jump>o.len-.128&&hypot(x-o.x,z-o.z,y-o.y)<7&&dueSound('wings',t,.938,1.37)){
   for(let i=0;i<7;i++){
    let pt=[o.x+.37*i*sin(o.a),o.y+.357*i,o.z+.37*i*cos(o.a)];
    clipSound('cloth-'+(i%2+1),.162-.012*i,{pt,range:9,t:t+i*.093,rate:betweenSound(1.47,2.073),hz:6750,out:e.field})
   }
   break
  }
 }
}
function streetSound(t){
 const e=ear,a=hearingPlace();e.frames++;e.area=a;
 roomSound(a,t);scenerySound(a,t);streetFolk(a,t);
 if(!a.below)farmSound(t);
 finishSound(t)
}


// A character taps the arm of the throne. In the vaulted room below,
// the same rhythm travels through the pair of speaking tubes.
function pipeKnock(t,v){
 const bus=lowSound(ear.field,2150),r=soundRay([217.48,vaultDepth+1.51,94.83],false);
 for(const [i,d] of [0,.373,.876,1.018].entries()){
  clipSound('wood'+[2,0,2,0][i],v*[.43,.29,.34,.24][i],{t:t+d,pan:r.pan,out:bus,rate:.87+.037*i});
  clipSound('logdrum'+(i%2?2:0),v*.126,{t:t+d+.083,pan:-.65*r.pan,hz:1110,out:bus,rate:1.347})
 }
}
function earToPipe(){
 if(!ear||!prefs.audio)return;
 const e=ear,t=ac.currentTime+.046;
 e.rest=t+7.91;
 const f=ac.createBiquadFilter(),pan=soundRay([217.48,vaultDepth+1.51,94.83],false).pan*.76;
 f.type='bandpass';f.frequency.value=839;f.Q.value=1.63;f.connect(leanSound(e.field,pan));
 clipSound('town',.314,{t,len:6.47,skip:3.734,rate:.918,out:f,attack:.42,fade:.93});
 for(let j=0;j<5;j++)roundSound('stone',4,.286,{t:t+.271+j*.486,rate:.84,out:f});
 clipSound('book-flip',.438,{t:t+2.681,rate:.747,out:f});
 pipeKnock(t+3.186,.93);
 clipSound('door-close-1',.462,{t:t+5.149,rate:.672,out:f})
}
function vaultSound(a,t){
 const e=ear,{x,y,z}=a;
 if(y<22||x<137)return;
 // A different source in each vault makes the crossroads navigable in the dark.
 const dist=(u,v)=>hypot(x-u,z-v);
 for(let [id,source,u,v,vol,range,rate] of [
  ['underwell','stream_brook',182,91,.276,34,.577],
  ['bath','water',214,56,.256,16,.766],
  ['tide','waves',250,91,.214,21,.811],
  ['passage','wind',244,126,.156,16,.61],
  ['petitions','crowd',217.38,94.78,.253,12,.823],
  ['chimney','fire',182,126,.163,17,.895]
 ]){
  let d=dist(u,v);if(d>range)continue;
  let r=soundRay([u,vaultDepth+1.19,v],false);
  let g=smooth(range,1.7,d);
  bedSound(id,source,vol*g,r.pan,id==='petitions'?815:984+4710*g,rate,.31,.512)
 }
 let pipe=dist(217.41,94.76);
 if(pipe<11&&dueSound('petitioner',t,9.62,15.364,.48))pipeKnock(t,.49*smooth(12,2.5,pipe));
 if(dist(152,56)<15&&dueSound('folios',t,6.42,14.14,.773)){
  clipSound('book-flip',.224,{pt:[153.5,30.31,54.25],rate:.736,out:e.field});
  clipSound('book-place',.204,{t:t+1.621,pt:[153.5,30.31,54.25],rate:.789,out:e.field})
 }
 if(dist(152,126)<9&&dueSound('wine',t,4.7,10.1,1.34)){
  for(let j=0;j<3;j++)roundSound('bubble',2,.146,{t:t+.31*j,pt:[149.63,30.17,127.51],rate:betweenSound(.47,.716),out:e.field})
 }
}

// During normal geometry upload, sample the topmost static surfaces at
// half-metre intervals. The grid costs 4.5 MiB, no frame-by-frame GPU readback.
// Low three bits indicate material, the rest store elevation at 1/32 m.
const rainTop=new Uint16Array(1536*1536),rainMaterials=new Uint8Array(256);
for(let k of [TILE,SLATE,OAK,STONE,RED,FLAGS,GLASS,STAINED,LIME])rainMaterials[k]=1;
for(let k of [LINEN,SILK,BROCADE])rainMaterials[k]=2;
rainMaterials[FOLIAGE]=3;
function rainSurvey(f,a,b,c,m){
 let x=f[a],z=f[a+2],bx=f[b]-x,bz=f[b+2]-z,cx=f[c]-x,cz=f[c+2]-z;
 let area=bx*cz-bz*cx;
 if(abs(area)<(m===1?.143:.028))return;
 const step=1/area;
 let lo=max(0,ceil(2*(x+min(0,bx,cx)))+768),hi=min(1535,floor(2*(x+max(0,bx,cx)))+768);
 let start=max(0,ceil(2*(z+min(0,bz,cz)))+768),end=min(1535,floor(2*(z+max(0,bz,cz)))+768);
 for(let j=start;j<=end;j++){
  let v=(j-768)*.5-z;
  for(let i=lo;i<=hi;i++){
   let u=(i-768)*.5-x,p=(u*cz-v*cx)*step,q=(v*bx-u*bz)*step;
   if(p<-.0001||q<-.0001||p+q>1.0001)continue;
   let h=round((f[a+1]*(1-p-q)+p*f[b+1]+q*f[c+1])*32);
   let k=j*1536+i,w=h*8+m;
   if(w>rainTop[k])rainTop[k]=w
  }
 }
}
function rainAbove(x,y,z){
 let m=rainTop[(768+round(z*2))*1536+768+round(x*2)]||0;
 return (m>>3)>32*(y+.103)?m&7:0
}