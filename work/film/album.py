"""Export and round-trip the stereo Web Audio captures. Requires NumPy and FFmpeg."""
import numpy as np
import sys,subprocess,json
from pathlib import Path
ff=sys.argv[1]
titles=dict(town="Barrows at the Quay",tavern="Tansy in Seven",palace="The Last Door",root="Below the Dais",garden="Five in the Garden",blue="The Crossing",call="When the River Goes White",gate="The Bronze Gate")
def run(args,pcm=None):
    return subprocess.run([ff,'-v','error','-nostdin']+args,check=True,input=pcm,stdout=subprocess.PIPE).stdout
rate=44100
dest=Path('outputs/By Ear')
dest.mkdir(parents=True,exist_ok=True)
reels={}
for take in range(4):
    path=Path('render')/('band'+str(take))
    x=np.fromfile(path.with_suffix('.bin'),dtype='<i2').reshape(-1,2).astype(np.float32)/32768
    header=json.loads(path.with_suffix('.json').read_bytes())
    for key,start,length in header['takes']:
        reels[key]=x[start*rate:(start+length)*rate]
    assert (start+length)*rate==len(x)
lines=[]
for i,(key,title) in enumerate(titles.items(),1):
    x=reels[key]
    assert np.isfinite(x).all() and np.max(abs(x))<.999 and np.std(x)>.0005
    ends=np.flatnonzero(np.max(abs(x),axis=1)>.000068)
    x=x[max(0,ends[0]-round(.22*rate)):ends[-1]+round(.68*rate)]
    x[:2205]*=np.sin(np.linspace(0,np.pi/2,2205))[:,None]
    x[-35280:]*=np.cos(np.linspace(0,np.pi/2,35280))[:,None]
    factor=min(.807/abs(x).max(),.089/np.std(x))
    pcm=np.rint(32767*x*factor).astype('<i2').tobytes()
    name=('%02d '%i)+title+'.flac'
    path=dest/name
    cmd=['-f','s16le','-ar',str(rate),'-ac','2','-i','pipe:0','-c:a','flac','-compression_level','7']
    for label,value in dict(track=str(i)+'/8',title=title,album="King's Landing | By Ear",genre='Game Soundtrack',artist="King's Landing",date="2026").items():
        cmd+=['-metadata',label+'='+value]
    run(cmd+['-n',str(path)],pcm)
    assert run(['-i',str(path),'-f','s16le','pipe:1'])==pcm
    print(name,round(len(x)/rate,2),'seconds, peak dB',round(20*np.log10(abs(x).max()*factor),2),'stereo',round(np.corrcoef(x.T)[0,1],2),flush=True)
    lines.append('#EXTINF:'+str(round(len(x)/rate))+','+title+'\n'+name)
(dest/'By Ear.m3u8').write_text('#EXTM3U\n'+'\n'.join(lines)+'\n',encoding='utf8')
