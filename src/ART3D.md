# Driftwind Isles: 3D art guide

The owner wants the graphics **10× better, a completely different design, and much more 3D**. The game is moving from 2D canvas painting to a real three.js 3D renderer. Gameplay stays exactly as it is, in 2D on a plane. Every scene becomes a lit, shadowed 3D diorama around that plane.

Everything must be original: no existing game's characters, logos, places or recognizable designs.

## How it works (read `src/core/r3d.js`, `src/core/m3.js`)

- three.js r170 is bundled in `vendor/three.bundle.js` and exposed as the global `THREE`. It includes EffectComposer, UnrealBloomPass, RoundedBoxGeometry and BufferGeometryUtils.
- **Units are game pixels.** Kit functions take **game coordinates**: x to the right, **y down** (exactly like `grounds`, actors and plats), and **z depth**. z = 0 is the play plane: player, NPCs, platforms, pickups. z < 0 is behind it and z > 0 is in front of it.
- **Camera:**
  - A perspective camera (FOV 32°) looks straight down −Z at distance `K.D` (≈942) from the play plane.
  - Anything at z = 0 lands on exactly the screen pixel the 2D game used, so clicks, speech bubbles and hints line up automatically.
  - An object at depth z is scaled on screen by `K.depthScale(z) = D/(D−z)`: 0.65 at z = −500, 0.27 at z = −2500. Background layers therefore parallax naturally.
  - The visible half-width at depth z is `480·(D−z)/D`, so backdrops at z = −2000 must span roughly 1500px beyond the scene's edges on each side.
  - The camera centre is (cam.x + 480, cam.y + 270), and the floor at y = 460 sits below eye level. You see the **top** of floors, crates, tables and so on, which is the 3D look we want. Make use of it with floors and ground clutter that have depth.
- **A scene is 3D when it defines `set3d(K)`.** Without it, the scene falls back to the old 2D painter. Keep all the old 2D functions (bg/back/mid/front/fore and the 2D creature draws) as the fallback for machines without WebGL. Don't delete them.
- **What the engine builds for you from gameplay data** (`r3BuildGameplay`):
  - Floors from `grounds`: a deep slab from `floorZ[0]` (default −700) to `floorZ[1]` (default 140), styled by the ground type, with swaying grass blades on grass and moss.
  - Water for every `kill` zone.
  - Ladders (walls are invisible blockers unless `walls3d: true` or a wall has `show3d: true`), every platform style (moving, crumbling and conditional ones animate and hide themselves), crates and coins.
  - Item and secret pickups, drawn as glowing billboards of their 2D icon or `p.draw`.
  - Everyone with a `look`: a separate agent is building full 3D people (`src/core/avatar3d.js`). They appear automatically once that file exists; until then, people are drawn flat on the overlay.
- **Per-scene options:**
  - `floorZ: [back, front]`. Interiors usually want `[-260, 140]` plus a back wall at z ≈ −260.
  - `env3d: { sky: [top, …, bottom], fog: [col, near, far], sun: [col, intensity, [dx, dy, dz]], hemi: [sky, ground, intensity], ground, env (reflection strength), exposure, bloom: [strength, radius, threshold], grade: { sat, con, vig, warm: [r,g,b], cool: [r,g,b] }, ao (0–1 contact shading strength), dof (depth blur behind and in front of the play plane; 1 = default, 0 = off) }`. Set it per island with `ISLANDS.id.env3d` and per scene with `scene.env3d`. The presets are in `ENV3` in r3d.js.
  - `noWater: true` skips the automatic water, for example if you build your own goo or lava. `noBlades: true` skips the grass blades.
  - `key3d()` returns a string; whenever it changes, the scene's 3D set is rebuilt (for big story-state changes).
  - Dark scenes: `lights()` entries may be `[x, y, r, colour]`; the 6 nearest to the player are lit.
  - `tick3d(t, dt, K)` runs per-frame scene logic for 3D things, such as moving a boss model or opening a door.
  - `over2d(c)` draws 2D in world space over the 3D view, with the same transform the old `front` used. Use it only for effects that genuinely work better flat.
  - `fx(c)` still draws as a screen-space 2D overlay. Prefer 3D weather (`K.motes`) and keep `fx` for flashes and tints. Remove old 2D weather from scenes that have `set3d` if it now looks wrong.
- **3D for non-human things:**
  - **Actor** `model3d(K, a)`: build in **local** coords with the origin at the actor's feet (a.x, a.y), y down. It may return `update(t, dt, a)`. `a.facing` (±1) is set for you. Use it for creatures, robots, ghosts, bosses, animals, and doors or objects that have a `draw`. An actor with `model3d` is no longer drawn in 2D.
  - **Hazard**: attach `model3d(K, h)` to the hazard object, for example `Object.assign(patrol(...), { model3d(K, h) { ...; return (t, dt, h) => {...} } })`. Its group is placed at (h.x, h.y) each frame. For pendulums, or hazards without x/y, position the parts yourself in update. Without `model3d`, the hazard is drawn in 2D on the overlay.
  - **Platform** `model3d(K, p)`: local origin at the platform's top-left (p.x, p.y). The top surface must stay at local y = 0, spanning x 0..p.w. **Crate** `model3d(K, cr)`: origin at bottom-centre. **Pickup** `model3d(K, p)`: origin at the pickup's centre.

## The kit `K` (all in r3d.js `K3`; read it, it is short)

| Function | What it makes |
| --- | --- |
| `box` | Box. x = centre, **y = bottom**, z = centre. Optional `r` for rounded corners, `tex` (planks, brick, stone, cobble, grass, sand, snow, ice, metal, shingle, fabric, bark, leaves, tiles, carpet, wallpaper, plain) with `tile` px, `rough`, `metal`, `glow` (emissive; values >1 bloom), `opacity`, `flat`, `rx/ry/rz`, `cast/recv`, `parent`, `when` (a visibility condition) |
| `cyl`, `cone` | Bottom at y |
| `sphere` | **Centre** at y; `sx/sy/sz` to squash, `ico` for a faceted icosphere |
| `torus` | Ring |
| `lathe` | Pots, bottles, vases, bells |
| `extrude` | Any 2D outline in game coords extruded `d` deep: silhouettes, arches, gears, cutout props |
| `picture` | A plane textured by a 2D draw function `draw(c, w, h)`. Use for posters, paintings, labels, signs and stained glass, and to reuse existing 2D art. `glow` makes it emissive |
| `sign` | Board with text |
| `house` | Body, roof, trims, windows, door, chimney |
| `window` | Lit or dark glass, frame, mullions, sill, shutters, flower box |
| `roof` | Gable prism |
| `tree` | Kinds: round, pine, palm, mushroom |
| Other props | `bush`, `rock`, `barrel`, `crate`, `fence`, `lamp` (with a real point light), `boat` (bobs), `flag` (waves), `bunting` (flutters), `rope` (tube through points) |
| Lights and glows | `light` (point light, decay 0, smooth falloff to `dist`, `flicker`), `glow` (additive halo sprite, `pulse`) |
| Sky and backdrop | `sky(stops)`, `sun`, `cloud` (drifts), `hills` (silhouette ridge at depth), `mountains` |
| Water and particles | `water` (animated waves), `motes` (GPU particles: `kind` float for dust or fireflies, fall for snow or petals, rise for bubbles or embers), `grass` (instanced swaying blades) |
| Structure | `group({x, y, z, s, ry})` with `K.into(group, () => {...})` to build inside it; `add(obj)` for raw three.js objects |
| Animation | `anim(fn(t, dt))` and `when(obj, cond)` |

Raw three.js is fine too: `K.T` is THREE and `M3.std(color, opts)` returns cached materials. Mark anything you move every frame with `dynamic: true` on its group, otherwise **the baker merges it into static geometry and it won't move**. Kit objects that animate themselves (cloud, boat, flag, bunting, water, motes, grass) are already dynamic.

You may write island-local helpers, prefixed with your island id (for example `coveShip3d(K, o)`). **Do not edit files outside your island**: core changes go in your report. If a kit function has a bug that blocks you, work around it locally and report it.

## The look we want

- **A storybook miniature come to life**: rounded chunky forms, soft warm key light with real cast shadows, cool fill from the sky, glowing lamps and windows that bloom, fog for atmospheric depth, rich but harmonious colour per island. Think of a polished modern 3D indie adventure or an animated-film diorama, not low-effort primitives. Bevel or round edges (`r`) on most boxes. Vary scale, add wear, add clutter.
- **Depth layers in every scene:**
  1. Sky gradient, with sun or moon and halo.
  2. Far silhouettes at z −3000 to −6000: mountains, sea horizon, city skyline.
  3. A mid layer at z −1200 to −2500: hills, distant buildings, trees.
  4. The set at z −150 to −700: buildings, interiors' back walls, big props, all with real depth.
  5. The play plane at z = 0.
  6. A little foreground at z +150 to +350, below or at the edges of the view only (posts, plants, rope coils, crates at the bottom corners). It must never hide the player, NPCs, pickups or speech bubbles.
- **Everything has thickness and material.** Use textures with the right tile size, emissive windows, metal with low roughness, and wood with planks texture.
- **Fill the floor's depth with life**: lamps, barrels, carts, plants, rugs, furniture, stalls and fences placed at different z. Remember you see the floor's top surface.
- **Motion everywhere** (dynamic objects only): water, drifting clouds, smoke (`motes kind: rise`), fireflies, flickering lights, turning gears, swaying signs, bobbing boats, waving flags, blinking machines.
- **Interiors**:
  - A back wall with wallpaper or wood, wainscoting, framed pictures (`picture`), shelves full of objects, a ceiling beam row at the top, and hanging lamps with point lights.
  - A floor with a rug.
  - Side walls angled slightly, or furniture at the edges, to frame the room.

## Hard rules

1. **Don't change gameplay.** Keep every grounds, plats, walls, ladders, crates, kill, exits, zones, actor and pickup position and size, all puzzle logic, flags and dialogue exactly as they are. Platforms must stay obviously standable.
2. **Every in-world clue must stay intact and countable in 3D.** If a puzzle answer depends on counting or reading something in a scene (windows, portholes, chimney pots, lamp posts, boats, masts, cannons, symbols, colours, posters), the 3D scene must show **exactly** that count or content, clearly readable from the normal camera. Grep your island for the clues before you start and verify each one in a screenshot at the end. Doors and interactive things must sit where their actor hotspot is.
3. **Performance**:
   - Each scene must hold ≥55 fps on the M5 at 1920×1080 with quality level 2. Check with the runner below.
   - Budget: < 250 draw calls after baking, < 1.5M triangles, ≤ 6 point lights per scene (`lamp` adds one unless `light: false`), and icosphere detail ≤ 2.
   - Reuse materials: a palette of colours, not random per-mesh colours.
4. **Zero console errors.** `set3d` errors are caught and logged as console.error, so they show up in tests.
5. **Edit only your own island file.**

## Tools

- Build your island: `./build.sh /tmp/dw3-<id>/game.html src/islands/<id>.js`, then `node --check src/islands/<id>.js`.
- Screenshots and fps on the owner's M5 GPU, headless and never touching his browser: `/tmp/r3/run-mac.sh /tmp/dw3-<id>/game.html - /tmp/dw3-<id>/shots-<n> <scene>:<playerX>,<scene>:<playerX>,...`
  - It prints `fps`, `worstMs`, `calls` and `r3` per scene and copies PNGs to the out dir.
  - Use a unique out dir per run, because its basename names the remote work dir.
  - The second argument can be a JS file evaluated in the page first, for example to set flags (`setF('x')`) or give items so you can see later story states.
- Local headless Chromium (`/tmp/dwtest/lib.mjs`) uses software WebGL and is slow. For logic playthroughs you may set `R3.off = true` in the page to skip 3D rendering. Also run the playthrough once with 3D on, with a longer timeout, to catch errors.
- Your island's existing playthrough and route tests are in `/tmp/dw-<id>/` (play.mjs, routes*.mjs). They must still pass.
- Look at your screenshots and iterate. Compare against the 2D version, `git`-less: copy your file to /tmp first. If a scene doesn't look dramatically richer and more 3D than before, it isn't done.
