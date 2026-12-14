// Hook street furniture. Use the same hanging, ware and awning vocabulary in the
// other wards at different scales. All can be inspected from above and below.
function vineFall(x,y,z,w,h,flowers=0,thick=1){
 at(x,y,z,0,()=>{
  let count=ceil(w*2.53*thick)+1;
  for(let i=0;i<count;i++){
   let u=w*((i+.5)/count-.5),f=roll(.23,1)*h,n=ceil(f*3.5),k=roll(.14,4),C=pick([0x48572a,0x476736,0x50732a,0x6b783e]);
   const P=t=>[u+.129*sin(t*7+k),-f*t+.053*sin(t*6),.06+.13*sin(t*3+k)+.045*cos(t*9.4)];
   let last=P(0);
   for(let j=0;j<=n;j++){
    let t=j/n,Q=P(t),s=(1-t*.59)*roll(.91,1.16);
    if(j)rod(last,Q,.012,0x645329,4,.008);
    if(!(j%2))ball(Q[0],Q[1],Q[2],.311*s,.351*s,.245*s,tint(C,roll(.923,1.216)),6,3,FOLIAGE,.37);
    detail(2,()=>{
     for(let p=0;p<5;p++){
      let a=PI*(p*.331+j*.65);
      twigLeaf(...Q,a,-s*roll(.15,.36),s*roll(.267,.527),s*roll(.069,.124),tint(C,roll(.928,1.87)),.047)
     }
     if(!flowers||!odds(.49))return;
     let c=tint(flowers,roll(.781,1.17));
     for(let k=0;k<5;k++){
      let l=k*2.408;
      let p=[Q[0]+s*.083*sin(l),Q[1]+s*.11*cos(l),Q[2]+s*.227];
      let N=4;
      for(let r=0;r<N;r++){
       let a=l+TAU*r/N,b=a+TAU/N;
       let F=(z,d,t)=>[p[0]+z*cos(t),p[1]+z*sin(t),p[2]+d];
       tri(p,F(.084*s,.052*s,a),F(.084*s,.052*s,b),tint(c,.77+.13*r))
      }
     }
    });
    last=Q
   }
  }
 })
}
function silkLean(x,y,z,w,d,drop,c,trim=almond){
 // Wide, translucent-looking pleats run away from the line of the stall.
 let n=ceil(w/.498);
 at(x,y,z,0,()=>{
  let p=(t,f,k=0)=>[w*(t-.5),-drop*f-.218*sin(PI*f)+.041*cos(TAU*n*t)+.076*f*cos(2*PI*t)+k,d*f];
  for(let j=0;j<n;j++){
   let a=j/n,b=(j+.5)/n,t=(j+1)/n;
   let F=j===0||j===n-1?trim:j%2?c:tint(c,.857);
   for(let [u,v] of [[0,.19],[.19,.372],[.372,.603],[.603,.836],[.836,.883],[.883,1]]){
    let C=u===.836?trim:F;
    for(let [q,r] of [[a,b],[b,t]])quad(p(q,v),p(r,v),p(r,u),p(q,u),C,LINEN,(r-q)*1.881,v-u,.943,1,q*1.881,u)
   }
   for(let [q,r] of [[a,b],[b,t]]){
    let Q=p(q,1,-.224),R=p(r,1,-.224),T=p(b,1,-.347);
    quad(Q,R,p(r,1),p(q,1),F,LINEN);
    tri(Q,T,R,trim,LINEN)
   }
   if(j%2===0){
    let A=p(b,1.006,-.314);
    if(j%4===0)detail(2,()=>hangingLight(...A,.281,.494,bronze,false));
    else detail(2,()=>rod(A,plus(A,[.02,-.189,.023]),.023,trim,5,.046))
   }
  }
  beam(p(0,0),p(1,0),.085,oak,OAK);
  beam(p(0,1),p(1,1),.103,walnut,OAK);
  for(let q of [0,1]){
   beam(p(q,0),p(q,1),.088,walnut,OAK);
   rod(p(q,1),p(q,0,.32),.037,brass,6)
  }
 })
}
function woolBolt(x,y,z,w,r,c,angle=0){
 at(x,y,z,angle,()=>{
  rod([0,0,-w*.5],[0,0,w*.5],r,c,12,r,BROCADE,3);
  rod([0,0,-w*.54],[0,0,w*.54],.034,oak,7,.034,OAK,3);
  for(let s of [-1,1]){
   rod([0,0,s*w*.34],[0,0,s*w*.35],r+.006,brass,12,r+.006,GILT,3);
   torus(0,0,s*w*.502,r*.79,.008,tint(c,1.36),12)
  }
 })
}
function dyedStock(x,y,z,a,s=1,hit=true){
 at(x,y,z,a,()=>{
  box(0,-.094,0,2.116,.824,.892,0xb39165,OAK);
  if(hit)solid(0,-.084,0,2.121,.903,.87);
  for(let k of [-1,1])box(0,.634,k*.466,2.259,.111,.123,walnut,OAK);
  endCloth(0,.776,.263,1.867,.643,indigo,0xc48541);
  for(let j=0;j<5;j++)woolBolt((j-2)*.393,.947,.022,.971,.187,marketShade[(j+3)%6]);
  for(let j=0;j<3;j++)woolBolt((j-1)*.389-.18,1.251,-.013,1.02,.174,marketShade[j]);
  woolBolt(.033,1.56,.058,1.18,.197,wine,.098)
 },s)
}
function endCloth(x,y,z,w,h,c,b){
 carpet(x,y,z-.132,w,.793,c,BROCADE);
 hangingKilim(x,y,z+.234,w,h,c,b)
}
function grainSack(x,y,z,s,c,flour=false){
 at(x,y,z,0,()=>{
  const sack=pick([0xceb590,0xd9b87a,0xd8ccaf,0xc59557]);
  lathe(0,0,0,[[0,.182],[.071,.272],[.262,.318],[.516,.307],[.622,.248],[.611,.279],[.511,.33]],10,sack,LINEN);
  for(let j of [.271,.318])drum(0,j,0,.32,.015,11,0x87543a);
  drum(0,.627,0,.249,.009,10,c);
  ball(0,.604,0,.235,.154,.217,c,8,4,0,.166);
  if(!flour)detail(3,()=>{
   for(let j=0;j<36;j++){
    let a=2.4*j,r=.224*sqrt((j+.39)/36);
    ball(r*cos(a),.631+.137*sqrt(1-(r/.23)**2),r*sin(a),.036,.031,.039,tint(c,roll(.872,1.285)),4,2);
   }
  })
 },s)
}
function pepperRopes(x,y,z,n=3,dry=0){
 at(x,y,z,0,()=>{
  let len=n*.248;
  box(0,0,0,len+.352,.054,.072,oak,OAK);
  for(let j=0;j<n;j++){
   let X=(j+.5-n*.5)*.248,h=roll(.788,1.443);
   rod([X,0,0],[X,-h,0],.013,oak,4);
   for(let k=0;k<ceil(h*13);k++){
    let a=.477+j+k*2.4,b=cos(a),d=sin(a),Y=-h+k*.066;
    if(dry)ball(X+.067*b,Y,.069*d,.062,.094,.077,pick([cream,0xffd1ba,0xebc29c]),6,4);
    else{
     let P=[X,Y,0],Q=[X+.12*b,Y-.053,.12*d],R=[X+.069*b,Y-.237,.083*d],C=pick([0xb82313,0xe74a0d,0x8b1918,0xff8133]);
     rod(P,Q,.019,C,5,.049);rod(Q,R,.049,C,5,.006)
    }
   }
  }
 })
}
function feastingTrestle(x,y,z,a,t=0){
 at(x,y,z,a,()=>{
  let w=2.099;
  box(0,.798,0,w,.116,.901,0xb57246,OAK);
  eachSide(s=>{
   eachSide(k=>box(s*.901,-.754,k*.36,.13,1.6,.136,walnut,OAK));
   box(0,.161,s*.341,w-.07,.17,.107,0x985e36,OAK);
  });
  solid(0,-.301,0,w,1.16,.841);
  endCloth(.09,.928,.142,1.273,.774,marketShade[t],marketShade[(t+1)%6]);
  if(t===0||t===2){
   for(let j of [-1,0,1])grainSack(j*.651,.934,-.102,roll(.732,.984),[0xe9d7b7,0xe7a63e,0x813828][j+1],j<0);
   for(let j of [-1,0,1])crock(j*.481,.923,.264,.66,pick(dye))
  }else{
   let ceramic=[0xb97446,0x3a6066,0xb88d46,0x952f21,0x947245];
   for(let i=0;i<5;i++){
    let s=(.846+.253*cos(i*1.564)),c=pick(ceramic);
    amphora(.414*(i-2),.936,-.073,.716*s,c,true);
    let f=.273*s;
    drum(.414*(i-2),.936+f,-.073,.234*s,.049,10,brass,GILT);
    crock(.412*(i-2),.937,.274,.588,ceramic[(i+1)%5])
   }
  }
 })
}
function frontDisplay(o,fn){
 // Use the road level at the display, independent of the threshold.
 let x=o.x,z=o.z;
 at(x,0,z,o.a,()=>fn(o.w,o.d,o.y))
}
function hookTrading(){
 // The sloping fronts of the salt store, dyer and tailor. Keep each
 // threshold free and let the stepped foundations show on the low side.
 for(let [i,offset,t] of [[23,-2.79,1],[24,2.726,0],[25,-2.733,2],[26,3,2],[27,-3.419,1],[28,-2.705,0],[29,3.192,3],[30,2.977,0],[31,-3.071,1]]){
  const h=homes[i];
  frontDisplay(h,(X,Z,Y)=>{
   let u=Z+.836,y=pavingLevel(offset,-u);
   if(i===29)dyedStock(offset,y+.021,u,0,.943);
   else feastingTrestle(offset,y+.048,u,0,t);
   let a=offset<0?-1:1;h.displaySide=a;
   if(i===27||i===31||i===23||i===25){
    h.shadeSide=a;let x=offset-.11*a;
    silkLean(x,y+3.476,Z+.195,3.04,1.933,.621,marketShade[(i+3)%6]);
    for(let s of [-1,1]){
     let l=x+1.451*s,g=pavingLevel(l,-Z-2.04);
     postWood(l,g-.216,Z+2.043,y+2.997-g,.088,oak,false)
    }
   }
   detail(2,()=>{
    if(t===2||t===0)pepperRopes(offset,y+2.887,Z+.422,4,t===2);
    if(t===1){
     vineFall(-a*(X-1.37),Y+3.496,Z+.394,1.773,1.528,0xff8743);
     amphora(offset+.292,y-.183,Z+1.59,.994,pick(dye))
    }
   });
   if(i===27||i===29||i===31||i===25){
    let side=i===27?-1:1;
    vineFall(side*(X-.836),Y+h.ht-.164,Z+.617,2.356,4.326,i===29?0xe63953:0xffc884);
   }
  })
 }
 roadSpace(0,1,()=>{
  // Broad strips of cotton for the salting tables. They span the steps
  // in diminishing sizes, leaving the uphill prospect open in between.
  for(let [j,d,l,r,h,c] of [[0,18,-4.828,4.981,5.36,0xe1b161],[1,20.42,-4.935,4.874,5.89,0xbc4934],[2,22.42,-4.86,5.13,6.394,0xffdea1]]){
   let H=pavingLevel(0,d)+h,d2=d+2.286;
   let p=(t,u)=>[mix(l,r,t),H+.874*u+sin(PI*t)*(-1.856+u*.327)+.043*sin(u*27+d)+.031*sin(t*6.29),-mix(d,d2,u)+.289*sin(t*3.142)];
   for(let k=0;k<16;k++){
    let a=k/16,b=a+1/16;
    rod(p(a,0),p(b,0),.027,oak,4);
    rod(p(a,.849),p(b,.849),.026,oak,4);
    for(let i=0;i<8;i++){
     let u=.867*i/8,v=u+.867/8;
     quad(p(a,u),p(b,u),p(b,v),p(a,v),i===0||i===7?almond:i===1?seaGreen:c,LINEN,.22,.26)
    }
    if(k%4===2&&j===0)hangingLight(...p(a,0),.739,.797,brass,k===6)
   }
  }
  // Two planters break the southern roofline at the upper landing.
  box(-2.354,29.363,-31.342,.635,.408,1.355,walnut,OAK);
  vineFall(-1.965,29.942,-31.281,.859,1.563,0xbe255c);
  pot(-2.311,29.713,-31.436,1.211);
  vineFall(2.616,31.246,-22.324,1.062,2.255,0xf6c331);
  vineFall(3.173,24.937,-10.953,1.752,3.104,0xce3042);
  vineFall(-3.995,24.894,-10.913,1.703,2.332,0xdf5032);
  light(0,18.922,-11.248,9.281,[5.48,1.997,.443]);
  light(-.425,20.388,-18.418,7.973,[3.132,1.791,.648]);
  light(.147,24.463,-27.983,7.795,[4.211,2.207,.748]);
  // Fabric landing
  dyedStock(7.262,24.234,-13.729,-PI*.5,.87);
  dyedStock(-8.157,21.823,-9.743,PI*.5,.837)
 })
}

// Additional authored residents are registered after the procedural roster so
// saved introductions still identify the same household and trader.
function resident(x,y,z,yaw,role,name,words,style=null,act=''){
 let o=standing(x,y,z,yaw,role,name,null,act);
 people.push(o);assignFace(o,people.length);if(style)Object.assign(o.look,style);
 if(words)locals[o.name]=words;
 return o
}
function roadSpace(flight,leg,fn){
 let a=arterial[flight][leg],b=arterial[flight][leg+1];
 at(a[0],0,a[1],atan2(a[0]-b[0],a[1]-b[1]),fn)
}
function hillsidePeople(){
 fixed(147848,()=>{
  roadSpace(0,0,()=>{
   resident(-3.261,11.2,-27.22,1.281,'Weighmaster','Nedren',[
    'I have to stand where I can see the boats and the gate at the same time. Come here. See the little patch of water between the roofs?',
    'What if two boats come in together?',
    'We go by the first man ashore. I once saw a spice merchant throw his brother in forty yards from the quay to beat a boat full of herring.',
    'Blackwater Quays'
   ],{cloth:seaGreen,trim:brass,beard:true,hat:1});
  });
  roadSpace(0,1,()=>{
   resident(6.36,24.211,-13.962,-.61,'Draper','Yora of the Cut',[
    'Lift the cloth a little, will you? That’s the best light in the city. I keep the bridge for the good stuff and the street for the rest.',
    'How do you get it all up here?',
    'See that long stair outside? Jerris once rolled a bolt of yellow silk down the rail. We followed it through three streets and a yard full of wet laundry.',
    'The Hanging Market'
   ],{woman:true,gown:true,cloth:wine,trim:almond,hat:3,beard:false},'sell');
   resident(-6.474,29.334,-35.952,1.047,'Apprentice','Jerris',[
    'That bridge? I’ve seen two mules and a bailiff on it together. I’ll tell you one thing, the bailiff didn’t much enjoy it.',
    'Do you get many visitors?',
    'Plenty. Come the long way over the roofs and you can see what’s on all the tables without anyone trying to sell you a pear.',
    'The Hook'
   ],{cloth:indigo,trim:saffron,build:.895,age:1,hat:0,beard:false});
   walkRoute('The Hanging Market',[[-3.178,16.089],[-3.178,27.988]].map(([x,u])=>{let p=point(x,0,-u);return [p[0],p[2]]}),1,['Mender']);
   let o=people.at(-1);o.route.watch=true;o.lane=-.096;o.speed=.75;updateWalker(o,0,true);
   o.name='Tilly';o.lines='If you’re coming up, give me the side by the wall. I’ve left my good shoes below.';
  })
 })
}
function landmarkName(x,y,z){
 if(dd(x,z,crossingX,crossingZ)<41.25&&y<29)return 'The Five Ways';
 if(dd(x,z,9.65,147.22)<42.13&&y>10.21&&y<14.85)return 'The Tide Bell';
 if(dd(x,z,88.4,98.21)<48.67&&y>35.4&&y<47.81)return 'The Dragon Steps';
 if(x>33&&x<60&&z>110&&z<140&&y>land(x,z)+2.374&&y<32.21&&!roomAt(x,z)){
  let u=(x-30)*.7625-(z-140)*.64697,a=(x-30)*.64697+(z-140)*.7625;
  if(abs(a)<5.428&&u>10.05&&u<38)return u<13.659?'The Tailor’s Bridge':'The Hanging Market'
 }
 return ''
}
function hillsideLabels(){
 const h=bySite('The Hook');
 Object.assign(h,{x:25.319,z:143.158,yaw:52.33*DEG,pitch:21*DEG,desc:'Take the steps under the tailor’s bridge. For the high crossing, climb the wooden stair on the left just before the turn to the Red Keep.'});
 site('Fisher’s Court',4,73.71,0,'A square on the inland fish road. Look for the cut to the southeast for a quick route up to the Red Keep.','market');
 site('Tide Gate',-5.392,144.688,92,'Climb the stone stair beside the arch for the bell, or take the steps through the vault to the Hook.','market',3,19);
 let p=point();
 roadSpace(0,1,()=>{p=point(-2.18,0,-40.667)});
 site('The Hanging Market',p[0],p[2],-146.5,'Climb the two-lamp stair. A rope bridge crosses to the cooper’s rooftop. Follow the long stair down to the covered gallery or use a roof hatch to enter a shop.','market',null,15);
 site('The Five Ways',41.78,41.62,321,'Look down the slope to the clock tower. Wait beneath the arches and watch the city change hands.','place',null,8);
 site('The Dragon Steps',77.083,104.426,61.7,'Follow the channels to the two cast dragons. The Bronze Gate stands beyond the fountains.','place',null,31)
}
