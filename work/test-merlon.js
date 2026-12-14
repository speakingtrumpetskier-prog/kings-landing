if(type==='site'&&xtra){
 let [index,t]=xtra.split(',').map(Number);
 Object.assign(cam,corkPosition(index,t));
 if(quality===3){
  projectionRoll=null;
  for(let k=0;k<5;k++)render()
 }
}