# Driftwind Isles visual QA — share D (corrected pictures)

Report only. Nothing in the project was edited, deployed or run on another machine.

- **Looked at:** all 257 scene pictures in `/tmp/qa/scenes2` and all 25 `ui-phone-*` pictures in `/tmp/qa/ui2`, each at full size, with 100% or larger crops of everything listed as high or medium.
- **New findings (not in `findings-A.md` or `findings-B.md`): 46 — 3 high, 17 medium, 26 low.**
- **Crops:** one per high and medium finding, `/tmp/qa/issues/D-<number>-<scene>.jpg`.
- **Code references** are read-only best guesses. Paths are under `src/`. Five helpers were editing the island files while I worked, so line numbers may drift.

## Read this first

1. **The pictures are older than the code.** Line numbers below were re-checked against the files at the end of the review. They were taken 13:40–13:47 from a build that has no `uiTop` helper. `core/ui.js:45` and `core/main.js:333-334` (edited 13:50) now keep prompts below the top buttons and name panel and off the player's face, and `core/talk.js:144,174` does the same for speech and caption boxes. So finding 9 here, and A-8, A-20 (prompt part), A-24, A-29, A-34 and A-47, may already be fixed. I could not check that in a picture.
2. **Still not covered** (the corrected set did not reach these):
   - `volt_pier__arrive`: the camera is caught mid-pan from the cancelled arrival cutscene (`islands/volt.js:285`), so the player's first landing spot on Voltage Bay is off-screen.
   - `crown_pier__arrive`: same (`islands/crown.js:580`). The player's start spot (x 320) is off-screen left. The rest of the pier is now seen and is fine.
   - `moss_rapids` (4 pictures): still shows Buffo's Hideaway (`islands/moss.js:6236`). Thornwater Rapids has never been photographed.
   - `crown_vents__pan1400` barely moved from the start platform; the middle of the Vent Run is unseen.
   - `frost_ride`: the player arrives at the top station and the gondola is empty, so A-14 (player and Professor on the same seat) could not be rechecked. `frost_ride__pan504` is backdrop only.
   - `crown_storm`: the player is not in frame, so B-03 could not be rechecked.
   - Phone shop: `ui-phone-19-shop` shows a coin toast, not the shop panel. The shop at phone size is unchecked.
   - Phone item toast: `ui-phone-14` shows the magnet icon next to the words "Lucky key". The test passes a mismatched name and item (`/tmp/qa/autoplay.mjs:70`), so this is not a game bug, but the real toast is still unverified.
3. A newer folder `/tmp/qa/ui3` appeared at 13:52 while I worked. I did not review it.
4. Player position was ignored in the ten default-spot scenes, as instructed.

## Priority 1: the player where he arrives

Checked in every `__arrive` picture of the five islands and eleven scenes that could not be judged before.

- **Broken at arrival (new):** `volt_plaza` (1), `moss_pond` (2).
- **Noticeable at arrival (new):** `hollow_maze` (7), `moss_foxfire` (12), `frost_crevasse` and `crown_shaft` (13), `moss_hideout` (14).
- **Broken at arrival (already known):** `colo_stormtemple__arrive` now shows B-01 at the real entry point: the player is sunk to the chest behind the temple steps.
- **Fine:** every other arrival on `hollow_`, `tangle_`, `volt_`, `frost_` and `moss_`, and `crown_vents`, `crown_gantry`, `crown_hold`, `tangle_run`, `tangle_river`, `volt_roofs`, `volt_harbor`, `moss_river`. Feet are on the ground, size against doors and people is consistent, nothing cuts the head.
- **Not seen:** `volt_pier`, `crown_pier` (see above).

## High

| # | File | Where | What is wrong | Likely cause |
| --- | --- | --- | --- | --- |
| 1 | `volt_plaza__arrive.jpg` | Lower left | Walking in from Pier 9, the player arrives behind a brick flower pot in the foreground. Only his head shows above the bush. | Planters at x 150 and 2520, z +110 (`islands/volt.js:1468`). The pier exit puts the player at x 120 (`:260`) and the park exit at x 2500 (`:697`), so both side entrances land behind a pot. Same family as B-07. |
| 2 | `moss_pond__arrive.jpg` | Lower left | Walking in from the Crossroads, the player arrives behind the big hollow log. Only his hair and eyes show. The "hidden" secret in that log is collected the moment he arrives: the toast says "Secret found! 1 of 12" and the coins jump from 0 to 20. | Arrival spot x 60 (`islands/moss.js:1792`). The log is at x 80, z +130, 150 long (`:4781`), and the secret is at x 60 (`:2472`). |
| 3 | `ui-phone-02-creator-face.jpg`, `-03-creator-clothes`, `-12-change-look`, `-09-bag`, all `-10-journal-*` | Whole panel | On a phone the panels are the desktop layout drawn at about two thirds size. Measured from the pictures: colour dots are 14 px across with 4 px gaps, option pills and journal tabs are 18–19 px tall, "Close", "Roll", "Use" and "Combine" are 18–20 px tall. A finger needs about 44 px (red square in the crop). Body text is about 11 px; labels, the goal line and the title hint are 7–8 px. | The stage font shrinks with the stage width (`core/main.js:14`, floor of 9 px). The phone rule only enlarges the four top buttons (`shell.html:86-90`). |

## Medium

| # | File | Where | What is wrong | Likely cause |
| --- | --- | --- | --- | --- |
| 4 | `hollow_grounds__arrive.jpg` | Left | The prompt "Go in: Back Door" points at empty night sky. No door is built there. | Hotspot at x 120 (`islands/hollow.js:1622`). The only 3D doors in this scene are at x 540 and 1010 (`:1651`, `:1668`). |
| 5 | `hollow_library__arrive.jpg` | Left | "Go in: Great Hall" points at blank wall panelling. No door. | Hotspot at x 110 (`islands/hollow.js:1234`). The library builds no 3D door. Same family as B-25 to B-27. |
| 6 | `hollow_greenhouse__arrive.jpg`, `__pan1275.jpg` | Centre, first mirror | A burnt-out white ball about 130 px wide sits on the first mirror and hides its top and the shelf behind. | Moonbeam and a strong light right at the mirror (`islands/hollow.js:1733-1734`); bloom blows it out. Same family as B-12. |
| 7 | `hollow_maze__arrive.jpg` | Bottom | A row of low hedge in the foreground hides the player from the waist down for the whole first stretch. | Front hedges at z +200, 50 tall, x −300 to 2440 and 2820 to 3700 (`islands/hollow.js:1874-1875`). A helper has since lowered them by 36 in the working copy (comment on `:1874`); not verified in a picture. |
| 8 | `volt_roofs__pan1100.jpg` | Centre | The "HERO SUPPLY" neon is half behind a chimney and reads "O SUPPLY"; a water-tower leg crosses the P. | Sign at z −600 behind the roof props (`islands/volt.js:1700`). |
| 9 | `frost_shaft__arrive.jpg`, `__pan300.jpg` | Top right | The prompt for the Control Room door is drawn under the Map and Sound buttons. Only a sliver of the key and "Co" show. | Door hotspot at y 190, 120 tall (`islands/frost.js:2948`), so the prompt lands at the very top. Probably fixed since (see "Read this first"). |
| 10 | `frost_cablebase__arrive.jpg` | Left of centre | The trail sign reads "← Yeti's Pas:" — the last letter is cut by the board edge. | Text wider than the board (`islands/frost.js:2465`). |
| 11 | `moss_grotto__pan1100.jpg` | Centre | Auntie Eightknit, someone you talk to, is dark navy against a near-black cave. Only her eyes and a faint outline show. | No light reaches her (`islands/moss.js:4302`, placed at `:4700`). Same room as A-59. |
| 12 | `moss_foxfire__arrive.jpg` | Lower left | The player arrives inside the foxfire glow: face, shirt and legs are washed to a pale ghost. | Arrival at x 150 (`islands/moss.js:5572`); the glow is drawn over characters. The scene-wide haze is A-61. |
| 13 | `frost_crevasse__arrive.jpg`, `crown_shaft__arrive.jpg` | Left edge | The exit arrow and its label are drawn on top of the player where he arrives: the arrow on his face in the crevasse, the label across his legs in the Wind Shaft. | The arrow is fixed at mid-screen, 34 px from the edge (`core/main.js:346`); arrival spots are x 70 (`islands/frost.js:7126`) and x 150, y 300 (`islands/crown.js:1281`). |
| 14 | `moss_hideout__arrive.jpg` | Lower left | A glowing mushroom shows over the player's body at the arrival spot. | Mushrooms at x 160 (`islands/moss.js:6089`), the same x as the arrival spot (`:6278`); their glow draws over him. |
| 15 | `crown_barracks__arrive.jpg`, `crown_brig__arrive.jpg` | Left edge | The prompt ("Read: Crew Notice Board", "Service Lift: back to the atrium") lies across the exit arrow and its label. The E key is covered and both lines are hard to read. | Prompt is clamped to the left edge (`core/main.js:331`) into the band where the exit arrow and label sit (`:346`). |
| 16 | `colo_harbor__pan1200.jpg`, `__arrive.jpg` | Left | The "Welcome!" sign on the first scene of the island stands behind a stone column and reads "Welc e!". | Sign at x 860, z −10 (`islands/colossus.js:749`) with a column in front. |
| 17 | `hollow_tower__pan1350.jpg` | Top centre | The red "ON AIR" sign is hidden behind the bell post and the camera box. Only "O" shows. | Sign at x 1150, z −200 (`islands/hollow.js:2135`). |
| 18 | `ui-phone-06-bubble.jpg` (and every phone play picture) | Top right | "Copy outfit" sits on the lower third of the Map and Sound buttons. | Fixed at 3.6em from the top (`shell.html:180`), but the phone buttons are taller (`shell.html:87`). |
| 19 | `ui-phone-10-journal-island.jpg`; also `-badges`, `-files`, `-kit`, `-help` | Bottom | The journal is taller than the phone screen. It runs off the bottom with no border, fade or scroll hint, and its top covers the name panel. On the Island tab the ninth stamp is cut in half and its name is missing. | Panel has no height limit for a 390 px tall screen. A-54 is the desktop Badges tab. |
| 20 | `crown_atrium__arrive.jpg`, `crown_barracks__*.jpg`, `crown_turbine__arrive.jpg`; also `crown_vents`, `crown_hold`, `crown_shaft`, `crown_brig` | Centre, wall rail | A white glare streak sits on the wall rail at the same place on screen in every Stormcrown interior, and stays there when the camera pans. It reads as a smear on the lens. | Guess: highlight on the glossy rail of the shared hull wall (`islands/crown.js:512`), blown out by bloom. Same family as A-52 and B-50. |

## Low

| # | File | What is wrong |
| --- | --- | --- |
| 21 | `frost_camp__pan2408.jpg` | Butterhorn the yak stands with her head across the barn door and her back end behind the "Trail →" sign (`islands/frost.js:1306`). |
| 22 | `crown_vents__pan2408.jpg` | Two of the six wall charts are hidden behind the big vent pipe and two shelf boards (`islands/crown.js:1685`). |
| 23 | `hollow_crypt__arrive.jpg` | A pillar cuts the Lord Percival plaque ("Lord Per / Hollowm / 1801–18"); a stone block covers the last line of the next plaque. |
| 24 | `hollow_dock__arrive.jpg` | A flat white rectangle lies on the dock boards under the player (not sure what it is); a bollard hides his shoes. |
| 25 | `hollow_tower__pan1350.jpg` | Blown-out white streak on the bell. |
| 26 | `tangle_guild__arrive.jpg` | The pendulum hangs from a short bar that is attached to nothing. |
| 27 | `tangle_river__arrive.jpg` | Blue cabinet with a blank pale panel (uncertain; may be meant). |
| 28 | `volt_roofs__pan1100.jpg` | The dog's "Shinies!" bubble is partly under "Copy outfit" (uncertain; the button may be a capture leftover). |
| 29 | `volt_chase__pan2300.jpg`, `colo_cliffs__pan2064.jpg`, `colo_seacave__pan1425.jpg` | Searchlight, lighthouse beam and cave light shafts are hard-edged pale slabs. Same family as B-30. |
| 30 | `volt_hall__arrive.jpg` | "Read: Portrait" covers the top of the portrait it points at. |
| 31 | `volt_gym__arrive.jpg` | Training cones stand in front of the coach's legs. |
| 32 | `volt_academy__pan1200.jpg` | White glare blob over the T of "TRAINING DOME". |
| 33 | `volt_tramyard__arrive.jpg`, `__pan1425.jpg` | The crane magnet and its post hang in front of the "VOLT CITY TRAMWAYS" neon. |
| 34 | `volt_harbor__arrive.jpg` | A lamp's glow covers the T of "FISH MARKET". |
| 35 | `frost_station1__arrive.jpg` | The player arrives directly in front of the door label, which then reads "…mit". |
| 36 | `frost_gear__arrive.jpg` | Bodil's ratings board: the last row loses its first letter at the board edge ("ocks") and sits under the Exit prompt; the rating marks are too small to read. |
| 37 | `frost_cave__arrive.jpg`, `__pan1300.jpg`, `__pan2236.jpg` | A white bar sticks up above the top-left corner of the ice block. |
| 38 | `frost_camp__arrive.jpg` | "Go in: The Toasty Mitten" touches the player's hair at arrival. |
| 39 | `moss_workshop__arrive.jpg` | The player arrives in an unlit corner; his body is nearly black. |
| 40 | `moss_river__pan2322.jpg` | A thin vertical hairline runs from the top of the picture to mid-height at x ≈ 770. |
| 41 | `moss_village__arrive.jpg`, `colo_stormstair__arrive.jpg` | The player arrives overlapping the left end of a signboard ("← Landing", "Storm Stair"). |
| 42 | `crown_storm__arrive.jpg` | A large blown-out white patch on the deck right of the pedestal swallows a small platform. |
| 43 | `colo_oracle__arrive.jpg` | The gong stands in front of the left mural and its caption. |
| 44 | `colo_cliffs__pan1200.jpg`, `__pan2064.jpg` | A stone ledge is mounted straight across the lighthouse's blue door. |
| 45 | `colo_steps__pan2200.jpg` | Two short column stubs hang in mid-air (uncertain; may be moving platforms). |
| 46 | Phone: `ui-phone-10-journal-*.jpg`, `ui-phone-15-map.jpg`, `ui-phone-20-portrait.jpg` | The journal changes width from tab to tab, so the tab row shifts sideways under the finger. The "Uncharted (storm)" map label is cut by the bottom of the frame. In portrait the fourth top button wraps to a second row. |

## Phone layout summary

- **Works:** the title card, comic, speech bubble, choices, note, backpack, map, island card and coin toast all fit at 844×390. The upright picture shows "Turn your phone sideways for a bigger view." The title hint uses touch wording.
- **Problems:** 3 (targets and text too small), 18 ("Copy outfit" on the top buttons), 19 (journal cut off), 46.
- **Earlier findings now confirmed in the real phone layout:** A-57 (the Powers heading still says "PRESS Q TO USE" and the Controls tab starts with ten rows of keyboard keys; "Mouse or touch" is below the fold), A-29 and A-34 (caption and off-screen speaker box over the name panel), A-31 (empty-closet text in a narrow column), A-33 (island card headline cut), A-32 (pet names edge to edge).
- **Not checked:** the shop panel and the real item toast.

## Patterns (one cause, many scenes)

1. **Props between the player and the camera at an arrival spot** (1, 2, 7, 14; plus B-01, B-07). Checking every exit and door `spawn` against solid meshes in front of the walking line would catch all of them.
2. **Prompts and exit labels on top of each other, the player or the top bar** (9, 13, 15, 30, 38). The prompt, the exit arrow and the top bar are each placed without knowing about the others. The newer code handles the top bar and the player's face; it does not handle the exit arrow.
3. **"Go in" and "Read" prompts with nothing built** (4, 5; B-25 to B-27). `crown_vents__arrive` also shows no sign where the "Vent Warning" hotspot is, which confirms the guess in B-27.
4. **Signs hidden or cut** (8, 10, 16, 17, 23, 33, 34, 35, 36). Same family as pattern 1 in A and pattern 2 in B.
5. **Bloom on bright or glossy things** (6, 12, 20, 25, 32, 42).
6. **Phone:** only the four top buttons were resized for touch (3, 18, 19).

## Withdrawn

- **A-37** (`moss_village`, Bodie's face too dark to read): the old picture caught him mid-blink. In `moss_village__arrive.jpg` his eyes are open and the face reads fine. It is dim, not broken.
- **A-20, the "half hidden behind a pine tree" part only:** in `frost_avalanche__arrive.jpg` Flurry floats in the open beside the player. The tree overlap came from where the player had been dropped. The prompt part of A-20 stands (it now sits under the name panel).

Rechecked and still there, not withdrawn: B-01 (now at the real arrival spot), B-04, B-05, B-06, B-07, B-12, B-26, B-29, B-30, B-45 to B-50, A-17, A-19, A-35, A-36, A-38 to A-42, A-60. B-08 now shows on Tavia instead of the player, which fits its cause (whoever stands in front of the sun). Not rechecked because the player is no longer placed there: B-02, B-03, B-09, B-10, A-11, A-14.

## Files not got through

None. All 282 pictures were opened at full size.
