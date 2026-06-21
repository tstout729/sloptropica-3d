# 🟢 Sloptropica

**A single-player, island-hopping adventure game — built entirely from scratch.**

Sloptropica is a loving, sloppy homage to *Poptropica*: make your own little slob,
hop between islands on your blimp, chat with weird NPCs, collect questionable
treasures, solve quests, play minigames, and earn an Island Medallion for each
world you save.

No engine. No frameworks. No asset downloads. Everything — the characters, the
scenery, the sound effects, the music — is **generated procedurally** with vanilla
JavaScript, the HTML5 Canvas, and the Web Audio API. It runs by double-clicking a
file, and it deploys to GitHub Pages with zero build step.

---

## ▶️ Play

**Option A — just open it:** double-click `index.html`. That's it.

**Option B — local server** (recommended, avoids any browser file:// quirks):

```bash
# from the sloptropica/ folder
python3 -m http.server 8000
# then open http://localhost:8000
```

or `npm run serve`.

### Controls

| Action | Keyboard | Touch |
|---|---|---|
| Move | ◀ ▶ arrows / A D | on-screen ◀ ▶ pads |
| Jump (hold for higher) | Space / ▲ / W | ▲ pad |
| Talk / Interact | E / Enter / F | ✦ pad |
| Backpack | I / Tab | top-right bag button |
| Travel Map | M | top-right map button |
| Pause | Esc / P | top-right pause button |
| Advance dialogue | Space / E / click | tap |

Fall in a pit? No worries — your slob just pops right back. There's no way to "die."

---

## 🗺️ The Islands

1. **Slob Street** — the tutorial home town. Learn the ropes, find the Mayor's
   missing grandkid, earn your first medallion, and board the blimp.
2. **Sloppy Shores** — a sunny beach with a dark lighthouse. Relight it by
   recovering the magic Tide Shells (features the *Crab Catch* minigame).
3. **Mount Goop** — a volcano that's about to erupt… pudding. Climb it, gather the
   Cooling Crystals, and crack the vent code (features the *Memory* minigame).
   *Requires the Sloppy Shores medallion.*
4. **Neon Sewer** — a glow-in-the-dark underworld with a haywire power grid and far
   too many slob-rats (features the *Whack* minigame).
   *Requires the Mount Goop medallion.*

Progress saves automatically to your browser (`localStorage`). Pick **Continue** on
the title screen to resume.

---

## 🚀 Deploy to GitHub Pages

This repo is a static site with `index.html` at the root, so it deploys as-is.

**Easiest (branch deploy):**
1. Create a GitHub repo and push this folder to the `main` branch.
2. Repo **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**,
   branch `main`, folder `/ (root)`. Save.
3. Your game goes live at `https://<you>.github.io/<repo>/` in a minute or two.

The included `.nojekyll` file makes sure GitHub Pages serves the `js/` folder
untouched.

**Optional (GitHub Actions):** a workflow at `.github/workflows/deploy.yml` will run
the headless smoke test and deploy on every push to `main`. To use it, set
**Settings → Pages → Source: "GitHub Actions"**.

```bash
git init
git add .
git commit -m "Sloptropica v1.0.0"
git branch -M main
git remote add origin git@github.com:<you>/sloptropica.git
git push -u origin main
```

---

## 🧪 Develop & test

The game has **no dependencies**, but there's a headless smoke test that runs the
entire game in Node with a mock canvas/DOM — it boots every scene, walks through all
islands, runs every dialogue and minigame, and fails on any runtime error. Great for
catching breakage without opening a browser.

```bash
npm test          # == node tools/smoketest.js
```

### Add your own island

Islands are pure **data files** in `js/data/islands/`. Copy `home.js`, tweak it, and
add a `<script>` line for it in `index.html` (before `registry.js`). The schema is
documented at the top of `js/game/world.js`. Decor sprite types live in
`js/engine/sprites.js`, item icons in `js/engine/ui.js` (`UI.drawIcon`), and the
dialogue/quest API in `js/game/dialogue.js`.

---

## 🏗️ How it's built

```
index.html              # loads everything; no bundler
css/style.css
js/
  util.js               # namespace, math, color, RNG, event bus
  engine/
    audio.js            # procedural Web Audio SFX + chiptune music
    input.js            # keyboard + mouse + touch
    storage.js          # localStorage save/load
    renderer.js         # canvas draw helpers + Camera
    particles.js        # particle pool
    sprites.js          # procedural scenery/props
    physics.js          # AABB platformer resolution
    ui.js               # HUD, dialogue box, panels, icons, touch pad
    minigames.js        # memory / catch / whack
  game/
    avatar.js           # procedural customizable character renderer
    state.js            # save state: quests, inventory, medallions, flags
    dialogue.js         # conversation runner + author API
    entities.js         # Player, NPC, Item
    world.js            # data-driven island scene + island registry
  data/islands/*.js     # island content (pure data)
  scenes/               # title, creator (character maker), map
  main.js               # boot, scene manager, game loop
tools/smoketest.js      # headless full-game test (node)
```

Design notes:
- **Data-driven islands.** The engine interprets island config objects, so content
  is decoupled from code and easy to add or verify.
- **Everything procedural.** Avatars are drawn from parts (skin, hair, face, shirt,
  pants, hat) with a walk/idle/jump rig. Scenery is canvas primitives. Audio is
  synthesized at runtime. Zero binary assets ship.
- **Runs anywhere.** Classic `<script>` tags + a `window.SLOP` namespace mean it
  works from `file://` and from any static host with no build.

## 📜 License

MIT — see [LICENSE](LICENSE). Sloptropica is an original parody/homage and is not
affiliated with Poptropica.
