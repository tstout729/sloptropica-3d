# Driftwind Isles — island authoring guide

Driftwind Isles is an **original** side-scrolling island adventure game (canvas + vanilla JS, no libraries). Every character, place, name, story and drawing must be original. Do not reference or imitate any existing game, franchise or character.

Read `src/islands/hub.js` first. It is a complete working island that uses every feature below. Copy its patterns.

## Files and build

- Engine (read-only for island authors): `src/core/{art,avatar,engine,talk,audio,ui,main}.js`, `src/shell.html`.
- One island = one file: `src/islands/<id>.js`. Everything for that island (items, outfits, songs, creature art, scenes, puzzles, comics) lives in that file. Prefix every global you define with the island id (e.g. `coveSky`, `COVE_LOOKS`) so islands never collide.
- Build just your island: `./build.sh /tmp/dw-<id>/game.html src/islands/<id>.js` → one self-contained HTML (hub + your island).
- Each file loads in its own `<script>` tag, so a syntax error only breaks that island. Check with `node --check src/islands/<id>.js`.

## World units and physics (tune your levels to these)

- Screen is 960×540 logical px. Scenes can be wider (`w`) and taller (`h`); the camera follows the player.
- Ground for a normal 540-tall scene is usually `y = 460`. Feet sit on surfaces; y grows downward.
- People are drawn at scale `AV = 1.32` → about 110px tall. Player hitbox is ±15px wide, 108px tall.
- Gravity 2100, jump velocity 930, run speed 290.
  - Max jump height ≈ **206px**. Keep normal step-ups ≤ **150px**.
  - Rise 150 → max horizontal gap ≈ 195px. Rise 100 → ≈ 220px. Flat gap ≈ 250px. Aim for gaps ≤ 160px so it never feels unfair.
  - Platforms are one-way (jump up through them, land on top; press Down to drop through). `grounds` are solid floors.
- Falling below `h + 100` respawns the player at the scene entry point (or uses `exits.down`).

## Island definition

```js
ISLANDS.myid = {
  name: 'Island Name', tag: 'One-line hook.', order: 1,          // order on journal/stamp list
  start: 'myid_first_scene', spawn: { x: 380, y: 460 },          // landing point
  map: { x: 210, y: 390 },                                        // assigned to you, don't change
  stampColor: '#e8524a', secrets: 6, music: 'myid',
  length: 'About 30 minutes',                                     // shown on the landing card
  intro: 'Two or three sentences shown on the landing card.',
  goal: () => 'Current main objective, based on flags.',          // Journal
  quests: () => [{ name: 'Side quest', done: F('x'), hint: 'Shown until done' }, ...],  // Journal checklist (main steps + side quests)
  rewardCoins: 150, rewardOutfit: 'myid_outfit',                  // given with the stamp
  mapArt(c, t) { /* island drawn centered at 0,0, about 230×150, ground ellipse at y≈0 */ },
  cardArt(c, t, w, h) { /* 500×180 banner for the landing card */ },
  stamp(c, t) { /* emblem drawn in a 200×200 box centered at 0,0 */ },
  comicIntro: () => [[panel, panel, panel], ...pages],            // plays after the landing card
  comicOutro: () => [[panel, panel, panel]],                      // plays when awardStamp(id) is called
};
SONGS.myid = { bpm, root, wave, mel: [32 semitones|null], bass: [16], chords: [[..],[..],[..],[..]], drums: 'k..hs..hk.khs..h', pad, swing };
OUTFITS.myid_outfit = { name: 'Outfit Name', price: 0, look: { hat: ..., shirt: ..., extra: ... } };
```
Finish the island by calling `awardStamp('myid')` (plays comicOutro, then the stamp + coin/outfit reward).

## Scenes

```js
SCENES.myid_town = {
  id: 'myid_town', island: 'myid', name: 'Town Square', w: 2200, h: 540,
  ground: 'grass',          // grass sand cobble dock floor carpet tile moss cave stone snow ice metal brass rockcliff train
  grounds: [[x1, x2, y, styleOverride?], ...],   // solid floors
  plats: [{ x, y, w, s: 'wood', cond?, move?: {ax, ay, spd, ph, cond?}, crumble?: 0.5, bounce?: 1300, draw?(c,p,t) }],
     // s: wood shelf crumble awning rock stone branch ice metal brass bridge leaf cloud mushroom spring train
  walls: [{ x1, x2, top, bot?, cond?, onBump? }],  // solid columns (block walking)
  ladders: [{ x, top, bot, cond?, style?: 'wood'|'metal'|'vine'|'rope' }],
  crates: [{ id: 'c1', x, y, w: 64, h: 64, label?, col?, fixed?, limit?: [minX, maxX], draw?(c, cr) }],  // pushable, stand-on-able, position is saved
  kill: [[x1, x2, y, splashColor]],               // falling into water/goo below y respawns
  exits: { left: { to: 'scene', spawn: {x, y}, cond?, msg? }, right: {...}, down: {...}, up: {...} },
  zones: [{ x1, x2, y1?, y2?, once?: 'key', cond?, enter() }],   // trigger areas (cutscenes, ambushes)
  dark: true, lights: () => [[x, y, r], ...], playerLight: 200, darkColor: 'rgba(...)',
  music: 'songKey',                                // optional override
  bg(c, scene)  { /* SCREEN space: sky + parallax, use cam.x/cam.y for parallax offsets */ },
  back(c)       { /* WORLD space, behind everything: buildings, trees, props */ },
  mid(c)        { /* WORLD space, drawn after grounds (things in front of floor fill) */ },
  front(c)      { /* WORLD space, in front of the player */ },
  fore(c)       { /* SCREEN space foreground parallax (bushes passing in front) */ },
  fx(c)         { /* SCREEN space weather, overlays */ },
  update(dt)    { /* per-frame logic while not paused (bosses, timers, moving NPCs) */ },
  onEnter() {}, onExit() {},
  use(itemId) { return true if handled },          // using an item with nothing nearby that accepts it
  hazards: () => [patrol(...), flyer(...), pendulum(...), dropper(...), icicle(...), hazard({update, draw})],
  actors: [...], pickups: [...],
};
```
`this` inside back/mid/front is the scene object. Draw rich, layered scenes: 2–3 parallax layers in `bg`, detailed props in `back`, something in `front`/`fore` for depth, ambient motion (birds, water, smoke, swaying plants) using the global time `T`.

## Actors (people, creatures, doors, objects)

```js
{ name: 'Baker Juniper', x, y,              // y = feet
  look: { ...avatar look },                 // a person: drawn by the engine, talks with mouth animation, can be outfit-copied
  // or draw(c, t, a) { ... } for creatures/objects; origin is (a.x, a.y) feet
  w, h,                                     // click/interaction box (defaults 54×118 for people)
  talk(a) { say([...]) },                   // click / E
  use(itemId, a) { return true if this item does something here },   // Backpack → Use
  read: { title, text, style },             // shows a note (sign, letter, poster, book)
  puzzle: () => puzzleDef,                  // opens a close-up puzzle
  door: 'sceneId', spawn: { x, y }, lock: () => 'message if locked' | null,
  cond: () => bool,                         // only exists while true
  hint: 'Custom hover label', voice: 1.0,   // blip pitch
  wander: [x1, x2, speed], follow: true,    // ambient walking / companion
  walkTo: x, walkSpeed, onArrive,           // scripted walk (set from code during a scene)
  mood: 'happy'|'sad'|'wow'|'angry'|'smug', face: ±1, fixedFace: true, scale: 1,
  behind: true | front: true, passive: true (not clickable), noCopy: true,
  portraitScale, portraitY,                 // only for off-screen speakers shown in the caption box
  bubbleY, bubbleX }                        // override where the speech bubble points
```
**Avatar looks** (see top of `src/core/avatar.js` for every option): `skin, hair (tuft bob curly spiky long wavy ponytail bun mohawk bald), hairColor, hat (none cap beanie flower crown tophat bandana chef ranger goggles pirate wizard helmet bow headphones fez sunhat hood), hatColor, shirt, pattern (plain stripe star dots plaid heart), pants, shoes, scarf, extra (none cape backpack apron labcoat vest overalls tie bowtie necklace wings), extraColor, glasses (false round shades monocle), beard, mustache, freckles, eyes (round sleepy happy wide), brows, body (kid tall round small), lips`. Give every named person a distinct silhouette and personality.

## Dialogue

```js
say([
  ['Name', 'Line of text. {name} is the player.'],
  ['Name', 'Excited line!', { mood: 'happy' }],
  ['me', 'The player talks.'],
  [null, 'Narration in a caption box.'],
  () => { give('key'); setF('door_open'); },     // run code mid-conversation
  { wait: 0.8 },                                  // pause; in-world animation keeps going
  { choices: [
    ['Ask about the clock', [['Name', 'Answer...'], () => setF('asked')]],
    ['Leave', []],
  ] },
], onDone);
```
Speech bubbles appear over the speaker (they must be an actor in the scene with that exact `name`; otherwise a caption box). Use choices often: they make conversations feel alive. Calling `say` while a conversation is running appends to it.

## State, items, rewards

- Flags: `F('k')`, `setF('k', v=true)`, `getF('k', default)`. Prefix flags with your island id.
- Items: `ITEMS.myid_key = { name, desc, icon(c, t) { /* 64×64 box */ }, read?: {title,text,style}, examine?() }`. `give(id)`, `take(id)`, `has(id)`.
- Combining: `recipe('a', 'b', 'result', 'message')` → the player combines in the Backpack.
- Using: player picks an item → Use. Engine calls `use(id)` on the nearest actor with a `use` handler, then `scene.use(id)`. Return `true` when handled. Prefer explicit Use puzzles for key moments; auto-taking on talk is fine for simple trades.
- Coins: `addCoins(n, x?, y?)`; pickups `{ key, coin: 5, x, y }`.
- Pickups: `{ key: 'myid_unique', item?: 'id', coin?: n, x, y, cond?, need?: () => bool, needMsg, onGet(p), draw?(c, t), hidden?: true, secret?: true }`. `hidden` pickups only appear when the player is within 140px.
- **Secrets**: key must start with `secret_<islandId>_`, set `secret: true`. Put them somewhere you have to explore to find: behind foreground objects, on high ledges, at the end of an optional path, after an optional puzzle. Set `ISLANDS.id.secrets` to the exact count.
- `awardStamp('myid')` at the end.

## Puzzles (close-up views)

```js
openPuzzle({
  title: 'The vault door', w: 640, h: 400, solvedFlag: 'myid_vault', already: 'It’s already open.',
  hint: 'One-line instruction under the canvas.',
  init: () => ({ ...state }),
  draw(c, st, t) { /* draw in w×h space */ },
  click(x, y, st) { /* mutate state; sfx('click') */ },
  hover(x, y, st) {}, key(code, st) {},
  check: (st) => solved?,           // checked after every click/key
  onSolve(st) { say([...]) },
});
```
Helpers: `pzButton(c, x, y, w, h, label, on)`, `inRect(x, y, rx, ry, rw, rh)`. Make puzzles tangible and readable: sliding tiles, rotating pipes/gears, matching symbols, code dials whose answer is hidden in the world, ordering items, wiring, a map to decode, a recipe to follow. The clue for a code must be discoverable in the world (signs, notes, counting objects, an NPC’s riddle), never guessed.

## Notes and signs

`openNote({ title, text: 'Paragraphs separated by \n. *bold*', style: 'paper'|'letter'|'sign'|'book'|'poster', draw?(c, w, h, t), w?, h? })` or put `read: {...}` on an actor.

## Comics (intro/outro cutscenes)

Pages of 2–3 panels. Each panel: `{ caption: 'text', wide?: true, draw(c, t, w, h) }` where w×h is 300×230 (620×230 if wide). Helpers: `panelBg(c, w, h, [colors])`, `panelPlayer(c, x, y, scale, {facing, mood})`, `panelPerson(c, look, x, y, scale, opts)`, `panelSfx(c, 'BOOM!', x, y, size)`, `panelBubble(c, x, y, text, tailX, tailY)`. Draw real little scenes, not placeholders.

## Effects and sound

`shake(amount, secs)`, `flash(color, alpha)`, `burst(x, y, colors, n)`, `sparkle(x, y, color)`, `confetti(n)`, `toast(msg, item?)`, `hurt(fromX)`, `respawn()`, `goScene(id, {x, y})`.
`sfx(name)`: jump land thud step blip tick get coin secret hurt door locked whoosh crack scrape boing steam click lever solve wrong bong magic fanfare snow page splash zap pop whistle chug.
Projectiles: push `{x, y, vx, vy, g?, r?, floor?, update?(dt, p), draw?(c, p), dead}` onto the global `projectiles` array.

## Art helpers (`src/core/art.js`)

`rr(c,x,y,w,h,r)` rounded-rect path · `circ` · `ell` · `fs(c, fill, lineWidth=2.5, stroke=INK)` fill+outline · `shade(hex, ±amt)` · `hexA(hex, a)` · `vgrad(c, y0, y1, [colors])` · `hash(n)` stable random · `lerp` `clamp` `star(c,x,y,R,r)` · `cloud` `sign(c,x,gy,text,col)` `house(c,x,gy,w,h,wall,roof,{door,windows,label,chimney,lit,roofH})` `window_` `door(c,x,gy,w,h,col)` `palm` `pine(c,x,gy,h,snow)` `mushroom(c,x,gy,s,glow,hue)` `rock` `crate` `barrel` `lampPost(c,x,gy,lit)` `fence` `boat` `gearShape(c,x,y,r,teeth,rot,col)` `grassTuft` `stalactite` · creatures: `drawCrab drawBee drawGull drawSpider drawBeetle drawToad drawYeti drawRobot drawMoth drawImp drawFirefly drawKitefish`.
The look: thick dark outlines (`INK`), flat cheerful colors with a lighter highlight and a darker shade, rounded shapes. Write your own drawing functions for anything island-specific; that's most of what makes an island feel unique.

## Testing (required)

Use Playwright headless. A helper is at `/tmp/dwtest/lib.mjs` (copy it into your own test folder `/tmp/dw-<id>/`):
```js
import { open, shot } from './lib.mjs';
const { browser, page, errs } = await open('/tmp/dw-<id>/game.html');
await page.evaluate(() => { newGame(); go('myid_town', 300); });          // jump straight into a scene
await page.evaluate(() => talk('Baker Juniper', 0));                      // talk, auto-picking choice 0
await page.evaluate(() => useOn('myid_key', 'Vault Door'));              // use item on an actor
await page.evaluate(() => grab('secret_myid_roof'));                      // collect a pickup
await page.evaluate(() => sim({ ArrowRight: true }, 0.3, true));          // deterministic physics: keys, seconds, jump → [x, y, onGround, surface]
await shot(page, '/tmp/dw-<id>', 'name');                                 // screenshot
console.log(errs);                                                        // console errors must be empty
```
Required before you finish: (1) a full scripted playthrough from landing to `awardStamp` with the stamp present at the end, (2) every platform route the player needs verified with `sim` (start on the previous surface, jump, confirm the landing surface), (3) a screenshot of every scene, every puzzle and each comic page, looked at and fixed where something overlaps, is cut off, or looks unfinished, (4) zero console errors.
