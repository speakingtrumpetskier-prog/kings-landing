// Branchlets and leaf sprays are true folded surfaces. Their close pass
// uses a private seed so a change in foliage never changes street layouts.
function twigLeaf(x,y,z,a,h,len,wide,c,stem=.055){
 let ca=cos(a),sa=sin(a);
 let from=[x,y,z],b=[x+len*ca*.422,y+h*.58+stem,z+len*sa*.422];
 let tip=[x+len*ca,y+h,z+len*sa];
 let m=plus(b,[0,stem*.246,0]),d=[-sa*wide,-stem*.164,ca*wide];
 tri(from,m,plus(b,d),tint(c,.94),FOLIAGE);
 tri(from,sub(b,d),m,c,FOLIAGE);
 tri(tip,plus(b,d),m,tint(c,1.12),FOLIAGE);
 tri(tip,m,sub(b,d),tint(c,1.026),FOLIAGE)
}
function branchSprays(x,y,z,c,k,heart){
 fixed(35118+k*464+round(31*ox+oz*127),()=>{
  // A skirt of upright sprays breaks up the large silhouette shapes.
  for(let i=0;i<(heart?51:27);i++){
   let a=i*2.3999,dy=roll(-.927,.935),b=sqrt(1-dy*dy),r=roll(1.13,1.407);
   let p=[x+r*b*cos(a),y+r*dy,z+r*b*sin(a)],tone=tint(c,(1.119+.249*dy)*roll(.773,1.226));
   let q=[p[0]-.295*cos(a),p[1]-.175,p[2]-.295*sin(a)];
   if(i%4===1||heart&&i%2===0){
    rod([x,y-.263,z],q,.022,0x4d3822,4,.012);
    rod(q,p,.019,0x4d3822,4,.006)
   }
   for(let j=0;j<5;j++){
    let s=a+(j-2)*.827;
    let X=mix(q[0],p[0],(j+1)*.19),Z=mix(q[2],p[2],(j+1)*.19);
    twigLeaf(X,mix(q[1],p[1],j*.25),Z,s,roll(-.229,.244)+.142*dy,roll(.213,.437),roll(.071,.149),tint(tone,roll(.848,1.31)),.048)
   }
  }
 })
}
function rootCrown(heart){
 fixed(round(6331+ox*63.7-oz*27.2),()=>{
  for(let j=0;j<9;j++){
   let a=j*2.395,r=roll(.51,.97);
   let c=heart?0x69533d:0x53402c;
   let p=[.229*cos(a),roll(.29,.97),.229*sin(a)],q=[.446*cos(a),.13,.446*sin(a)];
   rod(p,q,.097,c,5,.152,OAK);
   rod(q,[r*cos(a-.11),-.053,r*sin(a-.11)],.164,c,6,.028,OAK);
   rod([.336*cos(a),.105,.336*sin(a)],[.246*cos(a+.143),1.817,.246*sin(a+.143)],.044,tint(c,1.08),4,.023,OAK)
  }
 })
}
function oracleOak(){
 fixed(10711,()=>{
  // Wild roses at the base of the tree, climbing vine, bark scars and acorns.
  detail(2,()=>{
   for(let i=0;i<94;i++){
    let a=2.379*i,r=roll(1.556,3.359);
    let x=r*sin(a),z=r*cos(a);
    grassClump(x,.519,z,roll(.48,1.16));
    for(let j=0;j<4;j++)twigLeaf(x,.537,z,a+j*1.617,roll(.16,.37),roll(.127,.349),.067,pick([0x465529,0x335330,0x72833b]));
    if(i%3===0){
     let h=roll(.77,1.04),p=[x,h,z];
     rod([x,.528,z],p,.013,0x527234,5);
     for(let j=0;j<5;j++)twigLeaf(...p,j*1.257,.034,.072,.035,i%2?0xd8483d:0xf3e6b8,.021);
     ball(x,h+.025,z,.044,.028,.043,carpGold,5,4)
    }
   }
   for(let k=0;k<4;k++){
    let u=i=>i*.071+1.39*k,pt=i=>{let r=.832-.0121*i;return [r*cos(u(i)),.762+i*.131,r*sin(u(i))]};
    for(let i=0;i<44;i++){
     let p=pt(i);rod(p,pt(i+1),.032,0x403f23,5,.027);
     twigLeaf(...p,u(i)+.854*(i%2?1:-1),-.08,roll(.181,.273),.096,pick([0x61652b,0x5f762e,0x307041]));
     if(i%4===1)for(let j=0;j<4;j++){
      ball(p[0]*1.164+.06*sin(j*1.49),p[1]-.043*j,p[2]*1.164+.048*cos(j*1.389),.047,.057,.047,pick([0x61283c,0x9a2b29,0x72364d]),6,4)
     }
    }
   }
   for(let k=0;k<8;k++){
    let a=PI*k/4+.17,d=roll(3.9,6.18);
    let pt=j=>[cos(a+.132*j)*j*d*.333,[4.95,4.194,4.849,6.524][j]+.621*sin(k),sin(a+.132*j)*j*d*.333];
    for(let j=0;j<3;j++)rod(pt(j),pt(j+1),.39-.101*j,0x74573c,8,.312-.128*j,OAK);
    for(let l of [-1,1]){
     let q=pt(2),r=[q[0]+cos(a+.911*l)*1.565,q[1]-.238,q[2]+sin(a+.911*l)*1.565];
     rod(q,r,.174,0x77533c,6,.052,OAK);
     for(let i=0;i<18;i++){
      let b=i*2.453,h=r[1]+roll(-.311,.461),x=r[0]+.47*cos(b),z=r[2]+.47*sin(b);
      rod(r,[x,h,z],.036,0x614c30,4,.012);
      for(let n=0;n<6;n++)twigLeaf(x,h,z,n*1.144,roll(-.276,.261),.39,.125,pick([0x5b7128,0x868737,0x9d9436]))
     }
    }
   }
  })
 })
}
function pondLife(){
 if(dd(cam.x,cam.z,216,53)>34**2||abs(cam.y-54)>21)return;
 let night=sunpresets[day].dark>.673;
 // Winged visitors during the day. In the evening the fireflies come out.
 for(let i=0;i<(night?46:17);i++){
  let q=time*(.26+.12*sin(i*5.946))+i*2.381;
  let r=2.671+1.13*sin(i)+.372*sin(q*2.6),x=216+r*sin(q),z=53+r*cos(q),y=53.643+.413*sin(4*q)+.364*sin(i+3.22*q);
  if(night){
   let pulse=.033*(.53+.469*cos(i+time*2.653));
   if(pulse<.008)continue;
   let M=pose(null,x,y,z);
   for(let k=0;k<9;k++)M[k]*=pulse;
   instance(animal('glow worm',()=>ball(0,0,0,.73,1,.73,0xffd679,6,4,FIRE)),M)
  }else{
   let M=pose(null,x,y,z,q+PI/2,-.31*cos(q*4),.158*sin(i*3+q*2.69));
   if(i>5){
    let h=fract(.143*time+i*.281);
    M[10]=53.058+6.316*(1-h);M[9]+=.71*sin(i+time*1.624);
    instance(animal('yellow leaf'+i%2,()=>twigLeaf(0,0,0,0,-.053,.196,.076,i%2?0xdc8920:0xbeb857,.043)),pose(M,0,0,0,h*4.15,0,sin(q*5.71)*1.87));
    continue
   }
   instance(animal('moth',()=>ball(0,0,0,.009,.013,.062,0x352422,6,3)),M);
   for(let s of [-1,1]){
    const wing=animal('mothwing'+s+i%3,()=>{
     const c=[0xe6892b,0x58a6b7,0xf9dea1][i%3];
     ball(.06*s,0,.037,.057,.009,.061,0x342723,8,4);
     ball(.056*s,.004,.037,.049,.009,.052,c,8,4);
     ball(.034*s,0,-.019,.036,.008,.043,c,8,4);
     for(let j=0;j<3;j++)ball(s*(.092-.019*j),.008,.049+.013*j,.008,.004,.009,cream,6,3)
    });
    instance(wing,pose(M,0,0,0,0,0,s*(.317+.909*sin(38*time+13*i))))
   }
  }
 }
 drawCarpPool()
}
let feedTime=-1000;
function drawCarpPool(){
 if(dd(cam.x,cam.z,224.82,53)>18**2)return;
 let t=time-feedTime;
 const y=52.726;
 for(let i=0;i<8;i++){
  const f=time*(.257+.054*cos(i*23))+i*2.399,n=.812+.128*i;
  const pt=k=>{
   let a=f+k,m=smooth(i*.171,2.839+i*.187,t)*(1-smooth(6,10.917,t));
   let dist=(.257+.054*cos(i*23))*t,u=angular(-.187+.499*cos(i*2.348)-a+dist)-dist;
   a+=u*m;let r=mix(n+.142*sin(f*2.34+i),1.286+.314*sin(i*46),m);
   return [224.82+r*sin(a),y+.012+.018*sin(a+6.1*time+i),53+r*cos(a)]
  };
  let p=pt(0),M=pose(null,...p,f+PI/2,.027*sin(1.38*time+i));
  let c=[0xc74318,0xf8d898,0x80352c,0xdf7f2b][i%4];
  instance(animal('goldfish'+c,()=>{
   ball(0,-.024,0,.078,.087,.196,c,10,6);
   ball(0,-.034,.144,.069,.068,.084,c,9,6);
   for(let s of [-1,1]){
    ball(.052*s,.005,.164,.014,.014,.014,ink,6,4);
    tri([0,0,.071],[s*.143,-.012,-.062],[s*.058,-.008,-.131],carpGold)
   }
   ball(.011,.046,.03,.049,.021,.048,cream,7,3);
   tri([0,.049,.06],[0,.094,-.102],[0,.014,-.121],c)
  }),M);
  instance(animal('gilt tail',()=>{
   tri([0,0,0],[.098,.028,-.141],[0,.01,-.098],0xe99127);
   tri([0,0,0],[-.098,.028,-.141],[0,.01,-.098],0xf0b43b)
  }),pose(M,0,.002,-.146,.81*sin(time*8.1+i)))
 }
 for(let i=0;i<19;i++){
  let u=t-.048*i;if(u<0||u>5.8+.07*i)continue;
  let x=224.56+.67*sin(i*2.381),z=54.311+.346*cos(i*4.741)+.051*u;
  let h=.877-4.19*u*u;
  instance(animal('crumb',()=>ball(0,0,0,.027,.029,.034,cream,5,3)),pose(null,x,y+.011+max(0,h),z+max(h,0),i))
 }
}
function offerCrumbs(t){
 storyPanel('The Godswood','A crust of bread',t.text,[
  ['Feed the fish',()=>{feedTime=time;resumeGame();notify('The fish are coming','Look down into the pool.');if(ac)burst(ac.currentTime+.51,1356,.214,.064)}],
  ['Leave the crust for the birds',resumeGame]
 ])
}
