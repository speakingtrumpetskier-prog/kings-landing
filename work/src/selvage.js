// The counterpane uses the same cut as the large hanging. Each strip
// contributes only the stitches inside its own projected outline.
const shadeBook=[];
function shuttleInk(a,b,c,d,color){
 function project(p){
  let t=weaverEye[0]-p[0];
  return [(weaverEye[2]-p[2])/t,(p[1]-weaverEye[1])/t]
 }
 shadeBook.push([project(a),project(b),project(c),project(d),color])
}
function coneStitch(){
 const m=149,n=95;
 const dye=new Uint32Array(m*n);
 function scan(a,b,c,d,col){
  let pts=[a,b,c,d].map(([x,y])=>[x*100+m/2,y*100+n/2]);
  let i0=floor(min(...pts.map(p=>p[1]))),i1=ceil(max(...pts.map(p=>p[1])));
  for(let j=max(i0,0);j<=min(n-1,i1);j++){
   let lines=[];
   for(let k=0;k<4;k++){
    let [x,h]=pts[k],[z,y]=pts[(k+1)%4];
    if((j+.5>=h)===(j+.5>=y))continue;
    lines.push(x+(z-x)*((j+.5-h)/(y-h)))
   }
   if(lines.length===2){
    let L=round(min(...lines)),R=round(max(...lines));
    for(let i=max(0,L);i<min(m,R);i++)dye[i+j*m]=col
   }
  }
 }
 for(let p of shadeBook)scan(...p);
 const centre=(u,v,c)=>{
  const i=round(u*100+(m-1)*.5),j=round(v*100+(n-1)*.5);
  if(i>=0&&i<m&&j>=0&&j<n)dye[i+j*m]=c
 };
 for(let j=0;j<=37;j++){
  let u=j/37;
  for(let i=-3;i<=3;i++)if(abs(i)<3.01-1.7*u)centre(i*.01,.156-.314*u,j%4?0x392537:0xd59933);
  for(let s of [-1,1]){
   let v=u*PI/2;
   centre(s*.169*(1-cos(v)),.15+.169*sin(v),0xe4881d);
   if(j>16)centre(s*.169*(1-cos(v)),.14+.169*sin(v),0xffc65f)
  }
 }
 const ground=0x172039;
 // Boustrophedon. The shuttle reverses at the end of each row.
 function piece(start,end){
  for(let j=start;j<end;j++){
   for(let i=0,k;i<m;i=k){
    let c=dye[i+j*m];k=i+1;while(k<m&&dye[k+j*m]===c)k++;
    let a=(i-m/2)*.01,b=(k-m/2)*.01,v=(j-n/2)*.01;
    let h=c?.002+.00051*sin(j*2.117):0;
    let hue=tint(c||ground,j%2?.91:1.011);
    quad([a,v,h],[b,v,h],[b,v+.01,h],[a,v+.01,h],hue,27,1,.01,1,1,42,j*.01)
   }
  }
 }
 return {piece,width:m*.01,height:n*.01}
}
let mothCut=null,needleFrame=null;
function mothPanel(){
 if(!mothCut)mothCut=coneStitch();
 at(0,.755,0,0,()=>mothCut.piece(0,95),1.378);
 for(let k of [-1,1]){
  box(1.194*k,.007,-.014,.443,1.502,.014,0x1c2c49,BROCADE);
  for(let j=0;j<7;j++){
   let y=.115+.208*j;
   quad([k*1.156,y-.075,.004],[k*1.215,y,.006],[k*1.156,y+.075,.004],[k*1.096,y,.006],j%2?0x299b9d:0xffb445,13)
  }
  for(let x of [1.046,1.287,1.391])box(k*x,.009,-.01,.029,1.497,.019,0xd79e43,GILT);
  box(0,.697+.678*k,-.017,2.879,.115,.015,0x18334c,BROCADE);
  box(0,.746+.682*k,.002,2.88,.017,.016,0xfbc16a,GILT)
 }
}
function raisingFrame(){
 let g=0xffb248,boxwood=0x5f2b19;
 for(let s of [-1,1]){
  const x=s*.769;
  box(x,-.537,-.025,.047,1.09,.041,boxwood,OAK);
  box(x+.017*s,-.509,.014,.013,1.013,.009,g,GILT);
  rod([x,-.576,0],[x,.517,0],.017,g,11,.019,GILT);
  rod([x-.164*s,-.848,-.11],[x,-.51,-.007],.043,boxwood,10,.03,OAK);
  rod([x-.145*s,-.802,-.077],[x-.173*s,-.946,-.21],.029,brass,9,.023,GILT);
  let y=s*.503;
  box(0,y,-.028,1.566,.048,.047,boxwood,OAK);
  box(0,y,.009,1.61,.012,.007,g,GILT);
  for(let dir of [-1,1]){
   let a=x*dir;
   ball(a,y,.012,.041,.038,.021,brass,9,6,GILT);
   ball(a,y,.031,.026,.024,.018,0x218986,9,6,GILT);
   box(a,y-.111*s,.012,.052,.049,.015,g,GILT);
   rod([a,y-.14*s,0],[a-.123*dir*s,y,.003],.008,brass,6)
  }
  for(let j=-13;j<=13;j++){
   let u=j*.049;
   ball(u,y,.009,.011,.011,.008,g,5,3,13)
  }
 }
}
function toSill(){
 let p=player;
 return abs(p.y-18.039)<.61&&p.x>=142.496&&p.x<=145.851&&abs(p.z+118.04)<1.67&&!p.flight&&!mount
}
function silkPrompt(){
 if(needleFrame)return {type:'warp',label:needleFrame.t<2.4?'Sight along the frame':needleFrame.t<7.1?'Follow the shuttle':'Take the pattern'};
 if(toSill()&&view.d[0]<-.27)return {type:'warp',label:'Lift the embroidery frame'}
}
function framePress(){
 if(!needleFrame){
  if(!toSill())return;
  const o={t:0,x:cam.x,y:cam.y,z:cam.z,a:cam.yaw,b:cam.pitch,step:-1};
  needleFrame=o;keys.clear();moves.x=moves.y=0;player.vy=0;
  return
 }
 if(needleFrame.t<7.1)return;
 needleFrame=null;setMode('story');
 const hang=()=>{
  unlocks.silk=4;
  storyPanel('The Loom Room','The parcel','Ellyn feeds the end of a measuring tape through the handle of a tiny basket and lowers it to the street. A boy takes out the pattern. By the time you look up he’s halfway to the river.',[
   ['See it above my cabinet',()=>{posAt(-33.79,9.019,158.726,-PI/2,.182);resumeGame()}],
   ['Stay here',resumeGame]
  ])
 };
 const choice=[['Hang it in my room',hang],['Find the living moth',()=>markFromStory('The Moth Keeper')],['Save the pattern for later',resumeGame]];
 storyPanel('The Loom Room','The moth of Myr','“It took us half a year to dye it, a week to hang it, and you’ve got it in your hand before I could put the kettle on.”\n\nEllyn puts her name on the selvage. She leaves a space for yours.',choice)
}
function raiseLoom(dt){
 let q=needleFrame;if(!q)return;
 if(pressed('KeyW','KeyA','KeyS','KeyD','Space','KeyF')||moves.x||moves.y||!toSill()){needleFrame=null;return}
 let t=q.t+=dt,u=smooth(.03,1.897,t),ease=smooth(6.021,7.187,t);
 let [x,y,z]=weaverEye;
 cam.x=player.x=mix(q.x,x,u);
 cam.y=mix(q.y,y,u);
 cam.z=player.z=mix(q.z,z,u);
 cam.yaw=player.yaw=q.a+angular(-PI/2-q.a)*u;
 cam.pitch=player.pitch=mix(q.b,.004-.274*ease,u);
 cam.fov=68-u*5.9+6*ease;
 let step=floor(clamp((t-2.9)*6.08,0,18));
 if(q.step!==step){
  q.step=step;
  if(ac){
   let base=[50,57,62,64,69,67,64,57,62,60,65,72,76,79,77,72,67,65,62][step];
   let f=440*pow(2,(base-69)/12);
   tone(f,ac.currentTime,.637,.109,'triangle',f,.008);
   tone(f*1.998,ac.currentTime,.319,.024,'sine',f*2.012,.004)
  }
 }
 if(t>6.18&&!unlocks.moth){
  unlocks.moth=true;
  record('The moth of Myr','Ellyn stretched fifty-eight lengths of silk over the street. They fit on a single frame from the middle window. I can ask for the pattern at the loom.','The Loom Room')
 }
 if(t>15)framePress()
}
function drawTransfer(){
 let q=needleFrame;
 if(!q||q.t<1.27)return;
 const t=q.t,r=smooth(1.318,2.849,t),s=smooth(6.021,7.187,t);
 let d=.548+.129*s;
 let p=[143.13-d,19.698-.78*(1-r)-.211*s,-118.04+.067*s];
 let m=pose(null,...p,PI*.5+.21*s,-.937*(1-r)-.28*s,.074*s);
 for(let j=0;j<9;j++)m[j]*=.548;
 instance(animal('heddle',raisingFrame),m);
 if(!mothCut)mothCut=coneStitch();
 let f=clamp((t-2.79)/3.13,0,1)*19,rows=floor(f)*5;
 for(let j=0;j<rows;j+=5)instance(animal('inlay'+j,()=>mothCut.piece(j,j+5)),m);
 if(rows<95){
  let y=rows*.01-.475;
  let w=cos(f*PI);
  instance(animal('reed',()=>{
   rod([-.769,0,.017],[.769,0,.017],.016,0xde853f,9,.016,GILT);
   rod([-.752,-.01,.017],[.751,-.01,.017],.006,0xffea9b,6,.006,12)
  }),pose(m,0,y,0));
  instance(animal('bobbin',()=>{
   ball(0,0,.039,.114,.031,.036,0x5c2917,12,6,OAK);
   ball(0,0,.055,.065,.033,.024,0xffb22c,11,6,GILT)
  }),pose(m,w*.65,y,0))
 }
 let warm=sin(PI*clamp(f/19,0,1));
 travellersLights.push({p:plus(p,[.14,0,.01]),r:.72,rgb:[.75+warm*1.46,.38+warm*.806,.148+warm*.402],pulse:false})
}
function dyeTalk(o,a,bye){
 if(o.id!==166&&o.id!==616&&o.id!==617)return;
 let copy=o.id===166?'My sister makes a living painting the tops of ceilings. I told her I could get half the city to look up for a tenth of what she spends on blue.\n\nUpstairs. Stand by the middle window and lift the frame.':'Ellyn, upstairs in the exchange. She told us exactly where to put each pin, right down to a hair. Half the dye yard thought she’d gone off her head. Look out of the middle window.';
 if(unlocks.moth&&o.id===166)copy='My sister painted the ceiling of the king’s nursery last year. I sent her a rubbing. She wrote back in a fury. I’ve got the letter framed.';
 a.unshift([unlocks.moth?'Who else has seen the moth?':'Who hung the silk?',()=>storyPanel('The Dyers’ Court',o.name,copy,[['Find the loom',()=>markFromStory('The Loom Room')],bye])])
}
