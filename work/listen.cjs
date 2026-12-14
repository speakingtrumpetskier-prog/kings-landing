// Make a diagnostic build. Only the destination context changes.
// Usage: node work/listen.cjs [path]. Pass the resulting render/listen.js to take.ps1.
const fs=require('fs');
let game=fs.readFileSync(process.argv[2]||'outputs/Kings-Landing.html','utf8');
if(!game.includes('ac=new ctx();'))throw Error('Audio constructor missing');
fs.mkdirSync('render',{recursive:true});
fs.writeFileSync('render/listen.html',game.replace("ac=new ctx();","ac=new OfflineAudioContext(2,Math.ceil(window.listenDuration*44100),44100);").replaceAll("||ac.state!=='running'",""));
fs.writeFileSync('render/listen.js',fs.readFileSync('work/film/transport.js','utf8')+'\n'+fs.readFileSync('work/hearing.js','utf8'));
