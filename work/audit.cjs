// Headless navigation and content regression suite. Uses the same source as the single-file release.
const fs=require('fs');
process.chdir(__dirname);
let code=fs.readFileSync('../outputs/Kings-Landing.html','utf8');
code=code.slice(code.indexOf('// --- core ---'),code.indexOf('// --- main ---'));
let checks=fs.readFileSync('test-nav.js','utf8');
if(process.argv.includes('full'))checks=checks.replace('if(problems)throw',()=>'{\n'+fs.readFileSync('test-causeways.js','utf8')+'\n'+fs.readFileSync('test-loft.js','utf8')+'\n'+fs.readFileSync('test-arbor.js','utf8')+'\n'+fs.readFileSync('test-bay.js','utf8')+'\n'+fs.readFileSync('test-figures.js','utf8')+'\n'+fs.readFileSync('test-street.js','utf8')+'\n'+fs.readFileSync('test-tails.js','utf8')+'\n'+fs.readFileSync('test-sail.js','utf8')+'\n'+fs.readFileSync('test-kitchen.js','utf8')+'\n'+fs.readFileSync('test-dyers.js','utf8')+'\n'+fs.readFileSync('test-press.js','utf8')+'\n'+fs.readFileSync('test-moth.js','utf8')+'\n'+fs.readFileSync('test-inlay.js','utf8')+'\n'+fs.readFileSync('test-measure.js','utf8')+'\n}\nif(problems)throw');
Function('document','location','args',code+'\n'+checks)({querySelector:()=>({style:{}})},{hash:''},process.argv.slice(2));
