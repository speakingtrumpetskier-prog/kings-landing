// A household spread across the city. Each recipient knows the next better than the clerk does.
const rounds=[
 ['Pella','Custom House','a letter with a black border',
 'Can you make a round for me? A ship has brought word of a man lost off Tarth. They’ve given me the name of a woman to tell. There are eleven women of that name in my book. Start with Marra on the Cinnamon Wind. Three coppers at every stop.'],
 ['Marra','The Cinnamon Wind','a scrap of checkered sailcloth',
 'Oh, put that black paper away. It was our cook’s account they lost. The man himself is off the coast of Dorne on a pear boat. We owe him six months’ wages. His wife sewed me this apron. Show it to Bessa at the big pot in Flea Bottom.'],
 ['Bessa','Flea Bottom','a pewter spoon with a hole in it',
 'I know the woman. A cook who married a cook. He proposed to her with this. I promised I’d get it mended. Go on, take it to Olyvar in the Street of Steel. The two little birds on the back are his.'],
 ['Olyvar','Street of Steel','a spoon wrapped in tow',
 'Mind that end. It’ll be hot a little while. You can still read the date on the handle. Eldon married them in the Sept. Ask him for the book. I was there, holding their youngest.'],
 ['Eldon','Great Sept of Baelor','a marriage entry in a neat hand',
 'Yes, here we are. Their eldest listed her address as the queen’s apartments. She came to me last year to ask what her father was like as a young man. Her name is Dalla. Take that copy up to the Holdfast, will you?'],
 ['Dalla','Maegor’s Holdfast','a narrow green ribbon',
 'My mother died last spring. We hadn’t heard from Father in so long I thought we’d lost them both. Take this to my sister Tansy at the Gilded Gull. Tell her to save Father a place at the table.'],
 ['Tansy','The Gilded Gull','a signed receipt for the sisters',
 'Our mother always put out one more chair. She used to say, if he comes home and we’re all eating, we’ll want him to sit right down. Here. This is my hand and Dalla’s mark. Give it to Pella across the square.'],
 ['Pella','Custom House',null,
 'I’ll have the girls paid this afternoon. I sent a boy down to ask about the pear boat. Due on the spring tide. I’ve put their names together in the book, in case anyone comes to ask.']
];
const namedPerson=name=>people.find(p=>!p.streetRoute&&!p.route&&!p.shop&&p.name===name);
const cash=()=>unlocks.purse??7;
function coin(n){return n+' copper'+(n!==1?'s':'')}
function townMarker(obj,name,place,person=false){
 let s=bySite(place);
 let y=person?obj.y:obj.y-1.19;
 const spot=nearStable(obj.x,obj.z,y,4,.38);
 if(!spot){markFromStory(place);return}
 let [x,b,z]=spot,dx=obj.x-x,dz=obj.z-z;
 if(person&&dd(x,z,obj.x,obj.z)<.98){
  for(let q of [0,.46,-.46,1.17,-1.17,PI]){
   let a=obj.a+q,pt=nearStable(obj.x+sin(a)*1.57,obj.z+cos(a)*1.57,y,.25,.36);
   if(pt){[x,b,z]=pt;dx=obj.x-x;dz=obj.z-z;break}
  }
 }
 let marker={...s,x,z,y:b,name,local:true,place,desc:'At '+place+'. '+(person?'Speak to '+name+' when you arrive.':'Look for '+name.toLowerCase()+'.'),yaw:hypot(dx,dz)>.01?atan2(dx,-dz):s.yaw,pitch:person?-.04:-.14};
 mapTarget(marker);resumeGame()
}
function findPerson(name,place){
 let o=namedPerson(name);if(o)townMarker(o,name,place,true);else markFromStory(place)
}
function pinCase(){
 if(unlocks.caseClosed){markFromStory('The Postern');return}
 const todo=caseNotes.find(a=>!found.has(a[0]));
 if(!unlocks.courier||!todo)findPerson('Lysa','Fishmonger’s Square');
 else townMarker(treasures.find(t=>t.extra===todo[0]),todo[1],todo[2])
}
function roundEntry(entry){
 let i=unlocks.round||0,leg=rounds[i];
 let msg=!i?'Pella at the Custom House has a letter to deliver. Earn three coppers at each stop.':leg?'Take '+rounds[i-1][2]+' to '+leg[0]+' at '+leg[1]+'. '+(i-1)+' of 7 deliveries made.':'The sisters have their father’s wages. Tansy sings for you at the Gilded Gull.';
 entry('One more chair',msg,leg?'Find '+leg[0]:'Visit the Gull',leg?()=>findPerson(leg[0],leg[1]):()=>markFromStory('The Gilded Gull'))
}
function workOffer(o,actions,leave){
 const i=unlocks.round||0,leg=rounds[i];
 if(!leg||o!==namedPerson(leg[0]))return;
 const next=rounds[i+1];
 actions.unshift([i?'Hand over '+rounds[i-1][2]:'Have you got work for me?',()=>{
  if(i){
   unlocks.purse=cash()+3;unlocks.round=i+1;
   record('A delivery for '+leg[0],leg[3],leg[1]);chime(1);
   if(!next){playTune();record('One more chair','The cook’s daughters have come into their wages. A chair waits for him at the Gull.','The Gilded Gull')}
   if(targetSite?.name===leg[0])targetSite=null;
   remember()
  }
  let go=()=>{
   if(!i){unlocks.round=1;record('Pella’s letter',leg[3],'Custom House')}
   findPerson(next[0],next[1])
  };
  storyPanel(i?'One more chair   ·   +3 coppers   ·   '+i+' / 7':'A clerk’s errand',leg[0],leg[3],next?[[i?'Find '+next[0]:'Take the letter to Marra',go],[i?'I’ll find my own way':'Maybe later',resumeGame]]:[['Hear the sisters’ tune',()=>{playTune();resumeGame()}],leave])
 }])
}
const foodAndDrink={
 Baker:'A honey twist',Vintner:'A cup of spiced wine',Greengrocer:'Two yellow peaches',Fishmonger:'Smoked herring on rye','Pot cook':'A bowl of brown',Innkeeper:'A pepper pie',Salter:'Salt beef',Cook:'Bread from the ovens','Spice merchant':'A sweet nut cake'
};
const glassNames=['Amber','Moonstone','Sea green','Rose'];
const glassColors=[[1.13,.66,.3],[.77,.99,1.38],[.33,1.28,.91],[1.57,.44,.32]];
function setGlass(i){
 unlocks.glass=i;lantern=true;resumeGame();notify(glassNames[i]+' glass','L   ·   Lantern')
}
function nightLights(){
 const bag=unlocks.panes||[0];
 setMode('story');
 storyPanel('Your satchel','Lantern glass','Slide a different pane behind the brass grille.',[...bag.map(i=>[(unlocks.glass===i?'◆   ':'')+glassNames[i],()=>setGlass(i)]),['Leave it be',resumeGame]])
}
let fullUntil=0;
function tradeOffer(p,actions,leave){
 if(p.off||!p.shop&&p.act!=='sell'&&!['Netty','Bessa','Mella','Wat'].includes(p.name))return;
 const f=foodAndDrink[p.role];
 const buy=(cost,done)=>{
  if(cash()<cost){
   storyPanel('Purse   ·   '+coin(cash()),p.name,'You’re a little short. Pella pays for errands down at the Custom House. Or take your chances with the bones at the Gull.',[['Find Pella',()=>findPerson('Pella','Custom House')],['Find the Gull',()=>markFromStory('The Gilded Gull')],leave]);return
  }
  unlocks.purse=cash()-cost;chime(.83);done()
 };
 if(f){
  actions.push([f+'   ·   1 copper',()=>buy(1,()=>{
   fullUntil=time+150;resumeGame();notify(f,'Run faster for 2½ minutes   ·   '+coin(cash())+' left')
  })])
 }else if(['Potter','Lampmaker','Draper','Dyer','Tailor','Merchant','Cooper','Spice merchant'].includes(p.role)){
  actions.push(['Choose lantern glass',()=>{
   unlocks.panes??=[0];
   storyPanel('Glass for your lantern   ·   '+coin(cash()),p.name,'Try a different colour in the castle vaults. You can swap the glass from your journal.',[...[1,2,3].map(i=>{
    const have=unlocks.panes.includes(i);
    return [glassNames[i]+(have?'   ·   Fit pane':'   ·   3 coppers'),()=>have?setGlass(i):buy(3,()=>{unlocks.panes.push(i);setGlass(i)})]
   }),leave])
  }])
 }else if(p.shop){
  actions.push(['Could I rest till morning?',()=>{
   day=3;lastWatch=-1;changeShift();shadowDay=-1;clipSound('cloth-2',.227,{rate:.67});resumeGame();notify('First light',p.shop.street)
  }])
 }
}
