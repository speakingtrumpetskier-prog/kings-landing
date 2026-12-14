// Exercise the shipping renderer at actual resolution and report CPU+GPU timings as a screenshot.
const fs=require('fs');
process.chdir(__dirname);
let html=fs.readFileSync('../outputs/Kings-Landing.html','utf8');
const light=process.argv.includes('light'),batch=process.argv.includes('batch');
const test=`
 document.body.dataset.mode='walk';
 initHUD();begin('city',true);
 ${light?'quality=0;renderScale=.71;resize();':''}
 let log=[],v=new Uint8Array(4),q=performance.now();
 for(let spot of [7,24,23,17,21,18]){
  visitSite(sites[spot],true);
  streamRooms(cam.x,cam.y,cam.z);
  let measurements=[],prep=performance.now();
  const count=${batch?4:1};
  for(let i=0;i<(count===1?19:10);i++){
   for(let k=0;k<count;k++){time+=.045;cam.yaw+=.002;tickPeople(.045);render();updateHUD(true)}
   gl.readPixels(W>>1,H>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,v);
   let t=performance.now();if(i>(count===1?3:1))measurements.push((t-prep)/count);prep=t
  }
  measurements.sort((a,b)=>a-b);
  log.push(sites[spot].name+'    '+Math.round(measurements[measurements.length>>1])+' ms median   '+Math.round(measurements[Math.ceil(measurements.length*.9)-1])+' ms p90    '+Math.round(triangles/1000)+'k triangles    '+draws+' draws     '+gl.getError()+' errors')
 }
 report(log.join('\\n')+'\\n'+W+'x'+H+'  ${batch?'4 frames per read':'1 frame per read'}   elapsed '+(performance.now()-q).toFixed(2)+'ms');
 return;
`;
html=html.replace('if(!qa)enterApp();',test+'if(!qa)enterApp();').replace('new Promise(r=>setTimeout(r,8))','Promise.resolve()');
fs.writeFileSync('bench.html',html);
