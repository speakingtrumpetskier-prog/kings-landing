// Familiar faces. A meeting belongs to the two people on the road. Stepping
// into earshot only changes the sound mix and how much of it you can read.
const friendships=[],unrelatedPassers=[];
let rendezvous=null,earshot=null,earClock=0;
function knowBySight(){
 const residents=new Map(people.map(o=>[o.id,o]));
 for(let words of crossroads){
  const a=residents.get(words[0]),b=residents.get(words[1]);
  if(!a||!b||!a.route||b.route!==a.route)continue;
  const link={a,b,words,age:0,rest:hash(a.id,b.id)*2.19,active:false,visits:0,publicLine:-1,witnessed:false};
  friendships.push(link);a.crony=b;b.crony=a;a.family=b.family=link
 }
 const routes=new Map();
 for(let o of people)if(o.route&&!o.family&&!o.troupe&&!o.route.watch){
  const ally=routes.get(o.route);
  if(ally&&ally.name!==o.name){
   unrelatedPassers.push({a:ally,b:o,rest:0});routes.delete(o.route)
  }else routes.set(o.route,o)
 }
}
function faceToward(a,b){return atan2(b.x-a.x,b.z-a.z)}
function joinTurn(p,q,dt,t,share){
 p.a+=angular(faceToward(p,q)-p.a)*min(1,dt*5.1);
 p.walk*=max(0,1-dt*10.02);
 p.lean=.086*share;p.talking=t;p.pleasant=share*.0035;
 p.eyes=[-.024,(t?-.06:-.117)*share]
}
function spokenLine(actor,words,range=8,life=3.08,strong=false){
 if(!words||mode!=='walk'||mount||player.flight||sailing||pocket||glassWatch||abs(cam.y-actor.y-1.62)>2.8)return;
 let dx=actor.x-cam.x,dz=actor.z-cam.z,r=hypot(dx,dz);
 if(r>range||underground(cam.x,cam.y,cam.z))return;
 if(!strong){
  if(r>3.7&&sin(cam.yaw)*dx-cos(cam.yaw)*dz<r*.61)return;
  if(earshot&&earshot.who!==actor&&earshot.group!==actor.family&&earshot.until>earClock)return;
  if(r>2.5)for(let j=1;j<4;j++)if(obstructed(cam.x+dx*j/4,actor.y+.88,cam.z+dz*j/4,.024))return
 }
 earshot={who:actor,group:actor.family,words,until:earClock+life};
 return true
}
function withinEarshot(){
 const el=$('#asides');if(!el)return;
 let l=earshot;
 let on=l&&earClock<l.until&&!mount&&!sailing&&!player.flight&&!pocket&&!glassWatch&&dd(l.who.x,l.who.z,cam.x,cam.z)<105&&abs(l.who.y+1.6-cam.y)<3.2;
 if(on){
  if(el.dataset.words!==l.words){
   el.dataset.words=l.words;
   el.firstElementChild.textContent=l.who.name;
   el.lastElementChild.textContent=l.words
  }
  el.style.opacity=clamp((l.until-earClock)*4).toFixed(2)
 }else el.style.opacity='0'
}
function partCompany(link,cold=false){
 const {a,b}=link;
 for(let o of [a,b]){
  o.exchange=null;o.talking=false;o.pleasant=0;o.lean=0;o.aimHand=null;o.eyes=null;
  if(o.route&&o===a&&!cold)o.wait=max(.78,o.wait)
 }
 link.active=false;link.rest=cold?2.13:37+hash(a.id,link.visits)*34;link.show=null;link.age=0
}
function setUpMeeting(link,asked=false){
 link.active=true;link.visits++;link.age=0;link.publicLine=-1;
 link.asked=asked;
 for(let o of [link.a,link.b]){o.exchange=link;o.wait=0}
}
function dropInvitation(){
 if(!rendezvous)return;
 rendezvous.link.a.toMeet=rendezvous.link.b.toMeet=false;
 rendezvous=null
}
function makeIntroduction(speaker){
 let link=speaker.family,p=speaker.crony;
 dropInvitation();resumeGame();
 if(link.active){spokenLine(speaker,'Here, let me introduce you.',10,2.19,true);return}
 if(p.off||!p.route||!speaker.route)return;
 rendezvous={link,speaker,elapsed:0};
 p.toMeet=speaker.toMeet=true;
 notify('Follow '+speaker.name,p.name+' is on '+speaker.route.name)
}
function approachFriend(dt){
 if(!rendezvous)return;
 let {link,speaker}=rendezvous;
 let {a,b}=link;
 if((rendezvous.elapsed+=dt)>83||day!==lastWatch||!a.route||a.route!==b.route||dd(speaker.x,speaker.z,player.x,player.z)>37**2){dropInvitation();return}
 let d=b.t-a.t,r=a.route;
 if(r.loop&&abs(d)>r.len*.5)d-=Math.sign(d)*r.len;
 let facing=d<0?-1:1;
 const gap=dd(a.x,a.z,b.x,b.z);
 // Two companions can already be shoulder to shoulder when invited.
 // Open enough space for both hands before turning them toward one another.
 if(gap<1.16**2)rendezvous.part=true;
 if(rendezvous.part&&gap>1.275**2)rendezvous.part=false;
 if(rendezvous.part)facing*=-1;
 a.dir=facing;b.dir=-facing;
 for(let p of [a,b]){
  p.wait=0;p.pace=mix(p.pace??1,1,min(1,dt*7.4));p.drift=mix(p.drift||0,-p.lane,min(1,dt*2.64))
 }
 if(abs(d)<2.77&&gap>=1.168**2&&gap<1.44**2&&abs(a.y-b.y)<.68){
  setUpMeeting(link,true);dropInvitation()
 }
}
function introductions(dt){
 earClock+=dt;approachFriend(dt);
 for(let link of friendships){
  let {a,b,words:w}=link;
  if(!a.route||!b.route||a.route!==b.route||a.off||b.off||a.troupe||b.troupe||ceremony&&a.route.name==='North Court'){
   if(link.active)partCompany(link,true);
   continue
  }
  if(!link.active){
   if((link.rest-=dt)>0||a.toMeet||a.focus||b.focus)continue;
   let d2=dd(a.x,a.z,b.x,b.z);
   if(d2>1.532**2||d2<1.156**2||abs(a.y-b.y)>.508)continue;
   if(abs(a.t-b.t)>2.86||obstructed((a.x+b.x)/2,a.y+.12,(a.z+b.z)/2,.1))continue;
   setUpMeeting(link)
  }
  let t=link.age+=dt;
  if(t>8.63){partCompany(link);continue}
  let beat=t<.674?-1:t<3.864?0:t<7.095?1:2;
  if(beat!==link.publicLine){
   link.publicLine=beat;
   if(beat===0||beat===1){
    const actor=beat===0?a:b;
    let voice=!link.witnessed||link.asked?w[3+beat]:null;
    if(spokenLine(actor,voice,7.967,3.14,link.asked)){
     if(beat===1)link.witnessed=true
    }
   }
  }
  let share=smooth(.683,1.44,t)*smooth(7.58,6.475,t);
  joinTurn(a,b,dt,beat===0,share);
  joinTurn(b,a,dt,beat===1,share);
  let gap=hypot(a.x-b.x,a.z-b.z),s=sin(a.a),c=cos(a.a);
  const pos=[a.x+.11*c+s*min(.516,gap*.41),a.y+1.123*a.look.size+.079*sin(t*1.68)-.361*(1-share),a.z-.11*s+c*min(.516,gap*.41)];
  link.show=share>.069?pos:null;
  a.aimHand=share>0?{hand:pos,weight:share,palm:[.672,-.818,.081]}:null;
  let receive=smooth(3.315,4.173,t)*smooth(6.149,5.132,t);
  b.aimHand=receive>.001?{hand:plus(pos,[-.17*c+.091*s,.124,.17*s+.091*c]),weight:receive}:null;
 }
 for(let p of unrelatedPassers){
  const {a,b}=p;
  if((p.rest-=dt)>0||!a.route||a.route!==b.route||abs(a.y-b.y)>.54)continue;
  if(dd(a.x,a.z,b.x,b.z)>15||a.dir===b.dir||a.dir*(b.t-a.t)<.65)continue;
  a.greeting={other:b,start:earClock};b.greeting={other:a,start:earClock+.29};p.rest=17
 }
}
function passingNod(o){
 let g=o.greeting;if(!g||o.focus)return 0;
 let t=earClock-g.start;
 if(t>2.49||!o.route||!g.other.route){o.greeting=null;return 0}
 return smooth(0,.329,t)*smooth(2.491,1.725,t)
}
function showAtMeeting(){
 for(let k of friendships){
  if(!k.show||k.a.focus||k.b.focus||dd(cam.x,cam.z,k.a.x,k.a.z)>23**2)continue;
  let i=k.words[2],A=k.a;
  const part=animal('handtohand'+i,()=>{
   if(i===9){
    lathe(0,.026,0,[[0,.061],[.048,.092],[.087,.084],[.119,.051],[.154,.074]],11,0xb4834d,TWILL);
    drum(0,.155,0,.067,.006,10,0x563725);
    loop(0,.118,0,.057,.012,cream,9);
    rod([0,.149,0],[.017,.248,.015],.004,0x87ad4c,5);
    for(let side of [-1,1]){
     let a=[.016,.241,.015],b=[.016+side*.068,.279,-.006];
     tri(a,[.015+side*.051,.253,.038],b,0x89ba45);
     tri(a,[.015+side*.037,.27,-.019],b,0x5f942d);
     rod(a,b,.003,0xc2ce5a,4)
    }
   }else if(i===7){
    box(0,.058,0,.205,.014,.147,cream);
    box(0,.07,0,.029,.012,.152,0x803427);
    drum(.004,.086,0,.024,.015,8,0xb82f26)
   }else if(i===8){
    for(let j=0;j<3;j++)loop(0,.064+.021*j,0,.104,.012,0xc1905a,14);
    rod([.09,.104,.02],[.122,-.094,.029],.012,0xb7885b,5)
   }else at(0,.036,0,0,()=>saltGoods(i),.742)
  });
  instance(part,pose(null,...k.show,A.a,-.074,.059))
 }
}

function talkAboutAFriend(p,actions,leave){
 if(!p.family)return;
 let friend=p.crony,link=p.family;
 const known=talked.has(friend.id),had=(unlocks.familiar||[]).includes(p.id);
 let question=known?'I met '+friend.name+'.':link.active?'What were you two talking about?':'Who do you know here?';
 if(had&&!known)question='Where can I find '+friend.name+'?';
 actions.unshift([question,()=>{
  const where=p.off||friend.off?friend.off?'Upstairs on '+friend.house.street+'.':'Back on '+friend.route.name+'.':friend.route.name;
  let line=link.words[p===link.a?5:6];
  if(!known&&!line.includes(friend.name.split(' ')[0]))line=friend.name+'? '+line;
  unlocks.familiar??=[];
  if(!unlocks.familiar.includes(p.id))unlocks.familiar.push(p.id);
  let more=[];
  if(friend.off&&friend.house){
   placeIndex();let site=byHouse.get(friend.house);
   if(site)more.push(['Mark the house on my map',()=>{mapTarget(site);resumeGame()}])
  }else if(!p.off&&p.route===friend.route&&!link.active){
   more.push([known?'Let’s go and find '+friend.name:'Will you introduce us?',()=>makeIntroduction(p)])
  }else if(link.active){
   more.push(['Speak to '+friend.name,()=>converse(friend)])
  }
  more.push(['Something else',()=>converse(p)],leave);
  storyPanel(friend.name+'   ·   '+where,p.name,line,more)
 }])
}
function friendGreeting(p){
 if(!p.family||p.off)return;
 if(p.exchange)return p.exchange.words[p===p.exchange.a?3:4];
 if(p.toMeet)return 'Come along, we should catch '+p.crony.name+' just up here.';
 if((unlocks.familiar||[]).includes(p.crony.id)&&!talked.has(p.id))return 'You know '+p.crony.name+'? Well, then. '+p.family.words[p===p.family.a?5:6]
}
const priceTalk=[
 ['I need a piece for the lining.','Take this end. The sun got at the rest.'],
 ['Cut it so I can eat on the way.','Let it cool or it’ll stick to the paper.'],
 ['How hot is the red one?','About as hot as your first marriage.'],
 ['I need enough for two.','The man from the Gull has had all the big ones.'],
 ['Let me see the seal.','Turn it over. The mark’s on the base.'],
 ['Which will keep till the morning?','Take the green ones and put them in the window.'],
 ['What happened to your cheek?','You should see the other fish.'],
 ['One I can give to my mother.','Give her this one. She helped me paint it.']
];
function voiceTrade(st){
 let u=st.pending;if(!u)return;
 let t=u.age*8/u.duration;
 if(!u.reply&&t>1.73&&t<2.061){
  u.reply=true;
  if(st.lastCall>earClock||u.q.turns%3!==1||earshot?.until>earClock)return;
  if(spokenLine(u.q.o,priceTalk[st.id][0],5.38,2.2)){
   u.chat=true;st.lastCall=earClock+140
  }
 }
 if(u.chat&&!u.seen&&t>4.12&&t<4.33){
  u.seen=true;spokenLine(st.seller,priceTalk[st.id][1],7.1,3.09,true)
 }
}
function errandGreeting(o){
 if(!o.client)return;
 const q=o.client,r=q.transaction,what=q.last!==null?saltNames[q.last]:null;
 if(r)return 'I’m after '+saltNames[r.kind]+'. '+(what?'See if you can get a better price than I did for '+what+'.':'Will you mind my basket?');
 let street=q.seg.next;
 for(let j=0;j<12&&!street.stall;j++)street=street.next;
 if(what)return 'I’ve got '+what+'. I promised to stop at '+street.stall.seller.name+'’s before I go home.'
}
