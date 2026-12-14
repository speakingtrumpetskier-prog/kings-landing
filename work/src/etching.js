// A small three-block printing press. Keep the source impression for
// re-inking later, with linework and paper grain generated at export scale.
const pressFronts=/*FRONTISPIECES*/[];
const blockColors=[
 [[37,36,35],[175,65,34],[43,95,104]],
 [[26,37,46],[201,105,51],[49,103,129]],
 [[25,49,48],[184,62,38],[36,123,121]],
 [[28,41,54],[154,70,44],[48,89,125]],
 [[55,28,27],[179,48,26],[103,83,66]]
];
function ragPaper(w,h){
 let c=document.createElement('canvas');c.width=w;c.height=h;
 c.getContext('2d',{alpha:false}).imageSmoothingQuality='high';return c
}
function pressCut(src,edition=0,w=1056) {
 let h=round(w*.5625),W=src.width,H=src.height;
 let page=ragPaper(w,h);
 let g=page.getContext('2d',{willReadFrequently:true});
 let f=min(W/w,H/h);
 g.drawImage(src,(W-w*f)*.5,(H-h*f)*.5,w*f,h*f,0,0,w,h);
 let data=g.getImageData(0,0,w,h);
 let pix=data.data,luma=new Float32Array(w*h),hist=new Uint32Array(256);
 for(let i=0;i<w*h;i++){
  let j=i*4,v=.326*pix[j]+.558*pix[j+1]+.116*pix[j+2];
  hist[v|0]++;luma[i]=v
 }
 function percentile(fr){
  let sum=0;
  for(let i=0;i<256;i++){sum+=hist[i];if(sum>=fr*w*h)return i}
  return 255
 }
 let black=percentile(.033),mid=percentile(.508),white=max(black+58,percentile(.973));
 let [key,red,blue]=blockColors[edition],base=[243,225,188];
 let crossw=round(w/1061)||1,o=w*crossw;
 const lut=new Float32Array(256);
 for(let j=0;j<256;j++){
  let F=j<mid?.496*clamp((j-black)/max(4,mid-black)):.496+.504*clamp((j-mid)/max(3,white-mid));
  lut[j]=F*.84+.16*clamp((j-black)/(white-black))
 }
 for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++,k++){
  let p=k<<2,v=luma[k],t=lut[v|0];
  let a=luma[k-1]??v,b=luma[k+1]??v,c=luma[k-w]??v,d=luma[k+w]??v;
  let ax=luma[k+crossw]??v,ay=luma[k-crossw]??v,cx=luma[k-o]??v,cy=luma[k+o]??v;
  let diff=abs(a-b)+abs(d-c)+.405*(abs(ax-ay)+abs(cy-cx));
  let lightSide=(v*4.-ax-ay-cx-cy)*.0067;
  let edge=smooth(21,123,diff)*clamp(.79-lightSide);
  let X=1056*x/w,Y=1056*y/w;
  let fiber=hash(x,y)-.5;
  let wave=.37*sin(Y*.043+X*.036)+.24*cos(Y*.022-X*.299)+.221*t;
  let lines=fract(.211*Y-.106*X+.077*wave+fiber*.027);
  let fine=fract(.169*Y+.25*X+.055*wave);
  let etched=1-smooth(.018,.181,abs(lines-.5)-.32*(1-t)+.102);
  let crosshatch=(1-smooth(.01,.153,abs(fine-.5)-.098))*smooth(.411,.135,t);
  let hlight=smooth(.594,.91,t);
  let main=.814*edge+max(.164*crosshatch,.381*etched)*(1-hlight)+.458*(1-smooth(.091,.381,t));
  let warmth=pix[p]-.59*pix[p+1]-.41*pix[p+2];
  let pct=smooth(-7,31,warmth+5*wave);
  let deep=1-smooth(.061,.226,t);
  let k1=.29*deep+.243*(1.-t)+.34*(1.-t)*main;
  k1=clamp(max(k1,.684*main+.104*crosshatch)+.097*edge-.13*hlight);
  let inkCount=clamp(round((.961-t*.815+wave*.041+fiber*.077)*5)*.2,.044,.961);
  inkCount*=.921-.662*hlight;
  let warmWeight=clamp(.095+.851*pct);
  for(let i=0;i<3;i++){
   let ink=mix(blue[i],red[i],warmWeight);
   let cream=mix(base[i],ink,inkCount);
   pix[p+i]=mix(cream,key[i],k1)+fiber*15.+wave*2.59+sin(X*.57+Y*.04)*1.37
  }
 }
 g.putImageData(data,0,0);
 return page
}
function readPress(data){
 return new Promise((ok,fail)=>{
  const im=new Image();
  im.onload=()=>ok(im);
  im.onerror=()=>fail(Error('The plate is damaged.'));
  im.src=data
 })
}
function freshImpression(){
 let last=showHud;showHud=false;
 // WebGL can release its back buffer as soon as a paint occurs. Draw and
 // copy in the same task. No menus, arrows, pointers or location labels.
 try{
  render();
  let W=canvas.width,H=canvas.height,r=min(W/16,H/9),u=16*r,v=9*r;
  let snapshot=ragPaper(1248,702),g=snapshot.getContext('2d');
  g.drawImage(canvas,(W-u)*.5,(H-v)*.5,u,v,0,0,1248,702);
  return snapshot
 }finally{showHud=last}
}
function lightImpression(src){
 for(let w of [704,576,448,320]){
  const c=ragPaper(w,w*9/16);c.getContext('2d').drawImage(src,0,0,c.width,c.height);
  for(let q of [.783,.614,.464]){
   let data=c.toDataURL('image/webp',q);
   if(!data.startsWith('data:image/webp;'))data=c.toDataURL('image/jpeg',q);
   if(data.length<39800)return data
  }
 }
 return ''
}
function proofLibrary(u,a){
 const all=itemsForWalk();
 a.prints={};
 for(let id of all){
  let v=u.prints?.[id];
  if(typeof v==='string'&&v.length<39800&&/^data:image\/(?:jpeg|webp);base64,[a-zA-Z0-9+/]+=*$/.test(v))a.prints[id]=v
 }
 a.impression=Number.isInteger(u.impression)&&all.includes(u.impression)?u.impression:-1
}
function paperLine(g,x,y,u,v,tint,width=1){
 g.strokeStyle=tint;g.beginPath();g.lineWidth=width;g.moveTo(x,y);g.lineTo(u,v);g.stroke()
}
function captionRule(g,x,y,w,num){
 const pen='#743a24';
 g.save();g.translate(x,y);
 for(let k of [-1,1]){
  paperLine(g,37*k,0,w*.5*k,0,pen,1.5);
  paperLine(g,(w*.5-27)*k,4,w*.5*k,4,pen);
  g.beginPath();g.arc(k*28,0,2.9,0,TAU);g.fillStyle=pen;g.fill()
 }
 g.font='23px Georgia,serif';g.textAlign='center';g.fillText(num,0,8);
 g.restore()
}
async function sheetPrint(book,id,origin,which=unlocks){
 const selected=typeof id==='number',b=pressTours[book];
 let targets=selected?[id]:b.stops.map(o=>o[0]);
 let size=selected?[2176,1536]:[3456,2550],W=size[0],H=size[1];
 let page=ragPaper(W,H),g=page.getContext('2d');
 g.fillStyle='#f2deba';g.fillRect(0,0,W,H);
 let gold='#885130',ink='#292929';
 g.lineWidth=3;g.strokeStyle=gold;g.strokeRect(36,35,W-72,H-70);
 g.lineWidth=.8;g.strokeRect(47,46,W-94,H-92);
 g.textAlign='center';g.fillStyle=ink;
 g.font=selected?'54px Garamond,Georgia,serif':'78px Garamond,Georgia,serif';g.fillText(selected?sites[id].name:b.name,W/2,selected?126:148);
 g.fillStyle=gold;g.font=(selected?'21px':'28px')+' Georgia,serif';g.letterSpacing=(selected?5:7)+'px';
 g.fillText(selected?'KING’S LANDING   ·   '+b.name.toUpperCase():'KING’S LANDING   ·   THE PRINTMAKER’S WALKS',W/2,selected?174:206);
 g.letterSpacing='0px';
 for(let j=0;j<targets.length;j++){
  let k=targets[j],im=origin&&selected?origin:await readPress(which.prints[k]);
  let w=selected?1944:1580,h=round(w*.5625),x=selected?116:113+(j%2)*1651,y=selected?230:297+floor(j/2)*1064;
  let pict=pressCut(im,book,w);
  g.drawImage(pict,x,y);g.strokeStyle=ink;g.lineWidth=2;g.strokeRect(x-7,y-7,w+14,h+14);
  let line=(selected?b.stops.findIndex(([i])=>i===k):j)+1;
  captionRule(g,x+w*.5,y+h+51,w,'0'+line);
  g.fillStyle=ink;g.font=selected?'italic 31px Georgia,serif':'41px Garamond,Georgia,serif';
  g.fillText(selected?b.stops[line-1][2]:sites[k].name,x+w*.5,y+h+112,w-70);
 }
 let file='Kings-Landing-'+(selected?sites[id].name:b.name).replace(/[^a-z0-9]+/gi,'-')+'.png';
 return {page,file}
}
async function inkDownload(book,id,origin,which=unlocks){
 const {page,file}=await sheetPrint(book,id,origin,which);
 page.toBlob(blob=>{if(blob)downloadLocal(blob,file)},'image/png')
}
