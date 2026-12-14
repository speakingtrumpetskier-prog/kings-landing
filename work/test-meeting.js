let link=friendships.find(l=>l.a.id===+id);
if(!link)throw Error('no link for '+id);
if(i>0)for(let g of friendships)if(g.active)partCompany(g);
if(link.active)partCompany(link);
let {a,b}=link;
mode='walk';
makeIntroduction(a);let n=0;
while(!link.active&&rendezvous&&n++<1170){
 Object.assign(player,{x:a.x+.715,y:a.y,z:a.z+1.98});
 Object.assign(cam,{x:player.x,y:player.y+1.61,z:player.z});time+=.074;tickPeople(.074)
}
if(!link.active)throw Error('Failed to meet '+id+' in '+n);
let x=(a.x+b.x)*.5,z=(a.z+b.z)*.5,y=(a.y+b.y)*.5+1.224;
let axis=atan2(b.x-a.x,b.z-a.z)+Math.PI*(obstructed(x+cos(faceToward(a,b))*2,a.y,z-sin(faceToward(a,b))*2,.26)?-.5:.5);
let d=2.553;
Object.assign(cam,{x:x+d*sin(axis),y:y+.36,z:z+d*cos(axis),yaw:-axis,pitch:-.092,fov:36});
for(let j=0;j<42;j++){time+=.066;tickPeople(.066)}
if(!link.active||!a.exchange||!b.exchange)throw Error('Too short');
