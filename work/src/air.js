// A separate depth-tested translucent batch keeps the masonry and crowd on the opaque pass.
let clouds=null,dropMesh=null,emberMesh=null;
function eddies(){
 vapour.clear();
 if(!clouds){
  clouds=model(()=>ball(0,0,0,.99,.91,.96,0xc1b7ad,7,5,SMOKE));
  dropMesh=model(()=>ball(0,0,0,.019,.055,.018,0xaed9de,4,3,GILT));
  emberMesh=model(()=>ball(0,0,0,.012,.029,.012,0xff7f19,4,3,FIRE))
 }
 let i=0;
 for(let o of effects){
  let [x,y,z]=o.p,l=dd(x,z,cam.x,cam.z)+(y-cam.y)**2,n=i++;
  if(o.type==='steam'){
   if(l>19**2)continue;
   for(let j=0;j<6;j++){
    let u=fract(time*.492+j/6),M=pose(null,x+.091*sin(u*8.32),y+1.033*u,z+.086*cos(u*7.4+j),u*2.54);
    for(let k=0;k<9;k++)M[k]*=.124+.166*u;
    let index=vapour.n;instance(clouds,M,vapour);
    for(let k=index;k<vapour.n;k++)vapour.b[k*28+27]=89*clamp(1-u)
   }
  }else if(o.type==='chimney'){
   if(quality===0||l>190**2||!characterVisible({x,y:y+2,z},9))continue;
   for(let j=0;j<5;j++){
    let u=fract(time*.139+n*.1821+j*.2),m=sin(3.27*u+n*23.4),k=.31+.91*u;
    let M=pose(null,x+u*(u*3.12+sin(5.46*u+n)*.737),y+u*5.79,z+.52*m*u+.47*u,n+time*.27,m);
    for(let i=0;i<9;i++)M[i]*=k;
    let index=vapour.n;
    instance(clouds,M,vapour);
    for(let k=index;k<vapour.n;k++)vapour.b[k*28+27]=135*clamp(1-u)*smooth(0,.081,u)
   }
  }else if(o.type==='cataract'&&l<32**2){
   const A=cos(o.a),B=sin(o.a);
   for(let j=0;j<(l<169?11:4);j++){
    let u=fract(time*(1.56+.334*cos(j*47+n))+j*.419+n*.544),d=u*o.force*(.241+.181*sin(3*j+n));
    let f=sin(7*j+3*n)*o.width*.627,v=o.force*(.749+.257*sin(n+j*2.37))*u*(1.-u);
    let M=pose(null,x+f*A+d*B,y+v,z+d*A-f*B,o.a,u*PI);
    for(let i=0;i<9;i++)M[i]*=.74+.529*(1.-u);
    instance(dropMesh,M)
   }
  }else if(o.type==='water'&&l<26**2){
   let s=o.size||1;
   for(let j=0;j<33;j++){
    let a=j%6*PI/3+.04*sin(j),u=fract(time*.97+.1971*j),d=s*(1.36+u*.91);
    instance(dropMesh,pose(null,x+sin(a)*d,y+s*(1.11+.57*u-2.17*u*u)+.051*sin(j),z+cos(a)*d,a,u*PI*.5))
   }
  }else if(o.type==='coal'&&l<23**2){
   for(let j=0;j<6;j++){
    let a=2.36*j+n,u=fract(.98*time+n*.917+j*.17),d=(.06+.46*u)*o.size;
    if(u>.83+.14*sin(n+j))continue;
    instance(emberMesh,pose(null,x+sin(a+u*4.2)*d+u*.34,y+o.size*u*(1.1+.51*sin(n+j)),z+cos(a+u*3.6)*d,a,u*.44))
   }
  }
 }
 for(let s of treasures){
  if(s.extra!=='votive'||!litAltars.has(s.title)||dd(cam.x,cam.z,s.x,s.z)>46**2)continue;
  let a=atan2(-164-s.x,-31-s.z),x=s.x+sin(a)*.09,z=s.z+cos(a)*.09;
  drum(x,s.y-.439,z,.069,.48,9,ivory);frustum(x,s.y+.04,z,.073,.24,.001,7,0xffb456,FLAME)
 }
}
