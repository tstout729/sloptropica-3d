# Story kit: tools for telling big stories

`src/core/story.js` gives every island the same storytelling tools. Read it; it's short. Everything below is a global function.

## Cutscenes: `cutscene(steps, onDone)`

The player can't move during a cutscene. Black letterbox bars slide in, and dialogue still advances by click, Space or E. The steps run in order. Each step is either a function or an object with any of these fields:

| Step | What it does |
| --- | --- |
| `{ say: [[who, text], …] }` | Dialogue, in the same format as `say()`. `who` is an actor name, `'me'` or `null` for narration. Choices work too. |
| `{ me: x }` | The player walks to `x`. |
| `{ walk: 'Name', to: x, speed, nowait }` | An actor walks to `x`. |
| `{ face: 'Name' \| 'me', dir: ±1 }` | Turn to face a direction. |
| `{ cam: x, y, t }` | Pan the camera to centre on `x` (and `y`), then wait `t` seconds (default 0.8). `{ cam: null }` gives the camera back. |
| `{ wait: secs }` | Pause. |
| `{ do: fn }`, `{ sfx: 'name' }`, `{ shake: [amp, secs] }`, `{ flash: '#fff' }` | Run code, play a sound, shake the screen, flash it. |
| `{ photo: 'caption' }` | Take an album photo. |
| `{ card: ['Chapter 2', 'The Drowned Bell'] }` | Show a big chapter title card. |
| `{ comic: pages }` | Play a comic and continue when it closes. |
| `{ scene: id, spawn: {x, y} }` | Change scene and continue there. |
| `{ until: () => bool }` | Wait for a condition, for at most 15 seconds. |

Actors move during cutscenes by changing `x`, `face`, `walkTo`, `cond` and so on in `do` steps. `cutActive()` tells you whether a cutscene is running.

Use cutscenes for every big story beat: the villain's entrance, reveals, betrayals, escapes and finales. Something should **happen on screen**: characters walk in, the camera pans to the thing that matters, the ground shakes.

## Chapter cards: `chapterCard('Chapter 3', 'Into the Deep')`

Use one at the start of each act. Three or four per island is about right.

## Chases: `startChase(opts)` and `stopChase()`

Something is coming after you. A red danger glow and a heartbeat grow as it closes in. The options are:

| Option | Meaning |
| --- | --- |
| `x` | Where the pursuer starts. By default it starts `gap` behind the player. |
| `dir` | Direction the player runs: `1` is right (the default), `-1` is left. |
| `speed`, `accel`, `max` | Pursuer speed in px/s. The player runs at 290. |
| `gap` | The furthest the pursuer can fall behind (default 620). |
| `reach` | How close counts as caught (default 40). |
| `end` | The world x that counts as escaping. Reaching it calls `onEscape()`. |
| `onCaught()` | Return `true` if you handled the catch. Otherwise the player is sent back to where they entered and the chase restarts. |

`STORY.chase.x` is where the pursuer is right now. Draw your pursuer there, for example with a hazard whose `update()` sets `this.x = STORY.chase.x` and whose `model3d` builds the monster. A chase stops by itself when the scene changes. Good chases have obstacles to jump, a moment where the path crumbles, and a dramatic last leap.

## Boss fights: `bossBar({ name, max, col })`, `bossHit(n)` and `bossBar(null)`

`bossHit` shakes the screen, flashes it and returns the hp left. The boss mechanics are yours to build: projectiles (the global `projectiles` array), hazards, weak points that are actors with `use` or `onPower`, levers and so on. Give bosses 3 phases that each change the pattern, and finish with a cutscene.

## Transformations: `setForm({ … })` and `clearForm()`

- `look`: avatar look overrides, for example a ghost made of white clothes and pale skin, or a costume.
- Or `model3d(K, P)` → `update(t, dt, P)` builds a full 3D model that replaces the avatar, with its origin at the feet and y down. Add `draw(c, t, P)` as the 2D fallback.
- `mods: { speed, jump, glide, airJumps, ghost, light }`:
  - `glide` caps the fall speed while jump is held (for example 150).
  - `airJumps: 1` gives a double jump.
  - `ghost: true` lets the player walk through walls that have `ghost: true`.
  - `light` is a lantern radius in dark scenes.
- `noPet: true` hides the pet while the form is active.

Forms are not saved. Re-apply them in `onEnter` from a flag if they should last.

## Powers: `POWERS.id = { … }` and `grantPower(id)`

```js
POWERS.cove_tidecall = { name: 'Tide Call', desc: '…', island: 'cove', color: '#7fd6ff', icon(c) { /* 64×64 */ },
  mods: { … },          // always on while equipped (passive), and/or
  use(handled) { … },   // runs on key Q or the Power button. handled = an actor or the scene already reacted
  cooldown: 2 };
```

- Equip and switch powers in Journal → Powers & pets.
- Actors near the player get `a.onPower(id, a)` first, then the scene gets `scene.onPower(id)`. Return `true` if you reacted.
- `powerBoost(mods, secs)` gives timed mods, which is useful inside `use()`.
- `hasPower(id)` checks whether the player has a power.
- Powers carry between islands. The finale uses them all, so each island's power should be fun to use anywhere.

## Slow motion: `slowTime(secs, k)`

Hazards, moving platforms and projectiles run at `k` speed (default 0.35) for `secs` seconds, with a blue tint. The player moves at normal speed. `worldTimeScale()` returns the current factor; use it in your own scene logic too.

## Pets: `PETS.id = { … }` and `givePet(id)`

```js
PETS.id = { name, desc, price, where, fly: true|false, lines: ['Squeak!'],
  model3d(K, pet) { /* small, at most 50px; origin at the feet (or the centre for flyers) */ return (t, dt, pet) => { … }; },
  draw(c, t, pet) { /* 2D fallback */ } };
```

The pet follows the player in every scene. Clicking it makes it say one of its `lines`. Set `scene.noPet = true` in a scene where it would get in the way.

## Badges: `BADGES.id = { name, desc, secret }` and `badge(id)`

Use badges for achievements such as "Beat the boss without getting hit" or "Found every secret". Prefix ids with your island id.

## Island Files · `SAGA.id = { n, island, title, text, style }` and `sagaFile(id)`

These are local records, letters and keepsakes. File numbers control shelf order in the Journal. Keep old IDs stable for returning players. See [the island guide](SAGA.md) for the story, Leads and paper birds.

## Photo album: `snapPhoto(caption, id)`

This takes a photo of the current view at the end of the frame, with a camera flash and a polaroid animation. Pass an `id` so a repeated moment is only photographed once. Take 4 to 6 photos per island, at the best moments. The island-complete photo is taken automatically.

## Quests and goals

- The HUD shows `ISLANDS.x.goal()` under the place name all the time. **Keep it short (under about 60 characters) and always specific**, for example "Find a way into the lighthouse".
- When a new quest appears in `quests()`, the player sees a "New quest" toast automatically.
- `ISLANDS.x.bonus = () => [{ name, done, hint }]` lists bonus quests, shown in the Journal after the island's stamp is earned. Use them for post-game challenges and replay value.

## Game-time timers: `storyLater(secs, fn)`

Runs `fn` after `secs` of game time. Use it instead of `setTimeout` for anything that changes the game (opening a window, starting a scene beat), so it happens on the same frame every run and stepped tests stay reliable. The "New power" award window uses it: it opens 0.3 seconds of game time after `grantPower`.

## The glider: `glideProp3d`

While the player glides (any `glide` mod, jump held, in the air), the engine shows one shared glider model above them in every scene. Frostgear Peak sets it (`glideProp3d = (K) => { … }`), so islands don't draw their own.
