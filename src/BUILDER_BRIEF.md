# Brief for every island builder

You are one of about ten builders working in parallel on **Driftwind Isles**. It is an original browser adventure game in the island-hopping genre: side view, 2D gameplay on a plane, rendered in 3D with three.js. It is a single HTML file built by `./build.sh`. The owner said the stories must be **"100× more interesting"** and that the game should have the stories and features the genre is loved for.

Project root: `/Users/trevorstouttrevorstout/.t3/scratch/2026-12-04-remake-poptropica-from-scratch-it-aa75c842`

## Read first, in this order

1. `src/SAGA.md`: the shared saga, villains, powers, Gale Files and the 100× checklist. **Your island must meet every item on the checklist.**
2. `src/STORYKIT.md`: cutscenes, chapter cards, chases, boss bars, transformations, powers, pets, badges, Gale Files, the photo album and slow motion. The code is in `src/core/story.js`.
3. `src/ART3D.md`: how 3D scenes are built (`set3d(K)`), the art bar and the performance rules.
4. `/tmp/research/poptropica-research.md`: research on what made the genre's best islands work. Skim the patterns, the fan top 10 and "Ideas to borrow". **Borrow techniques, never content.** Everything must be original: no names, characters, plots, art or designs from any existing game.
5. A finished island as a model of how islands are written, for example `src/islands/frost.js` or `src/islands/comet.js`: the ISLANDS entry, scenes, actors, items, puzzles, comics, set3d, model3d and tests. Engine: `src/core/engine.js`, `src/core/talk.js`, `src/core/ui.js`, `src/core/main.js`.

## Rules

- **Edit only your own island file** (and your own test folder `/tmp/dw-<id>/`). Other builders are editing the other files at the same time.
  - Never edit `src/core/*`, `build.sh`, `src/shell.html`, the `.md` guides or other islands.
  - If the engine lacks something you need, work around it in your file and list it in your report.
  - If a core file is briefly broken by someone else's in-progress edit, wait a minute and rebuild.
- **Keep your file valid at all times:** others build with every island included. Make big changes in a copy (`/tmp/dw-<id>/work.js`) and copy it into `src/islands/` only when `node --check` passes.
- **Prefix every global** (functions, consts, flags, item ids, scene ids, POWERS, PETS, BADGES and SAGA ids) with your island id.
- **Save compatibility:** players may have old saves. New flags must default sensibly, and a player who already finished your island should still be able to replay the new content. The cleanest way is to give the island a new story-version flag and, if old progress is found, offer a "replay the new story" reset of only your island's flags and items.
- **Quality bar:**
  - Every scene is a rich 3D set (see ART3D.md).
  - Dialogue is funny, warm and written for roughly 8–13-year-olds.
  - Puzzles are fair, with clues in the world.
  - The journal's `goal()` and `quests()` always say what to do next.
  - No dead ends, no soft-locks, and failing a challenge sends you back a few seconds, not a whole scene.
- **Performance:** at least 55 fps on the owner's M5 for every scene (the M5 runner is shared by all builders, so re-measure if a number looks low because of contention), fewer than 250 draw calls after baking, and 6 or fewer point lights per scene.
- **Zero console errors.**

## Tools

- **Build:** `./build.sh /tmp/dw-<id>/game.html src/islands/<id>.js` (the hub is always included), then `node --check src/islands/<id>.js`. Never build to the default `dist/` path.
- **Screenshots and fps on the owner's M5 GPU,** headless (never touching his own browser):
  - `/tmp/r3/run-mac.sh /tmp/dw-<id>/game.html <setup.js or -> /tmp/dw-<id>/shots-<n> scene:x,scene:x,...`
  - Use a new out dir name per run; the basename names the remote dir, so include your id.
  - The setup JS runs in the page first. Use it to set flags or items for later story states.
- **Logic playthroughs:** local headless Chromium (`/tmp/dwtest/lib.mjs`), which provides `open()`, `go()`, `talk()`, `drain()`, `useOn()`, `grab()`, `sim()` and `newGame()`.
  - Set `R3.off = true` for speed.
  - Real-time frames are slow and noisy here, so step the game yourself: call `T += 1/60; update(1/60)` in a loop. This is how cutscenes, chases and story logic advance.
- **Required: an automated full playthrough test** (`/tmp/dw-<id>/play.mjs`) that plays your island from landing to stamp, including the chase, the boss, the power and the Gale File, and exits 0. Also run it once with 3D on, either with a longer timeout or by spot-checking each scene in the M5 runner.
- Look at your screenshots and iterate until every new scene looks great.

## Report back

1. The story in about 10 lines: acts, twist, villain, set pieces, power and how the island ties into the saga.
2. A list of scenes (new ones marked).
3. Test results: the playthrough output, fps per scene and console errors.
4. Screenshot paths: 6–10 of the best moments, saved to `screenshots/<id>-v3-*.png`.
5. Anything you need from the engine.
