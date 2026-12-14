{
 legs('the exchange',[[129.48,null,-112.02],[131.52,12,-116.21],[136,12,-118.04],[141.14,12,-118.04],[143.31,12.19,-118.04],[145.11,12.19,-118.04],[147.37,12.19,-114.59],[150.47,12.19,-114.59],[150.654,12.19,-118.04]]);
 legs('the frame',[townRooms[3].stairHead,[147.19,18.039,-118.04],[144.49,18.039,-118.04],[143.13,18.039,-118.04]]);
 for(let s of [-1,0,1])legs('crossing the yard',[[122.96,null,-118+.99*s],[129.679,12,-118+.99*s],[140.01,12,-118+.99*s]]);
 for(let [x,z] of [[135.713,-124.112],[136.16,-111.853]])legs('counters',[[135.66,12,-118.04],[x,12,z]]);
 expect(shadeBook.length===2188,'woven pieces '+shadeBook.length);
 for(let p of shadeBook)for(let c of p.slice(0,4))expect(abs(c[0])<.745&&abs(c[1])<.475,'a strip outside the frame');
 let [X,Y,Z]=weaverEye;
 posAt(X,18.039,Z,-PI/2,0,false,true);
 expect(toSill(),'window');framePress();expect(!!needleFrame,'frame');
 for(let i=0;i<392;i++)raiseLoom(1/60);
 expect(unlocks.moth&&abs(cam.x-X)+abs(cam.y-Y)+abs(cam.z-Z)<.0001,'transfer');
 unlocks.silk=4;
 let backup=cleanLife(currentLife(),true);
 expect(backup.unlocks.moth&&backup.unlocks.silk===4,'moth save');
 keys.add('KeyW');raiseLoom(.03);keys.clear();expect(!needleFrame,'walk away');
 framePress();visitSite(sites[12],true);expect(!needleFrame,'travel');
 let minGrip=1;
 for(let j=0;j<180;j++){
  time=j*.075;
  const q=dipStyle(indigoWoman);
  let p=dyerGrip(1,q);minGrip=min(minGrip,hypot(p[0]-135.713,p[2]+125.443));
  expect(p.every(Number.isFinite)&&q.y>.852&&q.y<1.46,'hands')
 }
 console.log('Dyers court, '+shadeBook.length+' swatches. Frame, interruptions and save passed.')
}