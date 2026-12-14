// Continuous tapering casts. Sections carry two radii in a transported frame.
// A ring can be sampled again to set scales, carved rims or rivets on its surface.
const BURNISH=37, SPILL=38, TUMBLE=39;
const deepMetal=0x30524d,oldCopper=0x567368,sunMetal=0xd39341,paleMetal=0xffce76;
function curvePoint(knots,u){
 let n=knots.length-1,v=clamp(u)*n,j=min(n-1,floor(v)),t=v-j;
 let A=knots[max(j-1,0)],B=knots[j],C=knots[j+1],D=knots[min(j+2,n)];
 return B.map((b,i)=>b+.5*t*(C[i]-A[i]+t*(2*A[i]-5*b+4*C[i]-D[i]+t*(-A[i]+3*b-3*C[i]+D[i]))))
}
function sweepCast(path,c=oldCopper,m=BURNISH,sides=12,subd=2,axis=[1,0,0],blend=.73,closed=true,flute=0){
 let K=path.map(p=>[p[0],p[1],p[2],p[3],p[4]??p[3]]),n=(K.length-1)*subd;
 let prev=axis,strip=[],arc=0;
 for(let i=0;i<=n;i++){
  let u=i/n,P=curvePoint(K,u),T=unit(sub(curvePoint(K,u+.00031),curvePoint(K,u-.00031)));
  let V=unit(cross(T,abs(dot(T,prev))>.998?(abs(T[1])<.76?up:[0,0,1]):prev)),U=unit(cross(V,T));
  let a=max(.00091,P[3]),b=max(.00091,P[4]);
  prev=U;
  let sample=(t,q=1,h=0)=>{
   let s=sin(t),k=cos(t),f=1+flute*cos(7*t);
   return plus(plus(P,times(U,k*(a*q+h)*f)),times(V,s*(b*q+h)*f))
  };
  if(i)arc+=hypot(...sub(P,strip[i-1].P));
  strip.push({sample,T,U,V,a,b,P:P.slice(0,3),arc})
 }
 const pt=(i,j)=>strip[clamp(i,0,n)].sample(j*TAU/sides);
 const normal=(i,j)=>{
  let d=sub(pt(i+1,j),pt(i-1,j));
  return unit(cross(sub(pt(i,j+1),pt(i,j-1)),d))
 };
 for(let j=0;j<sides;j++){
  let l=j/sides,r=(j+1)/sides;
  let A=pt(0,j),B=pt(0,j+1),a=normal(0,j),b=normal(0,j+1);
  if(closed)tri(strip[0].P,B,A,c,m);
  for(let i=1;i<=n;i++){
   let R=pt(i,j+1),L=pt(i,j),e=normal(i,j+1),d=normal(i,j);
   let F=unit(cross(sub(B,A),sub(L,A)));
   const N=T=>unit(plus(times(T,blend),times(F,1-blend)));
   let v=strip[i-1].arc,w=strip[i].arc,tint0=.924+.051*sin(l*TAU);
   vertex(A,N(a),l,v,c,m,tint0);vertex(B,N(b),r,v,c,m,tint0);
   vertex(R,N(e),r,w,c,m,.994);vertex(L,N(d),l,w,c,m,.994);mesh.face(true);
   A=L;B=R;a=d;b=e
  }
  if(closed)tri(strip[n].P,A,B,c,m)
 }
 return strip
}
function ridgeScale(A,B,C,D,peak,c,m=BURNISH){
 let O=times(plus(plus(A,B),plus(C,D)),.25),P=plus(O,peak);
 tri(A,B,P,c,m);tri(B,C,P,tint(c,1.04),m);
 tri(C,D,P,tint(c,.86),m);tri(D,A,P,tint(c,.915),m)
}
function lostWaxFace(x,y,z,size,weathered=true){
 at(x,y,z,0,()=>{
  let c=weathered?oldCopper:0xb0a795,d=weathered?deepMetal:0x675a48,g=weathered?sunMetal:0xe8d8ba,m=weathered?BURNISH:FLAGS;
  // Broad cranium narrowing at the cheeks and flaring over the nostrils.
  sweepCast([[0,.111,-.583,.287,.255],[0,.092,-.308,.731,.609],[0,.128,.117,.846,.733],[0,.128,.564,.751,.593],[0,.093,.962,.544,.371],[0,.007,1.383,.444,.254],[0,.019,1.781,.553,.336],[0,-.026,2.09,.508,.276],[0,-.09,2.242,.279,.182]],c,m,18,2,[1,0,0],.537);
  sweepCast([[0,-.159,.349,.471,.256],[0,-.422,.761,.551,.187],[0,-.689,1.274,.372,.141],[0,-.88,1.93,.352,.179],[0,-.813,2.156,.165,.101]],c,m,14,2);
  // The inside of the jaws is dark all the way to the outlet.
  sweepCast([[0,-.33,.697,.484,.17],[0,-.458,1.06,.393,.153],[0,-.507,1.405,.317,.094]],0x162a29,m,11,2);
  sweepCast([[0,-.53,.88,.461,.062],[0,-.625,1.198,.362,.059],[0,-.763,1.868,.272,.044]],0x332f2a,m,9,2);
  eachSide(s=>{
   // Paired brow plates, eye cavities, cheek and jaw flanges.
   ball(.664*s,.235,.74,.186,.176,.264,tint(d,.532),11,6,m);
   ball(.749*s,.239,.764,.138,.104,.158,0xffbc3d,10,5,GILT);
   ball(.86*s,.241,.805,.021,.083,.031,0x2c160e,7,4);
   sweepCast([[.37*s,.341,1.079,.039],[.568*s,.438,.856,.149,.095],[.777*s,.594,.26,.227,.148],[.926*s,.767,-.23,.173,.109],[1.131*s,.936,-.784,.018,.019]],g,m,9,2);
   sweepCast([[.439*s,.056,1.047,.048],[.684*s,.038,.691,.131],[.806*s,.009,.251,.211,.148],[.983*s,.077,-.153,.164,.086],[1.212*s,.283,-.989,.008]],c,m,9,2);
   for(let i=0;i<4;i++){
    let X=.647-.071*i,Y=-.051-.093*i;
    let v=[[s*X,Y,.679+.098*i,.113],[s*(.80-.046*i),Y-.072*i,.241+.063*i,.157,.124],[s*(.994-.081*i),Y-.137*i,-.262+.067*i,.126,.076],[s*(1.158-.136*i),Y-.181*i,-.852+.146*i,.009]];
    sweepCast(v,i%2?c:g,m,8,2)
   }
   // Forward-facing nostrils inside an eyelid-like ridge.
   at(.371*s,.173,1.973,.51*s,()=>{
    ball(0,0,.031,.163,.105,.096,tint(c,.846),8,5,m);
    ball(0,.014,.081,.098,.067,.064,0x14211f,9,5);
    sweepCast([[-.152,.007,.058,.023],[0,.119,.073,.039],[.171,.018,.049,.021]],g,m,6,3,[0,0,1])
   });
   sweepCast([[s*.563,-.139,.86,.065],[s*.482,-.191,1.271,.077],[s*.53,-.189,1.84,.048],[s*.201,-.209,2.211,.038]],g,m,7,3);
   // Horns sweep back, then turn upwards at the tips.
   let horn=sweepCast([[s*.408,.516,.111,.274],[s*.654,.739,-.268,.246],[s*.848,.95,-.806,.183],[s*.918,1.277,-1.319,.119],[s*.866,1.399,-1.83,.062],[s*.694,1.672,-2.114,.005]],g,m,11,3,up,.622,true,.093);
   detail(1,()=>{
    for(let i=1;i<=11;i+=2){
     let h=horn[i];
     for(let j=0;j<11;j++)rod(h.sample(j*TAU/11,1.025),h.sample((j+1)*TAU/11,1.025),h.a*.153,d,5,h.a*.154,m)
    }
    for(let i=0;i<10;i++){
     let t=i/9,X=(.463-.085*sin(PI*t))*s,H=.109+.069*sin(i*2.93)+(i===7?.133:0);
     let Z=1.036+.115*i;
     rod([X,-.177,Z],[X*.96,-.231-H,Z+.043],.054,paleMetal,7,.004,GILT,3);
     if(i<8){
      let Y=-.478-.24*t;
      rod([.829*X,Y-.084,Z+.046],[.802*X,Y+.066,Z+.12],.048,paleMetal,6,.003,GILT,3)
     }
    }
   });
   // Short whisker blades turn down past the cheek.
   sweepCast([[s*.452,-.021,1.84,.049],[s*.668,-.153,1.647,.061],[s*.791,-.214,1.218,.047],[s*.917,-.381,.958,.028],[s*.997,-.583,.889,.006]],g,m,6,3)
  });
  for(let j=0;j<6;j++){
   let Y=[.756,.82,.741,.589,.394,.31][j],Z=-.304+.334*j,r=.218-j*.016;
   let p=[0,Y+.194-.024*j,Z-.046];
   tri([-r,Y-.146,Z],[0,Y+.063,Z+.351],p,g,m);
   tri(p,[0,Y+.063,Z+.351],[r,Y-.146,Z],g,m);
   if(j<3)sweepCast([[0,Y-.091,Z,.121],[0,Y+.215,Z-.13,.119],[0,Y+.414-.061*j,Z-.378,.007]],c,m,8,2)
  }
 },size)
}
function dragonSpout(){
 // Plated, recurved neck. A return loop around the plinth gives the silhouette a base.
 const h=4.381;
 let neck=sweepCast([[.116,.159,.089,1.147,1.15],[0,.741,.16,1.039,1.009],[0,1.678,.408,.849,.948],[0,2.683,.038,.693,.846],[0,3.468,-.381,.535,.728],[0,4.055,-.421,.548,.559],[0,h,.012,.676,.548],[0,h+.091,.489,.747,.54]],deepMetal,BURNISH,22,4);
 for(let i=2;i<neck.length-3;i+=2){
  const S=neck[i],A=neck[i-2],B=neck[i+2];
  for(let j=0;j<10;j++){
   const a=j*TAU/10+(i%4)*.157084,rad=PI/10;
   let tip=unit(sub(S.sample(a),S.P));
   ridgeScale(A.sample(a,1,.047),S.sample(a-rad,1,.075),B.sample(a,1,.117),S.sample(a+rad,1,.075),times(tip,.167),j%5===3?0x8c8959:oldCopper)
  }
  if(i%4===0){
   let p=S.sample(PI*.5,.94),top=plus(p,[0,.051+i*.016,-.614]);
   sweepCast([[...p,.134,.275],[...top,.079,.159],[...plus(top,[0,.321,-.294]),.003]],sunMetal,BURNISH,9,2)
  }
 }
 lostWaxFace(0,h,.402,1.12);
 let path=[];
 for(let j=0;j<14;j++){
  let a=j*.611-.631,t=j/13;
  path.push([1.384*sin(a)*(1-.12*t),.074+t*1.57+.224*sin(a),1.141*cos(a)+.162,.572-.372*t])
 }
 let curl=sweepCast(path,oldCopper,BURNISH,12,3,up,.423,true,.066);
 detail(2,()=>{
  for(let j=1;j<curl.length-2;j+=2){
   let P=curl[j];
   for(let k=0;k<9;k++)rod(P.sample(k*TAU/9),P.sample((k+1)*TAU/9),.024,sunMetal,5,.024,GILT)
  }
 });
 // Ribbed folded fins with two layers of cast membrane.
 eachSide(s=>{
  let joint=[s*.79,1.488,.139],back=[s*1.818,3.36,-.607];
  let tips=[[s*2.091,4.739,-2.437],[s*1.761,3.131,-2.757],[s*1.534,1.885,-2.341],[s*1.106,.473,-1.249]];
  for(let j=0;j<4;j++){
   let t=tips[j],q=plus(times(plus(back,t),.5),[s*.088,.117,.145]);
   sweepCast([[...joint,.185],[...back,.09],[...q,.078],[...t,.016]],sunMetal,BURNISH,7,2,up);
   if(!j)continue;
   let a=tips[j-1],b=t,c=plus(times(plus(a,b),.459),[0,.216,.265]);
   let P=plus(times(plus(back,c),.5),[-s*.086,.1,.128]);
   for(let [A,B] of [[a,c],[c,b],[b,back],[back,a]])tri(A,B,P,j%2?oldCopper:deepMetal,BURNISH)
  }
  tri(joint,tips[3],back,oldCopper,BURNISH);
  // Foreclaws hook over the watercourse lip.
  let toe=[s*1.029,.471,1.283];
  sweepCast([[s*.638,2.232,.542,.294],[s*1.422,1.337,.169,.194],[...toe,.228],[s*.914,.231,1.579,.186]],oldCopper,BURNISH,9,3);
  for(let j=0;j<3;j++){
   let x=.916+(j-1)*.201;
   sweepCast([[s*x,.267,1.312,.105],[s*x,.246,1.59,.104],[s*x,.155,1.741,.061],[s*x,.035,1.768,.007]],sunMetal,BURNISH,7,2)
  }
 })
}
