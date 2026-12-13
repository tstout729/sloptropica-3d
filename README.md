# Sloptropica

Sloptropica is a browser-based 3D island adventure built around a Three.js diorama renderer. Gameplay stays readable and responsive on the 2D play plane while the Mac Studio renderer adds depth, materials, lighting, shadows, animation and atmospheric effects.

## Build

```sh
./build.sh dist/sloptropica.html
web/build-web.sh https://sloptropica.org
```

The second command creates the static deploy in `web/site/`. The source build has no runtime server requirement.

## Accounts and cloud saves

The game uses Supabase Auth for password handling. Passwords never enter localStorage or the game save. LocalStorage remains the offline save and signed-in saves are mirrored to the private `game_saves` row for the player. The account client can fall back to Supabase user metadata while the dedicated table migration is being applied.

Apply [supabase/migrations/202612120001_sloptropica_accounts.sql](supabase/migrations/202612120001_sloptropica_accounts.sql) to the dedicated Sloptropica Supabase project. Use the publishable key in `src/core/account.js` or override `window.SLOPTROPICA_SUPABASE_URL` and `window.SLOPTROPICA_SUPABASE_ANON_KEY` before boot.

## Character creator

The creator exposes three tabs. Face controls include eye color and monocle glasses. Clothes includes the expanded 3D hat, hair and accessory library plus shoes. Build adds body shapes, brows, lips, beard and mustache. These fields are already rendered by the sculpted 3D avatar rig and survive local and cloud saves.

## Rendering checks

Build and syntax checks run on the Mac Studio. Visual checks use a local headless Chromium screenshot and should also be run through the Mac Studio WebGL runner when it is available. The target is 55 FPS or better at 1920×1080, fewer than 250 draw calls, fewer than 1.5 million triangles, no more than six point lights per scene and zero console errors.
