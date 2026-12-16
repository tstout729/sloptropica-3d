# The Stormcrown Saga: story bible for every island

Each island tells a local story with a problem the player can solve. A ferry ticket to a missing pier, a frightened passenger or a promise to a friend can matter as much as the fate of the archipelago.

## The saga in one paragraph

A sky-pirate crew called **the Gale** is secretly behind the trouble on every island. Each island has a wonder powered by a **Windstone**: the cove's clocktower, the Moon Lantern, the weather engine Nimbus, the Comet Heart, and the new islands' wonders. The Gale **does not steal the Windstones**. That is the twist that runs through the whole saga. Its agents *cause a crisis* so the Windstone flares when the hero fixes it, and a hidden brass device called a **Siphon** drinks that flare. On each island you win, the island is saved, and in the epilogue you discover the Siphon and realise **your own victory fed the villain**. The agent escapes and leaves a **Gale File** behind. With enough stolen power, the Gale's flying fortress, **the Stormcrown**, rises over Driftwind Harbor. The last island is the Stormcrown itself, where you use every power you earned.

## The villains

### Captain Corvina Vex, the "Gale Queen"

- **Look:** Leader of the Gale. Storm-grey long coat, copper flight goggles on her forehead, black hair with a white streak, a kite-wing cape, and one brass gauntlet that whips up wind (the **Wind Gauntlet**).
- **Voice:** Calm, witty, never shouts. She treats the player as a worthy rival ("Oh, you again. Good. I hate being underestimated.").
- **Motive:** The Stormcrown can steer every wind in the archipelago. Whoever holds it decides who sails and who flies, and she plans to make every island pay for the wind.
- **Secret (revealed in stages through the Gale Files, paid off in the finale):**
  - Thirty years ago she was **Corvina Kestrel**, Driftwind Harbor's first and greatest Kitefish rider. The statue on the harbor is her.
  - In the Great Squall her tow-line snapped. The harbor believed she was lost and built the statue. She believed the harbor **cut her line** to save itself.
  - The truth is in Old Pim's old logbook: the line snapped, and Pim, then a young dockhand, searched the sea for a whole year.
  - The finale lets the player show her the truth. She is defeated, then redeemed: she turns the Stormcrown's winds back to the islands.

### Her lieutenants (recurring henchmen and comic foils)

- **Mister Tock:** a gangly saboteur in a clock-face mask that changes expression (painted dials). He speaks in ticks ("Tick. Tock. You're late, hero."). He is the Gale's gadget-maker. He builds the Siphons and does the dirty work on several islands.
- **Bramble & Brine:** a pair of bickering Gale grunts, one huge and gentle, one tiny and furious. They are bad at being villains, keep getting caught, and get comedic cameos in several islands.
- **Each island has its own Gale agent**, often disguised as a trusted local. That is the island's twist.

**Shared looks.** So the villains look the same on every island, use these `look` objects (avatar options):

```js
const GALE_VEX = { skin: '#e9c2a0', hair: 'long', hairColor: '#1d1a26', shirt: '#5a6274', pattern: 'none', extra: 'cape', extraColor: '#3a4256', pants: '#2a2838', shoes: '#4a3424', glasses: 'goggles', scarf: '#c9a24a', mood: 'smug' };
const GALE_TOCK = { skin: '#d8d2c0', hair: 'none', hat: 'tophat', hatColor: '#2a2838', shirt: '#7a5a3a', pattern: 'stripe', extra: 'vest', extraColor: '#c9a24a', pants: '#3a3350', shoes: '#2a2030', glasses: 'monocle' };
const GALE_GRUNT = { shirt: '#5a6274', pattern: 'stripe', extra: 'vest', extraColor: '#3a4256', hat: 'beanie', hatColor: '#3a4256', pants: '#2a2838' };
```

Check these against the real option names in `OPTS` and `LOOK_DEFAULT` (src/core/main.js and src/core/avatar.js) and adjust to the nearest valid values. **Keep the colours.** Avoid putting a stray `mood` into a look if it isn't an option. An island that shows Vex or Tock in person gives them a short `model3d` extra (Tock's clock mask, Vex's wing cape and gauntlet glow) only if it is cheap. Otherwise the look alone is fine.

Every Gale member wears the **Gale emblem**: a stylised gust swirl inside a brass ring. Use it on flags, crates, letters and Siphons so players learn to spot it.

## The Siphon (same everywhere)

A brass, lantern-sized device with a glass belly and a gust-swirl emblem. When it drinks a Windstone flare, its belly glows with that island's colour. Each island hides one where the Windstone flares, and the epilogue reveals it.

## Islands, powers and Gale Files

| Island | File | Gale agent and twist | Power earned (POWERS id) | Gale Files (SAGA ids) |
| --- | --- | --- | --- | --- |
| Driftwind Harbor (hub) | hub.js | **Mapmaker Fennick Quill**, a friendly new shopkeeper who sells charts, is the Gale's harbor spy. He is revealed when the Stormcrown rises. | none | `hub_statue` (statue plaque), `hub_logbook` (Pim's logbook, the truth about Corvina, found in the finale build-up) |
| Tidewhistle Cove | cove.js | Muckle was only the paid stooge. **Mister Tock** hired him, and the real target was the tide's Windstone. | `cove_grapple`: **Anchor Grapple** (Q at hook points: zip up or swing across) | `cove_file1`, `cove_file2` |
| Glowmoss Hollow | moss.js | Something gave Gloomble the idea of cracking the lantern: a Gale agent posing as a travelling **"lantern-polisher"**. | `moss_glow`: **Moonglow** (passive bigger light in dark places, and Q flashes to reveal hidden glyph platforms and scare shadow creatures) | `moss_file1`, `moss_file2` |
| Frostgear Peak | frost.js | Flurry was egged on by **"Professor Sleet"**, a fake scientist and Gale agent who wanted Nimbus to overload. | `frost_glide`: **Gust Glide** (passive: hold jump to glide) | `frost_file1`, `frost_file2` |
| The Comet Line | comet.js | Mr. Wickery is the Gale's inside man. Who hired him? Tock's ticket stub. | `comet_dash`: **Comet Dash** (Q: a burst of speed plus an extra air jump for 1.2s) | `comet_file1`, `comet_file2` |
| **Hollowmoor Manor** | hollow.js | Dash fakes a haunting for television. | `hollow_ghost`: **Ghost Step** (Q: become a ghost for 5s and pass through `ghost: true` walls) | `hollow_file1`, `hollow_file2` |
| **Voltage Bay** | volt.js | Headmaster Gallant engineers a crisis to play the hero. | `volt_bound`: **Super Bound** (passive double jump plus a higher jump) | `volt_file1`, `volt_file2` |
| **Colossus Cay** | colossus.js | Tavia Lark stages the Warden’s rampage. | `colo_clap`: **Thunder Clap** (Q: a shockwave that stuns enemies and breaks cracked stone) | `colo_file1`, `colo_file2` |
| **Tanglewatch** | tangle.js | Mister Tock steals the last minute of each hour. | `tangle_slow`: **Slow Tick** (Q: `slowTime(5)` slows hazards and platforms) | `tangle_file1`, `tangle_file2` |
| **The Stormcrown** (FINALE) | crown.js | Vex herself. | none: it uses every power | `crown_file` |

- **Order in the Gale Files (`n`):** hub_statue 1, cove 2–3, moss 4–5, frost 6–7, comet 8–9, hollow 10–11, volt 12–13, colossus 14–15, tangle 16–17, hub_logbook 18, crown_file 19.
- **Two files per island:**
  - File 1 is found on the main story path, at the epilogue Siphon reveal.
  - File 2 is a hidden secret.
  - Together they reveal a piece of the plan and a piece of Corvina's past.
- **Text:** in-world documents such as orders, letters, blueprints and diary scraps, 60–120 words each and fun to read.

## What the player gets to decide

The [Poptropica Help Blog island archive](https://poptropi.ca/island-help/) includes both classic adventures and later editions. Its walkthroughs show what a player actually has to do between the opening and the twist. The examples here describe design techniques. All characters, scenes, art and puzzle rules in this campaign belong to Driftwind.

| Adventure | What changes during play | A useful design precedent |
| --- | --- | --- |
| Driftwind Harbor | Quill sells a five-pier chart. Wren has a ticket to Pier Six. The three games in the Gull’s Nest give optional chart clues. Finding the channel starts a rescue flight with moving targets, cargo weight and a landing. | [Skullduggery](https://poptropi.ca/island-help/skullduggery/) gives a voyage consequences beyond the trip itself. |
| Tidewhistle Cove | Muckle, the man you chased, is now stranded below the high-water mark. Ring the sea in stages to rescue him or grapple Snapjaw. The festival remembers which way he came home. | [S.O.S.](https://poptropi.ca/island-help/sos/) changes the routes a player can take as conditions worsen. |
| Glowmoss Hollow | Gloomble needs a piece of the dark. Use linked shutters to guide the Moonmoth past Buffo’s false lights or challenge the Gloom Engine. Finding Sparkbert buys a hint. | [Twisted Thicket](https://poptropi.ca/island-help/twisted-thicket/) changes who the player wants to protect. |
| Frostgear Peak | A family calls from a gondola that officially never existed. Dust the slope with snow, find the cable and fly two different routes. Warning the professor about Sleet pays off at the storm pod. | [Survival](https://poptropi.ca/island-help/survival/) makes weather and observation tools for solving a problem. |
| The Comet Line | Wickery plans to post himself to the pirates. Catch his van using ticket punches, the timetable and two switches, or go after him on the roof. | [Mystery Train](https://poptropi.ca/island-help/mystery-train/) gives seemingly ordinary details a second meaning. |
| Hollowmoor Manor | Dash is faking a haunting for TV. Expose the trick in one live shot while keeping a real ghost off the air. Elspeth decides who gets the family portrait. | [Back Lot](https://poptropi.ca/back-lot/) turns production work into play. [Ghost Story](https://poptropi.ca/island-help/ghost-story/) gives a haunting a personal stake. |
| Voltage Bay | Question the escapees and prove Gallant opened the prison. The same four abilities that caused trouble can rescue the tram if the player calls the deputies in a workable order. | [Super Power](https://poptropi.ca/island-help/super-power/) distinguishes characters through their abilities. [Pelican Rock](https://poptropi.ca/island-help/escape/) reuses skills in a new context. |
| Colossus Cay | Tavia sold seats to tomorrow’s rampage. Compare the bell weights, rearrange the owls and walk the Warden out to sea, or confront her on his shoulders. | [Steamworks](https://poptropi.ca/island-help/steamworks/) lets a player learn how a machine works by operating it. |
| Tanglewatch | Tock has stolen the market’s last minute. Record two past selves holding switches, then weave between them before the tenth beat. The market reopens. | [Time Tangled](https://poptropi.ca/island-help/time-tangled/) makes an earlier action visible in a later world. |
| The Stormcrown | Pim taught Corvina what two tugs meant. After the escape the player must decide how much tension to give the very line she thought the harbor had cut. | [Counterfeit](https://poptropi.ca/island-help/counterfeit/) changes the player’s job once the apparent crisis is over. |

### The night ferry

The channel is navigable without winning the arcade games. The three balloons above the dock track pilots still missing. A passenger counts as rescued only after landing at the flag. A partial crew stays safe between flights.

Once all three pilots are home, a player with a stamp can send one letter through **Journal → Stories**. The selected island answers when Vex opens the Windwell. Each ally has a specific way to reverse a particular feed. Two valves still need the player. A rematch starts with all three. The pilots can also catch two errors during the final tow. Neither intervention is necessary to finish.

### Giving clues and preserving progress

- An island’s `objective()` states the problem facing its people. The Journal offers a direction from `goal()`, then hints on each open task in `quests()`. Players can turn on step-by-step guidance.
- Set up the twist early with something the player can inspect. Make a wrong move explain what happened. Give the player a way to retry, undo or choose another route.
- A stamp unlocks one scene in Stories through `encore()`. Replays start fresh. Keep permanent changes in the story’s solve handler or its own checkpoint callback so replay leaves the adventure intact.
- The landing cards give design estimates. The Journal counts active time toward a first stamp from the update onward. Human playtests are needed to measure typical completion times.

## Unlocks and order

- The four original islands stay unlocked.
- The new islands unlock in pairs to keep the map from overwhelming new players:
  - Hollowmoor Manor and Voltage Bay unlock after **any 1** stamp.
  - Colossus Cay and Tanglewatch unlock after **any 3** stamps.
- Fly home with **all 8** story stamps to see the Stormcrown rise and unlock it.
- `ISLANDS.x.locked()` and `lockedHint` control this.

## Map positions

The map is 960×540. Each island gives `map: {x, y}`, `mapArt(c, T)` for 2D, and `map3d(K, R)` for its little 3D model. Use these positions:

- hub (470, 300)
- cove (200, 395)
- moss (270, 165)
- frost (760, 405)
- comet (700, 140)
- hollow (95, 250)
- volt (470, 470)
- colossus (870, 255)
- tangle (480, 105)
- crown (the Stormcrown appears over the hub when unlocked; its map icon floats at (470, 225))

## Rules for builders

- Read `src/STORYKIT.md`, `src/ART3D.md` and this file first.
- Edit **only your own island file**. Prefix every global with your island id.
- Cover new story branches and their effects on existing saves in `tests/`.
- Every new scene is 3D (`set3d`) with the art quality in ART3D.md. For new islands the 2D fallback can be simple (flat colour shapes) but must not crash.
- Zero console errors, and 55 fps or better on the M5 (see ART3D.md tools).

## Facts settled in the story pass (2026-12-05)

Three reviewers checked the story; these decisions make the islands agree. Keep to them in any new writing.

- **Play order:** islands can be finished in any order. Every Siphon reveal has a first-time and a repeat version, chosen with `galeSeen()` (how many story islands are already stamped).
- **Numbers:** work orders and Siphons are numbered by island: Cove 1, Glowmoss 2, Frostgear 3, Comet 4, Hollowmoor 5, Voltage Bay 6, Colossus 7, Tanglewatch 8. Eight flares, eight winds.
- **The emblem:** the gust in a ring was Corvina Kestrel's own rider's mark, painted on her kite. She made it the Gale's flag.
- **The rope:** Corvina believes the harbor cut her loose. In her own words the line "went slack" or was "cut", never "snapped". She keeps a frayed stub knotted round her glove. In the finale the two ends fit: a rope cannot snap unless someone is pulling on both ends.
- **Pim:** he rowed out "every morning at first light". His logbook: Day 1 "I was holding it. Nobody cut it. Nobody let go."
- **Agents:** Glowmoss's lantern-polisher is Buffo Brassbuckle; Frostgear's fake professor is Agent Sleet (his plan: jam the crystal in backwards so the hero's fix flares brighter). Both end up in the Stormcrown brig. Wickery was arrested at Lanternfall, Dash is under the Hollowmoor bell, Gallant teaches in the Bottle, Tavia resigned by postcard.
- **Siphons leave:** every full Siphon is seen to get away (carried off, or flying off on brass vanes).
- **Tanglewatch time:** Founding Day is 300 years before Today; the Clockwork Future is 300 years after. The town bell threw Tilly 239 years forward at nine; she lived the other sixty-one, and is Ottilie.
- **Directions:** nobody gives a compass direction to Driftwind Harbor.
- **Names changed to stop clashes:** Old Barnaby and Keeper Winifred (Cove), Minna (Frostgear), Mayor Wattson (Voltage Bay), Thea Pressly and Granny Calla (Colossus), Crier Horatio (Tanglewatch).
- **Saving:** `saveGame()` is written at the end of the frame and never during a conversation or cut scene, and an unfinished island is re-entered at the last scene visited. Endings must still resume correctly after a reload.
- **Voices:** none. Recorded voices were tried on 2026-12-05 and removed the next day; lines are text with blip sounds (`updateDialog` and `blipNote` in `src/core/talk.js`). Lines can be edited freely.

