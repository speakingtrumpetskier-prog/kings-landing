# King's Landing · By Ear

## Portraits

Added work/src/portrait.js, figure.js and a new tailor.js. Continuous head profiles, animated eyelids, iris, independent lips, hair and hat geometry, new cloth, folded skirts, sleeves, hands, armour, boots, two-bone legs, separately posed shoes and hands targeting the lute. New vertex materials are in surfaces.js. The GPU palette now has 12 slots and its index buffers account for shared vertices. The full navigation run and 198 figure/level combinations passed. Inspected portraits, dialogue, instruments, street views and palace approaches using Edge WebGL2. A batched 1256×628 benchmark reported 14–24 ms per frame at the medians for six sites. No GL errors. That is a development-machine sample. It does not establish RTX 4060 performance.

## Glass Tide

The High Loft now physically replaces the old closed roof of the Great Hall. Three new exterior flights join the upper court, Minstrels’ Gallery and roof above the Iron Throne. Walk the hammerbeam trusses, twin roses and a crosswalk through the remains of a 47 m leviathan. Its 64 vertebrae, rib pairs, skull with baleen, flippers, copper tail outline and load wires are geometry. The cabinet beside the south door plays The Glass Tide. Choose either a 64 second performance with a score or a silent one. The shutter control will end either early. Visit the High Loft in the atlas to try it immediately. See QA.md.

New modules flyloft, leviathan, glasstide and atticplan. New static material IDs 51 to 54. Build, full route suite and GL screenshots passed. 89 atlas sites, 144 exhibits, 1,153 residents. The full audit checks both directions of the new staircases, checks 2.16 m of head clearance under the suspended bones and walks 178 atlas routes. I ran the cabinet menu start, save round trip, stop and quiet restart through the standalone engine, inspected the palace at four heights and corrected a zone label, rib clearance and overexposure. No physical 4060 sample yet. The shoals are projections and pass through rafters as the show plays.

## The Arbor

The two north gallery doors join new arcades, a four-floor goods lift and a long pedestrian circuit via the Ivory Stair, Swallow’s Beak, Summer Nursery, jasmine walkway and Rain House. The carrier is a physical moving floor with gates, pulleys, counterweight, collision, direction signs and a safe landing saved during motion. The nursery has planted citrus trees with individual branches, curled leaves and fruit. The Rain House channels spray over the aisle when you operate the three valves near the top stop. Enter from The Godswood, The Garden Arcade or The High Loft. Find directions in QA.md.

New modules arbor, fruitwalk, yearwalk, citrus, nursery and rainhouse. Full audit passed with 94 city entries, 147 exhibits, 1,153 residents and 881 homes. All 12 carrier trips, 4,012 dynamic floor steps and three walking lines on the spiral passed. The nursery has four checked lanes. I verified boarding, rising, saving, walking off and opening the valves with the game controls. I trimmed two tubs, shifted a misplaced awning post and moved lamps to leave the view clear. The new terraces still need regular inhabitants.

## Grey Backs

The passage of the grey backs. From the High Loft the old skeleton now points towards two living animals. At the outer end of the Swallow’s Beak, E at the draw tube opens Una Lye’s long glass. Follow a pass or look around. Z changes the lens and V toggles tracking. Ralf of the Steps, Una’s father, runs an optional passage in the actual postern skiff with player takeover and an automatic return. You can start there with Q or arrange a trip at the glass. After the sighting, either person can receive your message. Look for the two strips of the yellow muffler at both ends of the cliff.

New source modules rorqual, offshore, wake, lookglass and muffler. The two skins bend over a spine integrated in 10 cm segments. Each fin rotates from the shoulder. The tracks, breaths, acceleration, wave surface, spray, wake, underwater transmission pass and sound are synchronized to world time. Crowds and interiors remain independent. The new reporting and sighting states survive travel backup. Current counts are 1,154 people, 881 homes, 148 objects, 118 portals, 94 sites. The full navigation suite and 35 skiff returns at 5 tick rates passed. A player camera test caught an interaction obscured by the eyepiece collision guard. After moving the use point outwards the entire glass, skiff and landing test passed again. See QA.md for replay tools.

## The Company

A second pass on faces, hair, clothes and animation at street distance and in dialogue. Lysa wears an ochre wrap. Una wears a chain with spectacles, Tansy a feather and linked collar. Ralf's yellow scarf changes with the family's signal. The close models have shaped eyelids, moving eyes and highlights, etched brows, curved locks, individually set beards, sculpted cheeks, ears and noses, new silhouettes and cuffs. A small score of vowels and jaw closures responds to each printed line. There is no speech audio. The faces remain stylized.

Walking can build the two more detailed models on background threads. The local HTML embeds the complete geometry code for each worker and falls back on the main thread as needed. A local browser compared vertex and index bytes for sixteen models, then rendered four actual walks, including an arrival with a stale costume. The corrected hat profiles pass all mesh, gait and motion tests. See QA.md. Rebuild with node work/build.cjs. All original resident indices and saves survive.

## Tails Up

The Market Company. The original eight customers now make a circuit with two detours. Each brings a basket, makes a choice at the counter and takes the purchase away. The stalls have new stock, fitted boards and small copper signs. Market sellers Tym Stone and Myles play Tails Up. E near the decorated mark if looking down, or speak to either seller. E on gold catches the stitched ball. A and D pick a partner. E returns it. W or S leaves. Save three throws and the colours fly from the market posts. The next visit remembers them.

Crossroads and haunts add 66 pairs of friends and relatives with distinct memories, overheard exchanges, physical props and introductions on foot. Another 127 pairs nod or wave when passing. Ask about an acquaintance while on duty to go find them. One interesting starting pair is Fern Bramble and Dorea Bramble, on the Street of Seeds. At home the friend can mark a house for you. The full simulation found two legacy path conflicts. Keep the watch on the low ramp beneath its gatehouse and the Stone Mile to the north of the vineyard. The revised tests pass for all 66 meetings, 183 purchases and twelve rounds of Tails Up, plus retries. See QA.md for replay shots and scope. No one has voice audio. Bystanders may still crowd each other at busy times.

## The Sailmaker

The Sailmaker. Follow the Street of Steel uphill from the market. A coil of bronze wire leads out of a real sail loft to the needle of a monumental copper figure. Talk to Jeyne Sedge beside the spool or to the smith and his apprentice. Cross the patterned yard and follow the stitches to the scaffold. From the seventh flight walk out onto the palm. Press E to whistle. Wait for the starling to settle on your hand, then E again. See Jeyne on the way down.

There are now 1,155 residents. Sites 94 and 95 are The Sailmaker and The Open Palm. Keep the statue head and Jeyne’s template in sync. Geometry is in copper.js, scaffold.js and sails.js. A moving murmuration, the jointed bird and the camera are in starling.js. Reachable on foot with no jumping. The map joins the half-metre ground planner to a separate landing path. Street walkers pass underneath. See QA.md for the full suite and an actual interaction test. Both passed. The bird and Jeyne are stylized and the small distant birds use simpler shapes.

## The Last Course

The Last Course. The Red Keep gains an open cut through the kitchen floor, a 46-step serving stair, cold stores, two working roasting ranges and a baker rolling pastry by hand. Talk to the cooks or walk up to the sugar beast facing the fires. Follow the clock to the larder, press the wax and return to the table. The key is reusable. The serving stair is continuous all the way to the Black Cells. Revisit the gaoler, then his little orchard outside the postern.

New modules pitfire, bakehouse, fossil and marchpane. The open jaws in the gaol, Dragonpit and Hall of Bones share a new generated skull mesh. The angular bones, petrified horn and teeth are stylized. There are 99 sites, 150 objects, 1,155 residents, 881 homes and 118 ways. The three new map entries follow The Open Palm. The route, dialogue, wings, leaf, save state, orchard and replay were checked in the standalone game. The full audit passed. The cloth caps are keyed to resident IDs, which start at 1. See QA.md.

## Ultra

Ultra. Press P > Detail > Ultra. A 2560 × 1440 rendering path now includes a 4096 local shadow map, better filtering, temporal antialiasing with depth and motion rejection, light scattering through the shadows of the real city, a five-level glow filter and broader draw distances. Shoes, hooves and paws cast contact shade on the actual surface below them. The current canvas size and the recent frame rate appear in Pause. For fixed resolution turn Adaptive resolution off. The default remains Balanced. Save and restore support all four options.

The full route tests passed. See QA.md for the graphics tests and measured timings on integrated Intel hardware. At 99 atlas views the new wall rejection preserved the pixels within one 8-bit level and skipped 9.39 million triangles. Tests in work/test-mask.js, test-motion.js and test-budget.js. Rendering modules include optics.js, renderer.js, visibility.js and surfaces.js. There is no physical RTX 4060 test. The temporal filter can show brief trails on fast movement.

## The Dyers Court

The Dyers’ Court. New site 99. Walk into the exchange, take the stairs behind the counter and look out of the middle window. E raises a small frame. A picture assembled from 58 lengths of two-colour silk outdoors can be taken to the player’s room. It is registered as a fifth design in the loom. Myrna and Dorren Thorne work in the courtyard below. The indigo has a colour change with exposure to the air. See doublecloth.js, selvage.js, indigo.js and the new checks in test-dyers.js and test-frame.js.

Flowering climbers in the Godswood, new outer leaves, rose shoots and flower cups, leaf relief inside the crown and a correction for the black voids in the old canopy shader. The full audit and the new in-browser embroidery check both passed. 1,157 residents, 881 houses, 100 atlas sites, 118 portals, 150 inspectable objects. QA.md includes details.

## The Printmakers Walks

The printmaker’s walks. Open from the title, I, Dorren or the journal. Five illustrated walks link twenty stops with a total of 1,150 metres of routed streets and stairs. Make views from the player's own camera, frame a second attempt, keep, return after a save and export either a loose plate or the complete sheet of four. Entry points, covers, colours and the paper treatment live in printshop.js, covers.json and etching.js. A hand-drawn gold moth now marks the title. There is a new graphics choice there. The default remains Balanced.

The full suite passed. The 15 legs and 20 arrival sites are part of test-press.js. The in-browser test-print.js kept a complete album twice and mounted both sizes of sheet, including legacy save compatibility. See QA.md. The first draft cropped the previews and the bottom button in Pause needed scrolling at laptop sizes. Revised both. The five sample frontispieces come from this game.

## The Night Gardener

The night gardener. Find The Moth Keeper, Pella Cress, on the eastern terrace of the Rain House. She knows what Ellyn put in the cloth. Take the watch and steer the living moth or follow the scent from flower to flower. V changes control, Q brings the camera in, E returns to the keeper. Pollinate all four, then visit the private room at the Gull. Geometry, flight and story are in imago, moonwalls, gardenair and nightshift.

What Merlon saw. Enter the Tower of the Hand and look down at the carved city on the table. E lets you choose one of five places to visit. Watch the table and roofs line up, then steer freely above the city. Escape cancels, Space skips to arrival, R steps down on the street. The terrain, houses, streets and walls come from the same layout used by the full-size game. See inlay.js and merlon.js. Both new experiences have a browser regression test and a set of movement tests in the full audit. See QA.md. Both sets passed. The release has 1,158 people, 881 enterable homes, 101 atlas sites and 118 portals. All the old sites keep their indices.

## The Thread of Gold

One last story in the Queen’s Ballroom. Speak to Lady Cerys by the window. Choose a bow, add a flourish, watch the other dancers follow and ask Adel what she thought of it. See reverence.js, test-measure.js and test-wrongbow.js. Eight sets of figures, 9,552 checks and both endings passed. Q is the stationary view. Escape returns the player and cast to their marks. The dance lasts 26.5 seconds.

The final portrait pass reshaped sockets, upper cheeks and lids, added narrow lashes and a wet eye margin and softened the abrupt bands on the brow by taking centred derivatives across the nonuniform face mesh. More expressive pauses during dialogue and corrected gown waists. The isolated worker comparison passed for the 16 reference rigs. The full browser playthrough caught Olyvar offering a new conversation before a delivery. Active deliveries and completed kitchen orders now take priority. The whole playthrough and reload passed on repeat. The printshop kept 20 images and produced all five sets again. The last all-settings test returned to Balanced after Ultra. The nine-site 1440p timings are in QA.md.

## By Ear

Four audio banks hold 130 indexed clips. The source register is in work/samples/SOURCES.json. The game still builds using only Node. See SOUND.md and work/film/FOLIO.md for recording instructions.

The camera listener follows nearby residents, musicians, skiffs and animals. The room sends use separate stereo impulse responses for wood and stone. The rain survey reads the city geometry during upload. The pause book includes mix controls and live meters. The new whistle story in Fishmonger's Square remembers progress. Existing saves retain the same resident IDs, home locations and atlas entries.

## The Bronze Gate

The new score in work/src/bronze.js uses the two road lines in causeways.js. The market approach starts with picked strings, while the King's Way starts with short cello strokes. Continuing through the court carries the music into the Great Hall. Flying over the streets, visiting the vaults below or travelling directly to the hall keeps the normal local score. The conductor and the album share scoreNote and klBar. This cue is track eight of the optional recording set.
