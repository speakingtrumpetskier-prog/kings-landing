"""Assemble the captured H.264 elementary streams and an optional AAC performance."""
import json,struct,sys,argparse,itertools
from pathlib import Path
home=Path(__file__).resolve().parent.parent.parent/'render'
def pack(fmt,*args):return struct.pack('>'+fmt,*args)
def us(*a):return pack('H'*len(a),*a)
def ui(*a):return pack('I'*len(a),*a)
def box(t,*data):
 b=b''.join(data)
 return ui(len(b)+8)+t.encode('ascii')+b
def full(t,*data,flags=0):return box(t,ui(flags),*data)
def desc(k,x):
 assert len(x)<128
 return bytes([k,len(x)])+x
matrix=ui(65536,0,0,0,65536,0,0,0,1<<30)
dataref=full('dref',ui(1),full('url ',flags=1))
def read(name):
 h=json.loads((home/(name+'.json')).read_bytes());b=(home/(name+'.bin')).read_bytes()
 sizes=[q[-1] for q in h['packets']];ends=list(itertools.accumulate(sizes,initial=0))
 assert len(b)==ends[-1] and sizes
 frames=[memoryview(b)[i:j] for i,j in zip(ends,ends[1:])]
 return h,frames
def avc(h):
 w,hgt=h['width'],h['height']
 assert len(h['desc'])>6 and h['desc'][0]==1
 return box('avc1',us(0,0,0,1),bytes(16),us(w,hgt),ui(72<<16,72<<16,0),us(1),
   bytes(32),us(24,65535),box('avcC',bytes(h['desc'])),box('pasp',ui(1,1)),
   box('colr',b'nclx',us(1,1,1),bytes(1)))
def sound(h):
 ASC=bytes(h.get('desc') or [0x11,0x90])
 esds=full('esds',desc(3,us(2)+bytes(1)+desc(4,bytes([0x40,0x15,0,48,0])+ui(256000,h['rate'])+desc(5,ASC))+desc(6,bytes([2]))))
 return box('mp4a',us(0,0,0,1),bytes(8),us(2,16,0,0),ui(48000<<16),esds)
def track(n,entry,samples,off,groups,keys,W,H,total,preroll):
 video=n==1
 dt=2000 if video else 1024
 duration=dt*len(samples)
 tkhd=full('tkhd',ui(0,0,n,0,total),bytes(8),us(0,0,0 if video else 0x0100,0),matrix,ui(W<<16,H<<16),flags=7)
 edts=box('edts',full('elst',ui(1,total,preroll),us(1,0)))
 mdhd=full('mdhd',ui(0,0,48000,duration),us(0x55c4,0))
 hdlr=full('hdlr',ui(0),b'vide' if video else b'soun',bytes(12),b'City of Three Hills\0' if video else b'Strings and flute\0')
 media=full('vmhd',bytes(8),flags=1) if video else full('smhd',bytes(4))
 stsd=full('stsd',ui(1),entry)
 stts=full('stts',ui(1,len(samples),dt))
 stss=full('stss',ui(len(keys),*keys)) if keys else b''
 descs=[(i+1,m,1) for i,m in enumerate(groups) if not i or groups[i-1]!=m]
 stsc=full('stsc',ui(len(descs)),*(ui(*a) for a in descs))
 stsz=full('stsz',ui(0,len(samples),*(len(x) for x in samples)))
 stco=full('stco',ui(len(off),*off))
 table=box('stbl',stsd,stts,stss,stsc,stsz,stco)
 minf=box('minf',media,box('dinf',dataref),table)
 return box('trak',tkhd,edts,box('mdia',mdhd,hdlr,minf))
def make(target,order,score=None):
 frames=[];keys=[];h=None;timeline=[]
 for item in order:
  name,*bounds=item.split(':')
  b,chunk=read(name)
  if h is None:h=b
  assert h['desc']==b['desc'] and len(chunk)==b['frames'] and b['fps']==24,item
  length=int(bounds[0]) if bounds else len(chunk)
  assert 0<length<=len(chunk)
  assert b['packets'][0][2]=='key' and b['width']==1920 and b['height']==1080
  for i,packet in enumerate(b['packets'][:length]):
   assert abs(packet[0]-i*1e6/24)<1.5
   if packet[2]=='key':keys.append(len(frames)+1+i)
  print('%s   %.3f -> %.3f'%(name,len(frames)/24,(len(frames)+length)/24))
  timeline.append((name,len(frames),length))
  frames+=chunk[:length]
 total=len(frames)*2000
 ftyp=box('ftyp',b'isom',ui(512),b'isomiso2avc1mp41')
 mvhd=full('mvhd',ui(0,0,48000,total,65536),us(0x0100),bytes(10),matrix,bytes(24),ui(3))
 entries=[(avc(h),frames,keys,1920,1080,2000,12,0)]
 if score:
  a,b=read(score)
  lead=int(a.get('lead',0))
  b=b[:(total+lead+1023)//1024]
  assert len(b)*1024>=total+lead
  entries.append((sound(a),b,[],0,0,1024,24,lead))
 pending=sorted((i*e[5],n,i) for n,e in enumerate(entries) for i in range(0,len(e[1]),e[6]))
 data=[];offsets=[[] for _ in entries];groups=[[] for _ in entries]
 counter=0
 for t,n,i in pending:
  e=entries[n];part=e[1][i:i+e[6]]
  offsets[n].append(counter);groups[n].append(len(part))
  counter+=sum(map(len,part));data+=part
 def movie(start):
  return box('moov',mvhd,*(track(i+1,e[0],e[1],[x+start for x in offsets[i]],groups[i],e[2],e[3],e[4],total,e[7]) for i,e in enumerate(entries)))
 dummy=movie(0);moov=movie(len(ftyp)+len(dummy)+8)
 assert len(dummy)==len(moov)
 with open(target,'wb') as f:
  f.write(ftyp+moov+ui(counter+8)+b'mdat')
  for d in data:f.write(d)
 print('frames',len(frames),'keys',len(keys),'seconds',len(frames)/24,'size',Path(target).stat().st_size)
 Path(home/(Path(target).stem+'-cuts.json')).write_text(json.dumps(timeline))
if __name__=='__main__':
 p=argparse.ArgumentParser()
 p.add_argument('target');p.add_argument('order',nargs='+');p.add_argument('--score')
 args=p.parse_args();make(args.target,args.order,args.score)
