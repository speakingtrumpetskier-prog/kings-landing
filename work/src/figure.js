// Two-bone walking and reach targets. The contact part of the gait advances by
// the actual travelled distance. A stationary heel therefore stays under load.
function gaitAt(o,s,phase,weight){
 const A=o.look;
 const cycle=fract(phase/TAU+.25),footfall=.54;
 const walking=cycle<footfall,b=clamp((cycle-footfall)/(1-footfall));
 let full=1.2013*footfall*.5/A.size;
 // Hermite return path, matching the velocity on both sides of toe-off.
 let along=walking?full*(1-2*cycle/footfall):full*(-1+2*b*b*(3-2*b))-1.2013*(1-footfall)*b*(1-b)*(1-2*b)/A.size;
 let roll=walking?-.188*(1-smooth(0,.133,cycle))+.318*smooth(.391,footfall,cycle):.318+.408*sin(PI*b)-.506*smooth(.18,.93,b);
 let lift=walking?0:.12*sin(PI*b)**1.29;
 let rest=(o.route?.037:.069)*s*((o.id%2)*2-1);
 along=mix(rest,along,weight);
 let landing=weight*(lift+max(0,.146*sin(roll))+.051*max(0,-sin(roll)));
 return [along,landing,roll*weight]
}
function groundedStride(o,root,s,phase,walk,dy,near){
 let A=o.look,[z,lift,angle]=gaitAt(o,s,phase,walk);
 let x=s*(A.gown?.085:.094)*(1.067-.169*walk);
 let terrain=0;
 if(walk>.11&&near&&o.route&&!o.route.height&&!o.route.watch){
  let xx=o.x+A.size*(x*cos(o.a)+z*sin(o.a)),zz=o.z+A.size*(z*cos(o.a)-x*sin(o.a));
  terrain=clamp(floorAt(xx,zz,o.y+.47)-o.y,-.169,.178)*walk/A.size
 }
 let rise=.878+dy-.092-lift-terrain;
 const a=.424,b=.359;
 let norm=hypot(z,rise);
 let k=clamp((norm*norm-a*a-b*b)/(2*a*b),-.891,.9997);
 let knee=Math.acos(k),hip=-atan2(z,rise)-atan2(b*sin(knee),a+b*cos(knee));
 let thigh=pose(root,x,.878,0,0,hip,.012*s);
 let shin=pose(thigh,0,-a,0,0,knee);
 // Keep the foot level through mid-stance, then unroll through the ball.
 let shoe=pose(pose(shin,0,-b,0,s*(.056+(1-walk)*.095),angle-knee-hip),0,b,0);
 return [thigh,shin,shoe]
}
function localSegment(p,q,axis){
 let up=unit(sub(p,q)),right=unit(cross(up,axis)),fwd=cross(right,up);
 return right.concat(up,fwd,p)
}
function followBone(parent,child){
 let B=[];
 for(let k=0;k<12;k+=3)for(let t=0;t<3;t++)B.push(parent[t]*child[k]+parent[t+3]*child[k+1]+parent[t+6]*child[k+2]+(k===9?parent[9+t]:0));
 return B
}
function aimedArms(A,s,upper,point,pole,palm){
 const origin=[s*(A.woman?.181:.203)*A.build,1.355,.002],to=sub(point,origin);
 const reach=clamp(hypot(...to),.107,.634),axis=unit(to);
 const mid=times(axis,(reach*reach+.3*.3-.344*.344)/(2*reach));
 const tangent=unit(sub(pole,times(axis,dot(axis,pole))));
 const elbow=plus(origin,plus(mid,times(tangent,sqrt(max(.001,.09-dot(mid,mid))))));
 const near=localSegment(origin,elbow,[0,0,1]);
 const hand=localSegment(elbow,point,palm);
 return [followBone(upper,near),followBone(upper,hand)]
}
function playLute(A,s,upper,phase){
 const lute=pose(null,.052,1.111,.274,0,-.162,.854);
 let measure=phase+time*(A.tempo||1);
 let point=s<0?pose(lute,-.016,.345+.069*sin(measure*2.4),.127).slice(9):pose(lute,.029*sin(measure*14.4),.066+.023*cos(measure*6.2),.164).slice(9);
 let normal=s<0?[0,.67,1]:[-.57,.69,.35];
 return aimedArms(A,s,upper,point,s<0?[-.48,-.82,.373]:[1,-.56,.2],normal)
}
function flexSpine(o,root,walk,f,breath,sway){
 const role=o.role,age=o.look.age;
 const posture=o.look.guard?-.019:age===4?.059:role==='Porter'?.09:.007;
 const weight=.021*sin(time*.637+o.id*3)*(1-walk);
 let hip=pose(root,weight+.019*walk*sin(f+.13),.96+.004*breath,0,-.114*walk*sin(f)+.026*sway,.012*sway+.049*walk+posture,.009*breath+.031*walk*cos(f+.21)+weight*.97);
 return pose(hip,0,-.96,0)
}
function regard(o,upper,turn,attention,speaking,breath,sway){
 let focus=o.focus,working=o.act==='forge'||o.role==='Minstrel';
 let tilt=0;
 if(attention){
  let dy=cam.y-o.y-o.look.size*1.607;
  tilt=-clamp(atan2(dy,hypot(cam.x-o.x,cam.z-o.z)),-.351,.338)*attention*.82
 }
 if(rally&&!focus&&!o.aimHand&&dd(o.x,o.z,-15,162)<110)tilt-=clamp((rally.p[1]-o.y-1.552)*.129,-.116,.289);
 if(o.aimHand&&!focus)tilt+=.27*o.aimHand.weight;
 if(o.id===38&&!focus)tilt+=.337-.083*breadStroke();
 if(working&&!focus)tilt+=.172+.039*breath;
 if(o.greeting&&!focus)tilt+=.183*passingNod(o)*max(0,sin((earClock-o.greeting?.start||0)*5.57));
 const speechTime=time*o.tempo+o.phase;
 if(speaking)tilt+=.044*sin(speechTime*5.42+sin(speechTime*2.3))+.019*cos(speechTime*9.06);
 return pose(upper,0,1.468,.004+o.look.age*.0017,turn*attention*.737+(focus?.028:.087)*sway,tilt+.029*breath,.031*sway+.017*sin(speechTime*1.43))
}
function everydayGesture(o,s,walk,f,load,speaking,sway){
 let busy=o.act,hand=o.id%6===0?-1:1,t=time*o.tempo+o.phase*2;
 if(load)hand=1;
 let a=0;
 if(o.focus){
  let main=s===hand;
  let gest=max(0,sin(t*2.6+.37*sin(3*t)));
  a=main?(speaking?.264+.293*gest:.092):.034+.078*cos(t);
  if(o.look.guard)a*=.67;
 }else if(busy==='forge'&&s>0)a=.99+.83*sin(time*4.5);
 else if(busy==='sell'&&!o.off)a=.303+.23*sin(time*1.97+o.phase+s);
 else if(walk<.13&&!o.look.guard&&s>0)a+=.43*max(0,sin(time*.77+o.id)-.37);
 if(!o.focus&&!load&&o.yieldAt>time&&s===1)a+=.988*smooth(.03,.54,o.yieldAt-time);
 if(rally&&rally.stage==='fine'&&s>0&&!o.focus&&!o.aimHand&&dd(o.x,o.z,-15,162)<125){
  a+=.918*max(0,sin(rally.since*1.283-.1*o.tempo))
 }
 if(o.greeting&&s>0&&!o.look.guard)a+=.739*passingNod(o);
 const free=s===hand?1:-1;
 let shoulder=walk*.349*sin(f)-.014-a+free*.041*sway;
 let elbow=-.212-.173*walk-a*1.72-abs(sway)*.065;
 let side=.099+.031*sway+.069*a+.017*free;
 return [shoulder,elbow,side]
}

// Defer a wave of close rebuilds across frames in busy squares. Never defer
// dialogue, a photograph, a benchmark view, or somebody directly in front.
let fittedThisFrame=0,clothesFrame=-1;
function detailForPerson(o,dist){
 const close=[3.55,5.75,8.7,12.8][quality],mid=[15,23,32,43][quality];
 let d=dist*clamp(cam.fov/66,.42,1.24),ready=rigCache.has(o.id*3);
 if(fitters.on&&mode==='walk'&&!qa&&!lens&&!o.focus&&o!==heldFocus){
  const base=o.id*3,near=d<close*(ready?1.116:1)||pressed('KeyZ')&&d<13;
  if(near&&ready)return 0;
  if(near||d<mid){
   if(near)askFitting(o,0,d+3);
   if(rigCache.has(base+1))return 1;
   if(ready)return 0;
   askFitting(o,1,d);
   if(dist<1.57)return 1;
  }
  return 2
 }
 if(o.focus||o===heldFocus||d<1.97||d<close*(ready?1.116:1)||pressed('KeyZ')&&d<13){
  if(ready||o.focus||o===heldFocus||d<1.97||lens||qa||mode!=='walk')return 0;
  if(clothesFrame!==frameNo){clothesFrame=frameNo;fittedThisFrame=0}
  if(fittedThisFrame++<(quality===3?2:1))return 0
 }
 return d<mid?1:2
}
