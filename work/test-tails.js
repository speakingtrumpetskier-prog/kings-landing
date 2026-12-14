{
let best=16,floorHead=16,nearEdge=16,flags=16,pointBad=[];
let g=startVolley(true,0,true);
for(let [i,j] of [[0,1],[0,2],[1,2]]){
let A=ballEnd(g,i),B=ballEnd(g,j);
for(let k=0;k<=1000;k++){
 let [x,y,z]=ballArc(A,B,k/1000,throwTime(i,j));
 if(abs(z-167.3)<.14)flags=min(flags,3.04+6.45-1.34*(1-((x+15)/8)**2)-1.089-y-.159);
 for(let p of g.team){
  let h=p.base,X=(x-p.x)*cos(h)-(z-p.z)*sin(h)+.06,Z=(x-p.x)*sin(h)+(z-p.z)*cos(h)-.26;
  if(Z<1.64&&abs(X)<1.9){
   let edge=Z>1.315?2.619:3.53-.52*(Z+1.34)/2.82-.19*sin((Z+1.34)*PI/2.82);
   let clearance=edge+3.04-y-.157;
   if(clearance<best){best=clearance;pointBad=[i,j,X,Z,k]}
  }
  for(let t of [-1,1])nearEdge=min(nearEdge,hypot(X-1.65*t,Z-1.41)-.24)
 }
 if(hypot(x-handCourt[0],z-handCourt[2])>2&&g.team.every(p=>dd(x,z,p.x,p.z)>4.1))floorHead=min(floorHead,y-3-.156);
}
}
let old=unlocks.tails,purse=unlocks.purse;
console.log('Awnings',best.toFixed(3),'edge posts',nearEdge.toFixed(3),'bunting',flags.toFixed(3),'headroom',floorHead.toFixed(3));
expect(best>.15&&nearEdge>.053&&flags>1.412&&floorHead>1.8,'cloth ball clearance '+pointBad);
let wins=0,checks=0,retries=0;
for(let fps of [12.5,24,30,48,60,120]){
 for(let s=0;s<2;s++){
 let dt=1/fps,n=0;
 g=startVolley(true,s,true);
 while(n<fps*25&&g.stage!=='fine'){
 n++;
 if(g.stage==='pitch'&&g.to===2&&inTime(g)&&!g.armed&&(s===0||crossingTime(g)<0))putInPlay(g);
 if(g.stage==='caught'&&g.since>.72){sidePlay(g.rallies%2===1?'KeyD':'KeyA');sidePlay('KeyE')}
 if(g.stage==='lost')break;
 time+=dt;volleyStep(dt);
 checks++;
 if(!g.p.every(Number.isFinite)||!g.ribbons.every(r=>r.every(k=>k.p.every(Number.isFinite))))throw Error('Unstable cloth');
 }
 if(g.stage==='fine'&&g.rallies===3&&g.flights===8&&unlocks.tails)wins++;
 g=startVolley(true,s,true);
 for(let j=0;j<fps*4.31;j++)volleyStep(dt);
 if(g.stage==='lost'){
  putInPlay(g);
  if(rally.stage==='set')retries++
 }
 sidePlay('KeyS');expect(!rally&&!g.team.some(o=>o.fielding),'clean departure')
 }
}
console.log('Tails Up',wins,'wins',checks,'ball steps',retries,'retries');
expect(wins===12&&retries===12,'market returns');
unlocks.tails=old;unlocks.purse=purse
}