# Visual and navigation checks

Open outputs/Kings-Landing.html in an accelerated desktop browser. The game, audio and material data run from that file alone. No local server is needed.

## Build and simulation

Run these commands in the folder containing this document.

```
node work/build.cjs
node work/audit.cjs full
```

Every source module is required for the build. The full suite reads the resulting HTML, then exercises the same world generation, routes, movement, animation math, interiors, stories and transitions in Node. It uses a dummy document for UI queries and runs without a GPU. Rendering is checked separately. Tests for figures scan the indexed geometry of named and sampled residents and bound foot heights during gait. Those measurements cover level terrain.

## Rendering

On Windows the included PowerShell commands use Edge's headless screenshot mode. Set the EDGE environment variable if Edge lives elsewhere. Each invocation uses a private testing profile under the capture directory. The first command renders a live in-game scene with its normal interface. The second runs several camera and time configurations in a single instance of the bundled game, without the interface.

```powershell
.\work\render.ps1 -Shot 'ui;walk;78;0;3' -Name market -W 1600 -H 900 -Time 6500
.\work\expose.ps1 cast 540x540 3 'face:Lysa' 'face:Pate' 'face:Tansy' 'face:157' 'face:Lark_the_Dyer' 'face:Pella'
.\work\expose.ps1 procession 768x432 2 'site:78' 'site:79' 'site:81' 'site:23' 'site:24' 'site:52'
.\work\expose.ps1 views 960x540 1 'xyz:115,45.68,92,90,10,70::0' 'site:82::2:lamp'
```

Options for expose.ps1 use colon-separated fields. For a camera use xyz followed by x, eye height, z, yaw, pitch and vertical field of view in degrees. Set eye height to zero to use the floor plus eye height. For a person use face or actor, name or ID, then optional yaw offset, range, height offset and field of view. For an atlas site use site and a numeric index. The fourth through sixth fields select the watch, weather and time. The OUT variable sets the capture folder, GAME selects the source HTML and DETAIL selects the detail index. Use different SLOT values for simultaneous render jobs.

## Further reading

* [GPU Gems 3 on skin shading](https://developer.nvidia.com/gpugems/gpugems3/part-iii-rendering/chapter-14-advanced-techniques-realistic-real-time-skin) informed the use of separate material responses for skin, eyes and hair. This game uses an approximate warm diffuse wrap.
* [GDC session on spontaneous crowd events](https://gdcvault.com/play/1022212/Postmortem-Developing-Systemic-Crowd-Events)

* [The Natural History Museum’s whale mount](https://www.nhm.ac.uk/discover/hope-the-blue-whale-display.html) informed the installation above the hall. Dimensions and rigging were invented for this building.

### The roof above the Great Hall

From the Royal Kitchens, walk west along the kitchen yard. Take three flights from (185, 52, 114.58). The Minstrels’ Gallery connects at (202, 60.61, 107.58). The roof contains a 26.5 metre crossing over the court. The four new travel entries start at index 85. The upper cabinet is directly in front of the High Loft travel position. Use E to inspect and choose one of the levers.

Pass the following test script to the bundled rendering command from the root folder to exercise the launch, save round trip, stop and quiet restart. An exception appears in the capture if a test fails. The source of the offline test is in work/test-tide.js.

```powershell
$env:SCRIPT='work/test-tide.js'
.\work\expose.ps1 show 640x360 2 'site:86' 'xyz:201.27,76.36,102.92,38,15,64:1:0:clear:13' 'site:86:stop:0:clear:18' 'site:86:quiet:1:clear:20'
Remove-Item Env:SCRIPT
```

### Garden lift and the high orchard

Ride from the base at (229.19, 52, 70.899) to the Rain House or enter from the high loft. The red and ivory arcade opens across four floors. The blue line through the nursery connects to the jasmine bridge. The full audit includes all twelve floor pairings with varying frame rates, mid-ride save fallbacks, arrival gate checks, the lift guide, arcades on both sides of the Great Hall, the 144-tread stair (including the flat portions), lookout, four parallel nursery routes and three paths through the bridge. Dynamic cuboid positions are in arbor.js. The camera, save system, walking solver and both shader passes share one elevation. Material tags 128 to 191 refer to the cage, 192 to 255 to the counterweight.

The following capture boards via the normal in-game interaction menu, saves during the ride, checks the gate, walks out and turns on the copper lilies.

```powershell
$env:SCRIPT='work/test-carrier.js'
.\work\expose.ps1 carrier 640x360 2 'site:28:0' 'site:28:1' 'site:28:2' 'site:28:3' 'site:28:4' 'site:28:5'
Remove-Item Env:SCRIPT
```

## The passage of the grey backs

The new source files are rorqual.js, offshore.js, wake.js, lookglass.js and muffler.js. The anatomy is original. The mottling, marks, sizes and behaviour are fictional. The designers' reference for the rounded hump, throat pleats and elongate flippers was [NOAA Fisheries, Recovery Status Review, pp. 14–15](https://www.fisheries.noaa.gov/s3/2026-12/recovery-status-review-centralamerica-mexico-westernnorthpacific-humpback-whale-dps.pdf#page=15).

* `node work/audit.cjs full` includes test-bay.js. It samples 1,920 pairs, 3,150 boat proximity checks and 870,452 posed vertices. The 35 trips use 12.5 to 100 simulation steps per second and include early returns, hand control and saving a sighting. The closest centres are 16.24 metres apart. These are simulation tests and say nothing about frame rates.
* Run `work/expose.ps1` with SCRIPT set to work/test-glasswatch.js, 10 frames and the arguments below. This uses the actual observation controls, the brass lens, a trip, a journal entry and a return to the pier. Use test-muffler.js or test-signal.js for the two ways of exchanging the message. Set OUT to an empty local test directory and EDGE to the browser executable if necessary.
* The sea surface follows the viewer. Its wave phase, the animals and spray all use world coordinates. Only an eastern view of a swimming animal incurs the extra copy of the colour buffer. The shader reserves alpha 0 for the background. The post-processing pass uses the final surface tags for reflections.

```text
bay:0::0:clear:0 bay:1::0:clear:0 bay:2::0:clear:3.791 bay:3::0:clear:11.206 bay:4::0:clear:14.916 bay:5::0:clear:19.356 bay:6::0:clear:27.14 bay:7::0:clear:28.73 bay:8::0:clear:31.05 bay:9::0:clear:37.062
xyz:261.186,82.189,54.136,180,-8,54::0:clear:8 face:Una_Lye:15,.87,0,37 xyz:265.917,82.191,54.501,94,-4,69::0:clear:19 face:Ralf_of_the_Steps:22,.87,.02,34 xyz:298.767,3.281,84.824,-62,12,69::3:clear:22 xyz:303,6,88,-39,34,71::0:clear:24
```

## Company and clothes

The two closest detail levels fit the same facial landmarks. Test them side by side with SCRIPT=work/test-near-face.js, a pair of identical face views for each sitter and DETAIL=2. Ralf of the Steps, Tansy and the watchman at 173 test the beard, hat and helmet. Use face:Ralf_of_the_Steps:0,1.05,.034,31, for example. The ordinary walk camera switches to these less detailed heads at a much larger distance. Game copy is silent. The timing pass parses syllable groups for small changes in the jaw, lips, cheeks, gaze and brows.

* Full audit checks 198 outfits across the three levels, 7,920 stride samples and 6,006 facial poses. A regression in the crown of a cloth hat revealed inconsistent-length radius records. All profile rows now have a centre coordinate for the interpolation.
* For browser tests set VIRTUAL=640000. This reserves virtual timer ticks while an offline browser waits on its background threads. Use SCRIPT=work/test-fitting.js with face:Lysa face:Una_Lye face:Tansy face:Ralf_of_the_Steps. The image is drawn only after moving and comparing the actual mesh bytes and index arrays of eight people at two resolutions.
* The second browser check uses SCRIPT=work/test-fitting-walk.js with walk:city xyz:-15,0,161,180,-1,61 xyz:-15,0,193,0,0,60 xyz:203,53.89,92,90,0,65 at High. It makes a simulated mid-job wardrobe change. The late model must be discarded. Each subsequent view goes through the normal priority queue and GL upload.
* The rendering references for this pass were [GPU Gems 3, chapter 14](https://developer.nvidia.com/gpugems/gpugems3/part-iii-rendering/chapter-14-advanced-techniques-realistic-real-time-skin) and [Scheuermann on hair shading](https://history.siggraph.org/wp-content/uploads/2022/12/2004-Talks-Scheuermann_Practical-Real-Time-Hair-Rendering-and-Shading.pdf). The game uses its own inexpensive face and hair functions with opaque geometry. There are no borrowed models or textures in the new characters.

## Tails Up and the eight stalls

The public game starts from either fish seller's first conversation choice or by looking at the circular chalk inlay at the south end of Fishmonger's Square. Catch on the gold bar with E, pick Tym on the left or Myles on the right with A or D, press E again. W or S leaves. Walking with the touch stick also exits. The two sellers take turns without a human player when the weather permits.

* Full audit now includes test-street.js and test-tails.js. All 66 introductions use the real NPC update loop with both parties on duty. The actors move on their own street, turn together, show a keepsake, exchange lines and resume their rounds. Shifts cancel a meeting. The check forces a change through all four watches before asking for directions.
* The purchase test follows 10,400 steps at four rates. It samples the moving customer circuit against the other regulars and stall solids. The board slides physically along the counter, an item changes hands and the buyer takes it away in a basket. The test covers the dedicated market loop. Like other crowds, incidental street traffic can overlap.
* For Tails Up the release, flight time and arc are used to check 3,003 positions against the two awnings, posts and bunting. The catch and return sequence runs with 12.5, 24, 30, 48, 60 and 120 updates per second, early and late catches and one drop and recovery at every rate and start. The best score earns three coppers once. The colours of the last successful return persist in a journey.
* With SCRIPT=work/test-volley.js use pass:51 pass:55 pass:19 pass:24 pass:46 pass:62 pass:37 pass:244 pass:186 pass:135. This clicks through the invitation, plays all three returns and validates the colours on a save. With SCRIPT=work/test-meeting.js use meet:380 meet:1115 meet:591 meet:606. The first pair are the Bramble sisters. Use the UI view ui;tails;0;0;0;117 for the catch signal or 137 for the return.

## 07 · The Sailmaker

The standalone renderer was inspected at the Street of Steel fork, under the copper figure, at the casting yard, on the scaffold, on the fingers and the palm. At screen distance the original eyes looked like squares and the first flock looked like triangular flags. The new cast inlays use the eye coordinates and the near flock has heads, ventral volume, bills and animated feathered wings. Kept the far members light. Trimmed a light post and reworked the top rail after the first climb test hit a corner.

`node work/audit.cjs full` passed after the final build. This includes 96 atlas destinations in both directions, 881 houses, 2,826 furnished rooms and levels, zero stationary occupants inside solids, 512 street walkers, 118 portals and all previous route and activity checks. New checks include 1,512 sampled tread positions, 345 clearances on the mounted line below the crossing, 110 intermediate route requests, all seven flights and the fingertips in both directions at four step sizes, and the bird story with four geometry budgets. The seat of the stairs rises 20.456 m. Open-air props, needles and fingers have approximate collision volumes. No jumps are required. The starling interlude uses timeline cues and audible synthesis. W, A, S or D leaves immediately.

Run the interaction test in PowerShell from the source root.
```powershell
$env:SCRIPT='work/test-jeyne.js'
& .\work\expose.ps1 nesting 619x361 2 steps:0 steps:1 steps:2 steps:3
```
This invokes E on the sailmaker and her actual dialogue buttons, follows the map state, calls the bird from the preset on the palm, waits for her to land, offers the thread, times the release, speaks to Jeyne again and validates the cleaned backup object. The four frames were inspected. Use work/test-eye.js with arguments thread:-2.18 thread:2.44 thread:5.61 thread:10.75 instead to select individual moments.

## The Last Course

The stair at the back of the kitchens leads to the larder, then through the grille to the long skull. There is no loading boundary or teleport to the lower floor. The postern still uses the existing tunnel transition. For the impression, interact with the long upper jaw. The last course is the table under the hanging pots on the east side of the room. Gyles stands at the other end of the gaol. A small coda is hidden on the first tree to the south outside the postern.

The full check now runs test-kitchen.js. The serving stair has 46 steps. Test three paths in both directions and check both ends of all four wayfinding journeys. The browser exercise plays the wax and recipe decisions, waits for the gold leaf, checks the save after the slice is delivered, looks in the cup and returns for a second turn of the key. To run from the unpacked game in PowerShell, build first and set $env:SCRIPT='work/test-pastry.js' then run .\work\expose.ps1 pastry 550x310 2 do:0 do:1 do:2 do:3 do:4 do:5 do:6 do:7. Read the plate for errors. The names, role indices and positions used here correspond to the original saved population.

Design references for the cooking fires, work areas and skull openings were [the kitchens at Hampton Court](https://www.hrp.org.uk/hampton-court-palace/whats-on/henry-viiis-kitchens/) and [Currie and Carpenter on Acrocanthosaurus, skull descriptions](https://brantworks.com/resources/Acrocanthosaurus/Currie%26Carpenter_2000_Acrocanthosaurus.pdf#page=6). All forms are newly modelled for a fictional animal. I used a sampled implicit field and a surface net for the connected bones and sockets, with separate curved teeth and horns. The mouth opens into a real void.

## Ultra and graphics testing

Press P in the city. The four Detail settings range from Light to Ultra. The first three keep the modest buffers and single-sample image. Balanced remains the default. On a 2560 by 1440 display start with Ultra, then check the Pause menu after a short walk for the current canvas size and recent frame rate. A window's client area can be smaller than the screen. Switch Adaptive resolution off to keep full rendering resolution within the current tier's pixel budget.

Ultra uses an 8× anisotropy request (subject to the driver limit), 4096-square local shadows on capable devices with nine weighted taps, a stable shadow projection, greater draw distances, more high resolution figures and a 5.56 million pixel budget. The sun and ten local sources scatter through the visible portion of a ray. Depth tests and a weighted upsample keep light from washing over nearby stone. A five-stage glow pyramid diffuses highlights. The screen-space water reflections, swimming silhouettes and replica bay still use the original tags. The temporal pass reprojects into the previous camera, tests log depth, bounds old luminance and chroma against the new neighbourhood and resolves in two reusable colour buffers. The sequence resets on a cut or resize. It favours the current sample on moving skin or water. Very fast movement can still cause some crawl or brief trails. Contact shade below each shoe and hoof is evaluated against actual scene depth.

These are optional developer checks. Run from the extracted source root with Edge and PowerShell after building. No package installation or server is involved.

```
.\work\take.ps1 work/test-mask.js masks 524 314 1294 870 0 all
.\work\take.ps1 work/test-motion.js jumpCuts 984 554 1080 494 0
.\work\take.ps1 work/test-budget.js performance 2560 1440 1542 534 0 all
```

See the report in work/captures for each run. The obstruction comparison holds lighting, timestep, location, camera, costumes and the sampling pattern fixed and reads back the pixels twice. The first attempt varied character detail as the wardrobe became ready. A second pass found foliage differences when the coarse depth pass switched off in quiet areas. Keeping that pass consistently active on High and Ultra fixed the issue. Across 99 High views at 524 × 314, the geometric skip removed 9,388,726 triangles of 72,957,715 and 6,453 draw calls in total. Zero colour channels changed by more than one 8-bit level. This tests atlas sightlines. It cannot prove all possible positions. The motion test exercised nine cuts, 45 camera moves, shutter blur, a 2560-wide photograph, all detail levels, save round trips, rain, changes of light and four scale settings with no GL errors.

The techniques were informed by [Gjøl and Svendsen's INSIDE talk](https://www.gdcvault.com/play/1022970/), [Mikkel Gjøl on depth-aware upsampling](https://pixelmager.github.io/depth_aware_upsampling/upsampling.html), [Microsoft's temporal antialiasing notes](https://learn.microsoft.com/en-us/samples/microsoft/xbox-gdk-samples/temporalantialiasing/) and [Ignacio Castaño on filtering shadows](https://www.ludicon.com/castano/blog/articles/shadow-mapping-summary-part-1/). The shader code is specific to the custom engine.

Local hardware is integrated Intel graphics through ANGLE. In a mixed, synchronous test of all presets with two frames between readbacks, Ultra rendered 2560 by 1440 with median frame times of 93, 58 and 108 ms in Fishmonger's Square, at the Red Keep and in the High Loft. A repeat with Ultra alone gave 163, 96 and 85 ms for those views. The variation calls for testing on the intended machine. There is no RTX 4060 benchmark.

## The Dyers’ Court and the heart tree

The landmarks now number 100. Go to The Dyers’ Court on the Street of Silk. A northern stall faces a second to the south. Stand between them facing the exchange. The stairs are behind Ellyn’s table. Look through the middle window upstairs and press E to use the frame. Walk away to interrupt. At the end, press E to take the pattern and choose where to keep it. The regular loom can send another one later.

The material in the courtyard changes with viewing direction. The outer edges are pulled into shape with 58 strips on different planes. The interior design is sewn from 2,188 actual projected quadrilaterals. The frame test caught and fixed the highest 16 corner projections. The old save validation accepted four patterns and now keeps the fifth after the frame has been used. The cabinet test runs on the WebGL release and verifies both Thorne family members' prompts, the stair portal, window action, stitching, first choice, return to the inn, the displayed panel and the value read back from a save.

    .\work\take.ps1 work/test-frame.js embroidery 736 414 914 483 0

The yellow-green to indigo transition takes inspiration from [Textile Center's community dye vat](https://textilecentermn.org/indigo-go/). The timing is compressed for the game. The cloth drapes, hand movement, transfer mechanism, hanging and motif are original geometry and animation. The canopy material uses a generated relief field for foliage inside the branches. The previous hard alpha cutoff left black holes after the depth pass. Near the heart tree the original seven knots have been retained with a new feather and six wax seals. Inspected the spot in daylight and at night.

## Printmaking and the five city walks

From the title select The printmaker’s walks. Choose a set and Start walk. On foot press I or use the journal to pick a walk from anywhere. At a stop look around, then I for the impression. Enter keeps it, Escape returns you to the scene. Each set can be played in any order. Jumping to a stop is optional. Save a sheet as PNG or carry the album in the journey JSON. A browser may restrict downloads or persistent storage for a local page.

The album re-inks the current frame with a different carved three-colour palette per walk. Covers are trimmed views of the actual 3D game. For a full-resolution single print use Download PNG before keeping it. Compact journey files preserve a compressed view up to 704 × 396 for each kept print, separate from the engraving effect, which runs at export resolution. Single prints are 2176 × 1536, four-up sets 3456 × 2550. The browser test work/test-print.js switched through four quality levels, opened the album, discarded a take, shot and kept twenty views, checked the journey after each change, generated a loose leaf and all five sheets, checked the legacy format and checked for GL errors. Two complete albums serialized to approximately 686k and 688k characters.

Run node work/audit.cjs full for every stop and its floor tolerance, the fifteen routes and the 118 stair/door arrivals. The five walks total 1,150 m between the marked points, including the change in height at the Loom Room stair. Each route was sampled with moveStep. Roads are shared by several walks. The walk meter is the route between markers and excludes any trip from the player's starting position. Additional WebGL UI checks are ui;folio;7;0;3;2 and ui;firstCut;7;0;3 and ui;walkGuide;7;0;3 in work/render.ps1.

## The night gardener and the Hand's table

Run node work/audit.cjs full. The moth trial in work/test-moth.js includes eight automatic flights, 8,330 sampled positions, two routes using steering controls, 13,412 geometry samples and the save states for pollen. A jump in speed on entering the last orbit was visible at 15 fps. The new transition has a measured peak of 2.036 m/s on the routes tested. The closest trailing camera stays 1.015 bloom radii from the centre. The pilot can take over, fly away from the marked flowers and resume the automatic route.

In work/test-inlay.js the five changes of scale share the same lens, pitch and yaw at the cut and match the table's origin to within 0.0000001 metres of the corresponding world coordinates. The city in the wood is simplified by design. Compare the blue cupola, the seven towers and the sail on either side of the join. The table accounts for 881 roofs and 16 lengths of curtain wall. 1,550 flight checks cover the five exits at full scale.

The browser tests below passed. The first includes returning to Pella, switching to the atlas and visiting the room after collecting pollen. The second checks the interaction at the map, Escape, Space, all five flights, travel saves, landing recovery with R, and rendering on both sides of the cuts.

    .\work\take.ps1 work/test-wing.js insectCheck 736 414 1080 539 0
    .\work\take.ps1 work/test-cork.js tablesQA 736 414 1174 526 0

The added gallery camera scripts in work/test-gallery.js are for stills. They only run when provided to work/expose.ps1 in the SCRIPT environment variable.

## Final release, 13 December

### Lady Cerys and Adel

A 26.5 second dance can be started in the Queen’s Ballroom. Press E near Lady Cerys by the windows. Take her hand. A leads to Adel, D to the door, E adds a turn and Q changes camera. The usual finish is the door if no turn is chosen. The program samples positions and angles directly from a musical clock. Three couples dance. A temporary guest represents the player in the fixed camera. The guest has no entries in the city population, saves or atlas.

Run node work/audit.cjs grid full directory. The last test walks both decisions, both camera settings and plain or embellished turns. 9,552 sampled frames gave a minimum distance of 0.992 m between dancer centers, a minimum camera clearance from another dancer of 0.992 m and a peak sampled yaw speed of 1.61 radians per second. No sampled floor or camera obstruction. The separate browser exercise found Lady Cerys with the interaction system, started the dance, used the controls, left early, played both conclusions and checked Adel's dialogue and a save after each.

    .\work\take.ps1 work/test-wrongbow.js social 868 488 1120 468 0
    .\work\take.ps1 work/test-curtsey-ui.js dancing 1200 674 1224 766 3000 screen

The party's original positions are restored afterwards. The field reverence uses one bit for each ending. The first-person pose takes the position of Cerys's hand from the animated forearm. Fingers may overlap on contact. Choreography uses authored movement with joint constraints, so shoes may slide as a couple turns.

### Continuity

* The supplied archive is untouched. Its JavaScript build depended on the absent shell.html. Rebuilding with the recovered template from that same archive's playable HTML produced exactly the original HTML hash, recorded in DEVELOPMENT.md.
* A separate check constructs a save with the old build and reads it with the new loader. From this root run node work/verify-upgrade.cjs followed by the path to the older, trusted HTML. It executes that game's JavaScript. All 1,153 previous IDs and names, 85 atlas entries in sequence and 881 house centers matched. Quest, harp, purse and decision fields carried over. The checks use test data. They do not access the player's browser profile.
* The final grid, full and directory run passed. There were 920 door and street routes with zero issues, zero disconnected home centers, 202 atlas walks, 150 objects, 118 portal approaches and 265 sampled people with no failed interaction checks. The rig suite tested 198 models across three detail levels and 7,920 foot positions. Worker and synchronous builds produced identical bytes for the sixteen reference models. There are no required jumps. From the game's movement constants the predicted unassisted rise and maximum level-ground travel are 0.558 m and 3.772 m.
* The first end-to-end browser test found an ordering regression at Olyvar when a new question displaced the delivery. Active deliveries now have priority. Completed farm orders get the same priority at the cook. All seven deliveries, the seven plotted routes, the tray of tarts, the other story systems and the cold reload passed on repeat. A separate offline audio test rendered eight seconds on both channels with finite nonzero samples and no clipping. The synthetic browser input does not activate live speakers.
* Proof images show the game render, with the interface switched off. The original High vs new Ultra sheet uses the same landmarks and lenses. The gallery files are 2560 × 1440 lossless PNGs. The 18-shot film is a programmed camera pass, including actual gameplay animations, with a separate original soundtrack. Its H.264 video and AAC audio were read back from the final MP4. See work/film/README.md.

### Fixed 1440p sample

This sample used the Windows development computer's Intel integrated graphics in Edge through ANGLE D3D11. The GPU supports a 4096-square local shadow map. The in-game menu retained Ultra through save validation. The test calls readPixels after every two frames. Two warm-up pairs per location are excluded. The median and 90th percentile are milliseconds per frame for the following 15 pairs, including the wait for the GPU. These short timings vary with other work on the machine. No physical RTX 4060 was available.

    .\work\take.ps1 work/test-budget.js productionSpeed 2560 1440 1601 540 0 long

| Location | Median ms | 90th percentile ms |
| --- | ---: | ---: |
| Fishmonger's Square | 69.80 | 143.70 |
| The Great Hall | 62.85 | 66.60 |
| The Red Keep | 58.90 | 62.50 |
| Flea Bottom | 56.50 | 59.75 |
| Great Sept of Baelor | 49.65 | 52.70 |
| Blackwater Quays | 30.70 | 32.70 |
| The High Loft | 67.65 | 70.10 |
| The Sailmaker | 43.25 | 45.55 |
| The Last Course | 48.85 | 51.80 |

A second pass with the all flag changed detail in sequence from Light through Ultra, then back to Balanced. It checked the render target dimensions, resources, graphics errors and saved preference at each change. Both runs passed.

## When the River Goes White

The results below cover the audio edition. The older graphics and navigation notes above describe earlier revisions.

- The final route audit passed. It checked 2,826 furnished rooms, 144 passage pairs, riding, the carrier, street routes, rooftops, the kitchen and gaol route and other prior interactions. No mandatory jumps. The acoustic survey identified all 881 houses and found no invalid atlas locations. The static rain grid held 414,748 hard, 13,477 cloth and 23,777 foliage cells in the CPU survey. Measurements vary with the submitted mesh set.
- The browser playthrough passed walking, the atlas, court, the courier story, sailing, portable saves, harp, movement modes, livestock, procession, wedding, photography, dream flight, weather, the control book and return to title. The simulated session used a dedicated Edge profile and ended with a running audio context and no WebGL errors.
- The live audio test used a 48 kHz context. Four recording banks decoded, all three whistle conversations advanced, the compass updated after a 180-degree turn, the mixer restored defaults and released its analysers, and save validation, browser storage and B toggling passed. Re-importing a portable save from The Thread of Gold retained all 1,158 resident IDs and names, 101 atlas entries and 881 house centres.
- A separate 44.1 kHz offline test rendered 320 seconds in ten stereo takes through the game’s audio graph. It used scripted moves and camera positions at twelve updates per second. The highest absolute sample in this set at master 52% was 0.723. The mute portion read zero on both channels. The wall hit measured 4.44 m on an 8.05 m ray. The open door ray reached its target at 3.54 m. A 45 ms strike onset measured −38.23 and −16.18 dBFS RMS left and right. After turning, it measured −16.30 and −38.99. The tail from 350 to 900 ms was within 1.21 dB across channels. The wet crossing measured clear, canvas, clear. The walking take registered flagstones, boards, carpet, boards, flagstones and indoor timber in sequence.
- The MP3s were decoded after encoding. The 61-second comparison measured −19.00 LUFS integrated on each 30-second half. The 102.25-second stereo tour measured −20.83 LUFS and −1.71 dBTP. Both files contain only sound captured from the respective games with gain changes, fades and editing.
- The checks do not measure the user’s RTX 4060, physical listening equipment, mobile Safari, stereo perception by a listener or full hardware latency. Some outdoor material and wall tests approximate the visual mesh. Voices are ambient and dialogue is written.

## The Bronze Gate

The route and acoustic tests passed with 356 additional checks along the two approaches and through the court. A 69-second browser recording followed the player from The Dragon Steps into the Great Hall. All 24 bars played, the player reached x=218 and the cue handed off to the palace score. The test recorded 975 events with a peak of 0.403 at 52% master. Run ./work/listen.ps1 -Scenes gate to repeat it.
