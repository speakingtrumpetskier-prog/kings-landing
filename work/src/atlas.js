let mapBase,chart,chartCtx,chartView={x:0,z:0,k:1,w:1,h:1,zoom:1},atlasMode='all',selected,dragChart=null,mapPins=[],hoverPin=null,chartDown=null;
function path2(c,points,close=true){
 c.beginPath();
 for(let j=0;j<points.length;j++){let p=points[j];if(j===0)c.moveTo(p[0],p[1]);else c.lineTo(p[0],p[1])}
 if(close)c.closePath()
}
function circle2(c,x,y,r,col,outline=null,w=1){
 c.beginPath();c.arc(x,y,r,0,TAU);
 if(col){c.fillStyle=col;c.fill()}
 if(outline){c.lineWidth=w;c.strokeStyle=outline;c.stroke()}
}
function rect2(c,x,z,w,d,a,col,stroke=null,l=.55){
 c.save();c.translate(x,z);c.rotate(-a);c.fillStyle=col;c.fillRect(-w/2,-d/2,w,d);
 if(stroke){c.strokeStyle=stroke;c.lineWidth=l;c.strokeRect(-w/2,-d/2,w,d)}c.restore()
}
function line2(c,p,col,w=1,close=false){
 path2(c,p,close);c.strokeStyle=col;c.lineWidth=w;c.stroke()
}
const paperExtent=400;
function drawParchment(){
 mapBase=document.createElement('canvas');const c=mapBase.getContext('2d');let n=mapBase.width=mapBase.height=2100,step=800/n;
 let img=c.createImageData(n,n),p=img.data;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  let x=i*step-400,z=j*step-400,k=4*(i+j*n),g=noise(i*.014,j*.014),grain=hash(i,j),v=land(x,z);
  let seam=min(214-z,271-x,299-z-.38*x)+noise(z*.076,x*.033)*2;
  let col=seam>0?[220,194,147]:[105,139,137];
  let slope=clamp((land(x+1.04,z+.66)-v)*14,-19,19),m=(g-.5)*11+(grain-.5)*18+slope+(seam>0?(v-14)*.46:8*sin(seam*.7)*(1-smooth(0,28,-seam)));
  p[k]=col[0]+m;p[k+1]=col[1]+m;p[k+2]=col[2]+m;p[k+3]=255
 }
 c.putImageData(img,0,0);c.setTransform(1/step,0,0,1/step,n/2,n/2);c.lineJoin='round';c.lineCap='round';
 const umber='#6b452e',sepia='#916b48';
 fixed(431,()=>{
  for(let i=0;i<4800;i++){
   let x=roll(-390,390),z=roll(-390,390);
   if(inCity(x,z)||z>218||x>259)continue;
   line2(c,[[x,z],[x+roll(1,3),z-3]],'rgba(99,69,41,.2)',.4)
  }
  for(let i=0;i<2500;i++){
   let x=roll(-365,390),z=roll(-390,390);if(z>219||x>276||z+x*.38>309)line2(c,[[x,z],[x+roll(2,7),z-.2]],'rgba(226,209,165,.27)',.42)
  }
  for(let g of gates)line2(c,[[g.x,g.z],g.outer],'rgba(123,81,49,.49)',1.6);
  for(let r of farmRoutes){line2(c,r.way,'rgba(119,72,46,.52)',r.w*.73);line2(c,r.way,'#eed3a5',r.w*.43)}
  for(let [x,z,h,w,d] of farmLots){c.strokeStyle='#ac8153';c.lineWidth=1;c.strokeRect(x-w,z-d,2*w,2*d);circle2(c,x,z,6,'#a06643',umber,.8)}
  path2(c,wallPlan);c.fillStyle='rgba(228,199,151,.45)';c.fill();
  for(let r of paths)line2(c,r.path,'rgba(255,232,184,.52)',r.width*.67);
  for(let [x,z,r] of squares)circle2(c,x,z,r*.79,'rgba(251,222,166,.4)');
  for(let o of homes){
   rect2(c,o.x+1,o.z+1,o.w*2,o.d*2,o.a,'rgba(71,49,33,.20)');
   rect2(c,o.x,o.z,o.w*2,o.d*2,o.a,pick(['#b38659','#c09461','#b99164','#b8895c','#cfab79','#c49768']),umber,.4);
   let w=o.w*.68;line2(c,[[o.x-w*o.c,o.z+w*o.s],[o.x+w*o.c,o.z-w*o.s]],'rgba(82,45,31,.41)',.54)
  }
  for(let o of civic)rect2(c,o.x,o.z,o.w*2,o.d*2,o.a,'#9f603c',umber,.85);
  line2(c,wallPlan,umber,5.55,true);line2(c,wallPlan,'#c18d55',2.69,true);
  for(let i=0;i<wallPlan.length;i++){
   let a=wallPlan[i],b=wallPlan[(i+1)%wallPlan.length],count=ceil(hypot(a[0]-b[0],a[1]-b[1])/40);
   for(let j=0;j<count;j++)circle2(c,mix(a[0],b[0],j/count),mix(a[1],b[1],j/count),3.11,'#bf915f',umber,.95)
  }
  for(let g of gates){rect2(c,g.x,g.z,14,8,g.a,'#f3d3a0',umber);for(let j of [-1,1])circle2(c,g.x+cos(g.a)*j*8,g.z-sin(g.a)*j*8,4.11,'#8f5b35',umber,.7)}
  for(let x of [-147,-123,-95,-61,-35,-15,11,42,71,95]){
   rect2(c,x,222,4.6,37.64,0,sepia);c.save();c.translate(x+8,232);c.beginPath();c.ellipse(0,0,2.65,8,0,0,TAU);c.fillStyle=umber;c.fill();c.restore()
  }
  circle2(c,33,-137,30.41,'#b48e62',umber,1.61);circle2(c,33,-137,24.31,'#cfae7e',umber,.69);
  for(let j=0;j<24;j++)circle2(c,33+27.49*sin(j*PI/12),-137+27.49*cos(j*PI/12),1.33,umber);
  circle2(c,-164,-31,24,'#e7cfa2',umber,1.92);circle2(c,-164,-31,14,'#91a698',umber,.91);
  for(let j=0;j<7;j++)circle2(c,-164+22.9*sin((j+.5)*TAU/7),-31+22.9*cos((j+.5)*TAU/7),3.55,'#998454',umber,.71);
  rect2(c,181.7,17.84,116.6,23.39,0,'#deb587','#6e3923',1.94);
  for(let x of [125.72,237.37])circle2(c,x,8.96,2.48,'#a5654a',umber,.515);
  for(let x of [151.36,160.68,169.26,198.72])for(let z of [9.42,22.81])if(x!==169.26||z<20)circle2(c,x,z,1.41,'#718449',umber,.38);
  rect2(c,185.5,91,132,122,0,'#cc9367','#643827',3.2);
  rect2(c,185.5,91,127,117,0,'#d7ad7d','#ffe3ae',1);
  rect2(c,208,91,86,115,0,'#e3be8d','#935f42',1.13);
  rect2(c,191.26,30,4,8,0,'#dfb482');
  for(let j=0;j<11;j++)rect2(c,149.7+j*1.43,92,.71,13.01,0,'#75402a');
  circle2(c,186,16.5,8.82,'#c2906e',umber,1.27);
  for(let [x,z,w,d] of [[140,59,22,18],[141,128,25,22],[183,56,22,22],[210,92,60,32],[217,130,31,17],[137.89,16.6,19.93,13.19],[219.68,14.96,34.5,13.17]]){
   rect2(c,x,z,w,d,0,'#a86545','#6f3527',1.12);rect2(c,x,z,w-3,d-3,0,'#b97952','#e6b989',.69);
   line2(c,[[x-w/2,z-d/2],[x+w/2,z+d/2]],'#945032',.53);line2(c,[[x+w/2,z-d/2],[x-w/2,z+d/2]],'#945032',.53)
  }
  for(let o of towerDecks)circle2(c,o.x,o.z,o.r,'#aa6746','#613521',1.26);
  for(let i=0;i<51;i++)circle2(c,roll(198,235),roll(38,67),roll(1.21,2.59),'#8a8d55','#63613d',.43);
  for(let j of [-1,1])for(let i=0;i<4;i++)rect2(c,-15+6*j,147+i*5.8,3.08,4.04,0,i%2?'#b76340':'#968345',umber);
  for(let j of [-1,1])for(let i=-1;i<=1;i++)rect2(c,83+6.77*j,-48+i*7.21,6.34,6.27,0,sepia,umber);
  rect2(c,-212,202,60,16.84,0,'#d2a572',umber)
 })
}
function initChart(){
 placeIndex();findInput();
 chart=$('#atlasMap');chartCtx=chart.getContext('2d');
 chart.addEventListener('pointerdown',e=>{
  e.preventDefault();chart.setPointerCapture(e.pointerId);
  dragChart={x:e.clientX,y:e.clientY,cx:chartView.x,cz:chartView.z};chartDown=dragChart
 });
 chart.addEventListener('pointermove',e=>{
  if(dragChart){
   let d=dragChart;chartView.x=clamp(d.cx-(e.clientX-d.x)/chartView.k,-305,305);chartView.z=clamp(d.cz-(e.clientY-d.y)/chartView.k,-283,279);drawChart()
  }else{
   let q=pinAt(e);if(q!==hoverPin){hoverPin=q;chart.style.cursor=q?'pointer':'grab';drawChart()}
  }
 });
 chart.addEventListener('pointerup',e=>{
  if(chartDown&&hypot(e.clientX-chartDown.x,e.clientY-chartDown.y)<6){
   let pin=pinAt(e);if(pin)selectSite(pin);
   else{
    let box=chart.getBoundingClientRect(),X=chartView.x+(e.clientX-box.left-chartView.w/2)/chartView.k,Z=chartView.z+(e.clientY-box.top-chartView.h/2)/chartView.k;
    let spot=readParcel(X,Z)||sites.filter(s=>siteLayer(s)===mapLayer(atlasMode)).sort((a,b)=>dd(X,Z,a.x,a.z)-dd(X,Z,b.x,b.z))[0];
    if(spot)selectSite(spot)
   }
  }
  dragChart=null;chartDown=null
 });
 chart.addEventListener('pointercancel',()=>{dragChart=chartDown=null});
 chart.addEventListener('wheel',e=>{e.preventDefault();let r=chart.getBoundingClientRect();zoomChart(exp(-.0014*e.deltaY),e.clientX-r.left,e.clientY-r.top)},{passive:false})
}
function zoomChart(d,x=chartView.w*.5,y=chartView.h*.5){
 let v=chartView,to=clamp(v.zoom*d,mapLayer(atlasMode)!=='street'?1.71:.87,mapLayer(atlasMode)!=='street'?12:9.5),s=1-v.zoom/to;
 v.x+=s*(x-v.w*.5)/v.k;v.z+=s*(y-v.h*.5)/v.k;v.zoom=to;drawChart()
}
function pinAt(e){
 let r=chart.getBoundingClientRect(),x=e.clientX-r.left,z=e.clientY-r.top;
 let hit=null,dist=(chartView.k>3.08?12:20)**2;for(let pin of mapPins){let d=dd(x,z,pin.x,pin.z);if(d<dist){dist=d;hit=pin.site}}
 return hit
}
const pinColor='#772e21';
function mapxy(x,z){
 const v=chartView;return [(x-v.x)*v.k+v.w/2,(z-v.z)*v.k+v.h/2]
}
function drawPointer(ctx,x,z,a,s=1){
 ctx.save();ctx.translate(x,z);ctx.rotate(a);ctx.scale(s,s);
 path2(ctx,[[0,-12],[8,8],[0,4],[-8,8]]);ctx.fillStyle='#174749';ctx.fill();ctx.lineWidth=1.7;ctx.strokeStyle='#ffedbb';ctx.stroke();ctx.restore()
}
function drawChart(){
 if(!chart)return;
 let v=chartView,c=chartCtx,box=chart.getBoundingClientRect(),s=min(2,devicePixelRatio||1),w=v.w=box.width,h=v.h=box.height;
 if(w<5||h<5)return;
 chart.width=w*s;chart.height=h*s;c.setTransform(s,0,0,s,0,0);
 let k=v.k=min(w/610,h/523)*v.zoom,[x,z]=mapxy(-400,-400);
 c.fillStyle='#9f8860';c.fillRect(0,0,w,h);c.drawImage(mapBase,x,z,800*k,800*k);
 const edge=c.createRadialGradient(w*.49,h*.45,min(w,h)*.31,w*.5,h*.5,max(w,h)*.68);
 edge.addColorStop(0,'#54371500');edge.addColorStop(1,'#3920076a');c.fillStyle=edge;c.fillRect(0,0,w,h);
 if(v.zoom<1.55){
  let [u,p]=mapxy(144,231);c.fillStyle='#264444';c.font='italic 18px Garamond,Georgia,serif';c.textAlign='center';if(u<w-180&&p<h-67)c.fillText('Blackwater Bay',u,p)
 }
 highlightHomes(c,k,w,h);
 if(atlasMode==='den')denPlan(c,mapxy,k,w,h);
 if(atlasMode==='vault')underPlan(c,mapxy,k,w,h);
 if(mapLayer(atlasMode)===planeOf(player.x,player.y,player.z))inkPath(c,routePreview,mapxy);
 mapPins=[];
 let mapSites=sites.filter(s=>atlasMode==='den'||atlasMode==='vault'?s.kind===atlasMode:!s.below&&((s.kind!=='keep'||v.zoom>1.7||atlasMode==='keep')&&(s.kind!=='gate'||v.zoom>1.08||atlasMode==='gates')||s===selected));
 if(selected?.local&&!mapSites.includes(selected))mapSites.push(selected);
 let labels=[{x:w-47,y:47,w:48,h:54}];
 let points=mapSites.map(site=>{let [x,z]=mapxy(site.x,site.z);return {site,x,z}});
 for(let p of points.sort((a,b)=>Number(a.site===selected)-Number(b.site===selected))){
  let {site:o,x,z}=p;if(x< -10||z< -10||x>w+10||z>h+10)continue;
  let hi=o===selected||o===hoverPin;
  c.save();c.translate(x,z);c.rotate(PI/4);
  c.shadowColor='#3a2212cc';c.shadowBlur=4;
  const r=hi?8:o.important?6:4.3;
  c.fillStyle=hi?pinColor:o.kind==='gate'?'#695334':'#3c3025';c.fillRect(-r,-r,2*r,2*r);
  c.shadowBlur=0;c.lineWidth=1.1;c.strokeStyle='#ffe7b0';c.strokeRect(-r,-r,2*r,2*r);
  if(discovered.has(o.name)){c.fillStyle='#ffdf9c';c.fillRect(-2,-2,4,4)}
  c.restore();if(hi)circle2(c,x,z,15,null,pinColor,1.51);
  mapPins.push(p)
 }
 for(let p of points.sort((a,b)=>Number(b.site===hoverPin)-Number(a.site===hoverPin)||Number(b.site===selected)-Number(a.site===selected)||Number(!!b.site.important)-Number(!!a.site.important))){
  let {x,z,site:o}=p,hi=o===selected||o===hoverPin;
  if(x<0||x>w||z<0||z>h||(!hi&&!o.important&&v.zoom<1.3&&!['Flea Bottom','Blackwater Quays','Street of Steel','Street of Silk','The Great Square','Alchemists’ Guild'].includes(o.name)))continue;
  c.textAlign='center';c.textBaseline='middle';c.font=(hi?'bold ':'')+(hi?17:o.important?16:14)+'px Garamond,Georgia,serif';
  let m=c.measureText(o.name).width+12;
  let X=clamp(x,m*.5+4,w-m*.5-4),Y=z-(hi?28:22);
  if(Y<17)Y=z+24;
  if(!hi&&labels.some(a=>abs(a.x-X)<(a.w+m)*.5+3&&abs(a.y-Y)<((a.h||23)+23)*.5))continue;
  c.fillStyle=hi?'#6a2b21':'#eddbabde';c.fillRect(X-m/2,Y-10,m,21);
  c.fillStyle=hi?'#ffecc0':'#382617';c.fillText(o.name,X,Y+.8);labels.push({x:X,y:Y,w:m})
 }
 drawStreetNames(c,k,w,h,labels);
 if(targetSite){
  let [x,z]=mapxy(targetSite.x,targetSite.z);circle2(c,x,z,19,null,'#803323',1.6)
 }
 let [px,pz]=mapxy(player.x,player.z);if(mapLayer(atlasMode)===planeOf(player.x,player.y,player.z))drawPointer(c,px,pz,player.yaw,1.16);
 c.save();c.translate(w-46,50);c.fillStyle='#604128';c.font='bold 14px Garamond';c.textAlign='center';c.fillText('N',0,-20);
 circle2(c,0,5,14,null,'#553622',.87);
 for(let j=0;j<8;j++){c.rotate(PI/4);path2(c,[[0,-15],[4,5],[-3,5]]);c.fillStyle=j%2?'#583c25':'#b89962';c.fill()}
 c.restore()
}
function atlasList(){
 const group=atlasMode;
 if(atlasQuery){for(let b of document.querySelectorAll('[data-group]'))b.classList.remove('sel');directoryRows();return}
 const order=sites.filter(s=>group==='den'||group==='vault'?s.kind===group:!s.below&&(group==='gates'?s.kind==='gate':group==='keep'?['keep','castle'].includes(s.kind):s.kind!=='keep'&&s.kind!=='gate'));
 order.sort((a,b)=>Number(!!b.important)-Number(!!a.important)||a.name.localeCompare(b.name));
 $('#siteList').innerHTML=order.map(s=>'<button class="site '+(s===selected?'sel':'')+'" data-site="'+s.id+'"><span>'+(discovered.has(s.name)?'◆':'◇')+'</span>'+s.name+'</button>').join('');
 for(let b of document.querySelectorAll('[data-group]'))b.classList.toggle('sel',b.dataset.group===atlasMode)
}
function groupMap(g,auto=true){
 atlasMode=g;let v=chartView;
 if(g==='den'){v.x=33;v.z=-137;v.zoom=2.45;if(auto)selected=bySite('The Hollow Crown')}
 else if(g==='vault'){v.x=198;v.z=91;v.zoom=4.37;if(auto)selected=vaultRooms[1].site}
 else if(g==='keep'){v.x=183;v.z=83;v.zoom=2.814;if(auto)selected=bySite('The Red Keep')}
 else{v.x=-6;v.z=0;v.zoom=g==='gates'?1.09:1;if(auto)selected=g==='gates'?bySite('River Gate'):bySite('Fishmonger’s Square')}
 selectSite(selected,false)
}
function selectSite(s,pan=true){
 selected=s;
 let g=s.den?'den':s.below?'vault':s.kind==='gate'?'gates':s.kind==='keep'||s.kind==='castle'&&atlasMode==='keep'?'keep':'all';
 if(g!==atlasMode){atlasMode=g;return groupMap(g,false)}
 if(pan){
  let [x,z]=mapxy(s.x,s.z);
  if(x<50||x>chartView.w-50||z<40||z>chartView.h-25){chartView.x=s.x;chartView.z=s.z}
 }
 routePreview=previewRoute(s);
 $('#mapName').textContent=s.name;$('#mapDesc').textContent=s.desc;
 $('#mapInfo').textContent=(s.local?s.place:discovered.has(s.name)?'Visited':'Unvisited')+'   ·   '+round(hypot(s.x-player.x,s.z-player.z))+' m';
 if(routePreview)$('#mapInfo').textContent=(s.local?s.place:discovered.has(s.name)?'Visited':'Unvisited')+'   ·   '+round(routePreview.pts[0].left??0)+' m on foot'+(routePreview.task?' + passage':'');
 $('#markSite').textContent=targetSite===s?'Clear route':routePreview?'Walk there':'Mark on compass';
 const pos=$('#siteList').scrollTop;atlasList();$('#siteList').scrollTop=pos;
 $('#siteList .sel')?.scrollIntoView({block:'nearest'});drawChart()
}
function openAtlas(group,choice){
 setMode('atlas');clearSearch();if(!mapBase)drawParchment();
 selected=choice||targetSite||nearestSite(player.x,player.z);
 let g=group||(selected?.den?'den':selected?.below?'vault':['keep','castle'].includes(selected?.kind)?'keep':selected?.kind==='gate'?'gates':'all');
 if(group&&!choice)selected=bySite(group==='den'?'The Hollow Crown':group==='vault'?'The Dragon Mosaic':group==='keep'?'The Red Keep':group==='gates'?'River Gate':'Fishmonger’s Square');
 hoverPin=null;groupMap(g,false);if(selected?.house||selected?.road)chooseEntry(selected)
}
function miniChart(){
 if(!mapBase)drawParchment();
 let c=$('#mini').getContext('2d'),u=player.x,z=player.z,k=1.73;
 c.clearRect(0,0,302,302);c.drawImage(mapBase,151-(u+400)*k,151-(z+400)*k,800*k,800*k);
 const under=planeOf(player.x,player.y,player.z);
 if(under==='den')denPlan(c,(x,y)=>[151+(x-u)*k,151+(y-z)*k],k,302,302,true);
 if(under==='vault')underPlan(c,(x,y)=>[151+(x-u)*k,151+(y-z)*k],k,302,302,true);
 inkPath(c,activeRoute,(x,y)=>[151+(x-u)*k,151+(y-z)*k]);
 for(let s of sites)if(siteLayer(s)===under)circle2(c,151+(s.x-u)*k,151+(s.z-z)*k,5,'#642f23','#f6d397',1.2);
 drawPointer(c,151,151,player.yaw,1.7);c.fillStyle='#3b251d';c.textAlign='center';c.font='bold 25px Garamond';c.fillText('N',151,29)
}
