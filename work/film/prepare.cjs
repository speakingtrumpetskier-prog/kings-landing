// Optional film desk. This script prepares a recording from the release build.
// All rendering and encoding is done locally inside a WebGL2 / WebCodecs browser.
// Run from the folder containing work and outputs.
const fs=require('node:fs'),path=require('node:path');
const base=path.resolve(__dirname,'../..');
let shots={
  "fPort": "groundShot(7,0);\nawait shoot(5,(t,i,warm)=>{\n lookAt(-27.5+5.74*t,22.2+2.456*t,282-4.612*t,36.1-1.37*t,1.06-.818*t,57.6-1.05*t)\n})",
  "fWalk": "groundShot(7,0);\nawait shoot(4.5,(t,i,warmup)=>{\n lookAt(-17.81+.20*t,4.646+.019*sin(t*7.08),173-1.34*t,18.3-2.785*t,-3.46+1.79*t,59.13)\n})",
  "fViolet2": "groundShot(7,0);let o=people.find(o=>o.name==='Lysa');converse(o);await shoot(3.25,(t,i,warm)=>{let a=o.a+.32-.131*t,d=1.19-.104*t;Object.assign(cam,{x:o.x+sin(a)*d,z:o.z+cos(a)*d,y:o.y+1.573*o.look.size+.018*t,yaw:-a,pitch:-.014,fov:37})},false)",
  "fMaker": "groundShot(94,0);await shoot(4.5,(t,i,warmup)=>{\n lookAt(-78.543+t*.674,14.641+.017*sin(t*6.26),88.36-.437*t,44-2.22*t,23+38*smooth(-.64,4.92,t),68-3.394*t)\n})",
  "fBird": "groundShot(95,0);giveAHand();if(!stitch)throw Error('Missing hand');\nawait shoot(5.75,(t,i,warmup)=>{\n if(i===78)giveAHand();\n stitchUpdate(warmup?.001:stepSize)\n})",
  "fInk": "groundShot(99,0);\nawait shoot(3.75,(t,i,warmup)=>{\n lookAt(129.117+2.711*t,13.731+.024*sin(t*7.19),-118.199+.092*t,88.11-5.1*t,38.23-5.03*t,69.6-1.57*t)\n})",
  "fDyework": "groundShot(99,0);posAt(144.79,18.039,-117.226,-PI/2,.1,false,true);framePress();\nif(!needleFrame)throw Error('Pattern not at window');\nawait shoot(6.75,(t,i,warmup)=>{if(!warmup)raiseLoom(stepSize)})",
  "fPella2": "groundShot(100,0);\nawait shoot(2.0,(t,i,warmup)=>{\n const a=pella.a+(-.339+.146*t),d=1.584-.193*t;\n Object.assign(cam,{x:pella.x+sin(a)*d,z:pella.z+cos(a)*d,y:arborTop+1.591+.044*t,yaw:-a+.054+.071*t,pitch:-.023-.038*t,fov:35.64})\n})",
  "fMoth": "groundShot(100,0);time=0;render();flyAtDusk(true,true);\nfor(let i=1;i<=107;i++){time+=1/60;moveSilk(1/60)}\nawait shoot(5.75,(t,i,warm)=>{if(!warm)moveSilk(stepSize)})",
  "fGateway": "groundShot(23,0); await shoot(4.5,(t,i,warmup)=>{let x=106.268+4.57*t;lookAt(x,(x<111?42.8:x<119.58?42.8+1.275*(x-111)/8.58:44.077)+1.67+.019*sin(8*t),93.382-.142*t,89.4,.64+13.477*(1-smooth(.336,3.276,t)),71.259)})",
  "fCourt": "groundShot(24,0);await shoot(4.5,(t,i,warmup)=>{\n lookAt(185+3.41*t,53.782+.022*sin(t*8.32),93.537-.2*t,87.5+.24*t,1.4+2.085*t,64-1.75*t)\n})",
  "fSugar": "groundShot(98,0);pastry={since:ovenHours-.511,next:0,sound:0,click:0};await shoot(5.25,(t,i,warm)=>{lookAt(222.45+.188*t,53.729+.035*t,126.914+.123*t,166.321+3.31*t,13.61,54.86)})",
  "fRise": "groundShot(86,2);time=12.48;glassStart=0;\nawait shoot(4.5,(t,i,warmup)=>{\n lookAt(200.619+2.324*t,76.365+.023*sin(t*6.61),104.278+.08*t,36.12-.737*t,10.36+1.52*t,69.8-1.37*t)\n})",
  "fSpine": "groundShot(87,0);time=25.82;glassStart=0;\nawait shoot(4.5,(t,i,warmup)=>{\n lookAt(204.286+3.398*t,80.25+.017*sin(t*6.02),92.023+.089*sin(t*1.2),87+1.3*t,10.2-3.4*t,70.6)\n})",
  "fStair": "groundShot(90,0);\nawait shoot(4.25,(t,i,warmup)=>{\n let a=12+7.762*t,x=turnPoint(a),q=turnPoint(a+8.32);\n Object.assign(cam,{x:x[0],y:x[1]+1.693+.013*sin(8*t),z:x[2],yaw:atan2(q[0]-x[0],x[2]-q[2]),pitch:.169-.037*t,fov:71.6})\n})",
  "fSea": "groundShot(91,0);bookOuting(true);\nlet gap=9.019+trackEpoch-time,n=round(gap*60);\nfor(let i=0;i<n;i++){time+=gap/n;advanceSkiff(gap/n)}\nawait shoot(6.75,(t,i,warm)=>{if(!warm)advanceSkiff(stepSize)})",
  "fModel": "groundShot(28,0);await shoot(8.25,(t,i,warm)=>{Object.assign(cam,corkPosition(1,1.62+1.025*t))})",
  "fSun": "groundShot(7,1);\nawait shoot(4.75,(t,i,warmup)=>{\n lookAt(42.163-4.268*t,27.411+4.016*t,261.862+3.694*t,29.606+.387*t,1.647-1.31*t,53.28-.483*t)\n})"
};
let cuts=["fPort","fWalk","fViolet2","fMaker","fBird","fInk:51","fDyework","fPella2","fMoth","fGateway","fCourt","fSugar","fRise","fSpine","fStair","fSea","fModel","fSun"];
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const out=path.join(base,'render');
fs.mkdirSync(out,{recursive:true});
const header=read('transport.js');
for(let [id,body] of Object.entries(shots))
 fs.writeFileSync(path.join(out,id+'.js'),header+read('setup.js')+body+'\n');
fs.writeFileSync(path.join(out,'score.js'),header+read('music.js'));
fs.writeFileSync(path.join(out,'order.txt'),cuts.join('\n')+'\n');
console.log(cuts.length+' scenes and the stereo mix prepared');
