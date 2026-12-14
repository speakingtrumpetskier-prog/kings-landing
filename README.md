# King’s Landing · By Ear

[Play in your browser](https://speakingtrumpetskier-prog.github.io/kings-landing/) · [Download the game and source](https://github.com/speakingtrumpetskier-prog/kings-landing/archive/refs/heads/main.zip) · [Player’s guide](GUIDE.md)

Explore King’s Landing and the Red Keep in a standalone 3D browser game. An unofficial fan project.

[![The Red Keep rises above the harbor on Blackwater Bay](blackwater-bay.jpg)](https://speakingtrumpetskier-prog.github.io/kings-landing/)

Follow a courier through Fishmonger’s Square, climb the scaffolding above the Street of Steel, or take a skiff out past the Long Pier. For a guided first walk, choose *The printmaker’s walks* on the title screen, then *An ocean in the roof*.

## The Bronze Gate

Open the atlas with M and travel to *The Dragon Steps*. Walk uphill between the fountains, through the bronze gate and on toward the throne. Try *The Five Ways* for a different musical opening.

In Fishmonger’s Square, press U to whistle. Turn toward the answer, approach the speaker and press E. To see directions, use *P → Sound mix*. See the [listening guide and recording credits](SOUND.md).

## Playing

Choose *Enter the city* to start on the Long Pier. Walk straight through the River Gate to reach Fishmonger’s Square. *Continue* returns you to your saved location.

Use a desktop browser with WebGL 2 and hardware acceleration. Give the city a few seconds to load. To play offline, extract the ZIP and open `index.html` in Chrome or Edge.

| Key | Action |
| --- | --- |
| W A S D · Shift | Walk · Run |
| Mouse · Esc | Look around · Release the pointer |
| E | Talk or interact |
| M · J | Open the atlas · Open the journal |
| G | Call your horse or dismount |
| R | Return to a safe spot |
| U · B | Whistle · Toggle sound |
| P | Adjust the mix and graphics or check frame rate |

The browser keeps your progress locally. To move a save between the website and an offline copy, open *Journal → Saves* and export it, then import it in the other copy.

## Building from source

Run these commands from the project root with Node.js 22 or newer. The build uses only the Node.js standard library.

```sh
node work/build.cjs
node work/audit.cjs grid full directory
node work/test-acoustic-map.cjs
```

The build writes `outputs/Kings-Landing.html`. To publish a new version after testing, copy that file to `index.html` at the repository root.

[Controls and routes](GUIDE.md#controls) · [Development notes](DEVELOPMENT.md) · [Testing and performance](QA.md) · [Route test results](Route-Checks.txt)
