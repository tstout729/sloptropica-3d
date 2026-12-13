# Driftwind Isles: story and puzzle review (Opus)

Review only; nothing in the project was changed. File paths are relative to `src/islands/`.

**What I read:** `SAGA.md`, `STORYKIT.md`, all ten script digests, every island's `goal()` and quest hints, all 19 Gale File texts, and the code behind each issue below.

**What I did not check:**
- I did not run the game or look at any 3D scene. Clues that depend on what is on screen are unverified: Comet's candle, door and window counts, the hub lockbox counts, the stares in Hollow's portraits.
- I did not test chase, boss or jump difficulty.
- I did not check the inner logic of these puzzles beyond their hint text:
  - Moss: Moonwheel, Lumen Bowl, Moon Door, frog choir
  - Comet: power coupling, evidence board
  - Frost: cocoa stove, steam pipes, lever rhyme
  - Hollow: book shelf, séance candles, hedge maze, Stage Glass
  - Volt: freezer circuit, breakers, locker
  - Colossus: frieze, telescope, labyrinth
  - Tangle: Tilly's clock, gearbox
  - Crown: kite trim, pressure valves, locker
  - Cove: lens, gear train, bell tune, sea chest
- I did not play the older stories on cove, moss, frost and comet (the "start the new story" choice).

**Overall:** I found no soft locks in the paths I checked. The cocoa mug isn't used up, the finale hands back the tow-line automatically, the Ratchet chase restarts, and the finale grants any power that is missing. Every island has a goal line plus quest hints for every step. The biggest problems are in the story, not the puzzles:
- Islands can be played in any order, but each one is written as if it were the first.
- One twist doesn't add up (Ottilie's age, in Tanglewatch).
- One detective clue contradicts the timeline (Comet's telegram).
- The finale's best emotional proof (Pim's logbook) is hidden behind an unrelated starter errand.

---

## Driftwind Harbor (hub)

**Verdict:** A good tutorial, and the Fennick spy thread is clued well: the ink cork, the pigeon that flies straight up, Mabel's storm-grey cloth, and "Q." on the report. Corvina's backstory is set up through Pim, but most of it can be skipped without the player knowing.

1. **Major: Pim's whole memory chain is gated behind the lucky-key errand.**
   - `hub.js:4006`: `if (!F('hub_pim_done') || has('pimkey')) return pimTalk.call(this);`
   - Until the player fishes Pim's key out of the well (magnet, string, Juno's spool), Pim never mentions Corvina. That covers the memories at 1, 3 and 5 stamps, the logbook speech at 6, and the sea chest.
   - The quest "Old Pim's memories" only appears when `n >= 1 && F('hub_pim_done')` (`hub.js:3938`).
   - In the finale, the logbook reading is then silently skipped (`crown.js:2044`).
   - **Fix:** run Pim's story tiers whether or not the key is done, and offer the key errand as a side branch. Show the quest from the first stamp onward, with the hint "Talk to Old Pim after each island."
2. **Major: The game's opening hook is never paid off.**
   - Wren: "I haven't seen that mark in thirty years. Not since the Great Squall." (`hub.js:3356`, again at `3955`)
   - The Gale was formed after the Squall, so nothing explains why its swirl was seen on the day of the Squall. The finale never comes back to it.
   - **Fix:** make the swirl Corvina's own rider's mark. Have Pim say: "She painted a little gust in a ring on her kite. Her own mark." Then in the reveal, Corvina says: "I took my old mark and made it a pirate flag."
   - Related, unverified (I didn't render it): `crown.js:826` puts the Gale emblem on the harbor's own storm-kite. If that's deliberate, a line from Pim or Tamsin ("That's her old kite frame") would turn it into this payoff. If not, remove it.
3. **Minor: The sea-chest word is ambiguous.**
   - The plaque reads "FLY HIGH, COME HOME." (`hub.js:3474`). HIGH, COME and HOME are all four letters, and the hint says only "what she always shouted."
   - **Fix:** Pim says "the last word of what she always shouted," or the plaque underlines HOME.
4. **Minor: Name clash with the spy's signature.** The harbor spy signs "Q." (`hub.js:2826`), and Comet has a "Professor Q." whose lens is engraved "Q." (`comet.js:1490`). Players who read the hub file first will suspect Professor Quibble, and that suspicion is never resolved. **Fix:** rename the Comet professor's short label, or rename the lens engraving.
5. **Minor: Pim's age doesn't fit.** The Gale Files call Pim "the dockhand boy, all elbows and freckles" and "a boy on the docks." Thirty years later he is plainly elderly ("Old Pim," "Old man, old memories"). **Fix:** make him "a young dockhand" in the files, or change "thirty years" to "fifty" in the hub and finale.

---

## Tidewhistle Cove

**Verdict:** The strongest-built island. The clue chain is fair (boot print, key ticket, ledger), the moon-lock tide puzzle is good science with feedback, and every step has a specific goal line. The Tock layer is well foreshadowed ("Bells don't tick").

1. **Major (saga): The reveal assumes Cove comes first.**
   - "The CAPTAIN? Who's the Captain?" (`cove.js:6247`)
   - "Siphon Number Two" (`cove.js:6246`, and the Gale File at `cove.js:5256`). With free order, "Number Two" is meaningless, and there is no Number One.
   - **Fix:** see Saga item 1. Drop the Siphon numbers.
2. **Minor: This is the longest island, and probably most players' first.** It has about 25 goal states and two full acts. **Fix:** none needed to the content, but have Wren suggest a first island (see Saga item 6).
3. **Minor: Name reuse.** "Gus" is used here (lighthouse keeper) and on Comet (telegraph). The surname Barnacle (Gus, Maud) reappears as Mo Barnacle on Tanglewatch. **Fix:** rename Comet's Gus.

---

## Glowmoss Hollow

**Verdict:** A coherent, warm story with the best-planted traitor in the game: the "curly B," engine-oil sap, Buffo always asking about the summit, the "Tick, tock! Just a saying" slip, and polishing the lantern's crown "where nobody looks." The firefly hunt and Moonglow are well signposted, but leftover lines from the older story contradict the new timeline.

1. **Minor (but noticeable): Two characters still say "three nights ago."**
   - In this story the lantern cracked "not an hour ago" (`moss.js:5516`).
   - Juniper Pell: "Three nights ago a little old firefly flew straight in through its keyhole!" (`moss.js:2776`)
   - Croakley: "sung true for the first time in three nights!" (`moss.js:2319`)
   - Both scenes are reachable in the new story.
   - **Fix:** change both to "tonight" / "this very night."
2. **Minor: Buffo's timeline doesn't fit.**
   - Buffo has been "only here since yesterday" (`moss.js:5444`).
   - Gloomble says "He goes down there every night" (`moss.js:6285`), and the work order says "Run the Gloom Engine every night."
   - In the finale he says he "spent a whole season pretending to polish lanterns."
   - **Fix:** have Buffo arrive "a week ago" here, and make the finale line match.
3. **Minor: Confusing line.** "I rescued it from the summit years ago when it first chipped, and again tonight." (`moss.js:5527`) **Fix:** "I rescued it from the summit tonight. It needs mending."
4. **Major (saga): The reveal assumes Moss comes first.** "Siphon? What's a Siphon?" (speaking tube, `moss.js:6005`), and Old Wick says "The Gale… I thought they were just an old sailor's story." See Saga item 1.

---

## Frostgear Peak

**Verdict:** The Sleet twist is fair and catchable: blank readings, the patch, "can't ABIDE cocoa," and Hettie's geraniums. The weather-map route puzzle teaches real things well. A few continuity slips.

1. **Minor: The crystal is in two places.**
   - Sleet puts the crystal into Nimbus backwards ("CRYSTAL… INSERTED… BACKWARDS", `frost.js:7431`).
   - After the boss, "Something glints in the wreckage of the pod. The tuning crystal!"
   - **Fix:** in the Storm Core intro, add: "He's wired the crystal into his pod, backwards, and the pod into Nimbus!" Or after the crash: "The pod's crash knocks the backwards crystal loose."
2. **Minor: The Professor contradicts himself.** "Ziggy fixed the cable, so here I am" is followed by "I took… the stairs… ALL of them!" (`frost.js:7317`). **Fix:** "Ziggy's still fixing the cable, so I took the stairs."
3. **Minor: One route question is already answered.** The answer to "Where will the Gust Glide find a strong updraft?" (`frost.js:6853`) has been given by both Ziggy and Thistlecog ("the only way up is the East Ridge"). **Fix:** have them say "one of the ridges," so the map decides.
4. **Minor: Wrong direction.** "Far to the south, above the harbor" (`frost.js:7505`). On the map the harbor is north-west of Frostgear. **Fix:** "Far across the sea, above the harbor."
5. **Major (saga):** Sleet names "the Stormcrown" as if the player already knows it. Fine if Frost isn't first. See Saga item 1.

---

## The Comet Line

**Verdict:** The best detective puzzle in the game. It asks for three kinds of proof, gives good red herrings (Vesper "the Midnight Moth," the chalk, the Duchess's paste jewels), and its checks are fair: compare the boots, play the gramophone, decode the telegram. But the main piece of motive evidence contradicts the timeline that the island trains players to reason with.

1. **Major: The telegram is sent before the theft but describes it in the past tense.**
   - The decoded telegram is dated 9:15 (`comet.js:735`, `3316`) and Gus confirms "a quarter past nine" (`comet.js:2811`).
   - It reads "GOT THE BIG SPARK IN THE TUNNEL. HID IT IN GRANNYS LANTERN" (`comet.js:780`).
   - The tunnel is 9:40 to 9:43 (`comet.js:1535`, timetable `724`), and the quest hint itself says "before the theft" (`comet.js:820`).
   - **Fix:** future tense: "WILL GET THE BIG SPARK IN THE TUNNEL. WILL HIDE IT IN GRANNYS LANTERN." This is premeditation, which makes stronger evidence, and the time can stay 9:15. Re-key the cipher puzzle (`COMET_MSG`) to match.
2. **Minor: Names reused across islands.** Gus (also Cove), Ottoline Quibble (Keeper Ottoline on Cove, Ottilie on Tanglewatch), Marigold (also Colossus). **Fix:** rename the Comet characters; this is the island with the most people to tell apart.
3. **Major (saga):** Wickery's speech ("The Gale never wanted the Heart") is written as the first reveal. See Saga item 1.

---

## Hollowmoor Manor

**Verdict:** A tidy ghost mystery with the clues the brief asked for (the sneeze, star-sole prints, costume rack, the lens glint), a good double twist (the ghost is real and on your side; the butler's "private matter" is chess), and a science-based finale (the Stage Glass trick). Puzzles are fair. A couple sit at the easy end.

1. **Minor: Wrong direction.** "Something far to the north is drinking the sky." (`hollow.js`, Starwell scene near `2293`). Driftwind Harbor is east of Hollowmoor. **Fix:** "Something over Driftwind Harbor is drinking the sky."
2. **Minor: Time slip.** "fog-free for the first time in a month" (`hollow.js:2268`) against "Nobody's gone up that hill in a week." **Fix:** "in a week."
3. **Minor: How did the Siphon get in?** Ivy says nobody has seen the Starwell since Elspeth's day, yet a Siphon is bolted inside. **Fix:** put star-sole prints on the hundred steps down. The player then catches it themselves ("Dazzle-Kicks… down HERE?").
4. **Minor: The crypt clue is a word-for-word match.** Elspeth's clue ("rang the noon bell every day for sixty years") matches Bartholomew's tomb exactly, and the gallery portrait says it too. **Fix:** acceptable for ages 8 to 12. For a little thinking, word the tomb as "Sixty years of twelve o'clock bongs."

---

## Voltage Bay

**Verdict:** A fun structure: catch four villains in any order, each with a science weakness (grounding, homing call by elimination, circuits). The whistle puzzle is a nice logic step. But the "who did it" deduction has no deduction in it.

1. **Major: The case board needs no reasoning.**
   - Each of the four clues alone points only to Gallant: card 01, his catchphrase, star-patch gloves, peppermint (`volt.js:817`).
   - Suspect facts only change what is displayed; the accusation works without them. A wrong guess costs nothing and the board explains why it was wrong.
   - Before any of this, "Office 01 — HEADMASTER" smelling of peppermint sits in plain view (`volt.js:412`), and Gallant says his catchphrase in nearly every line.
   - **Fix:** make the clues overlap so only the combination works:
     - The Mayor's snack is "peppermint cocoa."
     - "Capes out!" is the whole Academy's chant, so the Coach says it too.
     - The Coach's boxing gloves have star patches.
     - The pigeons bring back only a bent card reading "…AFF No. 0…" (01 or 02).
   - Require all four suspect interviews before ACCUSE unlocks, and make a wrong accusation send Brick off for "another donut and a rethink" before the next try.
2. **Minor: "When you restarted the Voltstone, it flared."** The player never restarts it; it "settles back" after the boss. **Fix:** in the boss finale, Kilowatt shouts "Hit the restart lever!" as a single click, so the flare is visibly the player's doing.
3. **Minor: Gale File says "nine flares."** `volt.js:126` says "the Stormcrown needs nine flares", but there are eight islands. The same file calls it "Siphon No. 7." **Fix:** "eight flares," and drop the numbers.

---

## Colossus Cay

**Verdict:** A clear, likeable myth island. The Tavia twist is heavily but fairly clued (the brass glint, the pointy flag pole, out early, the honey cakes, the giant staring at her), and the trials teach real ideas (thunder counting, levers, seasons, star patterns) that the riddles then test. Small slips only.

1. **Minor: Spring or summer?** Threeface's wrong-answer line says "When she rows HOME, summer follows" (`colossus.js:1128`). The fountain and Nell both say spring (`colossus.js:778`). **Fix:** "spring follows."
2. **Minor: Tavia's motive is muddy.** She fights to keep the heart-stone ("it's for my boss… a collection of flares"), but the ending says she only wanted the hero to bring it home. **Fix:** in the epilogue, add Doro: "She tripped on her flag on PURPOSE. Look: there's no mud on her boots." Or Tavia's parting line: "You were supposed to take it back. Glowing reference!"
3. **Minor (saga): The hero says "The Stormcrown" (`colossus.js:807`)** even if they have never heard the name. See Saga item 1.

---

## Tanglewatch

**Verdict:** The cleverest puzzle design in the game. Plant in the past and climb in the present, age a key in a time capsule, read a Babylonian plaque in the future and dial it in the past: all are fair, layered and hinted (Ottilie's "Where should I look next?" is a model). But the central twist is impossible as written.

1. **Blocker (story breaks): Ottilie is 300 years too young.**
   - Tilly is nine on Founding Day, which is 300 years before "Today."
   - Ottilie says she is Tilly and has "hummed it every day for sixty-one years" (`tangle.js:1596`), so she'd have to be about 70, not 300-plus. Nothing explains how she crossed 300 years.
   - **Fix:** add one exchange after "I spent my whole life building the bell…": *"The day I finished it, I rang it once, and stepped three hundred years ahead, to the morning I knew you'd land. I've kept this shop ever since. Sixty-one years building, and a little while waiting."* Then change "sixty-one years" in the hum line to "since I was nine."
2. **Minor: Wrong direction.** "North, over Driftwind Harbor" (`tangle.js:2218` area). The harbor is south of Tanglewatch. **Fix:** "South, over Driftwind Harbor," or drop the compass word.
3. **Minor: Name reuse.** "Tilly" is also the snowman girl on Frost. "Sprocket" is also Wim Sprocket (Cove) and Mayor Sprocket (Volt). "Bartholomew" is also Hollow's bell-ringer. A player who meets Frost's Tilly first may expect a link. **Fix:** rename Frost's Tilly.

---

## The Stormcrown (finale)

**Verdict:** The ending is earned, and it pays off the right threads:
- the frayed rope against Vex's stub, which the Gale Files and barracks gossip set up
- Pim's logbook (when the player has it)
- Pim flying up in person
- the "hold the line" motif
- Tamsin's 15° and the lightning grounding reused in the boss

It does not pay off the four new islands, and some characters' fates contradict their own islands.

1. **Major: Vex's Windwell speech names only the four original islands.**
   - "Cove's tide-breeze. Glowmoss's night wind. Frostgear's blizzard. The Comet Line's slipstream." (`crown.js:1174`)
   - The column shows only "blue, gold, green, violet."
   - Hollowmoor, Voltage Bay, Colossus Cay and Tanglewatch go unmentioned at the climax, yet later "eight ribbons" pour out.
   - **Fix:** "Cove's tide-breeze, Glowmoss's night wind, Frostgear's blizzard, the Comet's slipstream, Hollowmoor's starlight, Voltage Bay's lightning, the Warden's heartbeat, and three hundred years of Tanglewatch time." Make it eight colours.
2. **Minor: Fennick is revealed twice.**
   - He reveals himself at the hub (`hub.js:3375`), and the Stormcrown can't be reached without seeing that (`crown.js:32`).
   - Yet here: "Fennick Quill?! The mapmaker from the harbor?" / "Surprised?" (`crown.js:1616`).
   - **Fix:** "Fennick. I wondered where you'd flown off to." / "Not surprised? Pity. I rehearsed."
3. **Minor: Fennick's "twenty years."** "I sold the harbor maps for twenty years!" (`crown.js:1657`), but at the hub he is the "new mapmaker" whom Wren met "last month." **Fix:** "for twenty whole days!"
4. **Minor: The Lantern-Polisher contradicts Buffo.**
   - He is unnamed "The Lantern-Polisher" (`crown.js:1502`), says "I never polished a single lantern. It was a DISGUISE," and spent "a whole season."
   - On Moss, Buffo Brassbuckle says he is "VERY good at it" and arrived yesterday.
   - Sleet says he was jailed for failing, but he succeeded.
   - **Fix:** name him Buffo. Give him "I'm still very good at polishing. I'll do it honestly now." Give Sleet "jailed for getting frozen to a floor."
5. **Minor: The statue moves.** Pim: "That statue in the square is her" (`crown.js:617`). Everywhere else it is on Kestrel Hill. **Fix:** "up on Kestrel Hill."
6. **Minor: The kite canvas is in two places.** Juno: "We patched her fin with the storm-kite canvas!" (`crown.js:2109`), but that canvas lies crumpled in the fortress hold. **Fix:** "with Tamsin's spare canvas."
7. **Minor: Several island villains get no ending.** Tavia Lark (who escaped), Dash Dazzleby, Gallant and Wickery are never mentioned. **Fix:** add a party-banner line or two, for example Brine: "Tavia's running Stormcrown Wreck Tours now. Legend-tastic, apparently."

---

## The saga as a whole

The bones are strong:
- The double twist (the villain doesn't steal the Windstones; your wins feed her) repeats clearly on every island.
- Corvina's past arrives in pieces through the Gale Files: the plaque, Tock's notebook, the flight diary, the Updraft Cup, the ghost letter, the Gazette clipping, the letter to Tavia, and Tock seeing the truth through the bell.
- The finale resolves it with physical evidence a child can reason about.

The problems are structural.

1. **Major: Islands play in any order, but every reveal is written as the first.**
   - None of the eight islands checks earlier progress before its Siphon reveal. I searched for `S.saga` and `S.stamps` checks; the only ones gate secrets, bonus quests and replays.
   - So the hero is surprised eight times: "Siphon? What's a Siphon?", "Who's the Captain?", "The Gale… just an old sailor's story", "Why would a pirate WANT me to fix the train?"
   - The Stormcrown "is waking" on several islands, and the hero says "Stormcrown" before anyone has said it to them.
   - By island three, players will spot the pattern before the hero does. That is fine as dramatic irony only if the hero acknowledges it.
   - **Fix:** a shared helper, e.g. `galeSeen()` = number of island Siphon files held. In each epilogue, branch the hero's two or three key lines:
     - first time: as written
     - repeat: "Another Siphon. Of COURSE. I fixed it, and it drank."
     - The villain gets a matching line: "Oh, you've met my colleagues."
   - About six lines per island, in place of eight island rewrites.
2. **Major:** the unexplained Great Squall emblem (Hub item 2) and Pim's gated memories (Hub item 1). Together, the first mystery the game raises is never answered, and the clearest evidence for the finale is easy to miss.
3. **Minor: Numbers don't line up.** Siphon "No. 2" on Cove, "No. 7" on Volt, "Mark IX" on Tanglewatch, and "nine flares" in a Volt file, against eight islands. **Fix:** remove all numbering.
4. **Minor: Compass directions.** Three islands give wrong directions to the harbor: Hollow says north (it's east), Frost says south (north-west), Tanglewatch says north (south). **Fix:** say "over Driftwind Harbor" everywhere.
5. **Minor: Names repeat across islands:** Gus, Ottoline/Ottilie, Tilly, Sprocket, Nell, Marigold, Bartholomew, Doug, Gerald, Kevin. Kevin and Gerald read as running gags. The others look like accidental links. **Fix:** rename one of each pair (Comet's Gus and Ottoline, Frost's Tilly, Colossus's Nell and Marigold).
6. **Minor: The difficulty curve is flat at the start.**
   - All four original islands are open on day one, so a new player may start with the Comet (the hardest deduction) or Cove (the longest).
   - The unlock pairs then work well: Hollowmoor and Voltage Bay (easier) after one stamp; Colossus Cay and Tanglewatch (most complex) after three.
   - **Fix:** Wren's tutorial line names a first island ("Tidewhistle's clock is the place to start"), and the map marks it.

---

## The ten changes that would help most, in order

1. **Make each island's Siphon reveal aware of play order.** Give the hero first-time and repeat versions of the two or three key lines, and drop the Siphon numbers (Saga 1, 3).
2. **Fix Ottilie's 300-year gap** with one added exchange: she finished the Pocket Bell and stepped forward to wait for you (`tangle.js:1596`).
3. **Fix the Comet telegram's tense** ("WILL GET… WILL HIDE…") and re-key the cipher (`comet.js:780`).
4. **Take Pim's memory chain and sea-chest logbook out from behind the lucky-key errand,** and show the quest from the first stamp (`hub.js:4006`, `3938`).
5. **Pay off Wren's opening hook:** the swirl was Corvina's own rider's mark. Have Pim say it in the hub and Corvina own it in the reveal. Settle the emblem on the storm-kite (`crown.js:826`).
6. **Rebuild the Voltage Bay case board** so the clues overlap and only their combination names Gallant. Require the interviews, and give wrong accusations a small cost (`volt.js:817`).
7. **Name all eight winds in Vex's Windwell speech,** with eight colours (`crown.js:1174`). Change "nine flares" to eight (`volt.js:126`).
8. **Moss timeline pass:** Pell and Croakley's "three nights" become "tonight"; Buffo arrives "a week ago." In the finale, name the Lantern-Polisher as Buffo and match his lines (`moss.js:2776`, `2319`, `5444`; `crown.js:1502`).
9. **Replace the three wrong compass directions** with "over Driftwind Harbor" (Hollow, Frost `7505`, Tanglewatch).
10. **Small continuity fixes:**
    - Frost: the crystal in Nimbus vs the pod; the Professor's stairs line.
    - Colossus: spring vs summer.
    - Finale: the statue's place, Fennick's second reveal and "twenty years," the kite canvas patch.
    - Hub: the sea-chest word.
    - Rename the clashing names, especially "Professor Q." against the spy's "Q."
