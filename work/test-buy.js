let st=morningTrade[+id];let q=st.pending.q,p=st.seller;
st.pending.age=st.pending.duration*Number(xtra)/8;
merchantsWalk(.001);
let a=p.a-(+id===3?1:-1)*1.548;
let d=2.64;
const [x,y,z]=counterPoint(st,0,1.35,1);
Object.assign(cam,{x:x+d*sin(a),y:y+.435,z:z+d*cos(a),yaw:-a,pitch:-.206,fov:39});
Object.assign(player,{x:cam.x,y:cam.y-1.65,z:cam.z});
time=Number(xtra)+2;