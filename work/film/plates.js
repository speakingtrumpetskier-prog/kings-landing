// 12 photographs from the camera path and six additional city views. Render three per pass.
if(form==='plates'){
 const pack=carrier(),frames=[[0,12],[0,57],[1,91],[1,127],[2,14],[2,126],[3,66],[3,132],[4,23],[4,109],[5,106],[5,205]],hits=frames.slice(track*3,track*3+3);
 let chunks=[],packets=[];
 prefs.auto=false;resize();
 if(W!==2560||H!==1440)throw Error('Unexpected frame size');
 async function photo(k,j) {
    for(let q=0;q<6;q++)render();
    if(gl.getError())throw Error('GL error');
    let blob=await new Promise(ok=>canvas.toBlob(ok,'image/png'));
    chunks.push(new Uint8Array(await blob.arrayBuffer()));
    packets.push([k,j,'still',blob.size])
 }
 if(track>=4){
   const stops=track===4?[['The Godswood',3,0],['The Summer Nursery',1,0],['The Long Pier',3,1]]:[['The Dragon Steps',0,0],['The Red Keep',1,0],['The Great Hall',3,0]];
   for(let [j,[name,hour,weather]] of stops.entries()){
    visitSite(sites.find(s=>s.name===name),true);day=hour;setWeather(weather,true);changeShift();shadowDay=-1;
    cam.fov=track===5?74:j===0?65:69;if(j===2)cam.pitch=.066;
    if(track===5){if(!j)cam.pitch=.355;else if(j===1)cam.pitch=.239;else{cam.x=208;cam.pitch=.224}}
    streamRooms(cam.x,cam.y,cam.z);
    await photo(6,j)
   }
 }else for(let k=0;k<=hits[2][0];k++){
  let n=poseCut(k);
  for(let j=0;j<n;j++){
   runCut(k,j);
   if(hits.some(([a,b])=>a===k&&b===j))await photo(k,j);
  }
 }
 if(chunks.length!==3)throw Error('Missing stills');
 pack({W,H,track,packets},chunks)
}
