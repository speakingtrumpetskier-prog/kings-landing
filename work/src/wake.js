// Fresh sheets of water at the shoulders fall away into thousands of tiny solids.
// Time is world time so the splash remains where the animal left it.
const WHITEWATER=60,SEAMIST=61;
function tideHeight(x,z){
 const rad=hypot(x-cam.x,z-cam.z);
 const swell=(.26+clamp(smooth(296,358,x)+.49*smooth(244,331,z)))*(1-smooth(68,183,rad));
 return .01+swell*(.131*sin(x*.32+z*.46-1.93*time)+.084*sin(x*.54-z*.31+1.631*time)+.068*sin(z*.67+x*.08-2.137*time)+.029*sin(x*1.28-z*1.134+3.536*time))
}
// Six points on an elongated drop. A separate translucent batch carries the mist.
function saltDrop(x,y,z,r,dx,dy,dz,c){
 let a=mesh.n,h=sqrt(dx*dx+dy*dy+dz*dz)||1;
 mesh.put(x+dx,y+dy,z+dz,dx/h,dy/h,dz/h,0,0,c,SEASPRAY,1);
 mesh.put(x-dx,y-dy,z-dz,-dx/h,-dy/h,-dz/h,0,0,c,SEASPRAY,1);
 mesh.put(x+r,y,z,1,0,0,0,0,c,SEASPRAY,1);
 mesh.put(x-.5*r,y,z+.866*r,-.5,0,.866,0,0,c,SEASPRAY,1);
 mesh.put(x-.5*r,y,z-.866*r,-.5,0,-.866,0,0,c,SEASPRAY,1);
 if(mesh.t+18>mesh.i.length){let b=mesh.i;mesh.i=new Uint32Array(b.length*2+18);mesh.i.set(b)}
 for(let i=0;i<3;i++){
  let k=a+2+i,l=a+2+(i+1)%3;
  mesh.i[mesh.t++]=a;mesh.i[mesh.t++]=l;mesh.i[mesh.t++]=k;
  mesh.i[mesh.t++]=a+1;mesh.i[mesh.t++]=k;mesh.i[mesh.t++]=l
 }
}
function blownSalt(x,y,z,r,h,a,k){
 if(r<.021||a<.011)return;
 let shape=animal('sea_vapour',()=>patchGrid(10,8,(u,v)=>{
  let a=u*TAU,b=(v-.5)*PI,r=cos(b);
  return [[r*sin(a),sin(b),r*cos(a)],0xcde8ee,SEAMIST]
 },true));
 let m=pose(null,x,y,z,k,.191*sin(k));
 for(let i=0;i<9;i++)m[i]*=i>2&&i<6?h:r;
 let start=vapour.n;instance(shape,m,vapour);
 for(let j=start;j<vapour.n;j++)vapour.b[j*28+27]=255*clamp(a)
}
function spindrift(x,z,A,rx,rz,age,force,seed,no=53){
 // A dissolving band of bubbles, streaked and torn by the incident waves.
 if(force<.016)return;
 const R=sin(A),S=cos(A);
 let l,r;
 for(let j=0;j<=no;j++){
  let a=TAU*j/no,m=min(.93,.52+age*.081),u=sin(a),v=cos(a);
  let flutter=.71*sin(5*a-seed+age*2)+.228*cos(11*a+seed+age*1.06)+.246*sin(18*a+age);
  let amp=1+.139*flutter;
  function rim(offset){
   let ax=u*(rx*amp+offset),az=v*(rz*amp+offset);
   let X=x+ax*S+az*R,Z=z+az*S-ax*R;
   return [X,tideHeight(X,Z)+.037+force*.041*(1+flutter),Z]
  }
  let d=.129+.909*min(rx*.79,m)*(.781+.429*cos(7*a+seed+age*1.4));
  let i=rim(-d),o=rim(d);
  if(j)quad(l,r,o,i,0xc4e7e9,WHITEWATER,1,1,force,force);
  l=i;r=o
 }
}
function boilingSea(w,start,impact,tail=false){
 let {f,K,t,young}=w,u=(f-start)/sqrt(K),s=tail?.53:impact?1:.719;
 let force=(1-w.avoid)*smooth(-.16,.41,u)*smooth(7.11,1.16,u);
 if(force<.01)return;
 let g=whaleStep((t-f+start+96)%96,young,false),R=g.turn,S=g.ahead;
 let shift=impact?3.269:tail?-9.27:2.09;
 let x=g.x+shift*R*K,z=g.z+shift*S*K;
 let rx=1.46*s+u*1.752,rz=(impact?8.3:tail?3.111:4.971)+u*1.354;
 spindrift(x,z,g.yaw,rx*K,rz*K,u,force,16.49);
 spindrift(x,z,g.yaw,.667*rx*K,.629*rz*K,u,force*.831,37.42);
 if(u>3.68)return;
 // In the first tenth of a second, a curtain of spray lifts on either side.
 let count=round((quality===0?401:quality===1?798:1523)*K*s);
 for(let j=0;j<count;j++){
  let h=hash(j,35),v=hash(j,36),b=hash(j,72),swing=hash(j,23)*2-1;
  let dt=u-.973*h*h-(impact?.032:.024)*rz*(1-swing);
  if(dt<0)continue;
  let a=TAU*v,L=sin(a),D=cos(a);
  let lane=.676+.279*(.46+.54*sin(swing*14.386));
  let vz=(1.989+4.23*b)*D,vy=(1.618+11.641*hash(j,38))*lane*s;
  let vx=(j%2?-1:1)*s*(1.48+b*6.189+L);
  let y=.108+vy*dt-4.905*dt*dt;
  if(y<0)continue;
  let dx=(j%2?-1:1)*(.391+hash(j,48)*1.82)+vx*dt,dz=(rz+.345)*swing+vz*dt;
  let q=.018+.024*h,rad=(.026+.091*pow(hash(j,24),3))*(quality===0?1.55:1)*K;
  saltDrop(x+K*(dx*S+dz*R),K*y,z+K*(dz*S-dx*R),rad,q*K*(vx*S+vz*R),q*K*(vy-9.81*dt),q*K*(vz*S-vx*R),j%5?0xe8f4f5:0x97cdd4)
 }
 for(let j=0;j<(quality===0?22:57);j++){
  let a=TAU*hash(j,7),d=hash(j,11)*2-1,b=hash(j,6),dt=u-.736*hash(j,51)-.381*(1-d);
  if(dt<0||dt>2.864)continue;
  let side=(j%2?-1:1)*(1+sin(a)*.418+dt*(1.39+b*3.78)*s),along=rz*d+dt*cos(a)*2.3;
  let height=(1-exp(-dt*3.23))*(.532+3.71*hash(j,25))*s-.549*dt*dt;
  let size=K*s*(.571+dt*1.125);
  blownSalt(x+K*(side*S+along*R),K*max(.0,height),z+K*(along*S-side*R),size,size*(1+.52*b),.757*force*smooth(2.854,.635,dt),a)
 }
}
function whiteBreath(w,start){
 let u=w.f-start;
 if(u<0||u>4||w.avoid>.5)return;
 const {K,turn:R,ahead:S,t,f,young}=w;
 let phase=clamp(u,0,1.124);
 let g=swimmingPose(whaleStep((t-f+start+phase+96)%96,young,false));
 let [x,y,z]=g.anchor(0,2.378,6.097);
 if(y<.0)return;
 let factor=clamp(y/(.211*K))*(1-w.avoid);
 for(let j=0;j<(quality?81:42);j++){
  let s=j%2?-1:1,v=hash(j,64),a=hash(j,15)*TAU,b=hash(j,41),dt=u-1.128*v;
  if(dt<0||dt>2.701)continue;
  let dx=s*(.244+.073*dt)+dt*(sin(a)*1.38+.379*s+.591*dt),dz=-dt*(4.918-1.316*cos(a));
  let h=(4.171+3.554*b)*(1-exp(-dt*2.758))-.327*dt*dt;
  let r=K*(.156+1.114*dt);
  blownSalt(x+K*(dx*S+dz*R),y+K*h,z+K*(dz*S-dx*R),r,r*(1.786-.429*dt),.646*factor*smooth(2.71,.562,dt),a)
 }
 for(let j=0;j<181;j++){
  let a=TAU*hash(j,11),u0=hash(j,67),v=hash(j,25),dt=u-1.067*hash(j,64);
  if(dt<0)continue;
  let dx=.266*(j%2?-1:1)+dt*sin(a)*1.585,dz=dt*(cos(a)*1.186-4.736);
  let b=8.361+2.857*v,h=b*dt-5.681*dt*dt;
  if(h<0)continue;
  let r=K*(.025+.038*u0);
  saltDrop(x+K*(dx*S+dz*R),y+K*h,z+K*(dz*S-dx*R),r,.015*dx,(b-11.361*dt)*K*.019,.015*dz,0xf5ffff)
 }
}
function wakeAtSea(w){
 if(w.avoid>.996)return;
 if(w.breach){boilingSea(w,9.309,false);boilingSea(w,11.934,true)}
 boilingSea(w,3.141,false,true);boilingSea(w,27.17,false,true);
 whiteBreath(w,.114);whiteBreath(w,19.323);whiteBreath(w,40.887);
 let {x,z,turn:R,ahead:S,K,yaw,lead,phase}=w;
 for(let i=-9;i<13;i+=2){
  let p=w.anchor(0,0,i),r=sqrt(max(.009,1-(i-1.335)**2/131.946))*K*2.04;
  let edge=clamp(1-abs(p[1])/(r+.182));
  if(edge<.021)continue;
  spindrift(p[0],p[2],yaw,r*sqrt(edge*(2-edge)),K*1.476,phase*.927,.841*sqrt(edge)*(1-w.avoid),i*.427,21)
 }
}
