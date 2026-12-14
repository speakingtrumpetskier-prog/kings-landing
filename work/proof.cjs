// Offline capture of the bundled WebGL2 scene using Edge's headless screenshot CLI.
// Example: work/expose.ps1 portraits 580x540 3 face:Lysa face:Pate face:Tansy
// GAME may point to an older build for comparisons. No network or user profile needed.
const fs=require("node:fs"),path=require("node:path"),cp=require("node:child_process");
const {pathToFileURL}=require('node:url');
const dir=path.resolve(process.env.OUT||path.join(__dirname,'captures'));
fs.mkdirSync(dir,{recursive:true});
const [name,size,cols,...views]=process.argv.slice(2);
const [w,h]=size.toLowerCase().split('x').map(Number);
const rows=Math.ceil(views.length/Number(cols));
const out=path.resolve(dir,name+'.png'),doc=path.resolve(dir,name+'.html');
let html=fs.readFileSync(process.env.GAME||path.join(__dirname,'../outputs/Kings-Landing.html'),'utf8');
const options={ww:w,hh:h,ns:Number(cols),rows,detail:Number(process.env.DETAIL||2),qlist:views};
let run='const options='+JSON.stringify(options)+', {ww,hh,ns,qlist}=options;\n'+fs.readFileSync(path.join(__dirname,'proof.js'),'utf8').replace('/*EXTRA*/',()=>process.env.SCRIPT?fs.readFileSync(process.env.SCRIPT,'utf8'):'')+'\nawait captureBatch();return;\n';
html=html.replace('const texData=',()=>('const innerWidth='+w+',innerHeight='+h+',devicePixelRatio=1;\nconst texData=')).replace('if(!qa)enterApp();',()=>run+'\nif(!qa)enterApp();').replace('new Promise(r=>setTimeout(r,8))','Promise.resolve()');
fs.writeFileSync(doc,html);
