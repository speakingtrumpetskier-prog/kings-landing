"""Check and split the original game PNG streams. No re-encoding."""
from pathlib import Path
import io,json,sys
from PIL import Image
titles=['Opening the stalls','Thin air','Over the awning','The spice stall','The Gilded Gull','Tansy','The Great Hall','The last door','Water under the city','A late swimmer','Mother','Calf','The Godswood','The Summer Nursery','The Long Pier','The Dragon Steps','The Bronze Gate','The throne']
folder=Path('outputs/Plates')
folder.mkdir(parents=True,exist_ok=True)
path=Path('render',sys.argv[1])
track=json.loads(path.with_suffix('.json').read_bytes())
assert (track['W'],track['H'])==(2560,1440)
bits=path.with_suffix('.bin').read_bytes()
for j,(shot,frame,kind,length) in enumerate(track['packets']):
    i=track['track']*3+j
    png,bits=bits[:length],bits[length:]
    with Image.open(io.BytesIO(png)) as im:
        assert im.size==(2560,1440) and im.format=='PNG'
        im.verify()
    file=folder/('%02d '%(i+1)+titles[i]+'.png')
    file.write_bytes(png)
    print(file.name,shot,frame,length,flush=True)
assert not bits
