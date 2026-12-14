// Body proportions, GPU part indices, and the heel position through a complete stride.
{
 let bodies=0,vertices=0,indexCount=0,extremes=[999,-999],steps=0;
 let sample=[...new Set([...people.slice(148,181),...people.filter(o=>o.nupts),...people.filter(o=>o.role==='Kingsguard').slice(0,2),...people.filter((o,i)=>i%39===2)])];
 for(let o of sample){
  for(let lod=0;lod<3;lod++){
   let g=costume(o,lod),good=true;
   for(let p of [g.head,g.body,g.legs,g.sleeves,g.lower,g.boots,g.shoe]){
    if(!p)continue;
    if(p.n<3||p.t%3!==0||p.t>p.i.length||p.lo[0]<-1||p.hi[1]>2.1)good=false;
    for(let j=0;j<p.n;j++)for(let k=0;k<5;k++)if(!Number.isFinite(p.f[j*7+k]))good=false;
    for(let j=0;j<p.t;j++)if(p.i[j]>=p.n)good=false;
    vertices+=p.n;indexCount+=p.t
   }
   expect(good,'rig '+o.id+' lod '+lod);
   expect(lod===0?!!g.shoe:!g.shoe,'shoe joints '+o.id);
   bodies++
  }
  for(let j=0;j<60;j++){
   let f=j*TAU/60,dy=-.009-(.023+.051*sin(f)**2);
   for(let side of [-1,1]){
    let phase=f+(side>0?0:PI);
    let [thigh,shin,shoe]=groundedStride(o,pose(null,0,dy,0),side,phase,1,dy,false);
    let a=pose(shoe,0,-.449,-.063),b=pose(shoe,0,-.442,.174);
    let h=min(a[10],b[10]);
    extremes=[min(extremes[0],h),max(extremes[1],h)];
    steps++;
    if(!isFinite(h)||h<-.043||h>.186){expect(false,'stride '+o.id+' h '+h);j=999;break}
   }
  }
 }
 console.log('Character sample',bodies,'outfits and levels,',vertices,'vertices,',indexCount/3,'triangles,',steps,'feet, heel/toe envelope',extremes.map(x=>x.toFixed(3)));
}

{
 const start=time,old=speechUntil,cue=lipCue;
 const samples=['Mum. A bag of blue beans, please.', 'Look at that one, just there!','Have you seen them from the water?'];
 let lips=0,brows=0;
 for(let actor of people.filter(o=>o.id%53===10)){
  for(let line of samples){
   speechUntil=time+3.4;mouthScore(actor,line);
   let w=lipCue.shapes,first=lipCue.start,duration=lipCue.end-first;
   expect(duration>.2&&duration<5.1&&w.length>1,'cue '+actor.name);
   expect(enunciate(actor,first-.14)[0]===0&&enunciate(actor,lipCue.end+.16)[0]===0,'rest '+actor.name);
   let opened=0,change=0;
   let state={mood:new Float32Array(4),acting:new Float32Array(4)};
   for(let j=0;j<=90;j++){
    let t=first+j*duration/90;
    let [gap,purse,stress]=enunciate(actor,t);
    opened=max(opened,gap);change=max(change,abs(purse));
    expect(gap>=0&&gap<.021&&abs(purse)<.009&&stress<1.14,'expression '+actor.name);
    lips++;
    time=t;performanceFace({...actor,focus:true},state,.12,0,1,.612,.7,true);
    expect([...state.mood,...state.acting].every(Number.isFinite),'motion '+actor.name);brows++;
    time=start
   }
   expect(opened>.004&&change>.001,'vowels '+actor.name)
  }
 }
 time=start;speechUntil=old;lipCue=cue;
 console.log('Speech envelopes',lips,'gaze and brow poses',brows)
}
