// The troupe travels on foot even when the player is across the city.
// The traffic solver gives them room and the music follows the drummers.
const carpReplies=[
 'One beat for the left foot, two for the right. The hill comes at you before you notice it.',
 'He ate a washerwoman’s sheet last week. Now we bring scissors.',
 'This bit’s the heaviest. If you see me put the pole down, stand well clear.',
 'If the eyes look familiar, they came off the carved woman on a ship.',
 'I broke a tooth on a fish pie the night they asked me to join.',
 'Notice how he swims against the current all the way up to the sept.',
 'I made the scales from a dress my mother wore on her wedding day.',
 'We turn at a little bend below the steps. Hard on the knees, that bit.',
 'Here. Hold this a moment. Never mind. We’re moving again.',
 'Lark says if I drop him twice more I can take a turn on the drum.',
 'The best part of walking in the middle is you never have to ask the way.',
 'By evening the fish smells of glue, oranges and feet.',
 'I can always hear the baker singing along when we pass his door.',
 'Don’t let the tail catch you on the ear.',
 'The fellow up front slows down on the hill. Listen to me instead.',
 'My fingers will be too sore to play for supper. I’ve brought a pear.',
 'When the wind blows up off the water I have to hold this with both hands.',
 'I get to see the whole thing. It’s the best seat in town.'
];
function fishSpeak(o){
 if(o.troupe)return carpReplies[o.k];
 if(o===leader&&unlocks.wish)return [
  'Look for a red lantern rising above the fountain. Leave a little bit of yourself up there.',
  'A sailor’s wish, eh? We’ve had a dozen like that since the tide turned.',
  'You ought to see the way people in this city can make a penny last.',
  'A letter can take the long way round. Give it time.'
 ][unlocks.wish];
}
function findTheShoal(){
 let best=null;
 for(let k of [8.32,7.1,6.77,6.17]){
  let p=paradePoint(paradePos+k),x=p.x,z=p.z,y=p.y;
  if(obstructed(x,y,z,.45))continue;
  let a=paradePoint(paradePos+1.244);
  best={x,y,z,yaw:atan2(a.x-x,z-a.z),pitch:.163,name:'The Gilt Carp'};break
 }
 if(!best)return markFromStory('The Great Square');
 visitSite(best,true);targetSite=null;resumeGame();
 notify(best.name,'Walk with the troupe or speak to one of the bearers.')
}
function carpStop(entry){
 let d=paradePos;
 let where=d<52||d>301?'circling the fountain in the Great Square':d<168?'climbing the Pipers towards the Great Sept':d<192?'turning below the Great Sept':'coming down the Pipers towards the Great Square';
 const card=entry('The Gilt Carp','The musicians are '+where+'. Speak to Lark the Dyer in the Great Square to change the colours and make a wish.','Catch the parade',findTheShoal);
 more(card,'Find Lark',()=>townMarker(leader,leader.name,'The Great Square',true))
}
function fishTalk(o,actions){
 if(o.troupe){
  actions.unshift(['Who made the fish?',()=>storyPanel(o.role+'   ·   The Gilt Carp',o.name,'Ask Lark in the Great Square. She’ll give you a handful of silk and a wish to put in it.',[['Mark her place',()=>townMarker(leader,leader.name,'The Great Square',true)],['Goodbye',resumeGame]])]);return
 }
 if(o!==leader)return;
 const leave=['Another time',resumeGame];
 actions.unshift(['Wait for the procession',()=>callPlayers(0)],['Choose the silk',()=>storyPanel('The Gilt Carp','Lark the Dyer','The drapers quarrel over which dye he ought to wear. We have all three. Let’s hear it.',[
  ...['Seville orange','Peacock blue','Black mulberry'].map((name,i)=>[name,()=>{unlocks.fish=i;callPlayers(0)}]),leave
 ])],['Send up a wish',()=>storyPanel('The Gilt Carp','Lark the Dyer','A paper lantern for every wish. What shall we ask of the wind?',[
  ...['Bring someone home','Leave a little in my purse','Carry a letter to someone I miss'].map((name,i)=>[name,()=>{unlocks.wish=i+1;record('Above the Great Square','“'+name+'.” Lark wrote your wish on a strip of silk and tied it to the first lantern.','The Great Square');callPlayers(i+1)}]),leave
 ])]);
}
function callPlayers(wish){
 if(dialogueEye)endDialogueView();
 paradePos=31.1;tickParade(0);
 if(wish){riseStart=paradeTime;kiteColour=wish-1}
 posAt(-10.041,10.032,14.261,.34,wish?.32:.193,false,true);
 targetSite=null;resumeGame();chime(.59);
 notify(wish?'A wish in silk':'The Gilt Carp',wish?'Look up over the fountain.':'The troupe will turn at the Great Sept.')
}
function wishLantern(col,near){
 const copper=0x8f4416;
 lathe(0,0,0,[[0,.131],[.263,.309],[.581,.297],[.727,.13]],8,col,carpPaper);
 drum(0,-.028,0,.127,.091,8,copper);
 drum(0,.715,0,.142,.036,8,carpGold,GILT);
 if(near){
  for(let i=0;i<8;i++){
   const a=i*PI/4;
   let p=(y,r)=>[sin(a)*r,y,cos(a)*r];
   rod(p(.001,.132),p(.264,.313),.009,copper,4,.008);
   rod(p(.264,.313),p(.581,.306),.008,copper,4,.008);
   rod(p(.581,.306),p(.731,.132),.008,copper,4,.009)
  }
  ball(0,.072,0,.067,.153,.067,cream,7,4,FIRE);
  for(let s of [-1,1])quad([s*.054,.012,-.016],[s*.098,.012,.016],[s*.126,-.293,.176],[s*.082,-.293,.162],carpRed,LINEN)
 }
}
function drawWish(){
 const t=paradeTime-riseStart;
 if(t<0||t>78)return;
 for(let j=0;j<96;j++){
  let u=t-.46*(j%24)-.08*floor(j/24);
  if(u<0||u>63)continue;
  let phase=j*12.146,r=4.51+3.209*(.5+.5*sin(18.312*j)),sw=1.836*sin(phase+u*.232)*smooth(0,5,u);
  let x=-10+r*cos(phase)+.21*u+sw+.036*max(0,u-9)**2;
  let z=r*sin(phase)+.061*u+cos(phase+u*.336)*.135*u;
  let y=11.482+(.944+.143*cos(j*14.786))*u+.478*sin(phase+.24*u);
  const d=dd(cam.x,cam.z,x,z)+(cam.y-y)**2;
  if(d>219**2)continue;
  const k=(kiteColour+(j%4===0?(j%3):0))%3,near=d<21**2;
  const col=[0xff783a,0xffc655,0xdf467e][k],key='wish'+col+' '+near;
  let M=pose(null,x,y,z,phase+.517*u,.117*sin(u+phase),.102*sin(phase+2*u));
  let scale=smooth(0,.71,u)*(1-smooth(55,63,u))*(.717+.303*(.5+.5*cos(j*5.32)));
  if(scale<.061)continue;
  for(let j=0;j<9;j++)M[j]*=scale;
  instance(animal(key,()=>wishLantern(col,near)),M);
  if(d<96&&j%3===0)travellersLights.push({p:[x,y,z],r:3.16,rgb:[1.217,.399,.094],pulse:true})
 }
}
function fishSong(t){
 if(!bearers.length)return 0;
 const d=min(...[0,7,14].map(i=>{let g=bearers[i];return dd(g.x,g.z,cam.x,cam.z)+(cam.y-g.y)**2})),vol=1-smooth(4.72,32.3,sqrt(d));
 if(vol<=0||!prefs.music)return 0;
 const j=floor(paradeTime*8.466/PI);
 if(carpPulse!==j){
  carpPulse=j;
  // Alternating drum heads, a plucked part and a short responding pipe.
  const m=j%16;
  const melody=[[72,67,69,71,72,76,74,72,71,67,64,65,67,65,64,62],
   [69,65,64,62,69,67,65,64,65,62,69,72,71,67,69,64],
   [62,69,71,72,77,74,76,72,69,65,67,69,62,65,69,73]][unlocks.fish||0];
  let note=melody[m],root=440*pow(2,(note-69)/12);
  if(ear?.buf.players){
   // Each musician keeps their place in the parade and shares a downbeat.
   let at=i=>[bearers[i].x,bearers[i].y+1.46,bearers[i].z];
   let k=vol**.45;
   let drummer=at(14),strings=at(7),flute=at(0);
   clipSound('framedrum'+[0,2,1,3][m%4],.53*k,{pt:drummer,range:36,t,out:ear.live,rate:betweenSound(.879,1.016)});
   if(m%2===0)clipSound('shaker'+(m%4?3:0),.217*k,{pt:drummer,t:t+.224,range:34,out:ear.live});
   playedNote('guitar',note-12,t+.013,.739,.721*k,0,ear.live,strings);
   if(m%4===2)playedNote('guitar',note-9,t+.212,.481,.333*k,0,ear.live,strings);
   if(m%4===0)playedNote('bass',note-24,t+.049,1.348,.451*k,0,ear.live,strings);
   if(!((j>>4)&1)&&m%4!==3)playedNote('recorder',note,t+.064,.346,.216*k,0,ear.live,flute);
   return vol
  }
  tone(m%2?159:112,t,.212,.164*vol,'sine',77,.003,musicMix);
  burst(t,652,.082,vol*.034);
  pluck(note,t+.01,vol*.195,.88);
  if(!((j>>4)&1)&&m%4!==3){
   tone(root*2,t+.061,.541,.086*vol,'sine',root*2.015,.058,musicMix);
   tone(root*4,t+.06,.372,.014*vol,'sine',root*3.989,.083,musicMix)
  }
  if(m%4===0)pluck(note-12,t+.049,.237*vol,1.18);
  if(m%4===2)pluck(note+3,t+.21,.088*vol)
 }
 return vol
}
