// Petitions heard from the dais. A decision draws a change into the actual world and is saved locally.
const petitions=[
 {title:'The first water',who:['Noll','Netty'],place:'The Great Square',
  ask:'The first bucket from the fountain runs cold. By the time the fruit sellers finish, mine comes out warm. I carry it uphill to the sickhouse. Give me the first ten buckets.',
  answer:'We keep our pears in wet cloth. Warm water spoils them before noon. See that yellow stain on his sleeve? That’s saffron. He sells half his water to a pastry cook.',
  reply:'My sister bakes for the sickhouse. I bring her water. And yes, she pays me for it.',
  grants:[
   ['Give the carriers the first ten buckets.','The carriers queue at the Great Square. Netty cuts open her soft pears and sells them by the slice.','We get ten buckets. I bring the first nine up the hill. The tenth goes to my sister.','Try a slice. The whole ones won’t last till supper.'],
   ['Give the stallholders the first draw.','The fruit sellers line the fountain with clay jars. The sickhouse starts boiling yesterday’s water.','The sickhouse wants firewood now. It’s heavier than water.','I’ve saved you the first of the cold pears. Never mind the copper.'],
   ['Send a cart from the castle cistern.','A cask cart stands in the Great Square. To make room on it, the steward sent the clean sheets up the hill on foot.','Two carts of water this morning. I carried sheets the rest of the day.','My pears are cold. Ask the steward what he paid for that cart.']
  ]},
 {title:'A light on the Blackwater',who:['Marra','Pella'],place:'Blackwater Quays',
  ask:'Last night a boat hit the outer piles. I could hear them calling, but from my deck I couldn’t tell one pier from the next. Let us keep the pilot lights burning.',
  answer:'The dark pier was empty. A light on an empty pier tells every ship beyond the bar that a pilot is waiting. I’ve no pilots left after dusk.',
  reply:'I’ve a crew sleeping ten yards from there. Give us two red lamps and we’ll keep a watch. We’ll take a penny for each ship we bring in.',
  grants:[
   ['Hire the crew for a penny a ship.','Two red lamps now mark the long pier. Marra’s off-duty sailors draw lots for the night watch.','I haven’t slept since you signed the paper. My purse is much the better for it.','We had to add a column to the quay book for pennies.'],
   ['Pay the city watch to light every pier.','The harbour lights burn all night. Two gold cloaks walk the quay with oil cans.','You can see the walls from half a league out. Only now every boat wants to come in at once.','My pilots get a week’s rest while the watch learns the sandbar.'],
   ['Keep the pier dark and close it at dusk.','Pella keeps the evening book under a black pennant. After dusk the pilots take their supper there.','We lie out on the tide now. Tell Pella she owes me a new set of ropes.','Last night we finished the book before the candles guttered.']
  ]},
 {title:'The heel of the loaf',who:['Bessa','Wat'],place:'Flea Bottom',
  ask:'Every evening the kitchens send me a sack of bread heels. This week it was empty. I’ve bought my own bread twice. There won’t be a third time.',
  answer:'Ask her how many bowls go out free. We sent a boy down yesterday. She tried to charge him for the spoon. My scullions haven’t had their share in a month.',
  reply:'The spoon costs two coppers and I lose a dozen a day. Give me one ladle from the keep and a man to collect it at sundown.',
  grants:[
   ['Send the bread and lend her a steward.','A steward counts bowls in Flea Bottom. By the third count, he is helping serve the soup.','Your man takes his broth with two onions. I never asked him how he likes it.','I got the steward’s old tally board back. It smells of onions.'],
   ['Let the kitchen hands divide the bread.','The royal scullions take the heels home. Bessa puts her apprentices to work shelling peas.','I had a fair price on a sack of peas. A pity about the stones.','Every boy got two. One lad ate both before I’d finished counting.'],
   ['Open a second table in the alley.','Wat’s apprentices bring a table and a pot down the hill. The two cooks start competing over who serves the better supper.','Mine has meat in it. His has a spoon standing upright. Choose carefully.','She’s borrowed my ladle three times. She won’t ask for the recipe.']
  ]},
 {title:'The seventh bell',who:['Dennet','Septa Arwyn'],place:'Great Sept of Baelor',
  ask:'At the seventh bell my birds all leave the east window. They hear the bell, they see the light, and they fly. Yesterday a wedding invitation went out with no name on it.',
  answer:'Six bells for the living, one for the dead. People wait all day for that last one. The rookery could shut its shutters for the length of a prayer.',
  reply:'The old shutters came down in the storm. I can close the window with my coat if someone will put a roof over me.',
  grants:[
   ['Keep all seven bells. Pay for shutters.','A carpenter goes up to the ravenry. The bells keep their old order.','I close the shutters on the sixth stroke. Now the birds wake up on the eighth.','A woman put a loaf on the steps for the carpenter. I hope he finds it before the gulls do.'],
   ['Move the final bell to the tower by the sea.','The bell ringers give the river watch a signal flag. A low note now answers the Sept across the city.','The birds have stopped going out early. One waits by the sea wall for the answer.','A second voice over the water. My mother would have liked that.'],
   ['Hold a silent seventh count.','Mourners gather on the Sept steps with tapers. The final count is marked in silence.','The next letter left exactly on the hour. Nobody had anything to put in it.','I thought people would leave at the sixth. They stay much longer now.']
  ]}
];
let audience=null,dialogueEye=null,lastSpeaker=null;
const seatedView={x:231.82,y:57.04,z:92,yaw:-PI/2,pitch:-.116,fov:65};
function courtRecord(){return unlocks.decrees||(unlocks.decrees=[])}
function amendedGreeting(o){
 const d=courtRecord();
 for(let j=0;j<d.length;j++){
  let q=petitions[j],side=q.who.indexOf(o.name);
  if(side>=0&&q.grants[d[j]])return q.grants[d[j]][2+side]
 }
}
function setDialogueView(o=null){
 const b=$('#story');lastSpeaker=o;
 if(!o&&!audience){b.removeAttribute('data-scene');return}
 b.dataset.scene=audience?'court':'speech';
 let split=innerWidth>820&&innerWidth/innerHeight>1.17;
 const pose=audience?seatedView:cam;
 if(!dialogueEye)dialogueEye={...cam};
 let focus=o||audience.actors[0];
 let X=focus.x-pose.x,Y=focus.y+1.53*focus.look.size-pose.y,Z=focus.z-pose.z;
 let d=hypot(X,Z),f=audience?(split?37:43):clamp(62/max(1,d*.83),31,67),a=Math.tan(f*DEG*.5);
 let yaw=atan2(X,-Z)+(split?Math.atan(.4*innerWidth/innerHeight*a):0);
 if(audience&&!o)yaw=-PI/2+(split?Math.atan(.39*innerWidth/innerHeight*a):0);
 let pitch=atan2(Y,d)-Math.atan(a*(split?.236:.515));
 Object.assign(cam,{yaw,pitch:clamp(pitch,-1.26,1.26),fov:f})
}
function endDialogueView(){
 if(dialogueEye)Object.assign(cam,dialogueEye);
 dialogueEye=null;lastSpeaker=null;audience=null;
 $('#story')?.removeAttribute('data-scene')
}
function hearing(){
 let id=courtRecord().length,q=petitions[id];
 setMode('story');
 if(!q){
  storyPanel('The Red Keep','The docket is clear','Belden folds the last petition and tucks it inside his sleeve. “Shall I have the clerk bring up the record?”',
    [['Read the rulings',openJournal],['Look out over the hall',resumeGame],['Stand up',riseFromThrone]]);
  return
 }
 let pair=q.who.map((n,i)=>{
  let base=people.find(o=>o.name===n);
  return {...base,x:227.92,y:54.746,z:92+(i?-.795:.795),a:PI/2+(i?.237:-.237),phase:i*1.79,walk:0,focus:false,act:null}
 });
 audience={actors:pair,id};
 function hear(stage){
  let k=stage%2,o=pair[k];
  pair.forEach(v=>v.focus=v===o);setDialogueView(o);
  const actions=[];
  if(stage===0)actions.push(['Hear '+pair[1].name,()=>hear(1)]);
  if(stage===1)actions.push(['Let '+pair[0].name+' answer',()=>hear(2)]);
  if(stage>0)actions.push(['Give a ruling',verdict]);
  actions.push(['Return to the hall',resumeGame],['Stand up',riseFromThrone]);
  storyPanel('Petition '+(id+1)+' of '+petitions.length+'   ·   '+q.title,o.name,[q.ask,q.answer,q.reply][stage],actions)
 }
 function verdict(){
  pair.forEach(v=>v.focus=false);setDialogueView(null);
  storyPanel('Judgment   ·   '+q.place,q.title,'Belden dips his pen and waits.',[
   ...q.grants.map((entry,j)=>[entry[0],()=>rule(j)]),['Hear the petition again',()=>hear(0)],['Adjourn',resumeGame]])
 }
 function rule(j){
  if(id!==courtRecord().length)return;
  const entry=q.grants[j];courtRecord().push(j);stateWrit(id,j);
  record(q.title,entry[0]+' '+entry[1],q.place);bell(.47);remember();
  storyPanel('Recorded in the court book',q.title,entry[1],[
   [id+1<petitions.length?'Hear the next petition':'Close the docket',hearing],
   ['Visit '+q.place,()=>{leaveSeat();visitSite(bySite(q.place));resumeGame()}],
   ['Return to the hall',resumeGame],['Stand up',riseFromThrone]])
 }
 hear(0)
}
function riseFromThrone(){endDialogueView();leaveSeat();resumeGame()}
function provisionCart(x,y,z,a){
 at(x,y,z,a,()=>{
  box(0,.64,0,1.66,.23,2.49,oak,OAK);box(0,.494,0,2.23,.21,.23,0x5a3524,OAK);
  for(let s of [-1,1]){
   box(.79*s,.85,0,.1,.39,2.46,0xb7845e,OAK);
   box(.56*s,.609,1.72,.095,.124,2.47,0x653e2c,OAK);
   at(s*.995,.624,0,PI/2,()=>{
    torus(0,0,0,.584,.068,iron,22);torus(0,0,0,.527,.064,0x69452c,22);
    for(let i=0;i<10;i++){let a=i*TAU/10;rod([0,0,0],[.529*sin(a),.529*cos(a),0],.035,oak,5)}
    rod([0,0,-.127],[0,0,.127],.108,bronze,9,.106,GILT,3)
   });
   for(let k of [-1,1])barrel(.37*s,.883,.543*k,.826)
  }
  solid(0,0,0,2.06,1.51,2.39)
 })
}
const activeWrits=new Set();
function stateWrit(id,j){
 if(activeWrits.has(id))return;
 activeWrits.add(id);
 let actors=stationary.length;
 const m=model(()=>fixed(4761+id*17+j,()=>{
  function guest(x,z,a,role,line,y=floorAt(x,z)){
  let p=nearStable(x,z,y,1.8);if(!p)return;
   standing(p[0],p[1],p[2],a,role,null,line)
  }
  if(id===0){
   if(j===2){
    provisionCart(-18.76,10.012,-4.81,-.3);
    guest(-16.79,-4.6,-1.65,'Carter','That hill is steeper on the way down. All the water wants to go first.')
   }else{
    for(let i=0;i<5;i++){
     let x=-14.82-i*1.47,z=-3.18+i*.41;
     guest(x,z,1.39,j?'Greengrocer':'Water carrier',j?'The cold ones go for an extra copper.':'The tenth bucket is for the baker. We all agreed on that.');
     amphora(x+.37,10.033,z+.43,.77,j?0xc66e45:0x467179)
    }
   }
  }
  if(id===1){
   if(j<2){
    for(let x of j?[-147,-123,-95,-61,-35,-15,11,42,71,95]:[-15]){
     for(let i of [-1,1]){
      let X=x+i*(x===-15?2.32:1.44),y=1.65,z=215.3;
      drum(X,y,z,.112,2.86,8,0xd5a675,OAK);
      lamp(X,y+2.83,z,1.47,true);if(!j)light(X,y+3.02,z,7,[4.62,.12,.02]);
      pennon(X,y+2.76,z,.66,1.08,j?0xe8b339:wine)
     }
    }
    for(let x of [-17.3,-12.72])guest(x,211,1.76,j?'Gold cloak':'Sailor',j?'One flask of oil will see us through till morning.':'We drew lots. I got the lamp and my brother got the hammock.')
   }else{
    mast(-19.25,1.64,213.76,4.3,0x201e27,1.42);
    table(-19.86,1.65,211.38,2.56,1.14,.83);feast(-19.86,2.48,211.38,2.56,1.14);
    guest(-18.47,210.7,-1.16,'Dockhand','Come back at sunrise and the book will be open.')
   }
  }
  if(id===2){
   if(j===0)guest(85.15,-45.61,2.86,'Steward','I can count or I can serve. I can’t do both.');
   else if(j===1){
    guest(85.21,-46.15,.11,'Apprentice','One stone in every handful. I keep them to play at knucklebones.');crock(85.4,11.03,-45.54,1.26)
   }else{
    let x=79.95,z=-36.92;
    table(x,11.04,z,2.33,1.13,.91);feast(x,11.96,z,2.31,1.13);guest(x,-37.88,.09,'Cook','The bread is free. The bowl comes back to me.')
   }
  }
  if(id===3){
   if(j===0){
    guest(248.76,36.39,2.63,'Carpenter','The window is done. I’ve been asked to make a smaller one for the birds.',79.03);
    at(249,79.024,35,-42*DEG,()=>{for(let s of [-1,1])for(let i=0;i<4;i++)box(s*(1.966+i*.22),.013,-2.31,.21,2.36,.14,oak,OAK)})
   }else if(j===1)mast(189,52.01,145,5.42,0x294c66,2.4);
   else for(let i=0;i<6;i++){
    let x=-167.91-i*.89,z=-3.96+.167*i;
    guest(x,z,3.07,'Worshipper','I stay until the wind takes the candle.');candle(x-.06,floorAt(x,z-.43),z-.43,.456,i%2===0)
   }
  }
 }),1);
 if(m.t){m.upload();scene.push(m);shadowDay=-1}
 for(let i=actors;i<stationary.length;i++){
  let o=stationary[i];people.push(o);assignFace(o,people.length);o.say=null
 }
}
function restoreDecrees(){courtRecord().forEach((j,i)=>{if(petitions[i]?.grants[j])stateWrit(i,j)})}
