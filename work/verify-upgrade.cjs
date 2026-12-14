const fs=require('node:fs'),path=require('node:path');
const bootstrap=fs.readFileSync('work/test-nav.js','utf8').split('console.log({homes:')[0];
function run(path,script,data){
 const h=fs.readFileSync(path,'utf8');
 const scriptText=h.slice(h.indexOf('// --- core ---'),h.indexOf('// --- main ---'));
 return new Function('document','location','earlier',scriptText+'\n'+bootstrap+'\n'+script)({querySelector:()=>({style:{}})},{hash:''},data)
}
let old=run(process.argv[2],`
visitSite(sites[7],true);
Object.assign(unlocks,{purse:155,round:8,caseClosed:true,knots:3,wedding:true,penny:true,sluice:7,decrees:[2,1,0,2],air:[[0,3],[.4,2]],hoisted:true,songs:15,dream:true});
talked.add(12);talked.add(195);
discovered.add(sites[7].name);discovered.add(sites[23].name);
return JSON.parse(JSON.stringify({people:people.map(o=>[o.id,o.name]),places:sites.map(o=>o.name),doors:homes.map(h=>[h.x,h.z]),life:currentLife()}))
`);
run('outputs/Kings-Landing.html',`
let parsed=cleanLife(earlier.life,true);
if(!parsed||parsed.unlocks.purse!==155||!parsed.unlocks.caseClosed||parsed.unlocks.round!==8||!parsed.unlocks.wedding||!parsed.unlocks.penny||parsed.unlocks.sluice!==7||!parsed.unlocks.dream||parsed.unlocks.decrees.join('')!=='2102'||parsed.unlocks.knots!==3||parsed.unlocks.air?.length!==2)throw Error('legacy fields');
const changes=earlier.people.filter(([id,nm],i)=>!people[i]||people[i].id!==id||people[i].name!==nm);
const places=earlier.places.filter((s,i)=>sites[i].name!==s);
const addresses=earlier.doors.filter(([x,z],i)=>homes[i].x!==x||homes[i].z!==z);
console.log('Accepted portable save',parsed.pos,'defaults',parsed.unlocks.reverence,parsed.unlocks.pollen,parsed.unlocks.impression);
console.log('Existing residents',earlier.people.length,'changed ID / name pairs',changes.length,changes.slice(0,8));
console.log('Atlas sites',earlier.places.length,'changed',places.length,places.slice(0,8));
console.log('House centers',earlier.doors.length,'changed',addresses.length)
`,old)
