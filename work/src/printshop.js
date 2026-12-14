function wingMark(width){
 let fern='';
 for(let i=0;i<8;i++){
  const t=i/7;
  fern+='<path d="M4 '+(2-8*t)+' Q'+(25+7*t)+' '+(-7-38*t)+' '+(52+18*t)+' '+(-1-31*t)+'"/>'
 }
 let half='<path stroke-width="1.8" d="M3 -7C15 -22 36 -36 71 -35C69 -17 62 4 48 4Q43 20 29 21Q20 31 8 20Q4 19 2 9 M3 2Q22 6 48 4M3 4C21 9 33 17 47 4 M3 8Q18 21 29 21 M16 13Q15 25 25 29Q36 34 22 41Q32 32 18 29Q9 23 9 13Z"/>'+
  '<path d="M3 -9Q8 -26 21 -26Q26 -24 21 -22M5 -9Q23 -26 55 -28 M8 1Q29 -14 56 -10M10 8Q25 6 40 11"/>'+
  fern+'<path fill="currentColor" stroke="none" d="M40 -17l5 -5 -1 7 -5 4Z M14 7l5 3 -6 2Z M46 9l8 1 -5 4Z M56 5l8 1 -7 4ZM26 15l4 1 -4 3Z M9 -16l6 -9 -4 1Z"/>'+
  '<circle cx="23" cy="9" r="3.9"/><circle cx="23" cy="9" r="1" fill="currentColor"/><path d="M36 -8l12 -14 6 2 -15 14Z"/>';
 return '<svg width="'+width+'" aria-hidden="true" viewBox="-76 -43 152 90" fill="none" stroke="currentColor" stroke-width="1.03" stroke-linejoin="round">'+half+'<g transform="scale(-1,1)">'+half+'</g><path stroke="none" fill="currentColor" d="M-2 -13Q-6 -5 -3 8L0 24L3 8Q6 -5 2 -13ZM0 -40L2 -33L8 -31L2 -30L0 -24L-2 -30L-8 -31L-2 -33Z"/><circle cy="-13" r="3.5"/><path d="M-4 -3H4M-4 0H4M-4 3H4"/></svg>'
}
function setupPress(){
 const settings=$('#openingTier');
 let previous=fetchLife();if(previous)quality=previous.quality;
 settings.selectedIndex=quality;
 settings.onchange=()=>{openingOverride=quality=settings.selectedIndex;renderScale=1;resize();render();settings.blur()};
 $('#printFromHome').onclick=()=>openPress();
}
let openingOverride=-1;
// Dorren Thorne's city in five sheets. Every illustration in an album is
// taken through the player's own camera. Only the five covers are prepared.
const pressTours=[
 {name:'The price of a view',kind:'The royal approach',length:171,ink:'Vermilion',sun:0,
  line:'How much would it cost to buy a view of the palace? Start with a copper at the fish stalls. Follow the roof walks up to the guards.',
  ending:'A fishmonger from the square has bought the first copy. He says he can just make out his own roof.',
  stops:[
   [7,12,'Find a face between the stalls. A crowd will do if the fish sell too quickly.'],
   [79,9,'Stand above the awnings. Save a strip of sky between the roofs.'],
   [81,8,'Look up the long stair. A lamp in the foreground gives the towers their height.'],
   [23,10,'Frame the sun window through the gate. Wait for a gold cloak to cross.']
  ]},
 {name:'An ocean in the roof',kind:'The upper palace',length:253,ink:'Woad',sun:3,
  line:'In the throne room a patch of sea hangs over the petitioners. Find your way into the roof. On the far side, look for something moving out on the water.',
  ending:'The lens grinder asked for the whole sheet to show the sailors. Half of them swear they know the animal.',
  stops:[
   [24,17,'Follow the carpet with your eye. How small can you make the throne look?'],
   [86,7,'The teal cabinet plays the glass. Set it going with E and look out across the loft.'],
   [87,6,'Follow the curve of the ribs. Try a glimpse of the hall between them.'],
   [91,9,'Look down the cliff or back at the palace. Try the long glass on the rail with E.']
  ]},
 {name:'The seamstress and the sky',kind:'Across the city',length:527,ink:'Verdigris',sun:0,
  line:'The sailmaker has sat for a portrait. A great deal of copper went into her nose. Find the model, climb the scaffold and cross town to the dyers.',
  ending:'Jeyne has made a sleeve for these four prints from the offcuts of a sail. It still has a little salt on it.',
  stops:[
   [94,12,'Look through the scaffold or find Jeyne by the spool. She sat for the figure.'],
   [95,4,'Look back at the city from her hand. E lets you whistle for a visitor.'],
   [99,11,'Look at the sky between the stalls. Go upstairs behind the exchange counter.'],
   [75,9,'Stand in front of the middle window. Step sideways until the silk meets.']
  ]},
 {name:'Under the washing',kind:'Flea Bottom',length:96,ink:'Lampblack',sun:3,
  line:'A neighbour says there’s room to float a navy underneath her kitchen. Take the passage out of Pigrun Alley and mind the last step.',
  ending:'A shipwright looked at the fourth print, took out a rule and asked if I’d sell him the plans.',
  stops:[
   [17,8,'Find the line where the sky disappears between the upper floors.'],
   [84,6,'Look down the shaft. Press L for a lantern once you reach the dark.'],
   [82,10,'See how far a column goes on under the water. Two wheels control the level.'],
   [83,9,'Fit a whole skyline under the vault. Try the desk once you have drained the pool.']
  ]},
 {name:'A place at supper',kind:'The servants’ stairs',length:104,ink:'Madder lake',sun:1,
  line:'Wat is trying to get a very large animal to supper. Start by the ovens and follow a missing piece of the last course down to the cells.',
  ending:'Gyles has hung the sheet in the guardroom. There are four fingers of grease along the lower edge.',
  stops:[
   [31,8,'Find the baker or a row of copper pans. Ask Wat about the last course.'],
   [96,6,'Stand at the lip of the stair. The ovens are just out of sight below.'],
   [97,8,'Inspect the long tooth with E. Try the shadow beneath the arch.'],
   [98,7,'Find the gold plate. Ask Wat to show you what the cake can do.']
  ]}
];
const plateNumbers=['I','II','III','IV','V'];
const pressMap=new Map(pressTours.flatMap((row,i)=>row.stops.map(([id,r,hint],slot)=>[id,{id,row,i,slot,r,hint}])));
const itemsForWalk=()=>[...pressMap.keys()];
let pressView=null,pressSerial=0,lastPress=0,pressCue='';
const printActive=()=>pressMap.get(unlocks.impression);
const nearImpression=(p,q=player)=>{
 if(!p||q.flight||sailing||pocket||dream||mount)return false;
 const s=sites[p.id],height=p.id===75?1.141:p.id===87?2.191:p.id===95?1.42:p.id===96?1.773:3.51;
 return dd(s.x,s.z,q.x,q.z)<p.r*p.r&&abs(q.y-targetFloor(s))<height
};
function printUsable(){
 return mode==='walk'&&!paperWing&&!stitch&&!needleFrame&&!rally?.play&&!glassWatch&&!activeSeat&&!pocket&&!dream&&!mount&&!sailing
}
function followPress(path,quiet=false){
 const old=printActive();
 if(old&&targetSite===sites[old.id]){targetSite=activeRoute=lookAhead=null}
 unlocks.impression=path?.id??-1;pressCue='';
 if(!path)return;
 if(!nearImpression(path)){
  let site=sites[path.id];
  targetSite=site;activeRoute=null;
  guideTickNow(true);
  if(!quiet)notify(site.name,activeRoute?'Follow the gold arrows.':'Follow the compass or press M to travel.')
 }
}
function leavePrints(){
 const from=pressView?.from||'walk';pressView=null;pressSerial++;
 if(from==='start'){setMode('start');return}
 if(from==='journal'){openJournal('paths');return}
 resumeGame()
}
function pressJourney(path,jump=false){
 const from=pressView.from;
 if(from==='start'){
  const newGame=!pressView.saved;begin('continue',!!qa);
  if(newGame){day=path.row.sun;watchFraction=0;changeShift();shadowDay=-1}
 }
 if(jump)visitSite(sites[path.id]);
 followPress(path);pressView=null;lastPress=path.i;pressSerial++;
 if(nearImpression(path))notify('Press I to make a print','Move and look around to frame the view.');
 if(from!=='start')resumeGame();
 else {hintAt=0;updateHUD(true);remember()}
}
function editionCount(row,progress){
 return row.stops.reduce((n,[id])=>n+Number(!!progress?.prints?.[id]),0)
}
function emptyStop(row,p,after=-1){
 for(let j=0;j<4;j++){let k=(after+1+j)%4;if(!p?.prints?.[row.stops[k][0]])return k}
 return -1
}
function openPress(graphic=false,book=null,slot=null){
 const from=mode;
 if(from!=='start'&&from!=='journal'&&from!=='walk')return;
 if(mode==='walk'&&(paperWing||needleFrame||stitch||rally?.play))return;
 let saved=from==='start'?fetchLife():null;
 let progress=from==='start'?saved?.unlocks||{}:unlocks;
 let focus=pressMap.get(progress.impression);
 let i=book??focus?.i??lastPress;
 let j=slot??(focus?.i===i?focus.slot:-1);
 let raw=null;
 if(focus&&from==='walk'&&graphic&&nearImpression(focus)&&printUsable()){
  raw=freshImpression();i=focus.i;j=focus.slot
 }
 pressView={from,book:i,slot:j,raw,progress,saved};
 setMode('folio');setPaper()
}
function pullPrint(){
 const k=pressView;
 if(!k?.raw)return;
 const row=pressTours[k.book],id=row.stops[k.slot][0];
 const data=lightImpression(k.raw);
 if(!data){$('#folioLine').textContent='The press ran out of paper. Download the print or try another view.';return}
 if(!unlocks.prints)unlocks.prints={};
 unlocks.prints[id]=data;
 k.raw=null;
 if(editionCount(row,unlocks)===4){
  record(row.name,row.ending,'The Dyers’ Court');
  followPress(null);k.complete=true;remember();setPaper();return
 }
 followPress(pressMap.get(row.stops[emptyStop(row,unlocks,k.slot)][0]),true);
 remember();k.fresh=true;setPaper()
}
function engravingSelect(i,j=-1){
 if(!pressView)return;
 Object.assign(pressView,{book:i,slot:j,raw:null,fresh:false,complete:false});
 lastPress=i;setPaper()
}
function leafletButton(where,name,fn,c,active=false){
 const e=document.createElement('button');e.type='button';e.textContent=name;
 e.onclick=fn;e.className=c||'';if(active)e.setAttribute('aria-current','true');where.appendChild(e);return e
}
function pressMarkup(){
 return '<section class="layer" id="folio" aria-label="The printmaker’s walks">'+
 '<div class="printDesk"><aside><div id="printSeal"></div><div class="kicker">King’s Landing</div><h2>The printmaker’s<br>walks</h2>'+
 '<nav id="spines" aria-label="Five walks"></nav><footer id="folioCount"></footer></aside>'+
 '<div id="pullLeaf"><header><div id="imprint"></div><div id="pressStatus"></div></header>'+
 '<figure id="drawing"><canvas width="1056" height="594"></canvas><figcaption id="folioCaption"></figcaption></figure>'+
 '<div id="folioCopy"><div id="folioHeading"><h3 id="folioName"></h3><div id="folioMeter"></div></div><p id="folioLine"></p></div>'+
 '<div id="leaves"></div><div id="collate"></div></div></div>'+
 '<button class="pressBack" aria-label="Close prints">'+icon('close',20)+'</button></section>'
}
function setPaper(){
 const k=pressView,t=++pressSerial;
 const {from,book,slot,progress:p}=k;
 const b=pressTours[book],home=slot===-1,what=home?null:b.stops[slot],id=what?.[0];
 const picture=!home&&p.prints?.[id],have=editionCount(b,p),unprinted=emptyStop(b,p,slot);
 const next=pressMap.get(b.stops[max(0,unprinted)][0]);
 const first=from==='start',raw=k.raw;
 const drawer=$('#spines'),controls=$('#collate'),leaves=$('#leaves');
 drawer.replaceChildren();controls.replaceChildren();leaves.replaceChildren();
 $('#folio').dataset.print=raw?'proof':picture?'inked':'book';
 $('#printSeal').innerHTML=wingMark(66);
 $('.pressBack').onclick=leavePrints;
 for(let [j,r] of pressTours.entries()){
  let button=leafletButton(drawer,'',()=>engravingSelect(j),'spine',book===j);
  button.title=r.name;button.setAttribute('aria-label',r.name+', '+editionCount(r,p)+' prints of four');
  button.innerHTML='<i>'+plateNumbers[j]+'</i><span>'+r.name+'<small>'+r.kind+'</small></span><em>'+editionCount(r,p)+'<b> / 4</b></em>'
 }
 $('#folioCount').textContent=pressTours.reduce((s,r)=>s+editionCount(r,p),0)+' of 20 prints kept';
 $('#imprint').textContent='Set '+plateNumbers[book]+'   /   '+b.kind;
 $('#pressStatus').textContent=raw?'First proof':picture?'In your book':b.ink+' ink';
 const pic=$('#drawing canvas'),ctx=pic.getContext('2d',{alpha:false});
 ctx.fillStyle='#e8cf9e';ctx.fillRect(0,0,pic.width,pic.height);
 const mountPaper=im=>{if(t===pressSerial&&mode==='folio'){ctx.drawImage(pressCut(im,book,pic.width),0,0);pic.dataset.cut='yes'}};
 pic.dataset.cut='no';
 if(raw)mountPaper(raw);else readPress(picture||pressFronts[book]).then(mountPaper).catch(()=>{if(t===pressSerial)$('#folioLine').textContent='Try another print for this stop.'});
 $('#folioName').textContent=home?b.name:sites[id].name;
 $('#folioMeter').textContent=home?b.length+' m on foot':'Plate '+(slot+1)+' of 4';
 $('#folioLine').textContent=raw?'Keep this view for the set or return to the street for another impression.':k.complete?b.ending:k.fresh?(storageOkay?'Print kept. Next stop is '+sites[next.id].name+'.':'Print kept for this session. Download a copy before you leave.'):home&&have===4?b.ending:home?b.line:what[2];
 $('#folioCaption').textContent=picture||raw?'Your impression':'Frontispiece   ·   '+sites[b.stops[0][0]].name;
 if(!raw){
  for(let [j,[n]] of b.stops.entries()){
   let tile=leafletButton(leaves,'',()=>engravingSelect(book,j),'leafNumber',slot===j);
   tile.dataset.kept=p.prints?.[n]?'true':'false';tile.title=sites[n].name;
   let title=sites[n].name.replace(/^The /,'');
   tile.innerHTML='<span>'+(p.prints?.[n]?'✓':'0'+(j+1))+'</span><em>'+title+'</em>'
  }
 }
 const major=(name,fn)=>leafletButton(controls,name,fn,'pullGold');
 const option=(name,fn)=>leafletButton(controls,name,fn,'pullText');
 if(raw){
  major(picture?'Replace print':'Keep print',pullPrint);
  option('Reframe',leavePrints);
  option('Download PNG',()=>inkDownload(book,id,raw));
  option('End walk',()=>{followPress(null);leavePrints()})
 }else{
  const active=pressMap.get(p.impression);
  let target=home||k.fresh?next:pressMap.get(id);
  const atTarget=!first&&nearImpression(target);
  if(have===4&&(k.complete||home)){
   major('Download set',()=>inkDownload(book,undefined,null,p));
   if(picture)option('Save this print',()=>inkDownload(book,id,null,p));
   if(!first)option('Return to city',leavePrints);else option('Close book',leavePrints)
  }else{
   if(first){
    if(active&&home&&book===active.i)major('Resume walk',()=>pressJourney(active,false));
    else major(home&&!have?'Start walk':home?'Resume at next stop':'Travel here',()=>pressJourney(target,true))
   }else{
    const stranded=player.flight||!!mount||!!dream||!!sailing||!!pocket||!!activeSeat||!!glassWatch;
    if(stranded)major('Travel here',()=>pressJourney(target,true));
    else{
     major(atTarget?'Start here':k.fresh?'Walk to next stop':'Walk from here',()=>pressJourney(target,false));
     if(!atTarget)option(k.fresh?'Travel to next stop':'Travel here',()=>pressJourney(target,true));
    }
   }
   if(picture)option('Save print',()=>readPress(picture).then(im=>inkDownload(book,id,im)));
   if(active&&!first&&!k.fresh)option('End walk',()=>{followPress(null);pressView.from='walk';leavePrints()})
  }
 }
 $('#pullLeaf').scrollTop=0
}
function pressKeys(k){
 if(mode!=='folio')return;
 if(k==='Escape'||k==='KeyI'){leavePrints();return}
 if(k==='Enter'||k==='Space'){$('#collate button')?.click();return}
 if(pressView.raw)return;
 if(k==='ArrowUp'||k==='ArrowDown')engravingSelect((pressView.book+(k==='ArrowUp'?4:1))%5);
 if(k==='ArrowLeft'||k==='ArrowRight')engravingSelect(pressView.book,(pressView.slot+(k==='ArrowLeft'?5:2))%5-1)
}
function proofCue(){
 let path=printActive();
 let ready=nearImpression(path),enabled=!!path&&printUsable();
 let cue=$('#pressTip');
 cue.hidden=!enabled;
 if(!enabled){pressCue='';return}
 if(ready&&targetSite===sites[path.id]){targetSite=activeRoute=lookAhead=null}
 let label=path.id+'-'+ready+'-'+(targetSite===sites[path.id]);
 if(label===pressCue)return;
 pressCue=label;
 cue.dataset.lit=ready?'yes':'no';
 $('#pressLine').textContent=path.row.name+'    /    '+(path.slot+1)+' of 4';
 $('#pressStop').textContent=sites[path.id].name;
 $('#pressAction').textContent=ready?'Make a print':'Open walks';
 $('#pressClue').textContent=ready?path.hint:targetSite===sites[path.id]?'Follow the arrows. Try N for the street map.':'Open the book to mark the next stop.'
}
function activeEdition(o,a,leave){
 if(o!==printMan)return;
 let n=pressTours.reduce((j,w)=>j+editionCount(w,unlocks),0);
 a.unshift([n?'I’ve brought my prints.':'Are those views of the city?',()=>{
  let body=!n?'Five sets I promised, four prints to a sheet. I’ve got plenty of fine plates of the towers. I need someone who knows what’s under them.':n===20?'What am I going to do about my name? That was meant to go along the foot of every sheet. I’ll have to put yours there now.':n===1?'I’ll put it in the window now. Myrna says to hang a bright one where the light catches it.':n+' so far. When you get four to a sheet I can mount them all together.';
  storyPanel('The printmaker',o.name,body,[['See the walks',()=>{resumeGame();openPress()}],leave])
 }])
}
