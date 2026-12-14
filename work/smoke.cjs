// Exercise the offline browser build with DOM events. A private copy and save key keep this test separate from the game.
const fs=require('fs');process.chdir(__dirname);
const html=fs.readFileSync('../outputs/Kings-Landing.html','utf8');
let body=fs.readFileSync('test-browser.js','utf8');
const code=html.replace('if(!qa)enterApp();',()=>body+'\nreturn;\nif(!qa)enterApp();').replace("const memoryId='KL-three-hills-2.3';","const memoryId='KL-smoke-test';");
fs.writeFileSync('smoke.html',code);
