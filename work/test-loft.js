{
 const L=flyStall,R=flyRoof,Y=flyBridge,T=flyTurn;
 legs('Through the gallery',[[202,L,104.8],[202,L,108.6],[202,L,114.58]]);
 legs('Glaziers stair',[[183.9,52,114.58],[185,52,114.58],[199.7,L,114.58],[202,L,114.58],[202,L,110.834],[204.305,L,110.834],[220.305,T,110.834],[222.19,T,110.834],[222.19,T,115.131],[220.305,T,115.131],[204.305,R,115.131],[202,R,115.131],[202,R,104.4],[210,R,104.4],[210,R,102.796],[210,Y,93.664],[210,Y,90.336],[210,R,81.204],[210,R,79.532]]);
 legs('Bridge',[[183.994,R,92],[185.168,R,92],[194.734,Y,92],[225.266,Y,92],[234.832,R,92],[236.8,R,92]]);
}
{
 const pts=[];
 for(let m of scene){
  for(let i=0;i<m.n;i++){
   if(m.b[i*28+23]!==WHALE_BONE)continue;
   let id=7*i,x=m.f[id],y=m.f[id+1],z=m.f[id+2];
   if(x<187.2&&z<87.88&&y<77.8)continue; // The joint on the blocked workbench.
   for(let o of loftSurfaces){
    if(!inside(o,x,z,.115))continue;
    let h=skyFloor(o,x,z);
    if(y>h-.15&&y<h+2.16){
     pts.push({x,y,z,h:H(h)})
    }
   }
  }
 }
 function H(h){return round(h*10)/10}
 let tally={};for(let {x,y,z,h} of pts){
  let a=[round(x),round(z),h].join(',');tally[a]=(tally[a]||0)+1
 }
 expect(!pts.length,'2.16 m bone clearance '+JSON.stringify(Object.entries(tally).slice(0,16)));
 console.log('Loft stairs',loftStairs.length,'and clearance samples with low bone vertices',pts.length);
}
{
 let p=bySite('The High Loft');
 expect(!!p&&targetFloor(p)===74.7,'High Loft atlas record');
 let arr=loftStops.slice(),room=skySection(210,78.57,92);
 expect(room==='ribs'&&skyName(210,78.57,92)==='The Whale’s Spine'&&!skySection(210,52,92),'High Loft and Great Hall layers');
 for(let a of arr){
  let found=nearStable(a.x,a.z,a.y,2,.334);
  expect(!!found&&abs(found[1]-a.y)<.15,'safe landing '+a.name);
  let from=firstLeg(a,skyGallery),to=firstLeg(skyGallery,a);
  expect(from&&to&&!from.task&&!to.task,'seamless gallery entrance at '+a.name)
 }
 let target=treasures.find(t=>t.extra==='glassert');
 expect(!!target&&hypot(target.x-p.x,target.z-p.z)<3.7,'find the Glass Tide cabinet')
}
