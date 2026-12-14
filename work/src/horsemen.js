// Two riders exercise on a track with tangential turns at each end. Their
// seats, stirrups and rein grips follow the local frame of the moving saddle.
function exercise(o){
 const l=16.77,r=3.047,H=l*2+r*PI,v=4.98;
 let u=(time*v+5+(o.race>0?0:H))%(2*H),s=u>=H?-1:1;
 if(u>=H)u-=H;
 let theta=clamp((u-2*l)/r,0,PI);
 o.x=-212+s*(min(u-l,l)+sin(theta)*r);o.z=202-s*r*cos(theta);
 o.a=(s===1?PI/2:-PI/2)-theta;o.bank=(theta>0&&theta<PI?1:0)*.137;
 if(!o.jockey){
  let p={seed:150785+s,role:'Groom',name:s>0?'Orric':'Rafe'};
  assignFace(p,16000+s);Object.assign(p.look,{cloth:o.b,trim:s>0?0xd9b76c:0xe3ddd1,hat:3,gown:false,rich:true});o.jockey=p
 }
}
function displayJockey(o,R,step){
 if(!o.jockey)exercise(o);
 const p=o.jockey,M=pose(R,0,.939+.021*sin(step*2),.009,0,.064,o.bank);
 const lod=dd(o.x,o.z,cam.x,cam.z)<10**2?0:1;
 const kit=costume(p,lod),put=queuePuppet(kit,p.look);
 const trunk=pose(M,0,0,0,.039*sin(step),.151+.061*sin(step*2));
 put(0,kit.body,trunk);
 put(1,kit.head,pose(trunk,0,1.466,.013,-o.bank*2.011,-.152+.042*sin(step*2)));
 kit.puppet.mood[0]=clamp(1-abs(fract(time*.29+o.f)-.75)*38);
 for(let s of [-1,1]){
  let k=s>0?6:2;
  let thigh=pose(M,s*.147,.878,0,0,-.816,.705*s);
  let knee=pose(thigh,0,-.419,0,0,1.096,-.716*s);
  put(k,kit.legs,thigh);put(k+1,kit.boots,knee);if(kit.shoe)put(s>0?11:10,kit.shoe,knee);
  let arm=pose(trunk,s*.206,1.361,0,0,-.426-.087*sin(step*2),.186*s);
  let wrist=pose(arm,0,-.294,0,-s*.144,-.936,.026*s);
  put(k+2,kit.sleeves,arm);put(k+3,kit.lower,wrist);
  let a=pose(wrist,0,-.336,.007).slice(9),b=pose(R,s*.186,1.943,1.476).slice(9);
  cord(a,b,.092,.017,0x44251e)
 }
}
function trainingSound(t){
 if(dd(cam.x,cam.z,-212,202)>38**2)return;
 for(let o of steeds)if(o.race){
  const d=hypot(cam.x-o.x,cam.z-o.z),amp=clamp(1-d/21);
  if(amp>0&&time>(o.clop||0)){
   burst(t,520,.086,.213*amp,.92);tone(131,t,.124,.073*amp,'sine',62,.008);
   burst(t+.097,1127,.134,.119*amp,1.36);o.clop=time+.264
  }
 }
}
