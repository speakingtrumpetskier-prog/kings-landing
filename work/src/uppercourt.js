// The vaulted rooms above the Holdfast and the Hand's map room. A floor cut
// leaves space for a continuous flight of stairs to the second storey.
const wings=[],retainers=[],orbs=[];
function retainer(x,y,z,a,job,name,remark){
 let o=standing(x,y,z,a,job,name,remark);retainers.push(stationary.pop());return o
}
function wingAt(x,y,z){
 if(x<120||x>252||z<30||z>148)return null;
 for(let v of wings)if(y>=v.y-.29&&y<v.ceiling+.21&&inside(v.bounds,x,z,-.061))return v;
 return null
}
function wingLevel(v,x,y,z){
 if(v.gallery)return 'The Minstrels’ Gallery';
 let [u,t]=localWing(v,x,z);
 if(abs(u+7.05)<1.283&&abs(t)<5.85)return 'The upper stair';
 if(v.hand)return y<v.y+v.rise-.27?'The Rolls Office':u>3&&t< -4?'The sky room':'The Hand’s Solar';
 return y<v.y+v.rise-.27?'The Queen’s Ballroom':u>3&&t>2.87?'The nursery':'The Painted Chamber'
}
function localWing(v,x,z){
 let d=x-v.x,f=z-v.z;
 return [d*cos(v.a)-f*sin(v.a),f*cos(v.a)+d*sin(v.a)]
}
function smallDoor(x,z,frame,cloth=wine){
 at(x,0,z,frame,()=>{
  archFill(0,0,.036,1.74,2.739,0x956f50,OAK,11);
  arch(0,0,.017,1.74,2.739,.187,.343,ivory,FLAGS,12);
  for(let i=-3;i<=3;i++)box(i*.217,.04,.053,.015,1.784+.78*sqrt(1-(i/3.7)**2),.027,0x523828);
  for(let i=0;i<3;i++){
   let h=i*.638+.38;
   box(0,h,.072,1.679,.124,.097,iron);
   for(let j=-2;j<=2;j++)ball(j*.352,h+.063,.143,.029,.029,.021,brass,6,3,GILT)
  }
  torus(.478,1.225,.177,.142,.026,brass,13,GILT);
  ball(.478,1.361,.151,.061,.07,.06,bronze,6,4,GILT);
  for(let k of [-1,1]){box(k*1.157,0,.083,.122,2.46,.161,cloth);lamp(k*1.152,2.41,.142,.781,k<0)}
 })
}
function highWindows(W,H,f,side,hand){
 // Window openings are hollow. The narrow ledge and carved posts run all the way through.
 const n=5,d=W/n,clr=d*.526,h=min(4.366,H-1.55);
 box(0,.022,0,W,.771,.56,roseStone,RED);solid(0,0,0,W,H,.61);
 box(0,h+.78,0,W,H-h-.72,.56,roseStone,RED);
 for(let j=0;j<n;j++){
  let x=(j-2)*d;
  eachSide(k=>box(x+k*(d+clr)/4,.79,0,(d-clr)*.5,h,.56,roseStone,RED));
  box(x,.701,.043,clr+.394,.183,1.034,paleRose,FLAGS);
  for(let k of [-1,1])box(x+clr*.491*k,.873,.01,.151,h,.678,ivory,STONE);
  if(j===2||hand&&j===1&&side===1){
   detail(1,()=>panel(x,.832,0,clr,h-.01,0xf1cda4,STAINED));
   if(j===2)light(x,1.61,-.831,6,[1.176,.776,.614],false)
  }else{
   detail(1,()=>{
    for(let i=0;i<4;i++)drum(x+(i-1.5)*.186,.874,-.01,.027,.418,6,bronze);
    box(x,1.261,0,clr,.073,.144,brass,GILT);
    if(f===1&&j%2===1){
     pillar(x,.873,0,.116,h,cream,FLAGS);
     box(x,h+.257,0,clr+.076,.118,.524,ivory,FLAGS)
    }
   })
  }
  if(j===1||j===3)at(x,0,-.38,PI,()=>{
   eachSide(k=>{
    let X=k*(clr*.5+.213);
    box(X,.88,.213,.136,h,.108,brass,GILT);
    for(let m=0;m<3;m++){
     let curtain=hand?0x21505a:0x7c2838;
     let u=(.127*m+.001);
     quad([X-k*u,.526,.24],[X-k*(u+.14),.526,.303],[X-k*(u+.277),h+.826,.309],[X-k*(u+.137),h+.826,.227],tint(curtain,.87+.092*m),BROCADE,.16,1.47,.78,1,m*.16)
    }
    box(X-.124*k,1.768,.316,.44,.096,.083,brass,GILT)
   })
  })
 }
 box(0,H-.456,.137,W,.18,.555,redLight,STONE);
 box(0,H-.361,-.31,W,.17,.168,0x88512e,OAK)
}
function upperDeck(v,level,H){
 let a=v.w/2,b=v.d/2,hand=v.hand;
 function pave(x,z,w,d){
  floorslab(x,.0,z,w,d,0xe8ccad,FLAGS,.238).tenement=true;
  box(x,-.243,z,w,.052,d,0xb58b65,OAK)
 }
 if(!level)pave(0,0,v.w,v.d);
 else{
  pave((a-5.849)*.5,0,a+5.849,v.d);
  pave((-a-8.251)*.5,0,a-8.251,v.d);
  eachSide(k=>{
   pave(-7.05,(b+5.84)*.5*k,2.402,b-5.84);
   at(-7.05+k*1.21,0,0,0,()=>{
    for(let i=-9;i<=9;i++){
     let z=i*.632;
     if(i%3===0)box(0,0,z,.129,1.17,.127,oak);
     else lathe(0,0,z,[[.0,.081],[.254,.047],[.63,.081],[.89,.03],[1.033,.079]],6,0x764831)
    }
    box(0,.197,0,.106,.126,11.711,bronze);
    box(0,1.033,0,.164,.107,11.722,0x865133);
    solid(0,-.16,0,.107,1.32,11.566)
   })
  });
  box(-7.05,0,5.88,2.478,1.02,.13,0xb97a54,OAK);
  solid(-7.05,0,5.88,2.478,1.18,.19)
 }
 eachSide(k=>{
  at(0,0,k*(b-.273),k===1?0:PI,()=>highWindows(v.w,H,level,k,hand));
  at(k*(a-.274),0,0,k*PI/2,()=>highWindows(v.d-.91,H,level,k,hand));
  box(0,.008,k*(b-1.138),v.w-2,.022,.18,0x562e26,FLAGS);
  box(k*(a-1.19),.009,0,.19,.021,v.d-2.21,0x562e26,FLAGS)
 });
 if(level){
  for(let i=-2;i<=2;i++){
   box(0,H-.348,i*4.184,v.w-.8,.297,.255,0x77432b,OAK);
   for(let j=-1;j<=1;j++)box(j*5.4,H-.457,i*4.184,.632,.118,.376,brass,GILT)
  }
 }else{
  let L=11.66,n=v.hand?36:24,m=v.rise/n;
  for(let j=0;j<n;j++){
   let z=L*(.5-(j+.5)/n),h=m*(j+1);
   box(-7.05,h-m-.023,z,2.412,m+.023,L/n+.001,0xc69c71,OAK);
   box(-7.05,h-.063,z+L/n*.496,2.412,.063,.106,paleRose,FLAGS);
   carpet(-7.05,h+.013,z,1.293,L/n+.011,0x9f2730)
  }
  let P=walkPlane(-7.05,v.rise,0,2.419,L+.036,-v.rise);P.tenement=true;
  for(let k of [-1,1]){
   let x=-7.05+k*1.19;
   wall(x,-.032,0,.143,v.rise,.00001+L,0x9a6545,OAK);
   box(x,0,0,.178,.239,L,cream,FLAGS);
   for(let j=-2;j<=2;j++)box(x,.091,j*2.628,.19,v.rise-.29,.139,0x593023,OAK)
  }
 }
}
function hangingLights(x,z,h,r=1.33,n=11){
 at(x,0,z,0,()=>{
  drum(0,h-.45,0,.084,.45,8,brass,GILT);
  const g=min(2.57,h*.372),height=h-g;
  loop(0,height,0,r,.107,bronze,18,GILT);
  loop(0,height+.14,0,r,.039,brass,18,GILT);
  around(0,height,0,r,n,i=>{
   drum(0,0,0,.143,.211,8,brass,GILT);
   candle(0,.187,0,.274);
   if(i%3===0)rod([0,.186,0],[0,g-.318,-r],.027,bronze,4)
  });
  light(0,height,0,10,[2.369,1.461,.787])
 })
}
function makeWing(w,d,h,top){
 const hand=top>20,v={hand,w,d,x:ox,z:oz,y:oy+h+.393,base:oy+.113,rise:(top-h-.17)*.5,a:ang,ceiling:oy+top+.42,bounds:worldRect(0,0,w,d),id:wings.length};
 const name=hand?'the Hand’s rooms':'the ballroom';
 wings.push(v);
 const doorx=hand?-7.56:-8;
 at(0,.093,0,0,()=>smallDoor(doorx,d/2-1.007,PI));
 let foot=point(doorx,.124,d/2-2.576),head=point(doorx,h+.412,d/2-2.582);
 way(doorx,1.37,d/2-1.372,'Climb to '+name,...head,-ang/DEG);
 v.up=links.at(-1);
 at(0,h+.393,0,0,()=>{
  upperDeck(v,0,v.rise);smallDoor(doorx,d/2-.724,PI);
  way(doorx,1.31,d/2-1.078,'Take the stair down',...foot,-ang/DEG+19);
  v.down=links.at(-1);
  let [x,y,z]=point(-7.05,.0,6.48);
  v.stepIn={x,y,z,name:'The stair'};
  let [X,Y,Z]=point(-7.05,v.rise,-6.39);
  v.stepOut={x:X,y:Y,z:Z,name:'The upper landing'};
  v.stairBase=foot;v.stairHead=head;
  if(hand)rollOffice(v);else ballRoom(v);
  at(0,v.rise,0,0,()=>{
   upperDeck(v,1,v.rise);
   if(hand)solar(v);else painted(v)
  })
 })
}
function rollOffice(v){
 let [x,y,z]=point(-3.21,0,7.73);v.lower=[x,y,z,-ang/DEG+21];
 hangingLights(1.52,-.37,v.rise-.29,2.05,14);
 for(let i=0;i<4;i++){
  const z=-7.31+4.49*i;
  at(-5.559,0,z,PI/2,()=>{
   box(0,0,0,2.68,4.717,.476,0x8d5b38,OAK);
   box(0,4.62,0,2.84,.214,.697,cream,FLAGS);
   solid(0,0,0,2.795,4.75,.79);
   detail(2,()=>{
    for(let j=0;j<7;j++){
     let H=.209+j*.602;
     box(0,H,.199,2.65,.089,.632,0x6b432e,OAK);
     for(let k of [-1,0,1]){
      box(k*.868,H+.089,.254,.073,.525,.481,oak);
      box(k*.869,H+.124,.52,.251,.124,.041,0xe4bd7a)
     }
     for(let k=0;k<8;k++){
      let x=-1.14+.319*k;
      if(odds(.28))continue;
      rod([x,H+.211,.191],[x,H+.211,roll(.54,.631)],.13,pick([ivory,0xc59d63,0xead2ab]),7,.126,0,1)
     }
    }
   });
   pennon(0,4.42,.59,.613,1.086,0x193842)
  })
 }
 for(let i=0;i<3;i++){
  let z=i*5.87-5.87;
  eachSide(k=>{
   let x=1.81+3.073*k;
   table(x,.023,z,3.436,1.473,.914,false);
   parchment(x,.941,z+.084,1.336,.712);
   drum(x+.934,.943,z+.177,.122,.16,9,ink);
   rod([x+.943,1.026,z+.183],[x+1.114,1.53,z+.145],.018,ivory,4);
   ball(x+1.132,1.473,z+.159,.046,.112,.018,cream,6,4);
   for(let j=0;j<=3;j++)rod([x-.89+j*.16,.999,z-.49],[x-.78+j*.165,.999,z-.103],.077,ivory,7,.074,0,3);
   candle(x-1.34,.944,z+.118,.464,k===1);
   chair(x,.032,z-1.304,0)
  })
 }
 for(let k of [-1,1]){
  at(9.533,.021,5.23*k,-PI/2,()=>bookcase(0,0,0,3.33,3.12));
  at(1.52,.058,9.33*k,k===1?PI:0,()=>{for(let j=-1;j<=1;j++)barrel(j,0,0,.874,true)})
 }
 rug(1.517,0,0,1.868,18.11);
 for(let i=-1;i<=1;i++)eachSide(k=>pillar(7.809*k,.006,i*5.61,.243,v.rise-.129,cream,STONE,9));
 exhibit(-1.28,1.076,5.97,'A register of names','Three pages for cooks and only one for lords. In the margins a clerk has drawn the faces of the people still owed a winter’s wage.','portraits');
 retainer(-2.981,.051,-3.793,1.148,'Clerk','Ysme','I used to put the dead at the end of the roll. Now their sons come in to look for them, so I leave them among the living.');
 retainer(6.802,.036,1.338,-1.667,'Scribe','Donnel','A lord’s name needs six lines. He can make it eight if you let him stand over you.')
}
function solar(v){
 const [x,y,z]=point(-2.85,0,-6.322);
 v.upper=[x,y,z,-ang/DEG+103];
 const c=0x193f51;
 hangingLights(.78,1.29,v.rise,1.762,12);
 at(-2.434,0,-1.64,PI/2,()=>bed(0,.03,0,2.28,true));
 rug(-2.79,0,-1.617,5.043,7.359);
 at(-9.516,0,0,PI/2,()=>{for(let j=-1;j<=1;j++)pot(j*3,.03,0,1.386)});
 at(.049,0,9.12,PI,()=>hearth(0,0,0,3.947));
 for(let j=-1;j<=1;j++){
  box(.91+j*4.28,0,-7.83,.224,6.997,.224,0x8d6646,OAK);
  pillar(.91+j*4.28,0,-7.83,.315,v.rise-.18,ivory,STONE);
  pennon(.9+j*4.28,6.419,-7.49,1.28,3.69,c)
 }
 table(4.03,.051,4.715,4.66,1.92,.87,true);
 chair(4.26,.034,6.25,PI,true);
 parchment(3.75,.923,4.923,1.72,.933);
 for(let k of [-1,1]){
  candle(4.071+k*1.872,.933,4.33,.53,true);
  box(4.08+k*1.382,.922,4.73,.37,.112,.637,c);
  bookcase(4.31*k,.019,-9.481,3.478,2.896)
 }
 const [X,Y,Z]=point(4.503,.019,-2.73);
 orbs.push({x:X,y:Y,z:Z});
 at(4.503,.019,-2.73,0,()=>{
  lathe(0,.04,0,[[0,1.13],[.163,1.09],[.542,.513],[.67,.461],[.794,.853],[.938,.978]],18,0x82563a,OAK);
  roundSolid(0,0,0,1.083,2.987);
  drum(0,.951,0,1.22,.072,23,bronze,GILT);
  drum(0,1.02,0,1.174,.034,29,c);
  for(let k=0;k<36;k++){
   let a=TAU*k/36;
   rod([.904*sin(a),1.064,.904*cos(a)],[1.164*sin(a),1.064,1.164*cos(a)],k%3?.014:.032,brass,4)
  }
  drum(0,1.021,0,.096,1.92,8,0xe4b05d,GILT);
  ball(0,1.989,0,.292,.292,.292,0xffc05c,15,8,FIRE);
  torus(0,1.994,0,1.27,.022,brass,42,GILT);
  light(0,1.942,0,6,[1.56,.77,.29],false);
  exhibit(0,1.979,.684,'The brass orrery','A key turns with a small click. The gold sun will move the hours forward. The silver moon starts and stops the clock.','orrery')
 });
 loop(4.503,.05,-2.731,3.146,.068,brass,46,GILT);
 loop(4.503,.047,-2.731,3.323,.042,c,46);
 around(4.503,0,-2.731,3.65,16,i=>{
  tri([-.176,.067,0],[0,.069,-(i%4===0?1.51:.74)],[.176,.067,0],i%4===0?brass:c)
 });
 retainer(7.786,.05,.536,-2.579,'Steward','Hollis','I used to set it by the bells, until I caught the bell ringer setting his watch by me.')
}
function drawOrbits(){
 for(let o of orbs){
  if(dd(cam.x,cam.z,o.x,o.z)>27**2||abs(o.y-cam.y)>10)continue;
  for(let i=0;i<4;i++){
   let M=pose(null,o.x,o.y+1.989,o.z,i*.57,.27+i*.421,.166*i);
   let R=pose(M,0,0,0,time*(.611-.119*i)+1.719*i);
   instance(animal('orbit'+i,()=>{
    const r=.491+.188*i;
    loop(0,0,0,r,.018,brass,31,GILT);
    ball(0,0,r,.067+.019*i,.071+.015*i,.069+.019*i,[0xaacbbf,0x9a362e,0x4b827d,ivory][i],12,6,GILT);
    ball(0,0,-r,.035,.035,.035,brass,9,4,GILT)
   }),R)
  }
 }
}
function ballRoom(v){
 let [x,y,z]=point(-2.481,0,7.442);
 v.lower=[x,y,z,180-ang/DEG+180+27];
 const h=v.rise-.28;
 for(let i=0;i<10;i++)for(let j=0;j<12;j++){
  const k=(i+j)%2;
  carpet(-3.721+i*1.29,.016,-7.24+j*1.294,1.287,1.293,k?0x735047:0xe7c590,FLAGS)
 }
 for(let k of [-1,1]){
  box(2.067,.016,k*7.917,13.418,.017,.167,brass,GILT);
  box(2.067+k*6.622,.016,0,.167,.018,15.89,brass,GILT)
 }
 for(let i of [-1,1]){
  hangingLights(1.216,3.378*i,h,1.293,10);
  for(let k=-1;k<=1;k++){
   let x=1.991+k*4.668;
   pillar(x,0,i*8.263,.148,h,cream,FLAGS);
   pennon(x,3.979,i*8.033,.819,1.737,0x843c48)
  }
 }
 for(let i=-1;i<=1;i++){
  at(10.199,0,4.274*i,-PI/2,()=>{
   table(0,0,0,3.97,.987,.923,true);
   feast(0,.939,0,3.889,.916,true);candle(1.454,.937,0,.497,true)
  });
  at(-5.351,0,i*3.019,PI/2,()=>{pennon(0,3.619,.012,1.676,2.244,wine);eachSide(s=>lamp(s*1.17,1.943,.142,1.05,false))})
 }
 floorslab(1.938,.262,-6.314,6.519,2.53,0xc49063,OAK,.235).tenement=true;
 carpet(1.947,.282,-6.273,6.289,2.316,WHITE,BROCADE,2.32,1);
 retainer(.217,.29,-6.022,.36,'Minstrel','Adel','The first tune I learned here was the one that tells the guests it is time to leave. You try the harp.');
 retainer(7.124,.049,4.321,-2.762,'Courtier','Lady Cerys','Two steps to the left. Half a turn. Now you can see the door. That last part is important.');
 at(3.329,.247,-6.326,-.252,()=>harp(0,0,0));
 for(let j=0;j<2;j++){
  let [x,y,z]=point(1.14+j*2.61,.046,.81+j*.13);
  for(let k of [-1,1]){
   let o=retainer(0,0,0,0,'Courtier',k>0?['Elia','Wenna'][j]:['Benjyn','Ilmer'][j],'Wait for the turn. There, you see? Even the children can do it.');
   o.pair={x,y,z,k,j};waltz(o)
  }
 }
}
function harp(x,y,z){
 at(x,y,z,0,()=>{
  for(let k of [-1,1])box(k*.719,.024,0,.257,.179,.758,0x70432a,OAK);
  box(0,.159,0,1.69,.283,.338,0xc58844,OAK);
  harpHere={p:point(),a:ang,strings:[]};
  for(let i=0;i<11;i++){
   let u=i/11,t=(i+1)/11;
   let top=v=>[-.839+v*1.677,2.741-v*.88+.162*cos(v*5.6),0],base=v=>[-.839+v*1.677,.346+v*.618,0];
   rod(top(u),top(t),.097,0xa77543,8,.094);
   rod(base(u),base(t),.146,0x91532b,8,.147);
   let v=u+.05;harpHere.strings.push(stringPoints(v));
   ball(...top(v),.039,.114,.139,brass,6,4,GILT)
  }
  pillar(-.839,.313,0,.134,2.57,brass,GILT,9);
  rod([.836,.133,0],[.836,2.014,0],.087,bronze,8);
  for(let k=0;k<11;k++){
   let t=(k+.5)/11,v=t+.046,Y=.346+t*.618;
   const u=-.839+t*1.677;
   torus(u,Y,.152,.046,.011,brass,10,GILT);
   ball(u,Y,.16,.024,.024,.014,k%2?0x1f5348:0x80212f,7,4,GILT);
   ball(u,2.744-t*.88+.163*cos(t*5.6),.13,.044,.047,.038,brass,7,4,GILT)
  }
  rod([-.839,.31,.142],[.838,.921,.142],.012,brass,6);
  rod([-.839,.472,.142],[.838,1.061,.142],.012,brass,6);
  for(let j=0;j<9;j++){
   drum(-.839,.619+j*.234,0,.122,.024,11,bronze,GILT);
   ball(-.838,.735+j*.235,.12,.051,.077,.025,0x164b4a,7,5,GILT)
  }
  box(.011,.211,.169,1.624,.164,.036,WHITE,BROCADE);
  for(let k of [-1,1])box(.011,.288+.082*k,.199,1.638,.019,.033,brass,GILT);
  solid(0,0,0,1.96,2.3,.622);
  exhibit(0,1.419,.343,'The ballroom harp','A row of dark notches marks the strings most worn by the players. The last one has a twist of green thread.','harp')
 })
}
function painted(v){
 const [x,y,z]=point(-2.897,0,-6.721);
 v.upper=[x,y,z,157-ang/DEG];
 const h=v.rise-.256;
 hangingLights(-.934,.164,h,1.374,10);
 at(1.282,0,-5.678,0,()=>{
  bed(0,.092,0,2.672,true);
  for(let k of [-1,1]){
   table(k*2.43,.029,-.19,1.27,1.17,.833,true);
   candle(k*2.43,.842,-.27,.381,true);
   box(k*1.443,.5,-1.127,.136,2.42,.088,brass,GILT);
   ball(k*1.455,2.92,-1.119,.13,.17,.13,brass,9,6,GILT)
  }
  box(0,2.819,0,3.122,.092,2.761,0x723344,BROCADE);
  box(0,.962,-1.316,2.934,1.794,.123,0x5a2131,BROCADE);
  torus(0,1.811,-1.216,.581,.061,brass,21,GILT);
  for(let j=0;j<7;j++){
   let a=j*TAU/7,b=(j+3)*TAU/7;
   rod([sin(a)*.563,1.811+.563*cos(a),-1.189],[sin(b)*.563,1.811+.563*cos(b),-1.189],.023,brass,5)
  }
 });
 rug(1.232,.03,-4.391,8.621,6.359,true);
 const cols=[0x276768,0x315465,0x416251,0x843e3a];
 // Gilded reliefs of ships at dawn, day, dusk and night.
 for(let j=0;j<4;j++){
  at(-5.579,0,-4.11+j*2.71,PI/2,()=>{
   box(0,.566,0,2.23,2.912,.105,cols[j]);
   for(let k of [-1,1]){box(k*1.15,.48,0,.147,3.091,.223,brass,GILT);box(0,1.954+k*1.458,.062,2.307,.115,.161,brass,GILT)}
   ball(-.45+.275*j,2.997,.041,.299,.299,.043,j===3?ivory:0xe9b458,12,7,GILT);
   rod([0,1.23,.108],[0,2.937,.103],.03,bronze);
   tri([0,1.82,.118],[.83,1.774,.112],[0,2.836,.106],0xeac791);
   tri([-.63,1.782,.107],[-.067,1.782,.109],[-.066,2.606,.113],ivory);
   quad([-.47,1.163,.147],[.537,1.163,.147],[.876,1.621,.123],[-.921,1.581,.118],0x864324);
   for(let k=0;k<3;k++)for(let i=-3;i<=3;i++)ball(i*.306,.741+k*.169+.059*sin(i+k),.107,.195,.106,.043,0x447476+k*0x101010,6,4)
  })
 }
 for(let k of [-1,1]){
  at(k*2.564,0,8.737,PI,()=>{bookcase(0,.016,0,3.738,2.731);pot(-1.361,2.744,0,.817)});
  rug(k*2.638,.018,5.633,3.062,3.313)
 }
 wall(6.11,0,-6.939,.252,h,6.477,paleRose,STONE);
 wall(6.11,0,6.473,.252,h,6.696,paleRose,STONE);
 for(let k of [-1,1])pillar(6.11,.036,k*3.427,.296,h-.044,ivory,FLAGS);
 at(8.543,0,0,-PI*.5,()=>{
  table(0,.016,0,4.527,1.694,.818,true);
  for(let j=-1;j<=1;j++){
   crate(1.547*j,.837,-.439,.557);
   for(let i=0;i<3;i++)drum(1.547*j+i*.249-.29,.839,.186,.096,.348,9,cols[(i+j+4)%4],LINEN)
  }
  candle(-1.937,.838,.234,.366,true)
 });
 at(8.711,0,5.628,PI,()=>{
  bed(0,.051,0,1.678);rug(0,0,.37,2.697,3.821,true);
  table(0,.023,2.113,1.949,1.081,.621);
  for(let i=0;i<9;i++)box(-.6+.29*(i%3),.667+.269*floor(i/3),2.061,.269,.269,.269,cols[i%4]);
  for(let i=0;i<4;i++)ball(.497+.12*(i%2),.732+.142*floor(i/2),2.161,.117,.117,.117,brass,6,4);
  exhibit(.041,1.525,2.34,'A little city','A boy has laid out three hills with wooden bricks. A straw boat is caught in the washbasin. It has a green ribbon for a sail.','blocks')
 });
 at(8.868,.001,-6.41,0,()=>{table(0,.023,0,2.341,1.376,.899,true);amphora(-.29,.939,-.13,.764,0x437791);crock(.57,.944,.012,1.311,cream)});
 retainer(4.291,.055,1.47,-1.688,'Handmaid','Nella Rose','He kept sending little boats out on the fishpond until one sank. Now every boat has a name and a ribbon so we can find it.');
 retainer(-2.064,.047,-2.65,1.54,'Courtier','Lady Mabel','The sea in the paintings keeps getting bluer. He sends for the painters when there’s a storm.')
}
function prepareWings(){
 for(let v of wings){
  if(v.gallery){
   let [x,y,z]=v.view,s=site('The Minstrels’ Gallery',x,z,89,'Above the doors of the Great Hall, the players take their places as the court enters. There are galleries behind both arcades.','keep',y,-11);s.lofty=true;continue
  }
  for(let level of [0,1]){
   const [x,y,z,b]=level?v.upper:v.lower;
   let title=v.hand?(level?'The Hand’s Solar':'The Rolls Office'):(level?'The Painted Chamber':'The Queen’s Ballroom');
   let text=v.hand?(level?'Turn the brass model of the heavens to advance the hour. The staircase returns to the records below.':'An entire floor of payment rolls above the map room. A second flight leads to the solar.'):(level?'The royal apartments look out across the lower ward. Find the painted ships and the child’s wooden city.':'Dance with Lady Cerys in the wine-red gown beside the windows. You can also play Adel’s harp.');
   let s=site(title,x,z,b,text,'keep',y,0);s.lofty=true
  }
 }
}
function clockwork(){
 storyPanel('The Hand’s Solar',sunpresets[day].name,'The sun, moon and four brass spheres turn together over a painted sea.',[
  ['Advance to '+sunpresets[(day+1)%4].name.toLowerCase(),()=>{changeDay();render();clockwork()}],
  [prefs.cycle?'Stop the clock':'Let the hours pass',()=>{prefs.cycle=!prefs.cycle;resumeGame();notify(prefs.cycle?'The clock is running':'The clock has stopped')}],
  ['Step away',resumeGame]
 ])
}
function waltz(o){
 const {j,k,x,y,z}=o.pair,t=time+4*j;
 if(o.focus)return;
 const a=t*.581+j*.351,c=sin(t*1.162),radius=.699+.164*c;
 o.x=x+k*radius*sin(a)+.42*sin(t*.76);o.z=z+k*radius*cos(a)+1.569*sin(.35*t);
 o.a=a+(k>0?PI:0);o.walk=.371+.158*cos(t*2.324);o.phase=t*4.648+PI*j
}
// Each upper wing has a two-storey walk graph. Both grids share the flight
// along their cut edges. The room approach uses the regular street planner.
function floorPlan(v){
 const n=ceil(max(v.w,v.d)*3)+8,A=n*n,N=A*((v.gallery||v.single)?1:2);
 const vertices=Array(N),fwd=new Int32Array(N),queue=new Int32Array(N);
 const co=cos(v.a),si=sin(v.a);
 for(let k=0;k<N;k++){
  let u=(k%n-n*.5)/3,t=(floor(k/n)%n-n*.5)/3;
  if(abs(u)>v.w/2-.42||abs(t)>v.d/2-.42)continue;
  let x=v.x+u*co+t*si,z=v.z+t*co-u*si;
  let y=v.y+(k<A?0:v.rise);
  if(v.gallery)y=v.y+v.rise*clamp((t-flightZ)/(upperZ-flightZ));
  if(!v.gallery&&abs(u+7.05)<1.15&&abs(t)<5.849)y=v.y+v.rise*clamp(.5-t/11.676);
  let h=floorAt(x,z,y);
  if(abs(h-y)>.41||obstructed(x,h,z,.337))continue;
  vertices[k]={x,z,y:h}
 }
 function nearest(p){
  let [u,t]=localWing(v,p.x,p.z),g=round(u*3+n*.5)+n*round(t*3+n*.5);
  let best=1e4,start=-1;
  for(let level of [0,A])for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){
   let i=g+level+x+z*n,w=vertices[i];if(!w||abs(w.y-p.y)>.71)continue;
   let d=dd(p.x,p.z,w.x,w.z)+(p.y-w.y)**2;
   if(d<best){best=d;start=i}
  }
  return start
 }
 return (a,b)=>{
  let i0=nearest(a),end=nearest(b);if(i0<0||end<0)return null;
  fwd.fill(-1);fwd[i0]=i0;let read=0,len=0;queue[len++]=i0;
  while(read<len){
   let i=queue[read++],o=vertices[i];if(i===end)break;
   let touch=j=>vertices[j]&&abs(o.y-vertices[j].y)<.412;
   function visit(j){if(fwd[j]===-1&&touch(j)){queue[len++]=j;fwd[j]=i}}
   for(let dx of [-1,1]){
    visit(i+dx);visit(i+n*dx);
    for(let dz of [-n,n])if(touch(i+dx)&&touch(i+dz))visit(i+dx+dz)
   }
   if(!v.gallery)visit(i<A?i+A:i-A)
  }
  if(fwd[end]<0)return null;
  let pts=[],left=0;
  for(let i=end;;i=fwd[i]){
   let o=vertices[i];pts.push({...o,left});if(i===i0)break;
   let k=vertices[fwd[i]];left+=hypot(o.x-k.x,o.z-k.z,o.y-k.y)
  }
  return pts.reverse()
 }
}
function roomApproach(P,s,wing,to){
 if(wing){
  const local=wing===to,pt=local?s:{x:wing.stairHead[0],y:wing.stairHead[1],z:wing.stairHead[2]};
  const search=wing.plan||(wing.plan=floorPlan(wing));
  const pts=search(P,pt);
  return pts?{pts,task:local?'':wing.down.label}:null
 }
 const [x,y,z]=to.stairBase,route=ordinaryLeg(P,{x,y,z,name:'Palace door'});
 if(route&&!route.task)route.task=to.up.label;
 return route
}
function palaceLeg(P,s){
 const startLoft=loftHere(P.x,P.y,P.z),endLoft=loftHere(s.x,targetFloor(s),s.z);
 if(startLoft||endLoft)return atticTrip(P,s,startLoft,endLoft);
 if(s.den||inLair(P.x,P.y,P.z))return pitLeg(P,s);
 const aa=garretHere(P.x,P.y,P.z),bb=garretHere(s.x,targetFloor(s),s.z);
 if(aa||bb)return bunkRoute(P,s,aa,bb);
 const high=outerWalkAt(P.x,P.y,P.z),dest=outerWalkAt(s.x,targetFloor(s),s.z);
 if(high||dest&&!wingAt(P.x,P.y,P.z))return patrolPath(P,s,high,dest);
 const a=wingAt(P.x,P.y,P.z),b=wingAt(s.x,targetFloor(s),s.z);
 return a||b?roomApproach(P,s,a,b):ordinaryLeg(P,s)
}
