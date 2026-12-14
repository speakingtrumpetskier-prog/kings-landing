async function encodeScore(seconds,samples,levels=null){
 const sr=48000;
 let head={codec:'mp4a.40.2',rate:192000,lead:0,sr,seconds,levels};
 const r=recorder(head),v=new AudioEncoder(r);
 v.configure({codec:head.codec,sampleRate:sr,numberOfChannels:2,bitrate:head.rate});
 let total=ceil(sr*(seconds+.28)/1024)*1024;
 let pcm=new Float32Array(2048);
 for(let k=0;k<total;k+=1024){
  for(let i=0;i<1024;i++){
   pcm[i]=samples[0][k+i]||0;pcm[i+1024]=samples[1][k+i]||0
  }
  let sound=new AudioData({numberOfFrames:1024,numberOfChannels:2,sampleRate:sr,timestamp:round(1000000*k/sr),data:pcm,format:'f32-planar'});
  v.encode(sound);sound.close();
  if(v.encodeQueueSize>=120)await new Promise(resolve=>{
   function progress(){if(v.encodeQueueSize<68||v.state!=='configured')resolve();else setTimeout(progress,4)}
   progress()
  })
 }
 await v.flush();v.close();r.done()
}

// A Thread in the Water. Original music and foley for the film, stereo 48 kHz.
// The phrase walks in six, then shortens as the baker releases the spring.
async function openingMusic(){
 const seconds=86.875,sr=48000,len=Math.ceil(sr*seconds);
 const l=new Float32Array(len),r=new Float32Array(len);
 const {PI,sin,cos,tanh,pow,sqrt,exp,abs,round,min,max,floor}=Math;
 const rad=2*PI/sr,twopi=2*PI;
 let noise=103527;const rng=()=>((noise=(Math.imul(noise,1664525)+1013904223)>>>0)/4294967296);
 const freq=k=>440*pow(2,(k-69)/12);
 const vol=x=>min(1,max(0,x)),ease=x=>{x=vol(x);return x*x*(3-2*x)};
 let voices=0;
 function source(at,length,pan,gain,paint){
  voices++;
  let n=round(at*sr),L=sqrt(1-pan)*gain,R=sqrt(1+pan)*gain;
  let k=max(0,-n),end=min(len-n,round(sr*length));
  for(;k<end;k++){let v=paint(k/sr,k);l[n+k]+=v*L;r[n+k]+=v*R}
 }
 function lute(at,m,amp,pan=-.38,d=.96,short=false){
  let f=freq(m),dur=d*(short?1.88:3.4),a=rad*f*(.999+ .002*rng()),b=rad*f*(1.0018+.002*rng());
  let g=.6+.35*rng(),q=1/d,z=0,lp=0;
  source(at,dur,pan,amp,(t,i)=>{
   let c=i*a+ .033*sin(i*a*.045),h=i*b+.12,X=exp(-.983*t*q);
   z=.693*z+(rng()-.5)*.73;lp=lp*.961+z*.039;
   let e=X*X;
   return min(1,t*360)*min(1,31*(dur-t))*e*(
    .582*sin(c)+.399*sin(h)+(.292*sin(c*2.0004+.331)+.227*sin(2.001*h)+.177*sin(c*3.002+.31))*X
    +(.152*sin(h*4.003)+.116*sin(5.008*c)+.072*sin(c*8.008))*pow(e,3)*g
    +.46*(z-lp)*exp(-101*t))
  })
 }
 function bow(at,m,d,amp,pan,a=.286,e=.552,wind=false){
  let f=freq(m)*(.9984+rng()*.0032),q=rad*f;
  let v=twopi*(4.46+.88*rng()),base=twopi*rng(),w=twopi*rng(),theta=w,air=0,h=0;
  let trem=twopi*(.67+.64*rng());
  source(at,d+e,pan,amp,(t,i)=>{
   let y=ease(t/min(d*.6,a))*ease((d+e-t)/e);
   air=.762*air+(rng()-.5)*.582;h=.94*h+.06*air;
   theta+=q*(1+.00081*sin(w+4.17*t)+(.00293+.0016*sin(t*3.73))*sin(base+v*t)*ease(t*3.59)-.013*exp(-t*29));
   let z=theta,life=.91+.074*sin(trem*t+base)+.019*sin(t*19.39+w);
   if(wind)return life*y*(.886*sin(z)+.157*sin(2.001*z)+.058*sin(3*z)+(.091+.266*exp(-t*14.5))*(air-h));
   return life*y*(.63*sin(z)+.31*sin(z*2+.46)+.161*sin(z*3-.74)+.126*sin(4*z+.26)+.062*sin(z*5-.84)+.048*sin(z*6+.211)+.027*sin(z*8)+(.047+.032*cos(2*z))*(air-h));
  })
 }
 function flute(t,m,d,amp=.072,p=.18){bow(t,m,d,amp,p,.102,.194,true)}
 function drum(at,amp,small=false,pan=.03){
  let q=small?116:58.7,noise=0,dur=small?.349:1.123;
  source(at,dur,pan,amp,(t,i)=>{
   let u=t/dur,w=i*rad*q+1.711*(1-exp(-t*97));
   noise=noise*.58+(rng()-.5);
   return min(1,t*720)*exp(-6.43*u)*(.868*sin(w)+.383*sin(w*1.567)+exp(-23*u)*(.243*sin(w*2.51)+noise*.558))
  })
 }
 function surf(t,d,amp,pan,attack=.386,colour=.031){
  let a=0,b=0,c=0;
  let gain=1/sqrt(colour*1.47);
  source(t,d,pan,amp,(t,i)=>{
   let u=t/d,lo=colour*(.621+.79*sin(2.13*u)),e=ease(u/attack)*ease((1-u)/(1.02-attack));
   a+=(rng()*2-1-a)*lo;b+=(a-b)*lo*.124;c+=(a-c)*lo*1.24;
   return gain*e*(.842+.09*sin(t*7.51)+.105*cos(t*3.41))*(a-b+.25*(a-c))
  })
 }
 function trill(t,f,d,p,up=1){
  let z=0;source(t,d,p,.0341,(t,i)=>{
   let u=t/d;z+=rad*(f+up*334*sin(u*PI)+117*sin(t*67.41)-211*u);
   return sin(PI*u)**2*(sin(z)+.149*sin(2*z))
  })
 }
 const frames=[];
 function portion(t0,t1,num){
  for(let i=0;i<num;i++)frames.push([t0+i*(t1-t0)/num,(t1-t0)/num])
 }
 portion(.5,23,10);
 portion(23,31.875,4);portion(31.875,39.625,4);
 portion(39.625,48.625,4);portion(48.625,53.875,3);
 portion(53.875,62.875,4);portion(62.875,67.125,2);
 portion(67.125,73.875,3);portion(73.875,82.125,4);
 portion(82.125,86.875,2);
 // Bass, fifth, guide tone, then two edges of the voicing
 const chords={
  d:[38,45,53,57,64],D:[38,45,54,57,62],g:[31,43,50,58,65],G:[31,43,50,59,64],
  b:[34,41,50,57,62],B:[34,46,53,58,62],F:[29,41,53,57,60],e:[40,47,55,62,67],
  f:[33,45,53,60,65],A:[33,40,52,57,61],s:[33,45,52,55,62],a:[33,45,52,60,64],
  c:[36,43,52,55,62],C:[36,48,55,60,64],E:[36,43,53,58,62],j:[34,46,53,60,65]
 };
 const route='dbGdcgFAbd'+'gcdA'+'bFcs'+'dbgA'+'dCs'+'bgds'+'gA'+'dBC'+'gsbA'+'DD';
 if(route.length!==frames.length)throw Error('Score length');
 const ink=[
  [0,3,2,69],[0,5,.86,74],[1,0,3.5,72],[1,4,1.4,69],[2,0,2.58,67],[2,3,1.49,69],[2,5,.73,72],
  [3,0,2.74,69],[3,3,1.4,65],[3,4.5,1.13,64],[4,0,4.2,62],[4,4,1.7,64],[5,0,3.78,65],[5,4,.94,62],[5,5,.8,65],
  [6,0,2.89,69],[6,3,1.79,72],[6,5,.79,76],[7,0,2.62,76],[7,3,2.34,73],[8,0,2.78,74],[8,3,.94,69],[8,4,1.86,65],[9,0,4,62],
  [10,0,1.83,67],[10,2,.73,69],[10,3,2,70],[11,0,1.87,72],[11,3,.86,76],[11,4,1.74,79],[12,0,2.81,77],
  [12,3,2.21,74],[13,0,1.28,73],[13,1.5,.77,74],[13,2.5,.46,76],[13,3,2.34,73],
  [14,1,1.42,74],[14,3,1.22,77],[14,5,.68,81],[15,0,2.05,81],[15,2,.57,79],[15,3,2.62,77],
  [16,0,2.81,76],[16,3,1.24,72],[16,5,.71,74],[17,0,3.09,69],
  [18,0,3.1,57],[18,3,2.17,62],[19,0,2.8,65],[19,3,1.87,62],[19,5,.81,64],
  [20,0,3.1,67],[20,3,1.34,65],[20,4.5,1.27,62],[21,0,3,61],[21,3,1.8,57],
  [22,0,2.15,65],[22,3,2,69],[23,0,2.12,67],[23,3,2.11,72],[24,0,2.21,69],[24,3,.8,64],[24,4,.86,67],[24,5,.71,69],
  [25,0,4.78,65],[26,0,4.7,62],[27,0,2.73,57],[27,3,2.38,62],[28,0,4.55,64],
  [29,0,2.73,65],[29,3,1.84,67],[29,5,.72,69],[30,0,1.85,73],[30,2,.86,76],[30,3,2.19,81],
  [31,0,2.78,81],[31,3,.71,79],[31,4,1.6,77],[32,0,2.566,74],[32,3,2.74,77],
  [33,0,2.73,76],[33,3,.91,72],[33,4,1.617,67],
  [34,0,2.41,67],[34,3,2.4,62],[35,0,5.59,64],[36,0,2.76,65],[36,3,2.36,69],
  [37,0,2.43,73],[37,3,2.63,76],[38,0,5.31,74],[39,0,2.33,69],[39,2.45,2.28,62]
 ];
 for(let [i,b,len,n] of ink){
  let [t,d]=frames[i],beat=d/6;
  let start=t+b*beat+.011*rng();
  if(i<10){
   lute(start,n,.093+.015*rng(),.29,beat*len+.527);
   if(i>1&&i<8)flute(start+.035,n,beat*len,.043)
  }else if(i<18||i>=29&&i<=33){
   flute(start,n,beat*len,n>78?.052:.069,.191);
   if(i===31||i===33)bow(start-.028,n-12,beat*len,.046,-.042,.126,.386)
  }else if(i>=22&&i<=24){
   lute(start,n,.115,.36,beat*len+.271);lute(start+.014,n-12,.073,.19,beat*len+.27)
  }else if(i>=34&&i!==38){
   lute(start,n,.099,.261,beat*len+.554);
   if(i===36||i===37)flute(start+.026,n,beat*len,.044,-.336)
  }else{
   bow(start-.016,n,beat*len,.082,.32,.141,.311);
   bow(start+.034,n-.132,beat*len,.071,-.19,.215,.48);
   if(i!==38&&i!==25)lute(start+.025,n,.061,.075,beat*len+.384)
  }
 }
 for(let i=0;i<frames.length;i++){
  const [t,d]=frames[i],b=d/6,h=chords[route[i]];
  let crest=(i>17&&i<22)||(i>=29&&i<=33)||i===36||i===38;
  let under=i===0||i===1||i>=25&&i<=28||i>=34&&i<=35;
  let a=crest?.102:under?.081:.061;
  bow(t-.096,h[0],d+.038,a,.027,.243,.426);
  bow(t+.055,h[1]+.095,d-.084,.047,-.414,.311,.551);
  if(crest||under){
   bow(t+.039,h[2],d-.051,.037,.51,.422,.697);
   bow(t-.01,h[3],d,.028,-.581,.394,.75)
  }
  if(crest)bow(t-.063,h[4]-.087,d-.117,.036,.064,.559,.557);
  if(i!==39){
   const pattern=(i%4===0?[0,2,3,1,4,3]:i%4===1?[0,3,2,4,1,3]:i%4===2?[0,2,4,3,2,1]:[0,1,2,3,4,3]);
   for(let j=0;j<6;j++){
    if(under&&j!==0&&j!==3)continue;
    if((i===14||i===17||i===33)&&j>2)continue;
    if(i===38&&j!==0)continue;
    if((i===8||i===9)&&j%2)continue;
    let k=pattern[j],m=h[k]+(k===0?12:k===1?12:0);
    let amp=(j===0?.108:j===3?.074:.049)*(.891+rng()*.204);
    if(i>=14&&i<18)m+=12;
    lute(t+b*j+.019*rng(),m,amp,-.32+.08*(j%2),under?1.4:.731+rng()*.163);
    if(j===0||i%4===3&&j===3)lute(t+b*j+.036,m+12,amp*.511,.381,.713);
    if(i===15||i===16||i>=22&&i<=24)lute(t+b*(j+.5),h[j%4+1]+12,.033,.485,.43,true)
   }
  }
  if(crest||i===2||i===6||i===10||i===25||i===28||i===37){
   drum(t,.151);
   if(crest&&i!==38){drum(t+b*3,.092);drum(t+b*5,.047,true,.287)}
  }
  if(((i>=2&&i<=7)||(i>=10&&i<14)||i>=22&&i<25)&&i!==4){
   for(let [j,s] of [[0,.076],[2,.033],[3,.071],[5,.046]]){
    drum(t+b*j+rng()*.011,s,true,-.319);surf(t+b*j,.173,s*.278,.276,.073,.607)
   }
  }
 }
 // The landing, wing beats and the slap of water against the hull.
 for(let p of [-.671,.689]){
  surf(.001,6.5,.051,p,.229,.024);
  surf(33.719,5.07,.026,p,.44,.096);
  surf(52.06,4.57,.049,p,.43,.039);
  surf(62.823,10.983,.051,p,.541,.035);
  surf(69.601,3.57,.098,p,.135,.107);
  surf(76.1,5.58,.052,p,.352,.041);
  surf(80.57,5.523,.044,p,.336,.036)
 }
 drum(69.964,.187);surf(70.043,1.779,.087,-.068,.047,.011);
 for(let i=0;i<4;i++)surf(17.93+i*.125,.174,.032,.56-i*.131,.37,.139);
 for(let [t,f,d,p,k] of [[6.63,1312,.346,-.3,1],[7.178,1394,.233,-.39,-1],[19.17,1592,.286,.259,1],[19.471,2117,.172,.381,-1],[21.21,1782,.62,.563,1],[66.179,1068,.633,.68,-1]])trill(t,f,d,p,k);
 // Two stereo early reflections and a damped eight-line feedback network.
 let dl=[2549,3239,3733,4177,5087,6101,6427,7297].map(n=>new Float32Array(n));
 let at=new Int32Array(8),last=new Float64Array(8),gain=dl.map(q=>pow(.001,q.length/(sr*1.982)));
 let peak=0,energy=0,sigL=0,sigR=0,maxi=0;
 for(let i=0;i<len;i++){
  let left=l[i],right=r[i],sum=0;
  for(let j=0;j<8;j++){
   last[j]+=.461*(dl[j][at[j]]-last[j]);sum+=last[j]
  }
  for(let j=0;j<8;j++){
   let tap=dl[j],s=(j&1?right:left);
   tap[at[j]]=s*(j&2?-.67:.53)+gain[j]*(last[j]-.25*sum);
   if(++at[j]===tap.length)at[j]=0
  }
  let echoL=(last[0]+last[3]-last[4]-last[5])*.1271;
  let echoR=(last[7]-last[2]-last[1]+last[6])*.1271;
  let a=left+echoL+.162*(i>1241?r[i-1241]:0),b=right+echoR+.186*(i>1669?l[i-1669]:0);
  sigL+=(a-sigL)*.00221;sigR+=(b-sigR)*.00221;
  let fade=ease(i/11520)*ease((len-1-i)/87521);
  l[i]=.884*fade*tanh((a-sigL)*1.28);r[i]=.884*fade*tanh((b-sigR)*1.28);
  energy+=l[i]*l[i]+r[i]*r[i];peak=max(peak,abs(l[i]),abs(r[i]))
 }
 if(!(peak>0&&peak<1))throw Error('Score mix '+peak);
 await encodeScore(seconds,[l,r],{rms:sqrt(energy/len/2),peak,voices})
}
await openingMusic();
