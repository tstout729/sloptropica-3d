# Driftwind Isles — art pass guide

The game plays well; the art is the weak spot. The owner says the graphics need to be about **10× better**. The target: every screen should look like a finished screenshot from a polished, hand-illustrated storybook adventure game — lush, layered, full of little details and life. All art must be original (no existing characters, logos, or recognizable designs from other games).

## What the engine now does for you (don't re-implement)

- `fs(c, fill, lw, stroke)` automatically lights every filled shape (soft highlight top-left, cel shadow bottom-right, painterly texture on larger shapes) and gives it an outline that is a darker shade of its own fill. So: **use `fs` with solid hex colors** for most shapes. Plain `c.fill()` stays flat (good for skies, glows, haze, light shafts, distant silhouettes).
- Post-processing on every frame: color pop, bloom on bright things (lamps, sun, glowing objects bloom automatically — bright, saturated light colors glow), warm/cool grade, grain, vignette. Optional per-island override: `ISLANDS.id.grade = { top, bot, bloom, vig, sat, con }` (see `GRADES` in `src/core/main.js`).
- Contact shadows at the foot of every floor and under platforms.
- People (drawAvatar) were upgraded; their looks are data in your file.
- **`cachedArt(c, key, x, y, w, h, draw)`** (engine.js): draws `draw(cc)` once into an offscreen canvas for world rect (x, y, w, h) and blits it every frame. Use it for heavy static detail (brickwork, wood grain, foliage masses, furniture, building facades) so you can afford 10× more detail at 60fps. Anything animated (T-based) must be drawn outside the cache, every frame. Include state in `key` when the drawing depends on flags (e.g. `'town-' + F('lit')`). Cache is cleared on scene change. Draw in WORLD coordinates inside `draw(cc)`.

## The checklist for every scene

1. **Depth — at least 4 layers.** Sky (gradient + sun/moon with halo + shaded clouds or stars) → 2–3 parallax silhouette layers (far ones lighter, bluer, less contrast: atmospheric perspective) → the main playfield in `back()` → foreground framing in `fore()` (screen space, parallax ≈1.25–1.4: leaves, posts, ropes, lantern strings, rocks, curtains passing in front; keep it to the edges/bottom, never covering the player's path or talk bubbles).
2. **No empty flats.** Every large surface gets material detail: wood (planks, grain lines, knots, nails), stone/brick (courses with varied blocks, mortar, chips, moss), roofs (shingles/tiles rows, ridge caps), plaster (cracks, stains, posters), metal (rivets, panels, rust streaks), fabric (folds, patterns), foliage (layered leaf clumps in 3 tones, not single blobs). Use `hash()` for stable variation.
3. **Light with intent.** Decide the key light per scene. Add cast shadows (translucent dark shapes under eaves, awnings, tables, beside props), lit windows that glow, light shafts (translucent gradients) through windows/canopies/clouds, rim light on night silhouettes, glow halos on lamps (bright colors bloom automatically).
4. **Dress the set.** Every ~150–200px of world width needs something worth looking at: barrels, crates, plants in pots, signs with lettering, flags/bunting, laundry lines, tools, books, rugs, picture frames, pipes, cables, birds on roofs, flowers in cracks. Vary heights and sizes. Interiors get wainscoting, wallpaper patterns, trims, framed art, shelves full of objects, rugs, ceiling beams, hanging lamps.
5. **Alive.** Ambient motion everywhere (outside the cache): water shimmer/sparkle and waves, drifting clouds, swaying grass and leaves, smoke from chimneys, steam, flickering flames/candles, blinking lights, birds/insects/fish, floating dust motes or fireflies in light shafts, flags fluttering, NPC-adjacent details (a cat's tail flicking).
6. **Ground edges.** Floors meet the world with detail: grass tufts, pebbles, flowers, puddles with reflections, snow drifts, rugs, baseboards.
7. **Palette.** Harmonious per island; big areas use softer, slightly desaturated colors; reserve the most saturated colors for points of interest (doors you can enter, people, items). Keep interactive things readable against backgrounds.
8. **Creatures and special characters** (non-avatar draw functions): give them the same treatment — shapes filled with `fs` for automatic lighting, eyes with highlights, a second tone, expressive poses, a little idle animation.
9. **Map art, card art, stamp, comics**: upgrade these too — they are the first impression. Comic panels should be little illustrated scenes with backgrounds, not characters on flat color.

## Hard rules

- **Do not change gameplay.** Keep every `grounds`, `plats`, `walls`, `ladders`, `crates`, `kill`, `exits`, `zones`, actor and pickup positions/sizes, puzzle logic, flags and dialogue exactly as they are. Art may be added around them. Platforms must stay visually obvious as standable surfaces (you may restyle them via `p.draw` but keep their footprint exact).
- **Keep every in-world clue intact.** If a puzzle answer depends on counting/reading something drawn in the scene (windows, portholes, chimney pots, lamp posts, boats, symbols, colors, posters), the count/content must stay exactly the same and stay clearly visible. Search your file for the clues before you start and re-verify them after.
- Don't cover doors, NPCs, pickups or the player's path with opaque foreground art.
- Performance: the game must hold ≥50fps in the headless check (`requestAnimationFrame` count over 2s, see `/tmp/dwtest/ba.mjs` for the snippet). Use `cachedArt` for heavy static work.
- Edit only your own island file. Engine changes are off-limits; report anything you'd need.
- Everything original.

## Verify

Re-run your playthrough and route tests (they must still pass with zero console errors), screenshot every scene (before and after), comic pages, puzzles, map/card art, and look at them. Iterate until each scene clearly passes the checklist above. Compare against your before shots: if a scene doesn't look dramatically richer, it isn't done.
