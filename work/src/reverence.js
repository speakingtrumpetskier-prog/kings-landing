// The Wrong Bow. A pair in three files, led by the player and Lady Cerys.
// While dancing, the human body stays at the point where they took hands.
// The camera follows the figure on the chequered floor. Saves keep that mark.
let quadrille=null;
const stepFinish=26.521,curtseyLock=18.82;
function roundOffer(o,a,leave){
 if(o.name==='Lady Cerys'){
  let intro='“They bow to the door. Even on a night like this, when there isn’t a soul behind it. Adel has stood up there for twelve years. I should like to see them bow to her for once.”';
  let here='“I’m the one who made up the step. I put in an extra half turn at the end. They’ll do it if they see you do it.”';
  a.unshift([unlocks.reverence?'One more dance?':'What happens when we face the door?',()=>{
   storyPanel('The Queen’s Ballroom','The wrong bow',(unlocks.reverence?here:intro)+'\n\nShe offers her hand. “You lead. Take me round to the left for Adel. A turn to the right and we finish at the door as usual.”',[
    ['Take her hand',()=>openFigure()],['I’ll watch from here.',resumeGame]
   ])
  }])
 }
 if(o.name==='Adel'&&o.role==='Minstrel'){
  a.unshift([unlocks.reverence&1?'What was it like up there?':'Which piece is this?',()=>{
   let text=unlocks.reverence&1?'“I looked round. It was the silliest thing. I thought somebody must have come up on the dais behind me.”\n\nShe loosens one of the pegs. “I missed the last two notes. I think I shall leave them out.”':'“My father called it the Long Way Home. There was a boy used to walk me along the river after supper. We would go as far as the old ferry and turn back two or three times.”';
   storyPanel('At the dais','Adel',text,[['Ask Cerys for a dance',()=>stepToCerys()],leave])
  }])
 }
}
function stepToCerys(){
 posAt(134.43,54.812,125.087,-.377,-.151,false,true);
 resumeGame();notify('Lady Cerys','E    Speak')
}
function castMeasure(){
 let star=retainers.find(o=>o.name==='Lady Cerys'),fiddler=retainers.find(o=>o.name==='Adel');
 let chorus=retainers.filter(o=>o.pair);
 let dancers=[star,...chorus,fiddler];
 let guest={name:'The guest',x:0,y:54.798,z:0,role:'Courtier',seed:4438269,a:0};
 assignFace(guest,4103);
 Object.assign(guest.look,{woman:false,beard:false,age:2,cloth:0x255765,trim:0xd5a449,hat:3,gown:false,skin:0xb17953,size:1.011,build:.98});
 let before=dancers.map(o=>({x:o.x,y:o.y,z:o.z,a:o.a,lean:o.lean,phase:o.phase,walk:o.walk,pleasant:o.pleasant}));
 return {star,guest,fiddler,chorus,dancers,before,t:0,last:-1,lead:0,hand:0,extra:false,already:false,turned:0,quiet:false,steady:false,arm:null,previous:{...cam}}
}
function releaseMeasure(q){
 for(let i=0;i<q.dancers.length;i++){
  let o=q.dancers[i];Object.assign(o,q.before[i]);delete o.stepHold;delete o.inSet
 }
 Object.assign(cam,q.previous);
 quadrille=null;projectionRoll=null
}
function openFigure(){
 setMode('measure');
 quadrille=castMeasure();
 const q=quadrille;
 if(!ac&&!qa)initAudio();
 if(ac)musicMix.gain.setTargetAtTime(0,ac.currentTime,.17);
 $('#takeLeft').onclick=()=>sideOfFloor(-1);
 $('#takeRight').onclick=()=>sideOfFloor(1);
 $('#ordinaryExit').onclick=()=>closeFigure(false);
 $('#standingView').onclick=()=>stillDance();
 $('#standingView').textContent='Still view   Q';
 $('#roseClose').onclick=()=>flourish();
 $('#rite').dataset.lead='0';
 $('#lastTurn').textContent='';
 $('#shuttle').hidden=false;
 $('#takeLeft').setAttribute('aria-pressed','false');$('#takeRight').setAttribute('aria-pressed','false');
 danceScore(q);traceFloor(q,0);figureWords(q);render()
}
function closeFigure(finished=false){
 let q=quadrille;if(!q)return;
 let win=q.lead===-1;
 releaseMeasure(q);audioLevels();if(ac)nextMusic=ac.currentTime+1.51;
 if(finished){
  unlocks.reverence=(unlocks.reverence||0)|(win?1:2);
  record(win?'The wrong bow':'The royal door',win?'At the last turn I took Cerys to the left. Elia followed. Benjyn had to run to catch up. When the room bowed, the musician turned round to see who was standing behind her. Only the tapestry.':'I led Cerys to the right. Six of us bowed to an empty door. On the dais the strings were still shaking.','The Queen’s Ballroom');
  resumeGame();remember();
  notify(win?'The wrong bow':'The royal door',win?'Talk to Adel on the dais.':'Cerys will dance again.')
 }else resumeGame()
}
function sideOfFloor(k){
 let q=quadrille;if(!q||q.t>=curtseyLock)return;
 q.lead=k;
 $('#rite').dataset.lead=String(k);
 $('#takeLeft').setAttribute('aria-pressed',k<0?'true':'false');$('#takeRight').setAttribute('aria-pressed',k>0?'true':'false')
}
function stillDance(){
 let q=quadrille;if(!q)return;
 q.steady=!q.steady;projectionRoll=null;
 $('#standingView').textContent=q.steady?'Follow   Q':'Still view   Q'
}
function flourish(){
 if(!quadrille||quadrille.t>=13.352)return;
 quadrille.extra=!quadrille.extra
}
function figureKey(e,k){
 if(k==='Tab'||e.target?.tagName==='BUTTON'&&(k==='Enter'||k==='Space'))return;
 e.preventDefault();
 if(k==='Escape')closeFigure(false);
 else if(k==='KeyA'||k==='ArrowLeft')sideOfFloor(-1);
 else if(k==='KeyD'||k==='ArrowRight')sideOfFloor(1);
 else if(k==='KeyQ')stillDance();
 else if(k==='KeyE'||k==='Space')flourish();
 else if(k==='KeyB'){toggleSound();if(ac)musicMix.gain.setTargetAtTime(0,ac.currentTime,.02)}
}
function roundFace(a,b,t){return a+angular(b-a)*t}
function traceFloor(q,t){
 const hold=smooth(.433,1.642,t)*smooth(19.342,18.52,t);
 const sway=sin((t-.625)*TAU/2.25),f=(t-.625)*PI/.375;
 const enter=smooth(0,2.52,t),step=smooth(.91,2.93,t)*smooth(19.918,18.127,t);
 const turn1=smooth(3.16,7.357,t),turn2=smooth(9.17,13.263,t);
 const pivot=smooth(13.686,16.856,t);
 if(t>=13.351&&!q.already){q.already=true;q.turned=q.extra?1:0}
 let spin=q.turned*pivot;
 const line=smooth(18.934,21.493,t),face=smooth(19.144,21.979,t);
 const target=q.lead===-1?[140.783,134.022]:[143.481,120.558];
 const lap=smooth(1.921,9.89,t)-smooth(9.89,16.421,t);
 const lift=smooth(13.276,14.272,t)*smooth(17.33,16.353,t)*q.turned;
 const grip=hold*(1-smooth(.011,.164,lift));
 const bow=(i=0)=>{let u=t-i;return smooth(21.918,22.782,u)*smooth(24.491,23.182,u)};
 const dais=q.fiddler;
 dais.inSet=true;
 let lookBack=q.lead===-1?smooth(22.148,22.977,t)*smooth(24.184,23.351,t):0;
 dais.a=roundFace(3.50159,3.824,line)+lookBack*2.272;
 dais.lean=q.lead===-1?.291*bow(1.517):0;
 let partner=q.star,vis;
 q.arm=null;
 for(let j=0;j<3;j++){
  let x0=[135.269,138.851,142.31][j];
  let x=x0+.349*step*sin(t*.931+.7*j),z=125.766+lap*4.248+.16*sway;
  let a=.384+turn1*2.463-turn2*2.098+.117*step*sway+.213*j;
  if(j)a+=j===1?.54:-.413;
  // The other figures open at the waist a fraction of a bar later.
  let P=[0,0],Q=[0,0],actors=j?[q.chorus[(j-1)*2],q.chorus[(j-1)*2+1]]:[partner,null];
  let span=.542+.046*sway+lift*.241, radius=j?.536:span;
  for(let i=0;i<2;i++){
   let s=i?1:-1,o=actors[i],yaw=a+PI*i;
   let m=sin(a),n=cos(a);
   let X=x+s*m*radius,Z=z+s*n*radius;
   let finishX=x0+s*.642,finishZ=129.717-.529*j;
   if(!j){
    X=mix(i?134.43:133.876,X,enter);Z=mix(i?125.087:123.679,Z,enter);
    if(!i)yaw-=spin*TAU;
   }
   X=mix(X,finishX,line);Z=mix(Z,finishZ,line);
   let alpha=atan2(target[0]-finishX,target[1]-finishZ);
   yaw=roundFace(yaw,alpha,j?smooth(19.144+.165*j,21.979+.165*j,t):face);
   if(!o){vis={x:X,z:Z,yaw:PI-yaw};actors[i]=o=q.guest}
   if(o){
    o.x=X;o.z=Z;o.a=yaw;o.inSet=true;o.lean=.426*bow(j*.146+i*.054);
    o.pleasant=.0036*hold;o.phase=f+.231*j+PI*i;
    o.walk=(.223+.197*abs(sin(t*1.472+j*.279)))*smooth(.066,1.12,t)*smooth(21.627,20.882,t);
    if(i===0){P=[X,Z]}else Q=[X,Z];
   }
  }
  let mx=(P[0]+Q[0])*.5,mz=(P[1]+Q[1])*.5;
  for(let i=0;i<2;i++){
   let o=actors[i];
   if(!o)continue;
   o.stepHold={};
   for(let s of [-1,1]){
    let k=i?-s:s,v=cos(a)*k,w=-sin(a)*k;
    let h=k===1?.129:-.084;
    const hand=[mx+.335*v,54.798+1.22+h+.033*sway,mz+.335*w];
    let weight=grip;
    if(k===-1)weight*=1-.911*smooth(5.45,6.74,t)*smooth(9.88,8.84,t);
    if(lift>.034&&i===0){
     let base=o.a,r=1.36+lift*(s>0?.318:-.18);
     hand[0]=o.x+sin(base)*.087+s*.481*cos(base);
     hand[2]=o.z+cos(base)*.087-s*.481*sin(base);
     hand[1]=54.81+r;weight=max(grip,smooth(.03,.27,lift))
    }
    let forward=i?-1:1;
    o.stepHold[s]={hand:plus(hand,[sin(a)*-.016*forward,0,-.016*cos(a)*forward]),weight,pole:[s*.94,-1.01,.043],palm:[s*.24,1,.27]};
    if(!j&&!i&&grip>.005){
     if(!q.arm)q.arm=[];
     let pt=plus(hand,[sin(a)*.041,-.038,cos(a)*.041]);
     q.arm.push([s,pt,grip*(k===1?1:weight),a])
    }
   }
  }
 }
 let viewDip=.129*bow(),u=54.812+1.59;
 let ahead={x:vis.x,y:u+.016*cos(2*f)*step-.104*viewDip/.129,z:vis.z,
  yaw:vis.yaw,pitch:-.191+.032*sway*step-.273*viewDip/.129+.196*face,fov:63.21+5.46*lift+5.89*face};
 // A final look over the shoulder. Adel loses her place and misses two notes.
 if(q.lead===-1){
  const last=smooth(21.854,23.157,t);
  ahead.fov-=last*40.51;
  ahead.pitch=mix(ahead.pitch,-.061-.077*bow(1.517),last)
 }
 if(q.steady){
  const x=134.171,z=131.839;
  ahead={x,y:56.954,z,yaw:.794+face*(q.lead===-1?.296:-.221),pitch:-.221,fov:82.6}
 }
 Object.assign(cam,ahead);
 q.bow=bow()
}
function paradeHands(){
 const q=quadrille;
 if(!q)return;
 if(q.steady){drawHuman(q.guest,4.01);return}
 if(!q.arm)return;
 const right=animal('playerSleeve',()=>cutSleeves({skin:0xb17953,cloth:0x2f6065,trim:0xad7833,shoes:0x49291f,key:542,woman:false},true));
 for(let [s,pt,w,a] of q.arm){
  let anchor=q.star.stepHold?.[s]?.contact;
  if(anchor)pt=plus(anchor,[sin(a)*.017,-.035,cos(a)*.017]);
  const hand=plus(pt,[sin(a)*(1-w)*.153,-(1-w)*.57,cos(a)*(1-w)*.153]);
  let axis=unit([sin(a)*.561-s*cos(a)*.138,-.331-.192*(1-w),cos(a)*.561+s*sin(a)*.138]);
  let F=unit(cross([s*cos(a),1,-s*sin(a)],axis)),X=unit(cross(axis,F));
  let M=times(X,-s).concat(axis,F,plus(hand,times(axis,.344)));
  instance(right,M)
 }
}

// Twelve bars in six. The top line quotes the fingering Adel teaches on
// the playable harp. Strike that same string mesh on the corresponding beat.
const lastDanceTune=[
 [4,6,7,8,7,4],[2,-1,3,4,-1,1],[0,-1,4,6,-1,4],[3,4,5,3,1,-1],
 [0,2,4,7,6,4],[3,-1,5,7,9,8],[7,6,4,6,7,9],[8,-1,7,4,-1,1],
 [0,2,4,7,8,9],[8,5,3,5,8,7],[7,-1,4,-1,1,3],[0,-1,-1,-1,-1,-1]
];
function danceScore(q){
 let k=floor((q.t+.032)/.375);
 while(q.last<k){
  let p=++q.last,bar=floor(p/6),beat=p%6;
  if(bar>=lastDanceTune.length)break;
  let i=lastDanceTune[bar][beat];
  let bass=[38,34,41,36,38,43,41,33,38,31,33,38][bar];
  if(q.lead===-1&&bar===10&&beat>=4)i=-1;
  if(i!==-1)struck[i]=time;
  if(!ac||q.quiet||!prefs.audio||!prefs.music)continue;
  let t=ac.currentTime+.023;
  if(ear?.buf.players){
   if(!beat||beat===3&&bar<10){
    playedNote('bass',beat?bass+7:bass,t,1.263,.319,-.28,ear.live);
    if(!beat)playedNote('viol',bass,t+.068,2.436,.193,.261,ear.live)
   }
   if(i>=0){
    pluck(courses[i],t,.152,1.377,ear.live);
    if(!beat||beat===3)playedNote('recorder',courses[i]+12,t+.034,.529,.093,.038,ear.live);
    if(q.extra&&beat===5)playedNote('guitar',courses[i],t+.163,.763,.251,.47,ear.live)
   }
   if(bar<11&&beat%3===0)clipSound('framedrum'+(beat?2:0),beat?.101:.166,{t,pan:-.33,rate:.843,out:ear.live});
   continue
  }
  if(!beat||beat===3&&bar<10){
   let root=beat?bass+7:bass;
   pluck(root,t,.19,1.526,soundSpace);
   let hz=440*pow(2,(root-69)/12);
   tone(hz,t,1.454,.064,'triangle',hz*1.002,.096)
  }
  if(i>=0){
   let n=courses[i];
   pluck(n,t,.172,1.377,soundSpace);
   pluck(n+12,t+.024,.049,.624,soundSpace);
   if(!beat||beat===3){
    let hz=440*pow(2,(n+12-69)/12);
    tone(hz,t,1.03,.034,'sine',hz*1.003,.152)
   }
  }
 }
}
function figureWords(q){
 const t=q.t;
 let line=t<3.55?'Let them see us.':t<8.67?'Two steps to the left.  Half a turn.':t<13.356?'There.  The others are following.':t<18.82?'Whom shall we bow to?':t<21.91?(q.lead===-1?'Hold it.  Wait for Elia.':'There’s the door.'):t<23.81?'':q.lead===-1?'Did you see her look behind her?':'Next time, try the other way.';
 if($('#lastTurn').textContent!==line)$('#lastTurn').textContent=line;
 $('#roseClose').hidden=t>=13.356;
 $('#roseClose').textContent=q.extra?'Plain turn   E':'Add a flourish   E';
 $('#shuttle').hidden=t>=curtseyLock;
 $('#rite').style.setProperty('--beat',String(.44+.56*pow(.5+.5*cos(t*TAU/.375),4)));
 $('#rite').style.setProperty('--ribbon',clamp(t/curtseyLock)*100+'%')
}
function roundFrame(dt){
 const q=quadrille;if(!q)return;
 time+=dt;q.t+=dt;
 if(q.t>=stepFinish){closeFigure(true);return}
 traceFloor(q,q.t);
 danceScore(q);figureWords(q);
 render()
}
function measureMarkup(){
 return '<section class="layer" id="rite"><div id="upperFret"><button id="ordinaryExit">Leave   Esc</button><button id="standingView">Still view   Q</button></div><div id="measureFoot"><div id="lastTurn" aria-live="polite"></div><div id="shuttle"><button id="takeLeft"><i>A</i> Bow to Adel</button><div id="cadenza"><span></span></div><button id="takeRight">Face the door <i>D</i></button></div><button id="roseClose">Add a flourish   E</button></div></section>'
}
