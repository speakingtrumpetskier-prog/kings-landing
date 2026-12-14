// Flowering climbers use the same knots as the host oak. Darker, older
// wood clings to it, spring growth runs beyond the boughs and hangs down.
function woodSmoke(){
 const silks=[0xd36a48,0xf39d52,0xf0c361,0xffde8d,0xf7d5a1];
 const foliage=[0x4a642c,0x7c8a37,0x65793d,0x798445];
 const chestnut=0x81502a;
 function catkin(x,y,z,l,w){
  let b=roll(0,TAU);
  let p=t=>[x+.098*l*sin(b+2.6*t),y-l*t,z+.091*l*cos(b+2.6*t)];
  let prev=p(0);
  for(let j=1;j<=5;j++){
   let q=p(j/5);
   rod(prev,q,.012*(1-j*.086),0x987332,4,.007,OAK);
   if(j<3)curledLeaf(prev,b+j*2.36,-.721,roll(.127,.245),.071,pick(foliage),.613);
   prev=q
  }
  let n=ceil(l*10);b+=sin(l);
  for(let j=0;j<n;j++){
   let t=.23+j*.73/n,r=(1.33-.91*t)*w*roll(.82,1.16);
   let a=2.416*j+b;
   let c=tint(silks[clamp(floor(4.44*t+roll(-.911,.819)),0,4)],roll(.802,1.17));
   let stem=p(t);
   let Q=(s,d,u)=>plus(stem,[r*cos(a+s)*d,-u*r,r*sin(a+s)*d]);
   let V=Q(.01,.961,1.41),L=Q(-.393,1.04,.61),R=Q(.544,1.21,.69);
   let T=Q(0,1.429,.692);
   quad(stem,L,T,R,c,FOLIAGE);
   tri(L,T,V,tint(c,.977),FOLIAGE);
   tri(V,R,T,tint(c,1.117),FOLIAGE)
  }
 }
 for(let k=0;k<8;k++){
  let a=PI*k/4+.17;
  let len=roll(4.16,5.94);
  function node(i){
   let r=i*len*.25;
   let b=a+i*.087-.042+.049*sin(i*1.768);
   return [r*cos(b),[4.79,4.34,4.86,5.19,5.429][i]+.518*sin(k),r*sin(b)]
  }
  let P=node(0);
  for(let j=1;j<=4;j++){
   let Q=node(j);
   rod(P,Q,.171-j*.029,0x62351d,7,.153-j*.03,OAK);
   if(j>1){
    let h=a+.767*cos(j*2.317+k);
    let L=plus(Q,[.986*cos(h),.296+.214*sin(k),.786*sin(h)]);
    rod(Q,L,.041,chestnut,6,.019,OAK);
    for(let n=0;n<6;n++){
     let i=n/6,b=h+2.34*n,t=roll(.312,.799);
     let u=plus(times(Q,1-i),times(L,i));
     let v=plus(u,[cos(b)*t,roll(-.428,.343),sin(b)*t]);
     rod(u,v,.021,0x694424,4,.009,OAK);
     for(let j=0;j<6;j++){
      let c=tint(pick(foliage),roll(.794,1.318));
      curledLeaf(v,j*.99+b,roll(-.763,.361),roll(.207,.383),roll(.079,.178),c,.38)
     }
     if(n!==2)catkin(...v,roll(.581,min(2.467,v[1]-2.591)),roll(.069,.133))
    }
   }
   P=Q
  }
 }
 // A handful of petals in the cracks. Consistent as the camera turns.
 for(let j=0;j<327;j++){
  let a=roll(0,TAU),r=roll(4.056,7.03);
  let x=cos(a)*r,z=sin(a)*r;
  if(abs(z)>4.2&&abs(x)>3.63)continue;
  if(abs(x)>5&&abs(z)<1.65)continue;
  let d=roll(.022,.084),h=roll(.019,.028);
  let c=tint(pick(silks),roll(.673,.984));
  quad([x-d,h,z],[x+.03,h+.004,z+d*.53],[x+d,h+.018,z-.027],[x-.03,h,z-d*.61],c)
 }
}
