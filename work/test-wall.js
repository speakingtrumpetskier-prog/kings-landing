
// Set the view as an opt-in reference run. Warm each camera and emit both
// submission times and synchronous readbacks. No vsync or UI estimate.
let info=gl.getExtension('WEBGL_debug_renderer_info');
await say(['Adapter',info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):'unknown',gl.getParameter(gl.MAX_TEXTURE_SIZE)]);
initHUD();begin('city',true);prefs.auto=false;
let b=new Uint8Array(4),clk=()=>performance.now();
const fence=()=>{gl.readPixels(W>>1,H>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b);let e=gl.getError();if(e)throw Error('GL '+e)};
const test=(name,c)=>{if(!c)throw Error(name)};
let sitesToTry=flags.includes('long')?[7,24,23,17,21,18,86,94,98]:[7,23,86];
for(let level of [3,0]){
 for(let i of [7,23,86]){
 for(let hook of [true,false,true]){
 useWallTest=hook;
 
 let menu=$('#quality');menu.selectedIndex=level;menu.dispatchEvent(new Event('change'));fence();
 test('settings level',quality===level&&cleanLife(currentLife(),true).quality===level);
 test('resources',(level===3)===!!film);

  visitSite(sites[i],true);streamRooms(cam.x,cam.y,cam.z);
  render();fence();
  let times=[],cpu=[],counts=[];
  for(let j=0;j<(flags.includes('long')?17:7);j++){
   let a=clk();
   for(let k=0;k<2;k++){
    time+=1/42;cam.yaw+=.0027;tickPeople(1/42);render();
    if(j>1)counts.push(round(triangles/1000))
   }
   let t=clk();fence();
   if(j>1){times.push((clk()-a)/2);cpu.push((t-a)/2)}
  }
  const percentile=(t,k=.5)=>+t.sort((a,b)=>a-b)[Math.floor(k*t.length)].toFixed(2);
  await say({name:sites[i].name,level,hook,median:percentile(times),p90:percentile(times,.9),submit:percentile(cpu),kTris:percentile(counts),draws,depth:nearMap.w,ready:film?.ready});

 }
}
}
await say('pass');