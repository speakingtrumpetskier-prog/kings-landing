// Word groups rather than oscillator-driven flapping. Make a new phrase for each speaker
// and their actual line. The words are silent. A comma is a catch of breath.
let lipCue=null;
function mouthScore(o,line){
 const words=line.toLowerCase().match(/[a-zà-ž’]+|[.!?,…—]/g)||[];
 let k=0,start=time+.119,length=0;
 let shapes=[];
 for(let word of words){
  if(/^[.!?,…—]/.test(word)){length+=word===','?.161:.251;k++;continue}
  let w=word.match(/[^aeiouy]*[aeiouy]+(?:[nlr]+(?![aeiouy]))?|[^aeiouy]+$/g)||[word];
  if(w.length>1&&!/[aeiouy]/.test(w.at(-1)))w[w.length-2]+=w.pop();
  for(let syl of w){
   let id=shapes.length;
   let weight=(id%4===0?1.07:.81)+.37*hash(o.id,id);
   let open=/[aá]/.test(syl)?.0103:/[oõô]/.test(syl)?.0073:/[ei]/.test(syl)?.0051:.0065;
   let round=/[ouw]/.test(syl)?.00368:/[ei]/.test(syl)?-.00181:0;
   let duration=(.127+.016*min(5,syl.length)+.072*hash(o.id,id+11))*(o.tempo*.79+.176);
   shapes.push({at:length,d:duration,open:weight*open,round,closed:/^[pbm]/.test(syl),stop:/[mpb]$/.test(syl),stress:k%2?.76:1.09});
   length+=duration
  }
  length+=.016
 }
 let scale=clamp((speechUntil-start)/max(.01,length),.51,1.233);
 lipCue={who:o,shapes,start,scale,end:start+scale*length}
}
function enunciate(o,t){
 let g=lipCue;
 if(!g||g.who!==o||t<g.start||t>g.end)return [0,0,0];
 let f=(t-g.start)/g.scale;
 let aperture=0,purse=0,pulse=0;
 for(let p of g.shapes){
  let u=(f-p.at)/p.d;
  if(u<-.35)break;
  if(u>1.36)continue;
  let strength=smooth(p.closed?.163:-.24,.53,u)*smooth(p.stop?.982:1.31,.55,u);
  aperture=max(aperture,p.open*strength);
  purse+=p.round*strength;pulse=max(pulse,p.stress*strength)
 }
 return [aperture,purse,pulse]
}
function performanceFace(o,b,walk,f,sway,turn,attention,speaking){
 let id=o.id,phase=time*o.tempo+o.phase*1.46;
 let now=time+id*2.591,pause=2.821+o.tempo;
 let turnTime=now/pause,u=fract(turnTime),q=floor(turnTime);
 let shutting=u*pause;
 let blink=smooth(.238,.302,shutting)*smooth(.441,.32,shutting);
 if(hash(id,q)<.123)blink+=smooth(.5,.564,shutting)*smooth(.684,.58,shutting);
 let aperture=0,purse=0,pulse=0;
 if(o.focus&&speaking)[aperture,purse,pulse]=enunciate(o,time);
 else if(speaking){
  aperture=(.0012+.0063*pow(.5+.5*sin(now*19.4+sin(now*5.8)),1.36))*smooth(-.78,-.13,sin(now*3.57));
  pulse=aperture*108;purse=.002*sin(8.7*phase)*pulse
 }
 let relax=o.focus?.524:.191;
 let glancing=smooth(.59,.63,u)*smooth(.837,.813,u);
 let xPulse=glancing*(hash(id,q+58)-.5)*.497;
 let yPulse=glancing*(hash(id,q+27)-.5)*.32;
 let glanceX=turn*attention*.36+(o.focus?.736:1)*xPulse+.022*sin(phase*4.319)+.033*sway;
 let glanceY=.014+.027*cos(now*3.943)+.57*yPulse+(o.focus?.039:0);
 // A shift of gaze generally precedes a larger turn of the head.
 if(o.eyes){glanceX+=o.eyes[0];glanceY+=o.eyes[1]}
 let squint=(!o.focus&&o.workGaze?.visible?.107:0)+.057*pulse+.024*(1+cos(now*1.681));
 let brow=(.0016*relax+.0009*pulse)*sin(phase*1.71+.78)+.00096*pulse;
 let smile=(o.pleasant||0)+.0008*sway+(o.focus?.0016:.00019);
 if(o.focus&&/Gaoler|Gold cloak/.test(o.role))smile-=.00258;
 else if(o.focus){
  // A thought between phrases and the much smaller motions at rest.
  let answer=smooth(-.347,.631,sin(.729*now+1.243+1.215*hash(id,481)));
  let warm=answer*(.531+.469*hash(id,47));
  smile+=warm*.00236-.000437;
  squint+=.057*warm;
  brow+=.00084*warm+.00044*(1-pulse)*sin(phase*3.84)
 }
 let mood=b.mood; mood[0]=clamp(blink+squint);mood[1]=aperture;mood[2]=smile;mood[3]=walk*sin(f);
 b.acting[0]=clamp(glanceX,-.566,.566);b.acting[1]=clamp(glanceY,-.242,.227);b.acting[2]=brow;b.acting[3]=purse
}
