const septVoices=[
 ['The Mother','The lowest candles have burnt away. A line of tiny white shoes has been left on the cool marble.'],
 ['The Smith','Someone has placed a broken wheel spoke here with the two halves bound up in copper wire.'],
 ['The Warrior','A folded gold cloak rests on the plinth, its hem freshly washed.'],
 ['The Father','A parchment asks for a just hearing. The name at the bottom has been rubbed away.'],
 ['The Maiden','A wreath of blue flowers has been threaded with river pearls.'],
 ['The Crone','The old woman’s lamp is hollow. A small ladder gives the lamplighter access before dawn.'],
 ['The Stranger','A single coin lies in the shadows beside a curl of singed paper.']
];
function dome(x,y,z,r,h,c,m=SLATE,n=42,bands=10,ribs=true){
 for(let j=0;j<bands;j++){
  let a=j*PI/2/bands,b=(j+1)*PI/2/bands;
  frustum(x,y+sin(a)*h,z,r*cos(a),(sin(b)-sin(a))*h,r*cos(b),n,c,m,0);
  if(ribs)around(x,y,z,0,14,()=>{
   rod([0,sin(a)*h,r*cos(a)],[0,sin(b)*h,r*cos(b)],r*.013,brass,7,r*.013,GILT)
  })
 }
}
function septSpire(x,y,z,i){
 at(x,y,z,0,()=>{
  const h=32+(i%3)*1.85;
  roundSolid(0,-2,0,3.17,h+1);
  lathe(0,-1,0,[[0,3.41],[2.95,3.41],[3.42,3.14],[10.6,3.14],[10.81,3.4],[11.09,3.39,brass,GILT],[11.51,3.02],[21.2,3.02],[21.66,3.65],[22.12,3.71,brass,GILT],[22.35,3.25],[26.2,3.25],[26.63,3.67],[26.92,3.62,brass,GILT],[27.37,2.62],[h,2.51],[h+.52,2.93],[h+.74,2.93,brass,GILT]],14,ivory,FLAGS);
  around(0,0,0,2.99,7,()=>{
   lancet(0,12.89,0,1.27,6.46,WHITE,0xfad197,STAINED);
   archFill(0,21.61,.24,1.66,3.18,0x372521);
   arch(0,21.61,.31,1.7,3.24,.115,.27,ivory,FLAGS,7);
   box(0,24.96,.17,2.36,.21,.78,ivory,FLAGS);
   frustum(0,21.73,.37,.41,.75,.18,7,brass,GILT)
  });
  frustum(0,h-.23,0,2.85,9.35,.51,14,0x6da0ac,GILT);
  around(0,0,0,0,7,()=>{
   rod([0,h-.23,2.81],[0,h+9.44,.44],.096,brass,6,.062,GILT);
   frustum(0,h-.3,2.62,.193,3.81,.014,6,ivory,FLAGS)
  });
  ball(0,h+9.53,0,.64,.86,.64,brass,8,5,GILT);
  frustum(0,h+10,0,.19,2.28,.004,7,brass,GILT)
 })
}
function effigy(x,y,z,i){
 at(x,y,z,0,()=>{
  let c=i===6?0x585653:0xf4e3c4;
  lathe(0,0,0,[[0,1.08],[.22,1.08],[.35,.87],[1.22,.88],[1.43,1.04,brass,GILT],[1.57,1.04]],10,ivory,FLAGS);
  lathe(0,1.56,0,[[0,.87],[.31,.83],[1.71,.52],[2.21,.48],[2.99,.66],[3.31,.69],[3.45,.37]],12,c);
  around(0,1.6,0,0,12,()=>rod([0,0,.85],[0,2.22,.41],.09,tint(c,.91),5,.061));
  ball(0,5.39,0,.41,.55,.48,c,10,7);
  if(i===6){ball(0,5.39,.18,.39,.48,.36,0x3c3530);ball(0,5.72,-.14,.5,.45,.44,c)}
  else{
   ball(0,5.56,-.128,.47,.52,.53,c,9,6);
   rod([0,5.51,.41],[0,5.31,.56],.094,tint(c,.94),5,.065);
   torus(0,5.51,-.47,.91,.079,brass,18,GILT)
  }
  eachSide(k=>{
   let tip=[.91*k,3.71+i%2*.46,.57];rod([k*.57,4.72,0],tip,.28,c,8,.216);
   rod(tip,[.29*k,4.12,.98],.212,c,7,.143);
   ball(.29*k,4.12,.98,.148,.2,.16,c);
   if(i%2===1)rod([k*.97,2.08,.17],[k*.67,4.55,.27],.18,c,7,.21)
  });
  if(i===5)lamp(0,3.73,1.14,1.25);else ball(0,4.08,1,.31,.3,.31,brass,8,5,GILT);
  roundSolid(0,0,0,1.06,5)
 },.97)
}
function greatSept(){
 tile(-164,-31);
 at(-164,SEPT,-31,0,()=>{
  const R=23,dist=R*cos(PI/7),span=R*2*sin(PI/7);
  drum(0,-.1,0,26.7,.23,42,ivory,FLAGS);drum(0,.13,0,23.43,.26,42,cream,FLAGS);
  for(let i=0;i<7;i++){
   let a=TAU*i/7;at(0,0,0,a,()=>walkPlane(0,.39,0,span,43.54))
  }
  drum(0,.391,0,20.91,.034,42,ivory,FLAGS);
  // Seven seats around a single open nave.
  around(0,0,0,dist,7,(i,a)=>{
   if(i===0||i===2||i===5){
    gateway(0,.3,0,span+.33,18.4,1.21,6.7,11.14,WHITE,FLAGS,ivory,15,1.37);
    arch(0,.31,.63,8.32,12.56,.51,.7,cream,FLAGS,19,1.54);
    eachSide(s=>{
     pillar(5.11*s,.36,1.06,.73,13.61,ivory,FLAGS);
     pillar(5.11*s,.36,-1.11,.49,14.25,ivory,FLAGS);
     fireBowl(5.08*s,.12,3.41,1.27);
     standing(3.74*s,.4,-1.14,0,'Septa')
    });
    steps(0,.01,3.32,8.21,6.14,.41,4,ivory,FLAGS);
    wheelWindow(0,15.69,.77,2.31);wheelWindow(0,15.69,-1,2.37)
   }else{
    wall(0,0,0,span+.38,18.72,1.2,WHITE,FLAGS);
    eachSide(s=>{lancet(4.73*s,3.96,.63,3.41,11.7,ivory,WHITE,STAINED,1);at(0,0,0,PI,()=>lancet(5.05*s,3.61,.66,3.62,11.25,ivory,WHITE,STAINED,1))});
    wheelWindow(0,11.82,.75,2.53);
    at(0,0,0,PI,()=>wheelWindow(0,11.82,.76,2.91))
   }
   box(0,18.36,0,span+.59,.56,2.21,cream,FLAGS);
   box(0,18.92,0,span+.75,.15,2.49,brass,GILT);
   box(0,19.08,0,span+.95,.61,2.37,ivory,FLAGS);
   for(let j=-4;j<=4;j++)frustum(j*1.95,19.61,.53,.245,j%2?1.41:2.3,0,6,brass,GILT);
  });
  around(0,.42,0,22.72,7,(i,a)=>{
   septSpire(0,0,0,i);
   at(0,0,-6.61,PI,()=>{
    drum(0,.018,0,2.97,.19,14,cream,STONE);
    effigy(0,.22,0,i);
    for(let j=0;j<15;j++){
     let a=(j-7)*.188;
     candle(2.34*sin(a),.213,2.34*cos(a),roll(.16,.49),j===7)
    }
    exhibit(0,1.38,2.56,septVoices[i][0],septVoices[i][1],'votive');
    light(0,6,2.53,9,[2.6,1.87,1.06],false)
   })
  },PI/7);
  // A shallow gallery, stained-glass drum and ribbed, gold-capped dome.
  around(0,0,0,11.86,14,(i,a)=>{
   pillar(0,.4,0,.54,13.54,ivory,FLAGS,14);roundSolid(0,.4,0,.77,14);
   at(2.55,0,-.59,PI/14,()=>arch(0,12.94,0,4.69,4.41,.42,.89,ivory,FLAGS,12,1.45))
  },PI/14);
  for(let i=0;i<28;i++){
   let a=TAU*i/28,b=TAU*(i+1)/28,p=(r,h,k)=>[sin(k)*r,h,cos(k)*r];
   quad(p(20.8,18.44,a),p(20.8,18.44,b),p(13.74,21.31,b),p(13.74,21.31,a),0x578c91,SLATE);
   quad(p(20.8,18.42,a),p(20.8,18.42,b),p(12.02,17.39,b),p(12.02,17.39,a),ivory,FLAGS);
   quad(p(12.02,17.39,a),p(12.02,17.39,b),p(13.69,21.3,b),p(13.69,21.3,a),cream,FLAGS)
  }
  around(0,21.03,0,13.53,28,()=>{
   box(0,0,0,3.15,6.13,.54,ivory,FLAGS);
   lancet(0,.46,.28,1.7,4.83,ivory,WHITE,STAINED);
   at(0,0,0,PI,()=>lancet(0,.46,.29,1.7,4.83,ivory,WHITE,STAINED))
  });
  drum(0,26.91,0,14.33,.42,42,brass,GILT,0);
  dome(0,27.29,0,14.21,13.61,0x6c9b9e,SLATE);
  dome(0,27.13,0,13.8,13.35,0x93744d,GILT,42,10,false);
  lathe(0,40.45,0,[[0,2.17],[.61,2.16],[1.14,1.56,ivory,FLAGS],[3.61,1.53,ivory,FLAGS],[3.93,1.86],[6.15,.1]],14,brass,GILT);
  torus(0,47.7,0,1.22,.14,brass,21,GILT);
  for(let j=0;j<7;j++){let a=j*TAU/7,b=(j+3)*TAU/7;rod([sin(a)*1.19,47.7+cos(a)*1.19,0],[sin(b)*1.19,47.7+cos(b)*1.19,0],.081,brass,7,.081,GILT)}
  loop(0,.46,0,9.8,.083,brass,49,GILT);loop(0,.46,0,8.7,.115,0x63523a,49);
  for(let j=0;j<7;j++){
   let a=j*TAU/7,b=(j+3)*TAU/7;
   rod([sin(a)*8.51,.455,cos(a)*8.51],[sin(b)*8.51,.455,cos(b)*8.51],.089,brass,6,.089,GILT);
   rod([sin(a)*5.28,21,cos(a)*5.28],[sin(a)*7.6,10.37,cos(a)*7.6],.043,brass,6,.043,GILT)
  }
  loop(0,10.37,0,7.61,.142,brass,42,GILT);
  around(0,10.46,0,7.58,42,()=>candle(0,0,0,.51));
  fountain(0,.451,0,.67);light(0,6,0,14,[3.83,3.18,2.55],false);
  eachSide(s=>{for(let j=-2;j<=2;j++){
   let x=s*6.41;
   box(x,.84,j*3,3.09,.24,.62,0xd4a875,OAK);solid(x,.43,j*3,3.09,.69,.62);
   eachSide(q=>box(x+q*1.28,.426,j*3,.16,.48,.51,0xb78b62,OAK));
  }});
  standing(-2.87,.434,-3.52,.15,'Septon','Eldon');standing(3.84,.434,5.21,-2.55,'Worshipper','Minna');
  standing(1.11,.43,10.55,PI,'Septa','Septa Arwyn');standing(6.44,.43,-4.15,-1.57,'Worshipper');
  exhibit(0,1.5,2.27,'The seven-pointed star','Local children walk the seven lines barefoot on the eve of a wedding. The marble at the crossings is worn into shallow cups.','sept');
  eachSide(k=>{tree(12*k,0,26,.99,1);tree(16*k,0,24.2,1.41,1);pot(k*8.31,0,27.1,1.37)})
 })
}
function dragonpit(){
 tile(33,-137);
 at(33,PIT,-137,0,()=>{
  const r=30,n=28,l=TAU*r/n;
  drum(0,-.19,0,31,.32,56,0x897467,COBBLE);drum(0,.14,0,21,.09,56,0x534d46,EARTH);
  around(0,0,0,0,14,()=>walkPlane(0,.22,0,6.92,60));
  around(0,0,0,r,n,(i,a)=>{
   let h=roll(12,18.7);
   if(i===0||i===1||i===n-1)return;
   if(i===7||i===14||i===21){
    gateway(0,0,0,l+.26,13.5,3.41,4.36,6.62,0x897566,STONE,0x887770,11,1.3)
   }else if(i%3!==2){
    wall(0,-.31,0,l+.54,h,2.8,0x897668,STONE,.49);
    at(0,0,0,PI,()=>{
     archFill(0,1.05,1.44,4.47,7.41,0x312723);
     arch(0,1.02,1.51,4.58,7.49,.45,.94,0x755445,STONE,11,1.26);
     for(let j=-2;j<=2;j++)box(j*.73,1.02,1.54,.097,5+.39*(2-abs(j)),.16,iron);
     box(0,1.07,1.58,4.81,.17,.38,0x362624)
    });
    archFill(0,3.09,1.43,3.37,4.74,0x2e211b);arch(0,3.06,1.51,3.37,4.74,.35,.77,0x997b56,STONE,9);
    for(let j=0;j<7;j++){let X=j-.3*l;box(X,h-.46,0,roll(.6,1.2),roll(.21,1.94),roll(1.42,2.6),0x92796b,STONE)}
   }else{
    pillar(-2.46,.1,0,.74,11.69,0x826c5c,STONE,9,false);pillar(2.54,.1,0,.74,11.69,0x826c5c,STONE,9,false);
    arch(0,.14,0,3.82,11.3,1.2,2.01,0x896f5b,STONE,9,1.54);
    eachSide(s=>roundSolid(s*2.46,.1,0,.99,11.69))
   }
   if(i%2===0){
    let len=ri(4,10),c=pick([0x735947,0x665550,0x96765d]);
    for(let j=0;j<len;j++){
     let p=t=>[0,11+sin(t*PI/25)*22.5,(cos(t*PI/25)-1)*30];
     rod(p(j),p(j+1),1.17,c,8,1.07,STONE,3)
    }
    ball(0,1,-2.71,1.63,2,1.46,c,6,4,ROCK,.28);
    roundSolid(0,0,-2.71,1.21,2.5)
   }
  });
  // Fragments of the collapsed shell cling to the ribs above the former roosts.
  for(let j=0;j<28;j++){
   if(j<2||j===27||j%5===2)continue;
   let t=2+ri(0,3);
   for(let k=0;k<t;k++){
    let p=(q,m)=>[sin(q*TAU/28)*cos(m*PI/25)*30,12+sin(m*PI/25)*22.37,cos(q*TAU/28)*cos(m*PI/25)*30];
    quad(p(j,k),p(j+1,k),p(j+1,k+1),p(j,k+1),0x5f514e,SLATE)
   }
  }
  gateway(0,0,29.54,19.64,18.7,3.11,9.68,14.2,0x8a7164,STONE,0xca9f67,15,1.52);
  for(let s of [-1,1]){
   box(s*7.31,0,31.32,4.88,9.21,.49,0x6f5a38,GILT);box(s*7.31,8.79,31.56,5.06,.28,.44,bronze,GILT);
   for(let j=0;j<7;j++)for(let i=0;i<4;i++)ball(s*(5.59+i),.85+j*1.21,31.62,.123,.123,.11,brass,6,4,GILT);
   turret(10.06*s,-.1,28,3.81,22.36,STONE,0x8a7061,0,false);roundSolid(10*s,0,28,3.82,23);
   tree(s*16,.14,28.39,.89,1)
  }
  for(let j=0;j<134;j++){
   let a=roll(.2,6.1),r=roll(16,26),x=sin(a)*r,z=cos(a)*r;
   if(abs(x)<4.4||abs(z)<4.3)continue;
   let s=roll(.3,1.75);
   ball(x,.22,z,s,roll(.43,1.12)*s,s*.91,pick([0x7b5a42,0x837569,0xa88b6a,0x61574d]),6,4,ROCK,.28);
   if(s>.69)roundSolid(x,.23,z,s*.87,s*.94)
  }
  // A row of colossal blackened ribs set into the soil.
  for(let j=0;j<9;j++){
   let z=-8.5+j*2.08,r=2.27+sin(j*.419)*2.79;
   ball(-8,.39,z,.93,.57,1.12,0x9b866a,7,5,ROCK);
   eachSide(k=>{
    for(let i=0;i<5;i++){
     let p=i=>[-8+k*r*sin(i*.54),.37+r*.8*(1-cos(i*.54)),z-i*.22];
     rod(p(i),p(i+1),.33-i*.053,0xab987d,7,i===4?0:.277-i*.053,STONE)
    }
   })
  }
  for(let i=0;i<9;i++){
   let a=i*TAU/9;
   drum(10.3*cos(a),.24,9.2*sin(a),.64,.39,8,0x423931,GILT);
   torus(10.3*cos(a),1.06,9.2*sin(a),.58,.136,0x594937,11,GILT)
  }
  exhibit(-5.4,1.39,8.59,'Scorched bone','The underside is still pale and smooth. All along the ridge the bone has melted into a surface like black glass.','bone');
  exhibit(10.3,1.13,0,'The great rings','Every chain is gone. Each ring has a groove worn deep into the side facing the centre of the pit.');
  standing(2.21,.23,18.13,2.62,'Keeper','Old Perwyn');
  standing(-1.28,.23,-2.79,1.78,'Scavenger','Talla');
  standing(-5.32,.24,24.22,0,'Gold cloak');
  for(let j of [-1,1]){fireBowl(5.1*j,.03,33.07,.97);pot(j*13,0,27.4,1)}
 })
}
function buildMonuments(){fixed(831,()=>{greatSept();dragonpit();buildLairs()})}
