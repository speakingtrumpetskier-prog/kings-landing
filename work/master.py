"""Render a headphone tour and, when available, the older version on the same route.
Usage from the source root: python work/master.py ffmpeg [output directory].
Each source is stereo from work/listen.ps1. No extra music or sound effects.
"""
from pathlib import Path
import numpy as np
import json,sys,subprocess
rate=44100
exe=sys.argv[1] if len(sys.argv)>1 else 'ffmpeg'
dest=Path(sys.argv[2] if len(sys.argv)>2 else 'outputs')
dest.mkdir(parents=True,exist_ok=True)
raw=[exe,'-hide_banner','-nostats','-f','f32le','-ar',str(rate),'-ac','2','-i','-']
def audio(name):
    p=Path('render')/(name+'.bin')
    b=np.fromfile(p,dtype='<i2').reshape(-1,2)/32768
    h=json.loads(p.with_suffix('.json').read_bytes())
    assert len(b)==rate*h['sec'] and h['peak']<.98
    return b
def frames(x):return x.astype('<f4').tobytes()
def measure(x):
    r=subprocess.run(raw+['-af','loudnorm=I=-19:TP=-1.5:LRA=14:print_format=json','-f','null','-'],input=frames(x),capture_output=True,check=True)
    log=r.stderr.decode('utf8','replace')
    data=json.loads(log[log.rfind('{'):log.rfind('}')+1])
    return float(data['input_i']),float(data['input_tp'])
def fades(x,begin=.081,end=.279):
    x=x.copy()
    a,b=round(begin*rate),round(end*rate)
    x[:a]*=np.sin(np.linspace(0,np.pi/2,a))[:,None]
    x[-b:]*=np.cos(np.linspace(0,np.pi/2,b))[:,None]
    return x
def encode(clip,name,title,sub):
    path=dest/('Kings-Landing-'+name+'.mp3')
    print('Writing',path,len(clip)/rate,'seconds, peak',abs(clip).max(),flush=True)
    assert abs(clip).max()<.928
    subprocess.run(raw+['-n','-c:a','libmp3lame','-b:a','256k','-ar','44100','-ac','2','-id3v2_version','3',
      '-metadata','artist=King’s Landing','-metadata','album=When the River Goes White',
      '-metadata','title='+title,'-metadata','comment='+sub,str(path)],input=frames(clip),capture_output=True,check=True)
def compare():
    a,b=[fades(audio(key)) for key in ('baseline','mixcompare')]
    assert a.shape==b.shape
    p=Path('render')
    assert json.loads((p/'baseline.json').read_bytes())['sitesLog']==json.loads((p/'mixcompare.json').read_bytes())['sitesLog']
    la,pa=measure(a)
    lb,pb=measure(b)
    target=min(-19,la-pa-1.8,lb-pb-1.8)
    print('Before, after, matched target',la,lb,target,flush=True)
    c=np.concatenate([a*10**((target-la)/20),np.zeros((rate,2)),b*10**((target-lb)/20)])
    encode(c,'Same-Walk-Before-and-After','Same walk, before and after','First 30 seconds, The Thread of Gold. At 0:31, When the River Goes White. Matched loudness. Square, pier, Great Hall, cistern.')
def tour():
    plan=[
      ('reply',0,4.12,'A whistle from the fish stalls'),
      ('compare',.29,7.7,'Fishmonger’s Square'),
      ('busy',11.37,18.2,'Street of Steel'),
      ('shelter',.12,11.89,'Rain on canvas'),
      ('busy',.72,9.88,'The Gilded Gull'),
      ('voyage',1.07,10.64,'Skiff'),
      ('voyage',17.4,27.33,'The mother and calf'),
      ('voyage',28.43,35.17,'The miniature sea'),
      ('pipes',.16,8.41,'The listening pipes'),
      ('compare',15.71,22.08,'Great Hall'),
      ('dance',.55,9.91,'The wrong bow'),
      ('busy',27.96,35.85,'The Godswood at dawn'),
      ('reply',12.34,26.94,'When the river goes white')]
    result=np.zeros((0,2))
    for name,a,b,title in plan:
        y=audio('mix'+name)[round(a*rate):round(b*rate)]
        level=20*np.log10(np.mean(y**2)**.5)
        y*=10**(max(-7,min(6,-26-level))/20)
        n=round(min(.82,(b-a)*.119)*rate) if len(result) else 0
        print('%6.2f  %s'%((len(result)-n)/rate,title),flush=True)
        if not n:result=y
        else:
            p=np.linspace(0,np.pi/2,n)[:,None]
            result[-n:]=result[-n:]*np.cos(p)+y[:n]*np.sin(p)
            result=np.concatenate((result,y[n:]))
    result=fades(result,.136,1.38)
    lv,pk=measure(result)
    print('Montage before gain',lv,pk,flush=True)
    result*=10**(min(-18.5-lv,-1.71-pk)/20)
    encode(result,'Soundwalk','The city by ear','Stereo tour captured from the offline game. Thirteen excerpts, crossfaded.')
if __name__=='__main__':
    if (Path('render')/'baseline.bin').exists():compare()
    tour()
