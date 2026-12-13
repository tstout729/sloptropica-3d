# Verification 2: Hollowmoor, Voltage Bay, Colossus Cay, Tanglewatch, Stormcrown (final build)

Report only. Nothing in the project was changed, and no browser or screenshot script was run.

## Result

Of the 58 high and medium findings from reports B, C and D that belong to these five islands:

| Verdict | Count | Which |
| --- | --- | --- |
| Fixed | 52 | everything not listed below |
| Not fixed | 2 | B-28 (gear hairlines), C-14 (walking past people) |
| Partly fixed | 1 | C-18 (farmer behind his horse) |
| Cannot tell | 3 | B-10, B-31, C-21 (its prompt half; its other half is fixed) |

- All 14 high findings are fixed.
- Three of the 52 (B-02, B-03, B-09) are judged from where the scenery now sits, because no new picture puts the player at that spot. They are marked "by position" in the table.
- Newly broken by the fixes: 1 medium (Mister Tock's speech bubble now slides under the goal panel) and 1 low (the glasshouse moon's glare now sits under the Journal and Map buttons).

**Looked at:** all 176 scene pictures and all 135 play pictures for these islands, each at full size, plus crops and before/after pairs where a verdict depended on detail. Nothing was skipped.

**Limits of the new pictures** (these decide what "cannot tell" means below):

1. The play pictures stay in the first one or two scenes of each island: Hollowmoor dock and village, Voltage Bay pier and plaza, Colossus harbor, Tanglewatch square, Stormcrown pier. Anything later is judged from the still scene pictures only.
2. `volt_pier__arrive` and `crown_pier__arrive` are still not framed on the player. Both start spots are covered by the play pictures and are fine (`play-volt-00`, `play-crown-03`).
3. `crown_vents__arrive` and `__pan1400` are still framed on Fennick. The player and the new Vent Warning sign are not in either picture.

## Every high and medium finding

Scene pictures are in `/tmp/qa/final-scenes/`, play pictures in `/tmp/qa/final-play/`.

### Report B

| # | Sev | Finding | Verdict | Judged from | What the picture shows |
| --- | --- | --- | --- | --- | --- |
| B-01 | High | Player buried in the storm temple floor | Fixed | `colo_stormtemple__arrive.jpg`, `__pan1350.jpg` | Player stands on the floor with his whole body showing; the coin is whole. |
| B-02 | High | Player inside the Fountain of Sefira | Fixed (by position) | `colo_village__pan1300.jpg` | The basin's front edge is at y 595, behind the line feet stand on (about y 610). The King stands clear beside it. No picture has the player at the fountain. |
| B-03 | High | Player's legs under the Storm Deck | Fixed (by position) | `crown_storm__pan1200.jpg` against `/tmp/qa/scenes2/crown_storm__pan1200.jpg` | The front rail has dropped from y 590, where it crossed the legs, to y 637, below the feet. The deck surface now shows where feet would stand. No picture has the player on the deck. |
| B-04 | High | Ivy inside the gate pillar | Fixed | `hollow_gate__pan1350.jpg` | Ivy stands in front of the right pillar, whole body showing. |
| B-05 | High | Headmaster's head in the drone, rope through his body | Fixed | `volt_chase__pan644.jpg`, `__arrive.jpg` | He stands on top of the drone. The lamp and rope hang clear below it. |
| B-06 | Med | Warden reveal view out of focus | Fixed | `colo_giant__arrive.jpg`, `__pan1050.jpg` | Ledges, ladders and the Warden are sharp. |
| B-07 | Med | Zippy hidden behind a flower pot | Fixed | `volt_academy__arrive.jpg` | Zippy's whole body shows; the pot is behind and to one side. |
| B-08 | Med | Sun washes out whoever stands in front of it | Fixed | `colo_shoulders__arrive.jpg`, `__pan1200.jpg` | Tavia stands against the sun's edge, where the second review saw her washed out, and has normal colour. The player was not placed in front of the sun. |
| B-09 | Med | "Terrace Stair" sign in front of the player | Fixed (by position) | `colo_village__pan2236.jpg` | The sign is now to the right of the stair. Its post ends at y 604; shoe soles in the same scene are at y 616, so it stands behind the walking line. No picture has the player beside it. |
| B-10 | Med | Ledges slice the top of the head (terraces, storm stair) | Cannot tell | `colo_terraces__arrive.jpg`, `colo_stormstair__arrive.jpg` | The terrace ledge now has a thin turf edge instead of the deep stone lip, which looks right, but in both pictures the player stands in the open, not under a ledge. |
| B-11 | Med | Lord Percival's portrait half behind a curtain | Fixed | `hollow_seance__pan1050.jpg` | The whole portrait shows. Curtains hang either side of the mirror. |
| B-12 | Med | Hard white square in the séance mirror | Fixed | `hollow_seance__arrive.jpg` | Only a soft sheen on the glass. |
| B-13 | Med | "C TY H LL" | Fixed | `volt_plaza__pan1300.jpg` | CITY HALL reads in full, in front of the columns. |
| B-14 | Med | KAPOW BURGERS crossed by the fire escape | Fixed | `volt_plaza__pan2236.jpg` | Sign is above the top landing and reads in full. |
| B-15 | Med | VOLTWORKS cut up by columns and wires | Fixed | `volt_plant__arrive.jpg`, `__pan1350.jpg` | Sign stands on the roof; both lines read. |
| B-16 | Med | "THE BOTTLE" behind the cells | Fixed | `volt_bottle__arrive.jpg` | Sign hangs left of the cells; both lines read. |
| B-17 | Med | Tram destination plates half hidden | Fixed | `volt_tramyard__arrive.jpg`, `__pan1425.jpg` | "7 HARBOR" and "9 VOLTWORKS" read in full above the windows. |
| B-18 | Med | "ISTER FROSTBYT" | Fixed | `volt_park__arrive.jpg` | "MISTER FROSTBYTE" fits its board. |
| B-19 | Med | Comic shop sign and poster cut | Fixed | `volt_plaza__arrive.jpg` | Neon is clear of the arch pillar; the poster text fits. |
| B-20 | Med | "BAIT ▲ITES" | Fixed | `volt_pier__arrive.jpg`, `play-volt-06.jpg` | The board hangs in front of the roof peak and reads in full. |
| B-21 | Med | "MUS_UM O_ TIME" | Fixed | `tangle_square__pan2236.jpg`, `play-tangle-14.jpg` | Sign is in front of the columns and reads in full. |
| B-22 | Med | "ORCHARD HILL" sign buried; stairs one pillar | Fixed | `tangle_quay__pan450.jpg` | Sign on its own post, complete. Real steps climb the hill. |
| B-23 | Med | Founders' Box plaque cut both sides | Fixed | `tangle_square__pan1300.jpg`, `play-tangle-10.jpg` | All three lines fit the brass. |
| B-24 | Med | "BRASSWICK'S CLOCKS" covered by flower boxes | Fixed | `tangle_square__arrive.jpg`, `play-tangle-19.jpg` | Sign hangs under the eaves, clear. |
| B-25 | Med | "Read: Lookout Bluff sign" with no sign | Fixed | `tangle_orchard__pan1425.jpg` | A "LOOKOUT BLUFF" signpost stands at the foot of the bluff. |
| B-26 | Med | "Read: Deck Plan" points at a bare wall | Fixed | `crown_atrium__arrive.jpg` | A DECK PLAN board stands under the prompt. |
| B-27 | Med | "Rigging Sign" prompt over a lamp, no sign | Fixed | `crown_mast__arrive.jpg` | "RIGGERS ONLY" sign on the lamp post. The Turbine sign is also built (`crown_turbine__arrive.jpg`). The Vent Warning sign is not in any picture. |
| B-28 | Med | Dashed white hairlines on gear spokes, white slivers on teeth | **Not fixed** | `tangle_run__arrive.jpg`, `__pan1800.jpg`, `__pan3096.jpg` | The spokes are now raised bars, but on the real graphics card a dashed white line still runs along spoke edges and bright white lines and slivers still glow on spokes and teeth. Also on gears in `tangle_spire__arrive`, `tangle_vault__arrive` and `tangle_heart__pan1200`. Crop: `/tmp/qa/issues/V2-01-tangle_run.jpg`. |
| B-29 | Med | Closing-scene stars are soft squares | Fixed | `crown_credits__arrive.jpg` | Stars are round soft dots of mixed sizes. |
| B-30 | Med | Grove "light shaft" is a hard-edged slab | Fixed | `colo_grove__pan1100.jpg` | No slab in the sky; only a faint soft haze under the trees. |
| B-31 | Med | Arch prompt covers the constellation clue | Cannot tell | `colo_labyrinth__arrive.jpg`, `__pan1000.jpg`, `__pan1720.jpg` | The player is never at an arch, so the "Go through this arch" prompt is not on screen in any picture. |

### Report C

| # | Sev | Finding | Verdict | Judged from | What the picture shows |
| --- | --- | --- | --- | --- | --- |
| C-1 | High | Ivy and the butler inside the gate pillars | Fixed | `hollow_gate__pan1350.jpg` | Ivy is in front of the pillar. Both pillars now end at y 597, behind the walking line. The butler's walk is not in any picture; he uses the same walking line. |
| C-5 | High | Villain lands on top of Bait Bev | Fixed | `play-volt-06.jpg`, `-07.jpg` | He lands between the player and Bev with clear space both sides. Bev stands back by her shack. |
| C-6 | High | Player inside Kip's cart and the fallen pillar | Fixed | `play-colossus-16.jpg`, `colo_harbor__pan1200.jpg` | Talking to Kip, the player stands in front of the cart with his whole body showing. |
| C-7 | High | Talking to Dash pushes the player into the crate and onto Brine | Fixed | `play-hollow-24.jpg`, `-20.jpg` | Player stands in front of the crate. Brine's face is clear. Heads only just touch. |
| C-9 | High | Photo card on top of the chapter title | Fixed | `play-colossus-02.jpg`, `play-tangle-09.jpg`, `play-hollow-06.jpg` | The card now pops up at the right. Both titles read in full (the card's corner just touches the last letter on Colossus). In the Hollowmoor frame the title is not on screen, but the card is at the right there too. |
| C-10 | High | Player's body inside the Founders' Box | Fixed | `play-tangle-11.jpg`, `-26.jpg` | Reading the box, the player stands in front of it, whole body showing. |
| C-11 | Med | Tent canvas flickers in checker patches | Fixed | `play-colossus-17.jpg` to `-20.jpg` | Clean stripes in four frames from different angles. |
| C-12 | Med | Goal panel covers the start of the narration box | Fixed | `play-volt-00.jpg`, `play-colossus-06.jpg`, `play-tangle-11.jpg`, `play-crown-01.jpg`, `-16.jpg` | Every narration box sits below or beside the panel. A speech bubble can still slide under it: see "Newly broken" 1. |
| C-13 | Med | "New quest" notice lands on the narration box | Fixed | `play-crown-00.jpg`, `-01.jpg` | The notice is now at the bottom of the screen. The speaker's name and both lines read. |
| C-14 | Med | Walking past people looks like walking over them | **Not fixed** | `play-crown-22.jpg`, `-14.jpg`, `play-hollow-13.jpg`, `-19.jpg`, `play-colossus-23.jpg`, `-24.jpg` | The player's head still covers most or all of the other person's face while passing (Juno, Old Fenwick, Mopsy, Kip, Thalo). No fixer changed this; it is in the engine. Crop: `/tmp/qa/issues/V2-04-crown_pier.jpg`. |
| C-15 | Med | Cook floats above the dock; boat pokes through the planks | Fixed | `play-hollow-03.jpg`, `-07.jpg`, `hollow_dock__arrive.jpg` | The cook stands on the planks, apart from the player. The boat floats off the front of the dock. |
| C-17 | Med | Tavia's head on Kip's; she talks to a player who is off screen | Fixed | `play-colossus-04.jpg`, `-05.jpg`, `-03.jpg` | Tavia and the player are both in frame while she speaks. The moment she passes Kip is not in any frame. |
| C-18 | Med | Farmer hidden behind his horse; horse in the awning; loose hooves | **Partly fixed** | `play-tangle-03.jpg` | Fixed: the awning is behind the horse and the legs reach the hooves. Not fixed: Farmer Hobb, who is speaking, is still mostly hidden behind the horse; only his hat, a sliver of face and his shirt show in the gap. Crop: `/tmp/qa/issues/V2-03-tangle_square.jpg`. |
| C-19 | Med | Mister Tock speaks from above the top of the picture | Fixed | `play-tangle-01.jpg`, `-06.jpg` | Tock, the bell and his bubble are all in frame. Side effect: "Newly broken" 1. |
| C-20 | Med | Near-side props hide the player in conversations (flower pot, bollard) | Fixed | `play-volt-22.jpg`, `volt_plaza__pan2236.jpg`, `play-crown-13.jpg`, `-15.jpg`, `-07.jpg` | Mayor: player's whole body shows. Scoop: no pot at his spot (no player in that picture). Pim, Juno and Wren: only flat cleats at the player's feet, no bollard. |
| C-21 | Med | Item picture covers the speaker's name; prompt on the player's face | Cannot tell (half) | `play-hollow-26.jpg` | Item part fixed: "Added to your bag" is now a strip at the bottom of the screen. Prompt part: the play pictures end before the Muddy Prints spot, so the prompt is not seen. |

### Report D

| # | Sev | Finding | Verdict | Judged from | What the picture shows |
| --- | --- | --- | --- | --- | --- |
| D-1 | High | Player arrives behind a flower pot in the plaza | Fixed | `volt_plaza__arrive.jpg`, `play-volt-17.jpg` | Player's whole body shows on arrival from the pier. The park-side entrance was not pictured with the player. |
| D-4 | Med | "Go in: Back Door" points at empty sky | Fixed | `hollow_grounds__arrive.jpg` | A porch and door stand under the prompt. |
| D-5 | Med | "Go in: Great Hall" points at blank wall | Fixed | `hollow_library__arrive.jpg` | A door stands under the prompt. |
| D-6 | Med | Burnt-out white ball on the first glasshouse mirror | Fixed | `hollow_greenhouse__arrive.jpg`, `__pan1275.jpg` | The ball was the moon; it now hangs high and the mirror and shelf are clear. Side effect: "Newly broken" 2. |
| D-7 | Med | Low hedge hides the player from the waist down | Fixed | `hollow_maze__arrive.jpg` | The near hedge is below his feet; legs and shoes show. |
| D-8 | Med | "HERO SUPPLY" half behind a chimney | Fixed | `volt_roofs__arrive.jpg` | Reads in full beside POW! PIZZA. |
| D-13 | Med | Exit label across the player's legs (Wind Shaft part) | Fixed | `crown_shaft__arrive.jpg` | Arrow and label float above his head. (The Frostgear half of this finding is not in my share.) |
| D-15 | Med | Prompt lies across the exit arrow (barracks, brig) | Fixed | `crown_barracks__arrive.jpg`, `crown_brig__arrive.jpg` | Prompt, E key and arrow are all clear of each other. |
| D-16 | Med | "Welc e!" | Fixed | `colo_harbor__arrive.jpg`, `play-colossus-14.jpg` | "Welcome!" reads in full. |
| D-17 | Med | "ON AIR" hidden behind the bell | Fixed | `hollow_tower__pan1350.jpg` | Sign is beside the bell and reads in full. |
| D-20 | Med | White glare streak on the wall rail in every Stormcrown interior | Fixed | `crown_hold__arrive.jpg` against `/tmp/qa/scenes2/crown_hold__arrive.jpg`; also `crown_atrium`, `crown_barracks`, `crown_turbine`, `crown_brig`, `crown_vents`, `crown_shaft` arrivals | The streak is in the earlier pictures and gone in the new ones. |

## Newly broken

Two things, both side effects the fixers partly knew about. I found no prop left floating or cut off after being moved, no sign newly clipped, no character newly standing in the wrong place, and no floor or stair that no longer lines up.

| # | Sev | Picture | What is wrong | Crop |
| --- | --- | --- | --- | --- |
| 1 | Med | `play-tangle-05.jpg` | Mister Tock's four-line speech bubble sits under the goal panel in the top-left corner. His name tag is hidden and the top of the first line ("Three hundred years late") is covered. It comes from the fix for C-19: he is now in frame near the top, so a tall bubble above his head reaches the panel. His shorter bubbles (`play-tangle-01`, `-06`) are clear. | `/tmp/qa/issues/V2-02-tangle_square.jpg` |
| 2 | Low | `hollow_greenhouse__arrive.jpg` | The moon, moved up to fix D-6, is still a burnt-out white ball about 110 px wide, and its glare now sits behind the lower edge of the Journal and Map buttons. The fixer's report mentions this. | `/tmp/qa/issues/V2-05-hollow_greenhouse.jpg` |

## Could not tell

| Finding | What is missing | Picture needed |
| --- | --- | --- |
| B-10 | No picture has the player under a low ledge. | `colo_terraces` with the player under the first terrace ledge (about x 450), and `colo_stormstair` with the player under the first slab (about x 400). |
| B-31 | The arch prompt is never on screen. | `colo_labyrinth` with the player at the arch under the constellation panel (the right-hand arch in `__pan1720`), so the prompt shows against the stars. |
| C-21, prompt half | The play pictures stop before it. | `hollow_village` with the player standing on the Muddy Prints spot (about x 1600) with the "Look: Muddy Prints" prompt showing. |

Parts of "fixed" findings that rest on position rather than on a picture of the moment itself:

- B-02, B-03, B-09: no player at the fountain, on the Storm Deck or beside the stair sign. One picture of each with the player there would settle them.
- C-1: the butler's walk through the gate. C-17: the moment Tavia passes Kip. C-20: the player talking to Scoop. D-1: arriving in the plaza from the park side.
- B-27: the Vent Warning sign, and the player's arrival in the Vent Run (`crown_vents` needs a picture framed on the player, not on Fennick).

## Low findings still present (seen in passing)

- **C-23**, player half off the edge of the screen at the end of a scene: `play-colossus-19`, `-26`, `play-tangle-16`, `-20`, `-24`, `play-crown-21`, `-24`.
- **C-25**, lighthouse beam: no longer a flat rectangle, but when it sweeps toward the camera it reads as a pale tube with visible edges and a ringed round end (`play-crown-00`, `-10`, `-20`).
- **D-30**, "Read: Portrait" covers the top of the portrait: `volt_hall__arrive`.
- **D-23**, second half, a step block covers the last line of the next tomb plaque: `hollow_crypt__arrive`. The fixer left this on purpose.
- **D-24**, the cook's boat still reads as a white slab at the bottom edge of the picture, though it is now in the water and not on the planks: `play-hollow-07`.
- **B-50**, a few small white slivers on gear teeth, much reduced: `crown_gantry__arrive`, `__pan1892`.

Not reported before and the same in the earlier pictures, so not caused by the fixes:

- `hollow_maze__pan2924`: the exit sign reads "ARDENS →"; a stone block with a lamp hides the G.
- `tangle_guild__pan1125`: the grey vault door hides the right third of the gear display case.
- `crown_turbine__arrive`, `__pan1200`: white glare streak on a turbine blade.
- `play-tangle-18`, `-22`: the "Time-Bell Tower" prompt sits on the tower's clock face.

## Not got through

Nothing. All 311 pictures in this share were opened at full size.
