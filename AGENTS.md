# Sloptropica

The build uses Node.js 24 or newer and Python 3. Keep the game playable as one HTML file. Use named exports and erasable TypeScript for simulation modules. The browser receives classic scripts in the order defined in `build.sh`.

## Fast check

Run the following from the repository root.

```sh
set -e
for source in src/core/*.js src/islands/*.js; do node --check "$source"; done
node --test tests/*.test.mts
./web/build-web.sh
git diff --check
```

For changes to rendering or controls, run a local headless Chromium check on the Mac Studio. Check the title, character creator, island entry, map, Sky Rally and save reload. Test with touch input and with WebGL unavailable when those paths change. See the rendering targets in the README.

## Production check

From the deployed revision, set `SITE` to the production origin without a trailing slash. Compare the static page and share image to the build for that origin.

```sh
set -e
./web/build-web.sh "${SITE:?Set SITE to the deployed origin}"
curl --fail --silent --show-error --compressed "$SITE/" | cmp - web/site/index.html
curl --fail --silent --show-error --compressed "$SITE/og.png" | cmp - web/site/og.png
```

Check the public page with an empty browser profile. Save tests should use a disposable local profile without a signed-in account.
