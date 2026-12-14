// An anamorphic hanging above the Silk Exchange. Cut the pattern in the
// weaver's view and shoot each pin up a ray from her eye. The warp is
// discontinuous in depth at the selvage of every strip.
const weaverEye=[143.13,19.698,-118.04],silkTop=27.68;
function wingPlane(s,back,u,v){
  // Fan from the shoulder to the hook on the tip of the forewing.
  let a,b;
  if(!back){
   let h=sin(u*PI*.5),c=cos(u*PI*.5);
   let x=.732-.311*h*h-.107*u+.105*sin(PI*u);
   let y=.411-.508*h-.096*sin(PI*u)+.038*cos(u*TAU);
   a=mix(.014+.016*(1-u),x,v)+.067*sin(v*PI)*u;
   b=mix(.152-.151*u,y,v)+(.105+.113*(1-u))*sin(v*PI)*(.989-u*1.08)
  }else{
   let l=.227+.177*cos(u*PI)+.094*sin(PI*u);
   let y=-.032-.266*sin(PI*.738*u)-.08*u+.036*cos(PI*u);
   a=mix(.021,l,v)-.015*sin(v*PI);
   b=mix(.013-.069*u,y,v)+.033*(1-u)*sin(v*PI)
  }
  return [s*a,b+.011]
 }
function shotSilk(){
 const [X,Y,Z]=weaverEye;
 const enamel=0x172336,gold=0xffc964,citrine=0xffeca4,ivy=0x0c6576;
 const paint=[0x156077,0x219f9e,0x62dcb9,0xf6c85c,0xf46932,0xd53546,0x7b2544];
 const aim=(a,b,t)=>[X-t,Y+.856*t*b,Z-.832*a*t];
 function pin(P,d=.0039){
  let [x,y,z]=P;
  let g=round((x-128)/1.62)*1.62+128;
  if(y<silkTop)rod(P,[g,silkTop,z],d,0xd9c385,4,d*.81,OAK)
 }
 function silkQuad(a,b,c,d,colour,u=1,v=1,off=0,H=0){
  shuttleInk(a,b,c,d,colour);
  quad(a,b,c,d,colour,27,u,v,1,1,40+off,H)
 }
 function scroll(a,b,t,d,dy){
  let p=aim(a,b,t);pin(p,.0054);
  for(let j=0;j<12;j++){
   let u=j/11;
   let q=aim(a+d*sin(u*2.41),b-dy*u,t-.47*u);
   rod(p,q,j===9?.063:.029,gold,6,j>=9?.046:.024,GILT);
   p=q
  }
  ball(...p,.062,.087,.067,citrine,8,6,12)
 }
 function fabric(s,back,count){
  for(let j=0;j<count;j++){
   let k=(j+.5)/count;
   // Silk is stretched around slightly bowed, skewed canes.
   let reach=back?4.16+roll(.1,5.72):4.76+roll(.1,9.758);
   if(j%4===0)reach=back?9.43:4.36;
   const plate=(ix,v)=>{
    let u=(j+ix)/count;
    let [a,b]=wingPlane(s,back,u,v*(1-.021*sin(ix*PI)));
    let t=reach+sin(PI*ix)*.139+sin(v*PI+j)*.231+.592*(v-.3);
    return aim(a,b,t)
   };
   let prev,q;
   let n=back?15:21;
   for(let i=0;i<=n;i++){
    let v=i/n;
    prev=q;q=[.019,.475,.98].map(x=>plate(x,v));
    if(!i){
     pin(q[0]);rod(q[0],q[2],.028,bronze,5,.028,GILT);continue
    }
    let x=k,y=(i-.5)/n;
    let at=y-.067*sin(k*PI*1.8);
    let c=back?paint[clamp(floor((1-y)*6.6),0,6)]:paint[clamp(floor(y*6.62),0,6)];
    if(!back){
     let r=hypot((x-.255)*4.6,(y-.691)*6.12);
     if(r<.992)c=r<.32?enamel:r<.53?0x76ebd3:r<.719?0x136986:r<.889?enamel:citrine;
     if(x<.07)c=0xd4493c;
     if(at<.242&&j%2)c=ivy
    }else{
     let r=hypot((x-.535)*3.888,(y-.637)*4.07);
     if(r<1)c=r<.34?enamel:r<.516?gold:r<.716?0xe36436:r<.932?0x9e2848:citrine
    }
    if(y>.91)c=enamel;
    if(i===n-1&&j%2===1)c=0xfeb643;
    if(i===n-3)c=back?0xe59633:0x8e2640;
    for(let l=0;l<2;l++)silkQuad(prev[l],prev[l+1],q[l+1],q[l],l?c:tint(c,.89),.5,-1/n,l*.5,(i-1)/n+1/n);
    rod(prev[0],q[0],.0195,j%3?enamel:gold,4,.0195,GILT);
    if(i===n){
     pin(q[j%2?2:0]);
     rod(q[0],q[2],.0223,gold,5,.0223,GILT);
     ball(...q[1],.049,.052,.044,citrine,6,4,12)
    }
   }
  }
 }
 for(let s of [-1,1]){
  fabric(s,0,17);fabric(s,1,12);
  let L,R;
  for(let j=0;j<=20;j++){
   let u=j/20,w=.008+.018*sin(PI*u)+.023*exp(-((u-.83)**2)/.009);
   let a=s*(.154+.118*sin(u*3.25+.33)+.065*u);
   let y=-.17-.304*u,t=5.991+u*.918;
   let l=aim(a-w,y,t),r=aim(a+w,y,t+.031);
   if(j){
    silkQuad(L,R,r,l,j===18?citrine:j>14?0xf88535:j%4?0x179996:gold);
    rod(L,l,.013,enamel,4);rod(R,r,.013,gold,4)
   }else pin(l);
   L=l;R=r
  }
  let a=aim(.013*s,.17,7.21);
  for(let j=1;j<=15;j++){
   let u=j/15,x=(.024+.169*(1-cos(u*1.54)))*s,b=.174+.178*sin(1.687*u);
   let p=aim(x,b,7.21-.29*u);
   rod(a,p,.0235,gold,6,.021,GILT);
   if(j>4)rod(p,aim(x+.035*s,b-.003*u,7.21-.29*u),.0155,0xffedab,4,.001,GILT);
   a=p
  }
  scroll(.193*s,.352,6.9,.033*s,.014)
 }
 // The body is a lacquered spindle. Each pair of eyes has its own glass bead.
 for(let j=0;j<11;j++){
  let u=j/10,r=.258*(.121+.84*sqrt(1-(u-.22)**2))*(1-.53*u);
  let p=aim(0,.158-.334*u,7.063);
  ball(...p,r*.792,r*.87+.061,r,j%2?enamel:0x874135,13,6);
  drum(p[0],p[1]-.04,p[2],r+.008,.047,12,gold,GILT);
  if(!j)for(let s of [-1,1])ball(p[0]+.151,p[1]+.098,p[2]+s*.145,.084,.093,.103,0xfee981,9,6,12)
 }
 pin(aim(0,.181,7.063),.014)
}
function dyeRacks(){
 const z=-118.04,mahogany=0x7c3926,indigo=0x233457,brass=0xf2b155;
 const west=126.38,east=139.34,belt=10.589;
 for(let s of [-1,1]){
  let Z=z+s*belt;
  for(let x of [west,east]){
   let y=land(x,Z);
   roundSolid(x,y-.43,Z,.523,silkTop-y+.49);
   frustum(x,y-.305,Z,.596,1.04,.451,9,0xd7986d,STONE);
   drum(x,y+.702,Z,.351,silkTop-y-.5,12,mahogany,OAK);
   for(let k=0;k<10;k++){
    let a=k*TAU/10;
    drum(x+.326*sin(a),y+.926,Z+.326*cos(a),.054,silkTop-y-2,5,k%2?0xd64d28:indigo,OAK)
   }
   for(let v of [y+.781,y+1.163,17.82,21.634,25.69,26.78,27.365]){
    drum(x,v,Z,.445,.161,12,indigo);
    drum(x,v+.121,Z,.472,.074,12,brass,GILT);
    drum(x,v-.016,Z,.471,.052,12,brass,GILT)
   }
   frustum(x,25.909,Z,.342,1.123,.741,12,mahogany,OAK);
   frustum(x,27.712,Z,.466,.671,.062,12,0xbe4c28,SLATE);
   ball(x,28.41,Z,.18,.231,.18,brass,9,6,GILT);
   let i=x===west?1:-1;
   for(let [u,v] of [[i,0],[0,-s]]){
    beam([x,23.57,Z],[x+u*3.51,27.143,Z+v*3.51],.231,mahogany,OAK);
    beam([x,25.39,Z],[x+u*2.073,27.143,Z+v*2.073],.192,brass,OAK);
   }
   lamp(x+i*.761,15.745,Z-s*.203,1.09);
   beam([x,15.313,Z],[x+.842*i,15.8,Z-.212*s],.146,indigo,OAK);
   beam([x,15.745,Z],[x+i*.87,15.745,Z-s*.218],.156,mahogany,OAK);
  }
  box((west+east)*.5,27.037,Z,14.119,.557,.472,indigo,OAK);
  box((west+east)*.5,27.397,Z,14.312,.096,.53,brass,GILT)
 }
 for(let j=0;j<=8;j++){
  let x=west+j*1.62;
  if(j===0||j===8){
   box(x,27.109,z,.324,.473,belt*2+1.705,mahogany,OAK);
   box(x,27.291,z,.375,.1,belt*2+1.767,brass,GILT)
  }
  rod([x,27.58,z-belt-.711],[x,27.58,z+belt+.711],.073,mahogany,6,.073,OAK)
 }
}
function dyersCourt(){
 tile(133,-118);dyeRacks();shadeBook.length=0;shotSilk();airingCourt()
}