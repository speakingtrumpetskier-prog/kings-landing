// The eight awnings of the salt market. Make the stock legible from an angle.
// A clear runway down the middle of every counter is for the sliding board.
const morningTrade=[];
function fishStock(col=0x548395,n=14){
 const pale=0xead8ae,back=tint(col,.66);
 const profile=[[-.395,.035,.042,0],[-.285,.047,.051,0],[-.15,.074,.096,0],[.058,.096,.124,.01],[.235,.08,.078,-.005],[.336,.029,.028,-.013],[.37,.001,.008,-.01]];
 patchGrid(n,n+1,(u,t,i,j)=>{
  let z=mix(-.396,.37,t),[x,y,k]=shapeAt(profile,z);
  let h=cos(TAU*u),side=sin(TAU*u),p=[x*side,h*y+k,z];
  let c=h>.29?blend(col,back,h):h<-.45?pale:blend(0xbac6b7,col,.33+h);
  if(t>.81)c=blend(c,0xbc9f85,.37);
  if(j>2&&j<n-3&&i%2===j%2)c=tint(c,1.136);
  return [p,c,GILT,t,u,.88+.09*h]
 },true,true);
 eachSide(d=>{
  tri([0,.01,-.287],[.043*d,.008,-.45],[.164*d,.003,-.533],col);
  tri([.076*d,.016,.138],[.159*d,-.004,-.022],[.079*d,-.019,.026],0xa4996c);
  ball(d*.054,.032,.276,.016,.022,.021,pale,6,4,GILT);
  ball(d*.064,.033,.28,.01,.015,.013,ink,6,3);
  if(n>9){
   for(let j=0;j<4;j++)rod([.086*d,.023,.115],[.149*d,-.004,.014-j*.018],.006,0xc6b88f,4,.003);
   for(let j=0;j<12;j++){
    let z=-.276+j*.036,[x,y,k]=shapeAt(profile,z);
    ball(d*x,.002+k,z,.003,.008,.009,back,4,2)
   }
  }
 });
 rod([-.024,-.022,.349],[.024,-.022,.349],.004,0x552a2a,4)
}
function oatenBun(r=.145,mark=0,n=9){
 ball(0,0,0,r,.69*r,r*1.41,0xca722f,n,5);
 ball(0,r*.308,.004,r*.899,r*.46,r*1.34,0xe39c49,n,4);
 for(let i=-1;i<=1;i++)rod([-.45*r,(.71-.041*i*i)*r,(i-.217)*.608*r],[.47*r,(.67-.039*i*i)*r,(i+.243)*.608*r],.08*r,0xfbe1a9,5,.058*r)
}
function pearStore(c=0xd98828){
 lathe(0,-.105,0,[[0,.029],[.024,.072],[.073,.09],[.124,.076],[.179,.045],[.203,.027],[.21,.011]],9,c);
 rod([0,.1,0],[.023,.147,0],.012,dark,5,.005);
 tri([.012,.128,0],[.086,.142,.033],[.061,.091,-.007],0x64762f)
}
function saleJar(c,k=0){
 const t=k%2===0?.148:.113;
 lathe(0,0,0,[[0,.083],[.032,.106],[.158,t],[.184,t,cream],[.193,t,brass,GILT],[.247,t*.917],[.296,.07],[.369,.058],[.39,.073,c],[.416,.074,cream]],12,c);
 drum(0,.413,0,.058,.005,12,ink);
 rod([.063,.379,0],[t+.047,.296,0],.022,c,7);
 rod([t+.047,.296,0],[t*.9,.179,0],.021,c,7);
 for(let j=0;j<9;j++){
  let u=j*TAU/9;ball(t*.962*sin(u),.216,t*.962*cos(u),.009,.017,.009,0xf1dca9,5,3)
 }
}
function saltGoods(kind){
 const ash=0xeab872,wax=0x83251d;
 switch(kind){
  case 0: at(0,.066,0,1.222,()=>fishStock(0x588f95,11),.534);break;
  case 1: at(0,.105,0,0,()=>pearStore(0xb6bf44));at(.117,.091,.066,0,()=>pearStore(),.881);break;
  case 2: at(0,.096,0,.26,()=>oatenBun(.132));break;
  case 3: at(0,0,0,0,()=>saleJar(0x247278,1),.756);break;
  case 4: lathe(0,0,0,[[0,.069],[.124,.085],[.163,.055],[.19,.027],[.287,.028],[.312,.041]],10,0x3c5639,GILT);drum(0,.298,0,.035,.052,7,wax);break;
  case 5: for(let j=0;j<3;j++)box(0,.02+j*.047,0,.258,.049,.205,[0xa72d38,0xdcca98,0x365764][j],TWILL);box(0,.074,0,.024,.158,.219,ash);break;
  case 6: lathe(0,0,0,[[0,.049],[.066,.092],[.092,.091],[.14,.057],[.166,.031],[.187,.049]],9,0xa96834,TWILL);loop(0,.158,0,.04,.014,cream,9);break
 }
}
function stallsign(kind,c){
 // Hammered copper plaques held by two rivets, reliefs facing the street.
 box(0,.41,1.269,.59,.549,.052,0x523224,OAK);
 box(0,.41,1.304,.506,.479,.029,tint(c,.633));
 for(let s of [-1,1]){
  box(s*.263,.41,1.326,.017,.54,.017,brass,GILT);
  box(0,.41+s*.249,1.326,.54,.017,.017,brass,GILT);
  for(let t of [-1,1])ball(s*.23,.41+t*.216,1.321,.016,.015,.013,brass,6,4,GILT)
 }
 if(kind===0)at(.017,.41,1.337,PI/2,()=>fishStock(0xf3ba59,9),.433);
 if(kind===1)at(0,.401,1.328,0,()=>pearStore(0xe9b64e),1.41);
 if(kind===2)at(0,.41,1.337,1.24,()=>oatenBun(.119));
 if(kind===3||kind===4)at(0,.25,1.337,0,()=>saleJar(0xd39c46),.829);
 if(kind>4)for(let j=-1;j<=1;j++){
  rod([j*.038,.267,1.348],[j*.109,.448,1.347],.014,brass,6);
  ball(j*.119,.479,1.349,.031,.08,.037,ashYellow,8,4,GILT)
 }
}
const ashYellow=0xe7ba5d;
function saltStand(kind,c,sel){
 const cloth=0xf0d59f;
 // Weighted shade and the dyed fringe. Bright surfaces underneath carry
 // the stall colour across the smaller objects that interrupt it.
 eachSide(s=>{
  let f=s*1.636;
  if(!kind){box(f,-.032,1.41,.091,.594,.091,0x734023,OAK);box(s*1.59,3.103,-1.31,.11,.451,.11,0x573520,OAK)}
  rod([f,kind?2.096:2.486,1.407],[s*1.18,kind?2.551:2.941,1.407],.048,0x7d4426,6,.049,OAK);
  for(let v of [.06,1.062,2.077])drum(f,v,1.411,.066,.079,8,brass,GILT);
  box(s*.983,.866,.704,1.317,.076,1.106,0x865033,OAK);
  box(s*.983,.905,1.216,1.321,.112,.053,oak,OAK);
  for(let t of [-1,1])box(s*.983+t*.65,.915,.693,.054,.116,1.104,oak,OAK);
  for(let x of [.273,.302])box(.06+x*s,.851,.696,.03,.091,1.083,0xc38d5c,OAK);
  panel(s*1.015,.712,1.263,1.286,.044,ashYellow);
  box(1.604*s,.413,1.281,.062,.793,.066,walnut,OAK);
  for(let j=0;j<5;j++){
   let y=1.166+j*.23,d=j*.147;
   if(kind!==0&&kind!==1&&kind!==6)continue;
   let x=s*1.312,z=-.73+.052*cos(d*15);
   if(j===0)rod([x,1.143,z],[x,2.904,z],.012,brass,5);
   if(kind===0){
    at(x,y,z,.71*s,()=>fishStock(0xa06935,8),.54)
   }else if(kind===6){
    for(let k=-1;k<=1;k++)rod([x+.042*k,y+.166,z],[x+.121*k,y-.029,z+.074],.043,k===0?0xb4321b:0xe26220,6,.012)
   }else{
    at(x+.097*sin(d*21),y,z,0,()=>pearStore(),1)
   }
  }
 });
 box(.06,.83,.706,.606,.043,1.117,0x7b4425,OAK);
 const pigments=[0x367285,0xab5331,0xd2b684,0x912738,0x254968,0x237465];
 detail(2,()=>{
  stallsign(kind,c);
  for(let j=0;j<32;j++){
   let x=3.42*((j+.5)/32-.5),l=.047+.054*sin(PI*((j%4)+.5)/4);
   let yp=kind?2.398:2.788;
   rod([x,yp,1.504],[x,yp-l,1.531],.017,cloth,4,.023);
   ball(x,yp-l,1.537,.016,.036,.016,j%4?c:ashYellow,5,3,GILT)
  }
 });
 for(let s of [-1,1]){
  if(kind===0){
   for(let j=0;j<5;j++){
    let x=(.484+.243*j)*s;
    at(x,1.044,.71,roll(-.139,.139),()=>fishStock(j%2?0x497c8b:0x848693,11),roll(.891,1.094))
   }
  }else if(kind===3||kind===4){
   for(let j=0;j<3;j++)for(let k=0;k<2;k++){
    let c=kind===4?pick([0x354537,0x755037,0x913621]):pick(pigments);
    at(s*(.537+j*.413),.903,.478+k*.517,roll(-1,2),()=>saleJar(c,k),k===0?1.36:.819)
   }
  }else if(kind===5){
   let bolt=(j,k,col)=>at((.515+j*.339+k*.14)*s,1.064+k*.276,.69,roll(-.035,.035),()=>{
    rod([0,0,-.464],[0,0,.448],.162,col,12,.164,TWILL,3);
    detail(2,()=>{for(let n=0;n<4;n++)torus(0,0,.451,.031+n*.035,.009,tint(col,.631),12,TWILL)});
    rod([0,0,.447],[0,0,.491],.031,0xb07546,6,.027,OAK,1)
   });
   for(let k=0;k<3;k++)for(let j=0;j<4-k;j++)bolt(j,k,pick(pigments))
  }else if(kind===6){
   for(let j=0;j<3;j++)for(let k=0;k<2;k++){
    let c=pick([0xc23914,0xe87a14,0xeaaa18,0x5f8332,0xa1301c,0x4b3936]);
    let x=s*(.537+j*.411),z=.441+k*.507;
    frustum(x,.889,z,.125,.211,.211,11,0xbe8049,TWILL,2);
    loop(x,1.107,z,.202,.016,0xf3bd6f,11);
    frustum(x,1.104,z,.194,roll(.136,.278),.018,11,c,0,3);
    detail(2,()=>{for(let i=0;i<16;i++)ball(x+.131*sin(i*2.291),1.16+.026*cos(i*4),z+.131*cos(i*2.291),.019,.022,.017,tint(c,roll(.71,1.38)),4,2)})
   }
  }else{
   let n=kind===2?4:6,m=kind===2?2:4;
   for(let h=0;h<2;h++)for(let j=0;j<n-h;j++)for(let k=0;k<m-h;k++){
    let x=s*(.34+(j+.5+.5*h)*1.281/n),z=.221+(k+.5+.5*h)*.971/m;
    let c=s<0?0xc6492c:j<2?0x8ba63f:0xeb9a24;
    at(x,1.012+.17*h,z,roll(-.233,.233),()=>kind===2?oatenBun(.145):pearStore(tint(c,roll(.81,1.18))),roll(.935,1.127))
   }
  }
 }
}