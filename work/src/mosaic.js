let wheelMesh=[],wheelAngles=[],wheelTime=0;
const inlay=[0xd27242,0xcc973b,0x216587],materialsText=['Clay','Brass','Blue glass'];
const symbols=['crescent','sun','waves','star'],combination=[3,2,1];
const cairns=[
 ['A mason’s thumbprint','Count the ribs of the arch backward from the painted star. A little hand in red clay points straight up at it.'],
 ['The wine weights','A brass weight bears the same running waves as the rim of the mosaic. Salt has turned the grooves green.'],
 ['Tiles in the bone chamber','A sunburst in chipped glass. Its yellow rays surround a blue tile scratched with the name of a child.']
];
function compassRune(k,c,g,s=.41){
 // In a plane facing local +Z.
 function line(a,b,r=.044){
  rod([s*a[0],s*a[1],.058],[s*b[0],s*b[1],.058],r*s,g,6,r*s,GILT,3)
 }
 if(k===0){
  for(let j=0;j<18;j++){
   let a=PI*.5+j*PI/18,b=a+PI/18;
   let P=t=>[s*cos(t),s*sin(t),.065],Q=t=>[s*.47*cos(t),s*sin(t),.065];
   quad(P(a),P(b),Q(b),Q(a),g,GILT)
  }
  ball(s*.38,.05,.063,.16*s,.16*s,.064,g,8,4,GILT)
 }else if(k===1){
  ball(0,0,.064,s*.45,s*.45,.083,g,11,5,GILT);
  for(let j=0;j<10;j++){
   let a=j*TAU/10;
   line([sin(a)*.59,cos(a)*.59],[sin(a),cos(a)],.063)
  }
 }else if(k===2){
  for(let i=-1;i<=1;i++)for(let j=0;j<10;j++){
   let v=j=>[j*.196-.97,i*.46+.126*sin(j*1.13)];
   line(v(j),v(j+1),.067)
  }
 }else{
  let P=t=>[sin(t*TAU/7),cos(t*TAU/7)];
  for(let i=0;i<7;i++)line(P(i),P(i+3),.067)
 }
}
function setTablet(k,x,z,a){
 let color=inlay[k],title=cairns[k][0];
 at(x,0,z,a,()=>{
  box(0,.1,0,3.31,3.96,.38,0xb09672,STONE);
  box(0,.47,.15,2.79,3.23,.21,color);
  for(let s of [-1,1]){
   box(1.26*s,.52,.28,.071,3.14,.07,brass,GILT);
   box(0,2.09+1.34*s,.281,2.64,.071,.074,brass,GILT);
   box(1.064*s,.17,.58,.43,.77,.42,0xd4bc90,STONE);candle(1.064*s,.964,.58,.391,true)
  }
  torus(0,2.09,.297,1.058,.041,brass,22,GILT);
  at(0,2.09,.32,0,()=>compassRune(combination[k],color,cream,.782));
  exhibit(0,1.49,.71,title,cairns[k][1],'inlay'+k);
  treasures.at(-1).passage=true
 })
}
function dragonSigil(){
 const scale=0x9c4933;
 function line(a,b,r=.052,c=brass){
  rod([a[0],.037,a[1]],[b[0],.038,b[1]],r,c,5,r,GILT,3)
 }
 function inside(A,B,C,c){tri([A[0],.028,A[1]],[B[0],.028,B[1]],[C[0],.028,C[1]],c)}
 let knot=[[-.383,.076],[-.5,.247],[-.391,.497],[-.223,.612],[.111,.623],[.348,.436],[.341,.187],[.173,.052],[-.012,.047],[-.13,-.131],[-.032,-.311],[.11,-.483],[.101,-.66],[.25,-.582],[.391,-.582],[.468,-.468],[.15,-.437]];
 for(let j=0;j<knot.length-1;j++)line(knot[j],knot[j+1],.01+.047*min(1,(j+1)/5));
 inside(knot[11],knot[13],knot[16],brass);inside(knot[13],knot[16],knot[15],brass);
 for(let j=1;j<10;j+=2)line(knot[j],knot[j+1],.032,0xfbda80);
 for(let s of [-1,1]){
  let P=(x,y)=>[x*s,y];
  let root=P(.059,-.029);
  let joints=[P(.217,-.266),P(.58,-.397),P(.76,-.172),P(.816,.131),P(.57,.063),P(.512,.228),P(.31,.147)];
  for(let j=0;j<joints.length-1;j++){
   inside(root,joints[j],joints[j+1],tint(scale,.9+.117*(j%3)));
   line(joints[j],joints[j+1],.026);
   if(j%2)line(root,joints[j],.022,0xe8963c)
  }
 }
 ball(.237,.089,-.565,.031,.031,.031,0xe23d15,6,4,FIRE)
}
function buildWheel(){
 const R=2.896;
 lathe(0,0,0,[[0,3.04],[.16,3.04],[.31,2.71],[.53,2.71],[.69,3.061,brass,GILT],[.784,3.063]],48,0x726152,STONE);
 roundSolid(0,0,0,R+.13,.79);
 drum(0,.776,0,2.79,.031,52,0x342d28);
 drum(0,.792,0,.947,.039,34,0x734a38);
 at(0,.847,0,0,dragonSigil);
 for(let i=0;i<4;i++){
  at(0,.834,0,-i*PI*.5,()=>{
   ball(0,-.039,-2.811,.314,.097,.314,0x4e342c,12,4);
   loop(0,.019,-2.811,.31,.019,brass,20,GILT);
   // Rotate the sign into the floor without flattening its relief.
   const m=model(()=>absolute(()=>compassRune(i,0,0xffdf88,.204)));
   for(let j=0;j<m.n;j++){
    let b=j*7,v=point(m.f[b],.061+m.f[b+2],-2.811-m.f[b+1]);
    m.f[b]=v[0];m.f[b+1]=v[1];m.f[b+2]=v[2];
    m.b[b*4+20]=128;m.b[b*4+21]=254;m.b[b*4+22]=128
   }
   // Stamp raised brass on the room's static mesh, including the bounds used by visibility.
   for(let j=0;j<m.t;j+=3){
    for(let e=0;e<3;e++){let k=m.i[j+e]*7;mesh.put(m.f[k],m.f[k+1],m.f[k+2],0,1,0,0,0,0xffdf88,GILT,1)}
    mesh.face(false)
   }
  })
 }
 for(let j=0;j<72;j++){
  let a=j*TAU/72;
  drum(sin(a)*2.956,.787,cos(a)*2.956,.028,.033,6,brass,GILT)
 }
 for(let k=0;k<3;k++){
  let r=.96+.519*k,c=inlay[k];
  const m=model(()=>absolute(()=>{
   const n=39+k*17;
   for(let j=0;j<n;j++){
    let a=j*TAU/n,b=(j+1)*TAU/n;
    annulus(a+.006,b-.006,.052,r+.029,r+.489,tint(c,.78+.38*hash(j+11,k)),0,.052);
    if(j%2===0){
     let p=arcP(r+.237,.054,(a+b)*.5);
     drum(p[0],.054,p[2],.04,.018,6,cream,GILT)
    }
   }
   for(let u of [r,r+.488])loop(0,.06,0,u,.024,brass,68,GILT);
   for(let s of [-1,1]){
    tri([.185*s,.119,-r-.069],[0,.121,-r-.473],[0,.119,-r-.166],0xffeb96,FIRE);
    rod([.17*s,.124,-r-.068],[0,.123,-r-.454],.025,0xe7be67,6,.017,GILT)
   }
  }));wheelMesh.push(m)
 }
 exhibit(0,1.036,2.41,'The Dragon Mosaic','A bronze dragon lies coiled in three rings. Each ring turns a quarter of the way around the table. The maker’s mark is a thumbprint in clay.','mosaic');
 light(0,4.81,.2,11,[3.2,2.46,1.55],false)
}
function wheels(){return unlocks.dials??=[0,0,0]}
function drawWheel(){
 if(dd(cam.x,cam.z,182,56)>40**2)return;
 let v=wheels(),dt=clamp(time-wheelTime,0,.085);wheelTime=time;
 for(let j=0;j<3;j++){
  const aim=-v[j]*PI/2;
  let t=wheelAngles[j]??aim;
  t+=angular(aim-t)*(1-exp(-dt*11));
  wheelAngles[j]=t;
  instance(wheelMesh[j],pose(null,182,vaultDepth+.811,56,t))
 }
 if(unlocks.names){
  let h=.68*smooth(0,1.14,time-(unlocks.raisedAt??-10));
  drum(182,vaultDepth+.883,56,.78,h+.004,28,0xd2ba85,FLAGS);
  if(h>.12){
   box(182,vaultDepth+h+.881,56,1.01,.15,.752,wine);
   box(182,vaultDepth+h+1.024,56,.926,.079,.666,cream,WRITING);
   box(182,vaultDepth+h+1.082,56,.023,.029,.681,0xab8356)
  }
 }
}
function seeMosaic(){
 if(!dialogueEye)dialogueEye={...cam};
 let split=innerWidth>820&&innerWidth/innerHeight>1.17;
 $('#story').dataset.scene='mosaic';
 let f=split?Math.atan(max(.693,1.345*innerHeight/innerWidth))*2/DEG:107,a=Math.tan(f*DEG*.5),offset=split?.237*2*innerWidth/innerHeight*a*6:0;
 Object.assign(cam,{x:182+offset,y:vaultDepth+6.47,z:split?58.4:61.87,yaw:0,pitch:split?-1.166:-1.54,fov:f});
 const v=wheels(),matches=combination.every((n,i)=>n===v[i]);
 if(matches&&!unlocks.names){
  unlocks.names=true;unlocks.raisedAt=time;unlocks.purse=cash()+14;peal();
  record('The masons’ book','Eighteen masons left their pay for their families in a locked book under the Tower of the Hand. Someone kept the payments up for forty years.','The Dragon Mosaic')
 }
 const solved=unlocks.names;
 let notes=combination.map((n,i)=>found.has('inlay'+i)?materialsText[i]+' to the '+symbols[n]:null).filter(Boolean);
 let caption=notes.length?notes.join('. ')+'.':'There are marks in the baths, the wine cellar and the hall of bones.';
 const options=materialsText.map((name,i)=>[name+'   ·   '+symbols[v[i]]+'   ↻',()=>{
  v[i]=(v[i]+1)%4;chime(.42+i*.14);seeMosaic()
 }]);
 storyPanel('Below the Tower of the Hand',solved?'Eighteen names':'The Dragon Mosaic',
 solved?'The centre rises. Each mason has left the name of someone to be paid from the building fund. The ink changes every few pages. The entries carry on for forty years. A final fee of fourteen coppers goes to the finder.':'Turn each pointer clockwise to its matching mark. '+caption,
 solved?[['Put the book away',resumeGame]]:[...options,['Find a missing clue',()=>markClue()],['Step away',resumeGame]])
}
function markClue(){
 let i=[0,1,2].find(i=>!found.has('inlay'+i));
 if(i==null){markFromStory('The Dragon Mosaic');return}
 let s=vaultRooms[[2,8,11][i]].site;
 townMarker(treasures.find(t=>t.extra==='inlay'+i),cairns[i][0],s.name)
}
function visitTablet(t){
 let i=+t.extra.at(-1);
 storyPanel('A mason’s mark   ·   '+materialsText[i],t.title,t.text+' Press this pointer toward the '+symbols[combination[i]]+'.',[['Follow the marks',markClue],['Return to the mosaic',()=>markFromStory('The Dragon Mosaic')],['Step back',resumeGame]])
}
function wheelEntry(entry){
 let n=[0,1,2].filter(i=>found.has('inlay'+i)).length;
 entry('The masons’ book',unlocks.names?'You have opened the mosaic beneath the Tower of the Hand.':n+' of 3 marks copied. Look beneath the castle for a circular table and the names of the masons who laid its stones.',unlocks.names?'Map of the passages':n===3?'Mark the mosaic':'Find a mark',unlocks.names?()=>openAtlas('vault'):markClue)
}
