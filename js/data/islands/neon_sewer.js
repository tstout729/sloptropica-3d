/* ============================================================
   Sloptropica — island: NEON SEWER
   A dark underground sewer that glows neon. Pipes, dripping goo,
   slob-rats, and an overloading power grid. Quest: "Power Down".
   ============================================================ */
(function (SLOP) {
  "use strict";
  const ID = "neon_sewer";

  SLOP.defineIsland({
    id: ID,
    name: "Neon Sewer",
    subtitle: "Mind the goo. Mind the rats. Mind the voltage.",
    medalColor: "#7c5cbf",
    music: "sewer",
    width: 2800,
    groundY: 440,
    worldH: 720,
    mapPos: { x: 820, y: 350 },
    mapColor: "#7c5cbf",
    mapIcon: "pipe",
    mapVariant: 0,
    requires: ["mount_goop"],

    theme: {
      skyTop: "#171f2b", skyBottom: "#2a3550", sun: "#7c5cbf",
      hillFar: "#23233a", hillNear: "#171728",
      ground: "#3a3f4a", groundTop: "#5a6470", accent: "#7c5cbf", night: true,
    },

    spawns: { default: { x: 120 }, fromMap: { x: 160 } },

    // Three goo-pit gaps. Falling in is non-lethal (auto-respawn).
    groundSegments: [
      [0, 760],
      [900, 1500],
      [1640, 2160],
      [2300, 2800],
    ],

    platforms: [
      // ---- approach: warm-up hops along low pipe-ledges ----
      { x: 360, y: 360, w: 110, h: 16, color: "#7c5cbf" },
      { x: 560, y: 350, w: 110, h: 16, color: "#7c5cbf" },

      // ---- GAP 1 (760 -> 900): goo pit, two stepping pipes ----
      { x: 780, y: 380, w: 90, h: 16, color: "#7c5cbf" },   // entry foothold
      { x: 880, y: 360, w: 90, h: 16, color: "#7c5cbf" },   // landing toward 900

      // ---- battery climb #1 (over solid ground 900-1500) ----
      { x: 1040, y: 360, w: 100, h: 16, color: "#86c232" }, // battery A sits here
      { x: 1220, y: 290, w: 100, h: 16, color: "#7c5cbf" },
      { x: 1380, y: 360, w: 100, h: 16, color: "#86c232" },

      // ---- GAP 2 (1500 -> 1640): goo pit ----
      { x: 1520, y: 380, w: 90, h: 16, color: "#7c5cbf" },
      { x: 1620, y: 350, w: 90, h: 16, color: "#7c5cbf" },

      // ---- battery climb #2 (over ground 1640-2160) ----
      { x: 1780, y: 360, w: 100, h: 16, color: "#86c232" },
      { x: 1940, y: 285, w: 110, h: 16, color: "#7c5cbf" }, // battery B (high)
      { x: 2090, y: 355, w: 100, h: 16, color: "#86c232" },

      // ---- GAP 3 (2160 -> 2300): goo pit before the breaker room ----
      { x: 2180, y: 380, w: 90, h: 16, color: "#7c5cbf" },
      { x: 2280, y: 350, w: 90, h: 16, color: "#7c5cbf" },

      // ---- breaker alcove (over ground 2300-2800) ----
      { x: 2460, y: 350, w: 120, h: 16, color: "#86c232" }, // battery C up high
    ],

    decor: [
      // ===== BACK LAYER: wall of pipes + distant glow =====
      { type: "pipe", x: 120, y: 440, w: 46, h: 200, color: "#3f4a5a", layer: "back" },
      { type: "pipe", x: 260, y: 440, w: 40, h: 240, color: "#46506a", layer: "back", drip: true },
      { type: "pipe", x: 440, y: 440, w: 52, h: 180, color: "#3f4a5a", layer: "back" },
      { type: "pipe", x: 700, y: 440, w: 44, h: 220, color: "#46506a", layer: "back", drip: true },
      { type: "pipe", x: 1010, y: 440, w: 50, h: 200, color: "#3f4a5a", layer: "back" },
      { type: "pipe", x: 1300, y: 440, w: 42, h: 250, color: "#46506a", layer: "back", drip: true },
      { type: "pipe", x: 1700, y: 440, w: 48, h: 210, color: "#3f4a5a", layer: "back" },
      { type: "pipe", x: 2000, y: 440, w: 44, h: 240, color: "#46506a", layer: "back", drip: true },
      { type: "pipe", x: 2400, y: 440, w: 52, h: 190, color: "#3f4a5a", layer: "back" },
      { type: "pipe", x: 2650, y: 440, w: 44, h: 230, color: "#46506a", layer: "back", drip: true },
      // neon signage on the back wall
      { type: "banner", x: 300, y: 150, w: 180, color: "#7c5cbf", label: "NEON SEWER", layer: "back" },
      { type: "banner", x: 1400, y: 140, w: 200, color: "#86c232", label: "GRID SECTOR 7", layer: "back" },
      { type: "banner", x: 2500, y: 150, w: 190, color: "#e84d5b", label: "BREAKER ROOM", layer: "back" },

      // ===== GOO POOLS in the pits (visual only, non-solid) =====
      { type: "gooPool", x: 830, y: 470, w: 150, color: "#7c5cbf" },
      { type: "gooPool", x: 1570, y: 470, w: 150, color: "#86c232" },
      { type: "gooPool", x: 2230, y: 470, w: 150, color: "#7c5cbf" },

      // ===== MID PROPS: lamps for readability (dark island!) =====
      { type: "lamp", x: 80, y: 440, h: 80 },
      { type: "lamp", x: 500, y: 440, h: 80 },
      { type: "lamp", x: 1000, y: 440, h: 80 },
      { type: "lamp", x: 1450, y: 440, h: 80 },
      { type: "lamp", x: 1760, y: 440, h: 80 },
      { type: "lamp", x: 2150, y: 440, h: 80 },
      { type: "lamp", x: 2620, y: 440, h: 80 },

      // foreground/mid pipes, barrels, crates
      { type: "pipe", x: 220, y: 440, w: 30, h: 70, color: "#5a6470", drip: true },
      { type: "pipe", x: 1130, y: 440, w: 30, h: 64, color: "#5a6470", drip: true },
      { type: "pipe", x: 2050, y: 440, w: 30, h: 70, color: "#5a6470", drip: true },
      { type: "barrel", x: 420, y: 440, w: 28, h: 40, color: "#5e7a2e" },
      { type: "barrel", x: 452, y: 440, w: 26, h: 36, color: "#7c5cbf" },
      { type: "barrel", x: 1180, y: 440, w: 28, h: 40, color: "#5e7a2e" },
      { type: "barrel", x: 1820, y: 440, w: 26, h: 36, color: "#7c5cbf" },
      { type: "crate", x: 660, y: 440, w: 32, color: "#6b5a2e" },
      { type: "crate", x: 690, y: 440, w: 26, color: "#5a4a26" },
      { type: "crate", x: 2360, y: 440, w: 32, color: "#6b5a2e" },
      { type: "rock", x: 340, y: 440, w: 30, color: "#3f4654" },
      { type: "rock", x: 1700, y: 440, w: 34, color: "#3f4654" },

      // signs / markers
      { type: "sign", x: 250, y: 440, label: "DOWN HERE" },
      { type: "sign", x: 760, y: 440, label: "GOO PIT" },
      { type: "sign", x: 1500, y: 440, label: "WATCH STEP" },
      { type: "sign", x: 2300, y: 440, label: "HIGH VOLT" },
      { type: "flag", x: 900, y: 440, color: "#86c232", h: 50 },
      { type: "flag", x: 1640, y: 440, color: "#7c5cbf", h: 50 },
      { type: "flag", x: 2700, y: 440, color: "#e84d5b", h: 54 },

      // ===== FRONT LAYER: foreground glow pipes =====
      { type: "pipe", x: 60, y: 720, w: 60, h: 120, color: "#2b3340", layer: "front", drip: true },
      { type: "pipe", x: 1340, y: 720, w: 56, h: 110, color: "#2b3340", layer: "front", drip: true },
      { type: "pipe", x: 2540, y: 720, w: 60, h: 120, color: "#2b3340", layer: "front", drip: true },
      { type: "gooPool", x: 1340, y: 712, w: 120, color: "#86c232", layer: "front" },
    ],

    items: [
      // 3 Glow Batteries up on pipe-platforms (gate so they appear once the quest starts)
      {
        id: "battery_a", x: 1040, y: 326, icon: "battery", color: "#7ec850",
        name: "Glow Battery", desc: "Warm, faintly buzzing, smells of lime and ozone. One of three.",
        available: (s) => s.questStep(ID) >= 1,
      },
      {
        id: "battery_b", x: 1940, y: 251, icon: "battery", color: "#7ec850",
        name: "Glow Battery", desc: "Still warm. The label says 'DO NOT LICK'. You consider it. Two of three.",
        available: (s) => s.questStep(ID) >= 1,
      },
      {
        id: "battery_c", x: 2460, y: 316, icon: "battery", color: "#7ec850",
        name: "Glow Battery", desc: "Hums a low, ominous power chord. The last of three.",
        available: (s) => s.questStep(ID) >= 1,
      },
      // funny floater
      {
        id: "mystery_sandwich", x: 1260, y: 250, icon: "food", color: "#e0a85a",
        name: "Mystery Sandwich", desc: "Found floating in the goo. Suspiciously toasted. Glows a little. You keep it.",
      },
    ],

    catalog: {
      keycard: {
        name: "Grid Keycard", icon: "card", color: "#7c5cbf",
        desc: "Opens the main breaker panel. Slightly sticky. Everything down here is sticky.",
      },
    },

    npcs: [
      // ---------- PIP: quest giver + ender ----------
      {
        id: "pip", name: "Pip the Engineer", x: 220, facing: 1, radius: 84,
        avatar: { skin: "#c98a5e", hair: "#3aa86b", hairStyle: 2, shirt: "#86c232", shirtStyle: 2, pants: "#2b2118", face: 1, hat: 2, hatColor: "#7c5cbf" },
        indicator: (s) => {
          if (s.questDone(ID)) return null;
          const st = s.questStep(ID);
          return st === 0 ? "!" : (st >= 3 ? "?" : null);
        },
        talk: function (api) {
          if (api.questDone()) return [
            { text: "Grid's stable, lights are humming sweet. You're a certified slob-electrician now!", face: 1 },
            "Take the blimp up top whenever you wanna surface. Mind the goo on the way out.",
          ];
          const s = api.step();
          if (s === 0) return [
            { text: "Oh thank the watts, a volunteer! I'm Pip. I keep the sewer's neon grid alive.", face: 1 },
            "Problem is, the whole grid's OVERLOADING. Lights flickering, breakers tripping, slob-rats everywhere.",
            "Three Glow Batteries popped out of their slots and rolled off onto the pipe-ledges east of here.",
            { text: "Hop the pipes over the goo pits and grab all THREE. Fall in and you'll just pop back — no harm, just shame.", face: 0, do: (a) => a.advance(1) },
            "Go on, watt are you waiting for? Ha. Get it. Watt.",
          ];
          if (s === 1) {
            const got = (api.has("battery_a") ? 1 : 0) + (api.has("battery_b") ? 1 : 0) + (api.has("battery_c") ? 1 : 0);
            if (got >= 3) return [
              { text: "All three batteries! You're shockingly good at this.", face: 1 },
              "Next: the junction east is CRAWLING with slob-rats chewing the wires. Talk to Bolt — he runs Rat Patrol.",
              { text: "Clear the junction, then I'll get you to the breaker.", do: (a) => a.advance(2) },
            ];
            return [
              { text: "Need all THREE Glow Batteries — they glow green, can't miss 'em.", face: 0 },
              "You've got " + got + " so far. Keep hopping the pipe-ledges east. Watch the goo.",
            ];
          }
          if (s === 2) return [
            { text: "Rats first! Bolt's at the junction east. Bonk the green ones, leave the yellow scaredy-rats alone.", face: 0 },
          ];
          if (s === 3) return [
            { text: "Junction's clear, batteries are in — last thing: FLIP THE MAIN BREAKER.", face: 1 },
            "Take this Grid Keycard. The breaker panel's at the far east end, past the last goo pit.",
            { text: "Swipe the card at the panel and yank that big handle. Then come back and tell me!", do: (a) => { a.give("keycard"); a.toast("Got Grid Keycard!", "#7c5cbf"); } },
          ];
          // s === 4: report back -> award
          return [
            { text: "You flipped it?! The grid just... settled. Listen to that hum. Beautiful.", face: 1 },
            "No more flicker, no more rats, no more goo geysers. You saved the whole sector, slob.",
            { text: "Here — the Neon Sewer Medallion. You've earned every glowing volt of it.", do: (a) => { a.award(); } },
          ];
        },
      },

      // ---------- SPLOTCH: friendly mutant slime who lives down here ----------
      {
        id: "splotch", name: "Splotch", x: 640, facing: -1, scale: 1.0,
        avatar: { skin: "#86c232", hair: "#5e7a2e", hairStyle: 4, shirt: "#7c5cbf", shirtStyle: 4, pants: "#3a4a6b", face: 2, hat: 0 },
        dialogue: [
          { text: "Oh! A dry one! You've got, like, corners. I love your corners.", face: 2 },
          "I live in the goo. It's cozy. Warm. Occasionally electric. Builds character.",
          "If you fall in a pit, don't panic — the goo just sneezes you back to the start. Rude, but harmless.",
          { text: "Word of advice: the batteries glow green. So do I. Please don't pick me up.", face: 1 },
        ],
      },

      // ---------- TAG: graffiti artist tagging the walls ----------
      {
        id: "tag", name: "Tag", x: 1080, facing: 1, scale: 1.05,
        avatar: { skin: "#eab38a", hair: "#7c5cbf", hairStyle: 7, shirt: "#e84d5b", shirtStyle: 0, pants: "#2b2118", face: 5, hat: 0 },
        dialogue: [
          { text: "Yo. Don't mind me, just turning this grey pipe-wall into a NEON MASTERPIECE.", face: 5 },
          "I only paint with the glow stuff. Sustainable art. Also it's the only paint down here.",
          "You collecting batteries? Bold. They taste like a 9-volt and regret. I'd know.",
          { text: "Tip: jump the HIGH purple pipe before each green one. Trust the corners, dry one.", face: 1 },
        ],
      },

      // ---------- MARGE: terrified surface-tourist ----------
      {
        id: "marge", name: "Tourist Marge", x: 1290, facing: -1, scale: 1.0,
        avatar: { skin: "#f8d2a8", hair: "#d9a441", hairStyle: 6, shirt: "#4a90d9", shirtStyle: 1, pants: "#b5503a", face: 3, hat: 4, hatColor: "#ffce4a" },
        dialogue: [
          { text: "The map said 'Neon Sewer — A Glowing Experience'. It did NOT mention the SMELL.", face: 3 },
          "I dropped my sandwich in the goo an hour ago. If you find a glowing sandwich... it's mine. Probably.",
          { text: "Actually, keep it. I've made peace with the sandwich. I just want to go home.", face: 3 },
          "Which way is UP? Everything down here is up. Or down. I've lost the concept entirely.",
        ],
      },

      // ---------- BOLT: junction guard, runs the whack minigame ----------
      {
        id: "bolt", name: "Junction Bolt", x: 1880, facing: -1, radius: 90,
        avatar: { skin: "#b5793a", hair: "#2b2118", hairStyle: 9, shirt: "#ffce4a", shirtStyle: 2, pants: "#3a3f4a", face: 4, hat: 1, hatColor: "#e84d5b" },
        indicator: (s) => {
          if (s.questDone(ID)) return null;
          return s.questStep(ID) === 2 ? "!" : null;
        },
        talk: function (api) {
          if (api.questDone() || api.step() > 2) return [
            { text: "Junction's quiet now. A guard can finally enjoy a nice cup of drip-water in peace.", face: 1 },
          ];
          if (api.step() < 2) return [
            { text: "Junction's off-limits till Pip clears it. Go fetch those batteries first, kid.", face: 4 },
          ];
          // step === 2: launch whack
          return [
            { text: "You're the rat-wrangler? Good. They're chewing my wires into spaghetti.", face: 4 },
            "Rules of RAT PATROL: bonk the GREEN slob-rats. Leave the YELLOW ones — they're just scared, not chewers.",
            { text: "Bonk 12 in 25 seconds and the junction's yours. Ready?", face: 0 },
            {
              choices: [
                {
                  label: "Let's bonk some rats!",
                  end: true,
                  do: (a) => a.startMinigame("whack", {
                    title: "Rat Patrol",
                    target: 12,
                    time: 25,
                    onWin: (b) => {
                      b.advance(3);
                      b.toast("Junction cleared! Talk to Pip.", "#86c232");
                      b.sfx("success");
                    },
                    onLose: (b) => b.toast("The rats regroup. Try again!", "#e84d5b"),
                  }),
                },
                { label: "Give me a sec.", end: true },
              ],
            },
          ];
        },
      },

      // ---------- GRIZ: conspiracy-theorist sewer hermit ----------
      {
        id: "griz", name: "Hermit Griz", x: 2360, facing: 1, scale: 1.08,
        avatar: { skin: "#c98a5e", hair: "#cfd6df", hairStyle: 6, shirt: "#5a4a26", shirtStyle: 3, pants: "#3a3f4a", face: 4, hat: 0 },
        dialogue: [
          { text: "Psst. You think the grid 'overloaded' by ACCIDENT? Wake up, dry one.", face: 4 },
          "The rats. The goo. The flickering. It's all CONNECTED. By wires. Which is, admittedly, how grids work.",
          { text: "They don't want you flipping that breaker. 'They' being... the dark. And the rats. Mostly the rats.", face: 4 },
          { text: "Flip it anyway. Spite is a renewable energy source.", face: 1 },
        ],
      },

      // ---------- BREAKER PANEL (an interactive object as an NPC) ----------
      {
        id: "breaker", name: "Main Breaker", x: 2620, facing: -1, radius: 78,
        avatar: { skin: "#5a6470", hair: "#3a3f4a", hairStyle: 0, shirt: "#3a3f4a", shirtStyle: 3, pants: "#2b2118", face: 0, hat: 0 },
        indicator: (s) => {
          if (s.questDone(ID)) return null;
          return s.questStep(ID) === 3 && s.hasItem("keycard") ? "!" : null;
        },
        talk: function (api) {
          if (api.questDone() || api.step() > 3) return [
            "The breaker hums steadily. A little sticker on it reads: 'GREAT JOB :)'.",
          ];
          if (api.step() < 3) return [
            "A massive sealed breaker panel. The card-reader blinks red. It's not ready for you yet.",
          ];
          // step 3
          if (!api.has("keycard")) return [
            "The reader blinks red and beeps smugly. You need the Grid Keycard from Pip.",
          ];
          return [
            { text: "You swipe the Grid Keycard. The reader blinks GREEN. The big handle unlocks with a clunk.", by: "me", face: 2 },
            { text: "You grab the handle and HEAVE...", by: "me" },
            {
              text: "KA-CHUNK. The whole sewer surges, then settles into a warm, steady neon glow. Go tell Pip!",
              do: (a) => { a.take("keycard"); a.advance(4); a.scene.flash(0.4, "#7c5cbf"); a.toast("Breaker flipped! Report to Pip.", "#86c232"); a.sfx("success"); },
            },
          ];
        },
      },
    ],

    exits: [
      { x: 2700, w: 100, to: "map", kind: "blimp", label: "World Map", color: "#7c5cbf" },
    ],

    quest: {
      id: "neon_power_down",
      name: "Power Down",
      steps: [
        "Talk to Pip the Engineer",
        "Collect 3 Glow Batteries across the pipes",
        "Clear the rat junction with Bolt (Rat Patrol)",
        "Flip the main breaker, then report to Pip",
      ],
    },
  });

  console.log("[SLOP] island: neon_sewer loaded");
})(window.SLOP);
