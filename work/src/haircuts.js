// Hair is built in three layers. A scalp encloses the skull, broad combed locks
// describe the cut and a scattering of loose hairs breaks the outline.
// Units in this file are metres. The head origin is just below the chin.
function dresser(A,street=false){
 const F=facialStructure(A),{hair,hat,guard,rich,woman,trim}=A;
 const key=A.template,r=i=>hash(key,85142+i),rn=i=>2*r(i)-1;
 const style=F.style,old=A.age===4;
 const cap=!!hat||guard,kerchief=hat===4||hat===5;
 const tight=(!woman&&style===3||woman&&style===0)&&!cap;
 const turned=woman&&(style===2||style===4);
 const hairline=!woman&&style===4&&old?1:!woman&&style===1?.42:.0;
 let bun=woman&&!cap&&(turned||A.braid===2),loose=woman&&!cap&&style===3&&!bun;
 let plait=woman&&!cap&&!bun&&!loose;
 let part=(style===1||style===5?.367:.118)*Math.sign(rn(17)||1);
 let length=cap?.006:woman?.016:style===2?.032:style===4?.022:.011;
 let puff=cap?.003:woman?turned?.006:.008:style===1?.001:.006;
 if(tight)puff=.012;
 let tintOne=i=>tint(hair,.777+.387*r(i+18));
 let W=max(.111,.1019*F.width+.0058)+puff,H=.141*F.tall+.0051+puff;
 let B=.1321+puff,cy=.151*F.tall,cz=-.009;
 function arc(a){
  let c=cos(a),s=sin(a);
  let edge=1.695-.544*c+.211*abs(s)-.155*c*c;
  if(c>.0)edge-=hairline*(.4*c+.313*abs(s)*c);
  if(!cap&&woman)edge+=.07*cos(a*6)*c*c;
  if(!cap&&abs(a)<.7&&style===2)edge+=.123*cos(a*2.6);
  if(!cap&&style===0)edge+=.027*cos(a*47);
  // Trim around the ear. The centre back of the hairstyle reaches the nape.
  edge-=.151*exp(-pow((abs(s)-1.)/.024,2));
  if(c<0)edge+=.391*pow(-c,.74);
  return edge+.02*sin(7.0*a+key)
 }
 function scalp(a,b,h=0){
  return [(W+h)*sin(b)*sin(a),cy+(H+h)*cos(b),cz+(B+h)*sin(b)*cos(a)]
 }
 const scalpN=street?22:56;
 patchGrid(scalpN,street?9:18,(u,t,i)=>{
  let a=(u-.5)*TAU,b=arc(a)*max(.004,t);
  let groom=.00198*cos(17*a-2*t)*smooth(0,.921,t);
  let p=scalp(a,b,groom+(cos(a)<0?.0047:0));
  if(cos(a)<0)p[2]-=.0171*smooth(.324,.899,t)*abs(cos(a));
  let col=tint(hair,.713+.211*r(321+(i%scalpN))+.056*sin(21*a));
  return [p,col,TRESS,u*6,t,.802+.137*cos(1.671*t)]
 },true);
 function comb(pts,w,h,index,axis,threads=0,steps=13){
  let colour=tintOne(index);
  sweepLine(pts,street?max(4,floor(.482*steps)):steps,street?4:8,w,h,colour,TRESS,axis,.743);
  if(street||!threads)return;
  for(let k=0;k<threads;k++){
   const i=index*35+k+96,frizz=.0011+r(i)*.0014;
   let strand=pts.map(([x,y,z,q=1],j)=>{
    let u=j/(pts.length-1),amount=sin(PI*u);
    let dx=sin(i*.87+j*1.13)*frizz,dz=cos(i*.642+j*.682)*frizz*.84;
    let d=unit([x*.74,(y-cy)*.77,z-cz]);
    let loss=(.26+.51*r(i+15))*w*q+.0007;
    return [x+amount*dx+d[0]*loss,y+.0023*amount+d[1]*loss,z+amount*dz+d[2]*loss,q*(.76+.266*sin(j))]
   });
   let col=tint(colour,k===1?.651:1.439);
   sweepLine(strand,steps+4,4,.00111,.000791,col,TRESS,axis,.832)
  }
 }
 if(!kerchief&&!guard){
  // Sweep back from a part. Each layer ends at a different height behind the ear.
  for(let s of [-1,1]){
   let N=street?8:16;
   for(let j=0;j<N;j++){
    const n=j/N,i=(s===1?13:89)+j;
    let a=part,t=0;
    let half=.021+(.941+.02*r(i))*n;
    if(cap&&n<.431)continue;
    if(tight)continue;
    let pts=[];
    let lift=.006+.007*r(i+162),side=1;
    for(let k=0;k<=10;k++){
     let u=k/10,flow=sin(.812*PI*u),end=smooth(.58,1.02,u);
     let f=(.781+1.36*half)*u;
     a=mix(part*(1-half),s*(1.43+n*1.962),u*(1.232-.232*u));
     let lead=1.126-1.829*half-.483*hairline;
     let b=mix(lead,arc(a),.811*pow(u,1.32));
     b+=.041*cos(u*6.2+i)*flow;
     let height=(.001+.017*flow+lift*cos(4*u)*sin(2.91*u))*(cap?.15:1);
     if(style===5)height+=.011*flow;
     let p=scalp(a,b,height);
     if(j<3&&!cap){
      p[1]-=(style===1?.033:.009)*sin(u*PI)*(.94-1.42*n);
      p[2]+=.009*(1-n)*sin(u*PI)
     }
     let x=p[0],z=p[2];
     p[1]-=end*(length*(.55+.841*r(i))+(.026+.078*n)*(loose?1:!woman&&style===2?.81:.041));
     if(u>.462){p[0]+=s*.005*end*sin(14*u+i);p[2]+=.009*end*cos(9*u+i)}
     let q=.32+.68*pow(max(0,sin(u*PI)),.56);
     if(k===10)q=.028;
     if(k===0)q=.137;
     pts.push([...p,q])
    }
    let scale=cap?.57:1;
    let w=street?.026:.015+.0033*r(i+40);
    comb(pts,w*scale,(.011+.004*r(i))*scale,i,[0,.77,.54],cap?0:j<9?2:1)
   }
   // A number of individually directed temporal locks, hooked under the ear.
   for(let j=0;j<(street?3:6);j++){
    let n=j/(street?3:6),i=191+j+(s>0?31:0);
    let side=1.141+1.703*n;
    let curl=cap?.002:style===2?.026:.01;
    let L=cap?.012:loose?.173:!woman&&style===2?.131:!woman&&old?.069:woman?.035:.054;
    if(tight)L=.017;
    let pts=[];
    for(let k=0;k<9;k++){
     let u=k/8,a=s*(side+u*(.276+.208*n)+.081*sin(u*6.14+i));
     let b=(.79+.27*n)+(.941+.426*n)*u;
     let p=scalp(a,b,(cap?.001:.006)+.004*sin(u*PI));
     let v=pow(u,1.912);
     p[0]+=s*(curl*sin(6*u+2.1*i)*u*v);
     p[2]+=.005+.008*v*sin(u*10+i);
     p[1]-=v*(.91+.369*r(i))*L;
     let q=.216+.78*sin(u*PI*.944);
     pts.push([...p,k===8?.041:q])
    }
    comb(pts,street?.018:.013,.011,i,[s,0,.3],cap?0:2)
   }
  }
 }
 if(tight){
  // A field of close, dense coils lying on the scalp, with a few full curls
  // projecting at the hairline. The rows spiral to avoid a visible grid.
  let count=street?46:197;
  for(let j=0;j<count;j++){
   let f=(j+.219)/count,a=angular(j*2.39996322973),b=sqrt(f)*arc(a);
   let n=unit([sin(b)*sin(a),cos(b),sin(b)*cos(a)]);
   let p=scalp(a,b,.002),r0=(street?.032:.019)*(.74+.478*r(j));
   let heading=unit(cross(n,abs(n[1])>.84?[0,0,1]:up)),across=cross(heading,n);
   let points=[];
   let N=street?4:8;
   for(let k=0;k<=N;k++){
    let u=k/N,t=u*TAU*(1.074+.514*r(j+412))+a;
    let v=plus(plus(p,times(n,r0*(.86*sin(u*PI)-.146))),plus(times(heading,r0*.53*cos(t)),times(across,r0*.58*sin(t))));
    points.push([...v,k===N?.073:.61+sin(u*PI)*.382])
   }
   comb(points,.487*r0,.528*r0,j+178,n,!street&&j>count*.76?1:0,10)
  }
 }
 if(!cap&&(style===5&&!woman||style===1||loose||style===0&&!woman)){
  // A kicked-up cowlick or loose tendrils on one side of the face.
  let way=part>0?-1:1,L=street?3:7;
  for(let j=0;j<L;j++){
   let t=j/L,i=389+j;
   let C=[[-.041,.244,.098,.176],[-.024,.268,.097,.746],[.032,.259,.122,.927],[.068,.23,.111,.956],[.091,.198,.087,.661],[.094,.159,.081,.534],[.083,.147,.086,.068]];
   if(style===5)C=C.slice(0,5);
   let q=C.map(([x,y,z,w],k)=>[
     way*(x+.008*cos(k+2.44*j)+.012*t),
     cy+(y-.151)*F.tall+(.019*t+.002*rn(i))*sin(k*.61)-smooth(4,6,k)*.018*r(803+j),
     z-.016*t+.0067*sin(j*2.01+.84*k),w
    ]);
   q.at(-1)[3]=.031;
   comb(q,.0093,.0067,i,[0,0,1],2,17)
  }
 }
 if(!cap&&woman){
  // Flyaway pieces along the temples and the nape under the fastening.
  for(let side of [-1,1]){
   let C=style===3||style===2;
   for(let i=0;i<(street?1:3);i++){
    let g=.0024*i;
    let lock=[[.076,.232,.074,.189],[.092,.199,.073,.72],[.098,.161,.058,.96],[.105,.129,.067,.891],[.102,.093,.052,.641],[.092,.086,.045,.406],[.093,.072,.06,.32],[.095,.052,.069,.035]];
    if(!C)lock=lock.slice(0,5);
    lock.at(-1)[3]=.018;
    let pts=lock.map(([x,y,z,w],k)=>[side*(x-.006*rn(23)+g+.0043*cos(2.13*k+i)),y+.005*i-.003*rn(i)*k,z+.005*sin(.61*k+.87*i),w]);
    comb(pts,.00681,.0052,430+i,[side,0,.32],2,16)
   }
  }
 }
 if(turned&&!cap){
  // A straw plait fastened across the crown. Three interleaved sweeps, with an
  // alternating depth order and a darker thread in the seam.
  for(let pass=0;pass<3;pass++){
   let pts=[];
   for(let j=0;j<=39;j++){
    let u=j/39,a=(u-.5)*3.57,q=TAU*pass/3+u*13.36*PI;
    let b=.763-.207*cos(a)+.087*sin(q),p=scalp(a,b,.017+.006*cos(q*2));
    p[0]+=sin(a)*.022;p[1]-=.013*sin(a)*sin(a);
    pts.push([...p,.61+.41*pow(sin(PI*u),.364)])
   }
   comb(pts,.013,.009,120+pass,[0,0,1],1,street?18:71)
  }
  if(!street)for(let j=-4;j<=4;j++){
   let a=j*.337,p=scalp(a,.763-.207*cos(a),.032);p[0]+=.023*sin(a);p[1]-=.013*sin(a)**2;
   ball(...p,.0049,.0047,.0049,j===0?brass:ivory,7,5,GILT)
  }
 }
 if(bun){
  let height=style===2?.114:.196;
  for(let j=0;j<(street?4:8);j++){
   let pts=[];
   for(let k=0;k<=17;k++){
    let a=k*TAU/17,b=TAU*j/(street?4:8)+a*1.42,r=.049+.023*cos(b);
    pts.push([sin(a)*r,height+cos(a)*r,-.129+.027*sin(b)-.014*cos(a)])
   }
   comb(pts,.015,.016,j+17,[0,0,1],1,street?12:28)
  }
  rod([-.088,height+.009,-.146],[.091,height+.036,-.14],.0043,brass,7,.0022,GILT);
  ball(.089,height+.036,-.14,.009,.009,.009,0x2a9284,8,5,GILT)
 }
 if(plait){
  let side=part>0?-1:1;
  for(let i=0;i<3;i++){
   let p=[];
   for(let j=0;j<=26;j++){
    let t=j/26,a=j*1.369+i*TAU/3,q=1-t*.59;
    p.push([.036*sin(a)*q+.023*side*sin(t*2),.154-.39*t,-.115-.093*sin(t*2.27)+.016*cos(a*2)*q,q])
   }
   comb(p,.023,.016,i+287,[0,0,1],1,street?21:54)
  }
  drum(.019*side,-.201,-.188,.026,.024,10,trim,TWILL)
 }
 if(kerchief){
  eachSide(s=>{
   function edge(u,t){
    let a=.76+2.396*u+.062*t,fold=cos(u*TAU*6.37+sin(t*3.7)*.78);
    let r=.126+.029*t+.008*fold+.034*t*t;
    return [s*r*sin(a),.246-.32*t+.031*sin(a-1.16)*t+.013*fold*t*t,.012+(r+.016)*cos(a)-.078*t*t]
   }
   patchGrid(street?13:30,street?6:13,(u,t)=>[edge(u,t),tint(hat===5?0xf2dbb6:0xf7f2dc,.928+.072*sin(u*39.64+t*1.085)),TWILL,u,t,.87+.13*sin(t*PI)]);
   sweepLine(Array.from({length:13},(_,j)=>edge(0,j/12)),17,6,.0043,.0034,rich?brass:0xc8a670,rich?GILT:TWILL);
   if(!street)sweepLine(Array.from({length:27},(_,j)=>edge(j/26,1)),34,6,.0034,.0036,rich?brass:trim,TWILL);
   ball(s*.103,.176,.104,.0065,.0065,.0065,brass,8,5,GILT);
  })
 }
}
