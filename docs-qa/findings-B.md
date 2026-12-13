# Visual QA, share B: Hollowmoor, Voltage Bay, Colossus Cay, Tanglewatch, Stormcrown

Report only. Nothing in the project was changed.

- **Pictures:** 174 files (74 scenes) with the prefixes `hollow_`, `volt_`, `colo_`, `tangle_`, `crown_`. All were opened at full size, except `crown_gantry__1100.jpg`, which pixel statistics show is a flat navy frame.
- **Findings:** 50 in total: **5 high, 26 medium, 19 low.**
- **Crops:** one for every high and medium finding, in `/tmp/qa/issues/B-<number>-<scene>.jpg`.
- **Code references** are read-only best guesses at the cause. Paths are under `src/` in the project.

## Read this first: limits of these pictures

These are problems with how the pictures were taken, not game bugs. They limit what could be checked.

1. **The player is invisible in every `hollow_`, `tangle_` and `volt_` picture (110 pictures).** Only the round shadow shows. The Frostgear intro puts the player in an empty "aboard the Kitefish" form (`islands/frost.js:6688`) and removes it at the end of that cutscene. The capture script cancels cutscenes, so the form was never removed and carried into every later scene. Players cannot skip cutscenes, so this should not happen in real play. Consequence: in those three islands I could not check the player against scenery (standing inside props, feet on the ground, hidden behind things). The five high findings show that kind of bug is common, so those islands need a second pass with the player visible.
2. **Ten pictures were taken during a fade** because the player was dropped into a gap or onto a hazard:
   - Blank: `volt_roofs__1100`, `colo_steps__2200`, `crown_gantry__1100`.
   - Closing circle, little or nothing visible: `tangle_run__1800`, `volt_harbor__1050`, `crown_hold__1300`, `crown_shaft__400`, `tangle_river__1200`, `crown_collapse__742`, `crown_collapse__2650`.
3. **Camera stuck on a cancelled cutscene:**
   - `crown_pier` (all three) shows only the left 40% of the pier. Juno, the braziers and everything right of the Sail Loft were not seen.
   - `crown_vents` (all three) shows the same start platform. The rest of the Vent Run was not seen.
4. `crown_updraft__350` and `__1050`: the player was placed off the pier and is falling.
5. Chapter cards and "caught you" toasts across some pictures are leftovers of the same kind.

## High: obviously broken

| # | File | Where | What is wrong | Likely cause |
| --- | --- | --- | --- | --- |
| B-01 | `colo_stormtemple__450.jpg`, `colo_stormtemple__1350.jpg` | Centre, temple floor | The player is buried up to the neck in the temple floor. Only the head sticks out, and the coin next to him is half sunk too. | The marble steps are built higher than the walking line and reach in front of it: `colo3Steps(K, 900, 470, -150, 1700, 460, 3, 14)` at `islands/colossus.js:1825` (helper at `:329`). Top step is at y 428 against ground y 460, and its front edge is at z +56. |
| B-02 | `colo_village__1300.jpg` | Centre | The player stands inside the Fountain of Sefira. The rim hides the body and only the head shows above the water. | The basin is a cylinder of radius 110 centred at z −80, so it reaches z +30, across the walking line: `islands/colossus.js:853-854`. |
| B-03 | `crown_storm__1200.jpg`, `crown_storm__400.jpg` | Bottom right / bottom left | On the Storm Deck (the boss arena) the player shows only from the chest up. The legs are under the deck. | The deck disc `K.cyl({ x: 800, y: 470, z: -190, r: 1100, h: 30 })` at `islands/crown.js:2018` tops out at y 440, 20 px above the ground line (460), and is wide enough to pass in front of the player. |
| B-04 | `hollow_gate__1350.jpg` | Left of centre, right gate pillar | Ivy Hollowmoor stands inside the stone gate pillar. Only her face pokes out of the stone. This is where the player first meets her. | Ivy is at x 1250 (`islands/hollow.js:974`). The right pillar is a 60×60 box at the same x, z −20 (`islands/hollow.js:992`). |
| B-05 | `volt_chase__644.jpg`, `volt_chase__2300.jpg` | Upper right | Headmaster Gallant hangs under the escape drone with the top of his head pushed into the drone's belly. A flat pink disc (the drone's lamp) sits on his chin and the tow rope runs down through his body. | `gl.y = dr.y + 70` at `islands/volt.js:908` puts his feet only 70 px below the drone's centre. The rope ring he should hang from is about 150 px down (drone model `islands/volt.js:1398-1407`, scaled 1.3 at `:1726`). |

## Medium: noticeable once seen

| # | File | Where | What is wrong | Likely cause |
| --- | --- | --- | --- | --- |
| B-06 | `colo_giant__350.jpg` | Whole picture | The wide "reveal" view of the Warden is completely out of focus, including the ledges and ladders the player climbs. | `colo3CamPull` moves the camera back to 3.8× its normal distance (`islands/colossus.js:1867-1871`) but the depth blur's focus distance is fixed at the normal camera distance (`core/r3d.js:708`, applied at `:726`), so the play area counts as far background. The same helper is used on the Shoulders (`:2104`). My inference, not checked: the souvenir photo taken at this moment (`:1923`) is blurred too. |
| B-07 | `volt_academy__400.jpg` | Lower left | Zippy's body is hidden behind a flower pot in the foreground. Only his head shows over the bush and the "Talk: Zippy" prompt points at a pot. | Planter at x 380, z +150 (`islands/volt.js:1528`) directly in front of Zippy at x 360 (`islands/volt.js:389`). |
| B-08 | `colo_shoulders__1200.jpg` | Right shoulder | The player, standing in front of the sun, is washed out to a pale see-through ghost. Tavia next to him looks normal. | Guess: the sun is drawn at 1.8× white with two additive halos (`core/r3d.js:925-930`) and its bloom spills over whoever stands in front of it. |
| B-09 | `colo_village__2236.jpg` | Bottom centre | The "Terrace Stair ↑" signboard stands in front of the walking line. The board hides the top of the player's head and its post cuts down across his body. | Sign placed at z +40: `islands/colossus.js:850`. |
| B-10 | `colo_terraces__450.jpg`, `colo_stormstair__400.jpg` | Centre | The top of the player's head is sliced off by the stone ledge above when standing under it. | Terrace ledges have a front lip at z +34 hanging 40 px below the ledge (`islands/colossus.js:915`); the ledge is 130 px above the ground (`:919`). The storm stair's first slab is 120 px above the floor (`:1742`). |
| B-11 | `hollow_seance__1050.jpg` | Centre | Lord Percival's portrait is half covered by the dark curtain. The left half of his face is hidden. The portrait matters to the story. | Curtain box at x 1020, z −215 (`islands/hollow.js:1507`) stands in front of the portrait at x 1000–1120, z −220 (`:1492-1493`). |
| B-12 | `hollow_seance__350.jpg` | Centre, in the big mirror | A hard-edged glowing white square sits in the lower left of the mirror. | Guess: highlight of the purple point light (`islands/hollow.js:1510`) on the near-perfect mirror surface (`:1484`, metal 0.95, rough 0.05), blown into a block by bloom. |
| B-13 | `volt_plaza__1300.jpg` | Centre | The CITY HALL neon sign is behind the columns. It reads "C TY H LL". | Sign at z −570; the columns' front faces are at z −567: `islands/volt.js:1359-1361`. |
| B-14 | `volt_plaza__2236.jpg` | Upper centre | The KAPOW BURGERS neon is crossed by the top fire-escape landing and rail. Only the top half of the letters shows. | Neon at y 120 (`islands/volt.js:1371`), top landing at y 130 in front of it (`:1372`). |
| B-15 | `volt_plant__450.jpg`, `volt_plant__1350.jpg` | Upper right | The VOLTWORKS neon is cut into pieces by wall columns and wires in front of it. The second line cannot be read. | `islands/volt.js:1743` (sign at z −582, behind the columns). |
| B-16 | `volt_bottle__375.jpg`, `volt_bottle__1125.jpg` | Top | The "THE BOTTLE" neon is mostly hidden behind cells 1 and 2. Only "OTTLE / LONG WA" shows between them. | `islands/volt.js:1937` (sign at z −320, behind the cell blocks). |
| B-17 | `volt_tramyard__475.jpg`, `volt_tramyard__1425.jpg` | On the trams | The trams' destination plates are half hidden: "HARBO…", "…OLTWO…". | Plate at z −4 lies exactly on the front face of the cream window band (box 112 deep centred at z −60): `islands/volt.js:1562`. |
| B-18 | `volt_park__1100.jpg`, `volt_park__308.jpg` | Left | The ice-cream van's name board is cut at both ends: "ISTER FROSTBYT". | Text wider than its 160 px board: `islands/volt.js:1736`. |
| B-19 | `volt_plaza__364.jpg` | Centre | Comic shop: the right end of "MEGA-MINT COMICS" is cut by the blue arch pillar. The poster reads "PTAIN GALLANT" and "HINS UP, CAPES OUT". | Poster text wider than the 110 px poster: `islands/volt.js:1350-1351`. |
| B-20 | `volt_pier__450.jpg` | Left | The "BAIT & BITES" sign has the hut's roof peak poking up through the middle. It reads "BAIT ▲ITES". | `islands/volt.js:1285-1286`. |
| B-21 | `tangle_square__2236.jpg` | Upper left of centre | The "MUSEUM OF TIME" sign is cut by the porch columns: "MUS_UM O_ TIME". | `islands/tangle.js:750`. |
| B-22 | `tangle_quay__450.jpg` | Left | The "ORCHARD HILL ↑" sign is half buried in the green hill block and reads "ARD HILL ↑". The "hill path stairs" beside it are one stone pillar. | Hill block's front face (z −150) is in front of the sign (z −160): `islands/tangle.js:876-877`. The six steps are stacked at the same depth (`z: -200 + i * 0`, `:875`). |
| B-23 | `tangle_square__1300.jpg` | Lower left | The Founders' Box plaque is cut on both sides: "HE FOUNDERS' BOX / ealed on Founding D". | Text wider than the 70 px plaque: `islands/tangle.js:1797`. |
| B-24 | `tangle_square__364.jpg` | Centre | Both ends of the "BRASSWICK'S CLOCKS" sign are covered by window flower boxes. | `islands/tangle.js:751`. |
| B-25 | `tangle_orchard__1425.jpg` | Centre | The prompt says "Read: Lookout Bluff sign" but there is no sign, only the cliff. | The sign exists only as an invisible hotspot: `islands/tangle.js:936`. |
| B-26 | `crown_atrium__280.jpg` | Centre | "Read: Deck Plan" points at a bare wall. | Hotspot with nothing built for it: `islands/crown.js:1284`. |
| B-27 | `crown_mast__350.jpg` | Left of centre | The "Rigging Sign" prompt floats over a lamp. There is no sign. | `islands/crown.js:1718`. By the code, "Vent Warning" (`:1671`) and "Turbine Sign" (`:1823`) are probably the same; neither was in view. |
| B-28 | `tangle_run__504.jpg`; also `tangle_run__3096`, `tangle_spire__500`, `tangle_vault__550` | On the big gears | Dashed white hairlines run along the gear spokes, and white slivers on the teeth bloom. | Guess: the spokes are boxes almost flush with the gear face (`islands/tangle.js:375`), so the two surfaces flicker against each other. |
| B-29 | `crown_credits__480.jpg` | Sky | In the closing scene the stars are soft squares with square halos, next to round firework rings. | 120 tiny glowing spheres at z −4000 (`islands/crown.js:2503`), about one pixel each; bloom turns them into blocks. |
| B-30 | `colo_grove__1100.jpg`; also `colo_grove__308`, `colo_grove__1892` | Top centre | The "light shaft" is a hard-edged pale see-through slab leaning across open sky. | Flat box 80×500 at 12% opacity: `islands/colossus.js:1206`. |
| B-31 | `colo_labyrinth__1720.jpg` | Upper right | The "Go through this arch" prompt covers the bottom stars of the constellation panel over the arch. The constellation is the clue. | The prompt sits at a fixed height above the hotspot: `core/main.js:325`. |

## Low: nitpicks (no crops)

| # | File | Where | What is wrong | Likely cause |
| --- | --- | --- | --- | --- |
| B-32 | `hollow_passage__475.jpg` | Upper walkway, right | The coin is burnt out to a plain orange-white ball with a square-ish glow. | Scene light at (900, 200) next to the coin at (760, 215): `islands/hollow.js:1328`, `core/r3d.js:1514`. |
| B-33 | `hollow_grounds__364.jpg`, `hollow_grounds__1300.jpg` | Crypt front | Letters of the crypt's "HOLLOWMOOR" sign are hidden behind the porch columns. | `islands/hollow.js:1637`. |
| B-34 | `hollow_hall__1000.jpg` | Centre | The grandfather clock's face is a blank pale disc. | |
| B-35 | `hollow_hall__1720.jpg` | Upper landing | The "GALLERY" door label is dark brown on black and barely readable. | `islands/hollow.js:1109`. |
| B-36 | `hollow_seance__1050.jpg` | Left of the portrait | The brass bird cage hangs in the air with no chain. | `islands/hollow.js:1511`. |
| B-37 | `volt_harbor__1806.jpg` | Top | The 3D sponge covers most of the billboard headline; only "TIC!" is left. | `islands/volt.js:1527`. |
| B-38 | `volt_hq__325.jpg`, `volt_hq__975.jpg` | Back wall | Glass containment tubes stand in front of the WANTED posters and cover the Pigeon Baron's face and the ends of the names. | `islands/volt.js:1770`. |
| B-39 | `volt_core__350.jpg` | Lower left | The "BATTERY BANK" label starts off its edge ("ATTERY BANK") and sits partly behind a table leg. | `islands/volt.js:1862`. |
| B-40 | `colo_grove__1100.jpg` | Centre | The relief caption "SEFIRA ROWS AWAY" runs edge to edge with its first letter cut. A branch platform floats above the trees, attached to nothing. | |
| B-41 | `tangle_market__280.jpg` | Centre | The "LEMONADE 5¢" sign is hidden by the seller standing in front of it. | `islands/tangle.js:1024`. |
| B-42 | `tangle_square__364.jpg`, `tangle_square__2236.jpg` | Shop fronts | The striped awning platform and the pink café parasol float with no posts or pole. | |
| B-43 | `tangle_guild__375.jpg` | Upper right | The big wall clock is cut by a column standing in front of it. | |
| B-44 | `tangle_vault__550.jpg` | Centre right | The time-lock dial hangs at the wall corner with its right edge buried in the stone. | |
| B-45 | `crown_hold__2236.jpg` | Upper right | The overheard-chatter bubble lies across the two guards' foreheads. | |
| B-46 | `crown_atrium__280.jpg`, `crown_atrium__1000.jpg` | Lift cage | The three empty sigil sockets are black discs floating in front of the cage bars. | `islands/crown.js:1312`. |
| B-47 | `crown_turbine__2064.jpg` | Right | The cuckoo clock's face is a blank disc. | `islands/crown.js:1845-1846`. |
| B-48 | `crown_party__2150.jpg` | Centre | Fennick's easel is a blank board, and the clock by the ladder is a blank cream square behind a brass ring. | `islands/crown.js:2393-2395`. |
| B-49 | `crown_pier__336.jpg`, `__1200.jpg`, `__2064.jpg` | Centre | The notice board is blank planks. | `islands/crown.js:803`. |
| B-50 | `crown_hold__2236.jpg`, `crown_gantry__308.jpg`, `crown_gantry__1892.jpg`, `crown_turbine__336.jpg`, `crown_turbine__1200.jpg` | Wall gears | Bright white slivers on gear teeth bloom. Possibly meant as sparkle. | |

## Patterns: one cause, many scenes

1. **Scenery built across or in front of the walking line swallows characters** (B-01, B-02, B-03, B-04, B-07, B-09, B-10). Four of the five high findings are this. Either a floor or prop tops out above the ground line and reaches forward of z 0, or a solid prop sits between about z −30 and z +150 at a spot where someone stands. One automated check would catch them all: for every scene, flag any solid mesh that overlaps the box around each actor and each walkable stretch. Colossus has the most (4 of the 7 findings, 5 scenes).
2. **Signs behind their own building parts, or text wider than the board** (B-13 to B-24, B-33, B-37, B-39, B-40, B-41). Seventeen findings. Voltage Bay is worst: 10 signs in 8 scenes.
3. **"Read" prompts for signs that were never built in 3D** (B-25, B-26, B-27, and by the code two more in Stormcrown). The hotspot exists, the object does not.
4. **Blank faces and boards** (B-34, B-47, B-48, B-49): clocks without hands or numbers, boards without text.
5. **Bloom on very bright things** (B-08, B-12, B-29, B-32, B-50): the sun over the player, the mirror hot spot, square stars, a burnt-out coin.

## Scenes with nothing to report

Hollowmoor: dock, village, van, library, gallery, greenhouse, maze, crypt, tower, starwell. Voltage Bay: hall, gym, roofs. Colossus: harbor, oracle, tent, sleepers, cliffs, seacave, steps. Tanglewatch: shop, river, yard, heart, belfry. Stormcrown: loft, updraft, barracks, dark, brig, shaft, vents, collapse (pier, vents and updraft only as far as the pictures show them). For the three islands with an invisible player, "nothing to report" covers scenery, other characters, signs and lighting only.
