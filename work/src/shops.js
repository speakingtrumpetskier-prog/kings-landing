// Colour and goods belong to the occupation that lives in each house.
// The shelves are attached to the existing windows, clear of the door and ladder.
function awningShop(o,x,y,z,w,d,color){
 fixed(o.seed+30081,()=>{
  if(o.ward==='Street of Silk'||o.ward==='Aegon’s High Hill')return silkLean(x,y,z,w,d,.412,o.color,0xffd886);
  let hood=o.ward==='Visenya’s Hill'?o.color:o.ward==='Flea Bottom'?pick([0xa2896c,0x725344,0x915735]):o.ward==='Street of Steel'?0x553e2c:color;
  let canvas=o.ward==='Flea Bottom'?tint(hood,1.173):o.rich?cream:0xe8b878;
  if(o.ward==='Street of Steel'&&odds(.64)){
   const N=ceil(w/.26);
   at(x,y,z,0,()=>{
    let X=w*.5;
    for(let i=0;i<N;i++){
     let a=(i/N-.5)*w,b=a+w/N-.01,h=roll(-.461,-.418);
     quad([a,h,d],[b,h,d],[b,0,0],[a,0,0],tint(oak,roll(.843,1.144)),OAK);
     panel((a+b)*.5,h-.108,d,b-a,.106,walnut)
    }
    box(0,-.553,d-.084,w,.117,.138,walnut,OAK);
    box(0,-.391,d*.481,w,.188,.158,walnut,OAK);
    for(let s of [-1,1]){
     let u=(X-.086)*s;
     beam([u,-.148,0],[u,-.549,d],.164,walnut,OAK);
     beam([u,-1.043,0],[u,-.432,d*.653],.126,walnut,OAK);
     box(u,-.412,d*.52,.174,.101,.206,iron)
    }
   });return
  }
  // Tie the canopy back to the sill so there is a clear path along the frontage.
  let N=ceil(w/.43);
  const sail=(u,t)=>[x+w*(u-.5),y-.434*t-.107*sin(PI*t)+.038*cos(u*N*PI*2),z+d*t];
  for(let j=0;j<N;j++){
   let a=j/N,b=(j+1)/N,h=(j+.5)/N,c=j%2?hood:canvas;
   for(let [u,v] of [[a,h],[h,b]]){
    for(let [i,k] of [[0,.39],[.39,.626],[.626,.893],[.893,.923],[.923,1]]){
     quad(sail(u,k),sail(v,k),sail(v,i),sail(u,i),i===.893?o.rich?brass:tint(hood,.632):c,LINEN)
    }
    let q=(v,t)=>plus(sail(v,1),[0,t,.014]);
    quad(q(u,-.162),q(v,-.162),sail(v,1),sail(u,1),c,LINEN,.23,.26);
    tri(q(u,-.162),q(h,-.249),q(v,-.162),o.rich?brass:tint(c,.821))
   }
  }
  for(let s of [0,1]){
   rod(sail(s,0),sail(s,1),.045,walnut,6);
   beam(plus(sail(s,0),[0,-.758,0]),sail(s,.81),.073,walnut);
   rod(sail(s,1),plus(sail(s,0),[0,.218,0]),.018,bronze,5);
   ball(...sail(s,1),.074,.074,.079,o.rich?brass:oak,6,3)
  }
  beam(sail(0,1),sail(1,1),.067,walnut)
 })
}
function provisions(k){
 if(k===0){
  for(let i=-1;i<=1;i++){
   lamp(i*.383,.0,.02,i?.73:1.18,false);
   at(i*.383,i?.437:.683,.02,0,()=>torus(0,0,0,.056,.011,brass,8))
  }
  return
 }
 if(k===1){
  for(let i=-1;i<=1;i++)for(let j=0;j<2;j++){
   let x=i*.417,z=j*.202-.09,c=j?0xde8937:0xffb162;
   at(x,.072,z,roll(-.162,.142),()=>{
    ball(0,0,0,.196,.092,.103,c,8,5,0,.074);
    for(let u of [-.093,-.017,.063])rod([u,.066,-.047],[u+.041,.081,.039],.012,0xffc579,4)
   })
  }
  return
 }
 if(k===2||k===8){
  for(let n=0;n<3;n++)for(let j=0;j<5-n;j++)woolBolt(.248*(j-2+n/2),.127+.203*n,.009,.415,.122,pick(marketShade),roll(-.059,.052));
  return
 }
 if(k===4){
  for(let i=-1;i<=1;i++)barrel(.406*i,.004,.025,i?.42:.557);
  return
 }
 if(k===5){
  for(let j=0;j<5;j++){
   let x=-.421,k=.05+j*.092;
   at(x,k,0,roll(-.121,.11),()=>{
    box(0,0,0,.411,.089,.38,pick([walnut,wine,pine,indigo]));
    box(0,.014,.02,.388,.063,.377,0xffdfb4)
   })
  }
  lathe(.537,0,0,[[0,.073],[.024,.083],[.104,.074],[.137,.044],[.156,.061]],7,0x244352);
  drum(.537,.156,0,.048,.004,8,0x181732);
  rod([.54,.11,0],[.461,.539,.011],.009,cream,5);
  twigLeaf(.489,.325,.011,3.1,.234,.082,.044,0xaf8761,.05);
  for(let j=0;j<6;j++){
   let x=(j%3)*.149+.028,y=.073+.12*floor(j/3);
   rod([x,y,-.194],[x+.056,y,.191],.063,ivory,8,.072,0,3);
   rod([x+.029,y,.022],[x+.038,y,.061],.073,wine,8)
  }
  return
 }
 if(k===7){
  for(let i=-1;i<=1;i++)amphora(.422*i,0,-.074,i?.359:.574,pick([0x254d51,0x833819,0x355d32]));
  for(let i of [-1,1])crock(i*.301,.0,.159,.36);
  return
 }
 for(let i=-1;i<=1;i++){
  const c=k===9?0xebd6ad:i<0?0xb23114:i===1?0xdb9a22:0x926037;
  let x=i*.42;
  crock(x,.0,0,.695,0xad6034);
  frustum(x,.144,0,.184,.16,.013,9,c);
  for(let j=0;j<13;j++){
   let a=j*2.396,h=roll(.02,.12),r=.184*(1-h/.159);
   ball(x+r*sin(a),.156+h,r*cos(a),.029,.027,.028,tint(c,roll(.746,1.16)),4,2)
  }
 }
}
function storefront(o){
 const {w:X,d:Z,rich,ht:h,ward:d,use:k}=o;
 const W=2*(X+o.over),front=Z+o.over;
 const slum=d==='Flea Bottom',silk=d==='Street of Silk',hill=d==='Visenya’s Hill',noble=hill||silk||rich&&d!=='The Kingsroad';
 let stone=noble?cream:0xe4ba8d,wood=noble?o.color:0x774124;
 eachSide(s=>{
  let t=(X+.7)*s*.5;
  for(let a of [-1,1]){
   let x=t+.623*a;
   box(x,.852,Z+.049,.116,1.53,.17,noble?stone:wood,noble?STONE:OAK,.71,2);
   box(x,.838,Z+.093,.161,.219,.217,noble?0xe4b881:wood,OAK,.78,2);
   box(x,2.188,Z+.086,.165,.112,.221,noble?stone:wood,noble?FLAGS:OAK)
  }
  box(t,2.299,Z+.134,1.478,.123,.301,noble?stone:wood,noble?FLAGS:OAK,.768,2);
  if(noble){
   for(let k=0;k<3;k++)box(t,2.396+k*.052,Z+.119,1.534-k*.16,.067,.26,stone,STONE,.79,2);
   for(let j=0;j<4;j++){
    let q=t+(j-1.5)*.312;
    quad([q-.103,2.357,Z+.291],[q,2.305,Z+.291],[q+.103,2.357,Z+.291],[q,2.414,Z+.291],wood)
   }
  }
  let show=o.sign&&s===o.signSide&&o.displaySide!==s;
  if(show){
   let h=1.344,z=Z+.333;
   box(t,.832,z,h,.138,.533,walnut,OAK);
   box(t,.951,z+.156,h-.087,.026,.233,o.color,BROCADE);
   for(let i of [-1,1]){
    beam([t+i*.522,.381,Z],[t+i*.522,.829,z+.148],.115,walnut,OAK);
    box(t+i*.512,.234,Z+.074,.147,.569,.132,walnut,OAK)
   }
   box(t,.924,Z+.589,h,.08,.06,0xb57f49,OAK);
   at(t,.989,z,.0,()=>provisions(k))
  }else if(silk||hill&&odds(.511)){
   sillGarden(t,.795,Z+.019,1.41,silk?0xe73569:0xff7387,silk?0xb95836:0xb2774a,4)
  }else if(odds(.364)&&X>3.47){
   let side=(s>0?1:-1),x=t+side*.919;
   box(x,.89,Z+.066,.487,1.439,.089,o.color,OAK);
   for(let y of [1.086,2.155])box(x,y,Z+.132,.497,.076,.084,iron);
   beam([x-.214,.955,Z+.157],[x+.214,2.26,Z+.157],.079,tint(o.color,.65))
  }
 });
 if(!o.bloom&&(hill||silk||odds(.43))){
  let j=clamp(floor(W/2.4),2,4),l=ri(0,j-1),g=W/j;
  let t=(l+.5-.5*j)*g,flower=pick([0xf7443b,0xff923d,0xe55068,0xffd841,0xded2aa,0xf1e484]);
  let y=3.604;
  if(o.balcony){
   let w=min(4.72,W-.41);
   let s=pick([-1,1]);
   t=s*(w*.5-.896);
   sillGarden(t,4.021,front+.842,1.38,flower,o.color,5);
   for(let x of [-.516,.516])beam([t+x,3.789,front+.929],[t+x,4.04,front+1.181],.048,iron)
  }else if(o.shadeSide==null)sillGarden(t,y,front+.027,min(g-.31,1.31),flower,0x904622)
 }
 // A small threshold motif belongs to each craft, repeated in the dye on the sill.
 if(o.sign){
  for(let l of [0,.089,.181,.292,.376])box(0,.066,Z+.113+l,1.381,.028,.073,wood,OAK);
  for(let j of [-1,1])box(j*.655,.082,Z+.281,.094,.021,.449,brass)
 }
 if(!rich&&d!=='Flea Bottom'){
  box(0,2.682,Z+.026,1.938,.111,.244,wood,OAK);
  for(let s of [-1,1]){
   box(s*.809,2.319,Z+.119,.232,.191,.133,wood);
   box(s*.849,.091,Z+.114,.194,.218,.106,iron);
   for(let h of [.659,1.891])box(.855*s,h,Z+.143,.171,.133,.054,brass)
  }
 }
 if(!slum&&!noble&&o.ht>6.24){
  let n=ceil(W/.67);
  for(let j=0;j<n;j++){
   let x=W*((j+.5)/n-.5);
   box(x,h-.38,front+.118,.133,.274,.39,wood,OAK,.762,2)
  }
 }
}
