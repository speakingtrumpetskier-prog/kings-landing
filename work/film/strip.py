from PIL import Image
from pathlib import Path
import struct,numpy as np,json,sys
for name in sys.argv[1:]:
 p=Path(name)
 im=np.asarray(Image.open(p).convert("RGB"))
 lead=im[0,:13,:].tobytes()
 print(p.name,im.shape,lead[:8])
 assert lead[:8]==b'KLFLY001','No header'
 w,h,n,z,digest=struct.unpack('<5I',lead[8:28])
 print('size',w,h,n,z)
 raw=im[:h,:w,:].tobytes()
 assert len(raw)>=n+28
 content=raw[28:28+n]
 value=2166136261
 for i in content:value=((value^i)*16777619)&0xffffffff
 assert value==digest,(value,digest)
 obj=json.loads(content[:z])
 assert sum(int(t[3]) for t in obj['packets'])==n-z
 print('verified',len(obj['packets']),len(obj.get('desc',[])),obj['packets'][:3],obj['packets'][-1])
 p.with_suffix('.json').write_bytes(content[:z])
 p.with_suffix('.bin').write_bytes(content[z:])
