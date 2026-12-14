initHUD();begin('city',true);quality=3;renderScale=1;
let fps=24,stepSize=1/fps;
for(let i=0;i<36;i++)tickPeople(1/12);
time=3;
function groundShot(n,sunlight=0,weather=0){
 day=sunlight;setWeather(weather,true);changeShift();
 visitSite(sites[n],true);streamRooms(cam.x,cam.y,cam.z)
}
function lookAt(x,y,z,yaw,pitch,fov){
 Object.assign(cam,{x,y,z,yaw:yaw*DEG,pitch:pitch*DEG,fov})
}
async function shoot(seconds,move,sim=true,n=7){
 move(0,0,true);streamRooms(cam.x,cam.y,cam.z);for(let i=0;i<n;i++)render();
 await flushVideo({frames:Math.round(seconds*fps),fps,width:W,height:H,rate:16600000,codec:'avc1.640029'},(i,t)=>{
  time+=stepSize;if(sim)tickPeople(stepSize);move(t,i,false);
  if(i%5===0)streamRooms(cam.x,cam.y,cam.z);render()
 })
}
