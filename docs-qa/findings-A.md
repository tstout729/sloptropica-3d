# Driftwind Isles visual QA — share A (hub, cove, moss, frost, comet + interface)

Report only. Nothing in the project was edited.

- Looked at: all 160 scene pictures (`hub_`, `cove_`, `moss_`, `frost_`, `comet_`) and all 49 interface pictures, each at full size, with 100% or larger crops of anything suspicious.
- Findings: **5 high, 34 medium, 23 low.**
- Crops of every high and medium finding: `/tmp/qa/issues/A-<number>-<scene>.jpg` (the number in the tables below is the crop number).
- Read the "Not real bugs" section first: several things in these pictures come from how they were taken, and they limit what could be checked.

## Not real bugs — caused by how the pictures were taken

| What you see | Why | What it means for coverage |
| --- | --- | --- |
| The player is missing from `frost_crash`, `frost_workshop`, `frost_avalanche`, `frost_crevasse`, `frost_updraft`, `frost_core` and **every** moss picture (about 50 pictures) | The crash cutscene puts the player "aboard the Kitefish", which hides the player model (`frost.js:6706`, `story.js:387`). The capture script cancels the cutscene before the step that brings the player back (`frost.js:6714`), and nothing else clears it. Confirmed by replaying the capture order locally (`/tmp/qa/work-A/t/seq.out`); jumping straight to a moss scene shows the player (`/tmp/qa/work-A/t/direct.jpg`). | Player-against-scenery checks (feet on ground, hidden behind props, size next to doors) were **not possible** on moss and those six frost scenes. They need a retake. |
| `moss_rapids` x3 show Buffo's Hideaway | The rapids scene sends a fresh save back to the hideaway (`moss.js:6204`). | Thornwater Rapids was **not covered**. |
| `moss_hideout__1200`, `moss_river__1350` are a dark screen with a small round window | The normal circle scene change, caught half closed (player dropped into water). | Those two spots not judged. |
| Player missing in `cove_flats__364`, `cove_wreck__450` | Hit by a crab; caught on the "hurt blink" frame. | Not judged. |
| White haze at the player's feet (comet lounge, roof, claw) | Landing dust puff from being dropped into the scene (`engine.js:297`). | Not a bug. |
| "Copy outfit" button showing with no conversation open (all cove pictures, most interface pictures, over the Backpack and Journal) | The scripts clear the conversation without telling the button (`ui.js:43`). | Not judged. Worth one manual check that it hides when a panel opens mid-conversation. |
| All `ui-phone-*` pictures look like the desktop layout shrunk; `ui-phone-20-portrait` is a tiny strip with no "turn your phone" hint | The capture page has no `<meta name="viewport">` (the published page does), so the phone browser laid the page out 980px wide. The phone-only button layout and the rotate hint (`main.js:22`) never switched on. | The **real phone layout was not covered**. Retake with the viewport tag. |
| Blank icon slot in the "New item" toast (`ui-*-14`) | The test passed an item name; the game passes the item itself (`engine.js:49`). | Item toast icon not covered. |
| Player standing inside tables, walls, other characters in many pictures | The script drops the player at fixed x positions. | Ignored unless the scene itself places the characters. |

## High

| # | File | Where | What is wrong | Likely cause |
| --- | --- | --- | --- | --- |
| 14 | `frost_ride__504.jpg`, `frost_ride__1800.jpg` | Inside the red gondola, centre | The player and Professor Thistlecog stand on the same spot; their heads overlap by about a third. Same kind of bug the owner found. The scene puts both there (both pictures are the same view). | Ride scene seats the player and the Professor at nearly the same x. |
| 11 | `frost_camp__1400.jpg` | Left of the climbing shop, beside the snowman | Marnie walks straight through Minna: two heads and bodies merged into one. | Marnie wanders x 480–1720 (`frost.js:1302`); Minna stands at 1300 (`frost.js:1296`), the Professor at 620, the snowman at 1220. |
| 21 | `comet_dining__1892.jpg` | Kitchen end of the Dining Car, lower right | The player is hidden behind the kitchen counter up to the chin, head next to Chef Lumpkin's. This is the only way to the next car, so the player walks about 400px with only a head showing. A white glare streak also lies along the counter top. | Counter is built in front of the walking lane (`comet.js:4643`, z 70; the player walks at z 12). |
| 35 | `moss_crossroads__308.jpg` | Signpost, lower left | The signpost is drawn twice: three bright blank arrow boards sit in front of three near-black boards that carry the words (Garden / Pond / Cave), which are mostly hidden. | The actor's flat 2D drawing (`moss.js:1858`) shows on top of the 3D sign (`moss.js:4645-4646`). |
| 5 | `cove_dock__308.jpg` | Welcome arch, top centre-left | The island name on the arch is cut off at both ends: reads "IDEWHISTLE COV". First thing seen on island 1. | Text is wider than its 170px strip (`cove.js:3693`). |

## Medium

| # | File | Where | What is wrong | Likely cause |
| --- | --- | --- | --- | --- |
| 1 | `hub_main__2150.jpg` | Signpost, right | Lower board "← Main Street": the post runs in front of the words and the right end is buried in the hillside; reads "← Main". | |
| 2 | `hub_charts__480.jpg` | Counter, right | The chart-shop keeper is hidden behind the counter: only a hat and the tops of the eyes show, and a book covers the rest. | Counter taller than the character's face. |
| 3 | `hub_nest__960.jpg` | Arcade cabinet, right | A horizontal rail crosses the HIGH SCORES board and hides a score row; the "Play: Crate Stack" prompt overlaps the cabinet title. | |
| 4 | `hub_pets__480.jpg` | Left of centre, floor | The pet-shop keeper stands inside the wooden pet bed, with the grey pet overlapping her legs. | |
| 6 | `cove_dock__308.jpg` | Harbormaster hut | The top half of the "HARBORMASTER" sign is hidden under the roof eave. | `cove.js:3701` |
| 8 | `cove_tower__550.jpg` | Centre | The prompt "Look at: Muddy Boot Prints" covers the player's face. | Prompt is placed above a target that lies at the player's feet. |
| 9 | `cove_bakery__480.jpg`, `cove_roofs__1700.jpg` (crop 9b) | Sleeping cat | The cat's ears are two loose orange cones floating above the body. | `cove.js:3627` (ears set higher than the head). |
| 10 | `cove_bakery__480.jpg` | Both bread shelves | The iron shelf brackets poke up through the shelf boards, and the long lower bars hang across the wall and the "HOME IS WHERE THE TIDE IS" picture. | `cove.js:4497` (bar length grows with the room depth). |
| 45 | `cove_light__480.jpg` | Lower right, by the stove | The "BOATHOUSE" door sign is cut by the stove pipe: reads "BOAT  USE". | |
| 12 | `frost_camp__1400.jpg` | Climbing shop gable | Shop sign reads "G'S CLIMBING SUPPLY": "CRA" is hidden behind the sloping roof beam. | |
| 13 | `frost_camp__2408.jpg` | Above the red barn | The yak's name sign reads "TERHORN"; the barn hides the start and an eave crosses the second line. | `frost.js:1306` |
| 15 | `frost_cablebase__375.jpg`, `__1125.jpg` | Station front | The top of the "CABLE CAR" sign is hidden under the eave and icicles. | |
| 16 | `frost_trail__350.jpg` | Left of centre | The "Slippery!" sign is half behind the rock ledge: reads "ppery!". | |
| 17 | `frost_workshop__550.jpg` | Back wall | The window overlaps the chalkboard and hides its heading (only "?!!" shows). | |
| 18 | `frost_shaft__300.jpg`, `__900.jpg` | Round porthole | A dark square behind the porthole sticks out past the brass ring at the corners. | |
| 19 | `frost_crevasse__2580.jpg` | Banner, centre | The "UPDRAFT CUP" title is covered by the bunting flags hanging in front of it. | `frost.js:7952` |
| 20 | `frost_avalanche__602.jpg` | Centre | Flurry (someone you talk to) is half hidden behind a pine tree; the tree has ragged black bands under each tier; the prompt floats far above at the top of the screen. | |
| 23 | `comet_platform__420.jpg` | Ticket booth, right | The ticket clerk is hidden behind the booth counter: only hair and glasses show. | Same as #2. |
| 25 | `comet_baggage__280.jpg`, `__1000.jpg` | Wardrobe label | "WARDROBE HEAVY!": the first line is wider than the paper; W and E are cut off. | |
| 26 | `comet_caboose__350.jpg` | Wall route map | Place names cut at the map edges: "LANTERNFAL", and the F of "FOGMOOR". | |
| 27 | `comet_lanternfall__322.jpg` | Station door, left | The player is washed out by the window glow (hair, skin and shirt turn pale and hazy). | Glow is drawn over the character. |
| 28 | `comet_roof__686.jpg` | Car side, lower centre | The "LOUNGE" name plate sits across two windows and a curtain strip is drawn over the G ("LOUN E"). | |
| 36 | `moss_village__450.jpg`, `moss_village__1350.jpg`, `moss_landing__1275.jpg`, `moss_crossroads__1892.jpg`, `moss_river__378.jpg`, `moss_temple__475.jpg` | Every wooden sign | Signs cannot be read: dark ink on boards that render almost black ("Crossroads →", "← Landing", "Village →", "Webhollow", "← Pond", "← River", and the bistro roof sign). | `moss.js:3840` (dark ink, boards get no light). |
| 37 | `moss_village__450.jpg` | Lower left | Bodie's face is too dark to read: only two thin eyelid lines show. | |
| 38 | `moss_crossroads__1892.jpg` | Cave arch, centre | A flat black square behind the stone arch sticks out past the stones at the top corners. | |
| 39 | `moss_river__2322.jpg` | Right | The waterfall is a flat blue rectangle with a straight left edge and flat top, and a hard-edged grey box of mist at its foot. | |
| 40 | `moss_hideout__400.jpg` (and the three `moss_rapids` pictures) | Wall posters | Red "SIPHON HERE!" loses its first and last letters at the paper edges; the blueprint's "ENGINE" label starts on the edge and its lower-left corner is a ragged wedge. | |
| 41 | `moss_observatory__375.jpg`, `__1125.jpg` | Mural | The clue text ("grows from the right / shrinks from the right") is partly hidden behind the gold moon ring. | |
| 42 | `moss_landing__425.jpg` | Kitefish, left | The headlamp glow is a white-yellow blob covering the Kitefish's whole face. | |
| 43 | All moss pictures (crop from `moss_landing__425.jpg`) | Everywhere | Fireflies and glow dots are soft squares, not round. | |
| 29 | `ui-desk-07-caption.jpg` (also `ui-phone-07`) | Top left | The narration caption box overlaps the corner of the name/goal panel. | Panel grows wide with a long goal line. |
| 34 | `ui-desk-18-shop-talk.jpg` (also `ui-phone-18`) | Top left | The speech box used when the speaker is not on screen overlaps the name/goal panel: "CAPTAIN" is hidden under the panel and the box edge runs through the goal line. Seen because the test changed scene mid-conversation, but the same box is used for any off-screen speaker. | |
| 31 | `ui-desk-11-closet.jpg` (also `ui-phone-11`) | Closet panel | The empty-closet message is squeezed into a narrow column of 8 short lines at the left of a wide panel. | The message sits in one outfit-card cell (`ui.js:290`). |
| 33 | `ui-desk-17-island-card.jpg` (also `ui-phone-17`) | Card picture | The headline "STUCK AT 12:00!" is cut off along the top edge of the card, with a cloud over the S. | |

## Low

| # | File | What is wrong |
| --- | --- | --- |
| 3b | `hub_charts__480.jpg` | A rail crosses the lower third of the wall map "THE DRIFTWIND ISLES". |
| 7 | `cove_flats__1300.jpg` | Boat name "LUCKY HADDOCK": tops of the first word shaved flat (`cove.js:4277`). |
| 24 | `comet_tender__450.jpg`, `comet_sleeper__1000.jpg` | Prompt sits on the player's hair (same cause as #8). |
| 32 | `ui-desk-10-journal-kit.jpg` | Long pet names fill their buttons edge to edge; rows uneven. |
| 46 | `cove_cliffs__364.jpg` | A small rock under the left ledge by the waterfall has rainbow stripes on it. |
| 47 | `cove_works__350.jpg` | Prompt "Look at: The Tide Bells" sits at the very top, touching the coin counter. |
| 48 | `frost_lodge__300.jpg` | Window light is a hard-edged white wedge across the fireplace. |
| 49 | `frost_pass__1720.jpg` | "Ice Cave" sign: last letter hidden by the arch rocks. |
| 50 | `frost_shaft__300.jpg` | Three blurry white square glints on the right-hand gear. |
| 51 | `frost_crash__*.jpg` | Name panel covers the Kitefish's nose. |
| 52 | Comet cars (`comet_lounge`, `comet_cab__325`, `comet_cabinA`, `comet_dining__1892`) | Blown-out white glare streaks on glossy tops (piano, bar, counter, chamber rim). |
| 53 | `comet_gangway__*.jpg` | Car sides are nearly pure black; the blue paint seen on the roof scene does not show. |
| 54 | `ui-desk-10-journal-badges.jpg` | Tall journal panel runs off the bottom with no edge or scroll hint. |
| 55 | `ui-desk-15-map.jpg`, `ui-desk-16-map-pick.jpg` | "Storm Clouds" and "Uncharted (3 stamps)" labels crowd the hub island. |
| 56 | `ui-desk-04-comic.jpg` | A single comic panel sits at the left of a wide empty box. |
| 57 | `ui-phone-10-journal-kit.jpg`, `-help.jpg` | Touch device still says "PRESS Q TO USE" and leads with keyboard controls (uncertain: phone layout was not active). |
| 58 | `moss_village__1350.jpg`, `moss_garden__1050.jpg` | A coin sits half under the name/goal panel. |
| 59 | `moss_grotto__308.jpg`, `__1892.jpg` | Middle rock ledge nearly invisible against the black cave; mirror glow is a white square. |
| 60 | `moss_burrow__*.jpg` | The two wall papers are full-bright white in a near-black room. |
| 61 | `moss_foxfire__*.jpg` | Glow hazes the whole play area nearly white; mushrooms lose their shape. |
| 62 | `hub_dock__425.jpg` | Cutscene bars cover half of the scene title at the bottom (uncertain: bars were mid-move). |
| 63 | `cove_market__336.jpg` | Fishmonger stands in front of the stall and hides the middle of its sign. |
| 64 | `hub_main__1250.jpg` | Two pigeons overlap the café character's legs. |

## Patterns (one cause, many scenes)

1. **Sign text hidden or cut** (16 findings: 1, 5, 6, 7, 12, 13, 15, 16, 19, 25, 26, 28, 33, 40, 41, 45). Either the words are wider than the board they are drawn on, or the sign sits behind a nearer roof, post, pipe or string of flags. Worth one sweep of every sign from the camera's side.
2. **Characters walking through standing characters** (11, 14). Same family as the owner's two bugs. Check every wandering character's range against where others stand.
3. **Shopkeepers hidden by their own counters** (2, 23, and the chef in 21). Counters are taller than a character's face.
4. **Prompt over the player's head** (8, 24) when the thing to look at is on the floor at the player's feet.
5. **Top boxes overlap the name/goal panel** (29, 34) once the goal line is long.
6. **Moss island**: dark unreadable signs (36), square fireflies (43), and a flat 2D drawing shown on top of a 3D model (35). Other moss actors that still have a 2D drawing should be checked for the same doubling.
7. **Cove cat model** (9): floating ears wherever the cat appears.
