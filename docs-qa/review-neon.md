# Driftwind Isles — Story & Puzzle Review

**Coverage:** Read and code-verified all 10 island digests (`/tmp/story/digest/<island>.md`), all 10 playthrough scripts (`/tmp/dw-<island>/play*.mjs`), `src/SAGA.md`, `src/STORYKIT.md`, `src/API.md`, `src/core/story.js`, `src/core/main.js`, and all 10 island scripts (`src/islands/*.js`). No islands or puzzles were skipped; every issue below is verified in source.

---

## 0. Driftwind Harbor (`hub`)

**Verdict:** Driftwind Harbor frames the mystery effectively and gives the player a lively home base that evolves with stamp progress. However, a key finale lore item (`hub_logbook`) is gated behind an optional tutorial sidequest, the sea-chest word lock is ambiguous and tedious, and the arrival emblem signs the spy's own initial on orders meant for him.

- **[major] Crucial saga item (`hub_logbook`, Gale File #18) is gated behind an optional tutorial quest and bypassed by `goal()`.**
  - **Evidence:** `src/islands/hub.js:4006` (`if (!F('hub_pim_done') || has('pimkey')) return pimTalk.call(this);`), `src/islands/hub.js:3938` (`if (F('hub_pim_done')) q.push({ name: 'Old Pim’s memories' ... })`), and `src/islands/hub.js:3923-3925` (`goal()` checks `hubRisen()` before Pim's logbook and never directs players back to Pim at 6+ stamps).
  - **Fix:** Allow Pim's 6-stamp logbook conversation to fire even if `hub_pim_done` is false (or place the well key along the main dock path before launch). Add a journal goal nudge at 6–7 stamps (`"Old Pim on Main Street has something to show you"`) when `!S.saga.includes('hub_logbook')`.

- **[major] Sea-chest lock (`HOME`) has an ambiguous clue and tedious 26-letter click-only dials.**
  - **Evidence:** Corvina's statue plaque (`src/islands/hub.js:3474`) reads `*“FLY HIGH, COME HOME.”*` — three 4-letter words (`HIGH`, `COME`, `HOME`). Pim (`src/islands/hub.js:4014`) and the puzzle hint (`src/islands/hub.js:3974`) say *"what she always shouted before she took off. It’s carved on her statue."* (`HIGH` fits "taking off" better than `HOME`; if a player first talks to Pim at 6+ stamps, `hub.js:4010` skips `hub_pim_m3`, where he mentions `"brings you home"`.) Also `hubChestPuzzle.key()` (`src/islands/hub.js:3984`) is empty, forcing up to 26 mouse clicks per wheel.
  - **Fix:** Change Pim's clue and the puzzle hint to *"The last word she carved on her own motto — the place every line brings you back to."* Add keyboard letter entry in `hubChestPuzzle.key()` so players can type the four letters directly.

- **[major] Arrival emblem is signed `— Q.`, contradicting who sends vs. receives orders.**
  - **Evidence:** The Gale glider drops an emblem over the dock (`src/islands/hub.js:2806`) scratched `*“Mind the harbor. — Q.”*`, yet `"Q."` is Fennick Quill (`src/islands/hub.js:2827`), who is *already* stationed in Driftwind Harbor sending reports *to* the Captain (`"To the Captain, from your Quill"`).
  - **Fix:** Change the scratch on `hub_emblem` (`src/islands/hub.js:2806`) to `*“Mind the harbor, Q. — T.”*` (or `— V.`), so the glider is delivering orders *to* Quill.

- **[minor] Unmasking scene lets players claim `"I KNEW it!"` with zero clues found.**
  - **Evidence:** `src/islands/hub.js:3375-3389` reorders the choice `['I KNEW it! The ink! The pigeon! The map!', ...]` rather than hiding it when `clues === 0`.
  - **Fix:** Gate that choice behind `clues >= 2` (or dynamically cite only the clues whose flags are set).

- **[minor] Arrival cutscene transition jolts new players and skips introducing Kestrel Hill.**
  - **Evidence:** `src/islands/hub.js:3366-3367`: after reacting to the Gale glider and emblem, Wren immediately drops into the cold-open tutorial (`"You came! And you brought the Kitefish."`) and only mentions Corvina's statue on Kestrel Hill in the returning-save `else` branch.
  - **Fix:** Have Wren bridge smoothly (`"We'll figure out that swirl soon enough — first, let's get you ready to fly..."`) and include the Kestrel Hill statue pointer for new players once the tutorial wraps.

- **[minor] Order/setting slips in hub dialogue and Gazette.**
  - **Evidence:** `src/islands/hub.js:1597` lets the player tell Juno `"Please? It’s for Old Pim."` before speaking to Pim; `src/islands/hub.js:3516` has Fennick say `"you took the long way round the north cliffs"` at 4+ stamps regardless of which island was just finished; `src/islands/hub.js:4044` Gazette stage 7 cites a `"bakery"` that does not exist in Driftwind Harbor.
  - **Fix:** Gate Juno's `"for Old Pim"` choice on `F('hub_pim_met')`; make Fennick's line island-neutral (`"Back from another horizon already?"`); change `"the bakery"` in the stage 7 Gazette to `"Mabel's tea stall"`.

---

## 1. Tidewhistle Cove (`cove`)

**Verdict:** Tidewhistle Cove is an approachable first mystery with clear mechanical puzzles (Moon Lock, Tide Chart, bell chimes, and 532 chest) and fair warnings before flooding the seabed. Its critical flaw is a permanent soft-lock if a player uses the Sky Map during the Snapjaw boss fight, alongside a Siphon numbering clash.

- **[blocker] Leaving `cove_flood` via the Sky Map before defeating Snapjaw permanently soft-locks the island.**
  - **Evidence:** `src/core/main.js:633,649` allow opening the Sky Map (`M` or Map button) during boss fights. `ISLANDS.cove.start` is static (`'cove_dock'`, `src/islands/cove.js:22`). Once `coveBellPuzzle` sets `cove_tide`, `coveTideComes()` (`src/islands/cove.js:3233`) is the *only* transition to `cove_flood`; the dock ladder locks permanently (`src/islands/cove.js:1138`), and Nell in `cove_works` (`src/islands/cove.js:6200`) only says `"GO, partner, GO!"` without sending the player to `cove_flood`.
  - **Fix:** Make `ISLANDS.cove.start` a getter returning `'cove_flood'` whenever `F('cove_tide') && !F('cove_boss_won')`, AND have Nell (or the dock's `cove_works` exit / pier edge) send the player directly back into `cove_flood` while `!F('cove_boss_won')`.

- **[major] Siphon and Work Order numbering call Island #1 `"No. 2"`.**
  - **Evidence:** `src/islands/cove.js:5255` (`Work Order No. 2: Tidewhistle`, `Siphon No. 2`) and `src/islands/cove.js:6246` (`"Siphon Number Two, collected."`).
  - **Fix:** Renumber to `Work Order No. 1` / `Siphon No. 1` (or align all 8 islands' order numbers consistently — see Saga section).

- **[minor] Muckle's ledger sends players looking in his boot crate for a gear that is actually on the lighthouse roof.**
  - **Evidence:** Muckle's ledger (`src/islands/cove.js:145`) says `"little one in my boot crate"`, while the Minnow Gear sits in the gull nest atop the lighthouse (`src/islands/cove.js:1967`, explained only if you talk to Margo). Nothing in Muckle's stockroom bridges the gap.
  - **Fix:** Add an inspectable `"Chewed Boot Crate"` prop in Muckle's stockroom with a white gull feather (`"Scratched open, with a big white gull feather caught on the lid. Something flew off toward the lighthouse."`).

- **[minor] Snapjaw boss `onPower` vertical range and actor-priority quirks.**
  - **Evidence:** In Phase 2 (`src/islands/cove.js:5724, 5796-5801`), the Spar Ring is at `y = 262`, while `src/core/story.js:173` only dispatches `onPower` within `Math.abs(a.y - P.y) < 260`, so pressing `Q` from `P.y > 522` skips the `'Too low!'` toast and triggers a generic grapple hop. In Phase 3 (`src/islands/cove.js:5720-5725`), Actor 0 (`Snapjaw’s wind-up key`) evaluates before Actor 2 (`Mast Ring`), flashing `'Get up on the yard, closer to the key!'` even as you successfully grapple up to the Mast Ring.
  - **Fix:** Handle Spar Ring / Mast Ring grapple checks in `SCENES.cove_flood.onPower` before falling through to Snapjaw's key, and widen the vertical threshold for the `'Too low!'` hint to `320`.

---

## 2. Glowmoss Hollow (`moss`)

**Verdict:** Glowmoss Hollow's layered puzzles (mirrors, frog choir, glyph rubbing, moonwheel, lumen relay) are well-clued and resilient against reload soft-locks. However, its v3 arrival hook broke the island's timeline across half the NPC dialogue, and its journal goal shows stale instructions right after lighting the Moon Lantern.

- **[major] V3 arrival hook ("cracked minutes ago") directly contradicts NPC dialogue ("three nights ago") and Wick's summit rescue.**
  - **Evidence:** In `src/islands/moss.js:5331`, the Moon Lantern cracks live upon arrival, and Wick (`src/islands/moss.js:5516`) says `"not an hour ago"`. Yet Maestro Croakley (`src/islands/moss.js:2319`: `"for the first time in three nights"`), Juniper Pell (`src/islands/moss.js:2775`: `"Three nights ago a little old firefly flew straight in"`), Chef Bramblebuns (`src/islands/moss.js:1564`: `"been up all night fussing"`), and Nettle (`src/islands/moss.js:1585`: `"so dark lately"`) all speak as if the Hollow has been dark for three nights. Worse, Wick (`src/islands/moss.js:5527`) hands over the cracked Moonglass claiming he `"rescued it from the summit... again tonight"`, even though the lantern just broke minutes ago and shadow-thorns block the bridge.
  - **Fix:** Make the arrival flare the *latest* flicker after three darkening nights (Buffo's Gloom Engine has been dimming the lantern for three nights, and tonight's crack finally extinguished it), and have the cracked Moonglass tumble down into the glade during the arrival quake for Wick to pick up rather than claiming he climbed past the thorns.

- **[major] Journal `goal()` displays an already-completed instruction between lighting the lantern and picking up Gale File 1.**
  - **Evidence:** `src/islands/moss.js:5201, 5232`: after `moss_lit` and `moss_epi_page` are set, `moss_epilogue` remains false until the player picks up `moss_filep1` (`src/islands/moss.js:6518`). During that window `mossGoal3()` falls through to line 5232: `'Use the firefly jar on the Moon Lantern!'` — even though the lantern is already lit and the jar is empty.
  - **Fix:** Add `if (F('moss_epi_page') && !F('moss_epilogue')) return 'Pick up the Gale paper dropped on Moonwatch Summit.';` above line 5232 in `mossGoal3()`.

---

## 3. Frostgear Peak (`frost`)

**Verdict:** Frostgear Peak builds strong environmental puzzles around weather instruments, lodge landmarks, and updraft gliding. It suffers from a fatal Map-exit soft-lock during the avalanche sequence, a self-contradictory villain plan, and a poorly signposted Phase 3 boss input.

- **[blocker] Leaving `frost_avalanche` via the Sky Map permanently soft-locks the island.**
  - **Evidence:** `frostTwist()` sets `frost_twist` and warps to `frost_avalanche`. If the player opens the Map (`src/core/main.js:633,649`), visits another island, and returns (`ISLANDS.frost.start` is static `'frost_camp'`, `src/islands/frost.js:28`), Gondola No. 7 is broken (`src/islands/frost.js:7108`: `F('frost_twist') && !F('frost_sleet_beaten')`), blocking `frost_roof` (whose `onEnter` at `L7387` is the only redirect to `frost_avalanche`), East Ridge is blocked (`src/islands/frost.js:7104`: `!F('frost_avalanche')`), and Thistlecog's Workshop is locked (`src/islands/frost.js:6824`: `!F('frost_avalanche')`).
  - **Fix:** Make `ISLANDS.frost.start` a getter returning `'frost_avalanche'` when `F('frost_twist') && !F('frost_avalanche')`, and add an alternate re-entry trigger at Base Camp (e.g., speaking to Ziggy or clicking the broken gondola station) to relaunch the avalanche escape.

- **[major] Agent Sleet's plan contradicts itself between Act 2 and the Epilogue.**
  - **Evidence:** In `frostTwist` (`src/islands/frost.js:7424`) and `frost_core` (`src/islands/frost.js:7354`), Sleet steals the crystal *right when you are about to restore Nimbus*, declaring `"We want Nimbus to OVERLOAD"` by jamming the crystal in backwards and fighting to stop you. Yet in `frostFinale3` (`src/islands/frost.js:7493`) and `frost_file1` (`src/islands/frost.js:7572`), the plan was *"Wait for a hero. When the hero fixes everything, the Windstone will flare"* — meaning Sleet's theft actively delayed and undermined his own orders.
  - **Fix:** Have Sleet jam Nimbus backwards specifically to *spike pressure to maximum before you fix it* so the eventual restoration flare is ten times brighter (and say so explicitly in `frostTwist` and `frost_core`: `"The higher the overload before a hero fixes it, the bigger the flare!"`).

- **[major] `frost_core` Phase 3 hides its best control (`Q`) and tells players to click Flurry on an icy floor; Phase 2 stomp targeting is finicky.**
  - **Evidence:** In Phase 3 (`src/islands/frost.js:7250`), Flurry says `"Click me when he’s right over a valve and I’ll FREEZE his propeller!"`, making players chase Flurry across an ice floor while dodging dual snowballs — even though `SCENES.frost_core.onPower` (`src/islands/frost.js:7346`) lets pressing `Q` from anywhere trigger `frostCoreFreeze()` with zero mention to the player. In Phase 2 (`src/islands/frost.js:7280, 7323, 7343`), the stomp platform is only `160px` wide atop a pod oscillating `840px` horizontally while floor gusts push the player (`L7298`), forcing even `play3.mjs:242` to teleport onto the pod.
  - **Fix:** Change Flurry's Phase 3 line (`L7250`) to `"Press Q (or click me) when he’s right over a glowing valve and I’ll FREEZE his propeller!"`. In Phase 2, widen the stomp hitbox to `210px` and pause the pod briefly at the ends of its sweep above the center updrafts.

- **[minor] Compass direction to Driftwind Harbor is wrong.**
  - **Evidence:** `/tmp/story/digest/frost.md:817` says Driftwind Harbor is `"Far to the south"`, but on the map Frostgear Peak is `(750, 400)` and Driftwind Harbor is `(470, 300)` — **northwest**.
  - **Fix:** Change `"Far to the south"` to `"Far to the northwest"`.

---

## 4. The Comet Line (`comet`)

**Verdict:** The Comet Line has standout detective puzzles (Morse `FLARE`, star-to-H cipher, luggage tag `534`, power coupling) and clean boss/roof reload protection via its dynamic `start` getter. Its mystery logic cracks on a 25-minute telegram timestamp impossibility, an uncollected Siphon at the finale, and an unwarned point of no return that permanently locks out Gale File #2.

- **[major] Wickery's decoded telegram describes the 9:40 robbery in past tense — sent at 9:15.**
  - **Evidence:** The train enters Twilight Tunnel at **9:40** (`src/islands/comet.js:1519`), when the Comet Heart is stolen. Yet Gus (`src/islands/comet.js:2811`) and the telegram header (`src/islands/comet.js:3316`) timestamp the message **9:15**, and the decoded text (`src/islands/comet.js:3338`) reads in past tense: `"GOT THE BIG SPARK IN THE TUNNEL. HID IT IN GRANNYS LANTERN. LANTERN SALES WILL SOAR. — MOTH"` — 25 minutes *before* the tunnel or theft. The lantern-sales motive also clashes with Wickery's unmasking (`src/islands/comet.js:1632`: `"Lanterns? Pfft. I never cared about lanterns."`) and `comet_file1` (`src/islands/comet.js:5536`: Tock paid him in lamp oil and forbade keeping the stone).
  - **Fix:** Change the telegram's wording to future-tense orders/confirmation (`"TAKING THE BIG SPARK IN THE 9:40 TUNNEL. STASHING IT IN GRANNYS LANTERN TILL THE FLARE. SEND MY OIL. — MOTH"`) and drop `"LANTERN SALES WILL SOAR"`.

- **[major] Finishing `cometCouplingPuzzle` permanently locks the train with no warning, making Gale File #2 (`comet_file2`) unobtainable.**
  - **Evidence:** Solving `cometCouplingPuzzle` (`src/islands/comet.js:3432`) immediately warps to `comet_lanternfall` and flips `ISLANDS.comet.start` (`src/islands/comet.js:8`) to `'comet_lanternfall'`. `SCENES.comet_lanternfall` (`src/islands/comet.js:3212-3240`) has no door back onto the train, permanently locking out `secret_comet_satchel` (`comet_file2` in `comet_gangway`, which also locks out Hub's `"Gale Archivist"` badge) and all missed train secrets/sidequests.
  - **Fix:** Add an `"Explore the Parked Train"` door at Lanternfall Station (reopening the cars safely post-arrival so players can collect missed secrets and `comet_file2`), or warn clearly before restarting the engine.

- **[major] The full Comet Siphon is left on a box at Lanternfall Station and never retrieved by the Gale.**
  - **Evidence:** `src/islands/comet.js:6518-6553`: Engineer Mags pulls the full Siphon out onto a platform crate while Constable Brindle arrests Wickery. Nobody from the Gale ever retrieves it, yet Wickery gloats `"Mister Tock always gets his flare"` and Vex later uses the Comet slipstream in `crown.js:1174`.
  - **Fix:** Have the full Siphon pop tiny brass wind-vanes and zip into the clouds toward Driftwind Harbor the moment Mags sets it down (matching Colossus Cay's self-launching Siphon at `colossus.js:799`), or have Bramble & Brine swoop by on a glider to snatch it.

- **[major] `comet_file2` states the wrong number of remaining Siphons (`4 + 5 = 9`).**
  - **Evidence:** `src/islands/comet.js:5538`: `"Siphon No. 4 drinks the Comet flare. Five to go. Then the Stormcrown wakes."` There are only **8** story islands/Windstones.
  - **Fix:** Change `"Five to go."` to `"Four to go."`.

---

## 5. Hollowmoor Manor (`hollow`)

**Verdict:** Hollowmoor Manor delivers tight, fair spooky-house puzzles (bookshelf, candlesticks, mirror portrait, hedge rhyme, Pepper's Ghost) with zero chase soft-locks. Its finale shares the uncollected-Siphon flaw, and two key dialogue scenes cite optional clues the player may never have inspected.

- **[major] The Hollowmoor Siphon stays bolted in the Starwell wall in front of the heroes and is never collected by the Gale.**
  - **Evidence:** `src/islands/hollow.js:2228, 2277-2288`: Bramble & Brine already fled before the Starwell is relit, Dash Dazzleby is trapped under the Great Bell, and the full Siphon remains bolted in the Starwell wall with no Gale retrieval.
  - **Fix:** Once the Starwell flares, have the Siphon pop loose from the masonry on tiny vanes (or get yanked up the chimney by a Gale tether line) so its delivery to the Stormcrown is shown on screen.

- **[major] Accusation and séance dialogue assumes the player found specific optional clues (including an untracked crate).**
  - **Evidence:** Only 3 of 4 clues (`prints`, `slide`, `rack`, `glint`) are required to trigger the séance (`src/islands/hollow.js:207, 230`), yet `hollowIvyTalk` (`src/islands/hollow.js:1161`) unconditionally cites star footprints and the magic lantern/costume rack, and `hollowBossIntro` (`src/islands/hollow.js:2115`) unconditionally cites star footprints, Dazzle-Kicks, *and* `"a fog machine with a Gale swirl on the lid"` from the optional `Equipment Crate` (`src/islands/hollow.js:809`), which sets no clue flag at all.
  - **Fix:** Build the cited evidence list dynamically from whichever clue flags the player actually set (and set a `hollow_clue_fog` flag on inspecting the `Equipment Crate`).

- **[minor] Compass direction to Driftwind Harbor is wrong.**
  - **Evidence:** `/tmp/story/digest/hollow.md:488` says `"Something far to the north is drinking the sky"`, but Hollowmoor is `(95, 250)` and Driftwind Harbor is `(470, 300)` — **east-southeast**.
  - **Fix:** Change `"far to the north"` to `"far to the east"`.

---

## 6. Voltage Bay (`volt`)

**Verdict:** Voltage Bay is mechanically one of the cleanest islands: its electricity puzzles (grounding rod, truck circuit, pigeon-whistle elimination, 2-4-3 Bottle cells, and 3-phase Gallant-Tron boss with Fizz's crate-reset button) are educational, fair, and Map-exit safe. Its issues are saga continuity (uncollected Siphon, `"Siphon No. 7"` + `"nine flares"`) and minor Case Board polish.

- **[major] The Voltage Bay Siphon is never retrieved by the Gale.**
  - **Evidence:** `src/islands/volt.js:1144-1151`: Kilowatt, Warden Brick, and the hero stand in the Core looking at the full yellow Siphon bolted behind the Voltstone pedestal while Gallant is marched off to the Bottle. Nobody from the Gale takes it.
  - **Fix:** Trigger the Siphon to detach and rocket up through the open roof shaft (the same roof opening used by the lightning rod in Phase 3) on wind-vanes as everyone watches.

- **[major] Gale Files misnumber Voltage Bay as `"Siphon No. 7"` and claim the Stormcrown needs `"nine flares"`.**
  - **Evidence:** `src/islands/volt.js:124` (`volt_file1`) calls Island #6 (`order: 6`) `Siphon No. 7`, and `src/islands/volt.js:126` (`volt_file2`) says `"the Stormcrown needs nine flares."`
  - **Fix:** Change `Siphon No. 7` to `Siphon No. 6` and `"nine flares"` to `"eight flares"`.

- **[minor] Case Board lets players blindly accuse without interviewing suspects, and wrong guesses spoil uncollected facts.**
  - **Evidence:** `src/islands/volt.js:823-852`: `voltCaseBoard` enables the `ACCUSE` button for every suspect even while their rows display `? (ask around)`, and clicking the wrong suspect prints exact evidence (e.g., `"Director Kilowatt’s card is V-07..."`) that the player may never have uncovered.
  - **Fix:** Require at least 2 suspect interviews (or show `"Gather more facts first"`) before enabling `ACCUSE`, and make wrong-guess messages generic (`"Check their access card and glove size again — not every clue matches them."`).

---

## 7. Colossus Cay (`colossus`)

**Verdict:** Colossus Cay weaves simple machines, astronomy, and sound-speed science seamlessly into memorable trials and a standout giant-climbing climax (and is the first later island to explain how a Siphon flies home on vanes). However, it has a permanent Map-exit soft-lock after calling the Warden, two permanently missable secrets, a conflicting bonus timer, and a swallowed dialogue bug on Threeface's midnight riddles.

- **[blocker] Leaving `colo_giant`, `colo_shoulders`, or `colo_steps` via the Sky Map permanently soft-locks the island.**
  - **Evidence:** Calling the Warden sets `colo_called_go` permanently (`src/islands/colossus.js:1787`). `ISLANDS.colossus.start` (`src/islands/colossus.js:13`) returns `'colo_harbor'` until `colo_done`. `SCENES.colo_stormtemple.onPower` (`src/islands/colossus.js:1819`) requires `!F('colo_called_go')`, and no door or exit anywhere in the island leads back to `colo_giant`, `colo_shoulders`, or `colo_steps` before `colo_done`.
  - **Fix:** Make `ISLANDS.colossus.start` resume at `'colo_steps'` if `F('colo_boss') && !F('colo_heart_home')`, `'colo_shoulders'` if `F('colo_climbed') && !F('colo_boss')`, and `'colo_giant'` if `F('colo_called') && !F('colo_climbed')`; also allow clapping at the temple overlook again whenever `F('colo_called_go') && !F('colo_heart_home')`.

- **[major] Two of the 6 counted secrets are permanently missable with no warning.**
  - **Evidence:** `secret_colossus_labyrinth` (`src/islands/colossus.js:1626`) only spawns in Chamber III (`COLO.lab.room === 2`), but `SCENES.colo_labyrinth.onEnter` (`src/islands/colossus.js:1628`) forces `COLO.lab.room = 4` forever once `colo_t_lab` is set. `secret_colossus_heartplate` (`src/islands/colossus.js:1901`) sits inside `colo_giant`, which cannot be revisited after reaching `colo_shoulders`.
  - **Fix:** Add an option at the Labyrinth's entrance plaque to re-walk Chambers I–IV after `colo_t_lab`, and let players replay `colo_giant` via the Echo Stone (or move `secret_colossus_heartplate` to the sleeping Warden's cradle in `colo_sleepers`).

- **[major] Echo Stone advertises the wrong time limit for the Stair Sprinter bonus.**
  - **Evidence:** `src/islands/colossus.js:1813` (`Echo Stone`): `"(bonus: under 40 seconds)"`, whereas `coloBonus()` (`src/islands/colossus.js:134`) and `coloChaseEscape()` (`src/islands/colossus.js:2126-2127`) require **under 25 seconds**.
  - **Fix:** Change `"under 40 seconds"` in `src/islands/colossus.js:1813` to `"under 25 seconds"`.

- **[minor] `coloOwlMidnight()` calls `say()` twice synchronously, wiping out the Midnight intro line, and mis-awards `colo_owl`.**
  - **Evidence:** `src/islands/colossus.js:1158-1160` calls `say(...)` for the Midnight Face intro on `step === 0`, then immediately calls `say(...)` again for riddle 0, overwriting the first dialog. Winning Midnight Riddles also grants `badge('colo_owl')`, whose description (`L220`) is `"Answered all three of Threeface’s riddles without a single wrong guess."`
  - **Fix:** Concatenate the `step === 0` intro line into the same `say([...])` array as riddle 0, and remove the duplicate `badge('colo_owl')` grant on line 1160 (or add a dedicated `colo_midnight` badge).

- **[minor] Minor staging slips: Tavia in two places at once, and off-screen speakers in the epilogue.**
  - **Evidence:** `SCENES.colo_village` shows Tavia (`src/islands/colossus.js:821`, `cond: () => !F('colo_twist')`) even after `coloFriezeSolved` sends her to `colo_cliffs`. In `coloEpilogue()` (`src/islands/colossus.js:794, 801-806`), Oracle Velloa and Doro speak in `colo_village`, but neither is in `SCENES.colo_village.actors`.
  - **Fix:** Hide village Tavia once `F('colo_frieze')` is set, and add conditional epilogue actors for Oracle Velloa and Doro in `SCENES.colo_village` when `F('colo_heart_home') && !coloDone()`.

---

## 8. Tanglewatch (`tangle`)

**Verdict:** Tanglewatch's four time-hop spokes (clockoak, gearbridge, Babylonian watchword, aged key) are clever, well-clued, and mechanically rock-solid. However, the island's two biggest time-travel premises fail basic arithmetic (a 9-year-old from 300 years ago somehow aged 61 years to Today, and the 300-year Founders' Box waits 600 years), alongside an `"Order No. 9"` saga clash and minor finale slips.

- **[major] Tilly/Ottilie timeline breaks by 239 years.**
  - **Evidence:** Founding Day is explicitly **300 years ago** (`src/islands/tangle.js:16, 82, 1577, 1583`). Tilly is **9 years old** on Founding Day (`src/islands/tangle.js:1593`), yet in Today Ottilie says four times (`src/islands/tangle.js:1596, 1601, 1620, 2204`) that she waited **sixty-one years** (`9 + 61 = 70`), with no explanation of how she skipped 239 years to reach Today.
  - **Fix:** Add one warm, in-world explanation during `tgOttTwist` (`src/islands/tangle.js:1596`): `"A clockmaker who works right beneath the Time-Bell ages slowly, dear — time ticks gently under its pendulum. Three hundred years for the town, sixty-one for me."`

- **[major] Founders' Box and Time-Lock treat Founding Day → Future as 300 years instead of 600 years.**
  - **Evidence:** Founding Day is 300 years *before* Today (`src/islands/tangle.js:82`), and Clockwork Future is 300 years *after* Today (`src/islands/tangle.js:84`) — **600 years** apart. Yet Today's cornerstone plaque (`src/islands/tangle.js:1773`) says `"To be opened in three hundred years — THAT'S NEXT TUESDAY!!"`, while opening it in the **Clockwork Future** (`src/islands/tangle.js:1778`) says `"Three hundred years have passed... It waited three hundred years for me!"` and Tock says `"Three hundred years I've scratched at that lock"` (`L2068`).
  - **Fix:** Have the Founders' Box be sealed `"for six hundred years"` (with Today's chalk saying `"HALFWAY THERE — 300 TO GO!"`), or change the plaque in Today to say `"Sealed on Founding Day — waiting for the 600th Jubilee"`, and update `tgBoxTalk` (`L1778`) and `tgTimeLockTalk` (`L2056`) to say `"at least three hundred honest years"` / `"Six hundred years have passed!"`.

- **[major] Gale File #16 labels the 8th island `"Order No. 9"` / `"Mark IX"`.**
  - **Evidence:** `src/islands/tangle.js:9` (`order: 9`), `src/islands/tangle.js:241-242` (`Order No. 9: The Hourglass Gulp`, `Mark IX`), and `src/islands/tangle.js:2218` (`"Order No. 9."`). Tanglewatch is the 8th story island (`order: 8` does not exist anywhere in the game).
  - **Fix:** Change `order: 9` to `order: 8` and rename `Order No. 9` / `Mark IX` to `Order No. 8` / `Mark VIII`.

- **[minor] Sundial puzzle draws the `"noon sun"` in the north-east and casts a southward shadow.**
  - **Evidence:** `src/islands/tangle.js:1848-1859`: `N` is at 45° (top-right), `"noon sun"` is drawn right next to `N` at `(560, 70)`, and the solved shadow points bottom-left (`S`). In the northern hemisphere (where a gnomon points north), the noon sun is in the south so the noon shadow points north.
  - **Fix:** Draw the `"noon sun"` near the bottom-left (`S`) and cast the solved shadow up-right toward `N` (`0, -110` direction, matching the text `"Its noon shadow stretches... pointing true north"`).

- **[minor] Finale unconditionally celebrates optional sidequests, and Ottilie gives the wrong compass direction to Driftwind Harbor.**
  - **Evidence:** `src/islands/tangle.js:2198, 2235`: Ned says `"my lunch is eaten"` / `"somebody brought me a fresh sandwich"` even if `!F('tangle_lunch_done')`. `src/islands/tangle.js:2234`: Juni says `"I just sold forty lemonades! With SALT!"` even if `!F('tangle_juni_done')`. `src/islands/tangle.js:2218`: Ottilie points `"North, over Driftwind Harbor"`, but Tanglewatch is `(480, 105)` and Driftwind Harbor is `(470, 300)` — **due south**.
  - **Fix:** Condition Ned's and Juni's celebration lines on `F('tangle_lunch_done')` and `F('tangle_juni_done')`, and change `"North, over Driftwind Harbor"` to `"South, over Driftwind Harbor"`.

---

## 9. The Stormcrown (`crown`)

**Verdict:** The Stormcrown is an ambitious, satisfying finale whose eight-power wings, auto-equip safety nets, and dual-path emotional climax (logbook vs. Old Pim's arrival) pay off the mechanical arc cleanly. Its biggest weak spots are zero mid-fight power-switching signposting during Vex's Phase 2/3 boss battle, guaranteed continuity contradictions with earlier islands (Fennick's unmasking, Buffo/Sleet in the brig, mismatched logbook text, wrong party guests), and post-game secret lockouts.

- **[major] Vex's boss fight (`crown_storm`) requires switching among 3 powers mid-fight with zero in-scene prompts, hook-ring actors, or equip shortcuts.**
  - **Evidence:** Unlike all 6 wing scenes (which provide clickable `crownGateSay` actors with 1-click `Equip` buttons), `SCENES.crown_storm` (`src/islands/crown.js:1943-1978`) has no `crownGateSay` actors and no clickable `Hook Ring` actors. Phase 2's `High Rod` sits at `y = 140` (210px above the `y = 350` step, requiring `cove_grapple` or `volt_bound`, yet Phase 2's intro at `L1855` never mentions grappling or hook rings). Phase 3 (`L1856`) requires swapping between **Ghost Step** (grille), **Anchor Grapple** (high feed), and **Slow Tick** (fan feed) while dodging gusts every 1.9s, with no reminder that you can open `Journal → Powers` mid-fight.
  - **Fix:** Add clickable `Hook Ring`, `Grille`, and `Fan` hint/quick-equip actors (or an on-HUD power-cycle button `[Tab]` / quick bar) in `crown_storm`, and mention power-switching explicitly in Phase 2/3's narration (`"Open your Journal (J) anytime to swap powers — try Anchor Grapple for the high ledge, Ghost Step for the grille, and Slow Tick for the fan!"`).

- **[major] Fennick Quill's reveal in `crown_vents` directly contradicts his mandatory unmasking in Driftwind Harbor.**
  - **Evidence:** `ISLANDS.crown.locked()` (`src/islands/crown.js:32`) requires `saga_crown_risen`, which is set in the exact same Hub dock cutscene (`src/islands/hub.js:3375-3410`) where Wren unmasks Fennick Quill as the Gale spy and chases him out of town. Yet `crownFennickMeet()` (`src/islands/crown.js:1616-1617`) has `{name}` gasp `"Fennick Quill?! The mapmaker from the harbor?"` and Fennick smugly ask `"Surprised?"`.
  - **Fix:** Rewrite `crownFennickMeet` (`src/islands/crown.js:1615-1618`) to acknowledge the Hub confrontation: `me: "Fennick Quill! I knew we'd catch up with you."` / `Fennick: "Ah, my favourite customer! Left the harbor in a hurry, didn't I? Every chart I ever sold you had a little Gale swirl in the corner..."`.

- **[major] Brig prisoners contradict their own names, missions, and outcomes from `moss` and `frost`.**
  - **Evidence:** In `src/islands/crown.js:1277-1278, 1501-1502, 2292-2293`:
    - **Buffo Brassbuckle** (`src/islands/moss.js:5955, 6436`) is called only **`The Lantern-Polisher`**, says `"I got caught"` (`L1502`) even though Bramble & Brine extracted him *with* the full Glowmoss Siphon, and contradicts himself two scenes later (`L1502`: `"I got very good at it, actually"` vs. `L1278`: `"I never polished a single lantern"`).
    - **Agent Sleet** (`src/islands/frost.js:7423`: `"Professor? Oh, I’m not a professor. I’m a PROFESSIONAL. Agent Sleet"`) is called **`Professor Sleet`** and claims Vex locked him up for `"failing"` (`L1501`), even though Tock extracted him *with* the full Frostgear Siphon (`src/islands/frost.js:7492-7500`).
  - **Fix:** Name them **Buffo Brassbuckle** and **Agent Sleet**, unify Buffo's dialogue so he really did enjoy polishing, and have *all* brig inmates locked up for the same consistent reason Bramble already gives (`L1544`): they asked too many questions about the fortress creaking (not because they failed their Siphon runs).

- **[major] `crownReveal` reads different logbook entries than `SAGA.hub_logbook`, and `crownFriendFor` puts 300-years-dead Mayor Constance and random Bait Bev at the Homecoming Party.**
  - **Evidence:** `src/islands/crown.js:2045` reads `"Day 1... Day 40 (kite canvas)... Day 200... Day 365"` from Pim's logbook, whereas the actual logbook the player collected in Hub (`src/islands/hub.js:2828`) reads `"Day 1... Day 9 (Reef of Teeth)... Day 74 (copper goggle buckle)... Day 211... Day 365"`. Separately, `crownFriendFor()` (`src/islands/crown.js:2195-2206`) grabs the first matching actor in each island's `start` scene, picking **Mayor Constance** (who lived 300 years ago on Founding Day, `src/islands/tangle.js:724`) for Tanglewatch and **Bait Bev** (`src/islands/volt.js:265`) for Voltage Bay instead of Ottilie and Fizz.
  - **Fix:** Replace `logLines` in `src/islands/crown.js:2045` with verbatim excerpts from `SAGA.hub_logbook.text`. Replace `crownFriendFor()`'s heuristic scan with an explicit 8-entry map (`cove -> Quayle/Nell`, `moss -> Tansy/Wick`, `frost -> Thistlecog`, `comet -> Bellweather`, `hollow -> Ivy`, `volt -> Fizz`, `colossus -> Kip/Archon Fig`, `tangle -> Ottilie`).

- **[major] All 6 Stormcrown secrets become unreachable without a full `crownReplay()` after launching / finishing.**
  - **Evidence:** `ISLANDS.crown.start` (`src/islands/crown.js:27`) locks to `crown_party` after completion (`crown_escaped`/`crown_done`), and `SCENES.crown_party` (`src/islands/crown.js:2270-2297`) has no doors back to `crown_loft` or `crown_atrium`. Similarly, once `crown_launched` is set, `crown_loft` (`secret_crown_loft`) cannot be revisited without wiping story progress via `crownReplay()`.
  - **Fix:** Add a `"Sail Loft"` door and a `"Board the Grounded Stormcrown (Atrium)"` dock boat in `crown_party` (since Corvina says `"The Stormcrown is parked in your bay"`, `L2232`) so players can hunt missed secrets without restarting the whole finale.

- **[minor] Small continuity slips in `crown` dialogue.**
  - **Evidence:** `crownLiftTalk` (`src/islands/crown.js:1208`) silently returns `crown_line` if you board the lift without talking to Bramble first (no explanation of how you recovered it from Vex); `crownVexMeet` (`L1174`) lists only the original 4 islands in the Windwell; `crownPimTalk` (`L620`) says `"That statue in the square"` even though Hub's statue is on Kestrel Hill (`hub.js:3480`); `crownPartyCutscene` (`L2238, 2294`) omits `"FLY HIGH, COME HOME."` from the old plaque.
  - **Fix:** Have Bramble shout `"Catch! Your rope!"` when `crownLiftTalk` auto-returns `crown_line`; add Hollowmoor, Voltage Bay, Colossus Cay, and Tanglewatch to Vex's Windwell line; change `"in the square"` to `"up on Kestrel Hill"`; match the old plaque text to `hub.js:3474`.

---

## The Saga as a Whole

1. **Corvina's core backstory contradicts itself on "cut vs. snapped" and where she keeps the rope.**
   - `crownReveal` (`src/islands/crown.js:2051-2058`) hinges the entire saga's redemption on Corvina believing *"They CUT me loose"* and realizing for the first time from the frayed ends: *"It wasn't cut. It... snapped."*
   - Yet Corvina herself writes `"my tow-line snapped"` in `colo_file2` (`src/islands/colossus.js:229`) and `"I was holding a snapped tow-line"` in `hollow_file2` (`src/islands/hollow.js:127`). Meanwhile `cove_file2` (`src/islands/cove.js:5257`) says she keeps a *frayed blue tow-line in a glass case in her cabin*, whereas `crown.js:1274, 2057` says she keeps a frayed rope stub tied to her gauntlet and rubs it every night — making it implausible she never noticed in 30 years that her own end was frayed, not cleanly cut.
   - **Fix:** Make Corvina's belief consistently *"They cut me loose — or dropped the line and never looked back"* across `colo_file2` and `hollow_file2` (replace `"snapped"` with `"went slack"` / `"parted"` in her letters), remove `"frayed"` from `cove_file2` (and match her cabin/gauntlet stub), and explain in `crownReveal` that salt-rot blurred her half until matching Pim's cleanly frayed twin proves it snapped under full tension while someone held on.

2. **A cut 9th island (`order: 8` missing) leaves broken Siphon numbers and `"nine flares"` references across the Gale Files.**
   - `ISLANDS.<id>.order` runs `0 (hub), 1 (cove), 2 (moss), 3 (frost), 4 (comet), 5 (hollow), 6 (volt), 7 (colossus), 9 (tangle), 99 (crown)` — `order: 8` does not exist.
   - Consequences: `cove_file1` (`cove.js:5255`) says `Work Order No. 2` / `Siphon No. 2`; `comet_file2` (`comet.js:5538`) says `Siphon No. 4... Five to go` (= 9); `volt_file1` (`volt.js:124`) says `Siphon No. 7`; `volt_file2` (`volt.js:126`) says `"nine flares"`; `tangle_file1` (`tangle.js:241`) says `Order No. 9` / `Mark IX`. Yet `crown.js` unlocks at **8** stamps, releases **8** ribbons, and crowns you `"Keeper of the Eight Winds"`.
   - **Fix:** Renumber all `order`, `Work Order`, and `Siphon No.` fields cleanly `1..8`, and fix `"Five to go"` → `"Four to go"` (`comet.js:5538`) and `"nine flares"` → `"eight flares"` (`volt.js:126`).

3. **Three of the eight Siphons are never retrieved by the Gale.**
   - In `cove`, `moss`, `frost`, `colossus`, and `tangle`, the game explicitly shows the full Siphon being taken away (snatched by Tock/Bramble & Brine, or self-launching on brass vanes in `colossus`). In `comet` (`L6518`), `hollow` (`L2228`), and `volt` (`L1144`), the full Siphon is left sitting right in front of the heroes while the local villain is arrested or defeated, leaving a plot hole for how those three flares reached the Stormcrown.
   - **Fix:** Adopt `colossus`'s neat self-launching wind-vane Siphon animation in `comet`, `hollow`, and `volt` so every flare visibly flies off toward Driftwind Harbor.

4. **Recurring villain arc drops half the rogue gallery and mishandles the rest.**
   - `crown_brig` brings back Bramble & Brine (great payoff), plus Buffo and Sleet (with wrong names/fates), while `comet`'s Wickery, `hollow`'s Dash Dazzleby, `volt`'s Gallant (bottled), and `colossus`'s Tavia Lark (rescued by Bramble & Brine!) vanish without a single line in `crown`. Tavia Lark in particular was rescued *by Bramble & Brine's sky-skiff* (`colossus.js:2139`), so her absence from the Stormcrown is noticeable.
   - **Fix:** Add one throwaway line from Brine in `crown_brig` (`"Tavia quit on Tuesday and went back to selling snow globes!"`) and fix Buffo's & Sleet's names/reasons for being in the brig.

5. **Minor cross-file detail drift (night vs. dawn, compass directions).**
   - `tangle_file2` (`tangle.js:244`) says Pim rowed out `"Every night"` with a lantern, while `hub_logbook` and `crown.js:2045, 2067, 177` say `"at dawn"` / `"every morning"`.
   - Three islands point the wrong compass direction toward Driftwind Harbor `(470, 300)`: `frost` says south (actually NW), `hollow` says north (actually E/ESE), and `tangle` says north (actually S).
   - **Fix:** Align `tangle_file2` to `"every morning at first light"` (or align `crown` to dusk/dawn consistently), and correct the three compass callouts.

6. **Difficulty curve (ages 8–12 + nostalgic adults):**
   - Overall pacing from `hub` → `cove` / `moss` / `frost` / `comet` → `hollow` / `volt` → `colossus` / `tangle` → `crown` is well calibrated. Puzzles teach real concepts (levers, gears, circuits, refraction/Pepper's Ghost, lift/pressure, base-60 wedges) with fair in-world notes and forgiving checkpoints. The only unfair spikes are the three Map-exit soft-locks (`cove`, `frost`, `colossus`), `frost_core` Phase 2/3 control clarity, and unprompted mid-boss power-switching in `crown_storm`.

---

## Ten Changes That Would Help Most (In Order)

1. **Eliminate the three Map-exit soft-locks in `cove`, `frost`, and `colossus`** (`src/islands/cove.js:22`, `frost.js:28`, `colossus.js:13`, or disable `openMap` during active bosses/chases in `src/core/main.js:633,649`): add dynamic `start` getters and re-entry triggers so players can never brick a save.
2. **Fix Corvina's "snapped vs. cut" contradiction across `colo_file2`, `hollow_file2`, `cove_file2`, and `crownReveal`** (`colossus.js:229`, `hollow.js:127`, `cove.js:5257`, `crown.js:2051-2058`): make her earlier letters consistent with believing she was cut loose, so the rope reveal in the finale genuinely lands.
3. **Fix Tanglewatch's two time-math breaks** (`tangle.js:1596, 1773-1778, 2056`): explain Tilly/Ottilie's 61-vs-300-year age gap (slowed aging beneath the Time-Bell) and reconcile the Founders' Box's 300-vs-600-year wait between Founding Day, Today, and the Clockwork Future.
4. **Add mid-boss power-switching hints and quick-equip hooks to `crown_storm`** (`crown.js:1855-1856, 1943-1978`): explicitly tell players they can swap powers in the Journal during Vex's fight and add clickable Hook Ring / Grille / Fan prompts.
5. **Unify the Siphon/Order numbering (`1..8`) and `"eight flares"` count across the saga** (`cove.js:5255`, `comet.js:5538`, `volt.js:124-126`, `tangle.js:9, 241, 2218`): remove all leftover `"nine flares"` / `"Order No. 9"` / `"Five to go"` remnants from the missing `order: 8` island.
6. **Make the full Siphons visibly escape in `comet`, `hollow`, and `volt`** (`comet.js:6518`, `hollow.js:2228`, `volt.js:1144`): reuse Colossus Cay's self-launching brass-vane escape so all eight flares demonstrably reach the Stormcrown.
7. **Fix `crown.js`'s four continuity errors with prior islands** (`crown.js:1277-1278, 1501-1502, 1615-1617, 2045, 2195-2206`): acknowledge Fennick's Hub unmasking, fix Buffo Brassbuckle & Agent Sleet's names/brig reasons, quote `SAGA.hub_logbook` verbatim, and replace Mayor Constance / Bait Bev at the party with Ottilie and Fizz.
8. **Decouple `hub_logbook` from Pim's optional well-key quest and tighten the `HOME` sea-chest clue + keyboard input** (`hub.js:3923-3938, 3974-3984, 4006-4014`): ensure players don't miss Gale File #18 or get stuck guessing between `HIGH`, `COME`, and `HOME`.
9. **Remove permanent unwarned missables (`comet_file2` on the train, Labyrinth/Giant secrets on `colossus`, Loft/Wing secrets on `crown`)** (`comet.js:3212`, `colossus.js:1628, 1901`, `crown.js:27, 2270`): add post-completion revisit doors so players can earn all secrets and `"Gale Archivist"` without replaying from scratch.
10. **Patch the three biggest single-island plot/mechanics snags:** fix Wickery's 9:15 past-tense telegram (`comet.js:3316, 3338`), clarify Sleet's overload-to-boost-flare motive and document `Q` in `frost_core` Phase 3 (`frost.js:7250, 7424`), and reconcile Glowmoss Hollow's v3 arrival timeline plus post-lantern `goal()` text (`moss.js:5232, 5516-5527`).
