// A wrap may be a piece of cloth, a strip of braid, a lining, or a leather binding.
// Every axial profile carries an independently controllable radius, depth and centre.
function cutForm(keys,n,m,c,mat,modify=null,cap=false){
 // Optional centre offsets need zero tangents, including the adjacent rows.
 if(keys.some(p=>p.length!==keys[0].length))keys=keys.map(([y,x,z,d=0,s=0])=>[y,x,z,d,s]);
 const yStart=keys[0][0],yEnd=keys[keys.length-1][0],params=[];
 for(let j=0;j<=m;j++){let y=mix(yStart,yEnd,j/m);params.push([y,...shapeAt(keys,y)])}
 patchGrid(n,m,(u,t,i,j)=>{
  const [y,rx,rz,cz=0,cx=0]=params[j];
  let a=u*TAU,p=[cx+sin(a)*rx,y,cz+cos(a)*rz];
  let info=modify&&modify(p,a,t,i,j);
  return [p,info?.[0]??c,info?.[1]??mat,info?.[2]??u,info?.[3]??t,info?.[4]??(.84+.16*t)]
 },true);
 if(!cap)return;
 for(let j of [0,m]){
  const [y,rx,rz,cz=0,cx=0]=params[j],row=[];
  const pt=a=>[cx+sin(a)*rx,y,cz+cos(a)*rz];
  for(let i=0;i<n;i++){
   let a=i*TAU/n,b=(i+1)*TAU/n;
   tri([cx,y,cz],pt(a),pt(b),c,mat,undefined,.82)
  }
 }
}
function headDress(A){
 let {trim,cloth,hat,guard,rich,woman}=A;
 const seed=A.key,dyed=hat===1||hat===3?tint(trim,1.02):0xe8dabe;
 const gem=rich?0x278b82:0xa36e3a;
 function bound(keys,c,mat=TWILL,fold=.0017,slant=1,full=false){
  cutForm(keys,36,12,c,mat,(p,a,t)=>{
    let k=cos(a*9.0+.8*t+seed)*.38+.48*sin(4*a-.62*t)+.32*sin(16*a+2*t);
    p[0]+=fold*k*sin(a);p[2]+=fold*k*cos(a);
    p[1]+=slant*(sin(a+.1)*.009+.003*sin(3*a-1.26)+.0034*cos(5*a+.67*t));
    return [tint(c,.946+k*min(.152,fold*23)),mat,a/TAU,t,.87+.13*smooth(0,.4,t)]
   },full)
 }
 function border(rx,y,rz,rad,c,mat=TWILL,slant=1,off=-.004){
  let pts=[];
  for(let i=0;i<=32;i++){
   let a=i*TAU/32;
   pts.push([rx*sin(a),y+slant*(.009*sin(a+.1)+.003*sin(3*a-1.26)+.0034*cos(5*a)),rz*cos(a)+off])
  }
  sweepLine(pts,45,6,rad,rad,c,mat,[0,1,0])
 }
 if(!hat&&!guard){
  if(rich){
   border(.117,.213,.134,.0044,brass,GILT,.51);
   for(let i=-5;i<=5;i++){
    let a=i*.26;
    ball(.12*sin(a),.213+.006*sin(a),.134*cos(a)-.003,.005,i? .005:.012,.006,i?0xefdaab:gem,8,5,GILT)
   }
  }
  return
 }
 if(hat===1||hat===3){
  // A rolled watch cap or a gathered cap of fulled wool, offset from its band.
  let watch=hat===1,fold=watch?.0026:.009;
  let dye=hat===3?blend(trim,cloth,.38):blend(trim,cloth,.14);
  bound(watch?[[.198,.135,.154,-.006,0],[.254,.139,.154,-.005,0],[.306,.102,.122,-.015,-.015],[.338,.052,.064,-.024,-.022],[.347,.003,.003,-.029,-.025]]:
       [[.209,.131,.148,-.004,0],[.241,.17,.177,-.008,-.012],[.278,.181,.185,-.011,-.028],[.315,.138,.153,-.029,-.037],[.341,.071,.094,-.046,-.046],[.349,.003,.004,-.054,-.049]],dye,TWILL,fold,watch?.86:1.44);
  const c=watch?tint(trim,.836):tint(cloth,.66);
  bound([[.195,.129,.144,-.003],[.202,.148,.162,-.004],[.226,.149,.165,-.004],[.238,.141,.162,-.004],[.244,.139,.157,-.004]],c,TWILL,.0019,1);
  border(.148,.211,.166,.0031,watch?dye:brass,watch?TWILL:GILT);
  border(.149,.218,.167,.0016,watch?dye:trim);
  if(!watch){
   let x=.102,y=.237,z=.123;
   ball(x,y,z,.022,.022,.012,brass,11,6,GILT);
   ball(x+.004,y,z+.01,.012,.012,.008,gem,10,5,GILT);
   let stem=[[x,y,z],[.119,.287,.121],[.133,.337,.092],[.124,.38,.012],[.094,.409,-.059]];
   sweepLine(stem,14,5,.0023,.0024,ivory,TWILL);
   patchGrid(15,6,(u,v)=>{
    let [xx,yy,zz]=shapeAt(stem.map((p,i)=>[i/4,...p]),u);
    let g=pow(sin(PI*u),.79),a=v*2-1,r=(.032+.006*cos(u*37)-.004*sin(u*52))*a*g;
    let c=tint(A.rich?0x368486:0xead5aa,.68+.28*(1-v)+.174*sin(u*94-a*5));
    return [[xx+r,yy+abs(r)*.86,zz+.005*g-r*.1],c,TWILL,u,v,.92]
   })
  }
 }else if(hat===2){
  bound([[.213,.148,.154,0],[.259,.14,.154,-.003],[.314,.113,.124,-.013],[.323,.101,.111,-.012],[.324,.004,.006,-.012]],0xcfa663,TWILL,.0031,.53);
  patchGrid(42,9,(u,t)=>{
   let a=u*TAU,r=.137+.133*t;
   let p=[sin(a)*r,.229+.011*sin(3*a+t*.89)*t-.042*t+.009*cos(2*a+.47),cos(a)*(r+.014)];
   return [p,tint(0xe4b773,.94+.099*cos(t*41)),TWILL,u*2,t,.81+.18*t]
  },true);
  bound([[.212,.147,.159,0],[.232,.151,.163,0],[.254,.146,.161,0]],trim,TWILL,.0015,.41);
  border(.148,.245,.163,.0022,tint(trim,1.37),TWILL,.41,0);
  let edge=[];
  for(let i=0;i<=42;i++){
   let a=i*TAU/42;
   edge.push([.27*sin(a),.187+.011*sin(3*a+.89)+.009*cos(2*a+.47),.284*cos(a)])
  }
  sweepLine(edge,49,6,.0043,.0034,0xab773b,TWILL,[0,1,0])
 }else if(hat===4||hat===5){
  const c=hat===5?0xf2dfc3:0xfff4d5;
  bound([[.203,.129,.139,-.006],[.245,.147,.158,-.002],[.284,.128,.154,-.019],[.321,.093,.126,-.029],[.342,.052,.066,-.038],[.352,.001,.001,-.043]],c,TWILL,.005,.44);
  bound([[.202,.129,.146,.002],[.214,.138,.148,.001],[.236,.145,.155,-.003]],0xdec8a5,TWILL,.0012,.36);
  border(.137,.214,.15,.0024,rich?brass:0xb78b56,rich?GILT:TWILL,.44,.002);
  border(.142,.22,.154,.0018,ivory,TWILL,.44,.002)
 }else if(hat===6||guard){
  const steel=cloth===0xe1d7bf?0xc4bb9e:0x777d7b;
  bound([[.17,.147,.156,0],[.23,.149,.153,-.004],[.285,.126,.132,-.009],[.344,.057,.069,-.008],[.357,.008,.013,0]],steel,GILT,.00037,.14);
  border(.149,.177,.157,.008,bronze,GILT,0,0);
  border(.152,.212,.157,.004,brass,GILT,0,-.002);
  for(let i=-6;i<=6;i++){
   let a=i*.47;
   ball(sin(a)*.151,.193,cos(a)*.157-.002,.005,.005,.005,brass,6,4,GILT)
  }
  eachSide(s=>{
   sweepLine([[.128*s,.21,.052],[.129*s,.144,.044],[.12*s,.099,.039],[.109*s,.066,.041,.73],[.104*s,.048,.044,.38]],10,10,.041,.011,steel,GILT,[s,0,.25]);
   rod([.131*s,.155,.056],[.103*s,.057,.061],.003,bronze,6,.004,GILT);
  });
  sweepLine([[0,.346,.034,.41],[0,.305,.116,.73],[0,.231,.154],[0,.164,.167],[0,.115,.169,.52]],14,8,.008,.005,brass,GILT)
 }
}

// Construction of a fitted doublet or kirtle. Secondary pieces (bindings, trim,
// slings and apron) use the exact same fitted profile, including its folds.
function tailoredBody(o,street=false){
 const D=tailoring(o);
 const A=o.look,{skin,guard,cloth,trim,woman,shoes,rich,gown,apron,pack}=A;
 const w=A.build*(woman?.89:.975),r=j=>hash(A.key,4187+j);
 const fur=woman?0xc9ad87:0x826550,old=A.age===4;
 const liver=guard?0x686361:cloth,metal=rich||guard?brass:tint(trim,1.38);
 const height=woman?1.028:1.012;
 const sleeve=guard?.219:.205;
 const profile=[
 [.701,.219,.154,-.01],[.774,.21,.156,-.008],[.914,.191,.145,-.013],
 [height-.032,.162,.117,-.011],[height+.051,.159,.119,-.002],[1.097,.169,.13,.002],
 [1.159,.177,.132,.005],[1.223,.186,.14,.011],[1.304,.202,woman?.147:.14,.007],
 [1.361,sleeve,.126,-.005],[1.389,.196,.111,-.007],[1.422,.148,.091,-.01],[1.44,.088,.079,-.012]
 ];
 const bodyAt=(a,y,d=0)=>{
  let [rx,rz,z]=shapeAt(profile,y),c=cos(a),s=sin(a);
  let b=sin(a*14+sin(y*15+a*4)*.54+A.key);
  let tension=exp(-((y-height)**2)/.009);
  let fold=(.003*b+.0015*sin(a*23+y*9.6))*(1.05+.97*tension+.6*(1-smooth(.74,1,y)));
  let crease=.006*sin(51*y+7*s+3*c)*tension+.004*sin(a*4+18*y)*smooth(.87,1.29,y);
  if(guard){fold*=.41;crease=.0025*cos(11*a)}
  let dx=(rx+fold+d)*w;
  let dz=(rz+fold+crease+d)*(.93+.07*w);
  return [s*dx,y,z+c*dz]
 };
 const lo=gown?height-.022:.696+.066*r(3);
 const n=street?17:40;
 patchGrid(n,street?14:32,(u,t)=>{
  let a=u*TAU,y=mix(lo,1.44,t),p=bodyAt(a,y);
  let border=!gown&&t<.048;
  let c=border?trim:guard?liver:tint(liver,.99+.023*cos(14*a+sin(y*15+a*4)*.54+A.key));
  return [p,c,guard?GILT:rich&&y<.98?BROCADE:TWILL,u*1.9,y*1.87,.79+.19*smooth(lo,lo+.185,y)-.09*exp(-((y-1.035)**2)/.0014)]
 },true);
 // The neck flares into the shoulders below the jaw hinge.
 let neck=woman?.055:.062;
 cutForm([[1.344,.126,.093,-.018],[1.399,.087,.079,-.011],[1.442,neck,.068,-.01],[1.481,neck*.94,.063,-.011],[1.556,neck*1.1,.067,-.008],[1.588,.072,.068,.002]],street?10:24,street?7:15,skin,30,(p,a,t)=>{
  p[2]+=.0027*cos(a*6.9+t*3);
  return [tint(skin,.89+.062*sin(2*a+t)),30,.5+sin(a)*.21,t*.62,.84+.129*sin(t*PI)]
 });
 if(street){commonClothes(o,D,bodyAt);return}
 const band=(f,h,col,mat=TWILL,depth=.006,slant=0,n=42,m=4)=>{
  patchGrid(n,m,(u,v)=>{
   let a=TAU*u,y=f+v*h+slant*sin(a)+.0024*cos(a*2+A.key);
   let p=bodyAt(a,y,depth+.0028*sin(PI*v));
   return [p,col,mat,u*2,v*.18,.86+.13*sin(v*1.87)]
  },true)
 };
 const seam=(pts,width,col,mat=TWILL)=>sweepLine(pts,pts.length,5,width,width*.78,col,mat);
 const rib=(path,n,thick,c,m=TWILL)=>{
  let curve=Array.from({length:n+1},(_,j)=>path(j/n));seam(curve,thick,c,m)
 };
 if(!gown){
  band(lo+.014,.027,trim,TWILL,.007);
  band(lo+.051,.006,metal,guard||rich?GILT:TWILL);
  band(lo-.001,.01,tint(trim,.61),TWILL,.005)
 }
 if(!A.bride&&gown){
  // Narrow pleats at the waist broaden into a scalloped, lined hem.
  const skirt=(a,t)=>{
   let c=cos(a),s=sin(a),y=mix(height+.009,.085,t);
   let dip=.023*t*t*(.46*sin(5*a+1.2)+.5*sin(10*a+1));
   let flare=.009+.084*t+.054*t*t;
   let drape=.012*sin(14*a+.52*t)+.009*sin(9*a+2.6*t)+.004*sin(23*a-1.4*t);
   let fold=drape*(.332+1.27*t);
   return [(w*.165+flare+fold)*s,y+dip,-.013-.029*t+(.129+.99*flare+fold+.037*t)*c];
  };
  patchGrid(72,20,(u,v)=>{
   let a=u*TAU,p=skirt(a,v),colour=v>.94?trim:cloth;
   return [p,tint(colour,.93+.076*sin(14*a+.52*v)),TWILL,u*2,v*2,.8+.17*smooth(0,.31,v)-.1*v**4]
  },true);
  for(let v of [.897,.933,.987,1]){
   let pts=Array.from({length:73},(_,j)=>skirt(TAU*j/72,v));
   seam(pts,v>.99?.005:.0039,v===.933?metal:v===.897?trim:blend(cloth,trim,.34),rich&&v===.933?GILT:TWILL)
  }
  if(rich)for(let i=0;i<28;i++){
   let a=i*TAU/28;
   let p=skirt(a,.919);
   ball(p[0]*1.013,p[1],p[2]*1.013,.0045,.008,.005,brass,5,3,GILT)
  }
 }else if(A.bride){
  cutForm([[.086,.347,.329,-.02],[.16,.341,.312,-.011],[.47,.295,.276,0],[.825,.224,.194,-.02],[1.023,.167,.128,0]],56,22,cloth,BROCADE,(p,a,t)=>{
   let s=.018*cos(a*14+.32*t)*(1-t);
   p[0]+=sin(a)*s;p[2]+=cos(a)*s;
   return [t<.041?trim:cloth,BROCADE,a*.43,t*1.5,.78+.21*t]
  });
  bridalCape(A)
 }
 const ferrule=0x795036;
 function strap(a0,a1,pa,pb,wide,color,depth,mat=TWILL){
  const pointOn=(t,q)=>{
   let y=mix(pa,pb,t),a=mix(a0,a1,t)+q*wide+.037*sin(PI*t);
   return bodyAt(a,y,depth+.003*(1-q*q))
  };
  patchGrid(5,18,(u,v)=>[pointOn(v,u*2-1),color,mat,u*.19,v,.94]);
  eachSide(s=>rib(t=>pointOn(t,s),20,.00172,blend(color,cream,.26),mat));
  return t=>pointOn(t,0)
 }
 function jewels(x,y,z,r=1){
  ball(x,y,z,.028*r,.03*r,.009*r,bronze,11,5,GILT);
  torus(x,y,z+.008*r,.022*r,.0036*r,brass,11,GILT);
  ball(x,y,z+.013*r,.013*r,.018*r,.01*r,trim===0x84362c?0x763c42:0x36767a,8,5,GILT)
 }
 if(guard){
  // Articulated, overlapping plates at the hips. Embossed edging is geometry.
  for(let i=0;i<3;i++){
   band(.791+.062*i,.058,tint(0x686262,.985+.115*i),GILT,.013-.0015*i);
   band(.789+.062*i,.009,bronze,GILT,.017);
  }
  for(let s of [-1,1]){
   for(let j=0;j<6;j++){
    const p=bodyAt((.622+.061*sin(j*.8))*s,1.107+.053*j,.014);
    ball(...p,.0064,.0064,.0068,brass,6,3,GILT)
   }
   rib(t=>bodyAt(s*(.89+.21*t),1.106+.24*t,.009),10,.0047,bronze,GILT)
  }
  jewels(...bodyAt(.45,1.321,.024),1.13)
 }else if(apron){
  let color=o.role==='Smith'?0x674431:/Tanner|Fisher|Cook/.test(o.role)?0x9b7a5a:0xd8bd92;
  const drape=(u,t)=>{
   let k=2*u-1,top=smooth(.21,.46,t);
   let a=(.54+.51*top+.089*sin(t*5))*k,y=1.32-.716*t+.014*cos(k*6+.53)*t;
   let p=bodyAt(a,max(y,.71),.012+.009*cos(a*9+t)*t);
   p[1]=y;
   p[0]*=1+.081*t;
   p[2]+=.03*top*t+.01;
   return p
  };
  patchGrid(20,22,(u,t)=>{
   let p=drape(u,t);
   let wear=.78+.16*cos(8*u+t*4)+.069*sin(t*41+u*22);
   return [p,tint(color,mix(1,wear,t*.71)),TWILL,u*.78,t*1.18,.95]
  });
  for(let s of [-1,1]){
   const a=s*.447;
   strap(a,s*.83,1.31,1.434,.067,tint(color,.81),.027);
   let p=drape(s>0?.86:.14,.01);ball(...p,.008,.009,.012,bronze,6,4,GILT);
   rib(t=>drape(s>0?1:0,t),23,.0028,tint(color,.72));
  }
  rib(t=>drape(t,.981),17,.0034,tint(color,.73));
  for(let q of [.61,.623])rib(t=>drape(t,q),17,.0029,tint(color,.8));
 }else{
  eachSide(s=>{
   strap(.078*s,.114*s,1.07,1.272,.053,tint(trim,.73),.008);
   strap(.112*s,.836*s,1.27,1.425,.082,trim,.008);
   rib(t=>bodyAt(s*(.122+.739*t),1.269+.151*t,.018),11,.0029,metal,rich?GILT:TWILL);
   if(woman&&gown&&!pack){
    rib(t=>bodyAt(s*(.52+.34*t),1.056+.257*t,.009),13,.0031,blend(cloth,trim,.3));
   }
  });
  for(let j=0;j<5;j++){
   let y=1.083+.0346*j;
   for(let s of [-1,1]){
    const p=bodyAt(.114*s,y,.013);
    ball(...p,.0049,.0052,.0055,metal,6,3,rich?GILT:TWILL);
    let q=bodyAt(-.114*s,y+.0279,.012);
    rod(p,q,.0023,rich?brass:0xf1d6ad,5,.0021,rich?GILT:TWILL)
   }
  }
  if(rich||o.role==='Minstrel'){
   for(let s of [-1,1])rib(t=>bodyAt(s*(.003+.91*t),1.232+.19*pow(t,1.49),.027),13,.0043,brass,GILT);
   jewels(0,1.224,.184,1.07)
  }else if(pack||o.role==='Courier'||r(35)<.73){
   let sling=strap(-1.121,1.039,1.011,1.407,.112,blend(shoes,0xb0713e,.34),.024);
   let p=sling(.694);
   torus(...p,.022,.004,bronze,9,GILT);
   ball(...sling(.64),.0065,.0065,.0066,brass,6,3,GILT)
  }
 }
 cutCollar(o,D,bodyAt,false);
 // Buckled belt, tongue and stitched edge.
 let leather=blend(shoes,0xb27044,.26),angle=.01+(.5-r(4))*.018;
 if(apron){
  band(height,.032,leather,TWILL,.043,angle)
 }else{
  band(height-.009,.064,leather,TWILL,.021,angle);
  band(height+.002,.0038,0xad835e,TWILL,.024,angle);
  band(height+.044,.0037,tint(leather,.62),TWILL,.024,angle);
 }
 let fy=height+.024,fz=apron?.177:.144;
 let buckle=[[-.034,fy-.024,fz],[.031,fy-.024,fz],[.035,fy+.019,fz],[.024,fy+.024,fz],[-.029,fy+.024,fz],[-.035,fy+.016,fz],[-.034,fy-.024,fz]];
 sweepLine(buckle,16,6,.0046,.0041,brass,GILT);
 rod([-.03,fy,fz],[.013,fy,fz+.008],.0031,brass,5,.0023,GILT);
 for(let i=1;i<=4;i++){
  let p=bodyAt(.238+.142*i,fy+angle*i*.184,(apron?.046:.024));
  ball(...p,.004,.004,.006,bronze,6,3,GILT)
 }
 if(!rich||pack){
  const size=woman?.83:1;
  at(-.18*w,.927,.085,-.85,()=>{
   cutForm([[-.074,.021,.019],[-.059,.073,.042],[.001,.084,.053],[.042,.076,.042],[.057,.061,.018],[.063,.037,.013]],18,13,leather,TWILL,(p,a,t)=>{
    p[2]+=.0041*sin(7*a)*sin(t*PI);
    return [tint(leather,.81+.086*sin(a*7)),TWILL,a*.08,t*.27,.82+.18*t]
   });
   const flap=(u,v)=>[(u-.5)*.14,.063-v*.071+abs(u-.5)**2*.1*v,.015+.043*sin(v*PI*.63)-.08*(u-.5)**2];
   patchGrid(12,9,(u,v)=>[flap(u,v),tint(leather,1.18),TWILL,u*.26,v*.21,.97]);
   rib(u=>flap(u,1),12,.002,0xb2865c);
   ball(0,.009,.061,.011,.011,.005,bronze,8,4,GILT);
   for(let s of [-1,1])rod([s*.047,.054,.008],[s*.046,.111,-.027],.009,shoes,6,.011,TWILL)
  },size)
 }
 if(pack){
  if(o.role==='Porter'||o.role==='Water carrier')amphora(0,.88,-.231,.57,0xa66344);
  else{
   at(0,1.097,-.211,0,()=>{
    cutForm([[-.219,.094,.055],[-.199,.162,.089],[.092,.165,.102],[.151,.128,.087],[.187,.104,.062],[.209,.063,.038]],24,11,0x977351,TWILL,(p,a,t)=>{
     p[2]+=.009*sin(12*a)*t;return [tint(0xa98858,.92+.079*cos(a*8)),TWILL,a*.23,t*.79,.77+.19*t]
    });
    for(let s of [-1,1]){
     sweepLine([[s*.089,-.185,-.076],[s*.097,.089,-.091],[s*.09,.165,-.077],[s*.085,.183,.033],[s*.11,.304,.243]],13,5,.016,.0058,leather,TWILL)
    }
    rod([-.193,.16,-.019],[.193,.16,-.019],.061,blend(trim,cloth,.61),12,.062,TWILL,3);
   })
  }
 }
 if(!A.bride&&D.shawl){
  const length=guard?1.116:.689+.167*r(983);
  function fall(u,v){
   let a=u*2-1,k=sin(a*15+.63*sin(v*6))+sin(a*31+5*v)*.31;
   return [a*(.194+.115*v),1.411-length*v-.046*a*a-.021*cos(a*10)*v*v,-.112-.189*v+.065*a*a-.052*sin(PI*v)+(.019+.016*v)*k]
  }
  patchGrid(41,18,(u,v)=>[fall(u,v),u<.023||u>.977||v>.947?metal:trim,TWILL,u*1.7,v*2,.78+.16*v]);
  rib(u=>fall(u,.932),40,.0043,guard?bronze:cloth,TWILL);
  rib(u=>fall(u,1),40,.0051,tint(trim,.77));
  eachSide(s=>{
   let X=s*.173*w;ball(X,1.39,.066,.034,.031,.019,bronze,9,6,GILT);
   ball(X,1.39,.082,.021,.022,.012,brass,8,4,GILT)
  })
 }
}
function cutSleeves(A,lower,dyed=A.cloth){
 const {guard,cloth,trim,shoes,apron,woman,skin,rich}=A;
 let c=guard?0x6e6964:dyed,m=guard?GILT:TWILL;
 let W=woman?.796:.919,full=rich||A.gown||A.hat===1,weight=guard?.0031:.0061;
 if(!lower){
  cutForm([[-.338,.043,.045],[-.298,.067,.067],[-.246,.074,.076],[-.219,.076,.074],[-.168,.074,.081],[-.089,.082,.086],[-.03,.087,.095],[.021,.081,.09],[.045,.064,.074],[.063,.039,.045],[.071,.014,.018],[.073,.003,.004]],20,22,c,m,(p,a,t)=>{
   let r=sin(a*7+.83*sin(t*4.2))*sin(PI*t)+sin(54*t+4*cos(a+.62)+2*cos(2*a+.91))*exp(-((t-.31)**2)/.024);
   let fold=r*weight+(full?.013:0)*sin(t*PI);
   p[0]=(p[0]+sin(a)*fold)*W;p[2]=(p[2]+cos(a)*fold)*W;
   return [t<.12?trim:tint(c,.946+.052*r),m,a*.27,t,.81+.17*smooth(0,.34,t)]
  });
  if(guard){
   for(let j=0;j<3;j++){
    let w=.111-j*.007;
    cutForm([[-.077,w,w+.008],[-.062,w+.002,w+.01],[-.019,w-.01,w],[.004,w-.023,w-.017]],17,5,c,GILT,(p,a,t)=>{
     p[1]+=.076-j*.058;return [t<.13?brass:tint(c,1.2-.082*j),GILT,a*.3,t,.85+.115*t]
    })
   }
  }else{
   const radius=W*(full?.098:.08);
   cutForm([[-.263,radius,radius],[-.245,radius+.004,radius+.003],[-.227,radius+.001,radius+.004]],17,6,trim,TWILL,(p,a,t)=>{
    p[1]+=.004*sin(4*a+.41);return [t<.17||t>.87?rich?brass:tint(trim,.8):trim,TWILL,a*.31,t*.18,.91]
   });
   if(apron||A.pack){
    for(let i=0;i<3;i++)at(0,-.261-i*.028,0,0,()=>cutForm([[-.014,.069*W,.071*W],[.003,.082*W,.082*W],[.017,.069*W,.071*W]],15,4,blend(0xe8d9b9,cloth,.16),TWILL))
   }
  }
  return
 }
 let bare=apron||A.pack;
 let inner=bare?skin:c;
 cutForm([[-.289,.029,.032],[-.242,.039,.043],[-.182,.043,.048],[-.098,.058,.059],[-.052,.063,.064],[-.017,.061,.062],[.031,.053,.054],[.052,.025,.033]],18,17,inner,bare?30:m,(p,a,t)=>{
  let b=sin(7*a+2*t)*.0021+(bare?0:.0038)*sin(31*t+2*sin(a*3));
  p[0]=p[0]*W+sin(a)*b;p[2]=p[2]*W+cos(a)*b;
  return [inner,bare?30:m,a*.21,t*.63,.89+.11*sin(3*t)]
 },true);
 if(guard||!bare){
  const c1=guard?shoes:trim;
  cutForm([[-.276,.042,.044],[-.251,.046,.049],[-.219,.048,.052],[-.194,.046,.05]],16,6,c1,TWILL,(p,a,t)=>{
   p[0]*=W;p[2]*=W;p[1]+=.002*sin(a*4);
   return [t<.18||t>.88?guard||rich?brass:tint(trim,1.31):c1,t<.18&&guard?GILT:TWILL,a*.22,t,.94]
  });
  for(let j=0;j<2;j++)ball(.003,-.227-j*.021,.049*W,.005,.006,.006,brass,6,3,GILT)
 }else if(A.key%5===2||A.character==='Lysa'){
  drum(0,-.252,0,.04*W,.009,15,bronze,GILT);
  drum(0,-.232,0,.043*W,.007,15,trim,TWILL)
 }
 // A palm has separate metacarpal contours and four curling, jointed fingers.
 const col=guard?shoes:skin,mat=guard?TWILL:30;
 cutForm([[-.36,.011,.021,.011],[-.342,.021,.047,.011],[-.302,.031,.049,.008],[-.28,.033,.04,.003],[-.262,.03,.031,0]],12,8,col,mat,(p,a,t)=>{
  p[0]*=W;p[2]*=W;return [col,mat,a*.15,t*.22,.88+.11*t]
 });
 for(let j=0;j<4;j++){
  let z=(.043-j*.021)*W,length=[.062,.072,.065,.052][j]*W,x=-.004;
  sweepLine([[x,-.332,z,1.14],[x-.003,-.35,z,.956],[x-.008,-.34-.49*length,z-.001,1],[x-.019,-.34-.801*length,z-.002,.91],[x-.028,-.34-length,z-.002,.77],[x-.032,-.342-length,z-.002,.21]],8,7,.0104*W,.0103*W,tint(col,.97+.009*j),mat);
 }
 sweepLine([[.004,-.288,.026*W,1.3],[-.016,-.311,.051*W,1.15],[-.026,-.331,.057*W,.95],[-.032,-.35,.051*W,.74],[-.032,-.352,.047*W,.34]],10,7,.014*W,.014*W,col,mat)
}
function cutHose(A,foot,sole=false){
 const {woman,shoes,guard,cloth}=A,leather=tint(shoes,1.22),fine=woman?.929:1;
 if(!foot){
  let c=blend(cloth,shoes,.73);
  cutForm([[-.464,.056,.061],[-.427,.071,.07],[-.381,.077,.077],[-.32,.078,.079],[-.23,.083,.087],[-.117,.091,.103],[-.043,.1,.111],[.05,.094,.094]],15,17,c,TWILL,(p,a,t)=>{
   let k=sin(t*42+cos(a)*3+.7*sin(3*a))*exp(-((t-.211)**2)/.023)+sin(a*7+2*t)*.46;
   p[0]+=.005*k*sin(a);p[2]+=.005*k*cos(a);
   return [tint(c,.92+.071*k),TWILL,a*.19,t*1.15,.91]
  },true);
  return
 }
 if(!sole){
 cutForm([[-.41,.046,.047,-.008],[-.344,.05,.053,0],[-.271,.051,.056,-.006],[-.146,.066,.075,-.012],[-.091,.07,.079,-.011],[-.051,.073,.078,-.006],[.021,.062,.068,0]],17,18,shoes,TWILL,(p,a,t)=>{
  let f=.0047*sin(t*57+2*sin(a+.61))*(1-smooth(.14,.6,t));
  p[0]=(p[0]+sin(a)*f)*fine;p[2]+=cos(a)*f;
  return [t>.77?leather:shoes,TWILL,a*.27,t,.91+.064*cos(t*14+a*3)]
 });
 for(let [y,rx,rz,d] of [[-.066,.081,.088,-.011],[-.099,.079,.087,-.013],[-.305,.057,.064,0]]){
  cutForm([[y-.012,rx*.96,rz*.98,d],[y,rx,rz,d],[y+.012,rx*.97,rz,d]],13,4,leather,TWILL);
  box(.011,y-.006,d+rz,.018,.013,.005,bronze,GILT)
 }
 return
 }
 cutForm([[-.449,.057,.124,.054],[-.439,.064,.136,.053],[-.42,.066,.134,.05],[-.399,.06,.119,.046],[-.39,.054,.084,.025],[-.371,.05,.074,.008],[-.352,.043,.047,0]],19,13,shoes,TWILL,(p,a,t)=>{
  p[0]*=fine*(.95+.12*cos(a));
  p[1]+=.008*pow(max(0,cos(a)),4);
  return [t<.138?tint(shoes,.64):leather,TWILL,a*.27,t*.36,.813+.163*t]
 },true)
}
