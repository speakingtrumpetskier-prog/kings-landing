{
 day=0;changeShift();mode='walk';player.flight=false;sailing=null;
 let laps=saltRegulars.map(q=>q.lap),purchases=countSales,bad=0,fast=0,gap=20;
 const castOfSquare=people.filter(p=>p.client||p.counter||['Lysa','Noll','Jonnel'].includes(p.name));
 for(let j=0;j<10400;j++){
  const dt=[.017,.034,.061,.08][floor(j/2600)];
  let old=saltRegulars.map(({o})=>[o.x,o.z]);merchantsWalk(dt);
  for(let [n,q] of saltRegulars.entries()){
   const p=q.o;
   if(obstructed(p.x,p.y,p.z,.269))bad++;
   fast=max(fast,hypot(p.x-old[n][0],p.z-old[n][1])/dt);
   for(let b of castOfSquare)if(p!==b)gap=min(gap,sqrt(dd(p.x,p.z,b.x,b.z)));
   if(p.aimHand&&!p.aimHand.hand.every(Number.isFinite))bad++;
  }
 }
 let distance=min(...saltRegulars.map((q,i)=>q.lap-laps[i]));
 expect(distance>=2&&bad===0&&gap>.658&&fast<1.52,'market paths '+[distance,bad,gap,fast]);
 console.log('Shopping',countSales-purchases,'sales, minimum gap',gap.toFixed(3),'top speed',fast.toFixed(3),'obstructions',bad);
 expect(friendships.length===crossroads.length&&friendships.length===66,'shared streets');
 for(let d of [1,2,3,0]){
  day=d;changeShift();time+=.03;tickPeople(.03);
  expect(!friendships.some(l=>l.active&&(l.a.off||l.b.off)),'workers off duty '+d)
 }
 let visits=0,failures=[],lo=50,hi=0,skipped=0;
 for(let link of friendships){
  if(link.active)partCompany(link,true);
  let {a,b}=link;
  rendezvous={link,speaker:a,elapsed:0};
  a.toMeet=b.toMeet=true;
  for(let i=0;i<1120&&rendezvous;i++){
   let dt=.08;
   Object.assign(player,{x:a.x+.614,y:a.y,z:a.z+2.23});Object.assign(cam,{x:player.x,y:player.y+1.61,z:player.z});
   time+=dt;tickPeople(dt)
  }
  if(link.active){
   visits++;let d=sqrt(dd(a.x,a.z,b.x,b.z));lo=min(lo,d);hi=max(hi,d);
   for(let j=0;j<109;j++){time+=.08;introductions(.08)}
   if(a.exchange||b.exchange||!Number.isFinite(a.a+b.a))skipped++
  }else failures.push([a.id,b.id,a.route?.name,round(a.t),round(b.t),hypot(a.x-b.x,a.z-b.z).toFixed(2)]);
  dropInvitation()
 }
 expect(visits===friendships.length&&lo>1.144&&hi<1.45&&!skipped,'walk to meet '+JSON.stringify(failures));
 console.log('Introductions',visits,'road encounters, spacing',lo.toFixed(2),hi.toFixed(2),'late departures',skipped)
}