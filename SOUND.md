# Sound in the city

The game works offline. Its audio starts on entering the city. B mutes or restores the master. A stereo headset helps place the crowd, distant workshops and the musicians. Echoes and left/right placement are rendered in the game.

## The Bronze Gate

Walk up from The Dragon Steps for the plucked opening or climb from The Five Ways for short bow strokes. Take either road toward the hall. A 24-bar passage sets the whistled melody against a repeating figure in groups of three, three, two, two and two. The upper strings enter above the low cellos in the second half. The hall’s usual theme resumes after the last phrase. Leave the area for at least 22 seconds to reset the completed cue.

The [recording scripts](work/film/FOLIO.md) include both the soundtrack and photographs. Run `./work/listen.ps1 -Scenes gate` from the project root to record a 69-second walk from the Dragon Steps to the throne.

## Things to listen for

- In Fishmonger’s Square, take a few steps, stop and turn. The crowd shifts with the people closest to you. Jonnel knows a signal used in fog. Press U, follow the replies, and choose the first conversation option with E. After the third reply, try the tune on another street. Replay it from Journeys in the field journal.
- Use O twice from fair weather. Walk under the market cloth and back out. Indoors, listen for the rain hitting the roof. Wet footsteps linger after the weather clears.
- At The Gilded Gull, walk past the musician and then outside. The tune comes from her side of the room. Across the city you can walk alongside the Gilt Carp procession. Follow one end of it and turn to hear where the other players are.
- Walk from the carpet in the Great Hall onto stone. Try the music stand in the gallery. Take the Arbor, the palace carrier, to the roof and watch the bay through the glass.
- Find the listening pipes in the Whispering Room. Use E to listen. Try U there too. Water in the next vault is audible before you see the bridges.
- On the Long Pier, board a skiff. Compare the wake with the experience of piloting a boat in the Sevenpenny Sea. At dawn, try the Godswood with Music lowered.

## Reproducing the listening tour

The soundwalk is a 102-second stereo edit of the game’s own output. Edits use crossfades and level adjustments. No added soundtrack. The times give the start of each crossfade.

| Time | Place |
| --- | --- |
| 0:00 | The call and reply |
| 0:03 | Fishmonger’s Square |
| 0:10 | Street of Steel |
| 0:16 | Rain on canvas |
| 0:27 | The Gilded Gull |
| 0:35 | Skiff on the bay |
| 0:44 | The mother and calf |
| 0:53 | The miniature sea |
| 0:59 | The listening pipes |
| 1:06 | The Great Hall |
| 1:12 | The wrong bow |
| 1:21 | Godswood at dawn |
| 1:28 | The tune in full |

The comparison follows the same controls and destinations in both versions. The Thread of Gold starts at 0:00, this edition at 0:31. Both walks visit the market, the Long Pier, the Great Hall and the reservoir. Each half measures −19 LUFS integrated when decoded. A single gain adjustment for each walk preserves the dynamics within it.

## How it works

The listener follows the camera, including in flight and on the water. Individual sounds use distance, stereo pan, a darker tone behind you, and a level and treble cut through solid obstacles. A collision query distinguishes a door opening from a wall. Diffuse sound returns to both ears through separate short and long stereo impulse responses. Reflecting surfaces on each side alter the gain of the early returns. Rooms use authored decay, echo and leakage values. This is stereo playback with approximate acoustics. It does not need a surround driver. Crowd voices are recorded textures. Dialogue remains written.

A half-metre grid holds height and material under the sky. It is populated from the same static triangle data used for rendering. Compression leaves three bits for the rain surface and thirteen for elevation. Walk planes and local information supply the footstep material. A moving crowd contributes a stereo bed, with separate steps for the four nearest walkers and localized sounds for work and conversation.

A shared melodic phrase moves between six arrangements. At the inn a tune in seven follows the minstrel, while the garden uses five and the room under the city leaves long rests. Stepping across a district line briefly will not restart the cue. The conductor remembers where an arrangement left off. Local performances, quests, the dance and the player's own harp take precedence. The old string model is still playable.

## Rebuilding

Run `node work/build.cjs`. Keep the four MP3 banks and index.json in work/samples. Rebuilding the game needs no audio tools. The optional bank mastering script is work/bank.py. It uses NumPy and FFmpeg to filter, trim, normalise and atlas the supplied recordings. The originals are not needed to build or play. To remaster, fetch the listed source paths under the local names in SOURCES.json and pass the executable and folder as its two arguments. The hash field identifies each original.

## Audio checks

Run all commands from the directory containing work and outputs. The regular build only needs Node. The test pages are separate from the game. All captures use a dedicated test profile.

1. Run `node work/build.cjs`, then `node work/test-acoustic-map.cjs` for the 101 atlas entries, home interiors and canopy coverage.
2. Run `node work/audio.cjs` and open work/mix.html in a browser with WebGL 2. It creates an offline stereo context, sends a short strike to both sides in succession, checks reflections and tries to sound a note while muted. This diagnostic page prints its findings without playing audio.
3. On Windows, `./work/take.ps1 work/check-sound.js audioQA 1000 640 1230 846 145000 qa audioTest` exercises the live device graph. The extra browser test flag allows audio for the simulated click in the temporary profile. The shipped game starts audio on entering the city. The report is work/captures/audioQA.png.
4. For the full set of takes, run `./work/listen.ps1`. This optional Windows test requires Edge, Python, Pillow and NumPy. The script decodes checksummed captures into render/*.bin with a JSON report for each. Run `python work/soundcheck.py` to repeat just the waveform checks.
5. For another soundwalk run `python work/master.py ffmpeg` with FFmpeg on the path. Use a fresh output directory as a second argument to avoid overwriting an earlier export. For the two-version comparison first make a separate compare take named baseline with `node work/listen.cjs path/to/the/previous.html`, the same take.ps1 settings as in work/listen.ps1, and strip.py. The [earlier version](https://github.com/speakingtrumpetskier-prog/kings-landing/blob/8ac778942bc7ad6720ed09cab89fe3aca0868c6e/index.html) remains in Git history. The new game and all its audio build without it.

## Recording credits

All the source recordings used here were distributed under CC0 1.0 or identified as public domain. See [CC0](https://creativecommons.org/publicdomain/zero/1.0/) and the individual artist, source link or repository, file path and SHA-256 entries in [the recording register](work/samples/SOURCES.json). The music arrangements, scheduling, room responses and city mix were made for this edition.

- [Versilian Studios](https://versilian-studios.com/vcsl/) and [VS Chamber Orchestra CE](https://github.com/sgossner/VSCO-2-CE) by Sam Gossner and Simon Dalzell, with sample edit credits to Elan Hickler. Viols use the cello section. Individual notes from the VCSL and VSCO repositories also come via Bar Moshe’s [Biome Synth](https://github.com/barmoshe/biome-synth/blob/main/CREDITS.md).
- [Terrarium](https://github.com/BrenoBertucci/Terrarium/blob/main/assets/audio/CREDITS.md) and [Todak](https://github.com/euuuuuuan/todak-public/blob/main/CREDITS.md) provide CC0 field recordings. The register names the individual recordists. The use of the latter is limited to the CC0 recordings.
- [Kenney](https://kenney.nl/) Impact Sounds, RPG Audio and Casino Audio, including the cuts in [JingleScript](https://github.com/receptron/jinglescript/blob/main/samples/sfx/SOURCES.md). Other effects include rubberduck, Karoryfer, Red Eclipse, Versilian and the CC0 donations collected in [Free SFX Library](https://github.com/Robj1925/free-sfx-library). The original collection and clip identifiers are in the register.
- Seabirds, water and humpback recordings via the [Abyssonata source list](https://github.com/Warycarpert12/abyssonata/blob/main/THIRD_PARTY.md), including public-domain field recordings on Wikimedia Commons. Horse recordings by craigsmith and bruno.auzet, from Freesound CC0 sources.
