
initHUD();begin('city',true);prefs.auto=false;
let bytes=new Uint8Array(4),fence=()=>{let old=gl.getParameter(gl.READ_FRAMEBUFFER_BINDING);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,null);gl.readPixels(1,1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,bytes);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,old);
 if(gl.getError())throw Error('layer readback')};
const original=[renderRegions,drawCrowd,admitLight,developFrame,renderDepth];
const now=()=>performance.now();
for(let k of [7,23,86,94,88,4]){
 visitSite(sites[k],true);streamRooms(cam.x,cam.y,cam.z);
 for(let level of flags.includes('few')?[0,3]:[0,1,2,3]){
  quality=level;render();fence();render();fence();let batches={};
  let origin=now();
  let counts=[],clock=now();
  function snap(stage){fence();let t=now();batches[stage]=[+(t-clock).toFixed(1),round(triangles/1000),draws];clock=t}
  function wrap(i,name){return function(...a){
   snap('pre'+i);let value=original[i](...a);snap(name);return value
  }}
  renderRegions=wrap(0,'static');
  drawCrowd=wrap(1,'cast');
  admitLight=wrap(2,'scatter');
  developFrame=wrap(3,'taa');
  renderDepth=function(...a){const ot=triangles;let time=now();original[4](...a);fence();batches.sun=[+(now()-time).toFixed(1),round((triangles-ot)/1000)];clock=now()};
  time+=.56;tickPeople(.04);render();snap('end');
  [renderRegions,drawCrowd,admitLight,developFrame,renderDepth]=original;
  let trace={k,level,sun:batches.sun,cast:batches.cast,dynamic:batches.pre0,static:batches.static,scatter:batches.scatter,post:batches.pre3||batches.end,temporal:batches.taa};
  say(trace)
 }
}
