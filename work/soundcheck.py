"""Validate stereo captures from work/hearing.js after unpacking with film/strip.py."""
from pathlib import Path
import json,sys
import numpy as np
p=Path("render")
def check(name):
    h=json.loads((p/(name+'.json')).read_bytes())
    snd=np.fromfile(p/(name+'.bin'),'<i2').reshape((-1,2)).astype(float)/32768
    assert len(snd)==44100*h['sec'] and 0<h['peak']<.961
    assert abs(abs(snd).max()-h['peak'])<.0001 and np.isfinite(h['rms'])
    assert len(h['mix']['banks'])==4 and not h['mix']['errors']
    print(name,h['sec'],'seconds',round(h['peak'],3),'peak',round(h['rms'],4),'RMS',h['mix']['events'],'events')
    t=h['trace']
    if h['segment']=='gate':
        route=t['court']
        assert route[-1][0]>=216 and route[2][2]=='gate' and route[-1][2]=='palace',route
        assert all(row[2]=='gate' for row in route[2:62]),route
        assert set(r[4] for r in route if r[2]=='gate')>=set(range(1,24))
    elif h['segment']=='shelter':
        assert t['cover']==[0]*4+[2]*4+[0]*4
    elif h['segment']=='stride':
        assert t['floors'][::6]==['flag','board','rug','board','flag','timber']
    elif h['segment']=='probe':
        assert t['wallDepth']<t['toExterior']-1 and abs(t['throughDoor']-t['toDoor'])<.01
        def power(start,end):
            x=snd[round(start*44100):round(end*44100)]
            return 10*np.log10(np.mean(x*x,axis=0)+1e-12)
        for i in (0,1):
            at=1+3*i
            front=power(at,at+.045)
            tail=power(at+.35,at+.9)
            print('  L/R dBFS',front.round(2),'tail',tail.round(2))
            assert front[1-i]-front[i]>14 and abs(tail[0]-tail[1])<5 and min(tail)>-64
        assert max(power(12,15))< -100 and min(power(10,10.5))> -80
    else:
        energies=np.sqrt(np.mean(snd.reshape(-1,44100,2)**2,axis=1))
        assert energies.min()>.00001
    return h['sec']
if __name__=='__main__':
    names=sys.argv[1:] or ['mix'+k for k in 'compare reply busy shelter voyage pipes show stride dance probe'.split()]
    print('PASS',sum(check(name) for name in names),'seconds in',len(names),'takes')
