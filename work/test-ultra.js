if(quality!==3||$('#quality').options.length!==4)throw Error('Missing Ultra');
 streamRooms(cam.x,cam.y,cam.z);
 projectionRoll=null;
 let n=+(xtra||6);
 if(!Number.isFinite(n))n=6;
 for(let j=0;j<n;j++)render();
 if(quality!==3||film?.ready!==Math.min(n,10))throw Error('Ultra unavailable '+quality+' '+film?.ready)