# King’s Landing | By Ear

After exporting the album and photographs as described below, open outputs/By-Ear.html. Click play for the full programme, or choose a title. The arrows at the top turn the photographs by hand. The corner symbol opens the current picture at its original size. Play the FLAC files separately or open the playlist in the By Ear folder if you prefer your own player.

## The music

The two short whistles in the square turn into a family tune. The seventh recording gives away the ending. To find it yourself, open the [game](https://speakingtrumpetskier-prog.github.io/kings-landing/) and press U in Fishmonger’s Square.

| Piece | Time | In the city |
| --- | --- | --- |
| I · Barrows at the Quay | 0:35 | The street |
| II · Tansy in Seven | 0:33 | The Gilded Gull |
| III · The Last Door | 1:03 | The Great Hall |
| IV · Below the Dais | 0:33 | The reservoir |
| V · Five in the Garden | 0:40 | The Godswood |
| VI · The Crossing | 0:49 | Blackwater Bay |
| VII · When the River Goes White | 0:16 | The whistled song |
| VIII · The Bronze Gate | 1:06 | The Dragon Steps |

The browser recorded one performance of each arrangement using the instruments and timing from the game. The isolated tracks keep the natural variation between individual notes. The street and weather channels are down. The player in the tavern sits in the stereo field with her accompanists. In the game her instrument follows her as you walk by. The two-channel FLAC files preserve the 44.1 kHz, 16-bit renders after the level adjustments and fades. The game uses compressed instrument samples and live synthesis.

Twelve PNGs follow the camera path in the short film. The other six take you from the Godswood, the nursery and the pier up to the throne. Each comes from the game’s own camera at 2560 × 1440. The preview fits the pictures to your display and can crop the edges.

See SOUND.md and work/samples/SOURCES.json for the recording credits.

## Making another recording

These are optional production files. The game source archive contains all of them. To run a capture on Windows, use a fresh copy of that archive and open PowerShell in the directory containing work and index.html. Install Node, Edge with WebGL 2, and Python with NumPy and Pillow. Include FFmpeg on the path. The optional scripts also accept -Python and, where needed, -Encoder with full paths. These tools are only for recording.

- Run `./work/film/river.ps1` for the six-shot 1080p film with stereo audio. The images and sound run separately on the same scripted 24 Hz timeline. This fixed step is for recording. Each camera pass restores the previous movements before capturing its section. The audio pass runs the entire walk through a Web Audio offline destination. FFmpeg adds an overall level change, end fades and chapter marks.
- Run `./work/film/album.ps1` for eight FLAC files and the playlist. The export checks the decoded output sample for sample.
- Run `./work/film/plates.ps1` for the 18 stills. To repeat a single pass, use -Parts followed by its number from 0 through 5. Each pass makes three photographs.
- Copy work/film/By-Ear.html to outputs beside the By Ear and Plates directories. Keep both folders together.

The captures use local Edge test profiles under render and may take several minutes. Each capture writes a checksummed PNG transport, then extracts its contents in the same directory. Check free space before starting. If encoding or playback fails, see the original PNG and the .err file in render. The capture scripts preserve existing final music and film exports. Use a fresh output location to record again.
