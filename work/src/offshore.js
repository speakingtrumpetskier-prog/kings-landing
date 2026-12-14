// The ocean is the final opaque surface. A single, adaptive radial mesh follows the
// camera, preserving horizontal wave phase. No copy is needed away from the grey backs.
let seaPatch=null,belowFrame=null,belowW=0,belowH=0,litWhales=0;
function bayLattice(){
 tile(-1326,-1326,4);
 const bands=125,N=192;
 seaPatch=mesh;seaPatch.bay=true;
 patchGrid(N,bands,(u,t,i,j)=>{
  const r=j===0?.006:j<45?j*.394:j<93?17.73+(j-45)*1.739:101.202*pow(1.0917,j-93);
  return [[r*sin(TAU*u),.01,r*cos(TAU*u)],WHITE,SEA,u,t,.991]
 },true);
}
function refractingBay(p){
 if(!seaPatch?.vao||underground(...p))return;
 const wet=litWhales&&p[0]>138&&p[2]<331&&p[2]>-227;
 if(wet){
  if(!belowFrame||W!==belowW||H!==belowH){
   if(belowFrame)gl.deleteTexture(belowFrame);
   belowFrame=texture2D(gl.RGBA8,W,H,false);belowW=W;belowH=H;
  }
  bind(12,belowFrame);
  gl.copyTexSubImage2D(gl.TEXTURE_2D,0,0,0,0,0,W,H)
 }
 art.i('wetGlass',wet?1:0);
 seaPatch.draw()
}
