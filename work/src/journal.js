let leaf='paths';
const leafNames={paths:'Journeys',people:'People',places:'Bookmarks',notes:'Notes',saves:'Saves'};
function personPlace(p){
 if(p.off)return 'Upstairs   ·   '+roomName(p.x,p.y,p.z);
 return p.route?.name||roomName(p.x,p.y,p.z)
}
function meetingSpot(o){
 let here=personPlace(o),best,d=1e4;
 for(let r of [1.867,1.525,2.22,1.099,2.53]){
  for(let q of [0,.5,-.5,.895,-.895,1.63,-1.63,2.3,-2.3,PI]){
   let a=o.a+q,x=o.x+sin(a)*r,z=o.z+cos(a)*r,y=floorAt(x,z,o.y);
   if(abs(y-o.y)>.438||obstructed(x,y,z,.38))continue;
   let w=abs(q)+abs(r-1.84)*2;
   if(obstructed((o.x+x)/2,y,(o.z+z)/2,.061))w+=5;
   if(w<d){d=w;best={x,y,z,pitch:-.067}}
  }
 }
 if(!best)return;
 let below=underground(o.x,o.y,o.z);
 return {...best,person:o.id,yaw:atan2(o.x-best.x,best.z-o.z),local:true,name:o.name,place:here,desc:'Look for '+o.name+', '+o.role.toLowerCase()+'.',den:inLair(o.x,o.y,o.z),kind:below?'vault':o.x>110&&o.z>22&&o.z<167?'keep':'place',below}
}
function peopleLeaf(entry){
 const known=[...talked].reverse().map(id=>people.find(p=>p.id===id)).filter(Boolean);
 if(!known.length){
  entry('People you’ve met','Speak to a resident with E. Their name and current whereabouts will appear here.','Find Lysa',()=>findPerson('Lysa','Fishmonger’s Square'));return
 }
 const search=document.createElement('input');search.id='seekPerson';search.type='search';search.placeholder='Name, trade or district';search.setAttribute('aria-label','Find a person');
 const list=$('#pages');list.appendChild(search);
 function show(){
  for(let c of list.querySelectorAll('article'))c.remove();
  const query=search.value.trim().toLowerCase();
  let n=0;
  for(let o of known){
   const here=personPlace(o);
   if(query&&!(o.name+' '+o.role+' '+here).toLowerCase().includes(query))continue;
   n++;
   let c=entry(o.name,o.role+'    ·    '+here, o.off?'Visit upstairs':'Visit',()=>{
    let mark=meetingSpot(o);
    if(mark){visitSite(mark);targetSite=null;resumeGame()}
    else{resumeGame();notify('The way is crowded','Try in a moment.')}
   });
   more(c,'Find on map',()=>{
    const spot=meetingSpot(o);
    if(spot)openAtlas(null,spot)
   })
  }
  if(!n)entry('No one by that name','Try another name or a different part of the city.')
 }
 search.oninput=show;show()
}
function saveView(){
 let p=player;
 if(activeSeat||sailing||!p.flight&&!p.ground)return;
 let pos=[p.x,p.y,p.z,p.yaw,p.pitch],name=roomName(...pos);
 const k={pos,name,title:name,day,sky:prefs.weather,flight:p.flight};
 copies.unshift(k);remember();openJournal('places')
}
function more(card,label,fn){
 let b=document.createElement('button');b.textContent=label;b.onclick=fn;card.appendChild(b);return b
}
function visitCopy(k){
 let last=player.last;
 posAt(...k.pos,k.flight);
 if(k.flight)player.last=last||[-15,3,171,0,0];
 day=k.day;watchFraction=0;setWeather(k.sky,true);
 changeShift();shadowDay=-1;targetSite=null;resumeGame()
}
function placesLeaf(entry){
 let here=roomName(player.x,player.y,player.z),ok=!(activeSeat||sailing||(!player.flight&&!player.ground));
 let full=copies.length>=24;
 entry('Keep this view',!ok?'You can bookmark places on foot or in flight.':full?'Your 24 bookmarks are full. Remove a bookmark to add another.':here+'    ·    '+sunpresets[day].name+'    ·    '+weathers[prefs.weather]+'. Return to this position, light and weather.',ok&&!full?'Add bookmark':'',saveView);
 for(let [i,k] of copies.entries()){
  let card=entry(k.title,(k.name!==k.title?k.name+'    ·    ':'')+(k.flight?'In flight    ·    ':'')+sunpresets[k.day].name+'    ·    '+weathers[k.sky],'Return here',()=>visitCopy(k));
  more(card,'Rename',()=>{
   let input=document.createElement('input');input.type='text';input.maxLength=45;input.value=k.title;
   card.firstChild.replaceWith(input);
   let finish=()=>{if(input.value.trim())k.title=input.value.trim();remember();placesLeafRefresh()};
   input.onblur=finish;input.onkeydown=e=>{if(e.code==='Enter')input.blur()};
   input.focus();input.select()
  });
  let drop=more(card,'Remove',()=>{drop.textContent='Confirm removal';drop.onclick=()=>{copies.splice(i,1);remember();openJournal('places')}})
 }
}
function placesLeafRefresh(){
 if(leaf==='places'&&mode==='journal')openJournal('places')
}
function openJournal(section=leaf){
 setMode('journal');leaf=section;
 if(leaf!=='saves'){pendingLife=null;backupError=''}
 $('#tally').textContent=discovered.size+' of '+sites.length+' places    ·    '+talked.size+' people    ·    '+(walked/1000).toFixed(2)+' km on foot    ·    '+coin(cash());
 const paper=$('#pages');paper.replaceChildren();
 let tabs=$('#bookNav');tabs.replaceChildren();
 for(let [key,label] of Object.entries(leafNames)){
  let b=document.createElement('button');b.textContent=label;b.dataset.leaf=key;
  b.setAttribute('aria-pressed',key===leaf?'true':'false');
  b.onclick=()=>openJournal(key);tabs.appendChild(b)
 }
 function entry(title,body,tag,fn){
  let card=document.createElement('article'),h=document.createElement('h3'),p=document.createElement('p');
  h.textContent=title;p.textContent=body;card.append(h,p);
  if(tag)more(card,tag,fn);
  paper.appendChild(card);return card
 }
 if(leaf==='paths'){
  const a=printActive(),n=pressTours.reduce((c,r)=>c+editionCount(r,unlocks),0);
  let line=a?'Follow the route to '+sites[a.id].name+'. Press I to print the scene in front of you.':n===20?'All five sets are complete. Download a sheet or choose a stop to take a different view.':'Dorren needs twenty pictures of the city for his shop. Choose a walk and press I at each stop to make a print.';
  entry('The printmaker’s walks',line+'   '+n+' of 20 kept.','Open the book',()=>openPress());
  fogJournal(entry);keeperNote(entry);tripEntries(entry)
 }
 if(leaf==='people')peopleLeaf(entry);
 if(leaf==='places')placesLeaf(entry);
 if(leaf==='saves')saveLeaf(entry);
 if(leaf==='notes'){
  if(!historyLog.length)entry('The first page','Look at an object or ask someone about a local story to start collecting notes.');
  for(let row of historyLog)entry(row.title,row.body,row.place&&bySite(row.place)?'Mark '+row.place:'',()=>markFromStory(row.place))
 }
 paper.scrollTop=0
}
