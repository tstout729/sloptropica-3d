# Reviewer C: robot-play pictures (`/tmp/qa/play/`, 500 files)

Report only. Nothing in the project was changed.

**Counts:** 10 high, 12 medium, 9 low.

**What was checked.** Every distinct moment on all ten islands was opened at full size (about 270 of the 500 files). The other files are repeats of those moments (the robot standing at a wall, pacing the same stretch, or sitting in the same conversation) and were checked only on the per-island overview sheets. See "Not looked at individually" at the end.

**Read this first: the pictures are older than the code.** The pictures were taken 12:43 to 12:56 from the build `/tmp/qa/game-v6c.html` (12:49). The core files and all ten island files were edited after that (13:29 to 13:55). Line numbers below are from the source as it stood at 13:55. For findings 1 to 11 I confirmed the cause is still in the current source. Finding 12 may already be fixed (noted there). Every finding needs a re-shoot to confirm.

Picture positions are given as x,y in the 1280x720 frame.

---

## High

### C-1. Hollow gate: two characters stand inside the stone gate pillars
- **Files:** `play-hollow-34`, `-35`, `-39`, `-40`, `-41`, `-42`
- **Where:** right pillar (about 830,520 in -34; 570,150 in -39) and left pillar (165,130 in -39)
- **What:** Ivy Hollowmoor is buried in the right gate pillar with only her head and one hand sticking out, for her whole introduction. Mr. Crumbsworth's head pokes out of the side of the left pillar while he speaks, and in -42 he walks through the right one.
- **Cause:** Ivy stands at x 1250 (`hollow.js:974`). The pillars are 60-wide boxes at x 1100 ± 150, so 950 and 1250, at the characters' own depth (`hollow.js:992`). Crumbsworth's scripted walk passes through both.
- **Crop:** `/tmp/qa/issues/C-1-hollow.jpg`

### C-2. Cove dock: the harbormaster ends up inside the barrel stack
- **Files:** `play-cove-05`, `-06`, `-11`, `-12` (and the conversation frames between)
- **Where:** 735,520
- **What:** After the opening scene Harbormaster Quayle stands inside the stack of barrels beside his office. Only his hat and half his face show between the barrels, and he stays there for his whole first conversation.
- **Cause:** the opening scene sends him to x 560 (`cove.js:6076`, `q.walkTo = 560`). That is the middle of the barrel-stack step at x 520 to 592 (`cove.js:1096`, barrels built at `cove.js:3639-3641`).
- **Crop:** `/tmp/qa/issues/C-2-cove.jpg`

### C-3. Frost crash site: the player walks into the snowdrift and disappears
- **Files:** `play-frost-06`, `-07`, `-09`, `-11`, and the repeats through `-49`
- **Where:** 580 to 640, 420 to 520
- **What:** The first thing a player does here is walk right to the drift. The player sinks into the snow until only half the head shows. Jumping (-11) puts the body inside the upper snow ball, and the "Dig through the drift" label then sits on the player's face.
- **Cause:** the invisible wall is x 640 to 720 (`frost.js:6738`), so the player stops at about x 626. The drift model is much wider than the wall: its side lumps are centred at x 618 and x 650, are about 50 across, and sit at the player's own depth, so the player standing at x 626 is inside them (`frost.js:7758-7760`).
- **Crop:** `/tmp/qa/issues/C-3-frost.jpg`

### C-4. Comet platform: the player stands and walks inside the ticket counter
- **Files:** `play-comet-07` to `-11` (talking), `-34` (walking), also `-28`
- **Where:** 560 to 680, 500 to 600
- **What:** While buying the ticket the player's body is hidden inside the counter, with the head beside the seller's as if both were behind it. Walking past, the player's head slides along the front of the counter.
- **Cause:** the counter front is a 172-wide box at depth +40, nearer the camera than the player's walking line at about +12 (`comet.js:5253`). The seller is at the counter's centre, x 785 (`comet.js:1281`), and the platform scene has no wall, so the player walks through x 699 to 871.
- **Crop:** `/tmp/qa/issues/C-4-comet.jpg`

### C-5. Volt pier: the villain lands on top of the bait seller
- **Files:** `play-volt-06`, `-07`
- **Where:** 700 to 800, 480 to 600
- **What:** In the opening scene Captain Soggbottom drops in and gives his speech standing in the same spot as Bait Bev. Their bodies and heads overlap for at least six seconds.
- **Cause:** his landing spot is `clamp(P.x + 230, 400, 1500)` (`volt.js:295`), which does not avoid Bait Bev at x 600 (`volt.js:266`).
- **Crop:** `/tmp/qa/issues/C-5-volt.jpg`

### C-6. Colossus harbor: the player stands inside the card cart and the fallen pillar
- **Files:** `play-colossus-15` (talking to Kip), `-20` (walking past)
- **Where:** 560 to 700, 480 to 600
- **What:** The player's body is inside the red cart box with the legs between the wheels, and the head covers the cart's sign. In -15 the player's head also touches Kip's.
- **Cause:** the cart is at x 1110, depth −10, 70 deep (`colossus.js:703-704`) and the fallen pillar pivots at x 880, depth +10 (`colossus.js:698`). Both sit on the player's walking line and the harbor scene has no walls at all.
- **Crop:** `/tmp/qa/issues/C-6-colossus.jpg`

### C-7. Hollow village: backing away from one person pushes the player into another, and into a prop
- **Files:** `play-hollow-21`, `-25` (inside the fog machine, on top of Brine), `-27` (heads overlap with Dash)
- **Where:** 520 to 620, 480 to 600
- **What:** Talking to Dash, the player is moved back to make room, straight into the fog-machine box (its spiral logo shows across the player's chest) and onto Brine, whose head is half covered. In -27 the player's head overlaps Dash's during his line about shoes.
- **Cause:** `talkSpace` (`talk.js:70-81`) moves the player away from the speaker and checks ledges and walls only. It does not look at other characters or props. Brine is at x 1370 and Dash at x 1500 (`hollow.js:808-809`), closer together than the room the code tries to make. In -27 the conversation was started from the "Muddy Prints" spot at x 1600 (`hollow.js:812`), so there may be no one to back away from.
- **Crop:** `/tmp/qa/issues/C-7-hollow.jpg`

### C-8. Comet platform: using the train door puts the player's head on the conductor's
- **Files:** `play-comet-21`
- **Where:** 560 to 660, 480 to 560
- **What:** Trying the lounge-car door, the player stands half inside the conductor with the heads overlapping, while the text says the conductor "steps in front of the door".
- **Cause:** the conductor is at x 1990 (`comet.js:1312`) and the door at x 2070, 70 wide (`comet.js:1342`). The spot where the door can be used is within a head's width of him.
- **Crop:** `/tmp/qa/issues/C-8-comet.jpg`

### C-9. A photo card pops up on top of the chapter title or the speech bubble (five islands)
- **Files:** chapter title hidden: `play-hollow-06` ("A Scream at Dusk"), `play-colossus-02` ("The … Wakes"), `play-tangle-09` ("The … Hour"). Speech text hidden: `play-hub-06` (Captain Wren's line, the first conversation in the game), `play-frost-03` (Flurry's second line).
- **Where:** centre of the screen, 500 to 790, 210 to 440
- **What:** The snapshot card appears in the middle of the screen at the same moment as the chapter title or a line of speech, and covers the middle of it for about two seconds. In hollow-06 an "E Talk" prompt also shows through the fade.
- **Cause:** both are drawn at the screen centre: chapter title at `H/2` (`story.js:339-349`), photo card at `H/2 − 40` (`story.js:351-356`). Scenes fire them together, for example `hollow.js:787-788`.
- **Crops:** `/tmp/qa/issues/C-9-hollow.jpg`, `C-9b-colossus.jpg`, `C-9c-tangle.jpg`, `C-9d-hub.jpg`, `C-9e-frost.jpg`

### C-10. Tangle square: the player's body is inside the Founders' Box
- **Files:** `play-tangle-11`
- **Where:** 580 to 640, 490 to 600
- **What:** While reading the box, only the player's head sticks out beside the brass plaque. The body is inside the stone block.
- **Cause:** the box is an object at x 1110 on the walking line (`tangle.js:728`, model `tgBoxModel` near `tangle.js:1824`) and the square has no wall around it, so the player walks into it and can read it from inside.
- **Crop:** `/tmp/qa/issues/C-10-tangle.jpg`

---

## Medium

### C-11. Colossus tour tent: flickering checker patches on the canvas
- **Files:** `play-colossus-16`, `-24` (also at the right edge of `-07`)
- **Where:** the tent's left slope, 1060 to 1200, 360 to 600
- **What:** The left side of the striped tent breaks into blocky red and white squares and speckle instead of clean stripes, and the pattern differs between frames.
- **Cause:** the red tent shape and the four white stripe wedges lie on the same sloped surface (`colossus.js:707-708`), so the two fight for the same pixels.
- **Crop:** `/tmp/qa/issues/C-11-colossus.jpg`

### C-12. The goal panel covers the start of the narration box (every island with a two-line goal)
- **Files:** `play-cove-01`, `-03`, `-06`; `play-comet-02`, `-10`, `-21`; `play-hub-33`; `play-volt-00`, `-21`, `-30`; `play-colossus-06`, `-13`, `-17`; `play-tangle-11`, `-12`; `play-crown-17`, `-19`
- **Where:** top left, 200 to 440, 90 to 135
- **What:** The top-left panel sits over the left end of the yellow narration box, hiding the first words of the line or the speaker's name.
- **Cause:** possibly already fixed. The current source moves the box below the panel (`uiTop`, `ui.js:45-52`, used at `talk.js:172`), but the tested build does not contain that function. Needs a re-shoot.
- **Crop:** `/tmp/qa/issues/C-12-cove.jpg`

### C-13. The "New quest" notice lands on the narration box
- **Files:** `play-moss-22`, `play-crown-01`
- **Where:** top centre, 440 to 840, 85 to 130
- **What:** The dark notice pill sits on the top line of the narration box. In moss-22 it hides the middle of the first sentence. In crown-01 it hides the speaker's name.
- **Cause:** the notice is fixed at `top: 3.8em` (`shell.html:94-96`), the same band as the narration box. The new `uiTop` avoids only the place panel and the buttons (`ui.js:47`), not the notice.
- **Crop:** `/tmp/qa/issues/C-13-moss.jpg`

### C-14. Walking past people still looks like walking over them (every island)
- **Files:** `play-hub-41`, `-42`, `-49`; `play-cove-35`; `play-comet-17`, `-37`; `play-volt-48`; `play-crown-22`, `-32`, `-33`
- **Where:** centre, at the player
- **What:** The owner's "walking through another character" is half fixed. The two figures no longer cut into each other, because the player now passes in front. But the player's head still completely covers the other person's head (in crown-32 only Captain Wren's hat is left showing).
- **Cause:** the passing lane (`r3d.js:1458-1475`) moves the pair apart in depth only (about 58 units). Heads are far wider than the shift that gives on screen.
- **Crop:** `/tmp/qa/issues/C-14-hub.jpg`

### C-15. Hollow dock: the cook floats above the planks and his boat pokes through the dock
- **Files:** `play-hollow-03`, `-04`, `-05`, `-07`, `-09`
- **Where:** cook at 400,560; white slab at 400 to 520, 600 to 640
- **What:** Cook Bunbury stands a hand's height above the dock, with his shadow on the planks below him. Beside the bollard a flat white and purple slab lies on the planks and changes shape between frames: it is the top of his rowboat coming up through the dock as it bobs.
- **Cause:** the scene sets `cook.y = 446` while the ground is 460 (`hollow.js:785`), which only made sense when he was drawn sitting in the boat. The boat is placed at depth +60 under the dock's front edge (`hollow.js:747`).
- **Crop:** `/tmp/qa/issues/C-15-hollow.jpg`

### C-16. Comet ticket booth: the seller's face is washed out by the lamp
- **Files:** `play-comet-28` (also `-09`, `-34`)
- **Where:** 780 to 900, 450 to 520
- **What:** The counter top and Hester Hush's face glow almost pure white. Her face cannot be read.
- **Cause:** a warm light sits right in front of her at x 785, depth +80 (`comet.js:5257`), on top of the glowing window panel behind her (`comet.js:5247`).
- **Crop:** `/tmp/qa/issues/C-16-comet.jpg`

### C-17. Colossus opening: the guide's head overlaps the boy's, then she talks to a player who is off screen
- **Files:** `play-colossus-03` (overlap), `-04`, `-05` (off screen)
- **Where:** 890 to 1030, 480 to 560 in -03; left edge in -04
- **What:** Tavia Lark arrives standing so close to Kip that their heads overlap. In the next frames she says "You must be my new assistant!" from the left edge of the picture, facing out of it. The player she is talking to is not in view.
- **Cause:** not confirmed in code. The camera is still held on Kip's cart when her lines to the player begin.
- **Crops:** `/tmp/qa/issues/C-17-colossus.jpg`, `/tmp/qa/issues/C-17b-colossus.jpg`

### C-18. Tangle square: the farmer is hidden behind his horse, and the horse stands in the shop awning
- **Files:** `play-tangle-03`
- **Where:** 330 to 520, 420 to 620
- **What:** Farmer Hobb is the one speaking, but only his hat brim and boots show behind the horse. The shop awning's scalloped edge runs across the horse's back, and the horse's hooves sit on the ground as loose dark blocks with a gap under the legs.
- **Cause:** not confirmed in code.
- **Crop:** `/tmp/qa/issues/C-18-tangle.jpg`

### C-19. Tangle opening: Mister Tock speaks from above the top of the picture
- **Files:** `play-tangle-00`, `-01`, `-02`, `-05`
- **Where:** top centre, 600 to 700, 40 to 60
- **What:** Mister Tock stands on top of the bell tower, but the view is framed on the clock below. Only his feet show under the black bar while his speech bubble points up at nothing.
- **Cause:** not confirmed in code. The camera target for this scene is too low for where he stands.
- **Crop:** `/tmp/qa/issues/C-19-tangle.jpg`

### C-20. Near-side props hide the player during conversations
- **Files:** `play-volt-21`, `-22`, `-23`, `-29` (flower pot); `play-cove-42` (BOOTS crate); `play-crown-13`, `-15`, `-22` (black bollard); `play-hub-15` to `-22` (FRAGILE crate at the dock exit)
- **Where:** centre, 520 to 700, 520 to 640
- **What:** A pot, crate or bollard on the near side of the walkway sits exactly where the player stops to talk. In volt-29 only the player's head shows above the pot for the whole conversation with Scoop.
- **Cause:** the props are placed at the same x as the standing spots beside the Mayor, Scoop, the Mudmaster stand and Old Pim.
- **Crop:** `/tmp/qa/issues/C-20-volt.jpg`

### C-21. Hollow village: the "new item" picture covers the speaker's name, and a prompt sits on a face
- **Files:** `play-hollow-25` (item picture), `play-hollow-28` (prompt)
- **Where:** 600 to 680, 250 to 350 in -25; 680 to 910, 480 to 520 in -28
- **What:** The item-received picture with its rays is drawn on top of the speech bubble, hiding the end of "Dash Dazzleby" and part of the first line. In -28 the "Look: Muddy Prints" prompt lies across the player's face.
- **Cause:** the item picture is always drawn at the screen centre (`engine.js:57-59`), which is where speech bubbles sit. The prints spot is at x 1600 (`hollow.js:812`), where a player naturally stands.
- **Crop:** `/tmp/qa/issues/C-21-hollow.jpg`

### C-22. Moss: glowing emblems are drawn in front of the player
- **Files:** `play-moss-22` (Buffo's cart), `play-moss-29`, `-32`, `-41` (Sir Trundle the snail)
- **Where:** 640 to 720, 520 to 590 in -22; 560 to 640, 540 to 590 in -32
- **What:** The glowing gold badge on the front of Buffo's cart shows through the player's body when the player stands in front of it. The same happens with the snail's glowing shell ring, and the "E Sir Trundle" prompt rests on the player's hat because the player stands on top of the snail to talk.
- **Cause:** the snail's glow is placed at depth +20, nearer the camera than the player (`moss.js:4272`). The cart badge is likely the same kind of glow.
- **Crop:** `/tmp/qa/issues/C-22-moss.jpg`

---

## Low (no crops)

- **C-23.** Player half off the right edge of the screen when standing at the end of a scene: `play-volt-31`, `play-comet-23`, `play-colossus-18`, `-22`, `-36`, `play-tangle-15`, `-38`, `play-crown-49`.
- **C-24.** Tangle: the "MUSEUM OF TIME" sign sits behind the building's columns and reads "MUS▮M O▮TIME": `play-tangle-13`, `-14`, `-15`, `-21`, `-31`, `-38`, at about 380 to 640, 290 to 320.
- **C-25.** Crown: the lighthouse beam is a flat pale slab with hard edges across the sky (a rectangle in `play-crown-08`, a rounded slab in `-32`, `-49`).
- **C-26.** Crown: the "Harbor Notice" board is blank planks with no writing, although it is a notice the player reads: `play-crown-00`, `-05`, `-13`, at 420 to 500, 430 to 500.
- **C-27.** Frost: a tiny brown tent-shaped object sits on the snow in front of the drift in every frost frame (955,638 in `play-frost-03`). It looks like a stray or wrongly sized prop.
- **C-28.** Hollow village: the van's wheels are half sunk into the cobbles (`play-hollow-29` to `-31`).
- **C-29.** Hollow village: a lamp post in the near lane crosses the player during the talk with Brine (`play-hollow-19`). Tangle has the same for a moment (`play-tangle-21`).
- **C-30.** Cove market: the "Festival: postponed?" sign butts into Tavish's face (`play-cove-37`, 940,520).
- **C-31.** Notice wording: "New quest: Side quest: Coax Cook Bunbury out of her boat" has a doubled prefix (`play-hollow-42`).

---

## Checked and not reported

- The black block beside the snail on the moss crossroads is a fallen log with glowing mushrooms (confirmed against the still `scenes/moss_crossroads__1100.jpg`).
- The player passing the luggage cart on the comet platform (`play-comet-25`, `-42`): the cart is behind the player and nothing cuts through.
- Talking distance to a single person with nothing else nearby is fine everywhere I saw it (hub Captain Wren, Postmaster Gully, Dot, Old Pim, Juno; cove Rudy, Margo; moss Buffo; volt Fizz, Mayor, Scoop; crown Wren, Pim, Juno).
- Notes, signs, answer choices and the off-screen speaker box all fit and read cleanly (`play-hub-07`, `-12`, `-27`, `-28`, `play-cove-13`, `play-moss-24`, `play-comet-12`).
- White streaks across the frost frames are the gust effect the scene describes.

## Not looked at individually

About 230 files, all repeats of a moment already checked at full size:

- hub 17 to 21 (same spot at the dock exit), 46 to 48
- cove 07, 09, 10, 17, 18, 20, 24, 26 to 29, 33, 44, 46, 48
- moss 10, 11, 17, 19, 21, 31, 33 to 35, 37 to 40, 42 to 49
- frost 08, 10, 13 to 17, 19, 21 to 37, 39 to 49 (the robot pacing between the crash and the drift)
- comet 04, 06, 14, 19, 27, 29, 31 to 33, 35, 36, 39 to 41, 43 to 45, 47 to 49
- hollow 08, 10, 14, 17, 22 to 24, 26, 33, 36 to 38, 46
- volt 02, 04, 08, 11, 14, 19, 24, 27, 32, 37, 39, 40, 42, 43, 45 to 47, 49
- colossus 14, 19, 21, 23, 25, 26, 28 to 35, 37 to 49
- tangle 06, 16, 18, 19, 22 to 30, 32 to 37, 39 to 49
- crown 02, 04, 07, 09, 11, 16, 18, 20, 23, 24, 26 to 31, 34, 36 to 48

Not covered by this set at all: the backpack, journal, shop and puzzle windows (the robot never opened them), and any scene past the first two or three on each island.
