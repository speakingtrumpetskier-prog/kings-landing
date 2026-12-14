# Recording the film

These files are optional. Play the game with outputs/Kings-Landing.html. There is no recording code running in that file.

## To make another cut

In a separate copy of the source on Windows, open PowerShell in the folder containing work and outputs. The capture uses Node, Microsoft Edge with WebGL 2, hardware acceleration, H.264 and AAC WebCodecs, and Python with NumPy and Pillow. Allow several gigabytes of temporary space and time for a full city build for each shot.

    .\work\film\capture.ps1

For one scene, use the -Only argument with a name from prepare.cjs. For example, the map sequence is fModel. The audio-only name is score. Output goes to render. The helper launches Edge with its own local profile and generates a test copy of the game for each shot. Each PNG is a checksummed transport for binary packets. strip.py reads that transport and writes the actual elementary stream and metadata. The recording has a fixed simulation clock. A 24 fps film does not measure gameplay performance.

To reassemble existing shots, keep the compressed .bin files beside their .json files and run these commands from the project root.

    $cuts=Get-Content -LiteralPath render/order.txt
    python work/film/splice.py render/Thread.mp4 @cuts --score score

The optional suffix on a shot, as in fInk:51, takes that number of frames from the beginning. The current timeline is 2,085 frames, 86.875 seconds. Each scene starts on an independently decodable frame.

## The score

A Thread in the Water is written for this edit. Listen for the returning four-note phrase over the final shot. music.js renders the parts from oscillators, shaped noise, plucked courses, damped reflections and an eight-delay reverb. It generates 48 kHz stereo samples and encodes them at 192 kbps with the browser's audio encoder. The film soundtrack and the interactive Web Audio score are separate arrangements.

The distributed film was captured as scenes were finished. Later work on the ballroom, minor costume details and quest ordering may differ. The script in this folder uses whichever revision of the game you build. Driver differences and timing can affect the image and bitstream. The separate MP4 contains the finished edit. Raw takes are omitted from the source package.
