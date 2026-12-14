// Surveyor's glass on the cantilever. A brass worm turns the lower azimuth ring.
// The knob and the leather sleeve are at the visitor's eye height.
const sepiaOak=0x733521,oldGold=0xc1893b,polished=0xffcf7a,seaEnamel=0x175055;
function buildSurveyor(h,z){
 at(268.796,h,z,0,()=>{
  roundSolid(0,.016,0,.519,1.703);
  roundSolid(-.644,1.271,0,.341,.548);
  drum(0,.012,0,.684,.028,36,0x6d422b,OAK);
  drum(0,.04,0,.623,.014,36,bronze,GILT);
  drum(0,.054,0,.565,.014,36,0x28525b,GILT);
  for(let j=0;j<16;j++){
   let f=j%4===0;
   at(0,0,0,j*TAU/16,()=>{
    tri([-.061,.067,.177],[0,.069,f?.567:.465],[.061,.067,.177],j%2?oldGold:ivory,GILT);
    box(0,.055,.601,.016,.005,.053,polished,GILT)
   })
  }
  for(let j=0;j<3;j++)at(0,0,0,PI/2+j*TAU/3,()=>{
   let p=[0,.061,.591],r=[0,1.153,.127],q=f=>p.map((v,i)=>mix(v,r[i],f));
   for(let s of [-1,1]){
    const P=[s*.048,.091,.591],Q=[s*.067,1.146,.131];
    beam(P,Q,.061,sepiaOak,OAK);
    rod([s*.048,.091,.633],[s*.067,1.156,.166],.006,oldGold,6,.008,GILT)
   }
   ball(0,.082,.591,.107,.079,.101,0x6f4828,9,5,GILT);
   rod(q(.2),q(.86),.029,bronze,8,.044,GILT);
   for(let t of [.01,.131,.544,.912]){
    let u=q(t);box(0,u[1],u[2],.211,.062,.108,bronze,GILT);
    ball(0,u[1]+.029,u[2]+.053,.022,.021,.017,polished,7,4,GILT)
   }
   rod(q(.29),[0,.536,0],.012,0x796043,8,.017,GILT)
  });
  lathe(0,.442,0,[[0,.008],[.087,.081],[.119,.093],[.146,.047],[.19,.027],[.467,.032],[.561,.102],[.638,.11],[.689,.256],[.749,.248],[.766,.308],[.792,.313]],22,oldGold,GILT);
  drum(0,1.245,0,.306,.034,40,seaEnamel,GILT);
  for(let i=0;i<80;i++)at(0,0,0,i*TAU/80,()=>{
   box(0,1.274,.276,i%10===0?.019:.008,.008,i%5===0?.077:.045,polished,GILT);
   box(0,1.215,.313,.012,.024,.018,brass,GILT)
  });
  drum(0,1.265,0,.198,.067,28,bronze,GILT);
  // Pivot and handwheel
  const H=1.609;
  for(let s of [-1,1]){
   const Z=s*.19;
   rod([0,1.309,s*.149],[0,H,Z],.081,0x9e5c32,14,.062,GILT,3);
   rod([0,H,.124*s],[0,H,.286*s],.061,bronze,16,.062,GILT,1);
   rod([0,H,.218*s],[0,H,.284*s],.152,sepiaOak,22,.153,OAK,3);
   rod([0,H,.285*s],[0,H,.296*s],.138,oldGold,22,.133,GILT,3);
   for(let j=0;j<22;j++){
    let a0=TAU*j/22,a1=a0+TAU/22;
    let p=a=>[cos(a)*.187,H+sin(a)*.187,s*.318];
    rod(p(a0),p(a1),.016,polished,8,.016,GILT);
    if(j%2===0)rod([0,H,s*.305],p(a0),.009,brass,7,.015,GILT)
   }
   rod([0,H,.301*s],[0,H,.339*s],.056,seaEnamel,16,.042,GILT,3);
   rod([0,H+.176,s*.322],[0,H+.176,s*.423],.026,ink,9,.031,OAK,3);
   ball(0,H+.176,s*.427,.036,.035,.038,brass,9,5,GILT)
  }
  // A doublet, five draw tubes, and a red stitched sleeve. The bronze studs
  // align along longitudinal seams, including on the underside of the tube.
  let P=(a,r=0,t=0)=>[a+r*.122*sin(t),H-.122*a+r*sin(t),r*cos(t)];
  for(let [from,to,r,g,col,m] of [
   [-.959,-.889,.066,.061,0x312526,OAK],[-.911,-.716,.056,.054,bronze,GILT],
   [-.748,-.521,.084,.089,polished,GILT],[-.531,-.286,.098,.107,bronze,GILT],
   [-.298,.349,.138,.154,0x873626,5],[.34,.573,.152,.163,seaEnamel,GILT],
   [.548,.811,.168,.191,bronze,GILT],[.801,.93,.207,.219,seaEnamel,GILT]]){
   rod(P(from),P(to),r,col,28,g,m,3)
  }
  for(let [x,r] of [[-.893,.07],[-.772,.07],[-.714,.092],[-.641,.093],[-.532,.11],[-.459,.111],[-.351,.113],[-.31,.152],[-.246,.152],[.279,.171],[.343,.169],[.396,.165],[.531,.183],[.587,.188],[.76,.2],[.791,.215],[.91,.231]]){
   rod(P(x),P(x+.022),r,polished,32,r,GILT,3)
  }
  for(let s of [-1,1])for(let i=0;i<11;i++){
   let a=s*PI*.5+i*.071-.521;
   rod(P(-.236,.143,a),P(.279,.157,a),.009,i%5?seaEnamel:polished,6,.011,GILT)
  }
  for(let k=0;k<16;k++){
   let t=k*TAU/16,r=.174;
   ball(...P(.367,r,t),.016,.014,.014,k%4?polished:ivory,6,4,GILT);
   for(let j=0;j<2;j++){
    let p=P(j?.182:-.151,j?.158:.146,t);
    ball(...p,.008,.008,.008,brass,5,3,GILT)
   }
  }
  for(let i=0;i<15;i++)rod(P(-.226+.034*i,.148,.291),P(-.213+.034*i,.15,.492),.004,ivory,4);
  // Convex dark glass retains a small reflected pin of light even at dusk.
  for(let [a,r,s] of [[-.969,.047,-1],[.942,.195,1]]){
   rod(P(a),P(a+s*.008),r,ink,26,r,GILT,3);
   ball(...P(a+s*.01),r*.219,r*.9,r*.9,0x1c5363,18,8,GLASS);
   ball(...P(a+s*.21*r,r*.44,1.954),.008,r*.15,r*.094,0xc1edf4,8,5,GILT)
  }
  exhibit(-1.002,1.703,0,'The long glass','In the leather case, a list of dates in a crabbed hand. Beside the last four entries someone has made a second, smaller mark. The page smells of the orange trees.','watchSea')
 })
}

// The player can leave the clamp open and move the instrument by hand. A companion
// trip takes the real postern skiff. Steering or a mouse drag takes over instantly.
function passageBook(t){
 const first=!unlocks.whiteFluke;
 let acts=[[first?'Wait for a mark on the water':'Watch the next passage',()=>raiseGlass(true)],
  ['Train the glass by hand',()=>raiseGlass(false)],
  ['Meet the boatman at the sea stair',()=>bookOuting(true)],
  ['Close the case',resumeGame]];
 storyPanel('The Swallow’s Beak',t.title,first?t.text:'The glassmaker has added a sketch of the right fluke. A triangle of white skin, and a notch at the very edge. On the facing page she has drawn a much smaller tail.',acts)
}
function raiseGlass(follow){
 if(follow)trackEpoch=time-.036;
 glassWatch={axis:PI/2,slope:-.239,tracing:follow,zoom:false,start:time};
 guideTick=-100;hintAt=time-1;
 advanceGlass(0,true);resumeGame();
 if(ac){burst(ac.currentTime,1852,.23,.054);tone(86,ac.currentTime,.146,.063,'sine',93)}
}
function lowerGlass(){
 glassWatch=null;clearInputs();
 let p=player;Object.assign(cam,{x:p.x,y:p.y+1.659,z:p.z,yaw:p.yaw,pitch:p.pitch,fov:68});
 lastHud=-100;hintAt=time-1
}
function skyDrag(dx,dy){
 let q=glassWatch;
 if(!q||abs(dx)+abs(dy)<1)return;
 q.tracing=false;
 let k=.000779*(q.zoom?.532:1)*prefs.sense;
 q.axis=clamp(q.axis+dx*k,.042,PI-.042);
 q.slope=clamp(q.slope-dy*k*(prefs.invert?-1:1),-1.438,.671)
}
function nearGlassTarget(fromSkiff=false){
 let t=dolphinClock(),f=t%48;
 const m=whaleStep(t),c=whaleStep(t,true);
 let youth=smooth(12.081,13.902,f)*smooth(21.26,16.79,f);
 if(t>48&&f>6.31&&f<16.212)youth=max(youth,smooth(6.31,9.97,f));
 let leap=m.breach?smooth(8.74,10.839,f)*smooth(13.11,11.409,f):0;
 let second=smooth(12.73,14.657,f)*smooth(16.671,15.184,f);
 let turn=fromSkiff?1.948:1.439;
 let x=mix(m.x+turn*m.turn,c.x+c.turn,youth),z=mix(m.z+m.ahead*turn,c.z+c.ahead,youth);
 let y=(fromSkiff?1.919:.882)+leap*5.219+second*2.627;
 if(!unlocks.whiteFluke&&t>=10.281&&t<=16.63&&(!fromSkiff||sailing?.excursion)){
  unlocks.whiteFluke=true;
  record('The second mark','The old one turned on her side. One flipper was as long as the boatman’s house. The little one came up after her.','The Swallow’s Beak')
 }
 return {x,y,z,leap,second}
}
function advanceGlass(dt,snap=false){
 let q=glassWatch;
 let dx=Number(pressed('ArrowRight','KeyD'))-Number(pressed('ArrowLeft','KeyA'))+moves.x;
 let dy=Number(pressed('ArrowDown','KeyS'))-Number(pressed('ArrowUp','KeyW'))-moves.y;
 if(dx||dy)skyDrag(dx*dt*814,dy*dt*791);
 cam.x=270.501;cam.z=54.26;cam.y=yearHeights[72]+2.017;
 let fov=q.zoom?11.714:q.tracing?20.94:30.09;
 let a=snap?1:1-exp(-dt*6.76);
 if(q.tracing){
  let w=nearGlassTarget(),x=w.x-cam.x,z=w.z-cam.z;
  let target=atan2(x,-z),alt=atan2(w.y-cam.y,hypot(x,z));
  q.axis+=angular(target-q.axis)*a;q.slope=mix(q.slope,alt,a);
  fov*=clamp(108.54/hypot(x,z,w.y-cam.y),.697,1.112)
 }
 cam.yaw=q.axis;cam.pitch=q.slope;
 cam.fov=mix(cam.fov,fov,a)
}
function glassKey(k){
 let q=glassWatch;
 if(!q)return false;
 if(k==='KeyE'||k==='Escape'||k==='KeyF'){lowerGlass();return true}
 if(k==='KeyV'){q.tracing=!q.tracing;return true}
 if(k==='KeyZ'){q.zoom=!q.zoom;return true}
 return ['KeyQ','KeyG','KeyY','Space'].includes(k)
}
function bookOuting(fromPalace){
 let pier=wharves.find(q=>q.post);
 if(fromPalace){
  posAt(pier.x-pier.dx,pier.y,pier.z-pier.dz,pier.yaw);
  startSailing(pier)
 }
 let q=sailing;
 if(!q||!q.home.post)return;
 // One real turn out from the pier and a stop just off the cliff. Do not reset the
 // migration while a visitor is watching by hand. A wait at the jetty starts a new watch.
 q.auto=[[308.47,82.31],[309.767,53.19]];q.v=0;
 trackEpoch=time+1.231;
 q.excursion={started:time,aim:true,onWay:false,back:false};
 if(fromPalace)resumeGame();
 hintAt=time-1;
 notify('Two marks on the water','The oars go quiet beyond the headland.')
}
function outingKey(){
 if(sailing?.excursion){
  if(sailing.excursion.back)return;
  if(time-sailing.excursion.started>1.84){endOuting(sailing);return}
  return
 }
 if(sailing?.home.post&&dd(sailing.x,sailing.z,sailing.home.bx,sailing.home.bz)<6**2)bookOuting(false)
}
function endOuting(q){
 q.auto=[[306.11,84.51],[q.home.bx,q.home.bz]];
 q.excursion.back=true;q.excursion.onWay=true;
 notify('Back to the sea stair','E to step ashore when the boat stops.')
}
function skiffLook(q,p,dt){
 let e=q.excursion,t=time-e.started;
 if(t>29.263&&!e.back)endOuting(q);
 let x,z,y,F=69;
 if(!e.aim||pressed('KeyZ'))return;
 if(!e.back){
  let w=nearGlassTarget(true);
  x=w.x-cam.x;z=w.z-cam.z;
  y=w.y-cam.y+.174;
  F=68-27.38*smooth(1.29,7.26,t)-8.784*smooth(13.67,15.14,t)+17.37*smooth(18.978,25.87,t);
  q.course={x:w.x,z:w.z};
 }else{
  x=q.home.x-cam.x;z=q.home.z-cam.z;y=1.16;
 }
 let k=1-exp(-dt*(e.back?2.188:5.436));
 p.yaw+=k*angular(atan2(x,-z)-p.yaw);
 p.pitch=mix(p.pitch,clamp(atan2(y,hypot(x,z)),-.419,.786),k);
 cam.pitch=p.pitch+.005*sin(time*1.78+q.z*.42);cam.yaw=p.yaw;
 cam.fov=F
}
function whalePage(entry){
 entry('Two marks on the water',unlocks.seaLetters?'Two yellow scraps on the high bridge. Two more at the foot of the sea stair. Q at the postern skiff starts another crossing.':unlocks.whiteFluke?'Tell Una by the glass or her father Ralf at the foot of the sea stair what you saw.':'A lens grinder keeps watch at the very end of the timber bridge above the bay. She has left her glass there.','Mark the lookout',()=>markFromStory('The Swallow’s Beak'))
}
function waterVoice(t){
 if(cam.x<213||cam.z>203||cam.z< -89)return;
 let c=dolphinClock(),mark=time-saltBirth;saltBirth=time;
 if(mark<0||mark>.3)return;
 for(let young of [false,true]){
  const w=whaleStep(c,young);
  let r=hypot(cam.x-w.x,cam.z-w.z,cam.y-2),g=(glassWatch?.63:clamp(1.33-r/99))*(1-w.avoid);
  if(g<.024)continue;
  if(young)g*=.613;
  const pan=soundRay([w.x,2,w.z],false).pan;
  const passing=f=>(w.f-f+48)%48<mark;
  if(passing(.132)||passing(19.45)||passing(40.982)){
   if(!clipSound('blow',.71*g,{t,pan,rate:young?1.17:.92,out:ear.field})){
   burst(t,371,.539,.234*g,.571);burst(t+.024,1748,2.029,.316*g,.771);
   burst(t+.216,3349,1.431,.231*g,.77)
   }
  }
  if(passing(6.734)||passing(30.96)){
   let f=young?127.61:68.73;
   let sounding=clipSound(young?'whale0':'whale2',.461*g,{t,pan,rate:young?1.053:.943,len:5.95,fade:.93,hz:glassWatch?4690:1850,out:ear.field});
   reedCall(f,t,young?1.419:2.234,(sounding?.025:.071)*g,leanSound(ear.field,pan));
   tone(f*2.966,t+.419,2.113,.018*g,'sine',f*1.87,.331,leanSound(ear.field,pan))
  }
  if(w.breach&&passing(9.58)||passing(3.871)||passing(27.88)){
   roundSound('splash',4,.513*g,{t,pan,rate:.567,out:ear.field});
   burst(t,258,1.433,.278*g,.921);burst(t+.041,2192,2, .196*g,.714)
  }
  if(w.breach&&passing(12.119)){
   clipSound('splash1',.692*g,{t,pan,rate:.396,out:ear.field});
   clipSound('waves',.561*g,{t:t+.136,pan,rate:.81,len:5.144,fade:1.221,out:ear.field});
   tone(77,t,.823,.233*g,'sine',31,.033);
   burst(t,116,1.327,.473*g,.613,'lowpass');burst(t+.031,586,2.239,.482*g,.734);
   burst(t+.16,2416,3.737,.335*g,.581);burst(t+.521,1022,2.46,.314*g,.691)
  }
 }
}
