// The virtual clock runs ahead of the platform codec. Keep rendering tasks
// scheduled while the hardware queue drains, then hand the entire take
// back to the offline CLI as a checksummed, lossless RGB payload.
function carrier(){
 let closed=false;let pad=new Uint8Array(131072);
 function idle(){
  if(closed)return;
  for(let i=0;i<24;i++)pad.fill(i);
  setTimeout(idle,2)
 }
 idle();
 return function exportPacket(head,chunks){
  closed=true;let c=gloss();if(!c)throw Error('No backing surface');
  let g=c.getContext('2d',{alpha:false}),w=c.width,h=c.height;
  let data=g.createImageData(w,h);
  let json=new TextEncoder().encode(JSON.stringify(head));
  let N=json.byteLength+chunks.reduce((s,a)=>s+a.byteLength,0);
  let payload=new Uint8Array(N+28),dv=new DataView(payload.buffer);
  payload.set([75,76,70,76,89,48,48,49]);
  for(let [k,v] of [[8,w],[12,h],[16,N],[20,json.byteLength]])dv.setUint32(k,v,true);
  payload.set(json,28);let p=28+json.byteLength;
  for(let a of chunks){payload.set(a,p);p+=a.byteLength}
  if(p>w*h*3)throw Error('Take needs '+p+' bytes. Frame holds '+w*h*3);
  let check=2166136261;
  for(let i=28;i<p;i++)check=Math.imul(check^payload[i],16777619);
  dv.setUint32(24,check,true);
  for(let i=0,k=0;i<p;i+=3,k+=4){
   data.data[k]=payload[i];data.data[k+1]=payload[i+1];data.data[k+2]=payload[i+2];data.data[k+3]=255
  }
  g.putImageData(data,0,0)
 }
}
function recorder(h){
 let pack=carrier(),out=[],err=null;
 h.packets=[];
 return {
  output(chunk,m){
   if(m?.decoderConfig?.description){
    let desc=Array.from(new Uint8Array(m.decoderConfig.description));
    if(h.desc&&h.desc.toString()!==desc.toString())err='Codec reconfigured';
    h.desc=desc
   }
   let a=new Uint8Array(chunk.byteLength);chunk.copyTo(a);
   h.packets.push([chunk.timestamp,chunk.duration,chunk.type,chunk.byteLength]);
   out.push(a)
  },
  error(e){err=String(e)},
  done(){if(err)throw Error(err);pack(h,out)}
 }
}
async function flushVideo(h,move){
 const r=recorder(h);
 let v=new VideoEncoder(r);
 v.configure({codec:h.codec,width:h.width,height:h.height,bitrate:h.rate,framerate:h.fps,
  latencyMode:'realtime',hardwareAcceleration:'no-preference',avc:{format:'avc'}});
 let clock=k=>round(1e6*k/h.fps);
 for(let i=0;i<h.frames;i++){
  let video=move(i,i/h.fps);
  if(gl.getError())throw Error('Render failure at '+i);
  let f=new VideoFrame(video||canvas,{timestamp:clock(i),duration:clock(i+1)-clock(i)});
  v.encode(f,{keyFrame:i%(h.fps*3)===0});f.close();
  if(v.encodeQueueSize>=9)await new Promise(resolve=>{
   const progress=()=>{if(v.encodeQueueSize<5||v.state!=='configured')resolve();else setTimeout(progress,2)};progress()
  });
 }
 await v.flush();v.close();r.done()
}
