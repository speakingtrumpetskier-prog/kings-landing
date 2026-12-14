// The royal kitchen. Two proper roasting fires behind spits and a boiling
// range to the east. Counterweights are driven by the draught in the flue.
const kitchenTimber=0x724127,roux=0x98502e,oldPot=0xb8612e,fireback=0x50352c,smOven=0x7c4530;
function hotIron(x,y,z,wide,height,hanging=false){
 at(x,y,z,0,()=>{
  let metal=hanging?oldPot:pick([0xb76737,0x793c1f,0xc27e45,0x5c4a40]);
  let m=hanging?GILT:37;
  lathe(0,0,0,[[0,.629],[.073,.817],[.273,.954],[.551,1],[.767,.967],[.896,.956],[.954,1.02,0xe6b467,GILT],[1,.982]],16,metal,m);
  drum(0,1.004,0,.932,.009,17,hanging?0x3f2b22:0x81411c);
  loop(0,.077,0,.829,.022,0x413329,14);
  for(let s of [-1,1]){
   box(.98*s,.671,0,.281,.131,.141,0x463428,GILT);
   torus(1.176*s,.573,0,.168,.041,brass,9,GILT);
   if(hanging)rod([1.062*s,.683,0],[0,2.16,0],.033,0x382722,5,.03,GILT)
  }
  if(!hanging){
   for(let j=0;j<14;j++){
    let q=j*2.39,r=.17+.62*hash(j,floor(x*81));
    ball(sin(q)*r,1.023,r*cos(q),.094,.037,.077,[0xb99346,0x6f803f,0x8c542b][j%3],6,4)
   }
   effects.push({type:'steam',p:point(0,1.088,0)})
  }
 },wide)
}
function boilerFlame(x,y,z,w=1,s=1){
 at(x,y,z,0,()=>{
  box(0,-.061,0,w,.066,.476,0x61160c,FIRE);
  for(let j=0;j<ceil(w*10);j++){
   let x=roll(-w/2,w/2);
   ball(x,.048,roll(-.211,.234),.086,.078,.115,odds(.53)?0xe54314:0x4a1910,5,3,odds(.53)?FIRE:0);
   if(j%2===0){
    rod([x-.169,.011,-.193],[x+.068,.129,.31],.087,0x381b0d,7,.115,0,3);
    rod([x-.312,.067,.06],[x+.277,.107,.104],.091,0x471f0f,7,.072)
   }
   let h=roll(.24,.871)*(1-.423*abs(x*2/w));
   lick(x,.059,.03+roll(-.193,.163),.083+h*.022,h,j*4.38,.13*sin(j*81.76),5);
   if(j%3===0)lick(x,.066,-.141,.134,h*1.49,j*3.94,.213*cos(j),6)
  }
  effects.push({type:'coal',p:point(0,.214,.094),size:w*.57})
 },s)
}
function ovenHood(x,width,top){
 at(x,0,-7.121,0,()=>{
  let w=width/2;
  wall(0,.006,-.367,width,4.302,.619,0x715249,RED);
  archFill(0,.138,.012,width-.76,3.762,0x311b11,RED,19);
  for(let i=0;i<12;i++){
   let b=sin(i*.682),h=.77+.136*i;
   box((i-5.5)*.214,.164,.122,.171,h,.143,0x2f211c,OAK)
  }
  arch(0,.067,.46,width-.729,3.808,.336,1.145,0xb89b82,STONE,19);
  eachSide(s=>{
   box((w-.233)*s,.452,.549,.504,.386,1.487,0xc8a377,STONE);
   box((w-.25)*s,2.137,.574,.443,.171,1.322,0xb28a67,STONE);
   box((w-.241)*s,2.191,.488,.495,.056,1.527,iron,GILT)
  });
  solid(0,.1,.451,width-.021,3.424,1.526);
  box(0,.1,.371,width,.321,1.973,0x8e6852,STONE);
  box(0,.393,.523,width-.691,.058,1.643,0x4e3a2a,STONE);
  boilerFlame(0,.476,.699,width-.994);
  for(let i of [-1,1]){
   let x=(w-.841)*i;
   box(x,.462,1.266,.108,1.214,.11,iron,GILT);
   rod([x,.48,1.47],[x,.668,.664],.071,iron,7,.071,GILT);
   ball(x,1.683,1.266,.118,.13,.118,bronze,9,5,GILT);
   for(let y of [.621,.831,1.187])box(x,y,1.286,.156,.083,.313,0x503931,GILT)
  }
  for(let k=0;k<3;k++){
   let y=.52+.171*k;
   box(0,y,1.31,width-1.593,.056,.097,iron,GILT)
  }
  for(let j=-9;j<=9;j++)box(j*.136,.426,1.267,.046,.571,.051,iron);
  box(0,4.193,.441,width+.025,.268,1.861,0x58352b,OAK);
  box(0,4.44,.498,width+.014,.098,2.007,0xd8b789,STONE);
  let f=(q,t)=>[q*(w-.013-.99*t),4.473+(top-4.478)*t,1.51-1.19*t];
  quad(f(-1,0),f(1,0),f(1,1),f(-1,1),0xa35e37,37);
  for(let s of [-1,1]){
   quad(f(s,0),f(s,1),[s*(w-1),top,-.446],[s*w,4.46,-.451],0x6e3920,37)
  }
  for(let j=-5;j<=5;j++)rod(f(j/5,0),f(j/5,1),.041,0xbc8352,6,.037,GILT);
  for(let h of [.114,.54,.921])rod(f(-1,h),f(1,h),.069,0x4c342b,7,.073,GILT);
  box(0,top-.011,-.15,width-1.89,8.74-top,1.083,0x5c4741,RED);
  box(0,top-.099,-.114,width-1.673,.211,1.214,0x896654,STONE);
  light(0,1.216,1.46,6.62,[2.487,1.142,.328]);
  light(0,3.042,2.052,6.76,[1.236,.612,.241]);
  // Spit axle and supports. The basket and its contents are part of the moving batch.
  for(let k of [-1,1]){
   let t=(w-.377)*k;
   rod([t,.418,1.049],[t,2.314,1.163],.059,0x211e1c,7,.07);
   rod([t,2.194,1.169],[t,3.753,.461],.044,iron,6,.04);
   rod([t,.37,1.249],[t,.806,1.304],.071,0x492e17,7,.038);
   torus(t,2.201,1.209,.104,.034,brass,12,GILT)
  }
  rod([-w+.311,1.521,1.214],[w-.233,1.521,1.214],.052,0x38271f,9,.045,GILT);
  if(x> -6)hotIron(.728,1.84,.881,.432,.481,true);
  for(let s of [-1,1]){
   let px=s*1.146;
   rod([px,2.89,.993],[px,4.08,1.046],.031,iron,5);
   torus(px,2.862,.983,.145,.036,iron,12);
   if(s>0)hotIron(px,2.169,1.033,.283,.3,true)
  }
 })
}
function greatRange(){
 ovenHood(-9.12,4.612,7.403);ovenHood(-4.47,4.612,7.403);
 for(let k=-5;k<6;k++)hotIron(-6.82+k*.744,4.574,-5.868,.206+.067*hash(k,23),.28,true);
 for(let j=0;j<3;j++){
  let h=2.91+j*.593;
  box(-6.817,h,-5.95,.402,.104,.247,0x533328,OAK);
  lamp(-6.812,h+.104,-5.936,.716,j===1)
 }
}
function turningRoast(i){
 const poultry=i===0;
 for(let k=0;k<(poultry?4:3);k++){
  let x=poultry?-.982+k*.656:-.81+k*.811;
  at(x,0,0,0,()=>{
   let roasted=0xc8782c;
   sweepLine([[-.304,.012,0,.004],[-.221,.009,.005,.732],[-.1,.025,0,.963],[.034,.025,0,1.089],[.191,.047,0,.822],[.291,.027,0,.054]],17,16,.222,.265,(u,t)=>tint(roasted,.773+.213*sin(16*u+t*5)+.191*sin(t*21)),0,up);
   for(let s of [-1,1]){
    if(poultry){
     sweepLine([[-.074,.017,s*.164,.389],[.084,.039,s*.229,1.09],[.226,.206,s*.142,.613],[.269,.256,s*.15,.221]],13,9,.138,.094,0xad571d);
     ball(.252,.277,s*.152,.058,.052,.056,0xedda98,7,5);
     sweepLine([[-.162,.006,s*.166,.314],[-.013,-.067,.218*s,.573],[-.061,-.17,s*.211,1],[-.151,-.088,s*.172,.236]],13,8,.055,.06,0x733914)
    }else for(let j=0;j<3;j++)rod([-.15+j*.13,-.143,s*.071],[-.095+j*.12,-.304,s*.067],.022,0xedcf98,6,.028)
   }
   for(let n=-1;n<=1;n++)at(.122*n,0,0,PI/2,()=>torus(0,.008,0,.235-.009*n*n,.011,0xb69771,17));
   for(let n=0;n<17;n++){
    let a=n*2.39;
    ball(.154*sin(a*5.11),.24*sin(a)+.029,.211*cos(a),.041,.018,.02,n%2?0x6d3614:0x737436,5,3)
   }
  })
 }
 at(1.944,0,0,PI/2,()=>{
  torus(0,0,0,.326,.048,bronze,18,GILT);
  for(let j=0;j<7;j++)rod([0,0,0],[sin(j*TAU/7)*.324,cos(j*TAU/7)*.324,0],.041,iron,5,.033,GILT);
  rod([0,.291,.014],[0,.291,.35],.042,oak,8,.042,OAK,3)
 })
}
function winterLoaf(x,y,z,r,kind=0){
 at(x,y,z,roll(0,PI),()=>{
  let brown=kind===2?0x9c572b:0xd68331;
  if(kind===1){
   lathe(0,0,0,[[0,.809],[.26,.844],[.396,1],[.509,.961],[.551,.81],[.619,.625],[.684,.303],[.665,.01]],15,0xc26e29);
   for(let k=-2;k<=2;k++)for(let s of [-1,1])rod([k*.233,.557,s*.683],[k*.233,.672,0],.041,0xe8ad55,5,.037);
   for(let k=0;k<15;k++)ball(.879*sin(k*TAU/15),.419,.879*cos(k*TAU/15),.124,.11,.103,0xdb9245,6,4)
  }else{
   patchGrid(18,10,(u,t)=>{
    let a=u*TAU,Y=sin(t*PI*.794),X=cos(a)*Y;
    let Z=sin(a)*Y*.66,r=.025*sin(a*13+t*15);
    let score=(cos((X+.317*Z)*13)>.881?.091:0)*(1-t);
    return [[X,.298+.416*cos(t*PI*.794)-score+r,Z],tint(brown,.96+r*3.11+.31*t),0]
   },true);
   for(let k=-1;k<=1;k++)sweepLine([[k*.46-.124,.524,.345,.08],[k*.46,.728-.073*k*k,.0,1],[k*.46+.114,.565,-.281,.12]],8,4,.049,.028,0xeeba79)
  }
 },r)
}
function flourBag(x,y,z,r){
 at(x,y,z,0,()=>{
  patchGrid(17,11,(u,t)=>{
   let a=u*TAU,w=.829+.214*sin(t*PI)-.311*t**4+.069*sin(a*5+t);
   return [[sin(a)*w,t*2.07,cos(a)*w],t>.751&&t<.909?0x8f4428:0xc8af81,LINEN,u*3,t*3]
  },true);
  ball(0,1.868,0,.72,.266,.693,0xfdedce,14,7);
  loop(0,2.063,0,.594,.049,0x9a703e,13);
  drum(.046,1.704,.171,.153,.727,7,oak,OAK)
 },r)
}
function kitchenBench(side){
 let x=6.2*side;
 for(let j=0;j<7;j++)box(x-3.57+j*1.19,.987,0,1.179,.025,1.767,j%2?0xe4bd8a:0xd9ac79,OAK);
 for(let s of [-1,1]){
  let X=x+s*3.42;
  box(X,.19,0,.314,.612,.86,kitchenTimber,OAK);
  box(X,.32,0,.41,.271,1.718,oak,OAK);
  crate(X-.839*s,.124,.021,.761);
  barrel(X+.011,.126,.222,.7)
 }
 box(x,.47,0,8.412,.121,.193,kitchenTimber,OAK);
 if(side>0){
  for(let j=0;j<4;j++)for(let k=0;k<3;k++){
   let u=x+.76+j*.891,t=-.543+k*.55;
   drum(u,1.021,t,.343,.051,13,j%2?0xaa7b4c:0x433428,GILT);
   winterLoaf(u,1.074,t,.281+(k===1?.041:.01),j%3)
  }
  for(let j=0;j<12;j++)ball(x-2.07+roll(-.54,.46),1.071,roll(-.439,.437),.153,.094,.108,0xffdbab,8,5);
  for(let j=0;j<4;j++)flourBag(x-3.34,1.027,.365*j-.55,.183);
  hotIron(x,1.033,-.38,.35,.354);hotIron(x,1.033,.342,.276,.15,true);
  fixed(8931,()=>{for(let i=0;i<88;i++)ball(x-.811+roll(-.256,.266),1.006,roll(-.847,-.424),roll(.006,.045),.004,.019,0xffedcd,6,3)})
 }else{
  // A sugar table with a runner, little fluted pasties and two copper moulds.
  carpet(x,1.016,0,6.81,1.788,0x236666,BROCADE);
  for(let s of [-1,1]){
   for(let j=0;j<3;j++){
    let X=x+s*3.538,Z=j*.495-.531;
    drum(X,1.026,Z,.245,.035,16,0xe5be75,GILT);
    winterLoaf(X,1.064,Z,.211,j%2?0:1)
   }
   for(let j=0;j<2;j++)candle(x+s*(2.62+j*.311),1.034,.682,.394+j*.175,true);
   for(let j=0;j<10;j++){
    let a=TAU*j/10;
    ball(x+s*2.636+.22*cos(a),1.099+.084*sin(3*a)**2,-.388+.22*sin(a),.132,.097,.109,j%2?0xf89625:0xa72e29,9,5)
   }
  }
  box(x,1.036,0,4.358,.131,1.542,0x472819,OAK);
  box(x,1.161,0,4.131,.064,1.417,0xdbac59,GILT);
  box(x,1.223,0,4.021,.072,1.399,0xa7603e,OAK);
  for(let k=-8;k<=8;k++)box(x+k*.233,1.089,.778,.093,.038,.036,0xe1b559,GILT);
 }
}

function herbBunch(x,y,z,size=1,thick=0){
 at(x,y,z,0,()=>{
  let c=pick([0x72622d,0x676126,0x5c6a32,0x777646,0x64763b]);
  for(let j=0;j<(thick?11:7);j++){
   let a=2.39*j,l=.331+.346*hash(j,round(x*167)),p=[sin(a)*l*.361,-l,cos(a)*l*.354];
   rod([0,0,0],p,.014,0x814916,4,.006);
   if(thick){
    ball(...p,.094,.143,.094,j%4?0xf4d593:0xb17b50,7,5);
    rod(p,plus(p,[0,-.173,0]),.029,0xa57f56,4,.007)
   }else for(let j=0;j<6;j++){
    let q=times(p,.4+j*.105),v=plus(q,[.091*sin(j),-.176,.112*cos(j*2.39)]);
    let d=times(cross(unit(sub(v,q)),[sin(a),0,cos(a)]),.042);
    tri(q,plus(plus(q,d),[0,-.071,0]),v,tint(c,.74+.58*hash(j,52)),FOLIAGE);
    tri(q,sub(q,d),v,c)
   }
  }
  drum(0,-.196,0,.072,.042,9,0xce9c69);
  torus(0,.054,0,.058,.014,0x49241c,8)
 },size)
}
function timberDress(){
 let timber=0x5d331f;
 for(let x of [-12,-6,0,6,12]){
  box(x,6.193,.021,.423,.47,15.782,timber,OAK);
  box(x,6.236,.021,.477,.153,15.764,0x8f5e3c,OAK);
  for(let k=-1;k<2;k++){
   box(x,6.46,4.416*k,.24,2.099,.329,timber,OAK);
   box(x,6.087,4.416*k,.543,.721,.376,0x382b23,GILT);
   ball(x,6.024,4.416*k,.131,.2,.138,bronze,8,4,GILT);
   for(let s of [-1,1])beam([x,6.612,4.416*k],[x,8.466,4.416*k+s*1.89],.186,timber)
  }
  for(let s of [-1,1]){
   let z=6.986*s;
   let skip=s===-1&&x< -2;
   if(skip)continue;
   for(let k=0;k<6;k++)box(x,4.953+k*.202,z-(k*.168-.432)*s,.516,.214,.362+.28*k,timber,OAK);
   beam([x,4.933,7.427*s],[x,6.234,4.872*s],.192,0x74412c)
  }
 }
 for(let z of [-3.839,0,3.839]){
  box(0,5.947,z,30.129,.233,.211,timber,OAK);
  for(let s of [-1,1])beam([s*14.616,4.46,z],[s*12.756,6.136,z],.201,timber)
 }
 for(let s of [-1,1]){
  let x=s*7.131;
  for(let z of [-.511,.477]){
   let y=4.7+(s===-1?.841:0);
   box(x,y,z,9.621,.174,.153,0x533121,OAK);
   for(let k of [-1,1]){
    let x1=x+k*3.89;
    rod([x1,y,z],[x1,6.31,z],.042,iron,6);
    loop(x1,y-.012,z,.116,.033,vermil,7,GILT)
   }
   for(let j=0;j<16;j++){
    let X=x-4.54+j*.601;
    if(s<0&&abs(X+6.2)<2.536)continue;
    let h=roll(.13,.533),H=y-h-.117;
    torus(X,y-.106,z,.102,.023,bronze,9,GILT);
    rod([X,y-.184,z],[X,H,z],.017,iron,5);
    if(j%2===1)herbBunch(X,H,z,roll(.751,1.162),j%3===1);
    else{
     let size=roll(.198,.339);
     hotIron(X,H-2.16*size,z,size,size,true)
    }
   }
  }
  for(let k of [-1,1]){
   let z=3.929*k;
   rod([x,6.113,z],[x,4.211,z],.035,iron,6);
   loop(x,3.672,z,1.198,.055,bronze,28,GILT);
   around(x,3.628,z,1.177,9,(j)=>{
    box(0,0,0,.19,.094,.173,iron,GILT);
    candle(0,.096,0,.223+.142*hash(j,529));
    if(j%3===0)rod([0,.066,0],[0,.628,-1.178],.024,0x4e3d29,5)
   });
   light(x,3.918,z,6.491,[1.724,.981,.395])
  }
 }
 // Delivery shelves and an array of long bakers' peels either side of the door.
 for(let s of [-1,1]){
  at(7.42*s,.113,7.197,PI,()=>{
   wall(0,0,0,8.612,1.312,.863,0x865336,OAK);
   for(let x of [-4.266,-2.164,0,2.164,4.266]){
    box(x,0,.177,.197,4.32,.659,0x593823,OAK);
    box(x,3.859,.246,.267,.186,.716,0xbd9369,OAK);
    rod([x,3.483,.451],[x,4.012,.998],.072,kitchenTimber,5,.082,OAK)
   }
   for(let i=0;i<4;i++){
    let y=1.325+i*.781;
    box(0,y,0,8.78,.139,1.18,0xb0814d,OAK);
    box(0,y+.027,.571,8.831,.074,.047,vermil,GILT);
    for(let j=0;j<8;j++){
     let x=-3.75+j*1.068;
     if(i===3){if(j%3)herbBunch(x,3.76,.65,.751,true);continue}
     if(j%3===1&&i!==2){
      for(let n=0;n<7;n++)frustum(x,y+.143+n*.063,.08,.296,.068,.354,12,n%3?0xe3ceb8:0x739f99,FLAGS);
     }else if(i===1)hotIron(x,y+.143,.109,.25,.271,true);
     else if(i===2)amphora(x,y+.146,0,.463,pick([0xba683f,0x438071,0x8d5449]));
     else winterLoaf(x,y+.149,0,.37,j%3)
    }
   }
   for(let j=0;j<5;j++){
    let x=-4.813*s-.171*j*s,z=.22+j*.027;
    box(x,.06,z,.081,2.882+.282*j,.07,kitchenTimber,OAK);
    box(x,2.841+.283*j,z,.301,.666,.084,0xb66f46,OAK);
    box(x,2.733+.283*j,z,.158,.194,.089,0x8e4e2d,OAK)
   }
   for(let j=0;j<7;j++){
    box(-3.619+j*1.206,.127,.441,1.104,.962,.076,0x5e372a,OAK);
    box(-3.619+j*1.206,.244,.493,.921,.774,.082,0xb3794a,OAK);
    torus(-3.62+j*1.206,.84,.544,.071,.018,brass,8,GILT)
   }
  })
 }
}
function flourMist(x,y,z,w,d){
 for(let i=0;i<247;i++){
  let a=roll(0,TAU),r=rng(),h=roll(.028,.146)*(1.06-.81*r),p=x+w*r*cos(a),q=z+d*r*sin(a);
  tri([p,y,q-h],[p+h,y,q+h],[p-h,y,q+.68*h],blend(0xbfa477,0xf1e3c2,1-.716*r),FLAGS)
 }
}
function rearWall(){
 for(let k=0;k<3;k++){
  let x=7.676+k*2.34;
  wall(x,.122,-7.073,2.34,.613,1.3,0x865240,RED);
  archFill(x,.102,-6.402,1.639,.771,0x2e1715,RED);
  box(x,.701,-7.012,2.38,.157,1.495,0x704a37,STONE);
  boilerFlame(x,.236,-6.394,1.27,.541);
  hotIron(x,.838,-6.81,.652,.739);
  box(x,3.806,-7.133,.14,.221,1.19,kitchenTimber,OAK);
  rod([x,3.731,-6.611],[x,2.223,-6.713],.03,iron,6);
  torus(x,2.13,-6.713,.119,.029,0x422a22,12);
  if(k===1)light(x,1.932,-6.261,5.817,[2.06,.965,.359])
 }
 box(10.002,3.987,-7.241,7.472,.221,1.018,0x5c3f2a,OAK);
 box(10.011,4.124,-7.417,7.372,1.366,.701,0x5f3f2e,RED);
 for(let j=0;j<16;j++)herbBunch(6.879+j*.399,3.987,-6.156,roll(.677,1.035),j%3===1);
 // Broad clock face above the small stair, with a beaten sun in the middle.
 at(2.147,3.77,-7.611,0,()=>{
  archFill(0,-1.811,0,4.868,5.68,0x35463c,FLAGS,18);
  arch(0,-1.793,0,4.873,5.728,.182,.314,0xc99062,STONE,18);
  for(let r of [1.646,1.79,2.074])torus(0,.322,.133,r,.064,0xbc7945,28,GILT);
  for(let j=0;j<24;j++){
   let a=TAU*j/24;
   let p=(r,d=0)=>[sin(a)*r+d*cos(a),.322+cos(a)*r-d*sin(a),.119];
   let q=j%3?.721:.381;
   tri(p(q),p(1.521,.071),p(.996,-.078),j%2?0xd09b41:0xd6bb81,GILT);
   rod(p(1.811),p(2.054),j%2?.03:.061,0xf3bf61,6,undefined,GILT)
  }
  ball(0,.342,.14,.477,.477,.226,0x79432e,12,8,GILT)
 });
 for(let s of [-1,1]){
  box(s*.11+2.147+2.876*s,4.939,-7.36,.234,3.091,.231,0x573220,OAK);
  for(let k=0;k<7;k++)herbBunch(2.147+s*3.179,6.67-k*.608,-7.167,1.091,k%2)
 }
}
function frontage(){
 at(217,52.092,121.49,PI,()=>{
  for(let s of [-1,1]){
   for(let k=0;k<3;k++){
    let x=s*(3.71+k*4.073);
    pillar(x,0,.293,.263,6.79,0xcd9678,RED);
    box(x,6.871,.347,.721,.296,.876,cream,STONE);
    if(k!==2)arch(x+2.033*s,0,.244,3.624,6.465,.233,.474,0xdaa582,STONE,14);
    if(k===2)lamp(x,2.091,.669,1.24)
   }
   for(let x of [5.74,9.804]){
    lancet(s*x,1.661,.121,2.636,3.949,cream,0x8d6447,GLASS,1);
    box(x*s,1.444,.47,3.057,.184,.98,cream,STONE);
    for(let n=0;n<4;n++)pot(x*s+n*.737-1.097,1.62,.694,.437,false)
   }
   if(s===1)for(let k=0;k<3;k++)barrel(s*(6.071+k*1.111),0,.77,1.186,true);
   else for(let k=0;k<4;k++)flourBag(s*(5.947+k*.697),.013,.763,.341)
  }
  box(0,6.978,.113,25.604,.311,.83,paleRose,STONE);
  arch(0,0,.407,5.967,7.453,.239,.552,0xf3d794,STONE,20);
  for(let k=-2;k<=2;k++)rod([k*1.106,4.96,.243],[k*1.106,6.452,1.867],.093,0x795537,6,.091,OAK);
  softCanopy([-3.22,6.481,1.891],[3.22,6.481,1.891],[3.22,6.819,.072],[-3.22,6.819,.072],0xb9522e,0xf8c782,.31,13);
  for(let i of [-1,1])brazierWall(2.47*i,2.94,.447,.86)
 })
}
function larder(){
 tile(203,131);
 at(203.346,44.107,131.34,0,()=>{
  for(let s of [-1,1]){
   let x=2.763*s;
   for(let k=0;k<3;k++){
    let z=-3.625+2.343*k;
    box(x,0,z,.977,.22,2.365,kitchenTimber,OAK);
    for(let j=0;j<2;j++){
     let t=z-.573+j*1.162;
     barrel(x,.208,t,1.218,true);
     if((k+j)%2)amphora(x,1.402,t,.56,pick([0xa05229,0x397569]));
     else flourBag(x,1.412,t,.337)
    }
   }
   box(x,2.378,-1.34,1.125,.161,7.37,0x955929,OAK);
   for(let j=0;j<4;j++)box(x-s*.323,0,j*2.36-4.828,.143,5.416,.154,0x582e1e,OAK);
   for(let j=0;j<12;j++){
    let t=-4.576+j*.573;
    if(j%3===0)crock(x,2.55,t,.858,0x9a4f2d);
    else if(j%3===1)amphora(x,2.56,t,.496,0xb66a38);
    else for(let q=0;q<4;q++)drum(x,2.563+.157*q,t,.267,.145,14,q%3?0xc58738:0xd19a53)
   }
   for(let j=0;j<3;j++)box(x,3.531+j*.741,-1.316,.177,.223,7.341,0x612e17,OAK);
   for(let j=0;j<15;j++)herbBunch(x-s*.526,4.336,-4.674+j*.421,.849,j%2)
  }
  for(let i=0;i<3;i++){
   let z=3.297-i*3.547;
   arch(0,0,z,5.986,6.621,.338,.408,0xa68b67,STONE,13);
   rod([0,6.448,z],[0,3.552,z],.03,0x50301d,5);
   torus(0,3.426,z,.137,.031,bronze,10,GILT);
   lamp(0,2.682,z,1.342,true)
  }
  barrel(-2.733,0,5.406,1.116,true);barrel(-1.836,0,5.88,.878);
  box(0,3.758,6.281,4.622,.172,.629,kitchenTimber,OAK);
  for(let j=-2;j<3;j++)amphora(j*.821,3.944,6.162,.681,j%2?0xa74d27:0xce8843);
  light(0,2.78,1.011,7.75,[.181,.412,.691],false)
 })
}
function bakehouse(){
 tile(217,130);
 at(217,52,130,PI,()=>{
  timberDress();rearWall();
  for(let s of [-1,1]){
   let x=s*5.888;
   for(let z of [-4.003,4.056]){
    carpet(x,.097,z,7.593,1.724,s>0?0xab6343:0xd2a45f,FLAGS);
    for(let k=-3;k<4;k++)for(let i of [-1,1])carpet(x+k*1.051,.104,z+.684*i,.886,.186,0x5d362b,FLAGS);
   }
   for(let k=-6;k<7;k++)carpet(1.497*s,.104,1.12*k,.264,.927,0x5f4935,FLAGS)
  }
  flourMist(5.36,.112,-2.21,3.04,1.142);
  for(let j=0;j<5;j++)flourBag(11.26,.115,-2.78+1.224*j,.389);
  for(let k=0;k<4;k++)barrel(-12.86,.102,-2.46+k*1.184,1.118,true);
  // Two work lamps keep the table readable when all the doors are dark.
  light(-5.323,3.44,1.518,4.993,[.973,.775,.468],false);
  light(5.77,3.01,-.316,5.423,[1.283,.884,.439],false)
 });
 frontage();larder();exhibit(223.219,53.812,129.397,'The last course','A sugared dragon in a bed of oranges. There is a silver key on the tray.','marchpane')
}
function kitchenActivity(){
 if(dd(cam.x,cam.z,217,130)>52*52||abs(cam.y-54)>25)return;
 for(let i=0;i<2;i++)instance(animal('spit'+i,()=>fixed(801+i,()=>turningRoast(i))),pose(null,217+(i?4.47:9.12),53.521,135.876,PI,time*(i?.47:.667)+i*4.142,0));
 rollPastry();showConfection()
}

// The pin and the hands share a target, including the pause at the end of a pass.
function breadStroke(){
 let t=ovenHours*3.366;
 let lift=smooth(.493,.993,sin(t*.193));
 return people[37]?.focus?0:(1-lift)*sin(t+.163*sin(t*2.027))-.71*lift
}
function pinHand(s){
 return {weight:1,hand:[211.61-.253*s,53.129,130.733-breadStroke()*.13],palm:[s*.27,-.931,.221],pole:[s*.91,-.882,-.337]}
}
function rollPastry(){
 let q=breadStroke(),[x,y,z]=pinHand(1).hand;
 at(211.61,y-.037,z,0,()=>{
  rod([-.342,0,0],[.342,0,0],.029,0x714328,10,.029,OAK);
  rod([-.185,0,0],[.185,0,0],.068,0xd99d62,14,.068,OAK);
  for(let side of [-1,1]){
   ball(side*.327,0,0,.031,.038,.036,0x694632,7,5);
   rod([side*.146,0,0],[side*.161,0,0],.071,0x7f4c2b,12,.071,OAK)
  }
  ball(.008,.066*cos(q*1.71),.066*sin(q*1.71),.041,.008,.009,0xffedcd,7,4)
 });
 let h=max(.011,.025-.007*q);
 ball(211.61,53.006,130.696,.19+.009*q,h,.207+.022*q,0xffdd98,13,5);
 for(let k=0;k<34;k++){
  let t=fract(ovenHours*.941+hash(k,572)),a=k*2.419,j=.013*(1-t);
  let lift=t*(1-t)*.493*(1-max(0,q));
  if(!people[37]?.focus)ball(211.61+sin(a)*(.162+t*.098),53.017+lift,130.698+.162*cos(a),j,j*.73,j,0xffedcd,4,3)
 }
}
function thePips(){
 fixed(4417,()=>{
  for(let side of [-1,1])for(let k=0;k<3;k++){
   let x=261.338+.208*sin(k*2.731+side),z=84.51+side*(5.904+2.602*k);
   let y=land(x,z)+.013;
   orangeTree(x,y,z,k===2?.625:.539+side*.033,AUBURN,true,4);
   for(let j=0;j<9;j++){
    let a=j*2.399+.216*k;
    rod([x+.629*cos(a),y+.047,z+.629*sin(a)],[x+.629*cos(a+.689),y+.029,z+.629*sin(a+.689)],.071,tint(0xbb9c7e,.87+.113*sin(j)),6,.068,STONE);
    if(j%4===1)lemonBud([x+.433*cos(a),y+.142,z+.455*sin(a)],.674,a)
   }
   for(let j=0;j<17;j++){
    let a=2.41*j,m=.667+.0186*j,p=[x+cos(a)*m,y-.011,z+sin(a)*m];
    for(let t of [-1,1])curledLeaf(p,a+t,.827+.622*sin(a),.142,.046,j%2?0x686824:0x677037);
    if(j%4===0)flowerBurst(p[0],y+.087,p[2],.084,0xf3d389)
   }
   let x1=x+.217;
   rod([x1,y,z],[x1-.052,y+.978,z+.157],.033,0x905c3a,7,.037,OAK);
   box(x1,.629+y,z+.112,.139,.121,.033,0xdfab77,OAK);
   for(let t=0;t<1+k;t++)box(x1-.039+.024*t,.629+y,z+.131,.01,.081,.009,0x69442a,OAK)
  }
 });
 exhibit(262.43,44.995,89.791,'Six little trees','Someone has cut a number into each stake. A copper cup with the mark of the gaol hangs from a branch. There are six shoots, all from the same season.','pips');
 let P=[262.43,45.189,89.791];
 rod([261.561,44.621,90.393],[262.532,45.064,89.726],.036,0x663919,8,.029,OAK);
 rod([262.532,45.064,89.726],P,.016,0x997451,7,.013,GILT);
 at(...P,.438,()=>{
  rod([0,0,0],[.079,-.082,0],.009,brass,6,.011,GILT);
  rod([0,0,0],[-.079,-.082,0],.009,brass,6,.011,GILT);
  frustum(0,-.258,0,.077,.171,.094,13,0xc2773e,GILT);
  drum(0,-.094,0,.099,.02,13,0xeda363,GILT);
  drum(0,-.079,0,.091,.008,13,0x3b1d17);
  for(let j=-1;j<2;j++)box(j*.022,-.211,.089,.009,.093,.011,0x462d20)
 })
}
