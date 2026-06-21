/* ============================================================
   Sloptropica — quest completability bot
   For each island, fresh-start, enter it, and try to actually
   FINISH the quest: collect every available world item, talk to
   every NPC (picking progress-y choices), auto-win any minigame
   that launches, and loop until the medallion is earned or we get
   stuck. Fails (exit 1) if any island's medallion is unreachable.
   ============================================================ */
"use strict";
const { load } = require("./_env.js");
const { SLOP, Game, frame, frames, errors } = load();

const AVOID = /(later|maybe|no thanks|nope|cancel|bye|not now|never ?mind|leave)/i;

function pickChoice(node) {
  // prefer a choice that does something (do/then) and isn't a brush-off
  let best = -1;
  for (let i = 0; i < node.choices.length; i++) {
    const c = node.choices[i];
    const label = typeof c.label === "function" ? "" : String(c.label || "");
    if (AVOID.test(label) && !c.do && !c.then) continue;
    if (c.do || c.then) return i;          // actionable choice wins
    if (best < 0 && !AVOID.test(label)) best = i;
  }
  return best >= 0 ? best : 0;
}

function runDialogue(scene) {
  let guard = 0;
  while (scene.dialogue && guard++ < 80) {
    const node = scene.dialogue.node;
    if (node && node.kind === "choices") scene.dialogue.choose(pickChoice(node));
    else scene.dialogue.skipOrAdvance();
  }
  // let deferred actions (startMinigame / goToX) fire
  frame();
  // auto-win any launched minigame
  let mgGuard = 0;
  while (scene.minigame && mgGuard++ < 4) {
    scene.minigame.close(true); // fires onWin
    frame();
  }
}

function collectAll(scene) {
  for (const it of scene.items) {
    try { if (it.isAvailable && it.isAvailable()) scene.collectItem(it); } catch (e) { errors.push("collect " + it.id + ": " + e); }
  }
}

function tryComplete(islandId) {
  // fresh save, satisfy any map requirement isn't needed to enter directly
  SLOP.State.newGame("QuestBot", SLOP.Avatar.defaultModel());
  Game.setScene(new SLOP.WorldScene(islandId, "default"));
  frames(3);
  const scene = Game.scene;
  const log = [];
  for (let round = 0; round < 16; round++) {
    if (SLOP.State.hasMedallion(islandId)) break;
    collectAll(scene);
    for (const npc of scene.npcs.slice()) {
      if (SLOP.State.hasMedallion(islandId)) break;
      if (npc.isHidden && npc.isHidden()) continue;
      try {
        scene.trigger({ kind: "npc", npc });
        frame();
        runDialogue(scene);
        collectAll(scene);
      } catch (e) { errors.push("talk " + islandId + "/" + npc.id + ": " + (e.stack || e)); }
    }
    log.push("r" + round + " step=" + SLOP.State.questStep(islandId) + " inv=[" + SLOP.State.inventory.map(i => i.id).join(",") + "]");
  }
  return {
    done: SLOP.State.hasMedallion(islandId),
    step: SLOP.State.questStep(islandId),
    quest: scene.island.quest,
    inv: SLOP.State.inventory.map(i => i.id),
    log,
  };
}

console.log("=== Sloptropica quest completability ===\n");
let failed = 0;
for (const isl of SLOP.Islands.list()) {
  const r = tryComplete(isl.id);
  const steps = (r.quest && r.quest.steps) ? r.quest.steps.length : "?";
  if (r.done) {
    console.log("✓ " + isl.id.padEnd(16) + " medallion EARNED  (quest: " + (r.quest ? r.quest.name : "n/a") + ")");
  } else {
    failed++;
    console.log("✗ " + isl.id.padEnd(16) + " STUCK at step " + r.step + "/" + steps + "  inv=[" + r.inv.join(",") + "]");
    console.log("    trace: " + r.log.slice(-4).join("  |  "));
  }
}

console.log("\n=== RESULT ===");
if (errors.length) { console.log("Runtime errors during quest run:"); errors.slice(0, 20).forEach((e, i) => console.log(" #" + (i + 1) + " " + e)); }
if (failed === 0 && errors.length === 0) {
  console.log("PASS — every island's medallion is reachable by playing the quest.");
  process.exit(0);
} else {
  console.log("FAIL — " + failed + " island(s) not completable" + (errors.length ? ", " + errors.length + " runtime error(s)" : "") + ".");
  process.exit(1);
}
