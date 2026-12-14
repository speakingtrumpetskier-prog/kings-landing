// Node.js, no third party packages required.
const fs=require("fs"),path=require("path"),vm=require('vm');
process.chdir(__dirname);
const read=p=>fs.readFileSync(p,'utf8');
const order=['core','mesh','surfaces','weather','renderer','optics','lamplight','visibility','geography','streetbed','causeways','tidegate','highsouk','merceries','doublecloth','indigo','selvage','casting','climb','meridian','promenades','horizon','oftheland','farmsteads','fold','props','roofs','streetscape','bays','shops','homes','lofts','keep','flyloft','leviathan','rorqual','offshore','wake','lookglass','muffler','glasstide','arbor','fruitwalk','yearwalk','citrus','nursery','rainhouse','imago','moonwalls','nightshift','gardenair','atticplan','highwalk','northcourt','vows','carp','lanternfair','uppercourt','gallery','strings','reverence','pitfire','bakehouse','marchpane','fossil','inlay','merlon','palace','underhill','vaults','mosaic','hollow','lairs','echoes','catacombs','monuments','fleet','harbour','ramparts','alleys','saltstand','copper','scaffold','starling','sails','city','overmarket','keepsakes','wards','closes','yards','cistern','vaulting','lowbell','drown','pocket','candlepilot','gardens','canopy','shoots','catkins','arbour','puppet','belongings','people','acting','fitting','rounds','crossroads','haunts','tails','hours','neighbours','errands','animals','mousers','riding','horsemen','knots','raven','sailwing','dream','stories','save','journal','resonance','places','bronze','music','whistling','listening','sound','atlas','directory','camera','hud','etching','printshop','trails','walk','main'];
order.splice(order.indexOf('keep'),0,'spirals');
order.splice(order.indexOf('stories'),0,'court');
order.splice(order.indexOf('people'),0,'portrait','haircuts','dyers','tailor','figure');
order.splice(order.indexOf('animals'),0,'air');
order.splice(order.indexOf('harbour'),0,'blackwater');
let src=order.map(part=>'\n// --- '+part+' ---\n'+read('src/'+part+'.js')).join('\n');
src=src.replace('/*FRONTISPIECES*/[]',()=>read('src/covers.json'));
const audioLibrary = {cues:JSON.parse(read('samples/index.json')),media:{}};
for (const reel of new Set(Object.values(audioLibrary.cues).map(x=>x.bank))) {
 if(!/^[a-z]+$/.test(reel))throw Error('Bad sample reel');
 audioLibrary.media[reel]=fs.readFileSync('samples/'+reel+'.mp3').toString('base64')
}
src=src.replace('/*RECORDINGS*/null',()=>JSON.stringify(audioLibrary));
const declared=new Set();
for(let [,id] of src.matchAll(/^(?:async )?function (\w+)\s*\(/gm)){
 if(declared.has(id))throw Error('Overlapping declaration '+id);
 declared.add(id)
}
const materials=Array.from({length:9},(_,i)=>'data:image/webp;base64,'+fs.readFileSync('materials/'+(i+1)+'.webp').toString('base64'));
let bundle='"use strict";\n(()=>{\nconst texData='+JSON.stringify(materials)+';\n'+src+'\n})();';
new vm.Script(bundle);
const html=read('src/shell.html').replace('/*STYLE*/',()=>read('src/style.css')).replace('/*BUNDLE*/',()=>bundle);
if(!fs.existsSync('../outputs'))fs.mkdirSync('../outputs');
fs.writeFileSync('../outputs/Kings-Landing.html',html);
console.log('Built '+Buffer.byteLength(html)+' bytes, '+src.length+' JS characters');
