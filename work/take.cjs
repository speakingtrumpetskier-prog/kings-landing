// Scripted, off-screen QA viewport. No server, socket or package dependency.
// Run take.ps1 with the path of an injected scene test after work/build.cjs.
const fs=require('node:fs'),path=require('node:path');
const [file,run,w='1280',h='720',...flags]=process.argv.slice(2);
if(!/^[A-Za-z0-9_-]+$/.test(run)||!/^\d+$/.test(w)||!/^\d+$/.test(h))throw Error('Script, run name, width and height required');
const out=process.env.OUT||path.join(__dirname,'captures');
fs.mkdirSync(out,{recursive:true});
const script=fs.readFileSync(file,'utf8');
const base=fs.readFileSync(process.env.GAME||path.join(__dirname,'../outputs/Kings-Landing.html'),'utf8');
const inject=`
 const flags=${JSON.stringify(flags)},initialTick=performance.now(),progress=[];
 function say(v){ progress.push(typeof v==='string'?v:JSON.stringify(v)) }
 function board(){
  let e=$('#fault');e.hidden=false;
  e.style.cssText='display:block;position:fixed;top:0;left:0;right:0;bottom:0;padding:20px;margin:0;background:#12181b;color:#f6e7cf;z-index:100001;white-space:pre-wrap;line-height:1.46;font:13px Consolas,monospace';
  e.textContent=progress.join('\\n')
 }
 function gloss(){
  let e=$('#fault');if(!e.hidden)return;
  let c=document.createElement('canvas');c.width=window.innerWidth;c.height=window.innerHeight;
  c.style.cssText='position:fixed;top:0;left:0;z-index:100000;pointer-events:none';
  document.body.appendChild(c);return c
 }
 async function showProduction(){${script}}
 try{await showProduction();if(!flags.includes('screen'))board()}catch(e){say(String(e.stack||e));board()}
 return;
`;
const html=base.replace('const texData=',()=>('const innerWidth='+w+',innerHeight='+h+',devicePixelRatio=1;\nconst texData=')).replace('if(!qa)enterApp();',()=>inject+'if(!qa)enterApp();')
 .replace("new Promise(r=>setTimeout(r,8))","Promise.resolve()");
fs.writeFileSync(path.join(out,run+'.html'),html)
