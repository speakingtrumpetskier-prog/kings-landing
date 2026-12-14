{
 expect(cityInlay===homes.length&&wallInlay===wallPlan.length,'coverage of the model');
 let pi=0;
 for(let i=0;i<corkViews.length;i++){
  const a=corkPosition(i,scaleCut,null,true),b=corkPosition(i,scaleCut,null,false);
  expect(a.fov===b.fov&&a.yaw===b.yaw&&a.pitch===b.pitch,'lens at cut');
  for(let s=0;s<3;s++){
   const k=['x','y','z'][s];expect(abs((a[k]-atlasOrigin[s])/atlasRatio-b[k])<1e-7,'table geometry '+i)
  }
  for(let j=0;j<310;j++){
   let p=corkPosition(i,mix(scaleCut,chartEnd,j/309));
   expect(p.y>land(p.x,p.z)+12&&!obstructed(p.x,p.y,p.z,.379),'aerial route '+i);
   expect(p.x>=-334&&p.x<=309&&p.z>=-333&&p.z<=272,'map extents');
   pi++
  }
  const s=sites[corkViews[i][1]],old=cam.fov;
  departure={from:{...cam},i};closeCarving(true,true);
  expect(player.flight&&cleanLife(currentLife(),true)?.pos[0]===s.x,'fly to '+s.name);
  posAt(...player.last,false,true);
  expect(!player.flight&&dd(player.x,player.z,s.x,s.z)<.25,'reset at '+s.name)
 }
 console.log('Merlon, '+cityInlay+' roofs, '+wallInlay+' curtain sections, '+pi+' camera checks, all five registered cuts')
}