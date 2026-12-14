const discovered=new Set(),found=new Set(),talked=new Set(),historyLog=[],litAltars=new Set();
const unlocks={courier:false,caseClosed:false,shrine:false,dice:0},caseNotes=[['cargo','The harbour manifest','The Cinnamon Wind'],['phial','A green glass phial','Alchemists’ Guild'],['seal','The council ledger','Small Council Chamber']];
let speechUntil=0,seatedOrigin=null,storyNPC=null,storyItem=null;
const memoryId='KL-three-hills-2.3';
const locals={
 'Lysa':['I carried a bill up to the castle this morning. Forty casks of lamp oil. Funny thing is, I saw the ship come in, and two boys carried the whole cargo off between them.','What was on the bill?','A violet seal and the name of a ship. The Cinnamon Wind. Take a look at her manifest, then ask at the Alchemists’ Guild. I’d give a week’s pay to see what the council clerk put in his book.','The Cinnamon Wind'],
 'Mella':['If you want a table, put your hand on it. If you want a quiet one, come back in winter.','Who’s drinking here?','The thin one at the hearth sings for his dinner. That one at the end has been waiting for a pilot since noon. Try the knucklebones on the left if neither takes your fancy.','Blackwater Quays'],
 'Marra':['You’ve come aboard by the wrong side. Never mind. I’ve been trying to teach my mate which is port for three years.','What did you bring from Pentos?','Silk. Fruit. A very fine strongbox. It was empty when they put it aboard and empty when they took it away. Look at the list behind you, beside the foremast.','Alchemists’ Guild'],
 'Cley':['Please keep your sleeves clear of the ink. That copy has cost me two days already.','Who changed the entry for lamp oil?','I did, on orders. First wine, then oil. Now there’s a letter asking if I can make the whole purchase disappear. You’ll find the entry in the middle of the table.','The Cinnamon Wind'],
 'Wisdom Muncel':['The lamps draw moths. We keep one cat for every lamp and one apprentice for every cat.','Do you supply the city watch?','Not a drop. The only thing we sent the castle was a green glass stopper for a seal. You’ll find its mate on the table.','Small Council Chamber'],
 'Harrold':['Keep the middle of the arch clear, if you please. Half the court is expected at dinner and the other half is trying to leave.','Where can I find the king’s councillors?','To your left after the gate, under the red pennants. For the throne room, climb straight up those steps.','Small Council Chamber'],
 'Rowan':['You can smell the kitchens from the gate when the wind turns. Best part of the posting.','Is there a quicker way in?','From the sea, I’m told. Those who know the way don’t use this gate, you see.','The Postern'],
 'Gyles':['No need to whisper. Every word you say down here travels clear to the kitchens.','How can I get out?','At the skull, turn back a few paces. Feel along the north wall for the catch. That door lets in a draft that smells of salt.','The Postern'],
 'Dalla':['The queen wants a white gown for supper. The washerwomen have sent back a pink one, and now I’ve got to find a way to call it fashion.','What’s behind the bookcase?','An old stair. Stand at the back of the dining room by the shelves and you can hear the gaoler cough.','The Black Cells'],
 'Old Perwyn':['Four generations of my family waited here with buckets. Now I come up every day with a broom.','Why keep sweeping?','There’s a patch of floor where the heat turned the sand to glass. When the sun comes through that first arch you can see it shine.','Great Sept of Baelor'],
 'Septa Arwyn':['Choose any face of the Seven. We have a taper for each and plenty to spare.','Where do I begin?','The Mother is to your right as you enter. Then circle the nave and stop by each row of little candles. The last is for the Stranger.','Great Sept of Baelor'],
 'Eldon':['The bells sound an instant apart if you stand here. It’s the distance between the towers.','Why do people bring shoes?','For the children who’ve learned to walk. Their mothers carry them here in their arms, then set them down outside and let them take the steps on their own.','The Great Square'],
 'Belden':['Petitions on my left. Gifts on my right. If you’re bringing both, see the clerk.','Who gets heard first?','On paper, the oldest grievance. In practice, whoever can stand the longest in those shoes. The roll is beside the door.','The Iron Throne'],
 'Merlon':['I’ve spent the morning moving that little horse. The Hand says it should be west of the river. The horse belongs to my daughter.','Can I see the whole city from here?','There’s a way up at the back of the library. Or try the eastern drum tower. Its top is higher than the gulls.','Sea Tower'],
 'Olyvar':['If you’re taking something away, you’ll need a tally. If you’ve come to watch, mind the water on the floor.','What are the two birds for?','My mother kept finches. My brother and I each drew one, and the master liked them well enough to stamp them under every collar.','Street of Silk'],
 'Bessa':['You get a bigger ladleful at the bottom of the pot. Up to you how long you want to wait.','What’s in it?','You read the sign, love. No questions during dinner.','The Gilded Gull'],
 'Tansy':['I knew eighty verses when I left home. One for every village from here to the Vale. The sailors only ever ask for the same three.','Play a tune.','This one is for the tide coming round the piles. Listen for the second string.','Blackwater Quays'],
 'Ormund':['Step wide of the roots. I’ve spent sixteen years coaxing that tree to lean away from the wall.','Who put the ribbon there?','One of the maids. I leave it on the lowest branch, just above the pool. She comes to check it every morning.','Maegor’s Holdfast'],
 'Pella':['I keep a second register for ships that never unload. It’s twice the size of the first.','What about the ship on the long pier?','The Cinnamon Wind. Marra brought her in on half a tide. A box was carried off before I could get my boots on.','The Cinnamon Wind'],
 'Netty':['A peach for a copper. Two if you promise to eat them before you get to the gate.','Why the hurry?','They came in on the tide yesterday, and by tomorrow they’ll be in the innkeeper’s brandy.','The Gilded Gull']
};
const smallTalk={
 'Gold cloak':['Had to pull two boys off the roof of the sept last week. They said they wanted to see their fathers’ boats come in.','I get the river shift tomorrow. It pays the same and you get to eat all the bruised fruit.'],
 'Gate guard':['A mule will stop dead in an arch if the light is wrong. Once one stops, the whole city stops behind it.','The gate has two bells. One tells you it’s closing. The other tells me to go and find the man who rang the first.'],
 'Kingsguard':['Six paces each way. I know every crack in this floor.','Every sound in this place comes twice. The first is the visitor and the second is the ceiling.'],
 'Captain':['My mate can tie a knot with one hand and spill a full cup with the other.'],
 'Sailor':['A wind out of the east will bring you to the city before the ship’s cook has the kettle on.','There’s a cold current east of the castle and a door just above it. I’ve seen men take a boat there in the dark.'],
 'Handmaid':['There are clean sheets for every bed in there, even the ones nobody’s slept in for a year.'],
 'Steward':['The trick is getting a hot pie from the kitchens to the council chamber. Halfway there everyone wants to know what’s in it.'],
 'Petitioner':['I’ve carried this paper for three days. The man in the hall says I need a second piece of paper to hand it in.'],
 'Greengrocer':['If you see a boy with a green cap, tell him his mother’s looking for him. And tell him to bring back the basket.'],
 'Porter':['Count the steps up the hill for me. My knees say there are three more every time.'],
 'Fisher':['My brother swears the fish bite on the last bell. I think that’s just when he gets up.'],
 'Fishmonger':['Smell that? Low tide. Give it an hour and the boats will bring in the silver fish.'],
 'Worshipper':['I go round all seven before I say my piece. Gives me time to think what I actually want.'],
 'Septa':['Light a candle by each altar. You can stay as long as the wax holds out.'],
 'Baker':['You can tell who’s new here. They ask how much the loaf costs before they ask what it weighs.'],
 'Potter':['Feel the clay at the rim. You can tell which hand turned it.'],
 'Water carrier':['Keep the two jars level, look straight ahead, and never try to outrun a cart.'],
 'Courtier':['I’ve changed my sleeves twice for the council and they’ve put the meeting back until tomorrow.'],
 'Scribe':['Ink costs twice what it did last harvest. I’d write a letter about it if I had any left.'],
 'Dockhand':['There’s a bell down here to wake the men. At the first stroke every gull in the city starts shouting.'],
 'Vintner':['Our best barrel came in with a cracked hoop. Somehow it was empty before anyone could mend it.'],
 'Herald':['The louder the petition, the smaller the seal. That’s the rule here.'],
 'Gardener':['The sea wind burns the new leaves. We hang a sheet over them for the first week.']
};
const streetLines=['There’s a fiddler on the square on market days. My little girl follows him halfway home.','If you’re heading uphill, walk on the shady side. The stones there stay cool till evening.','I can tell the hour by which gate is busiest. Right now I’d give the river a wide berth.','The city looks like a handful of coppers from the eastern tower. I went up once when I was small.','A bowl in Flea Bottom costs a copper. Asking what’s in it will cost you the rest of your appetite.','There was an old well here when I was little. Now the house over it has three floors and a man selling shirts.','Try the inn by the fish stalls. The pies are good if you get there before the sailors.','The first time I heard the bells I ran into the street. Nobody else looked up.','The dyers are working in blue this week. Even the cats have blue feet.','In the morning you can smell the bread from the far bank of the river.','A courier came by looking for a purple seal. Small girl with a quick step, by the fish market.','I’ve carried a parcel through four gates today and I still haven’t found the right door.'];
const sayings=['The city watch changes at the bell. That’s the best time to cross a crowded square.','Follow the smell of salt to the river. The wind will do the rest.','My family lives three doors apart. We still meet at the market by accident.','There’s a pot on the fire at the Gull. If you hurry, you’ll beat the men coming in off the boats.','I know a house where the stairs lead to the roof next door. They had to settle it before a judge.'];
function setupStories(){
 for(let o of people)o.say=locals[o.name]||null
}
function record(title,body,place){
 if(!historyLog.some(k=>k.title===title))historyLog.unshift({title,body,place});
}
function recordFootprints(){
 if(player.flight)return;
 for(let s of sites){
  let d=dd(player.x,player.z,s.x,s.z),e=s.kind==='keep'?6:s.name==='The Cinnamon Wind'?3.9:9;
  if(d<e*e&&abs((s.y??floorAt(s.x,s.z))-player.y)<(s.lofty?1.47:4.8))discovered.add(s.name)
 }
 if(targetSite&&(targetSite.local||discovered.has(targetSite.name))&&dd(player.x,player.z,targetSite.x,targetSite.z)<(targetSite.local?1.55:5.8)**2&&abs((targetSite.y??land(targetSite.x,targetSite.z))-player.y)<(targetSite.lofty?1.73:5)){
  notify(targetSite.name,'Reached your marker');targetSite=null
 }
}
function focusedItem(){
 if(paperWing)return {type:'myr',label:'Return to Pella'};
 if(glassWatch)return {type:'telescope',label:'Lower the glass'};
 if(pocket)return {type:'pocket',label:'Return to the book'};
 let little=stitchHint();if(little)return little;
 let tails=tailsHint();if(tails)return tails;
 if(activeSeat)return {type:'court',label:courtRecord().length<petitions.length?'Hear petitions  ·  Walk to stand':'Consult the clerk  ·  Walk to stand'};
 if(player.flight||!view)return null;
 if(mount)return stableHint();
 let thread=silkPrompt();if(thread)return thread;
 let button=carrierHint();if(button)return button;
 let slip=sailUse();if(sailing||slip)return slip;
 let best=0,chosen=null;
 function consider(it,x,y,z,reach,type,label,bonus=0){
  let dx=x-cam.x,dz=z-cam.z,dy=y-cam.y;
  let d=sqrt(dx*dx+dy*dy+dz*dz);
  if(d>reach||abs(dy)>2.76)return;
  let ahead=(dx*view.d[0]+dy*view.d[1]+dz*view.d[2])/max(.05,d);
  if(ahead<(d<1.08?-.53:d<1.84?.25:.63)&&!(type==='way'&&d<2))return;
  let value=1.1+ahead*2.2-d*.33+bonus;
  if(value<=best)return;
  for(let j=.2;j<.84;j+=.19){
   let xx=cam.x+dx*j,zz=cam.z+dz*j;
   let blocked=false;
   for(let o of solidGrid.at(xx,zz)){
    if(o.top<cam.y+dy*j-.21||o.y>cam.y+dy*j+.11)continue;
    if(o.circle?dd(o.x,o.z,xx,zz)<o.w*o.w:inside(o,xx,zz)){blocked=true;break}
   }
   if(blocked)return
  }
  best=value;chosen={it,type,label}
 }
 if(cisternInside(player.x,player.y,player.z))cisternPrompt(consider);
 if(view.d[1]<-.183)for(let c of mousers)if(!c.gone)consider(c,c.x,c.y+.467,c.z,3.49,'cat','Greet '+c.name,.249);
 const answering=fogTarget();
 for(let o of people)consider(o,o.x,o.y+1.47*o.look.size,o.z,3.28,'person',o===answering?'Answer '+o.name:'Speak to '+o.name,o===answering?.66:0);
 for(let t of treasures)consider(t,t.x,t.y,t.z,3.32,'item',t.extra==='votive'?'Visit '+t.title:t.title,.26);
 for(let t of links)consider(t,t.x,t.y,t.z,3.32,'way',t.label,.37);
 const room=roomAt(player.x,player.z);
 if(room&&player.y>=room.y-.46){
  let storey=houseLevel(room,player.y);
  let [x,y,z]=housePoint(room,room.lx,storey,room.lz);
  if(dd(player.x,player.z,x,z)<4.26&&abs(player.y-y)<1.2){
   const label=storey===0?'Climb to the upper floor':room.levels.length===2?'Climb down to the street floor':'Use the ladder';
   let looking=dot(unit([x-cam.x,y+1.337-cam.y,z-cam.z]),view.d);
   if(!chosen||storey>0||looking>.982)chosen={it:room,type:'ladder',label}
  }
 }
 return chosen||stableHint()
}
function storyPanel(kind,name,copy,actions){
 speechUntil=time+clamp(copy.length/18,1.21,13.49);
 if(heldFocus)mouthScore(heldFocus,copy);
 $('#speechbox').scrollTop=0;
 $('#speaker').textContent=name;$('#srole').textContent=kind;
 $('#speech').textContent=copy;const buttons=$('#storyActions');buttons.replaceChildren();
 for(let [label,fn] of actions){
  const b=document.createElement('button');b.innerHTML='<i>'+(buttons.children.length+1)+'</i><span></span>';b.lastElementChild.textContent=label;b.onclick=fn;buttons.appendChild(b)
 }
}
function markFromStory(name){
 const s=bySite(name);if(s)mapTarget(s);resumeGame()
}
function readiness(){return caseNotes.every(row=>found.has(row[0]))}
function converse(o,skipWhistle=false){
 setMode('story');heldFocus=o;o.focus=true;storyNPC=o;
 setDialogueView(o);
 const h=o.say,role=o.role,name=o.name,home=o.route?.name||roomName(o.x,o.y,o.z);
 let g=smallTalk[role]||streetLines,first=h?.[0]||g[o.id%g.length],job=tradeName(o)||role+'   ·   '+home;
 if(o.lines)first=o.lines;
 first=bondLine(o)||amendedGreeting(o)||shiftGreeting(o)||first;
 first=friendGreeting(o)||errandGreeting(o)||fishSpeak(o)||partyLine(o)||first;
 if(o===jeyneSedge&&unlocks.thread)first=unlocks.endKnot?'What’s she pinched this time?':'I see you’ve got a bit of silk caught in your cuff.';
 let visited=talked.has(o.id);
 talked.add(o.id);
 const leave=['Goodbye',resumeGame];
 if(!skipWhistle&&o===fogTarget()){fogGreeting(o,job);return}
 if(name==='Lysa'){
  unlocks.courier=true;
  if(readiness()&&!unlocks.caseClosed){
   storyPanel(job,name,'Did the three accounts agree? I can wait here while you check your notes.',[
    ['The chest was empty. They paid for a seal, not oil.',()=>{
     unlocks.caseClosed=true;unlocks.purse=cash()+7;
     const body='Lysa holds the three records to the light. “They bought a clean stamp. Now anyone with that stamp can take a cart through the River Gate.” She slips seven coppers and a folded paper into your hand. On it, a way through the eastern cliff.';
     record('The violet seal',body,'Fishmonger’s Square');
     storyPanel('Errand complete',name,body,[['Mark the postern',()=>markFromStory('The Postern')],leave]);chime(2)
    }],leave]);return
  }
  if(unlocks.caseClosed)first='They’ve taken the stamp away from the gate clerk. I’ll be out of work by morning, most likely. Still, it was a fine day.'
  else if(visited)first='I’ll be here by the fountain until the stalls come down. Did you find the records?'
 }
 const loc=/Gold cloak|guard|Courtier|Petitioner/.test(role)?'The Great Hall':/Fisher|Sailor|Porter|Merchant/.test(role)?'Blackwater Quays':/Sept|Worshipper/.test(role)?'Great Sept of Baelor':o.x>100?'The Red Keep':pick(['The Gilded Gull','Flea Bottom','The Dragonpit','Street of Silk','The Great Square']);
 const actions=[];
 knotTalk(o,actions);
 if(o===grinder||o===seaFather)first=saltFamily(o,job,leave,actions);
 if(h)actions.push([h[1],()=>{
  if(name==='Tansy')playTune();
  record(name+' · '+role,h[2],home);
  storyPanel(job,name,h[2],[['Mark '+h[3],()=>markFromStory(h[3])],['One more question',()=>converse(o)],leave])
 }]);
 if(name==='Lysa'&&!unlocks.caseClosed)actions.push(['Show me where to look',()=>storyPanel('The violet seal',name,'Three entries. A ship’s manifest, a phial in the guildhall and the ledger in the castle. The colour of the wax matters more than the writing.',
  [...caseNotes.map(([key,title,place])=>[(found.has(key)?'✓  ':'')+place,()=>townMarker(treasures.find(t=>t.extra===key),title,place)]),leave])]);
 if(!h)actions.push(['What have you heard lately?',()=>rumour(o,job,leave)]);
 if(name!=='Lysa')actions.push(['Which way to '+loc+'?',()=>{
  const s=bySite(loc);let a=atan2(s.x-o.x,o.z-s.z),direction=['north','northeast','east','southeast','south','southwest','west','northwest'][((round(8*a/TAU)%8)+8)%8];
  storyPanel(job,name,'Head '+direction+'. '+s.desc,[['Mark the way',()=>markFromStory(loc)],leave])
 }]);
 if(role==='Groom')actions.push(['Can I enter the ride?',offerRun]);
 if(name==='Mella')actions.push(['Is my room ready?',()=>storyPanel('The Gilded Gull','Mella','Your room is just as you left it. Through the door on the back wall. I told the glassblower where to find you and I put your letters on the desk.',[['Show me upstairs',()=>markFromStory('The Gull’s Nest')],leave])]);
 fishTalk(o,actions);invitations(o,actions);
 if(!(unlocks.oats&&unlocks.curds&&unlocks.must))supperOffer(o,actions,leave);
 tradeOffer(o,actions,leave);localTalk(o,actions,leave);
 talkAboutAFriend(o,actions,leave);fieldsTalk(o,actions,leave);sailorTalk(o,actions,leave);kitchenTalk(o,actions,leave);dyeTalk(o,actions,leave);activeEdition(o,actions,leave);gardenerTalk(o,actions,leave);roundOffer(o,actions,leave);
 // Let E hand over an active commission even when a local also offers a new story.
 if(unlocks.oats&&unlocks.curds&&unlocks.must)supperOffer(o,actions,leave);
 workOffer(o,actions,leave);
 actions.push(leave);storyPanel(job,name,first,actions)
}
function diceRound(score=0,other=null){
 let points=other??ri(11,19);
 const rollDice=()=>{let n=ri(1,6);if(!clipSound('dice-throw-1',.491,{pan:.17,rate:ear?betweenSound(.83,1.08):1}))chime(.46);if(n===1)end(false,'A one. The table erupts in laughter.');else if(score+n>points)end(true,'You throw a '+n+' and beat the innkeeper by '+(score+n-points)+'.');else diceRound(score+n,points)};
 function end(ok,line){
  if(ok){unlocks.dice++;unlocks.purse=cash()+2;line+=' Mella hands you two coppers.'}
  storyPanel('The Gilded Gull',ok?'You win':'Mella wins',line,[['Play again',()=>diceRound()],['Stand up',resumeGame]])
 }
 storyPanel('The Gilded Gull','Knucklebones','Mella rolled '+points+'. You have '+score+'. Beat her total before you roll a one.',[['Roll a bone',rollDice],['Leave the game',resumeGame]])
}
function inspectItem(t){
 setMode('story');storyItem=t;
 const key=t.extra||t.title;
 found.add(key);record(t.title,t.text,roomName(t.x,t.y-1,t.z));
 let actions=[],role='Field notes   ·   '+roomName(t.x,t.y-1,t.z);
 if(key==='map'){handleCork(t);return}
 if(key==='pips'&&unlocks.sweet>=4){
  let note='Six stones, each one numbered like a cell door. There’s a narrow strip of paper rolled up in the cup. Someone has drawn an orange on one side. On the other there are five names, all in different hands. Below them Gyles has added his own.';
  record('The sixth name',note,'The Postern');
  storyPanel('Gyles’s trees','The sixth name',note,[['Put the paper back',resumeGame]]);
  return
 }
 if(key==='marchpane'){openSugar();return}
 if(key==='watchSea'){passageBook(t);return}
 if(key==='wetHat'){openRain(t);return}
 if(key==='glassert'){glassMachine(t);return}
 if(key==='pocket'){tinyRudder(t);return}
 if(key==='fiveWays'){crossingDial();return}
 if(topItem(t))return;
 const row=silkNotes.find(q=>q[0]===key);
 if(row){seeSilk(t,row);return}
 if(key==='halyard'||key.startsWith('bolt')){readFlag(t);return}
 if(['vows','hem','mare'].includes(key)){northRites(t);return}
 if(key==='carp'){offerCrumbs(t);return}
 if(key==='refrain'){recital();return}
 if(key==='harp'){approachStrings();return}
 if(key==='orrery'){clockwork();return}
 if(key==='mosaic'){seeMosaic();return}
 if(key.startsWith('inlay')){visitTablet(t);return}
 if(['turnleaf','milling','flock'].includes(key)){workFarm(t);return}
 if(key==='dream'){wakeCarver();return}
 if(key.startsWith('echo')){hearOrgan(Number(key.slice(4)));return}
 if(key.startsWith('keeper')){readScrap(t);return}
 if(key==='survey')actions.push(['Find a maker’s mark',markClue]);
 if(key==='voices')actions.push(['Put an ear to the pipe',()=>{
  earToPipe();
  let i=courtRecord().length;
  const voice=i?['The clerk upstairs reads out the most recent judgment. “'+petitions[i-1].grants[courtRecord()[i-1]][1]+'”']:['“The first man’s boots have given out, Belden. Lend him yours before you take him into the hall.”'];
  storyPanel('The Whispering Room','Behind the dais',voice[0],[['Mark the throne',()=>markFromStory('The Iron Throne')],['Leave',resumeGame]])
 }]);
 if(key==='beacon'){visitSignal(t);return}
 if(key==='seat')actions.push(['Take the seat',()=>{
  seatedOrigin=[player.x,player.y,player.z,player.yaw,player.pitch];activeSeat=true;
  Object.assign(player,{yaw:-PI/2,pitch:-.116});
  Object.assign(cam,seatedView);resumeGame()
 }]);
 if(key==='tourney')actions.push(['Enter the seven-gate ride',offerRun]);
 if(key==='dice')actions.push(['Play knucklebones',()=>diceRound()]);
 if(key==='bell')actions.push(['Ring the bell',()=>{resumeGame();peal();notify('The great bell','Its voice carries out over the bay.') }]);
 if(key==='votive'&&!litAltars.has(t.title))actions.push(['Light a candle',()=>{
  litAltars.add(t.title);chime(1.2);unlocks.shrine=litAltars.size===7;
  if(unlocks.shrine){record('Seven flames','The seven voices of the bells echo down the hill together.','Great Sept of Baelor');if(typeof peal==='function')peal()}
  resumeGame();notify(unlocks.shrine?'Seven flames':t.title,litAltars.size+' of 7 candles lit')
 }]);
 if(caseNotes.some(a=>a[0]===key)){
  unlocks.courier=true;
  const next=caseNotes.find(a=>!found.has(a[0]));role='The violet seal   ·   '+caseNotes.filter(a=>found.has(a[0])).length+' / 3';
  actions.push([next?'Mark '+next[2]:'Find Lysa by the market fountain',pinCase])
 }
 if(key==='silk')actions.push(['Look out of the middle window upstairs',()=>markFromStory('The Loom Room')]);
 if(key==='skull'&&(unlocks.sweet||0)<3)actions.push(['Press beeswax around the long tooth',copyFang]);
 if(key==='secret'||key==='skull')actions.push(['Mark the sea passage',()=>markFromStory('The Postern')]);
 actions.push(['Return',resumeGame]);storyPanel(role,t.title,t.text,actions)
}
function leaveSeat(){if(!activeSeat)return;activeSeat=false;posAt(...seatedOrigin)}
function interact(){
 let choice=focusedItem();if(!choice)return;
 if(choice.type==='myr'){alightMyrian();return}
 if(choice.type==='warp'){framePress();return}
 if(choice.type==='starling'){giveAHand();return}
 if(choice.type==='tails'){if(rally?.play)putInPlay(rally);else startVolley(true);return}
 if(choice.type==='telescope'){lowerGlass();return}
 if(choice.type==='carrier'){carrierPanel(choice);return}
 if(choice.type==='pocket'){leavePenny();return}
 if(choice.type==='winch'){windHoist(choice.it);return}
 if(choice.type==='pull'){wakeCistern();return}
 if(choice.type==='cat'){catGreeting(choice.it);return}
 if(choice.type==='saddle'){saddle(choice.it);return}
 if(choice.type==='dismount'){stepDown();return}
 if(choice.type==='court'){hearing();return}
 let obj=choice.it;
 if(choice.type==='skiff'){startSailing(obj);return}
 if(choice.type==='land'){landSkiff(obj);return}
 if(choice.type==='ladder'){useLadder(obj);return}
 if(choice.type==='person')converse(obj);
 else if(choice.type==='item')inspectItem(obj);
 else{
  if(obj.corner?.tower>=0||obj.tower!==undefined){innerStair(obj);return}
  if(obj.below&&obj.ty<39)lantern=true;
  posAt(obj.tx,obj.ty,obj.tz,obj.yaw,0);chime(.61);if(obj.tip)notify(obj.label,obj.tip)
 }
}
function tripEntries(entry){
 let next=caseNotes.find(a=>!found.has(a[0]));
 entry('The violet seal',unlocks.caseClosed?'Lysa took the three records to the watch. A new way into the Red Keep lies above the water.':!unlocks.courier?'Find Lysa near the fountain in Fishmonger’s Square. The courier has a question about a delivery to the castle.':next?'Find '+next[1].toLowerCase()+' at '+next[2]+'. '+caseNotes.filter(a=>found.has(a[0])).length+' of 3 records found.':'Bring your findings to Lysa at the fountain in Fishmonger’s Square.','Mark the next stop',pinCase);
 tidePage(entry);whalePage(entry);introPage(entry);lodgingEntry(entry);silkEntry(entry);roundEntry(entry);
 farmNotes(entry);carpStop(entry);echoEntry(entry);wallEntry(entry);wheelEntry(entry);rideEntry(entry);rigEntry(entry);catLeaf(entry);
 entry('Seven flames',litAltars.size+' of 7 candles lit. Circle the nave of the Great Sept, stopping before each figure.','Mark the Sept',()=>markFromStory('Great Sept of Baelor'));
 entry('The king’s ear',courtRecord().length+' of '+petitions.length+' petitions decided. Take the seat on the dais in the Great Hall. Hear both sides, then follow the clerk’s notes to see what changed.','Mark the Iron Throne',()=>markFromStory('The Iron Throne'));
 entry('From the river to the throne','Take the Hook east and follow the rising road. Pass beneath the bronze gate, then climb the steps to the Great Hall.','Show the Red Keep',()=>openAtlas('keep'));
 entry('Your satchel',coin(cash())+'    ·    '+glassNames[unlocks.glass||0]+' glass'+(fullUntil>time?'    ·    Well fed for '+Math.ceil(fullUntil-time)+' s':'')+'. Ask a draper or a potter about lantern glass. A meal lets you run faster.',unlocks.panes?.length>1?'Choose a pane':'Back to the market',unlocks.panes?.length>1?nightLights:()=>markFromStory('Fishmonger’s Square'));

}
