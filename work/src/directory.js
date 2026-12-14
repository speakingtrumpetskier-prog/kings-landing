// Street and shop index. The atlas uses the same front-door coordinates
// as the collision engine. A shop marker always lands just inside the door.
const gazetteer=[],byHouse=new Map(),byRoad=new Map();
let atlasQuery='',matches=[];
function roadAt(x,z,pad=.7){
 let best=null,d=1e3;
 for(let k of zoning.at(x,z)){
  if(k.kind!=='road')continue;
  let t=lineDist(x,z,k.start,k.end);
  if(t<k.width*.52+pad&&t<d){d=t;best=k}
 }
 return best
}
function streetUnderfoot(x,y,z){
 if(x>114&&z>11||!inCity(x,z)||y<1||abs(y-land(x,z))>2.34)return '';
 for(let [a,b,r] of squares)if(dd(x,z,a,b)<(r*1.055)**2)return '';
 let r=roadAt(x,z,1.076);
 return r?.name||''
}
const craftTitle=['Lamps','Bakery','Cloth','Counting Room','Barrels','Writing Room','House','Wine Cellar','Dye House','Salt Store','Stone Yard','Spices'];
const shopSearch=['oil lamps light','baker bread oven food kitchen bakery','tailor fabric linen clothes','merchant trader','cooper barrels','scribe book records','mender home family','inn bar wine tavern vintner ale pub','dyer dye colour','salt fish pantry','mason stone','spice merchant food'];
function closeShopName(o){
 let p=o.keeper;
 if(!p)return namesByUse[o.use];
 return p.name+(p.name.endsWith('s')?'’':'’s')+' '+craftTitle[o.use]
}
function placeIndex(){
 if(gazetteer.length)return;
 const group=s=>s.kind==='gate'?'Gate':s.den?'Lairs':s.below?'Vaults':s.kind==='keep'?'Red Keep':'';
 for(let s of sites)gazetteer.push({site:s,title:s.name,label:group(s),key:catalogue(s.name+' '+group(s)),text:catalogue(s.desc),n:gazetteer.length});
 for(let r of paths){
  let walk=[],m=0;
  for(let i=1;i<r.path.length;i++){
   let [x,z]=r.path[i-1],[X,Z]=r.path[i],d=hypot(X-x,Z-z);
   for(let j=0;j<d;j+=.873){
    let u=mix(x,X,j/d),v=mix(z,Z,j/d),y=land(u,v);
    if(obstructed(u,y,v,.49)||!inCity(u,v))continue;
    walk.push({x:u,y,z:v,yaw:atan2(X-x,z-Z),pitch:-.039,m:m+j})
   }
   m+=d
  }
  if(!walk.length)continue;
  let p=walk.reduce((a,b)=>abs(a.m-.5*m)<abs(b.m-.5*m)?a:b);
  let p1=r.path[0],p2=r.path.at(-1);
  let a=district(...p1),b=district(...p2);
  let q={...p,name:r.name,local:true,place:'Street',road:r,desc:(a!==b?'Between '+a+' and '+b+'. ':'')+round(m)+' m along this road. Select a building on the map to visit its door.'};
  byRoad.set(r.name,q);
  gazetteer.push({site:q,title:q.name,label:'Street',key:catalogue(q.name),text:'street',n:gazetteer.length})
 }
 const lodgers=new Map();
 for(let o of offShift)if(o.house)lodgers.set(o.house,o);
 for(let h of homes){
  let [x,y,z]=ladderLanding(h,0);
  const p=h.keeper||lodgers.get(h),title=closeShopName(h);
  let desc=h.floors+' floors'+(h.terrace?' and a rooftop terrace.':'.');
  if(h.keeper)desc+=' Ask '+p.name+' about the neighbourhood.';
  else if(p)desc+=' '+p.name+' lodges upstairs.';
  if(!h.keeper&&!p)desc+=' Use the ladder inside the door to look upstairs.';
  let site={x,y,z,yaw:-h.a,pitch:-.078,name:title,local:true,place:h.street,house:h,desc};
  byHouse.set(h,site);
  gazetteer.push({site,title,label:h.street,key:catalogue(title+' '+(p?p.name+' '+p.role:'')+' '+h.street+' '+namesByUse[h.use]+(h.terrace?' roof terrace garden':'')),text:catalogue(shopSearch[h.use]),n:gazetteer.length})
 }
}
function catalogue(s){
 return (s||'').toLowerCase().replace(/['’‘]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
}
function atlasMatches(){
 let words=catalogue(atlasQuery).split(' ');
 const ranked=[];
 for(let q of gazetteer){
  if(!words.every(t=>q.key.includes(t)||q.text.includes(t)))continue;
  const score=(!q.site.local?0:q.site.road?2:q.site.house.keeper?4:6)+words.filter(t=>!q.key.includes(t)).length*12;
  ranked.push({q,score,d:dd(q.site.x,q.site.z,player.x,player.z)})
 }
 ranked.sort((a,b)=>a.score-b.score||a.d-b.d);
 return ranked.map(a=>a.q)
}
function directoryRows(){
 const list=$('#siteList');
 matches=atlasMatches();list.replaceChildren();
 for(let q of matches.slice(0,144)){
  let b=document.createElement('button');b.className='site result'+(q.site===selected?' sel':'');b.dataset.listing=q.n;
  let dot=document.createElement('span');dot.textContent=q.site.house?'⌂':q.site.road?'↝':discovered.has(q.title)?'◆':'◇';b.appendChild(dot);
  let text=document.createElement('div');text.textContent=q.title;b.appendChild(text);
  if(q.label){let sub=document.createElement('small');sub.textContent=q.label;text.appendChild(sub)}
  list.appendChild(b)
 }
 if(!matches.length||matches.length>144){
  let p=document.createElement('p');p.className='searchMore';
  p.textContent=matches.length?'Add a name or street to narrow '+matches.length+' results.':'No match. Try a street, trade or householder.';
  list.appendChild(p)
 }
}
function chooseEntry(s){
 if(s.house||s.road){
  atlasMode='all';chartView.zoom=s.house?6.738:2.48;chartView.x=s.house?.x??s.x;chartView.z=s.house?.z??s.z
 }
 selectSite(s)
}
function findInput(){
 const input=$('#gazette');
 input.oninput=()=>{
  atlasQuery=input.value.trim();
  atlasList();$('#siteList').scrollTop=0;drawChart()
 };
 input.onkeydown=e=>{
  if(e.code==='Enter'&&atlasQuery&&matches.length){e.stopPropagation();e.preventDefault();chooseEntry(matches[0].site);input.blur()}
  else if(e.code==='Escape'&&input.value){e.stopPropagation();e.preventDefault();clearSearch();atlasList();drawChart()}
 }
}
function clearSearch(){
 atlasQuery='';matches=[];$('#gazette').value=''
}
function readParcel(x,z){
 if(mapLayer(atlasMode)!=='street')return null;
 let h=roomAt(x,z);
 if(h)return byHouse.get(h);
 if(dd(x,z,181,94)<59**2||!inCity(x,z))return null;
 let r=roadAt(x,z,1.85);
 if(!r)return null;
 for(let dist=0;dist<7;dist+=.42)for(let sign of [-1,1]){
  let dx=r.end[0]-r.start[0],dz=r.end[1]-r.start[1];
  let t=clamp(((x-r.start[0])*dx+(z-r.start[1])*dz)/(r.len*r.len)+sign*dist/r.len);
  let u=r.start[0]+dx*t,v=r.start[1]+dz*t,y=land(u,v);
  if(!obstructed(u,y,v,.457))return {...byRoad.get(r.name),x:u,y,z:v,yaw:atan2(dx,-dz)}
 }
 return null
}
function drawStreetNames(c,k,w,h,labels){
 if(k<2.67||mapLayer(atlasMode)!=='street')return;
 let done=new Set();
 const r2=(x,z,m,n)=>labels.some(o=>abs(o.x-x)<(o.w+m)*.5+8&&abs(o.y-z)<(n+(o.h||23))*.5+3);
 c.save();c.textBaseline='middle';c.textAlign='center';c.lineWidth=2.76;c.font='italic '+clamp(10+k*.825,11,16)+'px Georgia,serif';c.lineJoin='round';
 for(let seg of streets){
  if(done.has(seg.name))continue;
  let [x,z]=mapxy(seg.x,seg.z);
  let m=c.measureText(seg.name).width;
  if(m+12>seg.len*k||x<-2||x>w||z<0||z>h)continue;
  let dx=m*abs(seg.c)+15,dz=m*abs(seg.s)+15;
  if(x<dx*.5+6||x>w-dx*.5-6||z<dz*.5+8||z>h-dz*.5-8||r2(x,z,dx,dz))continue;
  c.save();c.translate(x,z);c.rotate(-seg.a+(seg.c<0?PI:0));
  c.strokeStyle='#f5dfb4d0';c.strokeText(seg.name,0,0);
  c.fillStyle='#604124';c.fillText(seg.name,0,0);c.restore();
  labels.push({x,y:z,w:dx,h:dz});done.add(seg.name)
 }
 c.restore()
}
function highlightHomes(c,k,w,h){
 if(mapLayer(atlasMode)!=='street')return;
 if(selected?.road){
  c.save();c.lineJoin=c.lineCap='round';
  line2(c,selected.road.path.map(q=>mapxy(q[0],q[1])),'#963d28ad',max(2.8,k*1.63));
  c.restore()
 }
 let set=atlasQuery?new Set(matches.map(q=>q.site.house).filter(Boolean)):null;
 if(k<2.267&&!set&&!selected?.house)return;
 for(let o of homes){
  let [x,z]=mapxy(o.x,o.z);
  if(x<-64||x>w+64||z<-64||z>h+64)continue;
  let hi=selected?.house===o,match=set?.has(o);
  if(match||hi)rect2(c,x,z,2*o.w*k,2*o.d*k,o.a,hi?'#7e2c24c9':'#29766cab',hi?'#65201b':'#194f47',1.23);
  if(k>3.1){
   let [u,v]=mapxy(o.fX,o.fZ);
   c.save();c.translate(u,v);c.rotate(-o.a);
   c.fillStyle='#e8c88f';c.fillRect(-k*.724,-.9*k,1.448*k,1.127*k);
   c.fillStyle=o.keeper?'#205b54':'#5e4634';c.fillRect(-k*.455,-.66*k,.912*k,.639*k);c.restore()
  }
 }
}
