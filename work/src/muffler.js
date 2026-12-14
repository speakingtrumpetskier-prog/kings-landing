// A signal can be read from either end of the cliff. The visitor chooses the first
// sender. The second answers two breaths later, whether or not the player is there.
let grinder=null,signalStart=-100,seaFather=null;
function glassmakers(){
 fixed(98323,()=>{
  grinder=resident(261.147,yearHeights[72],55.392,-1.779,'Lens grinder','Una Lye',null,
    {woman:true,gown:true,cloth:0x325956,trim:0xd4a05a,hat:0,beard:false,build:.994,size:.963,hair:0x562d20,skin:0xbe7851,age:1});
  seaFather=people.find(o=>o.name==='Ralf of the Steps');
  Object.assign(seaFather.look,{age:4,hair:0xaaa497,beard:true,cloth:0x254558,trim:0xc39756,hat:0,build:1.113,skin:0xbd7e58})
 })
}
function paceAtRail(dt){
 let p=grinder;
 if(!p||p.focus||dd(p.x,p.z,cam.x,cam.z)>99**2)return;
 let k=dolphinClock(),s=k%48;
 let d=smooth(0,6.813,s)*smooth(32.3,24.88,s);
 let x=257.315+6.628*d,z=55.247+.172*d;
 let D=hypot(x-p.x,z-p.z),step=min(1,1.28*dt/max(.002,D));
 let a=D>.18?atan2(x-p.x,z-p.z):d>.96?1.112:2.96;
 let dist=dd(p.x,p.z,player.x,player.z);
 if(dist<1.172&&abs(player.y-p.y)<1.81){a=atan2(player.x-p.x,player.z-p.z);step=0}
 p.a+=angular(a-p.a)*min(1,dt*4.6);
 let m=step*D;p.x+=step*(x-p.x);p.z+=step*(z-p.z);
 p.phase+=5.21*m;p.walk=mix(p.walk,clamp(m/max(.002,dt)),min(1,dt*9))
}
function flukeReport(fromTop){
 unlocks.seaLetters=fromTop?1:2;signalStart=time;
 if(seaFather)for(let l=0;l<3;l++){
  let id=seaFather.id*3+l;rigCache.get(id)?.puppet?.dispose();rigCache.delete(id)
 }
 record('A yellow muffler',fromTop?'Una tied two strips of yellow linen to the rail. Her father cut his muffler lengthwise and answered from the sea stair.':'Ralf tore the yellow muffler down the middle. It took a little while for his daughter to answer. The sight of the two scraps flying from the high timber bridge set him laughing.','The Sea Stair')
}
function saltFamily(o,job,leave,actions){
 let un=o===grinder,old=!!unlocks.seaLetters;
 let tell=()=>{flukeReport(un);storyPanel(job,o.name,un?'Una rips the yellow lining out of her case. She ties half to each rail. Far below, a scrap of yellow leaps up the post at the end of the pier. A second follows. “That was his good muffler.”':'Ralf gives his muffler a snag with a fishhook, puts one end between his teeth and tears it in two. “She did the knitting. Call it her fault.” He runs both strips up the post. High above the water two yellow scraps flutter in reply.',[['Watch the signal',resumeGame]])};
 if(unlocks.whiteFluke&&!old)actions.unshift([un?'I saw the calf jump after her.':'Two today. She had a calf with her.',tell]);
 if(un){
  actions.push(['How do you speak to him from up here?',()=>{
   storyPanel(job,o.name,'“My father taught me every ship’s flag in the bay. When I was little, he’d tie his yellow muffler to an oar if he saw the white fluke. I could get up here from the kitchen in forty breaths.” She looks down. “Fifty now.”',
   [['Point out his boat',()=>markFromStory('The Postern')],['Ask about the glass',()=>converse(o)],leave])
  }]);
  actions.push(['May I use the glass?',()=>{endDialogueView();passageBook(treasures.find(t=>t.extra==='watchSea'))}]);
  return old?(unlocks.seaLetters===1?'He’ll have to come up for a new one. I shall make it twice as long.':'The moment I saw him put the second one up I knew he’d seen her too. He’s impossible to surprise.'):'Brass draws first, then the red leather. Mind your lashes. Look for the white edge of her tail. There’s a piece missing on the right, like a bite out of a pie.'
 }
 actions.push(['Take me out to the white fluke.',()=>{endDialogueView();bookOuting(true)}]);
 actions.push(['Who keeps watch up there?',()=>storyPanel(job,o.name,'“Una. My eldest. When they set her to grinding glass she did the whole kitchen before they found out. Even the scullions had reading spectacles. Look for the long wooden bridge over your head.”',
    [['Mark Una’s bridge',()=>markFromStory('The Swallow’s Beak')],leave])]);
 return old?(unlocks.seaLetters===1?'I never took the muffler off at sea. Your neck goes first in an east wind. She knows that. She’ll be halfway through the new one.':'Did you see how quick she was at the rail? I’d only just got the second knot tight.'):unlocks.whiteFluke?'You look half drowned and it’s calm as a saucer. What did you see out there?':o.lines
}
function messagePole(y){
 lathe(295.691,y,83.175,[[0,.165],[.16,.131],[.343,.088],[3.616,.068],[3.675,.121],[3.722,.118],[3.9,.043]],9,0x754225,OAK);
 roundSolid(295.691,y,83.175,.134,3.816);
 for(let h of [.414,3.328,3.674])drum(295.691,y+h,83.175,.122,.067,10,brass,GILT);
 ball(295.691,y+3.925,83.175,.086,.122,.085,ivory,9,6,GILT);
 rod([295.691,y+3.554,83.175],[295.691,y+.46,83.354],.017,0xa57642,6);
}
function doublePennants(){
 let start=time-signalStart;
 if(!unlocks.seaLetters||cam.x<112||cam.z>254||cam.z< -132)return;
 for(let high of [true,false])for(let k of [0,1]){
  let age=start-((unlocks.seaLetters===1)===high?0:3.09)-1.063*k;
  if(age<=0)continue;
  let m=smooth(0,1.24,age),a=age*.58;
  let z=high?54.26+(k?2.09:-2.09):83.226;
  let x=high?268.923:295.691,y=high?yearHeights[72]+1.146:4.919-1.182*k;
  
  let C=k?0xffd426:0xffb419;
  let q=(u,d)=>{
   let h=sin(u*9.25-time*4.982+2*k+(high?0:1.042));
   let v=cos(u*16.3-time*7.94+2*k);
   let fray=u>.96?.031*sin(66*d):0;
   let X=u*m*(2.789-.468*k)+fray;
   let Y=-.411*d+u*((high?.741:-.113)+.314*h+.103*v)-u*(1-m)*1.321;
   let Z=u*(.281*h+.133*v+.311*sin(.919*time+k)+.149*d+(high?(k?-1.019:1.019):0));
   return [x+X,y+Y,z+Z]
  };
  for(let i=0;i<23;i++)for(let j=0;j<4;j++){
   let u=i/23,v=(i+1)/23,r=j/4,s=(j+1)/4;
   quad(q(u,s),q(v,s),q(v,r),q(u,r),i===20||i===2?0xe17b16:j===3?0xffc513:C,62,.084,.109)
  }
  for(let j=0;j<13;j++){
   let r=q(1,(j+.16)/13);
   rod(r,plus(r,[.101+.062*hash(j,k),-.034+.048*sin(8.1*j+time),.012]),.011,C,4,.006)
  }
 }
}
