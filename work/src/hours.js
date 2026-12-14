// One roster across four watches. Keep a worker’s place along the street when the shutters close.
const households=[],offShift=[];
const trades=['Lampmaker','Baker','Tailor','Merchant','Cooper','Scribe','Mender','Vintner','Dyer','Salter','Mason','Spice merchant'];
const greetings=[
 ['If you can smell the wick from the next room it’s too long. Here, smell this one. Hardly anything.','Leave the bent ones for me. My sister buys the little lamps in bulk and hangs them all up in the yard.'],
 ['I’ve lost a loaf off the sill again. If you see a boy with a very square shirt, send him in.','You’re welcome to the crust while I wait for the oven to cool.'],
 ['The old wedding dress came back to me in pieces. Three daughters, three dresses. I think I can do it.','A sleeve like this takes two days. Five minutes for someone to catch it on a nail.'],
 ['I bought a whole ship’s worth of pears. Now I’ve got a week to learn how to make perry.','The rugs are worth more than the house. Wipe your feet.'],
 ['The inside smells of wine even when I’m doing a water barrel. I grew up with that smell.','My apprentice left a little piece of his shirt in that one. The hoops will have to come off again.'],
 ['I write love letters at a copper a page. Three if you want the reply as well.','Do you know who’s asking for a clerk on the hill? I’ve about had enough of wedding invitations.'],
 ['There’s a cat in the street waiting for me to finish this ball of thread.','Mind the pins. I dropped half a dozen, and I’ve only found five.'],
 ['The best part of the cask is two fingers from the bottom. Would you like to see how close we are?','If my husband asks, you’ve come to take the empty bottles.'],
 ['Madder root for the red. A little too much iron in the water and every last piece comes up brown.','If I take this to the river at first light I can get the sheets rinsed before the washerwomen arrive.'],
 ['Best to keep the sack by the fire for a few days. See how it sticks to my thumb?','My uncle thought he could sell salt by the pinch right outside the kitchens. Fine plan. Terrible cook.'],
 ['There’s a stone in the Red Keep with my grandfather’s handprint in the mortar.','My marks are on the fountain in Fishmonger’s Square. I put them where you have to get your feet wet to see.'],
 ['I’ve got pepper, cloves, and a tiny bit of saffron wrapped up in a letter I can’t read.','The green jars go to the palace. The blue ones stay here. Last week my mother mixed them up.']
];
const eveningLines=['I got two streets from home before I noticed I still had the key to the yard.','Come in. Shut the door halfway or the smell of supper will set the dogs off again.','I can hear the last carts going through the gate from this room.','If you’ve come about work, you’ll have to catch me in the morning.','I was sure I’d have the place to myself tonight. You can help me fold the sheets.','It takes three trips to get everything upstairs. Flour first, then water, then the gossip.','That’s the first time I’ve sat down all day. I’d offer to show you round, but I might never get them on again.','Go on, look out of the window. At this hour the whole street belongs to the cats.'];
let lastWatch=-1;
function settleHouseholds(){
 fixed(114241,()=>{
  const vacant=new Set(homes);
  for(const h of homes){
   if(!h.sign&&!odds(h.use===6||h.use===3?.45:.139))continue;
   const shift=h.use===7?8:4+(odds(.37)?2:0);
   const [x,y,z]=housePoint(h,-min(h.w-1.11,1.64),0,.594);
   const p={x,y,z,a:h.a+.97,role:trades[h.use],seed:ri(1,998761),act:h.sign?'sell':'',shop:h,shift};
   h.keeper=p;people.push(p);assignFace(p,people.length);households.push(p);
   p.shopfront=[x,y,z,p.a];vacant.delete(h)
  }
  // Assign a nearby lodging that has a bed, favouring the same trade.
  for(const p of people){
   if(!p.route||p.look.guard||/Courtier|Scribe|Steward|Septa|Watch|Gaoler|Septon|Handmaid|Petitioner/.test(p.role)||odds(.102))continue;
   let fav=null,best=Infinity;
   for(const h of vacant){
    let dist=dd(h.x,h.z,p.x,p.z)+abs(h.y-p.y)*12;
    if(h.use===2||h.use===5)dist+=450;
    if(trades[h.use]===p.role)dist*=.235;
    if(dist<best){best=dist;fav=h}
   }
   if(!fav)break;
   vacant.delete(fav);p.house=fav;p.streetRoute=p.route;
   p.shift=4+(odds(.52)?2:0)+(/Shopper|Clothier|Mender|Sailor|Carter/.test(p.role)&&odds(.46)?8:0);
   offShift.push(p)
  }
  lastWatch=-1;changeShift()
 })
}
function changeShift(){
 if(day===lastWatch)return;
 lastWatch=day;
 for(let p of households.concat(offShift)){
  const home=p.shop||p.house,off=!!(p.shift&1<<day);
  if(off===!!p.off)continue;
  p.off=off;p.walk=0;
  if(off){
   p.route=null;
   let [x,y,z]=housePoint(home,.12,1,.48);
   Object.assign(p,{x,y,z,a:home.a+.34});
  }else if(p.streetRoute){
   p.route=p.streetRoute;updateWalker(p,0,true)
  }else [p.x,p.y,p.z,p.a]=p.shopfront
 }
}
function shiftGreeting(p){
 if(p.off)return eveningLines[(p.id+day)%eveningLines.length];
 if(p.shop)return greetings[p.shop.use][(p.id+(day===3?1:0))%2]
}
function tradeName(p){
 if(p.off)return p.role+'   ·   Home on '+(p.shop||p.house).street;
 if(p.shop)return namesByUse[p.shop.use]+'   ·   '+p.shop.street
}
