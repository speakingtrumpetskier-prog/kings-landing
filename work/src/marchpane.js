// A mechanical centrepiece in marchpane. Made of almonds, glacé cherries,
// orange peel and thin sheets of coloured sugar stretched over a jointed frame.
const GLAZE=31,sweetRed=0xa32c15,almondMeal=0xffde91,peel=0xf18f1b,toffee=0x913015,sugarLeaf=0x356744;
const sugarPlinth=[223.20,53.319,130],plinthFront=[223.2,52.09,126.31];
let pastry=null,ovenHours=0;
function glassFruit(x,y,z,r=.093,c=0xa3191a){
 ball(x,y,z,r,r*.97,r,c,9,6,GLAZE);
 rod([x+.01,y+r*.812,z],[x+.031,y+r*1.366,z-.027],.01,0x493926,5,.006)
}
function spunLeaf(x,y,z,r,c,s=0){
 at(x,y,z,s,()=>{
  patchGrid(5,7,(u,t)=>{
   let w=sin(t*PI)*(.58+.42*t),l=(u-.5)*2,a=.29*(1-l*l);
   return [[l*w*.27,t*.356+w*(.33+a),t*.969],tint(c,.922+.161*sin(11*u)),GLAZE]
  });
  sweepLine([[.0,0,0,.463],[0,.677,.398,1],[0,.684,.699,.711],[0,.359,.933,.031]],11,5,.019,.018,almondMeal)
 },r)
}
function cakeLog(){
 // An iced barque with a candied orange half at each end.
 let t=0;
 for(let h of [.175,.11,.057]){
  let c=[0x955428,0xf5d396,0x7c2413][t];
  box(0,[0,.176,.287][t],0,3.886-t*.081,h,1.284-t*.038,c,t===1?0:GLAZE);t++
 }
 for(let s of [-1,1]){
  for(let j=0;j<36;j++){
   let x=j*.103-1.807;
   ball(x,.244,s*.581,.087,.114,.084,0xffde9b,7,4);
   if(j%2===1)ball(x,.138,s*.636,.063,.06,.061,0xad2117,7,4,GLAZE)
  }
  for(let i=0;i<2;i++){
   for(let k=0;k<7;k++){
    let x=1.263*s+.398*sin(k*.97),z=.243*(i?1:-1)+.134*cos(k*5);
    glassFruit(x,.381,z,.074,k%3?0xbd3125:0xf7b01e);
    spunLeaf(x,.323,z,.296,sugarLeaf,k*2.39)
   }
  }
  for(let x of [-1.727,1.727]){
   torus(x,.322,s*.516,.239,.032,0xeb791a,17,GLAZE,0,PI);
   for(let j=0;j<7;j++){
    function p(t){return [x+.21*cos(t),.322+.21*sin(t),s*.519]}
    tri([x,.322,s*.514],p(j*PI/7),p((j+1)*PI/7),j%2?0xffcc51:0xee9e25,GLAZE)
   }
  }
 }
 for(let s of [-1,1])for(let j=0;j<5;j++){
  let x=s*(.695+j*.224);
  ball(x,.363,-.017,.128,.091,.521,0xf1c877,8,6)
 }
}
function royalDraglet(){
 sweepLine([[-.31,.526,-.29,.192],[-.292,.651,-.176,.767],[-.111,.741,-.081,1.044],[.072,.926,-.037,.901],[.067,1.113,.073,.601],[.031,1.246,.141,.823]],28,23,.432,.366,(u,t)=>blend(sweetRed,toffee,u*.622),GLAZE,[0,0,1]);
 // The tapered tail winds behind the hind leg, then curls back round the foot.
 let path=[[-.209,.691,-.18,1.069],[-.771,.586,-.321,.754],[-1.18,.449,-.348,.564],[-1.67,.472,-.119,.382],[-1.584,.456,.289,.291],[-1.14,.508,.359,.229],[-1.032,.736,.263,.211],[-1.046,.84,.227,.006]];
 sweepLine(path,46,16,.294,.262,sweetRed,GLAZE,up);
 let tail=path.map((p,i)=>[i/(path.length-1),...p]);
 for(let i=0;i<16;i++){
  let t=i/17,p=shapeAt(tail,t),size=.117*(1-.62*t);
  ball(p[0],p[1]+.254*p[3],p[2],size,size*1.134,size*.721,i%3?0xe45a16:0xffb51a,8,5,GLAZE)
 }
 for(let i=0;i<11;i++){
  let t=i/10,x=-.121+.228*t,z=.178+.136*sin(PI*t),width=.315-.171*t;
  sweepLine([[x-width,.506+t*.724,z-.11,.043],[x,.448+t*.756,z+.107,1],[x+width,.506+t*.724,z-.11,.034]],10,7,.067,.056,i%3?0xe29c35:0xffcd73,GLAZE,[0,0,1]);
  frustum(x,.791+t*.343,-.398+.29*t,.124,.191+.067*sin(i),0,6,0xf5a814,GLAZE)
 }
 eachSide(s=>{
  let X=s*.331;
  // Hips, long bent feet and splayed toes.
  ball(X,.63,-.092,.273,.291,.331,sweetRed,16,9,GLAZE);
  sweepLine([[X,.713,-.049,.88],[s*.544,.522,.141,.937],[s*.586,.472,.31,.71],[s*.651,.442,.361,.105]],17,10,.158,.132,0xcf3517,GLAZE);
  for(let k=-1;k<=1;k++){
   let x=s*(.621+.044*k);
   sweepLine([[x,.492,.271,.521],[x+s*.041*k,.437,.381,1.011],[x+s*.049*k,.405,.531,.757],[x+s*.054*k,.389,.606,.057]],14,7,.047,.05,almondMeal,GLAZE)
  }
  for(let i=0;i<7;i++)for(let j=0;j<3;j++){
   let y=.558+i*.083,x=X*(1.61-.077*i)+.043*s*cos(i),z=-.177+j*.124+.035*sin(i*2.2);
   ball(x,y,z,.063,.092,.066,(i+j)%4===0?peel:0xcd3920,7,5,GLAZE)
  }
  // Pastry claws hold one of the blood oranges from the pantry.
  sweepLine([[s*.244,.983,.121,.957],[s*.422,.891,.314,.797],[s*.417,.739,.454,.774],[s*.189,.689,.564,.694],[s*.125,.624,.598,.051]],17,12,.11,.097,sweetRed,GLAZE);
  for(let i=0;i<3;i++)sweepLine([[s*.212,.687+.023*i,.493],[s*.153,.657+.041*i,.607],[s*.088,.636+.035*i,.68,.05]],9,6,.026,.024,almondMeal,GLAZE)
 });
 glassFruit(0,.662,.509,.176,0xfc8216);
 for(let j=0;j<5;j++)spunLeaf(.016,.829,.491,.169,sugarLeaf,j*TAU/5);
}
function icedNeck(){
 let collar=[[0,-.142,-.061,.732],[0,-.04,.018,1],[.014,.186,.083,.941],[.0,.381,.086,.768],[-.061,.532,.083,.753],[-.096,.614,.131,.954]];
 sweepLine(collar,27,19,.232,.207,0xb93316,GLAZE);
 for(let s of [-1,1])for(let k=0;k<9;k++){
  let h=.071*k,y=h-.013;
  ball(-.101*h+s*(.146-.038*h),y,.041+.178*h,.099,.074,.129,k%2?0xdb4618:0xb72b13,9,6,GLAZE);
  let a=sin(h*3.81)*.076;
  ball(-.124*h+s*.051,h,.226+a,.108,.066,.056,k%2?0xffd47a:0xc77b27,9,5,GLAZE);
  if(k%2===0)spunLeaf(-.134*h+.144*s,h,-.064,.22+.21*h,0xf6af1f,PI-.452*s)
 }
}
function icedHead(){
 // Ridged brow, long flat muzzle, pistachio horns, cloves under the glaze.
 let keys=[[0,-.343,0,.024],[.206,-.193,.036,.264],[.437,-.033,.073,.314],[.562,.121,.044,.297],[.668,.224,.026,.198],[.856,.466,-.016,.189],[.944,.548,-.007,.178],[1,.612,-.016,.024]];
 patchGrid(36,31,(u,t)=>{
  let a=u*TAU,[z,h,b]=shapeAt(keys,t),p=.011*sin(a*6+t*2);
  return [[sin(a)*b,h+cos(a)*b*(.76-.142*t)+p,z],tint(t>.812?0xcd3a1e:0xbd3417,1+.12*sin(8*a)),GLAZE]
 },true,true);
 eachSide(s=>{
  // Brow flares imitate the long fossil downstairs.
  for(let j=0;j<7;j++){
   let a=j*.072;
   ball(s*(.172+a*.263),.014+.048*j-.002*j*j,.114-.074*j,.091,.127,.102,j%2?sweetRed:0xdc4019,9,6,GLAZE)
  }
  sweepLine([[.091*s,.213,.191,.19],[.227*s,.207,.182,1.1],[.313*s,.245,.056,1.08],[.426*s,.349,-.118,.571],[.469*s,.397,-.213,.062]],23,11,.089,.067,peel,GLAZE);
  ball(.201*s,.086,.181,.106,.106,.117,0xf6be24,16,9,GLAZE);
  ball(.224*s,.096,.257,.054,.083,.034,0x25190c,12,7,GILT);
  ball(.232*s,.116,.291,.017,.022,.009,ivory,7,4);
  for(let j=0;j<2;j++){
   let p=[[.18*s,.145-.116*j,-.069,1.13],[.277*s,.318-.179*j,-.221,.934],[s*(.334+j*.093),.414-j*.226,-.432,.724],[s*(.333+j*.111),.512-.256*j,-.641,.326],[s*(.282+j*.201),.601-.308*j,-.714,.049]];
   sweepLine(p,22,12,.106-.022*j,.101-.018*j,(u,t)=>tint(0xffcf7b,.917+.107*cos(21*t+.47*sin(TAU*u))),GLAZE,[1,0,0]);
   for(let k=0;k<4;k++)spunLeaf(.28*s,.116*k-.041,-.039-.046*k,.181,0x922315,PI-s*.829)
  }
  for(let j=0;j<9;j++){
   let z=j*.049+.102,x=s*(.173-.006*j),h=-.107-.015*sin(j*.13);
   frustum(x,h-(j===6?.142:.084),z,.001,j===6?.171:.109,.035,7,almondMeal,GLAZE)
  }
  ball(.096*s,.038,.51,.059,.047,.071,0x48180e,10,6);
  ball(.161*s,-.031,.398,.031,.021,.029,peel,7,5,GLAZE)
 });
 for(let j=0;j<5;j++)spunLeaf(0,.183+j*.027,.191-j*.094,.174+j*.047,0xf1a21a,PI)
}
function icedJaw(){
 sweepLine([[0,-.071,-.037,.434],[0,-.157,.144,1.199],[0,-.177,.319,.924],[0,-.157,.523,.793],[0,-.129,.562,.182]],16,12,.171,.066,sweetRed,GLAZE,up);
 sweepLine([[0,-.088,.034,.379],[0,-.13,.141,1.047],[0,-.136,.407,.588],[0,-.123,.554,.15]],16,9,.119,.036,0xaa2821,GLAZE,up);
 for(let s of [-1,1])for(let j=0;j<6;j++)frustum(s*(.155-.0081*j),-.143,.13+j*.067,.024,.061,.002,7,almondMeal,GLAZE)
}

function pastryWing(s,t,wave){
 // Each span has a separate spar, membrane and scalloped trailing edge.
 // The controller drives the spar angles and each tip travels along its arc.
 let joint=[s*.997,1.039,.032];
 let vals=[[.26,.17,-.36],[.622,-.064,-.536],[1.044,-.103,-.698],[1.54,-.094,-.81],[2.093,-.137,-.836],[2.661,.02,-.746],[3.066,.377,-.421],[3.243,.824,-.369]];
 let pts=vals.map(([x,y,z],i)=>{
  let f=i/7,h=smooth(.06,.713,f);
  let open=[s*x,y+wave*.22*f,z+.214*wave*f],closed=[s*(.349+.921*f),.093+.941*f+.403*sin(f*PI*2),-.326-.776*f];
  return plus(closed,times(sub(open,closed),t))
 });
 joint=[s*(.662+.487*t),.827+t*.479+.136*wave,.057-.113*t];
 let arm=[s*.197,.063,-.151];
 sweepLine([[...arm,1],[.591*s,.5,.1,.687],[...joint,.683]],13,10,.103,.081,sweetRed,GLAZE,up);
 ball(...joint,.129,.127,.143,0xf8bc35,11,8,GILT);
 sweepLine([[...joint,1.03],[joint[0]*1.086,joint[1]+.207,.071,.642],[joint[0]*1.166,joint[1]+.351,.066,.084]],12,8,.067,.077,almondMeal,GLAZE);
 for(let j=0;j<7;j++){
  let A=pts[j],B=pts[j+1];
  let sample=(u,v,off=0)=>{
   let P=plus(A,times(sub(B,A),u)),p=plus(joint,times(sub(P,joint),v));
   let belly=sin(PI*u);
   p[1]+=.135*belly*v*v+.097*sin(PI*v);
   p[2]+=.059*sin(PI*v)*belly+.042*sin(17*u)*sin(PI*v)+off;
   return p
  };
  patchGrid(8,9,(u,v)=>[sample(u,v),blend(j%2?0xd34912:0xad2213,0xffb928,.077+.626*v+.191*sin(PI*u)),GLAZE,u,v,.774+.187*sin(u*PI)],false,s<0);
  let rodpath=[[...joint,1.38],[...sample(0,.391,.01),1],[...sample(0,.78,.007),.739],[...A,.456]];
  sweepLine(rodpath,11,7,.041,.034,peel,GLAZE,up);
  if(j===6)sweepLine([[...joint,1.37],[...sample(1,.378),.911],[...B,.345]],17,8,.061,.072,sweetRed,GLAZE,[0,0,1]);
  sweepLine([[...A,.673],[...sample(.27,1),.91],[...sample(.5,1),.932],[...sample(.739,1),.991],[...B,.607]],9,5,.018,.022,0xffd34a,GILT);
  for(let k=1;k<5;k++)ball(...sample(.207*k,.876,.016),.029,.028,.018,0xffecaa,5,4,GLAZE);
  if(j>1)spunLeaf(...A,.136,0xf4af28,s*1.21)
 }
}
function candiedFan(x,y,z,s,t){
 at(x,y,z,0,()=>{
  for(let i=0;i<9;i++){
   let a=i*TAU/9,r=.227+.11*(i%2),k=t*(.853+.086*sin(a));
   patchGrid(5,10,(u,v)=>{
    let d=r*v,angle=a+(u-.5)*sin(PI*v*.844)*1.237;
    let w=.174+d*(.28+.74*k)*3;
    return [[w*d*sin(angle),d*(1.28-k*.923)+sin(v*PI)*.075,w*d*cos(angle)],blend(i%2?0xd53e21:0xefa821,0xffce5a,v),GLAZE]
   })
  }
  glassFruit(0,.127,0,.127,0xde2911)
 },s)
}
function pastryKey(){
 rod([0,0,0],[0,0,.412],.06,0xb78339,7,.046,GILT);
 for(let j of [-1,1]){
  torus(.127*j,0,.412,.126,.033,0xffba43,16,GILT);
  ball(.261*j,0,.412,.048,.071,.052,0xbd2921,8,5,GLAZE)
 }
}
function showConfection(){
 let d2=dd(cam.x,cam.z,223.2,130)+(cam.y-54)**2;
 if(d2>41**2)return;
 let t=pastry?ovenHours-pastry.since:-1;
 let open=smooth(.46,3.09,t)*smooth(13.857,11.69,t);
 let call=smooth(3.57,4.32,t)*smooth(6.32,5.671,t),reply=smooth(6.913,7.386,t)*smooth(10.1,9.342,t);
 let flare=call+reply,beat=sin(t*6.41)*open,glance=smooth(2.13,4.37,t)*smooth(8.99,7.51,t);
 let root=pose(null,...sugarPlinth,PI);
 let neck=pose(root,.04,1.109,.031,open*.277*sin(1.67*t),.414-.535*open-.213*flare);
 let head=pose(neck,-.086,.621,.098,-.532+.662*open+.347*glance,.127+.082*beat-.226*flare,.138*sin(t*4.27)*open);
 const part=(k,fn,M)=>instance(animal('bake'+k,fn),M);
 part('marzipan',cakeLog,root);
 part('pastry',royalDraglet,root);
 part('collar',icedNeck,neck);
 part('face',icedHead,head);
 part('jaw',icedJaw,pose(head,0,.002,-.066,0,.117+.49*flare+.05*abs(beat)));
 part('wind',pastryKey,pose(root,0,.163,.65,0,0,smooth(0,2.123,t)*TAU*3.75+.045*open*sin(t*19)));
 if(d2<29**2)eachSide(s=>{
  if(open<=.001)part('wing'+s,()=>pastryWing(s,0,0),pose(root,0,1,-.066));
  else at(...sugarPlinth,PI,()=>at(0,1,-.066,0,()=>pastryWing(s,open,beat)));
  if(open>.001)at(...sugarPlinth,PI,()=>candiedFan(s*1.186,.381,.16,1.324,smooth(1.66,3.41,t)))
 });
 if(flare>.004){
  let mouth=pose(head,0,-.183,.39).slice(9);
  travellersLights.push({p:plus(mouth,[0,.158,-.251]),r:3.847,rgb:[2.013*flare,1.23*flare,.319*flare],pulse:true});
  // The confection blows gold leaf and petals. Individual ballistic paths
  // arc down over the table and flutter as their speed falls.
  for(let j=0;j<153;j++){
   let u=fract(t*(.717+.291*hash(j,318))+hash(j,4471));
   let g=smooth(0,.18,u)*smooth(1,.691,u),a=j*7.09;
   let p=pose(head,.568*u*sin(a)-.551*u*reply,-.18+u*(.616+hash(j,715)*1.046)-2.207*u*u,.321+u*(1.131+hash(j,935)*1.346));
   let [x,y,z]=p.slice(9),s=.044*g*flare,k=t*(7.183+3.81*hash(j,379))+a;
   if(j%5===0)ball(x,y,z,s,s,s,j%2?peel:almondMeal,5,3,FIRE);
   else{
    let A=[s*cos(k),s*sin(k),.284*s],B=[.385*s*sin(k),s*cos(k*.831),s*sin(k*.918)];
    let C=[x,y,z];
    quad(plus(C,A),plus(C,B),sub(C,A),sub(C,B),j%3?0xffc441:0xf34521,j%3?GILT:GLAZE)
   }
  }
 }
 // Hour fan over the serving stair. The cook winds the great wheel below.
 let W=pose(null,214.853,56.11,137.313,PI,0,-ovenHours*.044-smooth(0,13,t)*TAU*2);
 part('dial',()=>{
  rod([0,0,.08],[0,1.47,.07],.058,0xe6ad64,7,.021,GILT);
  ball(0,1.43,.071,.113,.122,.074,shellGold,8,4,GILT);
  rod([0,0,.08],[.783,-.394,.08],.048,0xc69d4d,7,.024,GILT);
  ball(.763,-.393,.08,.096,.102,.063,0xc6863e,9,6,GILT)
 },W)
}

function openSugar(){
 let cooked=unlocks.sweet>=3;
 let again=cooked?'There are shreds of gold leaf stuck in the icing and a trickle of lemon syrup where the hot air came out. There may be enough for one more breath.':unlocks.sweet===2?'Kendall has a twist of yellow sugar ready. He pours it into the little hollow in the wax. The shape fits the empty socket at the corner of the creature’s mouth.':'There are two rows of sugar teeth. The longest tooth on the left is missing. Its little brass socket leads down into the flanks of the cake.';
 let actions=[];
 if(unlocks.sweet>=2)actions.push([cooked?'Turn the key again':'Fit the tooth and turn the key',()=>{resumeGame();turnCake()}]);
 else{
  if(!unlocks.sweet)unlocks.sweet=1;
  actions.push(['Find the skull below the ovens',()=>{
   record('A missing tooth','Kendall needs a mould of the long tooth in the gaol. The serving stair is behind the long tables, below the brass dial. Bring the impression back to the kitchen.','The Royal Kitchens');
   markFromStory('The Long Skull')
  }])
 }
 actions.push(['Leave the cake alone',resumeGame]);storyPanel('The last course','A dragon in marchpane',again,actions)
}
function kitchenTalk(o,actions,leave){
 if(o.id===36||o.id===37||o.id===38){
  let baker=o.id===38;
  if(unlocks.sweet>=3)actions.unshift(['Is that what you expected?',()=>{
   storyPanel(o.role,o.name,baker?'I got the hinge from a man who makes spectacles. The gold leaf cost more than he did. I’ll be picking it out of the flour for weeks.':o.id===37?'I shall have to lead with it. They’ll be too full by the end, and we’ve more than a stone of almonds in there.':'I asked for a small one. He wanted to bring the rest of the creature upstairs too.',[leave])
  }]);
  else actions.unshift([baker?'What happened to your cake?':'Who made the dragon?',()=>{
   if(!unlocks.sweet)unlocks.sweet=1;
   const story=baker?'It was blowing gold halfway across the room when I gave it too much wind. One of the long teeth hit the door. We’ve got the original downstairs, if you could press a little wax around the tip for me.\n\nTake the steps by the fire, under the clock. Follow the smell of cheese.':o.id===36?'Kendall. That’s a silver key at the front. It needs a new tooth, though. You’ll find the pattern at the far end of the gaol, past the low shelves where I keep my cheese.':'The baker. He used a sketch my boy drew in the cells. Mind the long tooth at the front. It came off the last time we turned the key.';
   let ready=unlocks.sweet===2;
   storyPanel(o.role,o.name,ready?'You brought the impression! See how the hook bends? That’s how we get the leaf to go up. Take it to the pastry table by the fires.':story,[[ready?'Mark the pastry table':'Mark the skull',()=>markFromStory(ready?'The Last Course':'The Long Skull')],leave])
  }])
 }
 if(o.name==='Gyles'&&o.role==='Gaoler'&&unlocks.sweet===3)actions.unshift(['Give Gyles the piece with the long tooth',()=>{
  unlocks.sweet=4;
  let end='Gyles breaks the piece into six equal squares. He pushes five of them under the doors on little slips of paper. He saves the tooth.\n\n“Last time they went to bed tasting oranges was the day the ship ran aground under that window. I know because I was in the end cell.”';
  record('A piece for Gyles',end,'The Black Cells');
  storyPanel('The last course',o.name,end,[['How long ago was that?',()=>{
   storyPanel(o.role,o.name,'See those little green trees above the postern? I planted the pips when I came out. They’re as tall as I am now.',[['Mark the postern',()=>markFromStory('The Postern')],leave])
  }],leave])
 }]);
 if(o.name==='Gyles'&&o.role==='Gaoler'&&(unlocks.sweet||0)<3)actions.unshift(['Have the cooks been down here?',()=>{
  storyPanel(o.role,o.name,'Wat sends a boy most days. Last week he came for the length of a tooth. Before that it was a whole wing. I sent him to the Dragonpit for that.',[['Mark the skull',()=>markFromStory('The Long Skull')],leave])
 }])
}
function copyFang(){
 unlocks.sweet=max(unlocks.sweet||0,2);
 record('A thumb of beeswax','The tip of the long left tooth is hollow. A little hook turns in towards the tongue. I have an impression for the pastry table.','The Long Skull');
 storyPanel('The last course','A thumb of beeswax','The beeswax comes away warm. The gaoler wraps it in a clean scrap of linen.\n\n“Through the open grille, up the stair and over to the fires. If they’re cutting it tonight, bring me a piece.”',[
  ['Return to the pastry table',()=>markFromStory('The Last Course')],['Keep the impression',resumeGame]
 ])
}
function turnCake(){
 if(pastry)return;
 unlocks.sweet=max(unlocks.sweet||0,3);
 record('Gold on the table','A little wind lifted a pair of wings in spun sugar and scattered shreds of gold leaf over the cooks. Wat slipped me the piece with the long tooth for Gyles in the gaol.','The Last Course');
 pastry={since:ovenHours,next:0,sound:0,click:0};
 posAt(...plinthFront,PI,.231,false,true);
 if(ac)burst(ac.currentTime,431,.712,.212);
 if(targetSite?.name==='The Last Course')targetSite=null
}
function supperSeconds(dt){
 ovenHours+=dt;
 if(!pastry)return;
 let t=ovenHours-pastry.since;
 if(t>14.197){
  pastry=null;
  if(unlocks.sweet===3&&dd(player.x,player.z,223,130)<16**2&&abs(player.y-52)<5)notify('A slice for Gyles','Wat saves a piece for the gaoler in the Black Cells.');
  return
 }
 if(!ac||dd(player.x,player.z,223,130)>16**2||abs(player.y-52)>5)return;
 let now=ac.currentTime;
 if(t<3.08&&t>=pastry.click){
  burst(now,741,.087,.073,1.36);
  tone(261.61+3.11*t,now,.16,.012,'triangle',162);
  pastry.click=t+.057+.021*t
 }
 let notes=[[1.84,98],[2.168,146.83],[2.57,196],[3.256,233.082],[3.62,293.66],[3.928,392],[4.263,466.164],[6.673,195.997],[7.119,246.94],[7.46,293.66],[7.773,369.994],[8.127,493.883],[9.622,329.628],[10.191,293.664],[11.026,195.998],[11.89,146.832]];
 if(pastry.sound<notes.length&&t>=notes[pastry.sound][0]){
  let hz=notes[pastry.sound++][1];
  tone(hz,now,1.358,.043,'triangle',hz*.997,.053);
  tone(hz*.501,now,1.64,.027,'sine',hz*.5,.114)
 }
 if(t>pastry.next&&(t>4.022&&t<5.933||t>7.248&&t<9.814)){
  burst(now,823+396*sin(t*2.631),.373,.133,1.391);
  burst(now,3194,.233,.067,1.073);
  pastry.next=t+.11
 }
}
function confectionPoint(){
 let p=site('The Last Course',plinthFront[0],plinthFront[2],180,'A sugar dragon on a silver key. Look for the broad table facing the ovens.','keep',52.09,14);
 return p
}
