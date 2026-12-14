// node work/audio.cjs [file] prepares the real game and one short browser diagnostic.
// Opening work/mix.html runs a self-contained test. Also emits render/listen.* for takes.
const fs=require('node:fs'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
require('./listen.cjs');
const scene=fs.readFileSync('work/hearing.js','utf8').replace('const delivery=carrier();','let pumping=true;const delivery=(h,p)=>{pumping=false;validateMix(h,p)};const slab=new Uint8Array(131072);function pulse(){if(!pumping)return;for(let j=0;j<21;j++)slab.fill(j);setTimeout(pulse,4)}pulse();');
const page=fs.readFileSync('render/listen.html','utf8');
function validateMix(h,[packet]){
 let pcm=new Int16Array(packet.buffer),lines=[];
 function check(name,ok){if(!ok)throw Error(name);lines.push('PASS    '+name)}
 function rms(start,end,c){
  let sum=0,count=0;
  for(let n=Math.floor(start*44100);n<Math.floor(end*44100);n++){let s=pcm[2*n+c];sum+=s*s;count++}
  return Math.sqrt(sum/count)
 }
 let t=h.trace;
 check('all four banks decoded',h.mix.banks.length===4&&!h.mix.errors.length);
 check('door clear and masonry occludes',t.wallDepth<t.toExterior-1&&Math.abs(t.toDoor-t.throughDoor)<.01);
 for(let i=0;i<2;i++){
  let at=i?4:1,side=i?0:1;
  check('direct sound to '+(i?'left':'right'),rms(at,at+.047,side)>5*rms(at,at+.047,i));
  let ratio=rms(at+.35,at+.9,0)/rms(at+.35,at+.9,1);
  check('diffuse stereo return '+(i+1),ratio>.47&&ratio<2.12);
  check('mute '+(i+1),rms(12.1,14.77,i)===0)
 }
 check('late stone reflections',rms(10,10.4,0)>5);
 check('bounded output',h.peak>.1&&h.peak<1&&h.rms>0);
 document.body.dataset.mode='start';document.getElementById('start').style.display='none';
 report(lines.join('\n'));
}
const test='{const flags=["screen","probe"];\n'+validateMix.toString()+'\n'+scene+'\nreturn;}\n';
const data=page.replace('if(!qa)enterApp();',()=>test+'if(!qa)enterApp();');
new (require('node:vm').Script)(data.slice(data.lastIndexOf('<script>')+8,data.lastIndexOf('</script>')));
fs.writeFileSync('work/mix.html',data);
console.log('Open work/mix.html for the stereo check.');