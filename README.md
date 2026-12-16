# Sloptropica

Sloptropica is a browser-based 3D island adventure built around a Three.js diorama renderer. Gameplay stays readable and responsive on the 2D play plane while the Mac Studio renderer adds depth, materials, lighting, shadows, animation and atmospheric effects.

## Build

Use Node.js 24 or newer and Python 3. The build inlines the flight, tide, chart, rescue and investigation modules using Node’s built-in TypeScript support. Run the simulation and story tests with `node --test tests/*.test.mts`.

```sh
./build.sh dist/sloptropica.html
web/build-web.sh https://sloptropica.org
```

The second command creates the static deploy in `web/site/`. The source build has no runtime server requirement.

## Accounts and cloud saves

The game uses Supabase Auth for password handling. Passwords never enter localStorage or the game save. LocalStorage remains the offline save and signed-in saves are mirrored to the private `game_saves` row for the player. The account client can fall back to Supabase user metadata while the dedicated table migration is being applied.

Apply [supabase/migrations/202612120001_sloptropica_accounts.sql](supabase/migrations/202612120001_sloptropica_accounts.sql) to the dedicated Sloptropica Supabase project. Use the publishable key in `src/core/account.js` or override `window.SLOPTROPICA_SUPABASE_URL` and `window.SLOPTROPICA_SUPABASE_ANON_KEY` before boot.

## Character creator

Choose Courier, Diver, Scout or Stargazer as a starting point. Drag the preview to turn the character or use Close-up to inspect expressions. Scarves can be worn with other accessories. The creator exposes three tabs. Face controls include eye color and monocle glasses. Clothes includes the expanded 3D hat, hair and accessory library plus shoes. Build adds body shapes, brows, lips, beard and mustache. These fields are already rendered by the sculpted 3D avatar rig and survive local and cloud saves.

## Island stories

Ask Captain Wren to see the ticket, or open **Journal → Stories** on an existing save. The ticket says Pier Six, but the map ends at Five. Wins at the Gull’s Nest add clues to the chart. Find the channel to unlock **Map → Sky Rally → Rescue flight**. Land at the yellow flag to bring passengers home. The pilots can carry one secret message from a stamped island and help with a tow in the finale.

The Journal starts with an objective. Open a single clue or enable step-by-step directions. Each stamp unlocks a replayable puzzle in Stories, including stamps earned on earlier saves. Landing cards show how many investigations and leads you can find. Times under the stamps count active play, including puzzles and Leads, until the first stamp. The clock stops during replays, ordinary menus, hidden tabs and after a minute of inactivity.

Press **L** or select **Leads** to investigate four cases on the current island. Follow the four leads in any order, then pick two findings to prove each case. Progress saves after each move. Hint offers a strategy first and can then show a move. Your last decision changes what people say at the end. Previously earned stamps stay valid.

Four folded birds are hiding on each island. **Leads → Paper birds** has location riddles and a separate logic puzzle. Solve it to earn a flying companion. Find it again in **Journal → Powers & pets**.

See the [story guide](src/SAGA.md) for alternate paths and spoilers.

## Sky Rally

Practice from the title screen or enter from the map with an adventure save. Hold Space, the mouse button or a finger on the screen to rise. Release to dive. Aim the flying fish at the stars. Center hits and consecutive rings earn extra points. Escape pauses a flight.

Fly through eight of the twelve rings in an adventure to unlock Sky Ace in the closet and earn 50 coins once per save. Practice records stay on the device and leave adventure progress untouched.

## Rendering checks

Build and syntax checks run on the Mac Studio. Visual checks use a local headless Chromium screenshot and should also be run through the Mac Studio WebGL runner when it is available. The target is 55 FPS or better at 1920×1080, fewer than 250 draw calls, fewer than 1.5 million triangles, no more than six point lights per scene and zero console errors.
