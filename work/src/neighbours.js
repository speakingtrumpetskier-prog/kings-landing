// A story goes from one door to another. The second speaker gets the last word.
// One pair of conversations per trade, with two variants chosen by the shop.
const hearsay=[
 [['the blue lights','Once a week I wake up to little blue lights in my yard. I know who’s making them. I’d like to know why.','The girl across the way is afraid of the dark. We agreed she’d read to me till she fell asleep. On the nights I can’t go I leave three lamps in the yard.'],
  ['the wedding candles','Sold two whole crates of candles to a man who said he was getting married. Same fellow came back the next week and bought another two.','He carries them up to the sept. The poor man has been getting married every seventh day for the last eleven years. I give him a good price.']],
 [['the square loaves','The loaves used to come out round. Nowadays the children take them away in little square boxes.','You can get three times as many on a cart if you bake them in tins. The children put wheels on the boxes. Have you seen one come down the hill?'],
  ['the burnt crusts','There’s a fine going rate for the blackest, hardest heels of bread in this ward. I’d dearly love to know who’s eating them.','The youngest one at the mill. She grinds them and mixes the powder with egg. It makes a brown paint that looks exactly like her dog.']],
 [['the empty sleeve','I took a perfectly good coat in for mending. It came back with an extra sleeve.','I’ll own the fault. I’d been doing costumes for the mummers for a fortnight and they wanted a giant who could play two fiddles.'],
  ['the green dress','Nine women in the same green silk at the last feast. I thought somebody had made a dreadful mistake.','A widow bought the bolt and paid me to dress eight of her friends exactly as she was dressed. She wanted to get through one supper without anyone saying how sorry they were.']],
 [['the pears','There’s a ledger full of names of all the people who took pears on credit last spring. I’d like mine scratched out.','I scraped all those names off in winter. The pears came from my sister’s garden. I only wrote the names down so I’d know who liked the hard ones.'],
  ['the broken scale','I’m told the little scale on the counter favours the customer by the weight of a penny.','It favours whoever’s got a hand on that end of the counter. One leg is short. Sit here and lean on it. See?']],
 [['the little barrel','My aunt had a barrel made that she could take to bed. Wouldn’t tell any of us what was in it.','Hot sand. Wrap the barrel in a piece of wool and put it down by your feet. Much better than a dog.'],
  ['the sound of the sea','Ask for the barrel that sounds like the sea. I can hear the gulls in it if I put my head right in.','A handful of little stones between two bottoms. Tilt the barrel and let it settle. The gulls you have to supply yourself.']],
 [['the love letters','Someone’s sending a love letter every morning to the same man. Every afternoon he brings it back to have it read to him.','He can read. He can write, too. For nearly a year now I’ve been trying to work up the courage to sign my name.'],
  ['the disputed will','An old woman here left her house and all her silver to a goose. Half the street saw her make her mark.','The goose is the name of a boat. The woman had lived with its captain for thirty years and called him by the same name. It took me all winter to satisfy the sons.']],
 [['the red thread','My mother had a white handkerchief mended in red thread. Quite a bit of red thread.','I put one stitch in for each grandchild. She brought it back twice more and then said she’d had enough of washing nappies and would I kindly stop.'],
  ['the hidden pocket','Every coat I send in for mending comes back a little heavier. I found two pennies sewn into the last one.','They come down through a hole in the pocket and hide in the lining. Every so often I catch one when I turn up a hem. Find a gold one and I’ll split it with you.']],
 [['the sour cask','Last year a whole cask of good red went sour. People are still knocking at the door asking for a cup.','That vinegar will fetch me twice what I paid for the wine. I can’t get the other casks to do it.'],
  ['the glass bird','I saw a bottle with a bird in it once. I still can’t work out how it got past the cork.','My brother blew the bottle round a little blue bird he made first. It was my turn to be clever so I filled it with white wine and sold it for six times the price.']],
 [['the purple bath','A pipe broke and everyone in the wash house came out purple to the waist. A month later you could still tell who’d been in.','I offered each one a length of cloth to match. Three took me up on it. The others sent their washing bills to my father.'],
  ['the yellow dog','You used to see a very yellow dog lying out there on the step. Wasn’t that dog white once?','We’d laid out a yard of fresh yellow wool to dry. She rolled herself up in it and slept the afternoon away. We sold the wool to the owner of a very yellow cat.']],
 [['the winter cod','The last fish I bought had a silver ring in the salt. I’ve still got it somewhere.','That’ll be my mother’s ring. I lost it the week I took over the store. Tell your friend I’ll give a whole side of cod for it. Two if the little stone’s still in it.'],
  ['the empty sack','How can they charge a penny more for an empty salt sack than they do for a full one?','The full ones are my sacks. You give them back. Had to start charging after we found half the street sleeping on mattresses stuffed into them.']],
 [['the missing stone','There’s a gap about the width of my thumb in the wall of the yard. At noon on my birthday a shaft of light falls on the door.','I built that wall. I left the gap to see which of the children was taking plums. I’ll take credit for the birthday if it’ll make somebody happy.'],
  ['the little faces','We had the threshold taken up. There were six little faces carved into the underside.','Those were the people I owed money to when I laid that stone. There was a certain satisfaction in walking over them.']],
 [['the jar of cloves','There’s a jar of cloves in that shop that’s been standing there since my wedding. Every time I look at it it’s still full to the neck.','It’s painted on the inside. Good cloves lose their scent in the sun. The real ones are under the bed.'],
  ['the black pepper','We lost a sack of pepper over the side of the boat. There were men diving for it for a week.','I sent them after my purse. You can get another sack of pepper. My daughter made me that purse.']]
];
function nearDoors(o){
 const h=o.shop||o.house;
 const cost=q=>dd(h.x,h.z,q.shop.x,q.shop.z)+abs(h.y-q.shop.y)*67+(q.shop.street===h.street?0:174);
 let sorted=households.filter(p=>p!==o&&p.name!==o.name).sort((a,b)=>cost(a)-cost(b));
 const chosen=[],uses=new Set();
 for(let p of sorted){
  if(uses.has(p.shop.use))continue;
  chosen.push(p);uses.add(p.shop.use);if(chosen.length===3)break
 }
 return chosen
}
function doorstep(p){return hearsay[p.shop.use][(p.seed>>6)&1]}
function introduce(o,leave,j=0){
 const q=nearDoors(o)[j],row=doorstep(q),house=q.shop,street=house.street;
 const where=q.off?'Upstairs at the moment.':'In the shop just now.';
 const lead='You should meet '+q.name+', the '+q.role.toLowerCase()+' on '+street+'. '+where;
 storyPanel('Neighbours',o.name,lead+'\n\n'+row[1],[
  ['Ask '+q.name+' about '+row[0],()=>{
   unlocks.intro=[o.id,q.id];
   placeIndex();mapTarget(byHouse.get(house));resumeGame();
   notify('Ask about '+row[0],closeShopName(house)+(q.off?'   ·   Upstairs':'')+'   ·   '+street)
  }],
  ['Anyone else?',()=>introduce(o,leave,(j+1)%3)],leave
 ])
}
function introduction(){
 const a=unlocks.intro;if(!a?.length)return;
 const p=people.find(p=>p.id===a[0]),q=households.find(p=>p.id===a[1]);
 if(p&&q&&p!==q)return [p,q,doorstep(q)]
}
function localTalk(o,actions,leave){
 if(!o.shop&&!o.house)return;
 const r=introduction();
 if(r&&r[1]===o){
  let [p,q,row]=r;
  actions.unshift([p.name+' told me about '+row[0],()=>{
   delete unlocks.intro;
   const title=row[0][0].toUpperCase()+row[0].slice(1);
   record(title,p.name+'   ·   '+row[1]+'\n\n'+q.name+'   ·   '+row[2],closeShopName(q.shop));
   storyPanel(title,q.name,row[2],[['Who else should I meet?',()=>introduce(q,leave)],leave])
  }])
 }
 actions.push(['Who lives nearby?',()=>introduce(o,leave)])
}
function introPage(entry){
 let r=introduction();if(!r)return;
 const [p,q,row]=r;
 let c=entry('Ask about '+row[0],p.name+' suggests talking to '+q.name+', the '+q.role.toLowerCase()+'. '+closeShopName(q.shop)+' on '+q.shop.street+(q.off?', upstairs.':', on the ground floor.'),'Walk there',()=>{placeIndex();mapTarget(byHouse.get(q.shop));resumeGame()});
 more(c,'Visit',()=>{placeIndex();visitSite(byHouse.get(q.shop));targetSite=null;resumeGame()})
}

function wardNews(){
 return [
  ['There are forty ways into the dark under the Dragonpit. Perwyn will tell you how to get out if you find him in a talkative mood.','The Dragonpit'],
  [unlocks.caseClosed?'You can’t send a cart of onions through the River Gate these days without someone peering in every sack. Something about a stolen seal.':'They found a false bill in the council chamber. Ask the courier beside the fish market fountain.','Fishmonger’s Square'],
  [unlocks.sent?'They’ve sent a raven out over the bay. One of the boys on the pier swears it was carrying a piece of green silk.':'A girl from the castle has been tying green ribbons on the old heart tree after dark.','The Godswood'],
  ['My father went up the Sea Tower every summer to watch the sails come in. All those stairs and he still went up on tiptoe to look over.','Sea Tower'],
  [unlocks.shrine?'I’ve never seen all seven alight together before. You can see the flames reflected in the marble.':'The septas keep a candle waiting for you at each of the seven altars.','Great Sept of Baelor'],
  ['A man at the harbour offered me a copper to fetch the name of every ship along the quays. Said I’d have to go into the cabins to find out.','Blackwater Quays'],
  ['The keeper of the White Beacon has a visitor’s book so thin the wind once took it off the table and blew it out to sea. Worth the climb, though.','The White Beacon'],
  [unlocks.wedding?'They put off the wedding twice on account of the cloak. I hear they’ve finally had it and the bride looked lovely.':'They’re waiting for somebody to witness a wedding up at the little sept. Willa says you can wear what you please.','The Royal Sept'],
  ['Take a bit of bread up to the pool. A fish with half a moustache used to come every morning when I worked in the garden.','The Godswood'],
  ['I can teach you to climb a ship’s mast. Getting down I always have to ask somebody. Start on the rope ladder.','The Cinnamon Wind'],
  [unlocks.fed?'Wat’s been sending the plates back empty. I hope they saved a tart for the lad who milked the ewes.':'The royal cook’s looking for somebody who knows a little about sheep. It’s for a pudding, I’m told.','The Royal Kitchens'],
  ['One of the books in the Hand’s tower has a draught coming out round the edges. Take a lamp.','Tower of the Hand'],
  ['Copper bowls. You’d swear from the street there were bells ringing up there. The coppersmith will let you try them.','The Coppersmith’s Loft'],
  ['Mella says she sleeps with one hand round the dice. Makes it harder for anyone else to win, I suppose.','The Gilded Gull'],
  ['Have you been in the guildhall? The glass upstairs turns the whole room blue if you look through it.','The Glasshouse'],
  [unlocks.wish?'Someone let a whole flock of lanterns go. The warden was running about on the roofs with a bucket all night.':'They’re taking the Gilt Carp up the hill. Look for Lark by the fountain. You can help choose the colours.','The Great Square'],
  ['I saw a rider go round all seven gates before the dust settled at the first one. They keep the times out at the grounds.','Tourney Grounds'],
  ['You can put a boat in at the Long Pier and come up under the Red Keep, right against the rock. There’s a stair if you’ve a head for heights.','The Long Pier'],
  [unlocks.dream?'There was a great shadow over the city, and then the roofs turned red with the sun again. You could hear a pin drop.':'There’s music in the hill. Four different sounds. My cousin knows which to play first but she won’t tell me.','The Hollow Crown'],
  ['The best place to listen to a harper is on the stairs outside the ballroom. You can sit on a step and no one asks you to dance.','The Queen’s Ballroom'],
  ['The shepherd at the Old Fold can whistle a lamb right out from under its mother. I tried and got a mouthful of wool.','The Old Fold'],
  ['I’ve seen the same cat come out of three different houses in the space of a morning. Still looked hungry when it got to the fish stalls.','Fishmonger’s Square'],
  ['Somebody ought to keep a list of those little fires above the gates. You can go round the whole city tending to them.','King’s Gate'],
  ['Look at the carpet if you ever go up to the Great Hall. There’s enough room at the end to stand and tell the court your troubles.','The Great Hall'],
  ['There’s a little ship above the Custom House. A good place to take a child who wants to go to sea and a terrible place to take one who already has.','The Tide Office'],
  ['The loom can put a tree in flower quicker than the spring. I’m saving up to have one made in the dead of winter.','The Loom Room'],
  ['If you hear a bell under the hill, there’s a second note just behind it. You can only hear it when you stop and hold your breath.','The Salt Bell'],
  ['There’s a wheel in one of the chambers upstairs. Makes the heavens turn. Somebody should ask them to hold the sun a little longer in winter.','The Hand’s Solar'],
  ['A man I used to work with went into the castle by the gate and came out by the sea. Wouldn’t tell me what he’d seen in between.','The Postern']
 ]
}
function rumour(o,job,leave,n=0){
 let news=wardNews();
 const [line,where]=news[(o.id*7+day*11+n*17)%news.length];
 const more=[['Mark '+where,()=>markFromStory(where)]];
 if(n<2)more.push(['Anything else?',()=>rumour(o,job,leave,n+1)]);
 storyPanel(job,o.name,line,[...more,leave])
}
