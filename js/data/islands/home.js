/* ============================================================
   Sloptropica — island: HOME (tutorial hub)
   Reference example for the island schema (see world.js).
   ============================================================ */
(function (SLOP) {
  "use strict";
  const ID = "home";

  SLOP.defineIsland({
    id: ID,
    name: "Slob Street",
    subtitle: "Where every adventure begins",
    medalColor: "#7ec850",
    music: "home",
    width: 2600,
    groundY: 430,
    worldH: 660,
    mapPos: { x: 180, y: 230 },
    mapColor: "#7ec850",
    mapIcon: "house",
    mapVariant: 0,
    requires: [],

    theme: {
      skyTop: "#7ec8f0", skyBottom: "#dff3ff", sun: "#fff3b0",
      hillFar: "#a9d49a", hillNear: "#7ec06a",
      ground: "#a06a3a", groundTop: "#6fae3e", accent: "#c89a5a",
    },

    spawns: { intro: { x: 140 }, default: { x: 140 }, fromMap: { x: 240 } },

    // ground with one gentle gap to teach jumping
    groundSegments: [[0, 940], [1060, 2600]],

    platforms: [
      { x: 560, y: 330, w: 110, h: 16, color: "#c89a5a" },   // duck platform (jump up)
      { x: 900, y: 360, w: 120, h: 16, color: "#c89a5a" },   // bridges the gap
      { x: 1640, y: 340, w: 100, h: 16, color: "#c89a5a" },
      { x: 1820, y: 270, w: 100, h: 16, color: "#c89a5a" },
    ],

    decor: [
      // background
      { type: "cloud", x: 300, y: 90, w: 90, layer: "back" },
      { type: "house", x: 420, y: 430, w: 150, h: 130, color: "#f0d9a0", roof: "#b5503a", label: "TOWN HALL", layer: "back" },
      { type: "house", x: 1350, y: 430, w: 120, h: 110, color: "#e7c0d0", roof: "#7c5cbf", layer: "back" },
      { type: "shop", x: 760, y: 430, w: 150, h: 110, label: "SLOP MART", layer: "back" },
      // midground props
      { type: "tree", x: 120, y: 430, h: 100, variant: 0 },
      { type: "tree", x: 1180, y: 430, h: 90, variant: 0 },
      { type: "tree", x: 2180, y: 430, h: 110, variant: 0 },
      { type: "tree", x: 2360, y: 430, h: 80, variant: 1 },
      { type: "bush", x: 300, y: 430, w: 40 },
      { type: "bush", x: 1500, y: 430, w: 46 },
      { type: "bush", x: 2270, y: 430, w: 52 },   // Sloppy hides near here
      { type: "bush", x: 2330, y: 430, w: 40 },
      { type: "flower", x: 250, y: 430, color: "#ff7fb0" },
      { type: "flower", x: 980, y: 360, color: "#ffce4a" },
      { type: "flower", x: 1600, y: 430, color: "#e84d5b" },
      { type: "grass", x: 700, y: 430 }, { type: "grass", x: 1700, y: 430 }, { type: "grass", x: 2050, y: 430 },
      { type: "lamp", x: 660, y: 430, h: 70 },
      { type: "lamp", x: 1900, y: 430, h: 70 },
      { type: "fence", x: 1050, y: 430, w: 80 },
      { type: "sign", x: 230, y: 430, label: "WELCOME!" },
      { type: "sign", x: 1080, y: 430, label: "MIND THE GAP" },
      { type: "banner", x: 760, y: 150, w: 160, color: "#7ec850", label: "SLOPTROPICA" },
    ],

    items: [
      { id: "glow_berry", x: 360, name: "Glow Berry", icon: "gem", color: "#7ec850", desc: "It hums faintly and smells like lime soda." },
      { id: "rubber_duck", x: 615, y: 300, name: "Rubber Duck", icon: "fish", color: "#ffce4a", desc: "A loyal bath-time companion. Squeaks ominously." },
      { id: "old_boot", x: 1500, name: "Old Boot", icon: "shell", color: "#8a5a2a", desc: "One boot. The eternal mystery of where the other went." },
    ],

    npcs: [
      {
        id: "glorp", name: "Greeter Glorp", x: 280, facing: 1,
        avatar: { skin: "#b5e0a0", hair: "#3aa86b", hairStyle: 2, shirt: "#42b8a4", shirtStyle: 1, pants: "#3a4a6b", face: 1, hat: 4, hatColor: "#e84d5b" },
        indicator: () => "?",
        dialogue: [
          { text: "Hi hi hi! Fresh slob in town? Welcome to Sloptropica!", face: 1 },
          "Walk with the ◀ ▶ ARROW KEYS (or A and D).",
          "Jump with SPACE or the ▲ key. Hold it longer to jump higher!",
          "Chat with folks by pressing E. Grab shinies by walking into them.",
          "Up top you'll find your Backpack, the travel Map, and Pause. Have fun!",
        ],
      },
      {
        id: "mayor", name: "Mayor Slobworth", x: 470, facing: 1,
        avatar: { skin: "#eab38a", hair: "#dddddd", hairStyle: 8, shirt: "#7c5cbf", shirtStyle: 3, pants: "#2b2118", face: 0, hat: 3, hatColor: "#ffce4a" },
        radius: 80,
        indicator: (s) => s.questDone(ID) ? null : (s.questStep(ID) === 2 ? "?" : "!"),
        talk: function (api) {
          if (api.questDone()) return ["Welcome home, " + api.playerName + "! Off adventuring again? The map's up top whenever you're ready."];
          const s = api.step();
          if (s === 0) return [
            { text: "Well howdy! I'm Mayor Slobworth, and this fine town is Slob Street.", face: 0 },
            "Trouble is, my grandkid Lil' Sloppy oozed off again. Last seen way out EAST.",
            { text: "Find Sloppy for me and I'll make you an honorary slob!", face: 1, do: (a) => a.advance(1) },
            "Head right →, hop the gap, and keep going. Press E to chat when you find 'em.",
          ];
          if (s === 1) return [
            { text: "Sloppy's somewhere east, past the trees and the gap. Go on, slob!", face: 0 },
          ];
          // s === 2
          return [
            { text: "You found Sloppy?! Oh, thank the slop!", face: 1 },
            "You're a real Sloptropican now. Here — your very first Island Medallion!",
            { text: "Take the blimp east to explore other islands. Adventure awaits!", do: (a) => { a.award(); } },
          ];
        },
      },
      {
        id: "stylist", name: "Stylist Sequins", x: 700, facing: -1,
        avatar: { skin: "#eab38a", hair: "#ff6fb5", hairStyle: 6, shirt: "#7c5cbf", shirtStyle: 3, pants: "#3a3f4a", face: 5, hat: 4, hatColor: "#ffce4a" },
        indicator: () => "?",
        talk: function (api) {
          return [
            { text: "Darling! Welcome to the Slop Closet. Feeling like a fresh look?", face: 1 },
            {
              choices: [
                { label: "Give me a makeover!", do: (a) => a.run(() => SLOP.Game.setScene(new SLOP.CreatorScene({ edit: true, returnTo: "home" }))) },
                { label: "I'm fabulous already", end: true },
              ],
            },
          ];
        },
      },
      {
        id: "drip", name: "Lil' Drip", x: 1240, facing: -1, scale: 0.95,
        avatar: { skin: "#c98a5e", hair: "#2b2118", hairStyle: 2, shirt: "#e84d5b", shirtStyle: 0, pants: "#3aa86b", face: 1, hat: 1, hatColor: "#4a90d9" },
        dialogue: [
          "Psst. You lookin' for Sloppy? Keep going east, past the purple house.",
          "Careful of the gap back there — if you fall, you just pop right back. No biggie!",
        ],
      },
      {
        id: "sloppy", name: "Lil' Sloppy", x: 2300, facing: -1, scale: 0.85,
        avatar: { skin: "#f8d2a8", hair: "#d9a441", hairStyle: 5, shirt: "#ffce4a", shirtStyle: 0, pants: "#5b3a1f", face: 2, hat: 0 },
        radius: 70,
        indicator: (s) => (s.questStep(ID) === 1 ? "!" : null),
        talk: function (api) {
          if (api.step() >= 2 || api.questDone()) return ["Heehee! Thanks for finding me. Tell Gramps I'm having fun out here!"];
          if (api.step() === 1) return [
            { text: "You spot Lil' Sloppy poking at a beetle in the ferns.", by: "me", face: 2 },
            { text: "Oh! Hi! Did Gramps send you? I was just exploring!", face: 1 },
            { text: "Race ya back! ...okay, you go ahead. Tell him you found me!", do: (a) => a.advance(2) },
          ];
          return ["A little slob hums to themselves, far from town. Maybe someone's looking for them?"];
        },
      },
    ],

    exits: [
      { x: 2480, w: 120, to: "map", kind: "blimp", label: "World Map", color: "#e84d5b" },
    ],

    quest: {
      id: "home_welcome",
      name: "Welcome to Sloptropica",
      steps: [
        "Talk to Mayor Slobworth",
        "Find Lil' Sloppy out east",
        "Return to the Mayor",
      ],
    },
  });

  console.log("[SLOP] island: home loaded");
})(window.SLOP);
