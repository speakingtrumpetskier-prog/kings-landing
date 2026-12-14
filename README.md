# King’s Landing · The Thread of Gold

[Play in your browser](https://speakingtrumpetskier-prog.github.io/kings-landing/) · [Download the game and source](https://github.com/speakingtrumpetskier-prog/kings-landing/archive/refs/heads/main.zip) · [Player’s guide](GUIDE.md)

Explore King’s Landing and the Red Keep in a standalone 3D browser game. An unofficial fan project.

[![The Red Keep rises above the harbor on Blackwater Bay](blackwater-bay.jpg)](https://speakingtrumpetskier-prog.github.io/kings-landing/)

Follow a courier through Fishmonger’s Square, climb the scaffolding above the Street of Steel, or take a skiff out past the Long Pier. For a guided first walk, choose *The printmaker’s walks* on the title screen, then *An ocean in the roof*.

## Playing

Use a desktop browser with WebGL 2 and hardware acceleration. Give the city a few seconds to load. To play offline, extract the ZIP and open `index.html` in Chrome or Edge.

| Key | Action |
| --- | --- |
| W A S D · Shift | Walk · Run |
| Mouse · Esc | Look around · Release the pointer |
| E | Talk or interact |
| M · J | Open the atlas · Open the journal |
| G | Call your horse or dismount |
| R | Return to a safe spot |
| P | Adjust graphics and check frame rate |

The browser keeps your progress locally. To move a save between the website and an offline copy, open *Journal → Saves* and export it, then import it in the other copy.

## Building from source

Run these commands from the project root with Node.js 22 or newer. The build uses only the Node.js standard library.

```sh
node work/build.cjs
node work/audit.cjs grid full directory
```

The build writes `outputs/Kings-Landing.html`. To publish a new version after testing, copy that file to `index.html` at the repository root.

[Controls and routes](GUIDE.md#controls) · [Development notes](DEVELOPMENT.md) · [Testing and performance](QA.md) · [Route test results](Route-Checks.txt)
