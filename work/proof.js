async function captureBatch(){
 initHUD();begin('city',true);quality=options.detail;renderScale=1;
 const proof=document.createElement('canvas');proof.width=ww*ns;proof.height=hh*options.rows;
 const ctx=proof.getContext('2d',{alpha:false});
 proof.style.cssText="position:fixed;z-index:50000;inset:0;pointer-events:none";
 document.body.appendChild(proof);document.querySelector('#fault').style.zIndex=70000;
 const rec=[];
 for(let j=0;j<36;j++)tickPeople(1/12);time=3;
 for(let i=0;i<qlist.length;i++){
  if(heldFocus){heldFocus.focus=false;heldFocus=null}
  let [type,id,xtra,light='0',weather='clear',frame='3']=qlist[i].split(':');
  mode='walk';day=+light;time=+frame;changeShift();lantern=weather==='lamp';setWeather(weather==='rain'?2:weather==='fog'?1:0,true);
  if(type==='site')visitSite(sites[+id],true);
  if(type==='walk')begin(id,true);
  if(type==='menu'){mode='start';menuView(+id||0)}
  if(type==='xyz'){
   let [x,y,z,a,b,f]=id.split(',').map(Number);
   if(!y)y=floorAt(x,z)+1.66;
   posAt(x,y-1.66,z,a*DEG,b*DEG,false,true);
   Object.assign(cam,{x,y,z,yaw:a*DEG,pitch:b*DEG,fov:f||66})
  }
  if(type==='face'||type==='actor'||type==='speak'){
   let o=people.find(p=>String(p.id)===id||p.name===id.replace(/_/g,' '));
   if(!o)throw Error(id+' missing');
   let [turn=0,d=type==='face'?.74:1.8,elev=0,fo=type==='face'?34:45]=xtra?xtra.split(',').map(Number):[];
   let a=o.a+turn*DEG;
   let y=o.y+o.look.size*(type==='face'?1.6:1.31)+elev;
   let x=o.x+d*sin(a),z=o.z+d*cos(a);Object.assign(cam,{x,y,z,yaw:-a,pitch:-Math.atan2(elev,d),fov:fo});
   Object.assign(player,{x:cam.x,y:cam.y-1.659,z:cam.z,yaw:cam.yaw,pitch:cam.pitch});
   if(type==='speak'){converse(o)}else{heldFocus=o;}
  }
  if(type==='parade'){visitSite(sites[+id],true);paradePos=+xtra;tickParade(0)}
  /*EXTRA*/
  const t=performance.now();streamRooms(cam.x,cam.y,cam.z);render();ctx.drawImage(canvas,(i%ns)*ww,Math.floor(i/ns)*hh,ww,hh);
  let msg=[qlist[i],[cam.x,cam.y,cam.z,cam.yaw/DEG,cam.pitch/DEG,cam.fov].map(u=>Math.round(u*100)/100),W,H,round(triangles),draws,gl.getError(),round(performance.now()-t)];
  if(msg[6])throw Error('GL error '+JSON.stringify(msg));
  rec.push(msg)
 }
 ui.remove();canvas.style.display="none";
 let dbg=document.createElement('pre');dbg.id="auditOutput";dbg.textContent=JSON.stringify(rec);dbg.hidden=true;
 document.body.appendChild(dbg);return;
}
