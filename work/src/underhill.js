// Below Aegon's High Hill. This level shares X and Z with the castle overhead.
let layingVaults=false;
const vaultDepth=29.2,vaultDoors=[],cryptPortals=[],vaultRooms=[
 [152,56,8,'The Salt Library','Find the old survey at the north desk. A stair to the council chamber is sunk into the west wall.'],
 [182,56,9,'The Dragon Mosaic','Work the three rings on the mosaic. The stair by the north wall returns to the Hand’s library.'],
 [214,56,8,'The Green Baths','A clay inscription faces the baths. Follow the east passage to an old raven loft.'],
 [244,56,7,'The Feather Vault','The last cages stand empty. A carved arch leads south to the postern passage.'],
 [152,91,8,'The Blind Well','Look over the rail into an old well. Listen for the sound of the cistern to the east.'],
 [182,91,11,'The Great Cistern','Four stone bridges meet beneath the castle. North leads to the dragon mosaic.'],
 [214,91,8,'The Whispering Room','A bundle of copper pipes reaches up to the Great Hall.'],
 [244,91,8,'The Tide Door','A stair by the eastern wall leads to the ledge above the bay. The bones lie to the south.'],
 [152,126,8,'The Vintner’s Vault','Tall casks sleep below the Holdfast.'],
 [182,126,8,'The Prisoners’ Stair','A chain by the south door marks the way back up to the Black Cells.'],
 [214,126,8,'The Old Mint','The last coiner left his mark on a block of stone.'],
 [244,126,10,'The Hall of Bones','The skulls stand in order of age beneath the eastern rampart. Look for blue tiles by the eastern wall.']
].map(([x,z,r,name,desc],i)=>({x,z,r,name,desc,i}));
const vaultWays=[[0,1],[1,2],[2,3],[0,4],[1,5],[3,7],[4,5],[5,6],[6,7],[4,8],[5,9],[6,10],[7,11],[8,9],[9,10],[10,11]];
const oldBlock=0xa18b77,deepStone=0x998578,clayBlock=0xad6b51;
function underground(x,y,z){return inLair(x,y,z)||x>139&&x<257&&z>42&&z<140&&y<39.7&&y>23.1}
function vaultName(x,z){
 let r=vaultRooms.find(r=>abs(x-r.x)<r.r+.5&&abs(z-r.z)<r.r+.5);
 return r?.name||'The Secret Passages'
}
function cellarArch(y,z,w,h,d,c){
 arch(0,y,z,w,h,.24,d,c,STONE,13);
 for(let s of [-1,1]){
  box(s*(w*.5+.085),y,z,.285,h-w*.5,.17+d,c,STONE);
  box(s*(w*.5+.085),y+h-w*.5-.12,z,.49,.248,d+.33,cream,STONE)
 }
}
function vaultBarrel(w,len,height,m,col,n=12){
 let b=height-w*.5;
 for(let j=0;j<n;j++){
  let a=j*PI/n,t=(j+1)*PI/n,R=w/2;
  let at=(a,z)=>[cos(a)*R,b+R*sin(a),z];
  quad(at(a,-len/2),at(t,-len/2),at(t,len/2),at(a,len/2),j%2?col:tint(col,.95),m,PI*R/n/3.89,len/3.89,.97,.79,j*PI*R/n/3.89)
 }
}
function passage(a,b,k){
 const alongX=a.x!==b.x;
 const len=alongX?b.x-a.x-a.r-b.r:b.z-a.z-a.r-b.r;
 const X=alongX?a.x+a.r+len/2:a.x,Z=alongX?a.z:a.z+a.r+len/2;
 const timber=[2,5,12,13].includes(k),stone=k%4===1?clayBlock:deepStone;
 tile(X,Z);
 at(X,vaultDepth,Z,alongX?PI/2:0,()=>{
  floorslab(0,0,0,4.53,len+1.37,0xb19b86,timber?EARTH:FLAGS,.17,true);
  eachSide(s=>wall(s*2.371,0,0,.34,4.74,len+.1,stone,timber?ROCK:STONE));
  if(timber){
   box(0,4.11,0,4.92,.37,len+.57,0x886645,OAK);
   for(let i=0;i<len/1.42;i++)box(0,3.95,i*1.42-len*.5,4.76,.27,.29,0x714735,OAK)
  }else vaultBarrel(4.47,len+.11,4.66,STONE,stone);
  let n=ceil(len/4.5);
  for(let i=0;i<n;i++){
   let z=(i+.5)*len/n-len/2;
   if(!timber)cellarArch(.01,z,3.82,4.43,.32,0xd4b498);
   else for(let s of [-1,1]){
    box(s*2.02,0,z,.32,4.23,.38,0x906348,OAK);
    beam([s*2.02,2.46,z],[s*.79,3.97,z],.23,0x8f6447,OAK)
   }
   let s=(i+k)%2?-1:1;
   if(i%3===1)at(s*1.875,0,z,-s*PI/2,()=>{box(0,1.46,.067,.49,.16,.51,iron);lamp(0,1.64,.175,1.24,true)});
   for(let j=0;j<4;j++)ball(s*roll(1.52,2.16),.034,z+roll(-.97,.97),roll(.041,.22),roll(.033,.21),.171,pick([deepStone,oldBlock,0x665944]),5,3,STONE,.12)
  }
  for(let s of [-1,1])box(s*1.64,.004,0,.24,.019,len*.93,0x826e5d,STONE)
 })
}
function vaultShell(room){
 let {x,z,r,i}=room,m=i%4===0?RED:STONE,c=m===RED?0xbf8772:0xbba58e,H=i===5||i===11?9.15:7.64;
 tile(x,z);
 at(x,vaultDepth,z,0,()=>{
  const pool=i===5?true:i===4;
  if(!pool)floorslab(0,0,0,r*2+.52,r*2+.52,0xd4bfa8,FLAGS,.19,true);
  box(0,H,0,r*2+.7,.46,r*2+.7,oldBlock,STONE);
  for(let j=0;j<4;j++)at(0,0,0,PI*.5*j,()=>{
   const next=[i+4,i+1,i-4,i-1][j];
   const exit=vaultWays.some(([a,b])=>a===i&&b===next||b===i&&a===next);
   if(exit)gateway(0,-.04,r,2*r+.54,H+.1,.68,4.19,4.26,c,m,oldBlock,11,1.15);
   else wall(0,-.07,r,r*2+.61,H+.08,.68,c,m);
   // Ribs spring from the corner columns to a boss in the centre of the vault.
   const pieces=10;
   for(let q=0;q<pieces;q++){
    const A=q/pieces,B=(q+1)/pieces;
    const v=(k,f)=>[r*f*(1-k),H-3.78*pow(1-k,2.69)-.018,r*(1-k)];
    quad(v(A,-1),v(A,1),v(B,1),v(B,-1),tint(c,.77+.093*sin(q)),m,r*(2-A-B)*.28,r*.031,.7,.91,0,.32*q);
    beam(v(A,1),v(B,1),.367,0xc5ab90,STONE)
   }
   box(0,4.012,r-.34,r*2,.29,.36,0xcead8e,STONE);
   for(let s of [-1,1]){
    let w=r*.63;
    at(w*s,0,r-.53,PI,()=>{
     pillar(0,0,0,.37,4.18,c,STONE,11,false);
     roundSolid(0,0,0,.397,4.1);
     if(s===1&&j%2===(i%2))brazierWall(0,1.87,.297,.95)
    });
    box((r*.5+1)*s,0,r-.37,r-2.05,.29,.5,0xb9a489,STONE)
   }
   if(i!==5){
    for(let q=0;q<6;q++)ball(roll(r-2.4,r-.61),.03,roll(r-2.13,r-.54),.085,.09,roll(.041,.177),oldBlock,6,4,STONE)
   }
  });
  drum(0,H-.31,0,.82,.35,12,0xd8bc96,FLAGS);
  if([4,5,11].includes(i))return;
  let reach=r-2.21;
  for(let k of [-1,1])for(let s of [-1,1]){
   pillar(k*reach,0,s*reach,.436,H-.44,c,STONE,10,i===1);
   roundSolid(k*reach,0,s*reach,.47,H-.39)
  }
 })
}
function underDoor(i,dir,X,Y,Z,yaw,lift,lower){
 let r=vaultRooms[i],p=[r.x+sin(dir)*(r.r-2.13),vaultDepth,r.z+cos(dir)*(r.r-2.13)];
 tile(r.x,r.z);
 at(r.x,vaultDepth,r.z,dir,()=>{
  at(0,0,r.r-.586,PI,()=>{
   archFill(0,.051,.018,2.18,3.27,0x77422e,OAK);
   arch(0,0,.077,2.14,3.21,.33,.45,0xd9b99a,STONE,10,1.12);
   for(let j of [.38,1.84,2.19])box(0,j,.064,2.03,.115,.09,iron);
   torus(.46,1.24,.179,.19,.041,brass,11,GILT);
   lamp(-1.71,1.36,.27,1.19,true);lamp(1.71,1.36,.27,1.19,true)
  })
 });
 way(p[0],vaultDepth+1.34,p[2],lift,X,Y,Z,yaw,'The stone door closes behind you.');
 const up=links.at(-1);up.below=true;
 way(X,Y+1.12,Z,lower,...p,-dir/DEG,'A stair winds into the rock. Press M for a plan of the passages.');
 const down=links.at(-1);down.below=true;
 cryptPortals.push({room:i,up,down});r.exit=up;
}
function buildUnderhill(){
 fixed(827116,()=>{
  layingVaults=true;
  vaultRooms.forEach(vaultShell);
  vaultWays.forEach(([a,b],i)=>passage(vaultRooms[a],vaultRooms[b],i));
  for(let v of vaultRooms){
   tile(v.x,v.z);
   at(v.x,vaultDepth,v.z,0,()=>vaultProps(v))
  }
  underDoor(1,PI,177.83,52.21,48.11,171,'Return to the Hand’s library','Move the false books');
  underDoor(0,-PI*.5,133.33,44.19,53.59,130,'Climb to the Small Council Chamber','Open the clerk’s trapdoor');
  underDoor(9,0,194.8,44.12,123.33,-88,'Climb to the Black Cells','Descend the prisoners’ stair');
  underDoor(7,PI*.5,267.29,land(267.29,85.13)+.042,85.13,88,'Take the cliff stair to the postern','Enter the tide door');
  layingVaults=false;
  for(let [X,Y,Z] of [[177.83,52.21,48.11],[133.33,44.19,53.59],[194.8,44.12,123.33]]){
   tile(X,Z);box(X,Y+.024,Z,1.44,.041,1.43,0x875a42,OAK);
   for(let j of [-1,1])box(X,Y+.081,Z+j*.465,1.44,.042,.109,bronze);
   torus(X+.33,Y+.183,Z+.17,.134,.021,brass,10,GILT);
   lamp(X-.543,Y+.087,Z-.475,.839)
  }
 })
}
function vaultSites(){
 let spots=[[0,5.14,0],[0,5.91,0],[0,3.35,0],[0,4.31,0],[0,5.33,0],[0,8.17,0],[0,4.48,0],[0,4.22,0],[0,-1.79,180],[0,2.31,0],[0,4.24,0],[0,3.9,0]];
 for(let r of vaultRooms){
  let [a,b,c]=spots[r.i],s=site(r.name,r.x+a,r.z+b,c,r.desc,'vault',vaultDepth,r.i===1?-19:r.i===5?4:-4);
  s.below=true;s.room=r.i;r.site=s
 }
}
