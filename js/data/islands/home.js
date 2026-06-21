/* ============================================================
   Sloptropica — island: HOME (tutorial hub)
   Reference example for the island schema (see world.js).
   ============================================================ */
(function (SLOP) {
  "use strict";
  const ID = "home";

  SLOP.defineIsland({
    id: ID,
    name: "Slop Street",
    subtitle: "Home sweet slop",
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
      { id: "glow_berry", x: 360, name: "Glow Berry", icon: "gem", color: "#7ec850", desc: "Warm to the touch and smells like flat lime soda." },
      { id: "rubber_duck", x: 615, y: 300, name: "Rubber Duck", icon: "fish", color: "#ffce4a", desc: "Bath buddy for life. The squeak is a little threatening." },
      { id: "old_boot", x: 1500, name: "Old Boot", icon: "shell", color: "#8a5a2a", desc: "One boot. Nobody knows where the other one wandered off to." },
    ],

    npcs: [
      {
        id: "glorp", name: "Greeter Glorp", x: 280, facing: 1,
        avatar: { skin: "#b5e0a0", hair: "#3aa86b", hairStyle: 2, shirt: "#42b8a4", shirtStyle: 1, pants: "#3a4a6b", face: 1, hat: 4, hatColor: "#e84d5b" },
        indicator: () => "?",
        dialogue: [
          { text: "Hi hi hi! Ooh, a brand new slop! Welcome welcome welcome to Sloptropica!", face: 1 },
          "Okay okay, walking first! The ◀ ▶ ARROW KEYS scoot you around. A and D work too!",
          "To jump, tap SPACE or the ▲ key. Hold it down and you jump even higher, wheee!",
          "Wanna chat? Press E. Wanna grab a shiny? Just bump right into it!",
          "Top of the screen has your Backpack, the Map, and Pause. Go go go, have fun!",
        ],
      },
      {
        id: "mayor", name: "Mayor Slopworth", x: 470, facing: 1,
        avatar: { skin: "#eab38a", hair: "#dddddd", hairStyle: 7, shirt: "#7c5cbf", shirtStyle: 3, pants: "#2b2118", face: 0, hat: 3, hatColor: "#ffce4a" },
        radius: 80,
        indicator: (s) => s.questDone(ID) ? null : (s.questStep(ID) === 2 ? "?" : "!"),
        talk: function (api) {
          if (api.questDone()) return ["Welcome on home, " + api.playerName + "! Itchin' to roam again, are ya? Map's right up top when the mood takes you."];
          const s = api.step();
          if (s === 0) return [
            { text: "Well now, howdy. Mayor Slopworth, that's me, and this little patch is Slop Street.", face: 0 },
            "Thing is, my grandkid Lil' Sloppy went and oozed off again. Last I heard, way out EAST.",
            { text: "Bring that young'un home and I'll pin an honorary slop badge on ya myself.", face: 1, do: (a) => a.advance(1) },
            "Just head on right →, hop that gap, keep walkin'. Press E to talk once you spot 'em.",
          ];
          if (s === 1) return [
            { text: "Sloppy's out east somewhere, past the trees and that ol' gap. Go on now.", face: 0 },
          ];
          // s === 2
          return [
            { text: "You found my Sloppy? Oh, thank the slop, thank the slop!", face: 1 },
            "Reckon that makes you a true Sloptropican. Here ya go: your first Island Medallion.",
            { text: "Take the blimp east and go see the other islands. World's a big ol' place.", do: (a) => { a.award(); } },
          ];
        },
      },
      {
        id: "stylist", name: "Stylist Sequins", x: 700, facing: -1,
        avatar: { skin: "#eab38a", hair: "#ff6fb5", hairStyle: 3, shirt: "#7c5cbf", shirtStyle: 3, pants: "#3a3f4a", face: 5, hat: 4, hatColor: "#ffce4a" },
        indicator: () => "?",
        talk: function (api) {
          return [
            { text: "Daaarling! Step into the Slop Closet. Oh, I am simply itching to give you a whole new look.", face: 1 },
            {
              choices: [
                { label: "Make me gorgeous!", do: (a) => a.run(() => SLOP.Game.setScene(new SLOP.CreatorScene({ edit: true, returnTo: "home" }))) },
                { label: "Honey, I was born fabulous", end: true },
              ],
            },
          ];
        },
      },
      {
        id: "drip", name: "Lil' Drip", x: 1240, facing: -1, scale: 0.95,
        avatar: { skin: "#c98a5e", hair: "#2b2118", hairStyle: 2, shirt: "#e84d5b", shirtStyle: 0, pants: "#3aa86b", face: 1, hat: 1, hatColor: "#4a90d9" },
        dialogue: [
          "Psst. You're after Sloppy, huh? Keep goin' east, way past the purple house.",
          "And that gap back there? Don't even worry. You fall in, you just pop right back out. It's fine.",
        ],
      },
      {
        id: "sloppy", name: "Lil' Sloppy", x: 2300, facing: -1, scale: 0.85,
        avatar: { skin: "#f8d2a8", hair: "#d9a441", hairStyle: 5, shirt: "#ffce4a", shirtStyle: 0, pants: "#5b3a1f", face: 2, hat: 0 },
        radius: 70,
        indicator: (s) => (s.questStep(ID) === 1 ? "!" : null),
        talk: function (api) {
          if (api.step() >= 2 || api.questDone()) return ["Heehee, you found me! Tell Gramps I'm having the best time out here, okay?"];
          if (api.step() === 1) return [
            { text: "You spot Lil' Sloppy poking at a beetle in the ferns.", by: "me", face: 2 },
            { text: "Oh! Hiii! Did Gramps send you? I was just lookin' at stuff!", face: 1 },
            { text: "Race ya home! ...okay okay, you go first. Tell him you found me!", do: (a) => a.advance(2) },
          ];
          return ["A little slop hums to themselves, way out past town. Bet somebody's worried sick."];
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
        "Talk to Mayor Slopworth",
        "Find Lil' Sloppy out east",
        "Return to the Mayor",
      ],
    },
  });

  console.log("[SLOP] island: home loaded");
})(window.SLOP);
