"""Optional re-mastering from the public, CC0/PD field recordings. Source locations in SOURCES.json.
The mastered atlases are bundled. The regular single-file game build needs only Node.
Usage: python work/bank.py path/to/ffmpeg originals/ [index.json]
"""
import sys,json,subprocess as sp,numpy as np,hashlib,pathlib
from pathlib import Path
ff=sys.argv[1]
original=Path(sys.argv[2])
out=Path('work/samples')
out.mkdir(exist_ok=True)
info=json.loads(Path(sys.argv[3] if len(sys.argv)>3 else out/'SOURCES.json').read_text(encoding='utf8'))
bank={}; sr=32000
world={'streets':{'crowd':27,'cafe':22,'town':16,'kitchen':17,'fire':22,'forest':30,'birds':24,'birds_dawn':21,'crickets':22,'cicadas':15},
 'water':{'waves_calm':29,'waves':27,'stream_brook':20,'water':8.5,'rain':22,'rainlight':22,'rainpan':21,'cave':28,'wind':29,'drip0':12}}
cut={'whale0':4.7,'whale2':8.5,'storm_far':19,'gull4':4.6,'gull0':9.8,'gull2':6.7,'blow':3.9}
skip={'plate0','gull3','whale1'}
samples={}; db=lambda a: 20*np.log10(1.e-8+a)
def run(cmd,raw=None):return sp.run([ff,'-v','error','-y']+cmd,input=raw,capture_output=True,check=True).stdout
for name,meta in sorted(info.items()):
 if name in skip: continue
 f=original/meta['file']
 group=next((k for k,w in world.items() if name in w),None)
 long=group is not None
 group=group or ('players' if name.startswith('viol') or meta['file'].endswith('.webm') else 'foley')
 meta['sha256']=hashlib.sha256(f.read_bytes()).hexdigest()
 length=world[group][name] if long else 6.4 if name.startswith('viol') else cut.get(name,55)
 raw=run(['-i',str(f),'-t',str(length),'-ac','1','-ar',str(sr),'-af','highpass=f=31','-f','f32le','-'])
 x=np.frombuffer(raw,'<f4').astype(float)
 if long:
  n=min(round(len(x)*.11),int(sr*1.63))
  u=np.linspace(0,np.pi*.5,n)
  x[-n:]=x[-n:]*np.cos(u)+x[:n]*np.sin(u)
  x=x[n:]
 else:
  start=max(0,int(np.argmax(abs(x)>.032*max(abs(x)))-sr*.006))
  if name.startswith('viol'): start=int(start*.56)
  if name in ('storm_far','whale2'): start=0
  x=x[start:]
  a=min(len(x)//3,int(sr*(.38 if length<40 else .017)))
  x[-a:]*=np.linspace(1,0,a)**1.35
  x[:32]*=np.linspace(0,1,32)
 if name.startswith('viol'):
  expected=int(name[4:]); hz=440*2**((expected-69)/12)
  z=x[sr:sr*5]; p=abs(np.fft.rfft(z*np.hanning(len(z)),sr*8))
  lo=int(hz*7.65); hi=int(hz*8.35); idx=lo+p[lo:hi].argmax()
  meta['midi']=expected;meta['tune']=round(1200*np.log2(idx/8/hz))
  print(name,hz,idx/8,meta['tune'])
 rms=np.sqrt(np.mean(x*x))
 target=.108 if long else .143 if group=='players' else .127
 crest=np.max(abs(x))
 amp=min(target/rms,1.28/crest if long else 1.03/crest)
 x=.979*np.tanh(x*amp/.979)
 samples.setdefault(group,[]).append((name,x))
for group,arr in samples.items():
 rate='96k' if group in ('foley','players') else '64k'
 blank=np.zeros(int(.167*sr)); chunks=[blank];i=len(blank)
 for name,x in arr:
  # offsets refer to the decoded, gapless track. Decode one bank per operation.
  item=dict(bank=group,offset=i/sr,seconds=len(x)/sr,rms=round(float(np.sqrt(np.mean(x*x))),5))
  if info[name].get('midi'):item['key']=info[name]['midi']+info[name]['tune']*.01
  bank[name]=item
  chunks.extend([x,blank]);i+=len(x)+len(blank)
 raw=np.concatenate(chunks).astype('<f4')
 dest=str(out/(group+'.mp3'))
 run(['-ar',str(sr),'-ac','1','-f','f32le','-i','-','-map_metadata','-1','-codec:a','libmp3lame','-b:a',rate,dest],raw.tobytes())
 ref=np.frombuffer(run(['-i',dest,'-f','f32le','-']),'<f4')
 print(group, 'padding', len(ref)-len(raw))
 assert abs(len(ref)-len(raw))<1152
 print(group,len(arr),round(len(raw)/sr,1),len(ref),np.max(abs(ref)),round(len(ref)/sr*48000*4/1e6,1),'MB at 48k')
(out/'index.json').write_text(json.dumps(bank,indent=1))
(out/'SOURCES.json').write_text(json.dumps({k:v for k,v in info.items() if k in bank},ensure_ascii=False,indent=1),encoding='utf8')
print(len(bank),'sounds')
