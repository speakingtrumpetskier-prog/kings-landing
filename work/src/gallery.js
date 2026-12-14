// High passages behind the two arcades. Paired timber flights lead over the doors.
function galleryRail(x,y,z,w,a=0,h=0){
 at(x,y,z,a,()=>{
  let n=ceil(w/.428);
  for(let i=0;i<=n;i++){
   let X=(i/n-.5)*w,Y=h*i/n;
   if(i%4===0){
    box(X,Y,0,.154,1.17,.162,0x6e4126,OAK);
    box(X,Y+1.09,0,.207,.124,.193,brass,GILT)
   }else{
    lathe(X,Y,0,[[0,.064],[.33,.039],[.619,.077],[.703,.037],[.937,.037],[1.033,.073]],6,i%2?0xb88c54:0x855a39);
   }
  }
  for(let d of [.209,1.011])rod([-w/2,d,0],[w/2,d+h,0],.085,0x6f4634,7,.079,OAK);
  if(abs(h)<.003)solid(0,-.04,0,w,1.23,.172);
  else for(let i=0;i<n;i++)solid(((i+.5)/n-.5)*w,h*i/n-.17,0,w/n+.023,1.47,.208)
 })
}
const arcadeH=8.61,choirLoftH=12.452,flightZ=17.479,upperZ=24.636;
function minstrelWalk(){
 tile(210,92);
 at(210,UPPER,92,-PI/2,()=>{
  const v={w:30.42,d:58.142,a:ang,bounds:worldRect(0,0,30.42,58.142),x:ox,z:oz,y:oy+arcadeH,ceiling:oy+choirLoftH+4.18,rise:choirLoftH-arcadeH,id:wings.length,gallery:true};
  wings.push(v);
  const span=upperZ-flightZ,depth=38.62,zmid=flightZ-depth/2,h=v.rise;
  const support=0x794f32;
  eachSide(k=>{
   const x=13.087*k;
   floorslab(x,arcadeH,zmid,3.682,depth+.014,0xcea06e,OAK,.311).tenement=true;
   galleryRail(k*11.396,arcadeH,zmid,depth,PI/2);
   galleryRail(x,arcadeH,-21.067,3.546);
   for(let i=0;i<=9;i++){
    let a=i*4-20;
    box(x,arcadeH-.54,a,3.862,.294,.264,support,OAK);
    beam([k*14.77,arcadeH-2.907,a],[k*11.534,arcadeH-.48,a],.242,support,OAK);
    if(i%2===0){
     at(k*11.118,arcadeH-.316,a,-k*PI/2,()=>pennon(0,0,0,1.064,1.625,wine));
     lamp(k*11.482,arcadeH+1.217,a,.867,i%4===0)
    }
   }
   const n=19;
   for(let i=0;i<n;i++){
    let u=(i+.5)/n,Z=mix(flightZ,upperZ,u),Y=arcadeH+h*(i+1)/n;
    box(x,Y-.326,Z,3.692,.325,span/n+.016,0xb78358,OAK);
    box(x,Y-.046,Z-span/n*.48,3.71,.048,.105,brass,GILT)
   }
   walkPlane(x,arcadeH,(flightZ+upperZ)*.5,3.688,span+.036,h).tenement=true;
   galleryRail(11.376*k,arcadeH,(flightZ+upperZ)*.5,span,-PI/2,h);
   for(let edge of [-1,1])beam([x+edge*1.65,arcadeH-.386,flightZ],[x+edge*1.65,choirLoftH-.371,upperZ],.256,support,OAK);
   // The left-hand stair is reached through the wall of the arcade.
   if(k===1){
    at(14.92,.122,13.272,-PI/2,()=>smallDoor(0,0,0));
    at(14.92,arcadeH,13.272,-PI/2,()=>smallDoor(0,0,0));
    v.stairBase=point(12.693,.119,13.272);v.stairHead=point(12.693,arcadeH,13.272);
    way(14.441,1.42,13.272,'Climb to the minstrels’ gallery',...v.stairHead,5);
    v.up=links.at(-1);
    way(14.441,arcadeH+1.36,13.272,'Descend to the Great Hall',...v.stairBase,5);
    v.down=links.at(-1)
   }
   retainer(k*13.52,arcadeH+.021,-12.39,-k*PI/2,'Courtier',k===1?'Lady Mora':'Rysen','You can see the whole business from up here. The man with the petition is reading it for the third time.');
   at(x,arcadeH,-19.811,0,()=>{
    table(0,.021,0,2.108,1.007,.859,true);
    candle(.676,.886,.173,.36,true);parchment(-.284,.902,.154);
    if(k===-1)exhibit(.04,1.031,.54,'Places in the gallery','Three places for merchants from the river. Two seats at the back reserved for the people they came to accuse. A neat line through the word “back”.','balcony')
   })
  });
  floorslab(0,choirLoftH,26.628,29.761,4.041,0xe1b67b,OAK,.398).tenement=true;
  galleryRail(0,choirLoftH,24.772,22.76);
  box(0,choirLoftH-.566,24.667,22.84,.51,.226,0x794026,OAK);
  box(0,choirLoftH-.573,24.572,22.89,.093,.136,brass,GILT);
  for(let i=-3;i<=3;i++){
   const U=i*2.398;
   ball(U,choirLoftH-.261,24.54,.142,.142,.072,brass,7,4,GILT);
   if(i%2===0){chair(U,choirLoftH+.045,27.76,PI,true,true);lamp(U,choirLoftH+1.204,24.798,.928,i===0)}
  }
  carpet(0,choirLoftH+.031,26.367,16.9,1.843,WHITE,BROCADE,6,1);
  retainer(-3.361,choirLoftH+.04,25.911,PI+.244,'Minstrel','Rollo','We finish on their last footstep. Three beats late and the herald has to stand there with his mouth open.');
  retainer(3.146,choirLoftH+.028,26.629,PI-.123,'Herald','Brint','I can have a voice like thunder in here. Outside I can hardly call a dog.');
  at(-1.406,choirLoftH,25.321,0,()=>{
   drum(0,0,0,.291,.091,9,bronze);
   drum(0,.063,0,.067,1.167,7,brass,GILT);
   box(0,1.171,0,1.116,.081,.624,0x69412a,OAK);
   parchment(0,1.26,.025,.932,.544);
   exhibit(.043,1.364,0,'The music stand','Rollo has marked the places where the doors open. Minstrels in the gallery strike up when the court enters. There is room in the margin for another tune.','refrain')
  });
  v.view=point(1.291,choirLoftH,25.559);
  v.end=point(-13.221,arcadeH,-17.16)
 })
}
function recital(){
 const choices=[['The procession',()=>startSong(false)]];
 if(unlocks.air?.length)choices.push(['Your ballroom air',()=>startSong(true)]);
 choices.push(['Leave',resumeGame]);
 storyPanel('Minstrels’ Gallery','The music stand','Rollo glances up at you. “Give us a beat. Shall we play for the hall?”',choices)
}
function startSong(custom){
 const song=custom?unlocks.air:[[0,0],[.43,2],[.86,4],[1.29,7],[1.93,5],[2.13,4],[2.58,3],[3.44,1],[3.88,2],[4.31,4],[4.74,1],[5.17,0]];
 resumeGame();
 if(ac&&prefs.audio){
  ear.rest=ac.currentTime+song.at(-1)[0]+1.7;
  for(let [t,i] of song){
   let at=ac.currentTime+.05+t,k=courses[i];
   if(prefs.music&&ear.buf.players){
    playedNote('guitar',k,at,.941,.49,-.43,ear.live);
    playedNote('viol',k-12,at+.03,1.24,.218,.36,ear.live);
    if(!custom&&t!==2.13)playedNote('recorder',k+12,at+.022,.391,.108,.069,ear.live);
    continue
   }
   pluck(k,at,.261,1.22,soundSpace);
   let hz=440*pow(2,(k-69)/12);tone(hz,at,.581,.064,'triangle',hz,.073);
   tone(hz*.5,at,.816,.079,'sine',hz*.499,.173)
  }
 }
 notify(custom?'Your ballroom air':'The procession','The minstrels’ gallery')
}
