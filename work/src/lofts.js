// A real opening in every upper room. UVs continue across each of the four pieces of wall.
function plotFloors(o,W,D,cols,top,m){
 const {w:X,d:Z,ht:h,floors:N}=o,rh=(h-3.25)/(N-1),u=min(1.2,W/cols*.43),v=min(1.62,rh*.56);
 const j=cols===2?1:floor(cols*.5),x=(j+.5-cols*.5)*W/cols;
 o.open=j;o.wx=x;o.wz=D*.5;o.lx=-min(X-.85,1.57);o.lz=Z-.57;
 o.levels=[0];o.lofts=[];o.filled=new Set();
 function piece(a,b,l,t){
  if(b-a<.003||t-l<.003)return;
  let z=D*.5,s=meter[m];
  quad([a,l,z],[b,l,z],[b,t,z],[a,t,z],top,m,(b-a)/s,(t-l)/s,.9,1,(a+W*.5)/s,(h-t)/s)
 }
 piece(-W*.5,x-u*.5,3.27,h);
 piece(x+u*.5,W*.5,3.27,h);
 let base=3.27;
 for(let i=0;i<N-1;i++){
  let y=3.3+i*rh;
  piece(x-u*.5,x+u*.5,base,y+.55);base=y+.55+v;
  o.levels.push(y);
  walkPlane(0,y,0,2*X-.12,2*Z-.12,0,0,true).tenement=true;
  box(0,y-.08,0,W-.028,.08,D-.03,0xe4c5a2,OAK,1,15)
 }
 piece(x-u*.5,x+u*.5,base,h);
 for(let k of [-1,1]){
  solid(0,3.29,k*(Z-.07),2*X,h-3.29,.19);
  solid(k*(X-.07),3.29,0,.19,h-3.29,2*Z)
 }
}
function houseLevel(o,y){let j=0;while(j+1<o.levels.length&&o.y+o.levels[j+1]<y+.33)j++;return j}
function housePoint(o,u,i,v){return [o.x+o.c*u+o.s*v,o.y+o.levels[i],o.z+o.c*v-o.s*u]}
function loftType(o,i){
 return i===1?o.use===5?3:o.use===2?2:0:(o.idx+i*3)%7
}
const roomTitles=['The sleeping room','The salt loft','The sewing room','The counting room','The upper parlour','The linen loft','The herb room'];
function upperName(o,i){return o.terrace&&i===o.floors?o.rich?"The roof garden":"The roof terrace":roomTitles[loftType(o,i)]}
function ladder(o,i,h){
 const x=o.lx,z=o.lz,col=0x9a6138;
 if(i>0){
  box(x,.018,z-.10,1,.063,1.02,0x633820,OAK);
  for(let s of [-1,1])box(x,.083,z-.12+s*.304,.95,.031,.066,iron);
  torus(x+.23,.154,z-.463,.087,.019,brass,9,GILT);
  box(x,.011,z-.07,1.14,.039,1.14,bronze)
 }
 if(i+1>=o.levels.length)return;
 for(let s of [-1,1]){
  let b=x+.32*s;
  rod([b,.04,z-.43],[b,h,z+.12],.062,col,7,.052,OAK);
  for(let u of [.21,h-.27])rod([b,u,z-.431+.55*u/h],[b,u+.083,z-.431+.55*(u+.083)/h],.071,bronze,6)
 }
 for(let j=0;j<h-.22;j+=.3)box(x,j+.156,z-.4+.55*j/h,.66,.067,.101,0xc09364,OAK);
 box(x,h-.099,z-.077,1.19,.109,1.13,0x513722,OAK);
 for(let s of [-1,1])box(x+.48*s,h-.136,z-.11,.073,.076,1.18,bronze);
}
function drawLoft(o,i){
 const X=o.w,Z=o.d,t=loftType(o,i),h=(o.levels[i+1]||o.ht)-o.levels[i],rich=o.rich;
 const c=pick([0x564236,0x73432d,0x93654a]);
 box(0,h-.11,0,2*X,.11,2*Z,0xa5744e,OAK);
 for(let x=-X+.12;x<X;x+=1.42)box(x,h-.233,0,.123,.159,Z*2,c,OAK);
 ladder(o,i,h-.03);
 for(let s of [-1,1]){
  box((X-.079)*s,0,0,.084,.209,2*Z,c,OAK);
  box((X-.079)*s,h-.34,0,.12,.104,2*Z,c,OAK);
  for(let a of [-1,1])box(s*(X-.12),0,(Z-.1)*a,.13,h,.15,c,OAK);
  box(o.wx+s*.694,.431,o.wz-.132,.139,1.85,.14,c,OAK)
 }
 box(o.wx,.431,o.wz-.21,1.68,.109,.41,c,OAK);
 box(0,.01,-Z+.058,2*X,.193,.121,c,OAK);
 box(o.wx,2.19,o.wz-.114,1.67,.12,.16,c,OAK);
 if(rich){
  for(let s of [-1,1])for(let j=0;j<4;j++){
   let a=o.wx+(j*.086+.664)*s,z=o.wz-.173-.16*(j%2);
   quad([a,.456,z],[a+.094*s,.452,o.wz-.27+.134*(j%2)],[a+.094*s,h-.31,o.wz-.27+.134*(j%2)],[a,h-.31,z],0xae3143,BROCADE,.16,1,.78,1,j*.16)
  }
 }
 if(t!==1&&t!==5)rug(.156,.001,.24,min(X*1.3,3.45),min(Z*1.34,3.79),rich);
 if(t===0){
  let side=X<3?1:pick([-1,1]);
  let bx=(X-1.24)*side;
  bed(bx,.003,-Z+1.57,rich?1.67:1.45,rich&&h>2.95);
  let q=-side*(X-1.09);
  table(q,.01,-Z+1.09,1.33,.95,.78,rich);
  amphora(q-.24,.79,-Z+1.08,.45,pick(dye));candle(q+.26,.79,-Z+1.17,.31,true);
  chair(q,0,-Z+2.022,PI,false,true);
  if(X>3.3)pennon(-.16,h-.41,-Z+.169,.97,h-1.18,pick(canvasDyes))
 }else if(t===1||t===5){
  for(let k=-1;k<=1;k++){
   let x=k*(X-.87),z=-Z+.84;
   if(t===1){
    barrel(x,0,z,.99,true);barrel(x,0,z+.92,.86,true);
    if(odds(.61))crate(x,.98,z+.023,.71)
   }else{
    crate(x,0,z,1.03,true);
    for(let j=0;j<ri(3,6);j++)box(x,.942+j*.109,z,.74,.119,.76,pick([cream,...dye]),LINEN)
   }
  }
  if(t===5)for(let j=-2;j<=2;j++)panel(j*.641,h-1.63,-Z+1.19,.612,1.18,pick([cream,ivory,0x86ada9]),LINEN);
  lamp(X-.32,1.45,-.29,1.15,true)
 }else if(t===4){
  table(.17,0,-Z*.4,min(3.8,1.27*X),1.14,.78,true);feast(.17,.78,-Z*.4,min(3.8,1.27*X),1.14,true);
  for(let s of [-1,1])chair(.17+s*.68,0,-Z*.4-.98,0,true);
  candle(.27,.78,-Z*.4,.47,true)
 }else{
  let u=-X+1.16,q=X-1.13;
  if(t===3&&X>2.61)bookcase(u+.22,0,-Z+.319,2.05,h-.33);
  else for(let j=0;j<4;j++){
   let level=.68+j*.393;
   box(u+.13,level,-Z+.32,1.74,.083,.41,oak,OAK);
   for(let k=-1;k<=1;k++){
    let x=u+.19+.49*k;
    if(t===2){drum(x,level+.085,-Z+.32,.178,.286,8,pick(canvasDyes),LINEN);drum(x,level+.361,-Z+.32,.104,.048,8,oak)}
    else amphora(x,level+.089,-Z+.32,.337,pick(dye),false)
   }
  }
  table(q-.17,0,-Z+1.12,2,.93,.823,rich);chair(q,0,-Z+2.043,PI,rich);
  if(t===2)for(let j=0;j<4;j++)box(q,.832+j*.063,-Z+1.09,.69,.07,.61,pick(canvasDyes),LINEN);
  if(t===3){box(q,.832,-Z+1.12,.57,.046,.54,wine);box(q,.88,-Z+1.12,.52,.014,.5,cream);box(q+.39,.836,-Z+1.28,.109,.11,.095,ink)}
  if(t===6){pot(q,.836,-Z+1.06,.82);pot(-X+.76,0,-Z+1.46,1.36)}
  candle(q-.73,.83,-Z+1.02,.37,true)
 }
 if(X>3.35&&Z>3.14){
  table(X-.71,0,Z*.39,.86,1.78,.86,rich);pot(X-.71,.88,Z*.39-.32,.65);
  candle(X-.65,.87,Z*.39+.36,.29)
 }
}
const nearLofts=new Set();
function buildLoft(o,i){
 const B=blocks.length,L=lamps.length;
 const again=o.filled.has(i);
 furnishingOnly=again;
 let M=model(()=>fixed(o.seed+6383*i,()=>at(o.x,o.y+o.levels[i],o.z,o.a,()=>drawLoft(o,i))),3);
 furnishingOnly=false;
 if(again){blocks.length=B;lamps.length=L}
 o.filled.add(i);o.lofts[i]=M;M.upload();scene.push(M);nearLofts.add(o)
}
function streamLofts(x,y,z){
 const dead=new Set();
 for(let o of nearLofts){
  if(dd(x,z,o.x,o.z)<(o.r+7)**2&&abs(y-o.y)<27)continue;
  for(let m of o.lofts)if(m){dead.add(m);m.dispose()}
  o.lofts=[];nearLofts.delete(o)
 }
 if(dead.size)scene=scene.filter(m=>!dead.has(m));
 for(let o of roomGrid.at(x,z)){
  if(x===undefined||!inside(o,x,z,.1)||y<o.y+2.77||y>o.y+o.ht+2)continue;
  let i=houseLevel(o,y-1.34);if(i>0&&i<o.floors&&!o.lofts[i])buildLoft(o,i)
 }
}
function ladderLanding(o,i){return housePoint(o,-.414,i,o.d-1.25)}
function useLadder(o){
 let i=houseLevel(o,player.y);
 function climb(j){
  if(j>0&&j<o.floors&&!o.lofts[j])buildLoft(o,j);
  const pt=ladderLanding(o,j);
  posAt(...pt,-o.a+(j===0?PI:0),-.065);chime(.33);
  if(mode!=='walk')resumeGame();
  notify(j===0?namesByUse[o.use]:upperName(o,j),o.street+'   ·   '+(j===0?'Street floor':j===o.floors?'Open roof':'Floor '+(j+1)+' of '+o.floors))
 }
 if(i===0)climb(1);
 else if(o.levels.length===2)climb(0);
 else{
  let acts=[];
  if(i<o.levels.length-1)acts.push(['Up to '+upperName(o,i+1).toLowerCase(),()=>climb(i+1)]);
  if(i>1)acts.push(['Down one floor',()=>climb(i-1)]);
  acts.push(['Return to street level',()=>climb(0)],['Stay here',resumeGame]);
  setMode('story');storyPanel(o.street,upperName(o,i),i===o.floors?'Open roof':'Floor '+(i+1)+' of '+o.floors,acts)
 }
}
