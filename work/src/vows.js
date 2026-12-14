// A small wedding in the palace sept. Two citizens and one septon leave
// their ordinary stations for a short performance on the actual aisle.
let ceremony=null;
const bridalParty=[],damask=[['Pomegranate red',0x9b253c],['The blue of the bay',0x19698f],['Gorse yellow',0xe2a334],['Myrtle green',0x2a724e]];
function weddingGuests(){
 const couple=[['Willa of the Seven Bells','Bell ringer',166.835,18.868,-2.349],['Pate Potmend','Basin mender',165.221,18.935,2.366]];
 for(let [i,[name,role,x,z,a]] of couple.entries()){
  let o=standing(x,52.14,z,a,role,name);
  people.push(o);assignFace(o,people.length);o.nupts=i+1;
  let A=o.look;
  Object.assign(A,{woman:!i,gown:!i,age:3,beard:!!i,rich:true,apron:false,pack:false,hat:0,hair:i?0x423126:0x663621,cloth:i?0x213e51:0xf7d4a1,trim:i?0xba8a46:damask[0][1],size:i?1.043:.97,build:i?1.093:.999,bride:!i});
  bridalParty.push(o)
 }
}
function dressBride(){
 if(!bridalParty.length)return;
 const o=bridalParty[0],col=damask[unlocks.border||0][1];
 if(o.look.trim===col)return;
 o.look.trim=col;
 for(let i=0;i<3;i++){
  let k=o.id*3+i;
  rigCache.get(k)?.puppet?.dispose();rigCache.delete(k)
 }
}
function bridalCape(A){
 // Folded cloth, metallic embroidery, and a double chain at the neck.
 const fabric=0x962834;
 let row=(a,v)=>{
  let w=.283+.167*v+.066*sin(v*PI);
  return [a*w,1.433-1.246*v-.075*a*a*(1-v),-.108-.235*v+.033*cos(a*17)-.034*sin(PI*v)+.068*a*a]
 };
 for(let i=0;i<14;i++){
  let a=i/7-1,b=a+1/7;
  for(let [s,t,c] of [[0,.043,brass],[.043,.772,i===0||i===13?A.trim:fabric],[.772,.797,brass],[.797,.969,A.trim],[.969,1,brass]]){
   quad(row(a,s),row(b,s),row(b,t),row(a,t),c,c===brass?GILT:BROCADE,.119,t-s,.94,1,.119*i)
  }
  let p=row((a+b)*.5,.878);ball(p[0],p[1],p[2]-.017,.013,.023,.009,0xffd986,5,3,GILT)
 }
 for(let s of [-1,1]){
  ball(.172*s,1.387,.098,.054,.052,.051,A.trim,10,6,BROCADE);
  for(let j=0;j<4;j++){
   let p=u=>[s*.176*(1-u),1.405-.096*sin(1.81*u),.115+.072*u];
   rod(p(j/4),p((j+1)/4),.008,brass,5,.008,GILT)
  }
 }
 ball(0,1.29,.183,.034,.044,.029,A.trim,7,4,GILT)
}
function partyLine(o){
 if(o.nupts===1)return unlocks.wedding?'The first person to complain when I ring the bells tomorrow will be my husband. I’m looking forward to it.':unlocks.thread?'I saw the thread you picked. I’m keeping a piece for the mare’s bridle.':'I once rang the bells for a prince. Today I’m getting married, so I’ve left a spoon with my sister. She’s to strike it against the side of a pot.';
 if(o.nupts===2)return unlocks.wedding?'Thirty-seven people have told me to get on the horse. Not one’s asked how I intend to get down.':'Willa and I have been walking home together for nineteen years. It took us this long to agree where we’d actually live.';
 if(!northFolk.includes(o)||!unlocks.wedding)return null;
 return ({'Gerold':'I wrote down what they said. I’ve left room in the margin for a second thumbprint in case you come back.','Lenn':'I’ve put the wedding cloak over the mare’s back. Now it’s the cleanest it’s been since winter.','Tyana':'We found the hem caught in the door. Willa picked up a needle and had it sewn back on before the bells stopped.','Pate the Elder':'My son tied his laces all by himself. Can’t say I was ready for that.'})[o.name]
}
function weddingTrail(key){
 let target=treasures.find(o=>o.extra===key);
 townMarker(target,target.title,key==='hem'?'The Maidenvault':'The Royal Sept')
}
function invitations(o,actions){
 if(o.nupts||northFolk.includes(o)&&['Gerold','Pate the Elder','Lenn','Tyana','Alysanne Grey'].includes(o.name)){
  actions.unshift([unlocks.wedding?'Take me back to the register':'Where can I witness the wedding?',()=>weddingTrail('vows')]);
  if(!unlocks.thread)actions.push(['Find the wedding cloak',()=>weddingTrail('hem')])
 }
}
function northRites(t){
 if(t.extra==='hem'){
  const possible=damask.map(([label],i)=>[(unlocks.thread&&unlocks.border===i?'✓  ':'')+label,()=>{
   unlocks.border=i;unlocks.thread=true;dressBride();chime(.86);
   let line='Tyana sews the last little pearls onto the '+label.toLowerCase()+' border. “There. Watch for it when she comes through the door.”';
   record('A cloak of four colours',line,'The Maidenvault');
   storyPanel('The Maidenvault','Tyana',line,[['Mark the marriage register',()=>weddingTrail('vows')],['Close',resumeGame]])
  }]);
  storyPanel('The Maidenvault',t.title,t.text+' Tyana holds out the threads.',[...possible,['Leave it for now',resumeGame]]);return
 }
 const visit=['Find the cloak in the Maidenvault',()=>weddingTrail('hem')];
 if(t.extra==='mare'){
  storyPanel('The Royal Stables',t.title,t.text,[['Mark the register',()=>weddingTrail('vows')],visit,['Close',resumeGame]]);return
 }
 let label=damask[unlocks.border||0][0].toLowerCase();
 const s=unlocks.wedding?'Below the names of Pate and Willa the ink has dried around the whorls of your thumb. You remember the '+label+' thread in the bride’s cloak.':t.text+' Gerold nudges the inkpot your way.';
 storyPanel('The Royal Sept  ·  A wedding',t.title,s,[[unlocks.wedding?'Remember the wedding':'Press your thumb to the page and witness the vows',beginVows],visit,['Close',resumeGame]])
}
const vowsScript=[
 [0,'The Royal Sept','The wedding of Willa and Pate'],
 [4.41,'Pate','I think your sister’s got my best pot.'],
 [7.44,'Willa','I know. I gave it to her.'],
 [12.17,'Gerold','Where shall I say you will live?'],
 [15.78,'Pate','Wherever the pans need mending.'],
 [19.35,'Willa','On the Street of Flour. Above the pie shop.'],
 [23.08,'Pate','Aye. Above the pie shop.'],
 [26.41,'Gerold','And do you take each other?'],
 [29.6,'Willa and Pate','I do.'],
 [32.1,'The North Court','A spoon strikes a copper pot.']
];
function vowsGuest(i,x,z,a){
 let q={x,y:52.224,z,a,seed:38071+i*57,role:['Handmaid','Steward','Washerwoman','Clothier','Courtier','Mason','Septa','Cook','Courtier','Handmaid','Sailor','Steward','Tailor','Merchant','Minstrel','Minstrel'][i]};
 assignFace(q,5370+i);
 q.ceremony=true;return q
}
function beginVows(){
 setMode('vows');dressBride();
 const pair=bridalParty.map(o=>({...o,ceremony:true})),gerold={...northFolk.find(o=>o.name==='Gerold'),ceremony:true},guests=[];
 for(let k=0;k<16;k++){
  let s=k%2?1:-1;
  guests.push(vowsGuest(k,181.103+1.653*(floor(k/2)%4),16.5+s*(k<8?1.957:3.138),s>0?PI-.6:.6))
 }
 Object.assign(gerold,{x:190.346,y:52.387,z:16.536,a:-PI/2});
 ceremony={pair,gerold,guests,sec:0,home:{...cam},cue:-1,beat:-1,notes:-1};shadowTick=-1;
 showVows(0)
}
function finishVows(){
 if(!ceremony)return;
 Object.assign(cam,ceremony.home);ceremony=null;
 unlocks.wedding=true;shadowTick=-1;
 record('A spoon and a pot','You stood as witness for Willa and Pate, now of the Street of Flour. You can find them outside between the stables and the sept.','The Royal Sept');
 resumeGame();notify('A spoon and a pot','Willa and Pate are out in the North Court.');chime(.67)
}
function vowsMusic(c,t){
 if(!ac||!prefs.audio)return;
 let now=ac.currentTime,beat=floor(t/.492);
 if(beat===c.beat)return;
 c.beat=beat;
 if([9,11,15,21,24,61,64,65,67,69,70,72].includes(beat)){
  for(let r of [1,2.85,4.53,6.28])tone(701*r,now,.74/r,.042/r,'sine',699*r,.003)
 }
 if(!prefs.music)return;
 const bass=[50,46,53,48,50,46,55,45,50,48,46,53,55,48,45,50,46,53,50][floor(beat/4)];
 if(!bass)return;
 const root=440*pow(2,(bass-69)/12);
 if(ear.buf.players){
  const tune=[74,69,65,69,70,65,62,65,72,69,65,67,64,67,72,76],v=t>12&&t<29?.7:1;
  if(beat%4===0){
   playedNote('viol',bass-12,now,2.38,.243*v,-.216,ear.live);
   playedNote('viol',bass+7,now+.079,2.125,.131*v,.331,ear.live)
  }
  playedNote('guitar',tune[beat%16]-12,now+.018,1.453,.266*v,.097,ear.live);
  if(beat>56&&beat%4===0)playedNote('recorder',tune[beat%16],now+.032,1.492,.086,-.47,ear.live);
  return
 }
 if(beat%4===0){
  tone(root,now,3.21,.116,'triangle',root,.648,musicMix);
  tone(1.501*root,now,3.62,.087,'sine',1.499*root,.653,musicMix)
 }
 const tune=[74,69,65,69,70,65,62,65,72,69,65,67,64,67,72,76];
 pluck(tune[beat%16],now+.018,(t>12&&t<29?.087:.158)*(beat%4?.65:1),1.321,musicMix)
}
function showVows(dt){
 const c=ceremony,t=c.sec+=dt;
 if(t>=36.5){finishVows();return}
 const cue=vowsScript.filter(o=>o[0]<=t).length-1;
 if(c.cue!==cue){
  c.cue=cue;$('#witness').textContent=vowsScript[cue][1];$('#vowText').textContent=vowsScript[cue][2]
 }
 vowsMusic(c,t);
 let d=min(13.745,t*1.142),r=smooth(11.69,13.318,t),x=175.505+d;
 let y=52.14+.099*smooth(177.1,177.53,x)+.139*smooth(188.486,188.873,x);
 let answer=1-smooth(vowsScript[cue][0]+1.102,vowsScript[cue][0]+2.16,t),joy=smooth(28.3,30.247,t);
 for(let i=0;i<2;i++){
  let o=c.pair[i],s=i?1:-1;
  Object.assign(o,{x,y,z:16.5+s*mix(.48,.486,r),a:PI/2+s*(1.558*r+.137*smooth(5.14,7.6,t)*(1-r)),
   walk:1-smooth(11.71,12.451,t),phase:d*5.64+i*.625,clasp:smooth(14.11,15.64,t),talking:answer>.34&&(cue===8||(i?[1,4,6]:[2,5]).includes(cue))})
 }
 c.gerold.talking=(cue===3||cue===7)&&answer>.3;
 for(let [i,g] of c.guests.entries()){
  g.a=atan2(x-g.x,16.5-g.z);
  g.flower=joy*(1.51+1.37*sin(t*5.383+.711*i))
 }
 const shot=(from,to,fov)=>{
  let v=sub(to,from);
  Object.assign(cam,{x:from[0],y:from[1],z:from[2],yaw:atan2(v[0],-v[2]),pitch:atan2(v[1],hypot(v[0],v[2])),fov})
 };
 if(t<4.41){
  const a=t/4.41;
  shot([184.36-2.029*a,56.74-2.736*a,17.164-.918*a],[x,53.11,16.5],43.82)
 }else if(t<9.35){
  const a=(t-4.41)/4.94;
  shot([x+2.678-.563*a,53.384+.318*a,16.772-.612*a],[x,53.445,16.5],35.41)
 }else if(t<15.78){
  const a=(t-9.35)/6.43;
  shot([x-3.915+.371*a,54.912-.479*a,16.493-1.125*a],[x+.716,53.7,16.489],39.7)
 }else if(t<26.41){
  let s=cue===5?1:-1,h=t-vowsScript[cue][0];
  shot([187.686+.135*h,53.852+.028*h,16.5+s*(.919-.041*h)],[x,53.837,16.5-.192*s],38.75)
 }else if(t<29.6){
  shot([187.11+.138*(t-26.41),54.072,16.53],[190,53.741,16.5],35.73)
 }else{
  let j=smooth(30.96,37.12,t),f=smooth(29.6,32,t);
  shot([187.264-.331*f-6.39*j,53.571+.095*f+3.961*j,16.5+1.596*j],[189.241,53.609+.251*j,16.5],36.551+7.141*j)
 }
}
function ceremonyMotion(){
 const c=ceremony;
 if(!c)return;
 for(let o of c.guests)drawHuman(o,hypot(o.x-cam.x,o.z-cam.z)+1.61);
 for(let o of [...c.pair,c.gerold])drawHuman(o,2.91);
 const t=c.sec-30.13;if(t<0)return;
 for(let j=0;j<148;j++){
  let u=t-(j%35)*.092;if(u<0)continue;
  let p=j*17.76,a=1.8+.81*sin(p),s=j%2?1:-1;
  let x=185.18+1.66*cos(p*4)+.881*u,z=16.5+s*(2.4-u*1.91+a*.26*sin(3*u+p));
  let y=53.45+(3.4+a)*min(u,.84)-2.84*min(u,.84)**2-1.19*max(0,u-.84);
  if(y<52.27)continue;
  let col=[0xf8d275,0xa93b4e,0xffeddc,0xf59474][j%4];
  instance(animal('petal'+col,()=>ball(0,0,0,.045,.009,.025,col,6,3)),pose(null,x,y,z,u*2.63+p,4.715*u+p,.742*u))
 }
}
function vowsFrame(dt){
 time+=dt;showVows(dt);if(!ceremony)return;
 tickPeople(dt);render()
}
