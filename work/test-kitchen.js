{
let O=ovenZ;
for(let s of [-.696,0,.696])legs('serving stair'+s,[[217,52.09,123.7],[217,52.09,131.66],[218.34,52.09,133.12],[218.34,52.09,O+s],[217.531,52.09,O+s],[204.618,44.107,O+s],[203.39,44.107,O+s],[203.399,44.107,128.57],[203.37,44.107,125.673],[203.34,44.107,124.286],[202.541,44.107,123.85],[198.319,44.107,123.608],[193.352,44.107,117.833]]);
for(let [a,b] of [[96,97],[31,30],[30,31],[31,97]]){let r=firstLeg({...sites[a],y:targetFloor(sites[a])},sites[b]);expect(r?.pts?.length>0&&r.pts.some(p=>onSculleryStep(p.x,p.z)),'serving stair directions '+a+' to '+b);if(r)legs(a+'-'+b,r.pts.map(p=>[p.x,p.y,p.z]),false,.107)}
console.log('Kitchen and gaol walk through both floors and return.');
}