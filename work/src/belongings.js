// Objects have their own centre of mass. The wrist follows the elbow while the load hangs vertically.
const travellersLights=[];
function baggage(p){
 if(p.client)return 'market';
 if(p===grinder)return 'book';
 if(p.off)return '';
 if(p.look.guard)return (day===1||day===2)&&(p.route||p.seed%3===1)?'light':'';
 if(p.role==='Courier'||p.role==='Scribe'||p.role==='Clerk'||p.role==='Messenger'||p.role==='Herald')return 'letter';
 if(p.act==='sell'||p.shop)return '';
 if(p.role==='Minstrel')return 'lute';
 if(p.name==='Mella'||p.name==='Bessa')return 'cup';
 if(!p.route)return '';
 if(p.role==='Water carrier'||p.role==='Potter')return 'jug';
 if(p.role==='Baker')return 'bread';
 if(/Shopper|Greengrocer/.test(p.role))return 'apples';
 if(p.role==='Fisher')return 'fish';
 if(p.role==='Carter'||p.role==='Sailor')return 'rope';
 if(/Tailor|Clothier|Washerwoman|Handmaid/.test(p.role))return 'linen';
 if(p.role==='Courtier')return 'book';
 if(/Labourer|Porter|Cooper|Mason/.test(p.role)&&p.id%3===1)return 'pail';
 return ''
}
function stringedLute(){
 const bowl=0xba7940,neck=0x6f3e22;
 ball(0,0,0,.174,.216,.129,0x90502a,12,7,OAK);
 ball(0,.02,.06,.172,.214,.069,bowl,12,7);
 ball(0,.063,.125,.049,.049,.007,0x211411,10,5);
 torus(0,.063,.129,.053,.004,brass,13,GILT);
 for(let s of [-1,1])rod([s*.052,.158,.086],[s*.014,.263,.078],.042,bowl,7,.029,OAK);
 box(0,.188,.088,.057,.423,.039,neck,OAK);
 for(let i=0;i<7;i++)box(0,.22+.04*i,.11,.059,.004,.004,brass);
 box(0,-.044,.134,.118,.023,.014,neck);
 for(let i=-2;i<=2;i++)rod([i*.012,-.046,.144],[i*.005,.571,.12],.00148,cream,4);
 for(let j=0;j<3;j++)for(let s of [-1,1])ball(s*.039,.526+j*.027,.086,.018,.009,.012,brass,6,3,GILT)
}
function carryShape(kind,near){
 let n=near?12:7;
 if(kind==='letter'){
  rod([-.08,-.076,-.046],[.124,.191,.102],.032,cream,n,.031,0,3);
  rod([.016,.051,.024],[.035,.077,.038],.036,wine,n,.036);
  ball(.014,.061,.067,.025,.025,.01,wine,8,4);
  if(near)ball(.014,.061,.077,.009,.009,.005,brass,6,4,GILT)
 }else if(kind==='light'){
  lamp(0,-.48,0,.73,false);torus(0,-.048,0,.071,.008,brass,n,GILT);
  if(near)for(let v of [-1,1])box(0,-.449,v*.089,.018,.24,.018,bronze,GILT)
 }else if(kind==='fish'||kind==='bread'||kind==='apples'||kind==='pail'){
  let pail=kind==='pail',w=pail?.149:.208,d=pail?.32:.187,s=pail?0x9c795a:0xcd9b57;
  frustum(0,-.22-d,0,w*.76,d,w,n,s,OAK,2);
  if(pail)drum(0,-.241,0,w*.99,.014,n,0x4e7f81);
  for(let i=0;i<=4;i++)drum(0,-.22-d*(1-i/4),0,w*(.792+.059*i),.014,n,pail?iron:0xaf773c,0,0);
  torus(0,-.212,0,w,.013,pail?iron:s,n,0,0,PI);
  if(near)for(let i=0;i<9;i++){
   let a=i*TAU/9;rod([w*.78*sin(a),-.22-d,w*.78*cos(a)],[w*sin(a),-.204,w*cos(a)],.006,0x774327,4)
  }
  if(kind==='fish'){
   for(let j of [-1,0,1]){
    let x=j*.086;
    ball(x,-.204,0,.052,.052,.187,0x709094,n,4,GILT);
    tri([x,-.207,-.12],[x-.038,-.195,-.206],[x+.042,-.21,-.236],0x547583);
    ball(x-.027,-.185,.126,.009,.011,.009,ink,5,3)
   }
  }
  if(kind==='bread'){
   for(let i of [-1,0,1]){let x=i*.087;
    rod([x-.03,-.31,.064],[x+.08,-.049,-.037],.059,0xd48b3c,n,.047);
    ball(x+.08,-.049,-.037,.05,.067,.054,0xe2a44b,n,4);
    if(near)for(let j=0;j<3;j++)rod([x-.011+j*.014,-.157+j*.034,.067-j*.012],[x+.054+j*.014,-.14+j*.034,.067-j*.012],.009,0xa06229,4)
   }
  }
  if(kind==='apples')for(let i=0;i<10;i++){
   let h=i*.137+sin(6.7*i),x=sin(i*2.4)*.134,z=cos(i*2.4)*.133;
   ball(x,-.211+.037*sin(8*h),z,.059,.057,.06,[0x912820,0xa59632,0xc23a24][i%3],near?7:4,near?4:3)
  }
 }else if(kind==='jug'){
  lathe(0,-.45,0,[[.02,.071],[.14,.128],[.25,.112],[.32,.067],[.357,.047,0xdbae87],[.43,.048],[.441,.062]],n,0x9a4e35);
  torus(.004,-.093,0,.079,.014,0x853e32,n)
 }else if(kind==='rope'){
  for(let i=0;i<(near?5:2);i++)torus(i*.012,-.166-i*.004,i*.018,.148,.012,0xbf9a68,n);
  rod([-.102,-.076,-.036],[-.076,-.41,.082],.013,0xb88445,6)
 }else if(kind==='cup'){
  lathe(.057,-.039,0,[[0,.067],[.107,.077],[.139,.079,brass,GILT]],n,0x9a5838);
  torus(-.024,.034,0,.051,.011,bronze,n)
 }else if(kind==='book'){
  box(0,-.078,.024,.192,.249,.05,0x613c30);
  box(0,-.063,.025,.198,.217,.036,cream);
  box(0,-.016,.025,.201,.031,.058,0xaa733b);
  ball(.049,0,.059,.014,.014,.007,brass,n,4)
 }else{
  for(let j=0;j<3;j++){
   let c=[0xb68155,0xe5c8a3,0x8c3a36][j];
   box(.036,.023+j*.071,0,.32,.074,.237,c);
   box(-.048,.019+j*.071,.002,.029,.082,.239,tint(c,.69))
  }
 }
}
function holdLoad(kind,elbow,yaw,f,walk,near){
 let wrist=pose(elbow,near?-.019:0,near?-.344:-.302,near?.003:.012);
 let x=wrist[9],y=wrist[10],z=wrist[11],a=yaw+(kind==='rope'?1.45:0);
 let M=pose(null,x,y,z,a,-.043+.093*sin(f)*walk,.064*sin(f*.52));
 instance(animal('burden'+kind+near,()=>carryShape(kind,near)),M);
 if(kind==='light')travellersLights.push({p:[x,y-.31,z],r:3.85,rgb:[1.97,.79,.24],pulse:true})
}
