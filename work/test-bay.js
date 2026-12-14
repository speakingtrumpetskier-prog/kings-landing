// Check the whole track in 50 ms steps. Deform actual adult and calf meshes at
// the closest passes and examine each vertex rather than measuring a centre alone.
{
 const originalTime=time,prevPass=trackEpoch,prevSail=sailing;
 let xy=1e9,pairs=0,low=0,spots=0;
 let pier=wharves.find(q=>q.post);keys.clear();
 for(let i=0;i<1920;i++){
  let t=i/20,adult=whaleStep(t,false,false),calf=whaleStep(t,true,false);
  xy=min(xy,hypot(adult.x-calf.x,adult.z-calf.z));
  for(let q of [adult,calf]){
   expect(q.x>332&&q.z>=-23&&q.z<132,'bay limits');
   expect(Number.isFinite(q.x+q.y+q.z+q.yaw+q.incline+q.bank+q.bend),'swimming state');
   if(i%31===0||i===221){
    sailing={x:q.x-2.8,z:q.z+1.11};
    let y=swimmingPose(whaleStep(t,q.young));
    for(let j=-13;j<12;j++){
     let a=y.anchor(0,0,j);
     expect(a[1]+y.K*3< -1.276,'hull proximity, centre line');
     low++
    }
   }
  }
  pairs++
 }
 expect(xy>15.9,'cow/calf centres '+xy);
 sailing=null;
 let stream=new Mesh(0,128);
 let minGap=1e9;
 for(let t of [1.6,3.14,5.2,6.09,7.4,8.997,9.51,10.11,10.84,11.041,11.38,12.19,12.62,14.044,18.1,25.11,30.42,35.886,40.443,48.812,76.9,92.13]){
  let y=tailsAt(t),s=y[1];
  for(let w of y){
   stream.clear();skinWhale(w,stream);
   expect(stream.n>15000&&stream.t>72000,'greyback surface');
   for(let j=0;j<stream.n;j++){
    let k=j*7,F=stream.f;
    if(!Number.isFinite(F[k]+F[k+1]+F[k+2])){expect(false,'swimming skin '+t);break}
    if(!w.young)minGap=min(minGap,hypot(F[k]-s.x,F[k+1]-s.y,F[k+2]-s.z));
    spots++
   }
  }
 }
 expect(minGap>7.49,'calf clearance '+minGap);
 let ok=0,legsCount=0;
 for(let fps of [12.5,24,30,60,100])for(let cut of [2.04,2.34,2.98,3.1,8.67,16,36]){
  let dt=1/fps;time=0;startSailing(pier);bookOuting(false);
  for(let j=0;j<39*fps;j++){
   time+=dt;
   if(cut<29&&j===round(cut*fps))outingKey();
   advanceSkiff(dt);legsCount++;
   expect(floatingRoom(sailing.x,sailing.z),'skiff clearance '+fps+'/'+cut);
   if(cut>30&&abs(dolphinClock()-11.041)<dt*.53){
    let w=whaleStep(dolphinClock()),r=hypot(w.x-cam.x,w.z-cam.z);
    let bearing=atan2(w.x-cam.x,cam.z-w.z);
    expect(abs(angular(bearing-cam.yaw))<.129&&w.avoid===0&&r>25,'sighting '+r);
    expect(cleanLife(JSON.parse(JSON.stringify(currentLife())),true)?.unlocks.whiteFluke,'sighting save')
   }
  }
  let confirm=!!sailUse()&&!sailing.excursion;
  expect(confirm,'sail return '+fps+' fps, '+cut+' s');if(confirm)ok++
 }
 startSailing(pier);bookOuting(false);keys.add('KeyD');advanceSkiff(1/30);keys.clear();
 expect(!sailing.auto&&!sailing.excursion,'manual takeover');
 time=originalTime;trackEpoch=prevPass;sailing=prevSail;
 console.log('Grey backs',pairs,'pairs,',low,'dive checks,',spots,'deformed vertices,',ok,'outings,',legsCount,'helm positions. Closest approach',xy.toFixed(2),'nearest skin to calf centre',minGap.toFixed(2))
}