initHUD();begin('city',true);quality=3;renderScale=1;
let q=$('#quality');
function verify(k,name){if(!k)throw Error(name)}
function check(label){
 let e=gl.getError();verify(e===gl.NO_ERROR,label+' GL '+e);
 verify(W>0&&H>0,'viewport '+label)
}
let count=0;
for(let j of [7,23,24,34,82,86,93,94,98]){
 visitSite(sites[j],true);streamRooms(cam.x,cam.y,cam.z);
 render();check('cut');verify(film.ready===1,'stale image after visit '+j);
 for(let k=0;k<5;k++){
  time+=.025;cam.yaw+=.0038;tickPeople(.025);
  render();check('accumulate');verify(film.ready===2+k,'missing history '+j+' at '+k);count++
 }
 cam.yaw+=1.47;render();check('turn');verify(film.ready===1,'turn ghost');
 day=(day+1)%4;render();check('lighting');verify(film.ready===1,'stale sky');
 setWeather(j%3,true);render();check('weather')
}
say(['moves',count,'tier',quality,nearMap.w,film.ready]);
openLens();meterFocus(.5,.5);check('camera');lens.blur=.33;lens.dirty=true;frameLens(.01);check('lens');lens.printing=true;
for(let i=0;i<6;i++)render();
check('printing');say(['photo',W,H,lens.focus,film.ready]);lens.printing=false;closeLens();render();
for(let m of [2,0,1,3,0,3]){
 q.selectedIndex=m;q.dispatchEvent(new Event('change'));render();check('mode '+m);
 verify(m===quality&&cleanLife(currentLife(),true)?.quality===m,'detail save '+m);
 verify((quality===3)===!!film,'targets '+m);
 say(['level',m,W,H,nearMap.w,!!film])
}
for(let scale of [1,.93,.82,1]){renderScale=scale;render();check('adaptive');if(scale!==1)verify(film.ready===1,'resolution change');say(['width',W])}
say('OK')