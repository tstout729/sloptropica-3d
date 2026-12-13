# Driftwind Isles: verification of graphic fixes, share 1 (hub, cove, moss, frost, comet + interface)

Report only. Nothing in the project was edited and no browser or screenshot script was run.

- **Judged from:** the final-build pictures in `/tmp/qa/final-scenes`, `/tmp/qa/final-ui` and `/tmp/qa/final-play`.
- **Findings checked:** 60 high and medium findings from reports A, C and D that belong to these five islands or the interface.
- **Result:** 46 fixed, 3 not fixed, 5 partly fixed, 5 cannot tell (3 wholly, 2 for one part), 1 withdrawn earlier as not a bug.
- **Newly broken or newly seen:** 6, listed after the table.
- **Crops:** `/tmp/qa/issues/V1-<number>-<scene>.jpg`.

## Not fixed (3)

| Finding | What still shows | Picture | Crop |
| --- | --- | --- | --- |
| **C-8 (high)** Comet platform: using the train door puts the player's head on the conductor's | Still there. At the Lounge Car door the player's head covers about 40% of the conductor's and their bodies overlap. The conductor moved 40 left, which was not enough. | `play-comet-20.jpg` | `V1-6-comet_platform.jpg` (left old, right new) |
| **C-14** Walking past people still covers their heads | Still there. The player's head covers half of Dockhand Rudy's face while the "Talk" prompt shows. | `play-cove-23.jpg` | `V1-3-cove_dock.jpg` |
| **A-43** Glowmoss fireflies are soft squares | Still square in every Glowmoss picture, scenes and robot play alike. The fixer's report says the engine fixed this; the final build does not show it. | `moss_landing__arrive.jpg`, `moss_crossroads__pan1892.jpg` | `V1-2-moss_fireflies.jpg` |

## Partly fixed (5)

| Finding | Fixed | Still wrong | Picture | Crop |
| --- | --- | --- | --- | --- |
| **C-9 (high)** Photo card pops up on top of speech | Hub: the card now sits at the top right, clear of Captain Wren's line. | Frost: the card still covers the end of Flurry's first line ("FOREVER SNOW D…"). Cove: it covers the right end of the narration box in the opening scene. | `play-hub-06.jpg`, `play-frost-03.jpg`, `play-cove-03.jpg` | `V1-9-frost_crash.jpg`, `V1-4-cove_dock.jpg` |
| **D-3 (high)** Phone windows drawn too small | Clearly bigger and readable. Measured: option pills about 28 px tall (were 18 to 19), tabs and Close/Use/Combine about 25 px (were 18 to 20), colour dots about 19 px with 6 px gaps (were 14 with 4), body text about 15 px (was 11). | Every control is still well under the 44 px a finger needs (red square in the crop). | `ui-phone-02-creator-face.jpg`, `ui-phone-09-bag.jpg`, `ui-phone-10-journal-*.jpg` | `V1-8-ui-phone-02-creator-face.jpg` |
| **D-19** Phone journal runs off the screen | A shade along the bottom now shows there is more to scroll. | The journal still spills over the name panel and three of the four top buttons, and its width still changes from tab to tab (D-46). | `ui-phone-10-journal-island.jpg`, `-badges`, `-files` | none |
| **A-33** Island card headline cut off | "STUCK AT 12:00!" is no longer cut by the top edge. | A gull is drawn across the "00", so it reads "12:▮▮!". The card also became taller than the screen (see newly broken 3). | `ui-desk-17-island-card.jpg`, `ui-phone-17-island-card.jpg` | `V1-7-ui-desk-17-island-card.jpg` |
| **C-22** Glowmoss glowing emblems drawn over the player | The cart badge's glow is smaller. | The badge still shows over the player's side when he stands in front of Buffo's cart. The snail part could not be judged: no picture has the player beside Sir Trundle. | `play-moss-22.jpg` | `V1-11-moss_village.jpg` |

## Every high and medium finding

Scene pictures are in `/tmp/qa/final-scenes/`, interface in `/tmp/qa/final-ui/`, robot play in `/tmp/qa/final-play/`.

### Report A

| Finding | Level | Verdict | Judged from | Note |
| --- | --- | --- | --- | --- |
| A-5 Cove arch reads "IDEWHISTLE COV" | high | Fixed | `cove_dock__arrive.jpg` | Full name follows the arch. |
| A-11 Marnie walks through Minna | high | Fixed | `frost_camp__arrive.jpg` | She now turns back beside Minna. At that turn their heads just touch. |
| A-14 Player and Professor on the same spot in the gondola | high | **Cannot tell** | `frost_ride__arrive.jpg`, `__pan504`, `__pan1800` | The gondola is empty in all three. Needs a picture taken during the ride with both aboard. |
| A-21 Player hidden behind the kitchen counter | high | Fixed | `comet_dining__pan1892.jpg` | Judged from the layout: the worktop is now behind the chef, who stands on the walking lane. The player is not in the frame. |
| A-35 Glowmoss signpost drawn twice | high | Fixed | `moss_crossroads__arrive.jpg` | Four clean boards. See newly broken 4 for the exit label over the top board. |
| A-1 Hub signpost "← Main" | medium | Fixed | `hub_main__pan2150.jpg` | |
| A-2 Chart-shop keeper hidden by counter | medium | Fixed | `hub_charts__arrive.jpg` | Visible from the chest up. |
| A-3 Rail across HIGH SCORES; prompt on cabinet title | medium | Fixed (rail); **cannot tell** (prompt) | `hub_nest__pan960.jpg` | No picture has the player at the cabinet, so no prompt is shown. |
| A-4 Pet-shop keeper standing in the pet bed | medium | Fixed | `hub_pets__arrive.jpg` | She stands beside the bed. |
| A-6 HARBORMASTER sign under the eave | medium | Fixed | `cove_dock__arrive.jpg` | |
| A-8 Prompt covers the player's face in the clocktower | medium | **Cannot tell** | `cove_tower__arrive.jpg` | No prompt in the picture. Needs the player standing on the boot prints (x about 550). |
| A-9 Cat's ears float | medium | Fixed | `cove_bakery__arrive.jpg`, `cove_roofs__pan1700.jpg` | |
| A-10 Bakery shelf brackets | medium | Fixed | `cove_bakery__arrive.jpg` | |
| A-45 BOATHOUSE sign cut by the stove pipe | medium | Fixed | `cove_light__arrive.jpg` | |
| A-12 "G'S CLIMBING SUPPLY" | medium | Fixed | `frost_camp__pan1400.jpg` | |
| A-13 "TERHORN" | medium | Fixed | `frost_camp__pan2408.jpg` | |
| A-15 "CABLE CAR" under the eave | medium | Fixed | `frost_cablebase__arrive.jpg` | |
| A-16 "ppery!" | medium | Fixed | `frost_trail__arrive.jpg`, `__pan1050` | |
| A-17 Window over the chalkboard | medium | Fixed | `frost_workshop__arrive.jpg` | |
| A-18 Dark square behind the porthole | medium | Fixed | `frost_shaft__pan300.jpg` | Only the upper half of the ring is in the frame; no corners show there. |
| A-19 "UPDRAFT CUP" under the flags | medium | Fixed | `frost_crevasse__pan2580.jpg` | |
| A-20 Flurry behind a pine; prompt at the top | medium | Fixed | `frost_avalanche__arrive.jpg` | Prompt now sits just under the name panel. |
| A-23 Ticket clerk hidden by the counter | medium | Fixed | `comet_platform__arrive.jpg`, `play-comet-09.jpg` | |
| A-25 "WARDROBE HEAVY!" cut | medium | Fixed | `comet_baggage__pan280.jpg`, `__pan1000` | |
| A-26 Caboose map names cut | medium | Fixed | `comet_caboose__pan350.jpg` | |
| A-27 Player washed out at the Lanternfall station door | medium | **Cannot tell** | `comet_lanternfall__arrive.jpg`, `__pan322` | The player is never placed at the door. Needs the player at x about 322. The fixer also asked for this check on the real GPU. |
| A-28 "LOUN E" plate | medium | Fixed | `comet_roof__pan686.jpg` | |
| A-36 Glowmoss signs unreadable | medium | Fixed | `moss_village__arrive.jpg`, `moss_crossroads__pan1892.jpg`, `moss_river__arrive.jpg`, `moss_temple__arrive.jpg` | The garden's "Boing" sign got worse: newly broken 2. |
| A-37 Bodie's face too dark | medium | Withdrawn by report D | `moss_village__arrive.jpg` | Reads fine. |
| A-38 Black square behind the cave arch | medium | Fixed | `moss_crossroads__pan1892.jpg` | |
| A-39 Waterfall is a flat rectangle | medium | Fixed | `moss_river__pan2322.jpg` | |
| A-40 Hideout posters cut | medium | Fixed | `moss_hideout__arrive.jpg` | |
| A-41 Mural clue behind the gold ring | medium | Fixed | `moss_observatory__arrive.jpg` | |
| A-42 Glow blob over the Kitefish's face | medium | Fixed | `moss_landing__arrive.jpg`, `play-moss-02.jpg` | |
| A-43 Fireflies are squares | medium | **Not fixed** | `moss_landing__arrive.jpg` | `V1-2` |
| A-29 Caption box overlaps the name panel | medium | Fixed | `ui-desk-07-caption.jpg`, `ui-phone-07-caption.jpg` | |
| A-34 Off-screen speaker box overlaps the name panel | medium | Fixed | `ui-desk-18-shop-talk.jpg`, `ui-phone-18-shop-talk.jpg` | |
| A-31 Empty-closet message in a narrow column | medium | Fixed | `ui-desk-11-closet.jpg`, `ui-phone-11-closet.jpg` | |
| A-33 Island card headline cut | medium | **Partly** | `ui-desk-17-island-card.jpg` | `V1-7` |

### Report C

| Finding | Level | Verdict | Judged from | Note |
| --- | --- | --- | --- | --- |
| C-2 Harbormaster inside the barrel stack | high | Fixed | `play-cove-07.jpg` to `-10` | He stands clear, right of the barrels. |
| C-3 Player disappears into the snowdrift | high | Fixed | `play-frost-06.jpg`, `-07`, `-11` | Whole body in front of the drift; prompt above his head. |
| C-4 Player inside the ticket counter | high | Fixed | `play-comet-07.jpg` to `-11`, `-25` | |
| C-8 Door use puts the player's head on the conductor's | high | **Not fixed** | `play-comet-20.jpg` | `V1-6` |
| C-9 Photo card over speech | high | **Partly** | `play-hub-06.jpg`, `play-frost-03.jpg`, `play-cove-03.jpg` | `V1-9`, `V1-4` |
| C-12 Goal panel covers the narration box | medium | Fixed | `play-cove-01.jpg`, `-02`, `play-comet-02.jpg`, `-10` | |
| C-13 "New quest" notice on the narration box | medium | Fixed | `play-moss-06.jpg`, `play-hub-06.jpg` | The notice now shows at the bottom. |
| C-14 Walking past people covers their heads | medium | **Not fixed** | `play-cove-23.jpg` | `V1-3` |
| C-16 Ticket clerk's face washed out | medium | Fixed | `play-comet-09.jpg`, `-25` | |
| C-20 Near-side props hide the player | medium | Fixed (hub crate); **cannot tell** (Cove BOOTS crate) | `play-hub-19.jpg`; `cove_square__arrive.jpg` | Hub: the player stands in front of the crate. Cove: the robot never left the dock, and the square picture has no player near the crate. See newly broken 1 for the hub crate's colour. |
| C-22 Glowing emblems over the player | medium | **Partly** | `play-moss-22.jpg` | `V1-11` |

### Report D

| Finding | Level | Verdict | Judged from | Note |
| --- | --- | --- | --- | --- |
| D-2 Arrive at the pond behind the hollow log | high | Fixed | `moss_pond__arrive.jpg` | Whole body visible. The log's secret is still collected the moment he arrives ("Secret found! 1 of 12"), which the fixer left as a gameplay question. |
| D-3 Phone windows too small | high | **Partly** | `ui-phone-02-creator-face.jpg` | `V1-8` |
| D-9 Control Room prompt under the top buttons | medium | Fixed | `frost_shaft__arrive.jpg` | |
| D-10 "← Yeti's Pas:" | medium | Fixed | `frost_cablebase__arrive.jpg` | |
| D-11 Auntie Eightknit navy on black | medium | Fixed | `moss_grotto__pan1100.jpg` | |
| D-12 Player washed out at the foxfire arrival | medium | Fixed | `moss_foxfire__arrive.jpg` | |
| D-13 Exit arrow on the player's face (frost part) | medium | Fixed | `frost_crevasse__arrive.jpg` | |
| D-14 Mushroom over the player in the hideout | medium | Fixed | `moss_hideout__arrive.jpg` | His face is still pale from the room's glow there, as before. |
| D-18 "Copy outfit" on the phone's top buttons | medium | Fixed | `ui-phone-06-bubble.jpg`, `-07`, `-08` | It now sits below the buttons. See "could not tell" 6. |
| D-19 Phone journal runs off the screen | medium | **Partly** | `ui-phone-10-journal-island.jpg` | |

## Newly broken or newly seen

1. **Hub dock: the pushed crate turns flat purple.** After the FRAGILE crate is pushed to the dock exit it loses its wood colour, and an envelope shows through it. Likely the hidden letter's glow (`hub.js:1525`, x 1660) drawn in front of the crate. `play-hub-21.jpg` to `-26`. Crop: `V1-1-hub_dock.jpg` (left before the push, right after).
2. **Glowmoss garden: the "Boing ↑" sign is now nearly unreadable.** Pale letters on a pale glowing board, where it was dark on dark pink before, and Pillowpuff now stands right in front of it. `moss_garden__arrive.jpg`, `play-moss-25.jpg`. Crop: `V1-5-moss_garden.jpg` (left old, right new).
3. **Island card is taller than the screen.** On desktop the second line of the story is cut by the bottom shade, the "Land" button is out of view, and the map label "Uncharted (storm)" shows under the card's edge. On the phone the card ends at the tagline. The card picture is now shown whole (`shell.html:267`), which made it taller. `ui-desk-17-island-card.jpg`, `ui-phone-17-island-card.jpg`. Crop: `V1-7-ui-desk-17-island-card.jpg`.
4. **Glowmoss crossroads: the exit label lies across the new top board.** "Hollowbough Village" covers the G of "Garden" where the player arrives. `moss_crossroads__arrive.jpg`. Crop: `V1-10-moss_crossroads.jpg`.
5. **Lanternfall arrival: the player lands wedged between two passengers.** His head touches the girl on his left and Conductor Bellweather on his right. Not in the earlier reports, so it may be older than the fixes. `comet_lanternfall__arrive.jpg`. Crop: `V1-12-comet_lanternfall.jpg`.
6. **Phone creator: the bigger window pushes "Set sail" and "Save look" off the bottom.** "Surprise me" is cut by the shade and the last rows need a scroll. The shade does hint at it. `ui-phone-02-creator-face.jpg`, `-03`, `-12`. Crop: `V1-13-ui-phone-03-creator-clothes.jpg`.

No prop was found floating or cut off after being moved, and no counter or door was out of line, in the five islands.

## Could not tell

1. **A-14 gondola seat (high):** the ride was never photographed with anyone aboard.
2. **A-8 clocktower prompt:** needs the player on the boot prints.
3. **A-27 Lanternfall station door:** needs the player at the door.
4. **A-3 arcade prompt** and **C-20 Cove BOOTS crate:** no picture has the player at either spot.
5. **C-22 snail:** it now sits behind a log (`moss_crossroads__arrive.jpg`), but no picture has the player talking to it.
6. **"Copy outfit" on top of "Close" in phone windows** (`ui-phone-09-bag.jpg`, `ui-phone-10-journal-badges.jpg`, crop `V1-14-ui-phone-copy-outfit.jpg`). Report A found the capture script leaves this button showing, and the bag and journal cannot open during a conversation (`ui.js:185`, `223`). So this is probably not a game fault, but a note or puzzle opened mid-conversation on a phone would have the same overlap. Worth one manual check.
7. **Thornwater Rapids:** all four `moss_rapids` pictures still show the Root Workshop.
8. **Frost Storm Core arrival:** the player is not in `frost_core__arrive.jpg`.
9. **Shop window and the real item toast:** `ui-*-19-shop.jpg` show a coin toast, not the shop, and `ui-*-14` uses a mismatched test item. Same gap as before.

## Low findings still present (seen in passing)

- A-56: the comic panel sits alone at the left of a wide empty box (`ui-desk-04-comic.jpg`, `ui-phone-04-comic.jpg`).
- A-32: long pet names fill their buttons edge to edge (`ui-desk-10-journal-kit.jpg`).
- A-55: "Uncharted (3 stamps)" still sits between Glowmoss and the harbor (`ui-desk-15-map.jpg`). "Storm Clouds" has moved clear.
- D-46: the phone journal changes width per tab; "Uncharted (storm)" is cut by the bottom of the phone map; in portrait the fourth top button wraps to a second row (`ui-phone-20-portrait.jpg`).
- A-52: glare on the piano top and the cab's chamber rim (`comet_lounge__pan280.jpg`, `comet_cab__arrive.jpg`).
- C-23: the player is half off the screen edge at a scene's end (`play-comet-22.jpg`).
- A-58: a coin half under the name panel (`moss_village__pan1350.jpg`).
- D-40: the thin vertical hairline at Lilypad Run (`moss_river__pan2322.jpg`).
- A white glare streak on the wall rail in the frost shaft (`frost_shaft__arrive.jpg`), as before.
- Glowmoss landing: a coin floats at the player's waist through his talk with Tansy (`play-moss-06.jpg` to `-12`).

## What I looked at

- All 163 scene pictures for the five islands and all 49 interface pictures, at full size.
- All 27 robot-play pictures for hub, cove, moss and comet at full size.
- Frost play: 9 of 27 at full size (`03` to `08`, `11`, `12`, `21`). The other 18 are the robot pacing between the crash and the drift and were checked on an overview sheet only.
