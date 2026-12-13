# Driftwind Isles — story and puzzle review

**Verdict:** The eight rescues and the confrontation with Corvina make a coherent adventure. I would not sign off on “every island is challenging but solvable”: four endings or mandatory routes can become unreachable after an ordinary reload, and two mysteries give away the conclusion or accept it without evidence.

**Coverage:** Reviewed the saga and story-kit documents, material from all ten dialogue digests, all ten intended playthrough scripts, and the relevant scene, item, puzzle, journal and save branches in source. No island was skipped. This is a source review, not a live playtest or a line-by-line certification of every interaction; optional routes, every possible order, touch-target visibility and platforming/timing difficulty for ages 8–12 are unverified. “Blocker” below means that a particular saved state has no normal route forward, not that the uninterrupted walkthrough fails. File references are relative to the project root.

## Driftwind Harbor

The statue, Wren and Pim give the player a reason to remember Corvina Kestrel before the finale asks who she was. The harbor tells the story in the right order on the way out, but tells the wrong ending when the player comes home.

- **Major — Wren sends the winner back to fight.** With the Crown stamp already earned, Wren can still say, “It’s still up there. Watching us. Go get our wind back.” The harbor’s highest story state is still “fortress risen,” although the finale returned the winds and parked the fort in the bay; even the HUD falls back to collecting instead of acknowledging the win (`src/islands/hub.js:2785`, `:3923`, `:3952`; `src/islands/crown.js:2075`, `:2232`). Check for the Crown stamp before the risen state. Give Wren a postgame line such as “See those sails moving again? That’s your doing. Pim’s down by the water if you want company.” Change the goal to visiting friends or finding missing files.

## Tidewhistle Cove

Muckle really did take the gear; learning that Tock hired him explains the theft without undoing the player’s detective work. The Festival Flyer gives the player a way to work out the tune, but collecting the recovered gear can briefly send the investigation backward.

- **Minor — the goal asks for a finished chase.** Catch Muckle, collect the Great Tide Gear, then check the HUD before speaking to him: its gear-recovery condition no longer applies and it falls through to “Catch Muckle!” The journal already gives the correct instruction (`src/islands/cove.js:6348`, `:6372`; flyer clue `:6377`). Once Muckle is trapped and the gear is in hand, use the journal’s “Talk to Muckle, stuck in the mud on the seabed” in both places.

## Glowmoss Hollow

Gloomble’s protective motive gives the player a reason to reconsider the obvious suspect. The trouble is that the interface names Buffo before the player gets to use the evidence that distinguishes him from Gloomble.

- **Major — the mystery answers itself.** The goal/journal and hideout name identify Buffo before the player examines the three pieces of evidence; the suspicious polish is already a fair lead without naming its owner (`src/islands/moss.js:5224`, `:5245`, `:5447`, `:5973`). Call the location “Root Workshop” until the identification. Use “Who’s been using these tunnels? Gloomble can show you the way”; unlock Buffo’s name when the player connects the evidence.
- **Minor — the herb bowl tests copying rather than observation.** Both the slate and the labeled jars supply the three answers (`src/islands/moss.js:5599`, `:5716`). Leave two ingredients named and describe the third by a trait visible on its jar; keep the exact recipe as a second, optional hint. That adds one deduction without requiring outside botanical knowledge.

## Frostgear Peak

Flurry wanting a snow day and Sleet wanting a crisis are different motives, so Flurry helping to stop Sleet makes sense. The Professor’s notebook and the console’s feedback make the final tuning solvable, but the game saves “tuned” before it saves the victory.

- **Blocker — reloading after tuning can lose the stamp.** The generic puzzle saves its solved flag before the callback; this console uses `frost_tuned` and starts `frostFinale3` only on solve. Reload during the finale and the same console reports “Nimbus is perfectly tuned”; neither that interaction nor the Professor resumes the sequence. Weather clearance, the Gale File and the stamp are awarded at different later points (`src/core/ui.js:81`, `:103`; `src/islands/frost.js:3068`, `:3522`, `:3573`, `:7451`, `:7476`, `:7501`, `:7507`). On entry or console use, if tuned but unstamped, resume the ending or let the Professor finish it. Test reload immediately after tuning, after the sky clears and after receiving the file; each path should produce one stamp.

## The Comet Line

Wickery’s opportunity, alibi and motive give the train mystery a case the player can build rather than a name to guess. The signal adds relevant evidence, but the journal misclassifies the errand that makes decoding it possible.

- **Major — a mandatory step is labeled “Side quest: Gus can’t hear.”** The accusation needs both the three proofs and the decoded signal after the boarders; Gus needs the ear trumpet for that signal. The journal does add a signal task after the boarding and the conductor can give hints, but the permanent accusation hint still promises that three proofs suffice (`src/islands/comet.js:803`, `:823`, `:824`, `:830`, `:1586`, `:1603`, `:5834`). Move the trumpet into the main signal task: “Gus copied the flashes. Find his ear trumpet near the front so he can help you read them.” Switch the accusation hint to the actual missing requirement.
- **Minor — the HUD overlooks a valid evidence route.** The glove and boot rubbing can each supply physical proof, but the HUD sends players for the rubbing even when they are following the glove lead (`src/islands/comet.js:809`, `:818`, `:2538`, `:3535`). If the player has the glove, point to its comparison; otherwise mention both alternatives as the journal does.

## Hollowmoor Manor

Exposing a manufactured Phantom does not invalidate the real Lady Elspeth; the two explanations answer different parts of the haunting. The four heirlooms bring the family story and the Starwell puzzle together, unless a reload makes the well forget what it already holds.

- **Blocker — a partly filled Starwell refuses the rest of the heirlooms.** The well requires all four in the bag; the ceremony then removes each heirloom, marks it placed, and pauses for dialogue. On reload the brooch can already be in the well, unavailable to collect, while the well still demands it in the bag. A second gap occurs after `hollow_starwell_lit` but before the stamp: the lit well gives scenery dialogue only (`src/islands/hollow.js:69`, `:1908`, `:2268`, `:2270`, `:2277`, `:2295`, `:2297`; inventory persistence `src/core/engine.js:31`, `:44`). Accept carried **or placed** heirlooms, skip completed placements, and let a lit-but-unstamped well finish the ceremony. Test each dialogue break, not just the final screen.

## Voltage Bay

The four escaped villains and their captures give Gallant’s need to manufacture a heroic crisis a payoff. The accusation is supposed to establish who staged it, but the player need not learn enough to draw that conclusion.

- **Major — the game checks the name, not the deduction.** All four captures really are required. After that, the board can show unknown witness facts as `?`, accept the right suspect anyway and award the first-try badge; wrong guesses can disclose witness details the player never found (`src/islands/volt.js:814`, `:831`, `:851`, `:854`). Make two suspects share a visible trait and ask the player to cite two independently obtained clues that together identify one suspect. A wrong accusation should point to a witness, not quote that witness’s unseen evidence.

## Colossus Cay

Kip’s printed card and the Warden’s empty socket give the player a reason to question Tavia’s account instead of distrusting her on instinct. The lever and torque puzzles provide usable clues; the telescope is less fair because it silently distinguishes an observation from a counted observation.

- **Minor — “Find 3 clues” presents four plausible discoveries.** Looking at the Warden’s downward gaze produces meaningful text but is flagged `extra` and does not advance the counter. Conversely, the wrap-up credits the player with seeing that gaze even if they clicked only the other three (`src/islands/colossus.js:2344`, `:2374`, `:2385`, `:2386`; lever clues `:2394`, `:2409`). If three particular clues are essential, give the notebook three labeled slots and mark the gaze as a bonus observation. Mention it in the wrap-up only if seen.

## Tanglewatch

The Pocket Bell loop makes the player’s kindness to the apprentice matter to the inventor who later helps them. Two incompatible clocks undermine that reveal and the vault riddle: the town’s eras are 300 years apart, but neither the characters nor the key consistently age by those intervals.

- **Blocker — the only aged key can vanish across a reload.** At the key box, the “opened” flag is saved before later dialogue gives the key. At the vault, the key is taken before later dialogue opens the door; a required fragment is behind it (`src/islands/tangle.js:1775`, `:1778`, `:2059`, `:1342`). Grant the key and mark the box claimed together; open the vault and consume the key together. For an existing save with the box claimed, no key and a closed vault, let the box or vault recover the key.
- **Major — the correct answer to the vault’s arithmetic is rejected.** Past is −300, Today is 0, Future is +300. A key buried in Past has aged the requested “three hundred honest years” **Today**; the Today plaque puts the player off and Future claims only 300 years passed, although 600 did. The hero also calls a Future plaque 300 years away while standing in Past (`src/islands/tangle.js:82`, `:1763`, `:1773`, `:2029`, `:2056`). Let the player dig it up Today and carry it to the Future vault; change the journal and the hero’s plaque line to match.
- **Major — Ottilie’s age leaves 239 years unexplained.** Her scar, hum and brass bob identify her as the nine-year-old on Founding Day. In Today she says she waited “Sixty-one years, four months and a Tuesday,” although Founding Day was 300 years ago (`src/islands/tangle.js:82`, `:1590`–`:1604`). Keep the human-sized wait: let a dated sketch foreshadow a missing apprentice, then give Ottilie one line: “The town bell threw me 239 years forward. The other sixty-one I lived one day at a time.” Use the town bell, not the Pocket Bell she builds as an adult.
- **Minor — the seed hint checks for a spent acorn.** Planting removes the acorn, but the journal’s watering hint depends on still carrying it (`src/islands/tangle.js:268`, `:1880`). Check the planted flag first: “Your acorn’s in the ground. Bring water to that patch.”

## The Stormcrown

The wings use the eight earned powers, while Pim’s rope evidence or logbook gives Corvina a reason to change her mind that beating the gauntlet alone would not supply. Returning the winds and agreeing to repair the damage earns a homecoming, but the homecoming can disappear before it awards the ending.

- **Blocker — the party is marked seen before it starts.** Entry saves `crown_party_seen`, then waits 600 ms to begin. The saga file, title and completion/stamp come near the end; a reload after entry but before completion sends the player back to a party that no longer starts. Wren offers only a remark while unfinished, and credits require `crown_done` (`src/islands/crown.js:27`, `:2242`, `:2245`, `:2247`, `:2259`, `:2265`, `:2273`). Resume the ceremony whenever escaped but not done, with “Let’s finish the welcome” on Wren as a fallback. Guard each reward separately and test a reload both before the first line and at the last dialogue.

## The saga as a whole

The central bargain holds: the local repair saves real people, but its flare—not the Windstone itself—feeds the Gale. The finale pays off both halves of the journey: the three wings reuse the powers (`src/islands/crown.js:209`), and Pim’s evidence settles the tow-line dispute before Vex returns the winds and accepts responsibility (`src/islands/crown.js:2045`, `:2075`, `:2232`). The optional logbook enriches that scene without being a secret prerequisite for understanding it.

- **Major — the hero repeatedly forgets what the player knows.** On a late Frostgear visit the hero can still ask “You WANTED me to fix it?!” and wonder whether sky pirates are doing this on every island; Hollowmoor likewise plays the Siphon as a fresh realization (`src/islands/frost.js:7493`, `:7502`; `src/islands/hollow.js:2291`). Branch on already-earned main Gale Files, not a fixed island order: first repair discovers the trick; a later repair anticipates it (“If we leave it dark, the village pays. Ivy, watch the rim when I light it.”). Keep local characters’ surprise and let each later file answer a new question.
- **Difficulty sign-off is still open.** Unlock counts constrain access, not the order of the first four islands or the amount of help a child will need. The Cove tune has an in-world source, the train has a Morse chart, and the late time riddle supplies its own rules; the problems are the hints and rules that contradict those sources, not a need to print the solutions. After the fixes, watch first-time players on keyboard and touch attempt an early mystery, the train chase and the final wings without coaching. Record the clue they used, misses and retries before adjusting timers or enlarging targets; the route scripts cannot distinguish a satisfying challenge from a timing wall.

## Ten changes in priority order

1. Resume the Stormcrown homecoming until the ending and stamp are saved.
2. Let Hollowmoor’s well recognize placed heirlooms and finish a lit-but-unstamped ceremony.
3. Make Tanglewatch’s box and vault key exchanges recoverable, including on existing saves.
4. Resume Frostgear’s finale when Nimbus is tuned but the stamp is missing.
5. Put Tanglewatch on one timeline: collect the key Today and explain Ottilie’s missing 239 years.
6. Require two independently discovered facts for Voltage Bay’s accusation.
7. Put Gus’s trumpet and signal on the Comet Line’s main case checklist.
8. Give Driftwind Harbor a post-victory state that recognizes the returned winds.
9. Keep Buffo unnamed until the Glowmoss player has connected the evidence.
10. Make repeated Siphon scenes acknowledge earlier rescues, whatever their order.
