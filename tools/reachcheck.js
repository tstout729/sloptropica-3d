/* ============================================================
   Sloptropica — platforming reachability check
   Builds each island's real solids (via WorldScene) and flood-fills
   which stand-surfaces are reachable from the spawn using a jump-arc
   envelope, then flags any floating platform or collectible item that
   can't be reached. Catches impossible platform/item placements that
   the quest bot (which grabs items directly) cannot see.

   Heuristic envelope is intentionally a touch generous to avoid false
   alarms; it reliably catches GROSS unreachables (no nearby support).
   ============================================================ */
"use strict";
const { load } = require("./_env.js");
const { SLOP, Game, errors } = load();

// jump envelope (matches entities.js: JUMP_V ~ -595, g 1500 -> rise ~118, gap ~150)
const MAX_RISE = 118;
const MAX_GAP_FLAT = 165;       // jump across / drop horizontally
function hgap(a, b) { if (a.x1 >= b.x0 && b.x1 >= a.x0) return 0; return Math.min(Math.abs(a.x1 - b.x0), Math.abs(b.x1 - a.x0)); }
function reachable(a, b) {
  const gap = hgap(a, b);
  const rise = a.y - b.y; // >0 means b is higher
  if (rise <= 6) return gap <= MAX_GAP_FLAT;                 // same level or going down
  if (rise <= MAX_RISE) return gap <= (MAX_GAP_FLAT - rise * 0.78); // higher -> less horizontal room
  return false;
}

function surfacesOf(scene) {
  const out = [];
  for (const s of scene.solids) {
    if (s.type === "wall") continue;
    if (s.mover) {
      // a moving platform is reachable across its whole travel — sample 3 positions
      const amp = s.range / 2;
      for (const off of [-amp, 0, amp]) {
        const x = s.axis === "x" ? s.x0 + off : s.x0;
        const y = s.axis === "y" ? s.y0 + off : s.y0;
        out.push({ x0: x, x1: x + s.w, y, type: "platform", solid: s });
      }
    } else {
      out.push({ x0: s.x, x1: s.x + s.w, y: s.y, type: s.type, solid: s });
    }
  }
  return out;
}

function check(islandId) {
  Game.setScene(new SLOP.WorldScene(islandId, "default"));
  const scene = Game.scene;
  const surfaces = surfacesOf(scene);
  // spawn surface = surface directly under player's feet
  const px = scene.player.centerX(), pf = scene.player.feetY();
  let start = null, bestDy = 1e9;
  for (const s of surfaces) {
    if (px >= s.x0 - 4 && px <= s.x1 + 4) { const dy = Math.abs(s.y - pf); if (dy < bestDy && s.y >= pf - 8) { bestDy = dy; start = s; } }
  }
  if (!start) { // fallback: nearest ground
    start = surfaces.filter(s => s.type === "ground").sort((a, b) => Math.abs((a.x0 + a.x1) / 2 - px) - Math.abs((b.x0 + b.x1) / 2 - px))[0] || surfaces[0];
  }
  // BFS over directed reachability
  const reached = new Set([start]);
  let frontier = [start], changed = true;
  while (changed) {
    changed = false;
    for (const a of Array.from(reached)) {
      for (const b of surfaces) {
        if (reached.has(b)) continue;
        if (reachable(a, b)) { reached.add(b); changed = true; }
      }
    }
  }
  // unreachable platforms
  const badPlat = surfaces.filter(s => s.type !== "ground" && !reached.has(s))
    .map(s => "platform @x" + Math.round(s.x0) + "-" + Math.round(s.x1) + " y" + Math.round(s.y));
  // items: reachable if a reached surface sits under the item within jump
  const badItems = [];
  for (const it of scene.items) {
    const ix = it.x, iy = it.y;
    let ok = false;
    for (const s of reached) {
      if (ix >= s.x0 - 22 && ix <= s.x1 + 22 && s.y >= iy - 8 && (s.y - iy) <= 130) { ok = true; break; }
    }
    if (!ok) badItems.push(it.id + " @(" + Math.round(ix) + "," + Math.round(iy) + ")");
  }
  return { badPlat, badItems, surfaces: surfaces.length, reached: reached.size };
}

console.log("=== Sloptropica reachability check ===\n");
let problems = 0;
for (const isl of SLOP.Islands.list()) {
  const r = check(isl.id);
  const issues = r.badPlat.length + r.badItems.length;
  if (issues === 0) {
    console.log("✓ " + isl.id.padEnd(16) + r.reached + "/" + r.surfaces + " surfaces reachable; all items reachable");
  } else {
    problems += issues;
    console.log("✗ " + isl.id.padEnd(16) + "issues:");
    r.badPlat.forEach(p => console.log("    unreachable " + p));
    r.badItems.forEach(p => console.log("    unreachable item " + p));
  }
}
console.log("\n=== RESULT ===");
if (errors.length) errors.slice(0, 10).forEach(e => console.log("ERR " + e));
console.log(problems === 0 ? "PASS — all platforms and items are reachable." : "WARN — " + problems + " potential reachability issue(s) to review.");
process.exit(problems === 0 && errors.length === 0 ? 0 : 2);
