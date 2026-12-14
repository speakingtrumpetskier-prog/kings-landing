initHUD();begin('city',true);quality=3;
for(let i of [7,86,24,94,17]){
 visitSite(sites[i],true);streamRooms(cam.x,cam.y,cam.z);render();let v=visibleSet;
 const sum=q=>Math.round(q.reduce((s,g)=>s+g.count/3000,0));
 const pos=p=>p.map(o=>Math.round(o)).join(' ');
 say(sites[i].name+' '+pos(view.eye)+' '+v.length+' calls. by level '+[0,1,2,3,4].map(k=>sum(v.filter(o=>o.level===k)))+' by meters '+[10,25,50,100,200,450].map(k=>sum(v.filter(o=>o.dist<k*k)))+' of '+sum(v)+'k. Plain '+sum(v.filter(o=>!o.host))+'k.');
 const top=v.slice().sort((a,b)=>b.count-a.count).slice(0,7);
 for(let g of top)say((g.host?'cluster ':'alone   ')+g.level+' '+Math.round(g.count/3000)+'k @ '+pos(g.lo)+' to '+pos(g.hi)+'   radius '+Math.round(g.rad)+'   distance '+Math.round(Math.sqrt(g.dist))+' sizes '+g.ranges.map(i=>Math.round(i/3000)))
}