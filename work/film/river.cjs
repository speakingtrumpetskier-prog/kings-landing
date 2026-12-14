// Prepare the same sequence for the sound, picture and framing passes.
const fs=require('node:fs'),path=require('node:path');
process.chdir(path.resolve(__dirname,'../..'));
fs.mkdirSync('render',{recursive:true});
fs.writeFileSync('render/river.js',fs.readFileSync('work/film/transport.js','utf8')+'\n'+fs.readFileSync('work/film/riverscene.js','utf8'));
