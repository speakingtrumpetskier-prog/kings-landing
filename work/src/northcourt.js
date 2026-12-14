// The north terrace of the palace. A real opening in the original curtain lets
// the player move between the palace, the sanctuary and the stable yard.
const palfreys=[],northFolk=[];
function registerNorth(){
 site('The Royal Sept',174.09,16.52,90,'Through the arch beyond the Tower of the Hand. Follow the carpet to the marriage altar.','keep',52.07,9);
 site('The Maidenvault',219.68,26.4,0,'Tall doors lead to a library, a garden room and three old bedchambers. A wedding cloak waits on the middle stand.','keep',52.07,5);
 site('The Royal Stables',159.2,16.53,-90,'On the north terrace, look for the dappled mare and the stable hands.','keep',52.07,4);
}
function northName(x,y,z){
 if(y<51||x<123.1||x>241.5||z>29.38||z<5.01)return null;
 if(x<149&&z<23.5)return 'The Royal Stables';
 if(dd(x,z,186,16.5)<9.437**2)return 'The Royal Sept';
 if(x>201.7&&x<238.4&&z<22.49)return 'The Maidenvault';
 return 'The North Court'
}
function northServant(x,y,z,a,job,name,text){
 const q=standing(x,y,z,a,job,name,text);northFolk.push(stationary.pop());return q
}
function marshalCourt(){
 fixed(81733,()=>{
  for(let q of northFolk){people.push(q);stationary.push(q);assignFace(q,people.length)}
  walkRoute('North Court',[[149.44,16.32],[165,16.47],[175,16.38]],6,['Groom','Lady','Clerk','Handmaid','Scribe'],false,52.137);
  walkRoute('Maidenvault',[[191,26.52],[213,26.53],[235.1,26.55]],7,['Septa','Gardener','Scribe','Handmaid','Courtier'],false,52.11);
  if(typeof weddingGuests==='function')weddingGuests()
 })
}
function archNorth(){
 at(191.26,UPPER,30,0,()=>{
  tile(ox,oz);
  gateway(0,-.12,0,9.32,12.12,3.2,5.76,6.56,roseStone,RED,cream,15,1.17);
  box(0,10.81,0,9.33,.281,3.57,redLight,STONE);
  box(0,11.79,0,9.33,.265,3.75,redLight,RED);
  walkPlane(0,12.055,0,9.32,3.2);
  for(let j=0;j<2;j++)at(0,0,0,j*PI,()=>{
   battlement(0,12.05,1.41,9.32,.53,WHITE,RED,1.92);solid(0,12,1.41,9.32,1.24,.67);
   eachSide(s=>{
    box(s*3.326,0,1.66,.74,3.419,.376,0xc79d89,STONE);
    box(s*3.451,1.71,2.062,.64,.155,.736,0x8d5433,OAK);
    lamp(s*3.446,1.841,2.146,1.551);
    pennon(3.669*s,9.04,1.94,1.342,4.539,0x286174)
   });
   wheelWindow(0,8.662,1.647,1.136)
  });
  box(0,.05,0,5.6,.043,4.72,0xcbac8f,FLAGS)
 })
}
function northCourt(){
 fixed(82311,()=>{
  const Y=52.14,width=116.61;
  tile(178,18);
  wall(181.718,32.114,17.91,width,19.85,23.392,0xaf6f5a,RED);
  floorslab(181.718,Y,17.91,width,23.38,0xffe0b7,FLAGS,.35);
  // North curtain and external arcade. A flight of corbels supports the upper terrace.
  at(181.718,Y,6.36,PI,()=>{
   wall(0,0,0,width,1.116,.568,redLight,RED);
   box(0,1.109,0,width,.187,.685,cream,STONE);
   box(0,-1.027,0,width+.34,.487,1.206,0xc39778,STONE);
   for(let j=-8;j<=8;j++){
    let u=6.8*j;
    tile(ox-u,6);box(u,-18.819,.438,.974,17.81,1.084,roseStone,RED);
    solid(u,-18.819,.443,.974,17.82,1.084);
    box(u,-3.51,.55,1.322,.514,1.187,cream,STONE);
    box(u,.043,0,1.08,1.644,.91,0xc28671,RED);
    if(j<8){
     arch(u+3.4,-12,.171,5.74,10.524,.25,.514,0xd79d82,STONE,11);
     at(u+3.4,-.224,.45,0,()=>{
      if(j%2===0)pennon(0,.14,.16,1.87,6.742,0x79313b);
      else lancet(0,-8.369,0,.772,3.18,paleRose,0x474038,WINDOW)
     })
    }
   }
  });
  for(let s of [-1,1])at(181.718+s*57.998,Y,17.717,s*PI/2,()=>{
   wall(0,0,0,22.56,1.118,.55,redLight,RED);box(0,1.113,0,22.73,.18,.711,cream,STONE);
   for(let j=-2;j<=2;j++)box(4.343*j,0,0,1.037,1.52,1.015,0xce8e75,RED)
  });
  for(let x of [125.72,237.37]){
   tile(x,8.947);turret(x,34.17,8.959,2.39,24.72,RED,0xdd9272,.865,false);roundSolid(x,34.17,8.959,2.392,28)
  }
  for(let x of [151.36,160.68,169.26,198.72]){
   tile(x,16.49);
   for(let z of [9.42,22.81]){
    if(x===169.26&&z>20)continue;
    at(x,Y,z,0,()=>{
     box(0,0,0,3.089,.447,3.089,0xce8b74,RED);solid(0,0,0,3.12,.61,3.12);
     box(0,.392,0,3.28,.13,3.28,0xefc7a3,STONE);box(0,.518,0,2.72,.04,2.72,0x78432d,EARTH);
     cypress(0,.492,0,roll(5.01,7.73),0x334a25,false);
     around(0,.539,0,1.17,7,()=>shrub(0,0,0,.481,0x658236,true))
    })
   }
  }
  for(let x of [149.277,164.683,200.72,232.133]){
   tile(x,15.56);lamp(x,Y+1.06,8.28,1.81);wall(x,Y,8.28,.681,1.16,.676,0xdeba87,STONE);
   if(x<165)at(x,Y,25.17,PI,()=>{box(0,0,0,2.813,.557,.861,cream,STONE);solid(0,0,0,2.813,.574,.861)})
  }
  for(let i=0;i<6;i++){
   let x=132.82+5.411*i;
   tile(x,28.14);pennon(x,55.51,27.904,1.486,2.57,i%2?0x294a5c:wine);
  }
  tile(141,16);at(137.89,Y,16.618,PI/2,royalStable);
  tile(186,16);at(186,Y,16.5,-PI/2,castleSept);
  tile(219,15);at(219.68,Y,14.961,0,maidenRooms)
 })
}
function royalStable(){
 // Four stalls on the outer wall. The long aisle opens into the yard.
 wall(0,0,-9.45,13.174,5.81,.536,roseStone,RED);
 for(let s of [-1,1]){
  wall(s*6.42,0,0,.47,5.62,19.23,redLight,RED);
  for(let j=0;j<5;j++){
   let z=-7.62+j*3.829;
   at(s*6.151,0,z,-s*PI/2,()=>lancet(0,2.13,0,1.037,2.583,0xc29662,0x46251c,WINDOW));
   box(6.04*s,0,z,.251,5.641,.292,0x5a351d,OAK);
   beam([6.077*s,4.268,z],[s*3.47,5.495,z],.221,0x683f28,OAK)
  }
  quad([s*7.33,5.271,10.543],[s*7.33,5.271,-10.41],[0,8.493,-10.41],[0,8.493,10.543],0xcd7756,TILE,6.41,3.185);
  box(s*6.871,5.117,0,.317,.49,21.087,0x703410,OAK);
  for(let j=-2;j<=2;j++){
   let v=j*3.214;wall(s*2.86,0,v,.191,4.69,.181,0x6e411e,OAK);
   box(s*2.86,4.648,v,.397,.373,.355,0xd49347,OAK);
   if(j%2===0)lamp(s*2.661,2.647,v,1.34)
  }
  pillar(s*3.94,0,9.19,.336,5.68,0xb0764f,OAK,8,false);roundSolid(3.94*s,0,9.19,.374,6);
  pennon(s*4.671,5.473,9.783,1.281,3.384,0x306278)
 }
 box(0,5.409,0,13.97,.411,20.201,0x9b6b49,OAK);
 for(let j=0;j<7;j++)box(0,5.069,-9+j*3,12.261,.387,.344,0x65442b,OAK);
 for(let s of [-1,1]){
  tri([-6.934,5.562,9.61*s],[6.934,5.562,9.61*s],[0,8.35,9.61*s],0x975b35,OAK);
  at(0,0,s*9.631,s<0?PI:0,()=>wheelWindow(0,6.311,0,.694))
 }
 for(let j=0;j<=4;j++){
  let z=(j-2)*3.212;
  wall(-4.441,0,z,3.34,1.374,.164,0x91562c,OAK);
  box(-4.441,1.32,z,3.633,.146,.231,0xc0945c,OAK);
  if(j===4)break;
  wall(-2.908,0,z+1.62,.19,.884,3.147,0x825130,OAK);
  box(-2.908,.721,z+1.62,.26,.114,2.96,brass,GILT);
  let [x,y,Z]=point(-4.447,.066,z+1.603);
  palfreys.push({x,y,z:Z,a:0,c:[0xd0bc98,0x452a23,0xb57743,0xe6d7be][j],b:j%2?0x256069:0x792c37,f:j*2.16});
  solid(-4.447,0,z+1.603,2.174,1.84,.801);
  box(-4.442,.012,z+1.603,3.093,.024,2.827,0xb69141,EARTH);
  for(let m=0;m<13;m++)detail(2,()=>grassClump(roll(-5.729,-3.241),-.048,z+roll(.824,2.41),.84))
 }
 at(4.36,0,-4.37,-1.57,()=>{table(0,0,0,2.68,1.44);parchment(0,.864,0);exhibit(0,1.023,.484,'The stable book','A white mare is due to leave the city tomorrow morning. No carriage has been ordered. The stable lad has drawn a wedding ring above the date.','mare')});
 for(let j=0;j<5;j++){barrel(5.39,0,-1.84+j*1.446,1.285,true);if(j!==2)oatSack(4.069,0,-1.819+j*1.414,.521)}
 at(4.46,0,6.66,PI,()=>{oldChest(0,0);oatSack(-1.338,0,.31,.434)});
 northServant(.733,0,2.437,-1.331,'Groom','Lenn','Take a look at the oldest mare. She’s forgotten every trick I taught her and learned how to open a gate with her lips.')
}
function northMotion(){
 if(dd(cam.x,cam.z,138,16.491)<76**2)for(let q of palfreys)drawSteed(q);
 if(typeof ceremonyMotion==='function')ceremonyMotion()
}

function castleSept(){
 const R=8.68,N=16,w=R*Math.tan(PI/N)*2+.053,H=12.423;
 drum(0,0,0,8.824,.076,N,0xead4b4,FLAGS,1,PI/N);
 loop(0,.084,0,6.827,.048,brass,48,GILT);
 for(let i=0;i<N;i++)at(0,0,0,i*TAU/N,()=>{
  if(i===0)gateway(0,0,R,w,H,.66,2.947,5.42,0xd3b096,STONE,redLight,11,1.24);
  else wall(0,0,R,w,H,.66,0xf4d5b0,STONE);
  box(0,H-.541,R,w+.16,.464,1.131,0xb68e6e,STONE);
  box(0,5.482,R,w+.107,.223,.957,0xb27c4a,GILT);
  let x=1.527;
  pillar(x,.081,R-.519,.231,H-.272,0xdebb98,FLAGS,8,true);
  roundSolid(x,0,R-.519,.24,5);
  box(x,0,R+.321,.741,12.77,1.133,0x985b42,RED);
  box(x,4.719,R+.41,.873,.35,1.123,0xedbc93,STONE);
  frustum(x,H+.31,R+.37,.724,2.57,.071,6,0x397679,GILT);
  ball(x,H+2.92,R+.37,.199,.219,.197,brass,7,4,GILT);
  for(let k of [-1,1])at(0,0,R+.36*k,k===1?0:PI,()=>{
   if(i===0||i===8||i===4||i===12){
    wheelWindow(0,8.441,.123,1.469);
    eachSide(s=>{lancet(s*.58,10.138,0,.701,1.298,cream,0xe6b892,STAINED)})
   }else{
    for(let s of [-1,1])lancet(.631*s,6.275,.025,.937,3.679,cream,0xe9c8bb,STAINED,1);
    torus(0,10.638,.089,.58,.061,brass,9,GILT);
    for(let j=0;j<7;j++){
     let a=j*TAU/7,b=(j+3)*TAU/7;
     rod([cos(a)*.522,10.638+.522*sin(a),.101],[cos(b)*.522,10.638+.522*sin(b),.101],.042,brass,5,.032,GILT)
    }
   }
   if(k<0&&i&&i%2===0){
    let c=[0xd67858,0xffcf87,0x94d7c4,0x72a5ff,0xb8a3ff,0xff946e,0xffc37c][i/2-1];
    rod([0,6.214,.63],[0,9.2,.63],.02,brass,5);
    lathe(0,5.23,.63,[[0,.009],[.48,.31],[.776,.24],[1.071,.046]],7,c,FIRE);
    if(i%4===0)light(0,5.216,1.61,10.72,i===8?[1.97,1.693,1.131]:i===4?[.35,1.23,2.17]:[2.3,.427,.169],false)
   }
   if(k>0&&i!==0)lancet(0,1.778,.04,1.257,2.934,0xd69872,0x78675b,WINDOW)
  });
  if(i&&i%2===1){
   const j=({1:6,3:4,5:2,7:0,9:3,11:1,13:5})[i];
   if(j===undefined)return;
   at(0,.077,7.509,PI,()=>{
    at(0,0,0,0,()=>effigy(0,0,0,j),.758);
    wall(0,.01,1.042,1.778,1.04,.722,cream,FLAGS);
    box(0,1.024,1.051,1.977,.106,.771,0xedc99c,STONE);
    for(let k=-3;k<=3;k++)candle(.245*k,1.132,1.071,.168+roll(.033,.39),k===0)
   })
  }
 });
 dome(0,H-.062,0,R+.68,6.89,0x468283,SLATE,48,12);
 frustum(0,H+6.69,0,1.117,1.713,.116,12,brass,GILT);ball(0,H+8.518,0,.34,.34,.34,brass,9,5,GILT);
 around(0,H-.1,0,0,N,j=>{
  let pos=a=>[0,6.567*sin(a),R*cos(a)];
  for(let j=0;j<8;j++)rod(pos(j*PI/16),pos((j+1)*PI/16),.158,cream,7,.141,FLAGS)
 });
 hangingLights(0,0,17.921,2.135);
 for(let s of [-1,1]){
  box(1.079*s,.093,1.66,.122,.009,14.033,brass,GILT);
  for(let j=0;j<4;j++){
   let z=3.981-j*1.653;
   wall(s*2.922,.103,z,2.763,.451,.616,0x845539,OAK);
   box(s*2.922,.436,z+.245,2.857,.663,.123,0x874e28,OAK);
   box(s*2.922,.543,z-.053,2.786,.027,.468,0x752427,BROCADE);
   for(let u of [-1,1])lathe(s*2.922+1.314*u,.136,z+.235,[[0,.114],[.883,.084],[1.13,.133],[1.321,.046,brass,GILT]],6,0x6b391d,OAK)
  }
 }
 box(0,.081,1.623,2.012,.017,14.017,0x732531,BROCADE);
 drum(0,.081,-4.966,2.35,.156,14,0xf4d4ac,FLAGS);
 wall(0,.202,-5.228,2.803,.926,.824,0xece8d8,FLAGS);
 box(0,1.104,-5.228,3.122,.182,.973,cream,FLAGS);
 for(let s of [-1,1]){
  candle(1.212*s,1.286,-5.22,.515,true);
  for(let j=0;j<4;j++)candle(s*(.852+.081*j),1.289,-5.351+j*.103,.223+.067*j)
 }
 parchment(0,1.296,-5.204,1.292,.571);
 exhibit(0,1.391,-4.836,'The marriage register','Two new entries share a single line. Pate the basin mender. Willa of the Seven Bells. Under the heading for a witness, a thumb-sized space remains.','vows');
 light(0,6.983,-1.07,16,[2.27,1.92,1.53],false);
 northServant(4.944,.071,2.746,-2.39,'Septa','Alysanne Grey','Lift a crystal in the morning and you can paint the floor with light. We had a cat who would chase those little rainbows for hours.');
 northServant(-4.93,.076,.214,1.25,'Septon','Gerold','The wedding party’s outside. The bride is a woman of some importance. Every morning she wakes the whole street.')
}
function mantleDress(u,v,color,i){
 at(u,.099,v,0,()=>{
  drum(0,.01,0,.543,.127,12,0x7a4631,OAK);
  drum(0,.13,0,.073,1.87,8,brass,GILT);
  ball(0,2.081,0,.133,.126,.133,brass,8,4,GILT);
  lathe(0,.308,0,[[0,.68],[.077,.675,brass,GILT],[.628,.393],[1.056,.266],[1.321,.382],[1.444,.429],[1.496,.136,brass,GILT]],12,color,BROCADE,0,.802);
  for(let s of [-1,1]){
   rod([.356*s,1.69,0],[.497*s,1.137,.06],.156,color,7,.18,BROCADE);
   rod([.497*s,1.137,.06],[.497*s,1.024,.06],.179,brass,7,.176,GILT)
  }
  for(let j=0;j<6;j++)ball(0,1.57-.104*j,.292,.029,.031,.021,brass,6,4,GILT);
  roundSolid(0,0,0,.58,1.76);
  if(i===1)exhibit(0,1.593,.257,'A cloak of four colours','Willa has tried the cloak on so many times that its hem is coming loose. A pencilled sketch shows four different borders for the cloth.','hem')
 })
}
function maidenRooms(){
 const w=34.482,d=13.157,h=7.206;
 wall(0,0,-6.281,w,h,.52,roseStone,RED);
 gateway(0,0,6.253,w,h,.569,4.201,6.201,roseStone,RED,cream,16,1.32);
 for(let s of [-1,1]){
  wall(s*16.911,0,0,.611,h,d,roseStone,RED);
  quad([-18.023,h+.184,s*7.17],[18.02,h+.184,s*7.17],[18.02,h+4.622,0],[-18.023,h+4.622,0],0x465260,SLATE,13.04,4.49);
  tri([s*17.21,h+.12,-6.968],[s*17.21,h+.12,6.968],[s*17.21,h+4.481,0],redLight,RED);
  box(0,h+.022,s*6.96,35.908,.262,.389,0x635143,SLATE);
  for(let j=0;j<5;j++){
   let x=s*(3.788+j*2.794);
   lancet(x,2.251,6.614,1.62,3.631,0xedb591,0x797151,WINDOW);
   at(x,0,5.911,PI,()=>lancet(0,2.38,0,1.43,3.634,0xd7b896,0xecbe7a,STAINED,1));
   at(x,0,-6.57,PI,()=>lancet(0,2.331,0,1.541,3.611,0xffc786,0x594130,WINDOW));
   box(x,1.851,6.81,1.892,.273,.822,0xaf704e,RED);
   for(let k=-1;k<=1;k++)shrub(x+k*.5,2.158,6.936,.413,0x709637,true);
   box(x,h-.34,0,.204,.421,12.546,0x794623,OAK)
  }
  // Tall carved doors, left open.
  at(s*2.131,0,6.45,s*.947,()=>{
   box(0,0,1.013,.212,5.72,2.09,0x723a20,OAK);
   solid(0,0,1.013,.262,5.72,2.09);
   for(let j=0;j<3;j++){
    let v=j*1.662+.53;
    box(.017*s,v,1.017,.227,1.273,1.778,0xb5773f,OAK);
    at(-s*.117,v+.623,1.031,-s*PI/2,()=>{
     torus(0,0,0,.509,.051,0x76481b,12,GILT);
     for(let i=0;i<7;i++){
      let a=i*TAU/7,b=(i+3)*TAU/7;
      rod([.48*cos(a),.48*sin(a),.029],[.48*cos(b),.48*sin(b),.029],.039,brass,6,.036,GILT)
     }
    })
   }
   for(let a of [.284,5.01])box(0,a,.947,.274,.152,1.89,bronze,GILT)
  });
  // A library to the left and three chambers with painted screens to the right.
  at(s*5.717,0,0,PI/2,()=>gateway(0,0,0,12.36,h,.523,3.11,4.489,redLight,RED,cream));
  pennon(s*1.91,h-.326,-5.311,1.437,2.973,0x395d67);
  pillar(s*4.14,.04,-4.821,.244,7.23,cream);roundSolid(s*4.14,0,-4.821,.277,5.242);
  lamp(3.773*s,1.31,4.123,1.54);box(3.773*s,0,4.123,.53,1.31,.547,0x977241,OAK)
 }
 box(0,h,0,35.37,.241,d+.529,0x88522d,OAK);
 box(0,h+4.346,0,36.266,.572,.491,0x524840,SLATE);
 for(let i=-1;i<=1;i++){
  hangingLights(11*i,0,h-.19,1.246);
  light(11*i,4.071,.02,10.42,[2.192,1.437,.876]);
  rug(11*i,.027,.55,9.3,5.96,true);
  mantleDress(i*2.87,-2.279,[0x205c54,0x924545,0x344670][i+1],i+1)
 }
 for(let j=0;j<3;j++){
  let x=7.962+j*3.326;
  bed(x,.062,-3.458,1.98,true);
  if(j!==2){wall(x+1.693,0,-3.99,.162,3.213,4.091,0x7c4526,OAK);pennon(x+1.101,3.138,-1.771,1.094,2.713,j===1?0x913840:0x206772)}
  bookcase(-x,0,-5.804,3.164,4.616);
  lamp(x,.964,-5.264,1.014);box(x,.572,-5.264,.657,.418,.469,0x9f714a,OAK);
  wheelWindow(x,4.052,-5.941,1.118)
 }
 at(-16.512,0,0,PI/2,()=>{bookcase(-2.791,0,0,4.783,4.389);bookcase(2.867,0,0,4.739,4.388)});
 table(-10.932,.04,1.788,5.51,1.941,.918,true);
 for(let i=-1;i<=1;i++){
  let x=-10.932+i*1.594;
  parchment(x,1.011,1.743);chair(x,.049,3.367,PI,true);
  candle(x+.616,.977,1.58,.441,true)
 }
 exhibit(-10.932,1.13,1.03,'Three catalogue slips','One reader has asked for every book on the leaves of the Kingswood. The next has requested a book on escaping from a locked room. The last slip is a pressed yellow leaf.');
 table(11,.046,3.91,5.84,1.09,.88);feast(11,.939,3.952,5.798,1.068,true);
 oldChest(14.937,1.512,.26);pot(6.751,.057,4.654,1.343);pot(14.91,.077,4.696,1.583);
 northServant(-8.213,.073,-1.214,1.193,'Scribe','Sella','One of the books here tells you how to make ink from the oak in the godswood. Two of the others tell you why you must never do so.');
 northServant(3.661,.066,1.085,-1.915,'Handmaid','Tyana','We made that cloak from an old hanging in the long gallery. The bride would rather wear her father’s old coat.');
 northServant(12.936,.072,2.081,-2.08,'Steward','Pate the Elder','I came to make sure my son could tie his laces. He’s been mending the pans in this castle for twenty years and he still can’t tie a decent knot.')
}
