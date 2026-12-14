// The west shore continues beyond the city, then turns upriver. The Kingswood
// is on the far bank. Sample it more closely near the waterline than at the rim.
function rimHeight(x,z){
 let near=max(abs(x),abs(z));
 if(near<=360)return land(x,z);
 let swell=.46*noise(x*.0092-7,z*.0092)+.35*noise(x*.0181+7,z*.0181)+.137*noise(.039*x,z*.039)+.053*noise(x*.076,.076*z);
 let low=noise(x*.0047,z*.0047+6);
 let f=smooth(360,850,near);
 let ridge=1-abs(noise(x*.005+9,z*.005-22)*2-1);
 let rise=11+f*(66-21*smooth(0,812,z))+21*low;
 let slope=(.334+ridge*.54+swell*.447)*rise+47*(swell-.41);
 let W=edgeCoast(x,z,low,swell);
 let h=mix(-9,slope,smooth(0,145+36*low,W));
 h+=smooth(0,18,W)*7.5;
 let edge=min(1,(near-360)/86);
 if(edge<1)h=mix(land(clamp(x,-360,360),clamp(z,-360,360)),h,edge);
 return h
}
function edgeCoast(x,z,low,swell){
 const river=z-444+min(x,0)*-.262-134*low+47*cos(x*.019)+78*(swell-.5);
 const bank=min(210-z+53*(low-.53)+132*(swell-.49),279-x-327*min(0,z*.001+.21)+.157*max(0,-z-329)+85*(low-.5));
 const reach=river-.749*max(0,x-72);
 return max(bank,reach, x-1293+72*(low-.39)+105*(swell-.41))
}
function buildHorizon(){
 fixed(97513,()=>{
  // Irregular mesh widths keep distant ridges cheap to draw. Stitch the 2 m
  // boundary of the walkable height field with fans covering each 10 m edge.
  let U=[0];for(let x=0;x<1150;){x+=x<570?10:x<750?15:25;U.push(x);U.unshift(-x)}
  const grid=U.map(z=>U.map(x=>[x,rimHeight(x,z),z]));
  function face(a,b,c){
   let X=a[0],Z=a[2],lo=min(a[1],b[1],c[1]),hi=max(a[1],b[1],c[1]);
   if(hi< -1.8)return;
   const steep=hi-lo>(max(abs(X),abs(Z))>760?12.1:5.9);
   let col=lo<1?0xb6a16f:steep?0x786a54:noise(X*.017,Z*.017)<.36?0x647547:Z>188?0x485a39:0x7c874a;
   tri(a,b,c,tint(col,.81+.47*noise(X*.0062,Z*.0062)))
  }
  for(let j=0;j<U.length-1;j++)for(let i=0;i<U.length-1;i++){
   let A=grid[j][i],B=grid[j+1][i],C=grid[j+1][i+1],D=grid[j][i+1],x=(A[0]+C[0])*.5,z=(A[2]+C[2])*.5,r=max(abs(x),abs(z));
   if(r<360)continue;
   tile(round(x/244)*244,round(z/244)*244,4);
   if(r===365){
    let m=[x,rimHeight(x,z),z],p=[A,B,C,D];
    for(let k=0;k<4;k++){
     let a=p[k],b=p[(k+1)%4],step=max(abs(a[0]),abs(a[2]),abs(b[0]),abs(b[2]))===360?5:1;
     let last=a;
     for(let q=1;q<=step;q++){
      let u=mix(a[0],b[0],q/step),v=mix(a[2],b[2],q/step),n=q===step?b:[u,rimHeight(u,v),v];
      face(last,n,m);last=n
     }
    }
   }else if(odds(.5)){face(A,B,C);face(C,D,A)}else{face(D,A,B);face(B,C,D)}
  }
  for(let i=0;i<2483;i++){
   let x=roll(-685,535),z=roll(-704,724);
   if(max(abs(x),abs(z))<366)continue;
   let h=rimHeight(x,z);if(h<4.8)continue;
   tile(round(x/244)*244,round(z/244)*244,4);
   let scale=roll(4.1,8.86),c=pick([0x394a2d,0x4b5738,0x395336,0x5a673a,0x566037,0x5c703e]);
   for(let k=0;k<3;k++){
    let u=x+roll(-10,10),v=z+roll(-8,8),y=rimHeight(u,v);
    if(y<6)continue;
    frustum(u,y-scale*.597,v,scale*.729,scale*roll(1.61,2.49),scale*.109,5,tint(c,roll(.87,1.08)),0,0)
   }
  }
  for(let [x,z,r,h] of [[511,-252,52,48],[632,186,46,33],[659,229,61,57],[709,319,26,10],[526,676,71,42],[449,732,48,31]]){
   tile(round(x/244)*244,round(z/244)*244,4);
   for(let j=0;j<27;j++){
    let d=roll(.1,1),a=roll(0,TAU),u=x+sin(a)*d*r*1.09,v=z+cos(a)*d*r*.67,w=r*roll(.19,.46),l=h*(1.06-d*.73)*roll(.82,1.49);
    frustum(u,-7,v,w,l+7,w*.65,7,tint(0x887e68,roll(.81,1.11)),ROCK,1,0,.55);
    ball(u,l-.88,v,w*.788,w*.219,w*.712,0x657238,7,4,0,.19);
    if(j%2===0)frustum(u,l+1,v,2.17,2.42+w*.674,.08,5,0x375539)
   }
  }
 })
}
