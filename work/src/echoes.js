const denGlass=[0xff983b,0x5ae0cb,0x6eacff,0xf1594a],denLight=[[2.68,1.21,.347],[.345,1.68,1.284],[.414,1.21,2.41],[2.86,.477,.278]];
// Graffiti and scraps from different generations of the same family of keepers.
const denNotes=[
 ['The Humming Stone','Harl’s instructions tell you to knock three times. Dust comes off on your knuckles. A deep note sounds in the stone.'],
 ['Two Left Boots','My brother and I both lost a boot last night. Today we found two left ones. If you brought the other two home, see the porter.'],
 ['The Blue Cloak','The king went to see the hatchlings today. He was very brave until one sneezed and set his cloak alight. The queen put him out with a basin of milk.'],
 ['Milk Teeth','My daughter put a milk tooth under the egg for luck. Both were gone by morning.'],
 ['The Cricket','A cricket lived here through three clutches and the summer fever. When it stopped singing the beast went off her feed.'],
 ['Five Furlongs','The chalk line running out into the passage marks the record for a boy on a muck cart. Old Lem swears they started at the top of the hill.'],
 ['The Thumbprint','In the clay by the door, someone has pressed the pad of a finger into each brick. The fingers grow larger with each new course.'],
 ['Ned’s Measure','A row of marks lists the length of a growing tail, in hands. The measures begin at knee height, cross the ceiling and end at the floor on the other side.'],
 ['The Apron','A spoon, a key, an apron clasp and seven small copper bells. Tucked into a seam of the apron, a note asks Harl to stop borrowing his mother’s things.'],
 ['Red Clay','The clay came by barge from the Hook, fifty loads a day. We fired the last thousand bricks down here. The new arrival was of great assistance.'],
 ['The Salt Bell','Green copper tongues hang from the beam. The wind from the river comes down through a crack in the masonry.'],
 ['A Week of Rain','Day six. Bedding wet. Stores ruined. Harl’s brother took the children to the baths. They came back dry.'],
 ['The Little Ship','A tiny ship of split walnut, with the bone of a fish for a mast. Written along the keel in careful letters, “For the voyage to the kitchen.”'],
 ['Three Sisters','Our eldest could whistle any note you liked. Our youngest could get any dragon to take a meal. I was the one who made the beds.'],
 ['The Stranger','A man from the other side of the water came to ask what tongues our charges speak. Mother told him they understood a sigh in any language.'],
 ['A Summer Bill','One hundred sheep. Fifty goats. Four oxen. An apple. In smaller letters, the word “apple” has been struck from the account and paid for separately.'],
 ['The Oyster','Harl, I put the great pink shell by your bed. I have never seen the sea. I am told you can hear it in there.'],
 ['Low Tide','The flagstones along this wall are dark with salt. Half a dozen little crabs have crawled out of the cracks to die in the sun of the lamps.'],
 ['Room for One','Whoever sleeps in this room, leave the door ajar. There is a big grey cat in the gallery who likes a warm foot to lie on.'],
 ['The Pilot','The old pilot would come up the hill with the fog. Sat all day with us, telling us what the bells meant. The last one meant his son had come home.'],
 ['The Sky Organ','Long hollow pipes lean together. A worn piece of leather acts as a bellows. Three cuts in its handle give a little tune.'],
 ['One Clear Day','A good day for washing. Worse for keeping the washing. Last seen, a long line of my father’s linen flying south towards the Kingswood.'],
 ['The Glove','Inside a great calfskin glove, barely the length of a thumb, a second glove in pale grey wool. It has space for six fingers.'],
 ['Sparrows','No one could go near when she was on the nest. A pair of sparrows built their own in the bend of her wing.'],
 ['On the Roof','From the roof I could see every boat in the bay. I counted twelve with red sails. My uncle says they are all the same boat, coming round again.'],
 ['A Lesson','Do not pull the rope when the west bell strikes. That is the bath bell. You will have to wash all the keepers twice.'],
 ['The Loft','The loft took nine men a month to build. It took one hatchling an afternoon to disassemble. Salvaged, three copper nails.'],
 ['A Father’s Hand','Today he put his hand into mine, the whole of it. He has been following me to work from the time he could walk. Today he walked home by himself.'],
 ['The Singer','We tried to teach her the song about the bear. She prefers the verse about throwing off the chains. We have to do it twice.'],
 ['The Contest','Harl says there is more ivory in one tooth than in all the harps in the city. I say there is more music in the tooth. We have a wager.'],
 ['The Ember Glass','Red light moves beneath the glass. The longest shard hums as you bring your hand close.'],
 ['Warm Loaves','The baker keeps her loaves in the arch. She has to turn them each time the sleeper breathes out.'],
 ['The Copper Penny','We sent the boy to buy a pennyworth of tallow. He came back with a penny he had made himself from a spoon. A very good likeness of the king.'],
 ['Witness','Three thumbprints certify a marriage. No septon could be found, so we asked the cook. She has as much right as anyone to join a pair of fools.'],
 ['The Apprentice','The commission called for a mighty beast, mouth open and wings spread. Harl’s first drawing shows a round little creature curled up beside the stove.'],
 ['Father’s Tools','The longest chisel was worn down to the length of a needle. I could have bought a dozen more. It was my father’s.'],
 ['The Mason','Each man here may sign one stone. Bring your wife and sons and daughters and they may do the same. There is room.'],
 ['Ash Bread','Take yesterday’s coals, a little flour and water, salt if you have it. Bury the loaf in the ash. If the bells ring, forget the bread.'],
 ['The Last Watch','No light on the stair. I called and heard someone laugh in the far gallery. I called again. This time the laugh was mine.'],
 ['The Way Out','The keys will be where we left them. If you come back and find the place empty, look in the carver’s mouth. He left one little dream alive.']
];
function denStation(i){
 const pick=i%6;
 at(0,0,75.5,PI,()=>{
  let side=(i%2)*2-1;
  wall(0,.015,0,1.94,1.134,1.13,0x7e5348,RED);
  box(0,1.131,0,2.28,.154,1.37,0xc6a47a,STONE);
  box(0,1.288,0,1.077,.017,.719,0xf4daa6);
  for(let s of [-1,1])rod([.534*s,1.342,-.356],[.534*s,1.342,.351],.072,0xf4daa6,7,.072,0,3);
  for(let j=-3;j<4;j++)box(0,1.307,.078*j,.782*hash(79,j+i)+.12,.014,.014,0x654027);
  candle(.83,1.28,.19,.34);light(.773,2.12,.34,7.95,[2.08,.9,.317]);
  let [name,note]=denNotes[i];
  exhibit(0,1.41,.36,name,note,'keeper'+i);
  if(pick===0){
   skull(-3.4,.073,-2.12,.931);
   for(let j=0;j<6;j++)rod([1.9,.2,-1.9+j*.42],[4.19,.17,-1.96+j*.445],.192,0xd6c6a5,7,.106,STONE,3)
  }else if(pick===1){
   oldChest(2.5,-.68,-.33);oldChest(3.73,-2.65,-.11);
   for(let j=0;j<5;j++)amphora(-3.25+.7*sin(j*4),.04,j*.82-3,roll(.69,1.55),j%2?0x609380:0xb17751)
  }else if(pick===2){
   for(let j=0;j<6;j++){barrel(-4.12+(j%3)*.98,0,-1.7-floor(j/3),1.1,true)}
   for(let j=0;j<3;j++)crate(2.61+j*.48,0,-j*1.24,1.11,true)
  }else if(pick===3){
   for(let k of [-1,1])at(3.76*k,0,-.27,-.156*k,()=>bed(0,0,0,1.62));box(0,.015,2.74,5.71,.034,3.19,0x704333,BROCADE);
   chair(1.8,0,-2.55,-.428,true)
  }else if(pick===4){
   table(-3,.01,-1.52,3.01,1.2,.9);
   feast(-3,.92,-1.5,2.75,1.06);
   chair(-2.22,.01,-.1,PI);chair(-3.64,.01,-.06,PI);oldChest(3.44,-1.77,.4)
  }else{
   rug(0,0,1.344,3.51,4.71);bookcase(-2.81,0,-3.97,4,3.6);
   for(let u=0;u<4;u++)crate(2.46+u%2,0,-floor(u/2)-1.59,.94,true)
  }
  let c=[0xb4552e,0x48826c,0x384583,0xad3933][floor(i/10)];pennon(0,7,-4.592,3.75,4.71,c);
  light(-side*2.94,3.87,-1.56,10,[.72,.96,1.09],false)
 })
}
function denOrgan(j){
 const g=denGlass[j],rgb=denLight[j];
 at(0,0,74.35,PI,()=>{
  // A resonating bank of pipes at the four cardinal points.
  drum(0,.013,-1.74,4.62,.18,20,0x583631,RED);
  for(let s of [-1,1]){
   pillar(3.97*s,.08,-1.74,.47,8.23,0xe2c097,STONE,10,true);roundSolid(3.97*s,0,-1.74,.59,9);
   box(3.98*s,1.03,-1.655,.61,6.49,.764,bronze,GILT);
   fireBowl(3.436*s,.11,.522,1.264,false);light(3.44*s,2.56,.546,10.9,[2.1,.919,.279])
  }
  box(0,8,-1.74,8.74,.312,.74,bronze,GILT);
  for(let k=-6;k<=6;k++){
   let x=k*.563,z=-1.819-.46*cos(k*.879),h=7.117-abs(k)*.687+.563*(k%2);
   if(j===1){
    rod([x,8.12,z],[x,h-.35,z],.05,bronze,5);
    lathe(x,h-2.32,z,[[0,.31],[.153,.31],[.42,.216],[1.68,.15],[1.84,.046]],9,brass,GILT);
    ball(x,h-2.317,z,.144,.221,.144,g,8,4,FIRE)
   }else if(j===3){
    frustum(x,.14,z,.241,h-.7,.149,6,0x904c3b,GILT);
    frustum(x,h-.56,z,.181,.768,.013,6,g,FIRE);
    box(x,.32,z+.167,.057,h-.82,.064,g,FIRE)
   }else{
    let c=j===0?0xccb498:brass,m=j===0?STONE:GILT;
    drum(x,.09,z,.243,h,9,c,m);
    drum(x,h+.064,z,.268,.24,9,bronze,GILT);
    drum(x,h+.109,z,.258,.073,9,g,FIRE);
    box(x,h-.477,z+.21,.176,.286,.045,g,FIRE)
   }
  }
  box(0,.487,-2.52,7,.37,.992,0x835432,OAK);
  solid(0,0,-2.08,7.52,8.21,1.64);
  // The control table and three ivory keys.
  wall(0,.046,.522,3.43,1.095,1.232,0x784c3e,RED);
  box(0,1.105,.522,3.669,.163,1.477,bronze,GILT);
  for(let u of [-1,0,1]){
   box(u*.849,1.253,.587,.724,.094,.881,0xe9c9a0,STONE);
   drum(u*.849,1.347,.612,.171,.068,8,g,FIRE)
  }
  exhibit(0,1.541,.982,denNames[j],denNotes[j*10][1],'echo'+j);
  for(let h of [2.72,6.62])light(0,h,.51,12.3,rgb,false)
 })
}

function tuned(i){return !!((unlocks.songs||0)&(1<<i))}
function echoCount(){return denNames.filter((q,i)=>tuned(i)).length}
const airTags=['Low','Middle','High'],verses=[[0,1,0],[2,2,0,1],[0,2,1,2],[1,0,2,1,0]];
function echoSound(index,n,delay=0){
 if(!ac)return;
 let t=ac.currentTime+.012+delay,f=[110,164.814,220,329.627][index]*[1,1.2,1.5][n];
 let bloom=[.027,.006,.084,.008][index];
 let open=leanSound(soundSpace,[-.67,.43,-.251,.81][index]);
 let across=leanSound(soundSpace,[.573,-.427,.36,-.804][index]);
 let behind=lowSound(soundSpace,1310);
 for(let j=0;j<4;j++){
  let f0=f*[1,2,3.01,index===3?4.12:5][j],w=1.53+j*.19;
  tone(f0,t,w,.114/(j+1.2),'sine',f0,bloom,open);
  tone(f0*1.008,t+.172,w,.044/(j+1.3),'sine',f0,bloom,across);
  tone(f0,t+.358,w,.017/(j+1.5),'sine',f0,bloom,behind)
 }
 if(index===0)burst(t,216,.186,.08);
 if(index===2)burst(t,1809,.6,.032)
}
function nextOrgan(){
 let i=denNames.findIndex((q,i)=>!tuned(i));
 return i<0?'The Hollow Crown':denNames[i]
}
function echoSuite(){
 for(let i=0;i<4;i++)if(tuned(i))for(let [j,p] of verses[i].entries())echoSound(i,p,.551*i+j*.342)
}
function readScrap(t){
 let n=denNotes.filter((q,i)=>found.has('keeper'+i)).length;
 let got=n===36&&!unlocks.book;
 if(got){unlocks.purse=cash()+36;unlocks.book=true}
 storyPanel('From the keepers   ·   '+n+' / 36',t.title,t.text+(got?'  Beneath the last page you find thirty-six coins sewn into the binding.':''),[['Mark the nearest unplayed instrument',()=>markFromStory(nextOrgan())],['Put it back',resumeGame]])
}
function hearOrgan(i,played=[],error=false){
 let score=verses[i],name=denNames[i];
 if(played.length===score.length){
  unlocks.songs=(unlocks.songs||0)|(1<<i);
  record(name,'One part of the carver’s music. '+score.map(v=>airTags[v]).join(' · ')+'.','The Dragonpit');
  for(let [j,n] of score.entries())echoSound(i,n,.42+j*.296)
 }
 function playAgain(){for(let [j,n] of score.entries())echoSound(i,n,j*.367)}
 if(tuned(i)){
  let back=nextOrgan(),all=echoCount()===4;
  storyPanel('Under the sands   ·   '+echoCount()+' / 4',name,all?'The sound comes back from four directions. There is a fifth voice now, very low. It comes from the mouth of the dragon at the center.':'The far end of the tunnel answers. A light curls up between the keys.',[[all?'Mark the carver’s dream':'Mark '+back,()=>markFromStory(back)],['Hear the pipes together',echoSuite],['Step away',resumeGame]]);return
 }
 let show=score.map((n,j)=>(j<played.length?'✓ ':'')+airTags[n]).join('   ·   ');
 const buttons=airTags.map((n,j)=>[n+' key',()=>{
  echoSound(i,j);
  if(j===score[played.length])hearOrgan(i,played.concat(j));else hearOrgan(i,[],true)
 }]);
 storyPanel('The keepers’ music   ·   '+(i+1)+' of 4',name,(error?'The pipes shudder and fall silent. Start again.':denNotes[i*10][1])+'   Follow the marks above the keys.\n\n'+show,[...buttons,['Hear the tune',playAgain],['Leave',resumeGame]])
}
function wakeCarver(){
 const n=echoCount();
 let lead=treasures.find(q=>q.extra==='dream').text;
 let options=n===4?[['Close your eyes',rideDream],['Listen to the four voices',echoSuite]]:[['Mark '+nextOrgan(),()=>markFromStory(nextOrgan())]];
 storyPanel('The Hollow Crown   ·   '+n+' / 4','The carver’s dream',n===4?'The eyelids of the stone creature tremble. You feel a breeze coming through the roof, full of the smell of sun on warm tiles.':lead,[...options,['Leave',resumeGame]])
}
function echoEntry(entry){
 let n=echoCount(),name=nextOrgan(),m=denNotes.filter((q,i)=>found.has('keeper'+i)).length;
 entry('The carver’s dream',(unlocks.dream?'You rode the carver’s dragon. Return to the fossil for another flight.':n===4?'All four voices have answered. Touch the horn beneath the dragon’s jaw.':'Follow one of the grates down through the Dragonpit floor. Play the four instruments beneath the arena. '+n+' of 4 voices found.')+'  ·  '+m+' of 36 notes read.',n===4?'Mark the dragon':'Mark '+name,()=>markFromStory(name))
}
