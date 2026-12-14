// Half-metre walking grid. Keep the vault floor on a separate layer beneath the river walk.
const roadGuide=(()=>{
 const W=1264,H=1228,L=W*H,SW=116,SH=90,B=L+SW*SH,OX=946,OZ=875;
 const RX=758,RZ=448,RW=89,RH=135,N=B+RW*RH;
 const tileX=i=>i<L?i%W:i>=B?RX+(i-B)%RW:OX+(i-L)%SW,tileZ=i=>i<L?(i/W)|0:i>=B?RZ+floor((i-B)/RW):OZ+floor((i-L)/SW);
 const px=i=>tileX(i)*.5-315,pz=i=>tileZ(i)*.5-336;
 const steps=[1,-1,W,-W,W+1,W-1,-W+1,-W-1],lowSteps=[1,-1,SW,-SW,SW+1,SW-1,-SW+1,-SW-1],riverSteps=[1,-1,RW,-RW,RW+1,RW-1,-RW+1,-RW-1];
 const insideVault=(x,z)=>x>=OX&&x<OX+SW&&z>=OZ&&z<OZ+SH;
 const underPool=(x,z)=>x>=RX&&x<RX+RW&&z>=RZ&&z<RZ+RH;
 const riverEntry=(x,z)=>z===580&&(abs(x-770)<4||abs(x-822)<4);
 let wide=false,horseCost,cost,Y,prev,g,closed,queue,priority,heapLen=0;
 function prepare(){
  if(cost)return;
  cost=new Uint8Array(N);Y=new Float32Array(N);
  prev=new Int32Array(N);g=new Float32Array(N);closed=new Uint8Array(N);
  queue=new Int32Array(12e4);priority=new Float32Array(12e4)
 }
 function sample(i){
  if(!wide)return simpleCost(i);
  if(i<0||i>=L)return 255;
  if(horseCost[i])return horseCost[i];
  let cost=simpleCost(i);
  if(cost===255)return horseCost[i]=255;
  let x=px(i),z=pz(i);
  if(x>111.11&&z>21.11&&z<162||!stableYard(x,z,Y[i])||obstructed(x,Y[i],z,.738))return horseCost[i]=255;
  return horseCost[i]=cost>10?26:obstructed(x,Y[i],z,1.65)?16:10
 }
 function simpleCost(i){
  if(i<0||i>=N)return 255;
  if(cost[i])return cost[i];
  const X=tileX(i),Z=tileZ(i),x=X*.5-315,z=Z*.5-336;
  if(X<2||Z<2||X>W-3||Z>H-3||i>=L&&i<B&&(X===OX+SW-1||Z===OZ||Z===OZ+SH-1))return cost[i]=255;
  let y=floorAt(x,z);
  if(i>=B){
   if(z> -46||x<66.2||x>105.8||z< -109.84||z> -68&&(abs(x-70)>1.72&&abs(x-96)>1.72))return cost[i]=255;
   y=atBasin(x,-z,2);
   if(y==null||!Number.isFinite(y))return cost[i]=255
  }else if(i>=L){
   if(x<158||x>212.2||z<102.47||z>138.12)return cost[i]=255;
   if(onSculleryStep(x,z))y=floorAt(x,z,50.7);
   else y=floorAt(x,z,44.41);
   if(y>45&&!onSculleryStep(x,z)||y<43.8)return cost[i]=255
  }else if(z< -46&&z> -48&&(abs(x-70)<2.034||abs(x-96)<2.034)||z< -56&&z> -66&&abs(x-96)<2.034)return cost[i]=255;
  else if(x>=112&&z>=20&&z<165&&y>56)y=floorAt(x,z,x<164?44.21:52.22);
  Y[i]=y;
  if(y<.18||obstructed(x,y,z,.315))return cost[i]=255;
  return cost[i]=obstructed(x,y,z,.94)?16:10
 }
 function findStart(x,z,y){
  let X=round(2*(x+315)),Z=round(2*(z+336)),d=1000,idx=-1;
  if(X<0||X>=W||Z<0||Z>=H)return -1;
  for(let r=0;r<=9;r++){
   for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){
    if(max(abs(a),abs(b))!==r)continue;
    let u=X+a,v=Z+b,k=u+v*W;
    let n=insideVault(u,v)||underPool(u,v)?2:1;
    for(let j=0;j<n;j++){
     let i=j?underPool(u,v)?B+(u-RX)+(v-RZ)*RW:L+(u-OX)+(v-OZ)*SW:k;
     if(sample(i)===255||abs(Y[i]-y)>1.8)continue;
     let q=dd(x,z,px(i),pz(i))+(Y[i]-y)**2;if(q<d){idx=i;d=q}
    }
   }
   if(d<.24*(r+1)**2)break
  }
  return idx
 }
 function put(i,f){
  let k=++heapLen;
  if(k>=queue.length){let old=queue,b=priority;queue=new Int32Array(old.length*2);priority=new Float32Array(queue.length);queue.set(old);priority.set(b)}
  while(k>1&&priority[k>>1]>f){queue[k]=queue[k>>1];priority[k]=priority[k>>1];k>>=1}
  queue[k]=i;priority[k]=f
 }
 function pop(){
  let i=queue[1],v=queue[heapLen],f=priority[heapLen--],k=1;
  while((k<<1)<=heapLen){
   let c=k<<1;if(c<heapLen&&priority[c+1]<priority[c])c++;
   if(priority[c]>=f)break;
   queue[k]=queue[c];priority[k]=priority[c];k=c
  }
  priority[k]=f;queue[k]=v;return i
 }
 function seek(A,goal,horse=false){
  prepare();wide=horse;if(horse&&!horseCost)horseCost=new Uint8Array(L);
  let first=findStart(A.x,A.z,A.y),last=findStart(goal.x,goal.z,goal.y);
  if(first<0||last<0)return null;
  let U=tileX(last),V=tileZ(last);
  closed.fill(0);g.fill(1e17);g[first]=0;prev[first]=-1;
  heapLen=0;put(first,0);
  function visit(i,j,mul){
   if(closed[j]||sample(j)===255||abs(Y[i]-Y[j])>.52)return;
   let price=g[i]+mul*(wide?horseCost[j]:cost[j])+abs(Y[i]-Y[j])*3;
   if(price>=g[j])return;g[j]=price;prev[j]=i;
   let dx=abs(tileX(j)-U),dz=abs(tileZ(j)-V);
   put(j,price+(max(dx,dz)+.4142*min(dx,dz))*11.9)
  }
  while(heapLen){
   let i=pop();if(closed[i])continue;closed[i]=1;
   if(i===last)break;
   const more=i>=L,pool=i>=B,ar=pool?riverSteps:more?lowSteps:steps,k=pool?RW:more?SW:W;
   let X=tileX(i),Z=tileZ(i);
   if(!wide&&X===1053&&Z>=942&&Z<=945)visit(i,more?X+Z*W:L+X-OX+(Z-OZ)*SW,.02);
   if(!wide&&riverEntry(X,Z))visit(i,pool?X+Z*W:B+X-RX+(Z-RZ)*RW,0);
   if(more&&!pool&&X===OX){
    visit(i,X+Z*W,1);
    visit(i,i+1,1);visit(i,i+k,1);visit(i,i-k,1);continue
   }
   if(!more&&X===OX&&Z>OZ&&Z<OZ+SH-1)visit(i,L+(Z-OZ)*SW,1);
   for(let n=0;n<4;n++)visit(i,i+ar[n],1);
   for(let n=4;n<8;n++){
    let a=i+(n%2?-1:1),b=i+(n<6?k:-k);
    if(sample(a)===255||sample(b)===255||abs(Y[a]-Y[i])>.52||abs(Y[b]-Y[i])>.52)continue;
    visit(i,i+ar[n],1.41421)
   }
  }
  if(!closed[last])return null;
  let pts=[],d=0;
  for(let i=last;i>=0;i=prev[i]){
   let x=px(i),z=pz(i),y=Y[i],b=pts.at(-1);
   if(b)d+=hypot(x-b.x,z-b.z,y-b.y);
   pts.push({x,z,y,left:d})
  }
  return pts.reverse()
 }
 return {seek}
})();
function targetFloor(s){return s.y??floorAt(s.x,s.z)}
function firstSurfaceLeg(P,s){
 let start={x:P.x,y:P.y,z:P.z},end={x:s.x,y:targetFloor(s),z:s.z},task='';
 function byLink(l){task=l.label;end={x:l.x,y:l.y-1.34,z:l.z}}
 const room=roomAt(P.x,P.z);
 if(room&&P.y>room.y+2.6){
  let [x,y,z]=housePoint(room,room.lx,houseLevel(room,P.y),room.lz);
  return {pts:[start,{x,y,z,left:0}],task:'Climb down to street level'}
 }
 const high=isWallWalk(P);
 if(high)return highRoute(start,s);
 if(s.wallGate&&P.y<59&&!(P.x>255&&P.z>40&&P.z<158)){const t=gates.find(g=>g.name===s.wallGate);byLink(t.climb);return {pts:roadGuide.seek(start,end)||[start,end],task:'Climb the tower'} }
 let post=P.x>255&&P.z>40&&P.z<158;
 const well=soleTower(P.x,P.z);
 if(well&&P.y>well.y+1&&P.y<well.y+well.h-1.5){
  let x=P.x-well.x,z=P.z-well.z,A=atan2(x,z),B=angular(A-well.a);
  let sign=s.name==='Sea Tower'&&well.index===4?1:-1;
  const j=dd(P.x,P.z,well.x,well.z)<(well.inner-.1)**2;
  let a=well.a+(j?0:B+sign*.4),k=well.inner+.91;
  return {pts:[{...start,left:3},{x:well.x+sin(a)*k,y:P.y,z:well.z+cos(a)*k,left:0}],task:j?'Return to the tower stair':sign>0?'Follow the stair up':'Follow the stair down'}
 }
 let landing=links.find(l=>!l.corner&&!l.parapet&&(l.y>60||l.lookout&&l.y>10)&&dd(l.x,l.z,P.x,P.z)<31**2&&abs(l.y-P.y)<3.3);
 if(landing&&abs(P.y-end.y)>4){
  byLink(landing);return {pts:[start,{...end,left:0}],task}
 }
 if(post&&s.name!=='The Postern')byLink(links.find(l=>l.label==='Slip through the postern'));
 else if(s.name==='The Postern'&&!post)byLink(links.find(l=>l.label==='Follow the tunnel to the sea'));
 else if(s.name==='Sea Tower'&&P.y<94)byLink(towerDecks[4].lower);
 const pts=gateRun?(roadGuide.seek(start,end,true)||roadGuide.seek(start,end)):roadGuide.seek(start,end);
 if(!pts?.length)return null;
 return {pts,task}
}
let routePreview=null,guideTick=-100,lookAhead=null;
function previewRoute(s){
 if(!s||player.flight||sailing||pocket)return null;
 let path=firstLeg(player,s);
 if(!path)return null;
 path.cursor=0;path.name=s.name;path.x=player.x;path.y=player.y;path.z=player.z;path.created=time;return path
}
function guideTickNow(force=false){
 const P=player;
 if(!targetSite||P.flight){activeRoute=null;lookAhead=null;return}
 if(!force&&time-guideTick<.16)return;
 guideTick=time;
 if(!activeRoute||activeRoute.name!==targetSite.name){
  activeRoute=previewRoute(targetSite);
  if(!activeRoute){guideTick=time+2;lookAhead=null;return}
 }
 let r=activeRoute,index=r.cursor,d2=Infinity,pts=r.pts;
 for(let j=max(0,index-16);j<min(pts.length,index+52);j++){
  let b=pts[j],d=dd(P.x,P.z,b.x,b.z)+(P.y-b.y)**2;
  if(d<d2){index=j;d2=d}
 }
 if(d2>3.22**2&&time-r.created>.71){
  activeRoute=previewRoute(targetSite);
  if(!activeRoute){lookAhead=null;return}
  r=activeRoute;pts=r.pts;index=0
 }
 r.cursor=index;
 let goal=min(pts.length-1,index+8);
 for(let j=index+2;j<=goal;j++){
  let a=pts[j],hit=false;
  for(let k=1;k<=7;k++){
   let f=k/8;
   if(obstructed(mix(P.x,a.x,f),mix(P.y,a.y,f),mix(P.z,a.z,f),.291)){hit=true;break}
  }
  if(hit){goal=j-1;break}
 }
 lookAhead=pts[goal];r.left=(pts[index].left||0)+sqrt(dd(P.x,P.z,pts[index].x,pts[index].z));
 r.step=r.task&&r.left<4.1?r.task:''
}
function inkPath(c,route,map){
 if(!route?.pts?.length)return;
 c.save();c.beginPath();
 c.moveTo(...map(player.x,player.z));
 for(let i=route.cursor;i<route.pts.length;i++){
  let p=route.pts[i];c.lineTo(...map(p.x,p.z))
 }
 c.lineJoin='round';c.lineCap='round';c.strokeStyle='#fff1bd';c.lineWidth=5;c.stroke();
 c.setLineDash([3.6,4]);c.strokeStyle='#992d20';c.lineWidth=2.75;c.stroke();c.restore()
}
function drawRoute(){
 if(!activeRoute||!targetSite||player.flight||paperWing||!showHud||mode!=='walk')return;
 const r=activeRoute,p=r.pts;
 // Bronze arrowheads follow the slope of the cobbles and vanish if the journal is closed on the marker.
 for(let j=r.cursor+1;j<p.length&&j<r.cursor+43;j++){
  if(j%5!==2)continue;
  const q=p[j],t=p[min(j+1,p.length-1)],b=p[max(j-2,0)];
  if(dd(q.x,q.z,player.x,player.z)<1.45)continue;
  let u=t.x-b.x,v=t.z-b.z,k=hypot(u,v);if(k<.01)continue;
  u/=k;v/=k;
  function mark(y,h){
   let x=q.x+u*y+v*h,z=q.z+v*y-u*h;
   return [x,floorAt(x,z,q.y)+.071,z]
  }
  let c=sin(q.left*1.28+time*3.58)>.1?0xf2b346:0xd29339;
  for(let i of [-1,1])quad(mark(-.17,i*.181),mark(-.047,i*.175),mark(.172,0),mark(.046,0),c,FIRE)
 }
}
