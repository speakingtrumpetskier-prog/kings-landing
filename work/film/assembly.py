"""Assemble the six camera passes and the same 24 Hz scene on a Web Audio clock."""
from pathlib import Path
import sys,json,subprocess,math
import numpy as np
from sys import executable as py
def command(args,raw=None):
    return subprocess.run(args,input=raw,check=True,capture_output=True).stdout
def as_ms(t):
    return str(round(t*1000))
ff,base,aud,dest=sys.argv[1:]
titles=["Fishmonger’s Square","Under the awning","The Gilded Gull","The Great Hall","The reservoir","Blackwater Bay"]
times=[0,5.5,12,18,24,30.5,41.75]
cuts=[base+str(i) for i in range(6)]
frames=[json.loads(Path('render',i+'.json').read_bytes())['frames'] for i in cuts]
assert frames==[132,156,144,144,156,270]
subprocess.run([py,'work/film/splice.py','render/river-pictures.mp4']+cuts,check=True)
pcm=np.fromfile('render/'+aud+'.bin',dtype='<i2').reshape(-1,2).astype(np.float32)/32768
assert len(pcm)==int(times[-1]*44100)
x=np.hstack([np.sin(np.linspace(0,math.pi/2,11907)),np.ones(len(pcm)-11907-51614),np.cos(np.linspace(0,math.pi/2,51614))])
pcm*=x[:,None]
factor=min(.826/abs(pcm).max(),.095/(np.mean(pcm*pcm)**.5))
pcm*=factor
print('peak',abs(pcm).max(), 'gain dB',20*np.log10(factor), 'stereo',np.corrcoef(pcm.T)[0,1])
lines=[";FFMETADATA1","title=King's Landing | When the River Goes White","comment=Game capture at 24 fps with sound from the in-game mix."]
for a,b,title in zip(times,times[1:],titles):
    lines+=['[CHAPTER]','TIMEBASE=1/1000','START='+as_ms(a),'END='+as_ms(b),'title='+title]
Path('render/chapters.txt').write_text('\n'.join(lines), encoding='utf8')
jobs=[ff,'-nostdin','-loglevel','error','-hide_banner','-i','render/river-pictures.mp4','-f','f32le','-ar','44100','-ac','2','-i','pipe:0','-i','render/chapters.txt','-map','0:v:0','-map','1:a:0','-map_chapters','2','-map_metadata','2','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart','-n',dest]
run=subprocess.run(jobs,input=pcm.tobytes(),capture_output=True)
if run.returncode:print(run.stderr);sys.exit(1)
print(Path(dest).stat().st_size)
