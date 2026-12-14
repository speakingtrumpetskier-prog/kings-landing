// A/B comparison. Same subpixel phase, animation time, weather and clothing.
// Compare the actual returned frame to one rendered without the wall test.
initHUD();begin('city',true);quality=flags.includes('rich')?3:2;
const parks=flags.includes('all')?sites.map(s=>s.id):[7,23,86,94,24,30,31,17,49,58,78,85,87,89,90,91,92,93,95,96,97,98];
let samples=0,hidden=0,drawCountA=0,drawCountB=0,miss=0,bad=0,peak=0,removed=0;
const bytesA=new Uint8Array(innerWidth*innerHeight*4),bytesB=new Uint8Array(bytesA.length);
function pair(pass,arr){
 tryCurtains=pass;projectionRoll=null;render();
 gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,arr);
 if(gl.getError()!==gl.NO_ERROR)throw Error('No pixels');
 return triangles
}
for(let id of parks){
 visitSite(sites[id],true);mode='pause';streamRooms(cam.x,cam.y,cam.z);
 if(flags.includes('pivot'))cam.yaw+=.638+id*.862;
 render();
 let a=pair(false,bytesA),count=draws;
 let b=pair(true,bytesB),diff=0,M=0;
 let changed=0;
 for(let k=0;k<bytesA.length;k++){
  let h=Math.abs(bytesA[k]-bytesB[k]);
  if(h>1){changed++;diff+=h;M=Math.max(M,h)}
 }
 if(changed>0){miss+=changed;bad++}
 peak=Math.max(peak,M);samples+=a;hidden+=a-b;removed+=count-draws;
 if(changed||!flags.includes('all'))say([id,sites[id].name,'skipped',Math.round(a-b),'draws',count-draws,'different',changed,'peak',M,'sum',diff]);
}
say({views:parks.length,triangles:Math.round(samples),saved:Math.round(hidden),draws:removed,changed:miss,shots:bad,peak});
if(bad)throw Error('Review the differing surfaces');say('ok')
