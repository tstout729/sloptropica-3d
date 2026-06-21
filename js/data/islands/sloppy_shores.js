/* ============================================================
   Sloptropica — island: SLOPPY SHORES
   "The Tide Turner" — relight the lighthouse with 3 Tide Shells.
   ============================================================ */
(function (SLOP) {
  "use strict";
  const ID = "sloppy_shores";

  SLOP.defineIsland({
    id: ID,
    name: "Sloppy Shores",
    subtitle: "Sun, sand, and slightly soggy boardwalks",
    medalColor: "#4a90d9",
    music: "shores",
    width: 2700,
    groundY: 430,
    worldH: 660,
    mapPos: { x: 420, y: 320 },
    mapColor: "#ffce4a",
    mapIcon: "tree",
    mapVariant: 2,
    requires: [],

    theme: {
      skyTop: "#7fd0ff", skyBottom: "#fff0c8", sun: "#fff3b0",
      hillFar: "#cdb98a", hillNear: "#e6cf9a",
      ground: "#cda867", groundTop: "#e3cf86", accent: "#caa05a",
    },

    spawns: { default: { x: 130 }, fromMap: { x: 230 } },

    // Three tide-pool pits broken into the beach. Falling is non-lethal.
    groundSegments: [
      [0, 760],
      [900, 1320],
      [1480, 1900],
      [2060, 2700],
    ],

    platforms: [
      // --- Pit 1 (760..900): two palm-stump steppers ---
      { x: 770, y: 360, w: 90, h: 16, color: "#b07a3a" },
      { x: 905, y: 360, w: 90, h: 16, color: "#b07a3a" },

      // --- Pit 2 (1320..1480): rising palm platforms up to a hidden shell ---
      { x: 1310, y: 350, w: 90, h: 16, color: "#b07a3a" },
      { x: 1420, y: 290, w: 92, h: 16, color: "#b07a3a" },   // FREE Tide Shell sits up here
      { x: 1530, y: 350, w: 90, h: 16, color: "#b07a3a" },

      // --- Pit 3 (1900..2060): two steppers back to the boardwalk ---
      { x: 1905, y: 365, w: 90, h: 16, color: "#b07a3a" },
      { x: 2025, y: 365, w: 90, h: 16, color: "#b07a3a" },

      // a little lookout platform near the lighthouse for flavor + flip-flop
      { x: 2360, y: 340, w: 110, h: 16, color: "#caa05a" },
    ],

    decor: [
      // ---------- background ----------
      { type: "cloud", x: 260, y: 80, w: 110, layer: "back" },
      { type: "cloud", x: 1500, y: 70, w: 90, layer: "back" },
      { type: "cloud", x: 2200, y: 100, w: 120, layer: "back" },
      { type: "house", x: 360, y: 430, w: 140, h: 120, color: "#bfe6ff", roof: "#4a90d9", label: "BEACH HUT", layer: "back" },
      { type: "house", x: 1120, y: 430, w: 120, h: 110, color: "#ffd9c0", roof: "#e84d5b", layer: "back" },
      { type: "house", x: 1720, y: 430, w: 130, h: 110, color: "#d9f0c0", roof: "#7ec850", layer: "back" },
      { type: "shop", x: 640, y: 430, w: 150, h: 110, label: "BAIT & SLOP", layer: "back" },
      // a tall lighthouse, built from a house body + a glowing lamp on top
      { type: "house", x: 2520, y: 430, w: 90, h: 220, color: "#fff7e6", roof: "#e84d5b", label: "LIGHTHOUSE", door: false, layer: "back" },

      // ---------- midground props ----------
      // palm trees (variant 2) dotted along the shore
      { type: "tree", x: 120, y: 430, h: 120, variant: 2 },
      { type: "tree", x: 470, y: 430, h: 100, variant: 2 },
      { type: "tree", x: 990, y: 430, h: 130, variant: 2 },
      { type: "tree", x: 1240, y: 430, h: 110, variant: 2 },
      { type: "tree", x: 1640, y: 430, h: 125, variant: 2 },
      { type: "tree", x: 2120, y: 430, h: 115, variant: 2 },
      { type: "tree", x: 2300, y: 430, h: 95, variant: 2 },

      // water in the pits (VISUAL ONLY — not solid, not harmful)
      { type: "water", x: 760, y: 452, w: 140, h: 200, color: "#4aa3d9", color2: "#2f6fa3" },
      { type: "water", x: 1320, y: 452, w: 160, h: 200, color: "#4aa3d9", color2: "#2f6fa3" },
      { type: "water", x: 1900, y: 452, w: 160, h: 200, color: "#4aa3d9", color2: "#2f6fa3" },

      // rocks at the pit edges for a tide-pool look
      { type: "rock", x: 740, y: 430, w: 34, color: "#9a8f7a" },
      { type: "rock", x: 915, y: 430, w: 30, color: "#9a8f7a" },
      { type: "rock", x: 1300, y: 430, w: 36, color: "#9a8f7a" },
      { type: "rock", x: 1500, y: 430, w: 32, color: "#9a8f7a" },
      { type: "rock", x: 1880, y: 430, w: 34, color: "#9a8f7a" },
      { type: "rock", x: 2080, y: 430, w: 30, color: "#9a8f7a" },

      // beachy flora + clutter
      { type: "bush", x: 300, y: 430, w: 44 },
      { type: "bush", x: 1180, y: 430, w: 40 },
      { type: "bush", x: 2230, y: 430, w: 46 },
      { type: "flower", x: 250, y: 430, color: "#ff7fb0" },
      { type: "flower", x: 1060, y: 430, color: "#ffce4a" },
      { type: "flower", x: 1780, y: 430, color: "#e84d5b" },
      { type: "grass", x: 560, y: 430 }, { type: "grass", x: 1660, y: 430 }, { type: "grass", x: 2160, y: 430 },
      { type: "barrel", x: 600, y: 430, color: "#7a9aa0" },
      { type: "crate", x: 700, y: 430, w: 30, color: "#c0a878" },
      { type: "barrel", x: 1700, y: 430, color: "#8a5a2a" },

      // boardwalk lamps (left dark on purpose — the lighthouse is out!)
      { type: "lamp", x: 540, y: 430, h: 72, on: false },
      { type: "lamp", x: 1080, y: 430, h: 72, on: false },
      { type: "lamp", x: 1620, y: 430, h: 72, on: false },
      { type: "lamp", x: 2180, y: 430, h: 72, on: false },

      // signage
      { type: "sign", x: 200, y: 430, label: "SLOPPY SHORES" },
      { type: "sign", x: 880, y: 430, label: "MIND THE TIDE" },
      { type: "sign", x: 1460, y: 430, label: "SLIPPERY!" },
      { type: "fence", x: 1040, y: 430, w: 70 },

      // big welcome banner
      { type: "banner", x: 660, y: 140, w: 180, color: "#4a90d9", label: "WELCOME TO THE BEACH" },

      // ---------- foreground ----------
      { type: "bush", x: 80, y: 460, w: 56, layer: "front", color: "#6aa83f" },
      { type: "grass", x: 1380, y: 470, layer: "front" },
      { type: "tree", x: 2680, y: 470, h: 90, variant: 2, layer: "front" },
    ],

    items: [
      // ONLY this Tide Shell is a free world pickup (atop the high palm platform in pit 2)
      {
        id: "tide_shell_a", x: 1466, y: 250,
        name: "Tide Shell", icon: "shell", color: "#a6e3ff",
        desc: "A shell that hums with the pull of the moon. Faintly damp. Aggressively magical.",
      },
      // the Lost Flip-Flop world pickup (needed for the fetch)
      {
        id: "flip_flop", x: 2360, y: 290,
        name: "Lost Flip-Flop", icon: "leaf", color: "#e84d5b",
        desc: "A single rubber flip-flop. Its twin is out there somewhere, living its best life.",
      },
      // funny extras
      {
        id: "soggy_map", x: 1180,
        name: "Soggy Map", icon: "map", color: "#cdb98a",
        desc: "A treasure map, now mostly a wet rectangle. The X has dissolved into vibes.",
      },
      {
        id: "coconut", x: 990, y: 340,
        name: "Coconut", icon: "gem", color: "#8a5a2a",
        desc: "A whole coconut. Surprisingly heavy. Refuses to open without a struggle.",
      },
    ],

    catalog: {
      // Tide Shell B — handed over by Coral after winning Crab Catch
      tide_shell_b: { name: "Tide Shell", icon: "shell", color: "#a6e3ff", desc: "Coral fished this one out of the slop tide. Smells like victory and seaweed." },
      // Tide Shell C — handed over by the tourist after the flip-flop fetch
      tide_shell_c: { name: "Tide Shell", icon: "shell", color: "#a6e3ff", desc: "A reward for selfless flip-flop retrieval. Glows a soft, grateful blue." },
    },

    npcs: [
      // ---------------- Captain Brine — quest giver / ender ----------------
      {
        id: "brine", name: "Captain Brine", x: 2440, facing: -1,
        avatar: { skin: "#d8a878", hair: "#dddddd", hairStyle: 6, shirt: "#1f5a8a", shirtStyle: 3, pants: "#2b2118", face: 0, hat: 2, hatColor: "#1f5a8a" },
        radius: 84,
        indicator: (s) => s.questDone(ID) ? null : (s.questStep(ID) >= 1 ? "?" : "!"),
        talk: function (api) {
          if (api.questDone()) {
            return [
              { text: "She's shinin' bright again, " + api.playerName + "! The whole coast thanks ye.", face: 1 },
              "Sail safe. And if the tide turns sour, ye know where I keep the shells.",
            ];
          }
          const s = api.step();
          if (s === 0) return [
            { text: "Arrr — careful, the boardwalk's floodin' an' my lighthouse went dark.", face: 3 },
            "Name's Captain Brine. That lamp up top runs on three magic TIDE SHELLS.",
            "Lost all three in last night's slop-storm. Without 'em, ships'll run aground on the slop reef!",
            { text: "Bring me THREE Tide Shells an' I'll relight her. Can ye do it, slob?", face: 0, do: (a) => a.advance(1) },
            "One's washed up out west on the high palm rocks. Coral the crab vendor's got another. Ask around for the third!",
          ];
          // s === 1: collecting
          const got = (api.has("tide_shell_a") ? 1 : 0) + (api.has("tide_shell_b") ? 1 : 0) + (api.has("tide_shell_c") ? 1 : 0);
          if (got >= 3) return [
            {
              text: "Three shells! Three glorious, damp, glowin' shells! Hand 'em over!", face: 2,
              do: (a) => { a.take("tide_shell_a"); a.take("tide_shell_b"); a.take("tide_shell_c"); a.advance(2); }
            },
            "Watch this...",
            { text: "*CLUNK* — and there's LIGHT! The Tide Turner shines once more!", face: 1, do: (a) => { a.award(); } },
          ];
          return [
            { text: "Ye've got " + got + " of 3 shells. Keep at it!", face: 3 },
            "Reminder: one's on the palm rocks west, one from Coral's crab game, an' one if ye help that poor flip-flop-less tourist.",
          ];
        },
      },

      // ---------------- Coral — crab vendor / minigame ----------------
      {
        id: "coral", name: "Coral the Vendor", x: 660, facing: -1,
        avatar: { skin: "#c2724a", hair: "#2b2118", hairStyle: 4, shirt: "#e84d5b", shirtStyle: 4, pants: "#2f6fa3", face: 1, hat: 1, hatColor: "#ffce4a" },
        radius: 76,
        indicator: (s) => (s.questDone(ID) || s.hasItem("tide_shell_b")) ? null : (s.questStep(ID) >= 1 ? "?" : null),
        talk: function (api) {
          if (api.has("tide_shell_b")) {
            return [
              { text: "Pinch pinch! Already gave ya my shell, champ. Tell Brine I said hi.", face: 1 },
              "Want a free game anyway? ...no? Suit yourself. Crab life is busy.",
            ];
          }
          if (api.step() < 1) {
            return [
              { text: "Welcome to BAIT & SLOP! I'm Coral. I am, in fact, a crab.", face: 1 },
              "Come back when Captain Brine gives you a proper reason to need my goods.",
            ];
          }
          // quest active, no shell yet -> offer minigame
          return [
            { text: "A Tide Shell, eh? Sure, I got one snagged in my bait bucket.", face: 1 },
            "But a crab's gotta have FUN. Beat my CRAB CATCH and it's yours!",
            "Catch the fallin' fish 'n' grub. DODGE the green slop blobs — they're gross AND rude.",
            {
              choices: [
                {
                  label: "Let's play Crab Catch!",
                  end: true,
                  do: (a) => a.startMinigame("catch", {
                    title: "Crab Catch", target: 8, time: 30, lives: 3,
                    onWin: (b) => {
                      b.give("tide_shell_b");
                      b.toast("Coral hands you a Tide Shell!", "#4a90d9");
                      b.sfx("success");
                    },
                    onLose: (b) => b.toast("Coral: 'Skittered too slow! Try again.'", "#e84d5b"),
                  }),
                },
                { label: "Maybe later, crab.", end: true, do: (a) => a.toast("Coral: 'I'll be here. Pinching.'", "#caa05a") },
              ],
            },
          ];
        },
      },

      // ---------------- Sunny — tourist who lost a flip-flop (fetch) ----------------
      {
        id: "sunny", name: "Tourist Sunny", x: 1180, facing: 1,
        avatar: { skin: "#f3c89a", hair: "#d9a441", hairStyle: 5, shirt: "#ffce4a", shirtStyle: 4, pants: "#e84d5b", face: 3, hat: 0 },
        radius: 76,
        indicator: (s) => (s.questDone(ID) || s.hasItem("tide_shell_c")) ? null : (s.questStep(ID) >= 1 ? "!" : null),
        talk: function (api) {
          if (api.has("tide_shell_c")) {
            return [
              { text: "Two flip-flops! I am once again a complete person. Thank you!", face: 1 },
              "Now I can finally walk to the snack shack without hopping. Bliss.",
            ];
          }
          if (api.step() < 1) {
            return [
              { text: "Ohhh my sandals... a wave took one of my flip-flops!", face: 3 },
              "I'd help you with shell stuff but I am emotionally devastated about footwear.",
            ];
          }
          if (api.has("flip_flop")) {
            return [
              {
                text: "Is that... MY FLIP-FLOP?! You absolute hero!", face: 2,
                do: (a) => { a.take("flip_flop"); a.give("tide_shell_c"); a.toast("Sunny gives you a Tide Shell!", "#4a90d9"); a.sfx("success"); }
              },
              "Here — I found this glowy shell wedged under my beach towel. You clearly deserve it more than my towel does.",
            ];
          }
          return [
            { text: "A wave stole one of my flip-flops! I think it floated EAST, toward the lighthouse.", face: 3 },
            "Find my Lost Flip-Flop an' bring it back, and I'll give you a weird shell I found. Deal?",
            "It's red. It's rubber. It's deeply important to me.",
          ];
        },
      },

      // ---------------- Gnarls — chill surfer (wanders, gives hints) ----------------
      {
        id: "gnarls", name: 'Surfer "Gnarls"', x: 1000, facing: -1,
        avatar: { skin: "#caa06a", hair: "#e8c25a", hairStyle: 6, shirt: "#2fbf9e", shirtStyle: 4, pants: "#3a4a6b", face: 5, hat: 0 },
        radius: 72,
        wander: { min: 940, max: 1280, speed: 26 },
        talk: function (api) {
          if (api.questDone()) {
            return [
              { text: "Lighthouse is lit, dude. The vibes have, like, fully returned.", face: 5 },
              "Catch you on the next swell, my slobby friend.",
            ];
          }
          if (api.step() < 1) {
            return [
              { text: "Whoa. New face. Welcome to the Shores, dude. It's, like, mostly sand.", face: 5 },
              "Talk to the salty captain by the lighthouse if you want, like, a quest or whatever.",
            ];
          }
          return [
            { text: "Three shells, huh? Heavy. But not, like, emotionally.", face: 5 },
            "Pro tip: the west shell's chillin' up high on the palm rocks. Jump the steppers, don't fear the tide pools — you just bob back up, no biggie.",
            "Coral runs a sick catch game. And that sad tourist? Total flip-flop situation.",
          ];
        },
      },

      // ---------------- Pebble — sandcastle kid ----------------
      {
        id: "pebble", name: "Pebble", x: 460, facing: 1, scale: 0.86,
        avatar: { skin: "#e8b888", hair: "#8a5a2a", hairStyle: 2, shirt: "#7ec850", shirtStyle: 0, pants: "#4a90d9", face: 1, hat: 4, hatColor: "#ff7fb0" },
        radius: 64,
        dialogue: [
          { text: "I'm building the BIGGEST sandcastle. It has a moat. The moat is also sand.", face: 1 },
          "Did you know crabs can't say sorry? Coral pinched my castle an' just walked away. SIDEWAYS.",
          "If you find a shell, don't put it on my castle. That's MY shell spot. I just haven't found a shell yet.",
        ],
      },

      // ---------------- Gull-obsessed weirdo ----------------
      {
        id: "feathers", name: "Gull Greg", x: 1660, facing: -1,
        avatar: { skin: "#d8a878", hair: "#cccccc", hairStyle: 8, shirt: "#fff7e6", shirtStyle: 1, pants: "#8a8f99", face: 2, hat: 1, hatColor: "#7ec850" },
        radius: 70,
        dialogue: [
          { text: "Shhh. Don't move. There's a seagull behind you. There's ALWAYS a seagull behind you.", face: 2 },
          "I've named 47 of them. That one's Kevin. He owes me a fry.",
          { text: "If a gull steals your shell, it's not theft. It's a TOLL. Respect the gull.", face: 1 },
        ],
      },
    ],

    exits: [
      { x: 30, w: 110, to: "map", kind: "blimp", label: "World Map", color: "#4a90d9" },
    ],

    quest: {
      id: "shores_tide",
      name: "The Tide Turner",
      steps: [
        "Talk to Captain Brine at the lighthouse",
        "Gather all 3 Tide Shells (palm rocks, Coral, the tourist)",
        "Return the shells to Captain Brine",
      ],
    },
  });

  console.log("[SLOP] island: sloppy_shores loaded");
})(window.SLOP);
