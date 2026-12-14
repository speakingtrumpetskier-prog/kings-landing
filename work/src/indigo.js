// Cloth over the street is the finished work. In the two booths below,
// one dyer airs the cloth while her neighbour measures the finished rolls.
const madderLine=[0x6e1835,0xbb353c,0xf39641,0xf4cd7a,0xeee0b3,0x6b7d5a,0x908b50];
const indigoLine=[0x22294a,0x1d4368,0x186e84,0x1d9296,0x70bdab,0xc8dcba,0xf2cf81];
let indigoWoman,printMan;
function airingCourt(){
 const lacquer=0x463035,ray=0xe7af49;
 // Marks from carts, drain runnels and the tiled rules on which bolts
 // are measured. The latter are laid to the slope of the yard.
 for(let s of [-1,1]){
  let z=-118.04+s*5.521;
  for(let j=-11;j<=34;j++){
   let x=130+j*.287;
   const c=(s===1?madderLine:indigoLine)[floor((j+11)*.149)];
   groundInk([[x,z],[x+.28,z],[x+.28,z+.255*s],[x,z+.255*s]],c,FLAGS,.038);
   if((j+11)%3===0)groundInk([[x,z],[x-.046,z],[x-.046,z-.193*s],[x,z-.193*s]],powderMarble,FLAGS,.039)
  }
 }
 at(135.713,0,-118.04,0,()=>{
  const n=54;
  enamelRing(0,0,3.617,3.744,[seaGlass,seaGlass,powderMarble],108,.038);
  enamelRing(0,0,3.342,3.416,0x526066,n,.036);
  enamelRing(0,0,1.287,1.489,[rubyTile,seaGlass,0xb77639],n,.034);
  enamelRing(0,0,.93,1.138,0xd39d5d,n,.031);
  for(let j=0;j<18;j++){
   let c=(j%2?indigoLine:madderLine)[floor(j*.331)];
   const p=(i,d)=>[d*sin(i*TAU/18),d*cos(i*TAU/18)];
   let a=p(j,1.571),b=p(j+.103,2.612),d=p(j+.652,3.286),e=p(j+.654,2.497);
   groundInk([a,b,d,e],c,FLAGS,.034);
   groundInk([a,p(j+.451,2.428),d,e],0xe1bb77,FLAGS,.035);
   groundInk([p(j,.318),p(j+.73,.85),p(j+.46,.92)],0xa86954,FLAGS,.038)
  }
 });
 for(let s of [-1,1]){
  let z=-118.04+s*8.61;
  at(135.713,12,z,s===-1?0:PI,()=>{
   let colours=s===-1?indigoLine:madderLine;
   // The open side faces the exchange. Loaded cords pull the canopy into
   // cusps. Each section of the valance has two borders and weighted ends.
   for(let a of [-1,1]){
    for(let b of [-1,1]){
     let x=2.384*a,z=1.562*b;
     roundSolid(x,-.03,z,.099,3.62);
     drum(x,-.286,z,.078,4.31,8,lacquer,OAK);
     lathe(x,3.817,z,[[0,.073],[.12,.14],[.197,.071],[.345,.101],[.5,0]],10,ray,GILT);
     for(let h of [.12,.327,1.644,2.893,3.095,3.316,3.69])drum(x,h,z,.104,.044,9,ray,GILT);
     beam([x,2.76,z],[x-.993*a,3.47,z],.089,ray,OAK);
     beam([x,2.948,z],[x,3.519,z-.787*b],.098,0xad7344,OAK);
     if(b===1){
      let L=x-.477*a;
      rod([L,2.61,z],[L,3.497,z],.013,brass,5);
      lamp(L,2.119,z,.973)
     }
    }
    rod([2.381*a,3.592,-1.728],[2.381*a,3.592,1.737],.081,lacquer,7,.081,OAK);
    beam([-2.609,3.506,1.56*a],[2.609,3.506,1.56*a],.11,oak,OAK)
   }
   function cloth(k,j){
    let x=5.623*k-2.8115,z=-2.174+4.256*j;
    let y=3.816+.67*(1-j)-.182*j*j-.361*sin(k*PI)+.13*sin(6.284*k+.48*j)+.038*cos(k*22*PI);
    return [x,y,z]
   }
   for(let i=0;i<22;i++){
    let l=i/22,r=(i+1)/22;
    let c=colours[(i<11?floor(i*.541):floor((21-i)*.541))];
    for(let j=0;j<9;j++){
     let a=j/9,b=(j+1)/9;
     quad(cloth(l,a),cloth(r,a),cloth(r,b),cloth(l,b),j===7?ray:i%2?c:tint(c,1.13),j>6?0:TWILL,.11,.19)
    }
    let p=cloth(l,1),q=cloth(r,1),d=.294+.103*cos(i*PI);
    let a=plus(p,[0,-d,.014]),b=plus(q,[0,-d,.014]);
    quad(p,q,b,a,c,TWILL,.75,.69);
    let V=plus(times(plus(a,b),.5),[0,-.129,0]);
    tri(a,b,V,ray);rod(a,b,.019,ray,4);rod(V,plus(V,[0,-.099,0]),.021,ray,5,.006,GILT);
    if(i%2===1)ball(...V,.032,.035,.031,0x53726f,6,4,13)
   }
   // Two deep rails stagger samples rather than creating a single false wall.
   for(let j=0;j<10;j++){
    let x=(j-4.5)*.466,z=-1.393+(j%2)*.296;
    let c=colours[j%7],len=1.72+roll(0,1.37);
    rod([x-.229,3.352,z-.191],[x+.233,3.352,z-.191],.048,0x784b29,8,.048,OAK);
    for(let k=0;k<11;k++){
     let p=k/11,q=(k+1)/11;
     let P=(i,u)=>[x+i*.207+.0178*sin(u*9.+i),3.443-u*len,z+.173*sin(PI*u+.743)+.062*cos(u*9.+i*.781)];
     let m=k===1||k===9?ray:k===8?colours[(j+2)%7]:c;
     for(let n=-1;n<=0;n++)quad(P(n,p),P(n+1,p),P(n+1,q),P(n,q),m,TWILL,.143,.157)
    }
    rod([x-.235,3.48,z],[x+.235,3.48,z],.046,bronze,7,.046,GILT);
   }
   solid(0,-.245,-1.29,4.715,3.948,.491);
   // Table of finished bolts, resist samples, paste and little copper dies.
   light(.22,2.433,.414,3.534,[1.63,.961,.555],false);
   table(1.477,-.03,.973,1.583,.821,.87);
   for(let y=0;y<4;y++){
    let h=.836+y*.062;
    let c=colours[6-y];
    box(1.861,h,1.084,.661,.062,.463,c,BROCADE);
    rod([1.531,h+.031,1.319],[2.173,h+.031,1.319],.032,c,8,.032,TWILL);
    for(let x of [1.577,1.626])box(x,h,1.312,.019,.058,.096,ray,GILT)
   }
   for(let j=0;j<6;j++){
    let x=.891+(j%3)*.202,z=.871+floor(j/3)*.251;
    dripKnot(x,.837,z,.164+.106*sin(j*.677),colours[(j+3)%7])
   }
   for(let side of [-1,1]){
    let x=2.16*side;
    for(let j=0;j<5;j++){
     let z=-.691+j*.233;
     let h=1.446+.352*sin(j*4.317+side);
     let top=[x-.183*side,h,z-.259];
     rod([x,.014,z],top,.142,colours[(j+1)%7],9,.146,TWILL);
     rod(top,plus(top,[0,.042,0]),.149,0xffdeb1,10,.139,0,3);
     rod(top,plus(top,[0,.069,0]),.048,lacquer,8,.046,OAK,3);
     for(let u of [.35,.73]){
      rod(plus(times([x,0,z],1-u),times(top,u)),plus(times([x,0,z],.973-u),times(top,u+.027)),.153,brass,9,.152,GILT)
     }
    }
    solid(x-.079*side,-.122,-.207,.549,1.859,1.441)
   }
   if(s===-1){
    // Yellow in the vat, blue in the air. A shallow bath for the sample,
    // larger pots for an entire bolt.
    indigoVat(0,1.207,.569,.76,0x777134,true);
    indigoVat(-1.21,1.144,.479,.853,0x1e3349,true);
    indigoVat(-1.932,1.253,.266,.612,0x9c6525,false);
    rod([-1.21,.803,1.16],[-1.53,1.328,1.059],.044,0x422126,9,.044,OAK);
   }else{
    at(-.718,0,1.172,0,()=>{
     table(0,-.024,0,2.572,.924,.898);
     box(0,.861,0,2.498,.036,.902,0x964537,OAK);
     // Hang a long figured skirt off the outside of the counter.
     for(let k=0;k<21;k++){
      let skirt=(u,r)=>{
       let x=(u/21-.5)*2.302,f=.018*cos(u*3.16)+.036*sin(u*1.336);
       return [x,.904-.63*r-f*r*.593,.469+f*.581+.143*r*r]
      };
      for(let j=0;j<7;j++){
       let a=j/7,b=(j+1)/7;
       let col=j===1||j===5?ray:k%4===1?0xc14c34:0x8b2031;
       quad(skirt(k,a),skirt(k+1,a),skirt(k+1,b),skirt(k,b),col,BROCADE,.121,.112)
      }
      if(k%2)rod(skirt(k,1),plus(skirt(k,1),[0,-.138,0]),.011,ray,4,.023,GILT);
      quad([k/21*2.302-1.151,.9,-.41],[(k+1)/21*2.302-1.151,.9,-.41],skirt(k+1,0),skirt(k,0),0xe3b673,BROCADE,.149,1)
     }
     for(let j=0;j<3;j++)drum(-.86,.902,.318-.256*j,.109,.105,8,[0x314348,0xb15028,0x75364f][j],TWILL);
     dripKnot(.911,.906,.139,.188,colours[1])
    })
   }
   crate(1.577,-.07,-.629,.716,true);
   pot(1.529,.469,-.651,.958);
  })
 }
}
function indigoVat(x,z,r,h,c,tall){
 at(x,-.031,z,0,()=>{
  roundSolid(0,0,0,r+.042,h+.064);
  for(let j=0;j<22;j++){
   let a=j*TAU/22,b=(j+.991)*TAU/22;
   let p=(u,y,d)=>[sin(u)*d*r,y*h,cos(u)*d*r];
   let top=c===0x777134?tint(0x5b371f,roll(.7,1.25)):0x80451d;
   quad(p(a,0,.804),p(b,0,.804),p(b,1,1),p(a,1,1),tint(0xa07446,roll(.74,1.19)),OAK);
   quad(p(a,1,.927),p(a,1,1),p(b,1,1),p(b,1,.927),cream,OAK);
   quad(p(b,.71,.898),p(a,.71,.898),p(a,1,.927),p(b,1,.927),top,OAK)
  }
  for(let y of [.096,.268,.829,.956])loop(0,h*y,0,r*(.814+.194*y),.026,0x674532,22,GILT);
  drum(0,h-.136,0,.918*r,.073,24,c,GILT);
  for(let i=0;i<(tall?48:15);i++){
   let a=i*2.391,R=(.782+roll(-.189,.059))*r,d=roll(.009,.044);
   ball(R*sin(a),h-.068,R*cos(a),d,d*.361,d,blend(c,0xddcb89,roll(.14,.632)),5,3,GILT)
  }
 },1)
}

function dyersIn(){
 fixed(2890022,()=>{
  indigoWoman=resident(135.713,12,-126.385,0,'Indigo dyer','Myrna Thorne',[
   'Give it a moment. See where the air’s caught it? There, at the very top. Now look at the bottom.',
   'What else have you dyed?',
   'The thread on Ellyn’s frame. Her father went blind when she was little. They made a game of describing colours to each other. Blue was the cold side of the pillow.',
   'The Loom Room'
  ],{template:313,key:733,age:3,woman:true,hat:0,beard:false,gown:true,apron:true,rich:false,skin:0x9e6543,hair:0x241916,cloth:0x234e68,trim:0xb5dbca,shoes:0x54362b,size:.993,build:1.04,pack:false,braid:1},'sell');
  printMan=resident(136.229,12,-109.689,PI,'Cloth printer','Dorren Thorne',[
   'Look at the mark I’ve put on that bolt. Small enough to go under your thumb.',
   'Where do the crooked ones go?',
   'On the back. My wife can turn out blue cloth on both sides, so I have two chances. You’ll find her just across the yard.',
   'The Dyers’ Court'
  ],{template:414,key:806,age:2,woman:false,hat:2,beard:true,gown:false,apron:true,rich:false,hair:0x491e0f,skin:0xcb9168,cloth:0x974532,trim:0xedb452,shoes:0x31251e,size:1.025,build:1.07,pack:false},'sell')
 })
}
function bathHeight(t){
 return smooth(1.214,3.542,t)*smooth(10.116,8.829,t)
}
function dipStyle(o){
 let dip=o===indigoWoman;
 let t=(time+.08)%11.342;
 let rise=bathHeight(t);
 let idle=o.focus;
 if(idle)rise=0;
 let y=.867+.586*rise;
 let z=.485-.138*rise+.026*cos(t*4.423);
 let ripple=.267*(1-rise)*sin(t*4.442);
 return {t,y,z,rise,tilt:.31*(1-rise),angle:ripple*.249}
}
function dyerGrip(s,q){
 return [135.713+s*.221,12+q.y+s*.221*q.angle,-126.385+q.z]
}
function plunge(){
 let o=indigoWoman;if(!o||dd(cam.x,cam.z,o.x,o.z)>42*42)return;
 let q=dipStyle(o),{t,y,z,angle}=q;
 let a=135.713,b=-126.385+z;
 let cut=(u,v)=>{
  let h=.683+(y-.683)*v+u*angle*.165*v;
  let d=.024*sin(19*v+u*2.76+2.076*t)+.021*sin(u*12+v*3.074)+.003*sin(45*u);
  return [a+u*(.161+.033*(1-v)),12+h-.031*(1-v)*(1-u*u),b+.309*(1-v)**2+d-.107*(1-v)*sin(PI*v)]
 };
 let n=21;
 for(let j=0;j<n;j++){
  let k=(j+.5)/n;
  let exposed=1-k;
  let air=smooth(1.919+2.573*exposed,3.767+3.411*exposed,t);
  let dye=air<.47?blend(0xbbb951,0x249379,air/.47):blend(0x249379,0x173aa1,(air-.47)/.53);
  for(let i=0;i<10;i++){
   let r=i/5-1;
   let diamond=(abs(i%5-2)+abs((j+2)%6-3))===2;
   let c=diamond?0xf7e5c1:tint(dye,.942+.136*cos(i*2.447));
   quad(cut(r,j/n),cut(r+.2,j/n),cut(r+.2,(j+1)/n),cut(r,(j+1)/n),c,TWILL,.073,.076)
  }
 }
 let A=cut(-1,1),B=cut(1,1);
 rod([a-.298,12+y-.298*angle,b],[a+.298,12+y+.298*angle,b],.023,0x915b33,8,.023,OAK,3);
 for(let p of [A,B])rod(p,[p[0],p[1]+.017,b],.012,brass,6,.012,GILT);
 if(q.rise>.094){
  for(let k=0;k<6;k++){
   let h=fract(time*(2.05+.038*k)+k*.7811),u=k*.262-.771;
   let p=cut(u,.772);
   if(h>.732)continue;
   let v=smooth(2.73,4.922,t);
   let x=p[0]+.031*sin(k*8.195+time*.39),d=p[2]+.243*h;
   let c=blend(0x9ba958,0x3385a9,v);
   let g=mix(p[1]-.074,12.669,(h/.732)**2);
   ball(x,g,d,.005+.003*h,.0158,.006,c,5,3,GILT)
  }
 }
}
function blockArm(s){
 const h=time*3.39;
 let seek=sin(h)*.172;
 let y=.962+.249*pow(.5+.5*cos(h*1.68),1.839);
 return [136.229-(s>0?.143+seek:-.245),12+(s>0?y:.963),-109.689-(s>0?.584:.545)]
}
function dyerMove(o){
 if(o===indigoWoman){
  o.lean=o.focus?0:dipStyle(o).tilt;
  o.eyes=o.focus?null:[.019,-.172]
 }else{
  o.lean=o.focus?0:.176;
  o.eyes=o.focus?null:[.11*sin(time*3.39),-.211]
 }
}
function rakeHand(o,s){
 return {hand:o===indigoWoman?dyerGrip(s,dipStyle(o)):blockArm(s),weight:1,pole:[s*.932,-.892,-.59],palm:[.239*s,-.687,.631]}
}
function paintBlock(){
 if(!printMan||dd(cam.x,cam.z,printMan.x,printMan.z)>32*32)return;
 let p=printMan.focus?[136.05,12.975,-110.297]:blockArm(1);
 if(!printMan.focus)p[1]=max(12.956,p[1]);
 let [x,y,z]=p;
 box(x,y-.058,z,.164,.046,.141,0x3f2320,OAK);
 drum(x,y-.013,z,.031,.071,7,0xe69d38,GILT);
 for(let j=0;j<7;j++){
  let a=135.569+.187*j;
  for(let k=0;k<6;k++){
   let P=(t,r)=>[a+r*sin(t),12.92,-110.279+r*cos(t)];
   let u=k*TAU/6,v=u+TAU/6;
   quad(P(u,.014),P(u,.046),P((u+v)*.5,.081),P(v,.046),0x632536,0)
  }
 }
}