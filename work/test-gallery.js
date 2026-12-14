// Supplement to proof.js. Examples use site:100:6.42 for the flight, site:28:1 for the map, site:91:1 for the sea.
if(type==='site'){
 if(id==='100'&&+xtra>0){
  unlocks.pollen=0;seedSetAt=-100;time=0;render();flyAtDusk(true,true);
  for(let k=1;k<=Math.ceil(Number(xtra)*60);k++){time=k/60;moveSilk(1/60)}
 }
 if(id==='48'&&xtra){
  if(quadrille)releaseMeasure(quadrille);
  let q=quadrille=castMeasure();
  q.extra=true;q.turned=1;q.already=true;q.lead=-1;q.steady=+xtra<0;
  q.t=abs(+xtra);traceFloor(q,q.t)
 }
 if(id==='86')glassStart=time-12.48;
 if(id==='98')pastry={since:ovenHours-4.7,next:0,sound:0,click:0};
 if(id==='28'&&xtra)Object.assign(cam,corkPosition(+xtra,2.216));
 if(id==='91'&&xtra){
  bookOuting(true);
  let gap=11.07+trackEpoch-time,n=round(gap*60);
  for(let j=0;j<n;j++){time+=gap/n;advanceSkiff(gap/n)}
 }
 if(id==='95'&&xtra){
  giveAHand();
  for(let n=0;n<171;n++){time+=1/60;stitchUpdate(1/60)}
 }
 if(id==='99'&&xtra){
  posAt(144.79,18.039,-117.226,-PI/2,.1,false,true);framePress();
  for(let j=0;j<Number(xtra)*60;j++){time+=1/60;raiseLoom(1/60)}
 }
}
projectionRoll=null;streamRooms(cam.x,cam.y,cam.z);for(let k=0;k<7;k++)render();
