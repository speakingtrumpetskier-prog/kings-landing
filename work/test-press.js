{
 let names=new Set(),total=0;
 for(let row of pressTours){
  let D=0;
  for(let i=0;i<4;i++){
   let [id,r,hint]=row.stops[i],dest=sites[id];
   expect(dest&&r>0&&hint&&pressMap.get(id).row===row&&pressMap.get(id).slot===i,'print data '+id);
   names.add(id);
   visitSite(dest,true);let now=pressMap.get(id);
   expect(nearImpression(now),'camera too far at '+dest.name);
   expect(!nearImpression(now,{...player,y:player.y+6}),'wrong floor at '+dest.name);
   if(!i)continue;
   let prev=sites[row.stops[i-1][0]],p={...prev,y:targetFloor(prev)},path=firstLeg(p,dest);
   expect(path?.pts?.length>=2,'no route for '+prev.id+'-'+id);
   if(path){
    let pts=path.pts.map(q=>[q.x,q.y,q.z]);legs('folio '+id,pts,false,.119);
    let distance=path.pts[0].left||0;
    if(id===75){
     const finish=path.pts.at(-1),arrival=townRooms[3].stairHead;
     expect(path.task.includes('Upstairs')&&hypot(finish.x-dest.x,finish.z-dest.z)<.38,'door to the loom');
     let top=nearStable(arrival[0],arrival[2],arrival[1]);
     expect(top&&hypot(top[0]-dest.x,top[2]-dest.z)<.35,'stair head to loom');
     distance+=hypot(finish.x-top[0],finish.y-top[1],finish.z-top[2])
    }
    D+=distance;total+=distance
   }
  }
  expect(abs(row.length-D)<1.01,'route length '+row.name+' '+D)
 }
 expect(names.size===20&&pressMap.size===20,'every plate is different');
 let testBook={},data='data:image/webp;base64,abc=';
 proofLibrary({impression:7,prints:{7:data,10:data,79:'no',97:'data:image/svg+xml;base64,abcd'}},testBook);
 expect(testBook.prints[7]===data&&Object.keys(testBook.prints).length===1&&testBook.impression===7,'album filter');
 proofLibrary({impression:70},testBook);
 expect(testBook.impression===-1&&Object.keys(testBook.prints).length===0,'old journeys');
 console.log('Walks checked, 20 distinct stops, '+round(total)+' m of routes')
}