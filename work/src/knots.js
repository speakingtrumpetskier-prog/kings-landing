// A household errand can be picked up at any of four places. The order in
// which the clues are read is immaterial and there is no day-cycle deadline.
let rym;
const silkNotes=[
 ['letter','Maegor’s Holdfast','Read the unfolded letter in the bedchamber.','An order in a hurried hand','The cover bears the name Nella Rose. Under her name, in fainter ink, someone has written “one year for each knot”.'],
 ['ribbon','The Godswood','Check the ribbon at the heart tree, beside the pool.','The seventh knot','Six knots are stiff with black wax. A little tag of sailcloth hangs from the seventh. On it a child has sewn two blue waves.'],
 ['blocks','The Painted Chamber','Inspect the toy city on the top floor of the Holdfast.','A boat in the basin','Two waves are stitched into the sail. The paper inside the boat reads “Little Blue. Rym Rose, pilot. Kit Rose, his mate.” The second name runs up the edge in large, crooked letters.'],
 ['quill','The Ravenry','In the Ravenry, choose the roost on the third landing. Look on the desk beside Dennet.','The last bond','Rym Rose, seven years at sea. The whole advance to be paid at once to the mapmaker who has taken his boy as apprentice. Either party may withdraw before the ship leaves port.']
];
const knotTitle='Seven knots';
function addPilot(){
 fixed(25743,()=>{
  rym=standing(49.29,1.808,226.31,2.77,'Harbour pilot','Rym Rose','You learn this bay twice. Once in sunlight and once by the sound of water going over stone.');
  people.push(rym);assignFace(rym,people.length);rym.look.beard=true
 })
}
function nextSilk(){return silkNotes.find(q=>!found.has(q[0]))}
function silkPassage(){
 if(unlocks.sent){
  let spot=meetingSpot(rym);
  if(spot){mapTarget(spot);resumeGame()}else markFromStory('Blackwater Quays');
  return
 }
 const [key,place]=nextSilk()||silkNotes[3];
 if(key==='quill'){markFromStory(place);return}
 let item=treasures.find(t=>t.extra===key);
 townMarker(item,item.title,place)
}
function silkEntry(entry){
 const left=nextSilk(),n=silkNotes.filter(q=>found.has(q[0])).length,k=unlocks.knots;
 const body=k===1?'Rym signed on for the voyage. His advance has paid for Kit’s place with the mapmaker. Look in the pool near the heart tree.':
  k===2?'You paid the fee. Rym is home in the godswood, teaching Kit to read the currents.':
  k===3?'The captains hired Rym to train new pilots on the Blackwater. Find him on the Long Pier.':
  unlocks.sent?'Find Rym Rose on the deck of Little Blue. He has a decision to make.':
  left?left[2]+'  ·  '+n+' of 4 clues':'Take the spiral up to the roost in the Ravenry. Talk to Dennet about the boy’s boat.';
 entry(knotTitle,body,unlocks.sent?'Find Rym':left?'Mark the next clue':'Mark the Ravenry',silkPassage)
}
function messageReady(){
 const left=nextSilk();
 if(left){
  storyPanel(knotTitle,'The raven keeper',left[2],[['Mark the way',silkPassage],['Leave',resumeGame]]);
  return
 }
 if(unlocks.sent){
  let text=unlocks.knots?'Dennet has trained another bird to make the same crossing.':'The bird is back aboard Little Blue. Ask Rym what he intends to do.';
  storyPanel(knotTitle,'The seventh flight',text,[['Find Rym',silkPassage],['Follow the bird again',followMail],['Leave',resumeGame]]);return
 }
 storyPanel(knotTitle,'A second name','Dennet holds the paper boat up to the light. “The pilot ought to see who else signed on for the voyage. Give me that scrap. My bird knows the ship.”',[
  ['Send Kit’s message and follow the raven',()=>dispatchBond(true)],
  ['Send the bird on its own',()=>dispatchBond(false)],
  ['Wait',resumeGame]
 ])
}
function dispatchBond(see){
 unlocks.sent=true;
 record('The seventh flight','Dennet sent Kit’s drawing to Little Blue. A pilot named Rym Rose is waiting aboard her.','The Ravenry');
 if(see)followMail();else silkPassage()
}
function seeSilk(t,row){
 let [key,where,,title,copy]=row;
 let left=nextSilk(),go=unlocks.sent?'Find Rym':left?'Mark '+left[1]:'Return to the roost';
 const roost=key==='quill';
 let n=silkNotes.filter(q=>found.has(q[0])).length;
 let actions=roost&&!left?[['Ask Dennet about the boat',messageReady]]:[[go,silkPassage]];
 actions.push(['Put it back',resumeGame]);
 record(title,copy,where);
 storyPanel(knotTitle+'    ·    '+n+' / 4',t.title,t.text+'   '+copy,actions)
}
function bondLine(o){
 const k=unlocks.knots;
 if(o===rym&&unlocks.sent)return [
  'I can read the first line well enough. Little Blue. Rym Rose, pilot. What’s that last word? He’s written it on the fold.',
  'I sat all night cutting a chart of the bay into a piece of driftwood. See if Kit can spot the mistake. I’ve left off an island.',
  'Kit can tell the tide by the way the little boats turn. Soon I’ll have him steering a real one.',
  'Six old men swore I could teach. I thought that last one would do me in. He stood there a full minute trying to remember my name.'
 ][k||0];
 if(o.name==='Nella Rose'&&k)return k===1?'The master gave him a key to the shop this morning. I’ve had to sew him a special pocket.':'My brother’s home. Yesterday there was a whole fleet in the soup.';
 if(o.name==='Dennet'&&unlocks.sent)return 'The bird came back wearing a piece of blue ribbon. That’s a sailor’s way of saying thank you.';
 if(o.name==='Ormund'&&k)return 'My carp have taken to following the boats. The little green one has a hull made of bread.'
}
function knotTalk(o,actions){
 const bye=['Leave',resumeGame];
 if(o===rym){
  if(!unlocks.sent)actions.push(['Who tied the green ribbon?',()=>storyPanel(knotTitle,o.name,'My sister Nella. She looks after Kit while I’m away. He’s got more boats than the king. Look in the basin in the Painted Chamber.',[['Find the Painted Chamber',()=>markFromStory('The Painted Chamber')],bye])]);
  else if(!unlocks.knots)actions.push(['It says “his mate”.',offerBond]);
  else actions.push(['How is Kit?',()=>storyPanel(knotTitle,o.name,'He’s trying to draw a map of every puddle in the godswood. It keeps him busy when it rains.',[['Find the little boats',()=>markFromStory('The Godswood')],bye])])
 }else if(o.name==='Dennet'){
  actions.push([unlocks.sent?'Did the bird arrive?':'Why are you keeping the seventh bird?',messageReady])
 }else if(o.name==='Nella Rose'||o.name==='Beth'){
  actions.push(['Why the green ribbon?',()=>storyPanel(knotTitle,o.name,o.name==='Beth'?'A sailor came up the hill six times asking to see his boy. The seventh time he just left a letter at the gate.':'My brother took an advance. Seven years aboard a ship for seven coppers to put his son in a good trade. He thinks Kit understands. Have a look inside that boat.',[['Follow the thread',silkPassage],bye])])
 }
}
function offerBond(){
 let enough=cash()>=7,crew=!!unlocks.hoisted;
 let actions=[['Take the berth and keep Kit’s place',()=>settleBond(1)]];
 actions.push([enough?'I’ll pay the seven coppers':'Where could I earn seven coppers?',()=>enough?settleBond(2):storyPanel(knotTitle,'The pilot’s fee','Pella at the Custom House pays for deliveries. I’ll wait for you here.',[['Find Pella',()=>findPerson('Pella','Blackwater Quays')],['Back',offerBond]])]);
 actions.push([crew?'Teach on the river. I know the captains.':'Could you teach here instead?',()=>crew?settleBond(3):storyPanel(knotTitle,'The pilots’ guild','The ten captains could make an opening. They hardly speak to one another these days. If you could get their colours flying from one pole, I’d stand a chance.',[['Find the captains’ colours',()=>markShip(nextShip())],['Back',offerBond]])]);
 actions.push(['Give me a little time',resumeGame]);
 storyPanel(knotTitle,'Rym Rose','“His mate.” He smooths the paper with his thumb. “He thinks we’re going together. If I give back the advance now, he loses his place with the mapmaker. If I go, he’ll be a man when I come home.”',actions)
}
function settleBond(k){
 if(unlocks.knots||k===2&&cash()<7||k===3&&!unlocks.hoisted)return;
 if(k===2)unlocks.purse=cash()-7;
 unlocks.knots=k;
 const body=[
  '',
  '“I’ll send him a drawing of every port. Ask him to send one back. We’ll see who draws the better map.” Rym folds the boat and slips it inside his coat.',
  'Rym counts the coins twice. “Seven years. I’ll teach him the river myself, after his lessons. I wonder if the gardener will let us use the pond.”',
  'The ten captains put their marks beside Rym’s. He is to teach on the Long Pier. The first thing he does with the new agreement is fold it into a boat.'
 ][k];
 record('Rym’s answer',body,'Little Blue');chime(1.26);
 const visit=()=>markFromStory('The Godswood');
 const go=resumeGame;
 storyPanel(knotTitle+'   ·   Complete','His mate',body,[['Visit the pool in the godswood',visit],['Farewell',go]])
}
function placePilot(){
 if(!rym)return;
 let xyz=unlocks.knots===2?[224.71,52,56.18,-3.128]:unlocks.knots===3?[-16.681,1.66,229.57,1.53]:[49.29,1.808,226.31,2.77];
 [rym.x,rym.y,rym.z,rym.a]=xyz;rym.theta=rym.base=rym.a
}
function littleSail(c){
 return animal('boatkit'+c,()=>{
  ball(0,.011,0,.091,.041,.194,0x9e6b3a,8,5);
  box(0,.039,0,.142,.025,.268,0xffd28c,OAK);
  rod([0,.046,0],[0,.36,0],.011,0x5b3921,6);
  let a=[0,.078,.011],b=[0,.341,.006],m=[.039,.169,.085],d=[.01,.08,.155];
  tri(a,b,m,c);tri(m,b,d,c);tri(a,m,d,c);
  tri([0,.093,-.014],[0,.27,-.017],[.014,.111,-.111],ivory);
  rod([0,.37,0],[0,.322,-.173],.018,c,6,.001)
 })
}
function tokens(){
 if(followingRaven)ravenRig(...followingRaven.body);
 if(dd(cam.x,cam.z,219,53)>42**2||abs(cam.y-53)>23)return;
 const green=0x1f8b53;
 let o=animal('knot ribbon',()=>{
  let A=[0,0,0],B=[2.931,-.826,1.03];
  rod(A,[1.242,-.25,.66],.136,0x695239,8,.087,OAK);
  rod([1.242,-.25,.66],B,.098,0x695239,7,.052,OAK);
  let seam=i=>[2.876+.037*sin(i*2.286),-.826-.131*i,1.044+.025*cos(i*1.543)];
  function silkFold(j){
   let q=seam(j),w=.03+.012*sin(j*1.487);
   return [plus(q,[w*sin(j),0,w*cos(j)]),plus(q,[-w*sin(j),0,-w*cos(j)])]
  }
  for(let i=0;i<7;i++){
   let p=seam(i);
   let a=silkFold(i);
   for(let j=1;j<=5;j++){
    let b=silkFold(i+.2*j);
    quad(a[0],a[1],b[1],b[0],green,TWILL,.1,.2);a=b
   }
   loop(...p,.048,.017,green,9,TWILL);
   ball(...p,.044,.04,.041,i===6?green:0x2b1b19,8,5,13);
   rod(plus(p,[-.036,-.019,-.04]),plus(p,[.041,.017,.031]),.022,i===6?green:0x482f22,6,.017,TWILL)
  }
  // Pin the feather through the seventh knot.
  let feather=u=>[2.869+.164*u-.096*u*u,-1.653-.461*u,1.073+.167*u];
  rod(feather(0),feather(1),.005,0xffecbe,7,.003,GILT);
  for(let j=0;j<22;j++){
   let u=.1+j*.039,K=feather(u),Z=feather(u+.062);
   for(let s of [-1,1]){
    let w=.068*sin(PI*u)*s;
    let q=plus(K,[-w*.25,-.067,w]);
    tri(K,Z,q,j%3?ivory:0xf2dbb3);tri(Z,q,plus(q,[0,-.019,0]),0xedcca3)
   }
  } });
 instance(o,pose(null,216,55.273,53));
 let n=unlocks.knots?unlocks.knots===1?1:7:0;
 for(let j=0;j<n;j++){
  let a=time*.164+TAU*j/n,s=1.422+.177*sin(3.412*a+j);
  let c=[green,0xad3030,0x1b5877,0xf8cb58,0xf6efe2,0x982841,0x4477b1][j];
  instance(littleSail(c),pose(null,224.82+s*sin(a),52.729+.013*sin(time*3+a),53+s*cos(a),a+PI*.5,.039*sin(time*2+a),.12*sin(time*3-a)))
 }
}
